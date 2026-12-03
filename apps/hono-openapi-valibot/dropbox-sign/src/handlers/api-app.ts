import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        callback_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL at which the ApiApp should receive event callbacks.'),
          ),
        ),
        custom_logo_file: v.optional(
          v.pipe(
            v.file(),
            v.description(
              'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
            ),
          ),
        ),
        domains: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.minLength(1),
            v.maxLength(10),
          ),
          v.description('The domain names the ApiApp will be associated with.'),
        ),
        name: v.pipe(v.string(), v.description('The name you want to assign to the ApiApp.')),
        oauth: v.optional(
          v.pipe(
            v.partial(
              v.object({
                callback_url: v.pipe(
                  v.string(),
                  v.description(
                    'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
                  ),
                ),
                scopes: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.picklist([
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
                  ),
                  v.description(
                    'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
                  ),
                ),
              }),
            ),
            v.description('OAuth related parameters.'),
          ),
        ),
        options: v.optional(
          v.pipe(
            v.object({
              can_insert_everywhere: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'false',
                ),
                v.description(
                  'Determines if signers can use "Insert Everywhere" when signing a document.',
                ),
              ),
            }),
            v.description('Additional options supported by API App.'),
          ),
        ),
        white_labeling_options: v.optional(
          v.pipe(
            v.object({
              header_background_color: v.optional(v.string(), '#1a1a1a'),
              legal_version: v.optional(v.picklist(['terms1', 'terms2']), 'terms1'),
              link_color: v.optional(v.string(), '#0061FE'),
              page_background_color: v.optional(v.string(), '#f7f8f9'),
              primary_button_color: v.optional(v.string(), '#0061FE'),
              primary_button_color_hover: v.optional(v.string(), '#0061FE'),
              primary_button_text_color: v.optional(v.string(), '#ffffff'),
              primary_button_text_color_hover: v.optional(v.string(), '#ffffff'),
              secondary_button_color: v.optional(v.string(), '#ffffff'),
              secondary_button_color_hover: v.optional(v.string(), '#ffffff'),
              secondary_button_text_color: v.optional(v.string(), '#0061FE'),
              secondary_button_text_color_hover: v.optional(v.string(), '#0061FE'),
              text_color1: v.optional(v.string(), '#808080'),
              text_color2: v.optional(v.string(), '#ffffff'),
              reset_to_default: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Resets white labeling options to defaults. Only useful when updating an API App.',
                  ),
                ),
              ),
            }),
            v.description(
              "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
            ),
          ),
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
    validator('param', v.object({ client_id: v.string() })),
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
    validator('param', v.object({ client_id: v.string() })),
    validator('json', ApiAppUpdateRequestSchema),
    validator(
      'form',
      v.partial(
        v.object({
          callback_url: v.pipe(
            v.string(),
            v.description('The URL at which the API App should receive event callbacks.'),
          ),
          custom_logo_file: v.pipe(
            v.file(),
            v.description(
              'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
            ),
          ),
          domains: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
              v.maxLength(10),
            ),
            v.description('The domain names the ApiApp will be associated with.'),
          ),
          name: v.pipe(v.string(), v.description('The name you want to assign to the ApiApp.')),
          oauth: v.pipe(
            v.partial(
              v.object({
                callback_url: v.pipe(
                  v.string(),
                  v.description(
                    'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
                  ),
                ),
                scopes: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.picklist([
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
                  ),
                  v.description(
                    'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
                  ),
                ),
              }),
            ),
            v.description('OAuth related parameters.'),
          ),
          options: v.pipe(
            v.object({
              can_insert_everywhere: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'false',
                ),
                v.description(
                  'Determines if signers can use "Insert Everywhere" when signing a document.',
                ),
              ),
            }),
            v.description('Additional options supported by API App.'),
          ),
          white_labeling_options: v.pipe(
            v.object({
              header_background_color: v.optional(v.string(), '#1a1a1a'),
              legal_version: v.optional(v.picklist(['terms1', 'terms2']), 'terms1'),
              link_color: v.optional(v.string(), '#0061FE'),
              page_background_color: v.optional(v.string(), '#f7f8f9'),
              primary_button_color: v.optional(v.string(), '#0061FE'),
              primary_button_color_hover: v.optional(v.string(), '#0061FE'),
              primary_button_text_color: v.optional(v.string(), '#ffffff'),
              primary_button_text_color_hover: v.optional(v.string(), '#ffffff'),
              secondary_button_color: v.optional(v.string(), '#ffffff'),
              secondary_button_color_hover: v.optional(v.string(), '#ffffff'),
              secondary_button_text_color: v.optional(v.string(), '#0061FE'),
              secondary_button_text_color_hover: v.optional(v.string(), '#0061FE'),
              text_color1: v.optional(v.string(), '#808080'),
              text_color2: v.optional(v.string(), '#ffffff'),
              reset_to_default: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Resets white labeling options to defaults. Only useful when updating an API App.',
                  ),
                ),
              ),
            }),
            v.description(
              "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
            ),
          ),
        }),
      ),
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
    validator('param', v.object({ client_id: v.string() })),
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
