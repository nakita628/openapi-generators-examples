import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApiAppCreateRequestSchema,
  ApiAppUpdateRequestSchema,
  ApiAppGetResponseSchema,
  ApiAppListResponseSchema,
  ErrorResponseSchema,
} from '../components'

export const apiAppHandler = new Hono()
  .post(
    '/api_app',
    describeRoute({
      tags: ['Api App'],
      summary: 'Create API App',
      description: 'Creates a new API App.',
      operationId: 'apiAppCreate',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(ApiAppGetResponseSchema),
              examples: { example: { $ref: '#/components/examples/ApiAppCreateResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['api_app_access'] }],
    }),
    validator('json', ApiAppCreateRequestSchema),
    validator(
      'form',
      z.object({
        callback_url: z
          .string()
          .meta({ description: 'The URL at which the ApiApp should receive event callbacks.' })
          .exactOptional(),
        custom_logo_file: z
          .file()
          .meta({
            description:
              'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
          })
          .exactOptional(),
        domains: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).min(1).max(10),
          )
          .meta({ description: 'The domain names the ApiApp will be associated with.' }),
        name: z.string().meta({ description: 'The name you want to assign to the ApiApp.' }),
        oauth: z
          .object({
            callback_url: z
              .string()
              .meta({
                description:
                  'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
              })
              .exactOptional(),
            scopes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.enum([
                    'request_signature',
                    'basic_account_info',
                    'account_access',
                    'signature_request_access',
                    'template_access',
                    'team_access',
                    'api_app_access',
                    '',
                  ]),
                ),
              )
              .meta({
                description:
                  'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
              })
              .exactOptional(),
          })
          .meta({ description: 'OAuth related parameters.' })
          .exactOptional(),
        options: z
          .object({
            can_insert_everywhere: z
              .stringbool()
              .default(false)
              .meta({
                description:
                  'Determines if signers can use "Insert Everywhere" when signing a document.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Additional options supported by API App.' })
          .exactOptional(),
        white_labeling_options: z
          .object({
            header_background_color: z.string().default('#1a1a1a').exactOptional(),
            legal_version: z.enum(['terms1', 'terms2']).default('terms1').exactOptional(),
            link_color: z.string().default('#0061FE').exactOptional(),
            page_background_color: z.string().default('#f7f8f9').exactOptional(),
            primary_button_color: z.string().default('#0061FE').exactOptional(),
            primary_button_color_hover: z.string().default('#0061FE').exactOptional(),
            primary_button_text_color: z.string().default('#ffffff').exactOptional(),
            primary_button_text_color_hover: z.string().default('#ffffff').exactOptional(),
            secondary_button_color: z.string().default('#ffffff').exactOptional(),
            secondary_button_color_hover: z.string().default('#ffffff').exactOptional(),
            secondary_button_text_color: z.string().default('#0061FE').exactOptional(),
            secondary_button_text_color_hover: z.string().default('#0061FE').exactOptional(),
            text_color1: z.string().default('#808080').exactOptional(),
            text_color2: z.string().default('#ffffff').exactOptional(),
            reset_to_default: z
              .stringbool()
              .meta({
                description:
                  'Resets white labeling options to defaults. Only useful when updating an API App.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_app/:client_id',
    describeRoute({
      tags: ['Api App'],
      summary: 'Get API App',
      description: 'Returns an object with information about an API App.',
      operationId: 'apiAppGet',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(ApiAppGetResponseSchema),
              examples: { example: { $ref: '#/components/examples/ApiAppGetResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['api_app_access'] }],
    }),
    validator('param', z.object({ client_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api_app/:client_id',
    describeRoute({
      tags: ['Api App'],
      summary: 'Update API App',
      description:
        'Updates an existing API App. Can only be invoked for apps you own. Only the fields you provide will be updated. If you wish to clear an existing optional field, provide an empty string.',
      operationId: 'apiAppUpdate',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(ApiAppGetResponseSchema),
              examples: { example: { $ref: '#/components/examples/ApiAppUpdateResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['api_app_access'] }],
    }),
    validator('param', z.object({ client_id: z.string() })),
    validator('json', ApiAppUpdateRequestSchema),
    validator(
      'form',
      z.object({
        callback_url: z
          .string()
          .meta({ description: 'The URL at which the API App should receive event callbacks.' })
          .exactOptional(),
        custom_logo_file: z
          .file()
          .meta({
            description:
              'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
          })
          .exactOptional(),
        domains: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(10),
          )
          .meta({ description: 'The domain names the ApiApp will be associated with.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name you want to assign to the ApiApp.' })
          .exactOptional(),
        oauth: z
          .object({
            callback_url: z
              .string()
              .meta({
                description:
                  'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
              })
              .exactOptional(),
            scopes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.enum([
                    'request_signature',
                    'basic_account_info',
                    'account_access',
                    'signature_request_access',
                    'template_access',
                    'team_access',
                    'api_app_access',
                    '',
                  ]),
                ),
              )
              .meta({
                description:
                  'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
              })
              .exactOptional(),
          })
          .meta({ description: 'OAuth related parameters.' })
          .exactOptional(),
        options: z
          .object({
            can_insert_everywhere: z
              .stringbool()
              .default(false)
              .meta({
                description:
                  'Determines if signers can use "Insert Everywhere" when signing a document.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Additional options supported by API App.' })
          .exactOptional(),
        white_labeling_options: z
          .object({
            header_background_color: z.string().default('#1a1a1a').exactOptional(),
            legal_version: z.enum(['terms1', 'terms2']).default('terms1').exactOptional(),
            link_color: z.string().default('#0061FE').exactOptional(),
            page_background_color: z.string().default('#f7f8f9').exactOptional(),
            primary_button_color: z.string().default('#0061FE').exactOptional(),
            primary_button_color_hover: z.string().default('#0061FE').exactOptional(),
            primary_button_text_color: z.string().default('#ffffff').exactOptional(),
            primary_button_text_color_hover: z.string().default('#ffffff').exactOptional(),
            secondary_button_color: z.string().default('#ffffff').exactOptional(),
            secondary_button_color_hover: z.string().default('#ffffff').exactOptional(),
            secondary_button_text_color: z.string().default('#0061FE').exactOptional(),
            secondary_button_text_color_hover: z.string().default('#0061FE').exactOptional(),
            text_color1: z.string().default('#808080').exactOptional(),
            text_color2: z.string().default('#ffffff').exactOptional(),
            reset_to_default: z
              .stringbool()
              .meta({
                description:
                  'Resets white labeling options to defaults. Only useful when updating an API App.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_app/:client_id',
    describeRoute({
      tags: ['Api App'],
      summary: 'Delete API App',
      description: 'Deletes an API App. Can only be invoked for apps you own.',
      operationId: 'apiAppDelete',
      responses: {
        '204': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['api_app_access'] }],
    }),
    validator('param', z.object({ client_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_app/list',
    describeRoute({
      tags: ['Api App'],
      summary: 'List API Apps',
      description:
        'Returns a list of API Apps that are accessible by you. If you are on a team with an Admin or Developer role, this list will include apps owned by teammates.',
      operationId: 'apiAppList',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(ApiAppListResponseSchema),
              examples: { example: { $ref: '#/components/examples/ApiAppListResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['api_app_access'] }],
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
