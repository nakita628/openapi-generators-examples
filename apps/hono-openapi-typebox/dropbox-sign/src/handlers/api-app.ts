import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiAppCreateRequestSchema,
  ApiAppUpdateRequestSchema,
  SubOAuthSchema,
  ApiAppGetResponseSchema,
  ApiAppListResponseSchema,
  ErrorResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(ApiAppGetResponseSchema)),
              examples: { example: { $ref: '#/components/examples/ApiAppCreateResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('json', toStandardSchemaV1(ApiAppCreateRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          callback_url: Type.Optional(
            Type.String({
              description: 'The URL at which the ApiApp should receive event callbacks.',
            }),
          ),
          custom_logo_file: Type.Optional(
            Type.String({
              description:
                'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
            }),
          ),
          domains: Type.Array(Type.String(), {
            minItems: 1,
            maxItems: 10,
            description: 'The domain names the ApiApp will be associated with.',
          }),
          name: Type.String({ description: 'The name you want to assign to the ApiApp.' }),
          oauth: Type.Optional(SubOAuthSchema),
          options: Type.Optional(
            Type.Object(
              {
                can_insert_everywhere: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: 'Additional options supported by API App.' },
            ),
          ),
          white_labeling_options: Type.Optional(
            Type.Object(
              {
                header_background_color: Type.Optional(Type.String({ default: '#1a1a1a' })),
                legal_version: Type.Optional(
                  Type.Union([Type.Literal('terms1'), Type.Literal('terms2')], {
                    default: 'terms1',
                  }),
                ),
                link_color: Type.Optional(Type.String({ default: '#0061FE' })),
                page_background_color: Type.Optional(Type.String({ default: '#f7f8f9' })),
                primary_button_color: Type.Optional(Type.String({ default: '#0061FE' })),
                primary_button_color_hover: Type.Optional(Type.String({ default: '#0061FE' })),
                primary_button_text_color: Type.Optional(Type.String({ default: '#ffffff' })),
                primary_button_text_color_hover: Type.Optional(Type.String({ default: '#ffffff' })),
                secondary_button_color: Type.Optional(Type.String({ default: '#ffffff' })),
                secondary_button_color_hover: Type.Optional(Type.String({ default: '#ffffff' })),
                secondary_button_text_color: Type.Optional(Type.String({ default: '#0061FE' })),
                secondary_button_text_color_hover: Type.Optional(
                  Type.String({ default: '#0061FE' }),
                ),
                text_color1: Type.Optional(Type.String({ default: '#808080' })),
                text_color2: Type.Optional(Type.String({ default: '#ffffff' })),
                reset_to_default: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              {
                description:
                  "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
              },
            ),
          ),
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
              schema: resolver(toStandardSchemaV1(ApiAppGetResponseSchema)),
              examples: { example: { $ref: '#/components/examples/ApiAppGetResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ client_id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(ApiAppGetResponseSchema)),
              examples: { example: { $ref: '#/components/examples/ApiAppUpdateResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ client_id: Type.String() }))),
    validator('json', toStandardSchemaV1(ApiAppUpdateRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          callback_url: Type.Optional(
            Type.String({
              description: 'The URL at which the API App should receive event callbacks.',
            }),
          ),
          custom_logo_file: Type.Optional(
            Type.String({
              description:
                'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
            }),
          ),
          domains: Type.Optional(
            Type.Array(Type.String(), {
              maxItems: 10,
              description: 'The domain names the ApiApp will be associated with.',
            }),
          ),
          name: Type.Optional(
            Type.String({ description: 'The name you want to assign to the ApiApp.' }),
          ),
          oauth: Type.Optional(SubOAuthSchema),
          options: Type.Optional(
            Type.Object(
              {
                can_insert_everywhere: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      default: 'false',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: 'Additional options supported by API App.' },
            ),
          ),
          white_labeling_options: Type.Optional(
            Type.Object(
              {
                header_background_color: Type.Optional(Type.String({ default: '#1a1a1a' })),
                legal_version: Type.Optional(
                  Type.Union([Type.Literal('terms1'), Type.Literal('terms2')], {
                    default: 'terms1',
                  }),
                ),
                link_color: Type.Optional(Type.String({ default: '#0061FE' })),
                page_background_color: Type.Optional(Type.String({ default: '#f7f8f9' })),
                primary_button_color: Type.Optional(Type.String({ default: '#0061FE' })),
                primary_button_color_hover: Type.Optional(Type.String({ default: '#0061FE' })),
                primary_button_text_color: Type.Optional(Type.String({ default: '#ffffff' })),
                primary_button_text_color_hover: Type.Optional(Type.String({ default: '#ffffff' })),
                secondary_button_color: Type.Optional(Type.String({ default: '#ffffff' })),
                secondary_button_color_hover: Type.Optional(Type.String({ default: '#ffffff' })),
                secondary_button_text_color: Type.Optional(Type.String({ default: '#0061FE' })),
                secondary_button_text_color_hover: Type.Optional(
                  Type.String({ default: '#0061FE' }),
                ),
                text_color1: Type.Optional(Type.String({ default: '#808080' })),
                text_color2: Type.Optional(Type.String({ default: '#ffffff' })),
                reset_to_default: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              {
                description:
                  "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
              },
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
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ client_id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(ApiAppListResponseSchema)),
              examples: { example: { $ref: '#/components/examples/ApiAppListResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
