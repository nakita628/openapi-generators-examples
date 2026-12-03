import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(ApiAppGetResponseSchema)),
              examples: { example: { $ref: '#/components/examples/ApiAppCreateResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('json', Schema.toStandardSchemaV1(ApiAppCreateRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callback_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL at which the ApiApp should receive event callbacks.',
            }),
          ),
          custom_logo_file: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
            }),
          ),
          domains: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
            ),
          ).annotate({ description: 'The domain names the ApiApp will be associated with.' }),
          name: Schema.String.annotate({
            description: 'The name you want to assign to the ApiApp.',
          }),
          oauth: Schema.optionalKey(
            Schema.Struct({
              callback_url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
                }),
              ),
              scopes: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Literals([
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
                ).annotate({
                  description:
                    'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
                }),
              ),
            }).annotate({ description: 'OAuth related parameters.' }),
          ),
          options: Schema.Struct({
            can_insert_everywhere: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
              .annotate({
                description:
                  'Determines if signers can use "Insert Everywhere" when signing a document.',
              }),
          }).annotate({ description: 'Additional options supported by API App.' }),
          white_labeling_options: Schema.Struct({
            header_background_color: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#1a1a1a')),
            ),
            legal_version: Schema.Literals(['terms1', 'terms2']).pipe(
              Schema.withDecodingDefaultType(Effect.succeed('terms1')),
            ),
            link_color: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#0061FE')),
            ),
            page_background_color: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#f7f8f9')),
            ),
            primary_button_color: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#0061FE')),
            ),
            primary_button_color_hover: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#0061FE')),
            ),
            primary_button_text_color: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#ffffff')),
            ),
            primary_button_text_color_hover: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#ffffff')),
            ),
            secondary_button_color: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#ffffff')),
            ),
            secondary_button_color_hover: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#ffffff')),
            ),
            secondary_button_text_color: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#0061FE')),
            ),
            secondary_button_text_color_hover: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#0061FE')),
            ),
            text_color1: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#808080')),
            ),
            text_color2: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#ffffff')),
            ),
            reset_to_default: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .annotate({
                  description:
                    'Resets white labeling options to defaults. Only useful when updating an API App.',
                }),
            ),
          }).annotate({
            description:
              "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
          }),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(ApiAppGetResponseSchema)),
              examples: { example: { $ref: '#/components/examples/ApiAppGetResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(ApiAppGetResponseSchema)),
              examples: { example: { $ref: '#/components/examples/ApiAppUpdateResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ApiAppUpdateRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callback_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL at which the API App should receive event callbacks.',
            }),
          ),
          custom_logo_file: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
            }),
          ),
          domains: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(10))),
            ).annotate({ description: 'The domain names the ApiApp will be associated with.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name you want to assign to the ApiApp.' }),
          ),
          oauth: Schema.optionalKey(
            Schema.Struct({
              callback_url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
                }),
              ),
              scopes: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Literals([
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
                ).annotate({
                  description:
                    'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
                }),
              ),
            }).annotate({ description: 'OAuth related parameters.' }),
          ),
          options: Schema.Struct({
            can_insert_everywhere: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
              .annotate({
                description:
                  'Determines if signers can use "Insert Everywhere" when signing a document.',
              }),
          }).annotate({ description: 'Additional options supported by API App.' }),
          white_labeling_options: Schema.Struct({
            header_background_color: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#1a1a1a')),
            ),
            legal_version: Schema.Literals(['terms1', 'terms2']).pipe(
              Schema.withDecodingDefaultType(Effect.succeed('terms1')),
            ),
            link_color: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#0061FE')),
            ),
            page_background_color: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#f7f8f9')),
            ),
            primary_button_color: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#0061FE')),
            ),
            primary_button_color_hover: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#0061FE')),
            ),
            primary_button_text_color: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#ffffff')),
            ),
            primary_button_text_color_hover: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#ffffff')),
            ),
            secondary_button_color: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#ffffff')),
            ),
            secondary_button_color_hover: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#ffffff')),
            ),
            secondary_button_text_color: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#0061FE')),
            ),
            secondary_button_text_color_hover: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#0061FE')),
            ),
            text_color1: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#808080')),
            ),
            text_color2: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('#ffffff')),
            ),
            reset_to_default: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .annotate({
                  description:
                    'Resets white labeling options to defaults. Only useful when updating an API App.',
                }),
            ),
          }).annotate({
            description:
              "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
          }),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(ApiAppListResponseSchema)),
              examples: { example: { $ref: '#/components/examples/ApiAppListResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
