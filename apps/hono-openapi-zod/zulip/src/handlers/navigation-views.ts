import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.intersection(
                  JsonSuccessBaseSchema,
                  z
                    .strictObject({
                      result: z.any().exactOptional(),
                      msg: z.any().exactOptional(),
                      navigation_views: z
                        .array(NavigationViewSchema)
                        .meta({
                          description:
                            "An array of dictionaries containing the user's navigation views.\n",
                        })
                        .exactOptional(),
                    })
                    .meta({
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
                z.intersection(
                  JsonSuccessBaseSchema,
                  z
                    .strictObject({ result: z.any().exactOptional(), msg: z.any().exactOptional() })
                    .meta({ examples: [{ result: 'success', msg: '' }] }),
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
      z
        .strictObject({
          fragment: z
            .string()
            .meta({
              description:
                'A unique identifier for the view, used to determine navigation\nbehavior when clicked.\n\nClients should use this value to navigate to the corresponding URL hash.\n',
              examples: ['narrow/is/alerted'],
            }),
          is_pinned: z
            .stringbool()
            .meta({
              description:
                'Determines whether the view appears directly in the sidebar or\nis hidden in the "More Views" menu.\n\n- `true` - Pinned and visible in the sidebar.\n- `false` - Hidden and accessible via the "More Views" menu.\n',
              examples: [true],
            }),
          name: z
            .string()
            .nullable()
            .meta({
              description:
                'The user-facing name for custom navigation views. Omit this\nfield for built-in views.\n',
              examples: ['Alert Words'],
            })
            .exactOptional(),
        })
        .meta({
          description:
            "Represents a user's personal configuration for a specific\nnavigation view (displayed most visibly at the top of the web\napplication's left sidebar).\n\nNavigation views can be either an override to the default\nbehavior of a built-in view, or a custom view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n",
        }),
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
                z.intersection(
                  CodedErrorSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'A typical failed JSON response for when no navigation\nview exists with the provided fragment:\n',
                      examples: [
                        {
                          code: 'BAD_REQUEST',
                          result: 'error',
                          msg: 'Navigation view does not exist.',
                        },
                      ],
                    }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ fragment: z.string() })),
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
                z.intersection(
                  JsonSuccessBaseSchema,
                  z
                    .strictObject({ result: z.any().exactOptional(), msg: z.any().exactOptional() })
                    .meta({ examples: [{ result: 'success', msg: '' }] }),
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
                z
                  .intersection(
                    CodedErrorSchema,
                    z
                      .any()
                      .meta({
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'Built-in views cannot have a custom name',
                            result: 'error',
                          },
                        ],
                      }),
                  )
                  .meta({
                    description: 'A typical failed JSON response for invalid parameters.\n',
                  }),
              ),
            },
          },
        },
        '404': {
          description: 'Not Found.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  CodedErrorSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'A typical failed JSON response when no navigation view\nexists with the provided fragment:\n',
                      examples: [
                        {
                          code: 'NOT_FOUND',
                          result: 'error',
                          msg: 'Navigation view does not exist.',
                        },
                      ],
                    }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ fragment: z.string() })),
    validator('form', z.union([z.any(), z.any()])),
    (c) => { throw new Error('Not implemented') },
  )
