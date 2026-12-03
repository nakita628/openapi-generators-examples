import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type(JsonSuccessBaseSchema).and(
                  type({
                    'result?': 'unknown',
                    'msg?': 'unknown',
                    'navigation_views?': type(NavigationViewSchema)
                      .array()
                      .describe(
                        "An array of dictionaries containing the user's navigation views.\n",
                      ),
                    '+': 'reject',
                  }),
                ),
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
                type(JsonSuccessBaseSchema).and(
                  type({ 'result?': 'unknown', 'msg?': 'unknown', '+': 'reject' }),
                ),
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
      type({
        fragment: type('string').describe(
          'A unique identifier for the view, used to determine navigation\nbehavior when clicked.\n\nClients should use this value to navigate to the corresponding URL hash.\n',
        ),
        is_pinned: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Determines whether the view appears directly in the sidebar or\nis hidden in the "More Views" menu.\n\n- `true` - Pinned and visible in the sidebar.\n- `false` - Hidden and accessible via the "More Views" menu.\n',
          ),
        'name?': type('string | null').describe(
          'The user-facing name for custom navigation views. Omit this\nfield for built-in views.\n',
        ),
        '+': 'reject',
      }).describe(
        "Represents a user's personal configuration for a specific\nnavigation view (displayed most visibly at the top of the web\napplication's left sidebar).\n\nNavigation views can be either an override to the default\nbehavior of a built-in view, or a custom view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n",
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
                type(CodedErrorSchema).and(
                  type('unknown').describe(
                    'A typical failed JSON response for when no navigation\nview exists with the provided fragment:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ fragment: 'string' })),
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
                type(JsonSuccessBaseSchema).and(
                  type({ 'result?': 'unknown', 'msg?': 'unknown', '+': 'reject' }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(CodedErrorSchema)
                  .and('unknown')
                  .describe('A typical failed JSON response for invalid parameters.\n'),
              ),
            },
          },
        },
        '404': {
          description: 'Not Found.',
          content: {
            'application/json': {
              schema: resolver(
                type(CodedErrorSchema).and(
                  type('unknown').describe(
                    'A typical failed JSON response when no navigation view\nexists with the provided fragment:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ fragment: 'string' })),
    validator('form', type('unknown | unknown')),
    (c) => { throw new Error('Not implemented') },
  )
