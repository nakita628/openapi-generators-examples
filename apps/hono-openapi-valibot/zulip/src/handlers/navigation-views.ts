import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NavigationViewSchema,
  JsonSuccessBaseSchema,
  CodedErrorSchema,
  SimpleSuccessResponse,
} from '../components'

export const navigationViewsHandler = new Hono()
  .get(
    '/navigation_views',
    describeRoute({
      operationId: 'get-navigation-views',
      tags: ['navigation_views'],
      summary: 'Get all navigation views',
      description:
        'Fetch all configured custom navigation views for the current user.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        navigation_views: v.pipe(
                          v.array(NavigationViewSchema),
                          v.description(
                            "An array of dictionaries containing the user's navigation views.\n",
                          ),
                        ),
                      }),
                    ),
                    v.metadata({
                      examples: [
                        {
                          result: 'success',
                          msg: '',
                          navigation_views: [
                            {
                              fragment: 'narrow/is/alerted',
                              is_pinned: false,
                              name: 'Alert Words',
                            },
                          ],
                        },
                      ],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/navigation_views',
    describeRoute({
      operationId: 'add-navigation-view',
      tags: ['navigation_views'],
      summary: 'Add a navigation view',
      description:
        'Adds a new custom left sidebar navigation view configuration\nfor the current user.\n\nThis can be used both to configure built-in navigation views,\nor to add new navigation views.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
      responses: {
        '200': {
          description: 'Request succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(v.strictObject({ result: v.any(), msg: v.any() })),
                    v.metadata({ examples: [{ result: 'success', msg: '' }] }),
                  ),
                ]),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(CodedErrorSchema),
              examples: {
                invalid_parameters: {
                  value: { code: 'BAD_REQUEST', msg: 'fragment cannot be blank', result: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'form',
      v.pipe(
        v.strictObject({
          fragment: v.pipe(
            v.string(),
            v.description(
              'A unique identifier for the view, used to determine navigation\nbehavior when clicked.\n\nClients should use this value to navigate to the corresponding URL hash.\n',
            ),
            v.metadata({ examples: ['narrow/is/alerted'] }),
          ),
          is_pinned: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Determines whether the view appears directly in the sidebar or\nis hidden in the "More Views" menu.\n\n- `true` - Pinned and visible in the sidebar.\n- `false` - Hidden and accessible via the "More Views" menu.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          name: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'The user-facing name for custom navigation views. Omit this\nfield for built-in views.\n',
              ),
              v.metadata({ examples: ['Alert Words'] }),
            ),
          ),
        }),
        v.description(
          "Represents a user's personal configuration for a specific\nnavigation view (displayed most visibly at the top of the web\napplication's left sidebar).\n\nNavigation views can be either an override to the default\nbehavior of a built-in view, or a custom view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n",
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/navigation_views/:fragment',
    describeRoute({
      operationId: 'remove-navigation-view',
      tags: ['navigation_views'],
      summary: 'Remove a navigation view',
      description:
        'Remove a navigation view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
      responses: {
        '200': SimpleSuccessResponse,
        '404': {
          description: 'Not Found.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  CodedErrorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A typical failed JSON response for when no navigation\nview exists with the provided fragment:\n',
                    ),
                    v.metadata({
                      examples: [
                        {
                          code: 'BAD_REQUEST',
                          result: 'error',
                          msg: 'Navigation view does not exist.',
                        },
                      ],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ fragment: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/navigation_views/:fragment',
    describeRoute({
      operationId: 'edit-navigation-view',
      tags: ['navigation_views'],
      summary: 'Update the navigation view',
      description:
        "Update the details of an existing configured navigation view,\nsuch as its name or whether it's pinned.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(v.strictObject({ result: v.any(), msg: v.any() })),
                    v.metadata({ examples: [{ result: 'success', msg: '' }] }),
                  ),
                ]),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.metadata({
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'Built-in views cannot have a custom name',
                            result: 'error',
                          },
                        ],
                      }),
                    ),
                  ]),
                  v.description('A typical failed JSON response for invalid parameters.\n'),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Not Found.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  CodedErrorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A typical failed JSON response when no navigation view\nexists with the provided fragment:\n',
                    ),
                    v.metadata({
                      examples: [
                        {
                          code: 'NOT_FOUND',
                          result: 'error',
                          msg: 'Navigation view does not exist.',
                        },
                      ],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ fragment: v.string() })),
    validator('form', v.union([v.any(), v.any()])),
    (c) => { throw new Error('Not implemented') },
  )
