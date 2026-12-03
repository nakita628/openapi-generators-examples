import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'callback_url?': type('string').describe(
          'The URL at which the ApiApp should receive event callbacks.',
        ),
        'custom_logo_file?': type('File').describe(
          'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
        ),
        domains: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').and(type('1 <= unknown[] <= 10')),
          )
          .describe('The domain names the ApiApp will be associated with.'),
        name: type('string').describe('The name you want to assign to the ApiApp.'),
        'oauth?': type({
          'callback_url?': type('string').describe(
            'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
          ),
          'scopes?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                "'request_signature' | 'basic_account_info' | 'account_access' | 'signature_request_access' | 'template_access' | 'team_access' | 'api_app_access' | ''",
              ).array(),
            )
            .describe(
              'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
            ),
        }).describe('OAuth related parameters.'),
        'options?': type({
          'can_insert_everywhere?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Determines if signers can use "Insert Everywhere" when signing a document.'),
        }).describe('Additional options supported by API App.'),
        'white_labeling_options?': type({
          'header_background_color?': 'string',
          'legal_version?': "'terms1' | 'terms2'",
          'link_color?': 'string',
          'page_background_color?': 'string',
          'primary_button_color?': 'string',
          'primary_button_color_hover?': 'string',
          'primary_button_text_color?': 'string',
          'primary_button_text_color_hover?': 'string',
          'secondary_button_color?': 'string',
          'secondary_button_color_hover?': 'string',
          'secondary_button_text_color?': 'string',
          'secondary_button_text_color_hover?': 'string',
          'text_color1?': 'string',
          'text_color2?': 'string',
          'reset_to_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Resets white labeling options to defaults. Only useful when updating an API App.',
            ),
        }).describe(
          "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
        ),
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
    validator('param', type({ client_id: 'string' })),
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
    validator('param', type({ client_id: 'string' })),
    validator('json', ApiAppUpdateRequestSchema),
    validator(
      'form',
      type({
        'callback_url?': type('string').describe(
          'The URL at which the API App should receive event callbacks.',
        ),
        'custom_logo_file?': type('File').describe(
          'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
        ),
        'domains?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').and(type('unknown[] <= 10')),
          )
          .describe('The domain names the ApiApp will be associated with.'),
        'name?': type('string').describe('The name you want to assign to the ApiApp.'),
        'oauth?': type({
          'callback_url?': type('string').describe(
            'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
          ),
          'scopes?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                "'request_signature' | 'basic_account_info' | 'account_access' | 'signature_request_access' | 'template_access' | 'team_access' | 'api_app_access' | ''",
              ).array(),
            )
            .describe(
              'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
            ),
        }).describe('OAuth related parameters.'),
        'options?': type({
          'can_insert_everywhere?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Determines if signers can use "Insert Everywhere" when signing a document.'),
        }).describe('Additional options supported by API App.'),
        'white_labeling_options?': type({
          'header_background_color?': 'string',
          'legal_version?': "'terms1' | 'terms2'",
          'link_color?': 'string',
          'page_background_color?': 'string',
          'primary_button_color?': 'string',
          'primary_button_color_hover?': 'string',
          'primary_button_text_color?': 'string',
          'primary_button_text_color_hover?': 'string',
          'secondary_button_color?': 'string',
          'secondary_button_color_hover?': 'string',
          'secondary_button_text_color?': 'string',
          'secondary_button_text_color_hover?': 'string',
          'text_color1?': 'string',
          'text_color2?': 'string',
          'reset_to_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Resets white labeling options to defaults. Only useful when updating an API App.',
            ),
        }).describe(
          "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
        ),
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
    validator('param', type({ client_id: 'string' })),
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
