import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AuthProviderSchema, WebhookSchema, WebhookLogSchema } from '../components'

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

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Number({ description: 'total number of results' })),
                    webhooks: Type.Array(WebhookSchema),
                  }),
                ),
              ),
            },
          },
          description: 'webhooks',
        },
      },
      summary: 'Get webhooks',
      tags: ['Administration'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
          description: 'Successful POST on Webhook resource',
        },
      },
      summary: 'Adds a new webhook',
      tags: ['Administration'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          event: Type.Optional(Type.String({ description: 'The webhook event' })),
          id_auth: Type.Optional(
            Type.String({
              description: 'The webhook authentication process to use (its ID or its name)',
            }),
          ),
          id_service: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          id_user: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          params: Type.Optional(
            Type.String({
              description:
                'The webhook parameters as an object with three keys: type, key and value',
            }),
          ),
          url: Type.Optional(Type.String({ description: 'The webhook callback url' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks',
    describeRoute({
      description: 'Updates the deleted field with the date of the deletion<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
          description: 'Successful DELETE on Webhook resource',
        },
      },
      summary: 'Deletes all webhooks',
      tags: ['Administration'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/auth',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    authproviders: Type.Array(AuthProviderSchema),
                    total: Type.Optional(Type.Number({ description: 'total number of results' })),
                  }),
                ),
              ),
            },
          },
          description: 'authproviders',
        },
      },
      summary: 'Get webhooks authentication types',
      tags: ['Administration'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/auth',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthProviderSchema)) },
          },
          description: 'Successful POST on AuthProvider resource',
        },
      },
      summary: 'Adds a new webhook authentication type',
      tags: ['Administration'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          config: Type.Optional(
            Type.String({
              description:
                'The authentication process configuration. A dict contains either the certificate',
            }),
          ),
          name: Type.String({
            description: 'The name of the authentication process to differentiate',
          }),
          type: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/auth',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthProviderSchema)) },
          },
          description: 'Successful DELETE on AuthProvider resource',
        },
      },
      summary: 'Deletes all webhook authentication types',
      tags: ['Administration'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/auth/:id_auth',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthProviderSchema)) },
          },
          description: 'Successful PUT on AuthProvider resource',
        },
      },
      summary: 'Updates the webhook authentication type',
      tags: ['Administration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_auth: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          config: Type.Optional(
            Type.String({
              description:
                'The authentication process configuration. A dict containt either the certificate',
            }),
          ),
          name: Type.String({
            description: 'The name of the authentication process to differentiate',
          }),
          type: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/auth/:id_auth',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthProviderSchema)) },
          },
          description: 'Successful POST on AuthProvider resource',
        },
      },
      summary: 'Updates the webhook authentication type',
      tags: ['Administration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_auth: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          config: Type.Optional(
            Type.String({
              description:
                'The authentication process configuration. A dict containing either the certificate',
            }),
          ),
          name: Type.String({
            description: 'The name of the authentication process to differentiate',
          }),
          type: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/auth/:id_auth',
    describeRoute({
      description: 'Updates the deleted field with the date of the deletion<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthProviderSchema)) },
          },
          description: 'Successful DELETE on AuthProvider resource',
        },
      },
      summary: 'Deletes the webhook authentication type',
      tags: ['Administration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_auth: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:id_webhook',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
          description: 'Successful PUT on Webhook resource',
        },
      },
      summary: 'Updates a webhook',
      tags: ['Administration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_webhook: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          deleted: Type.Optional(
            Type.String({ description: "a date to delete the webhook or 'null' to enable it" }),
          ),
          event: Type.Optional(Type.String({ description: 'The webhook event' })),
          id_auth: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          id_service: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          id_user: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          url: Type.Optional(Type.String({ description: 'The webhook callback url' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:id_webhook',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
          description: 'Successful POST on Webhook resource',
        },
      },
      summary: 'Updates a webhook',
      tags: ['Administration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_webhook: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          deleted: Type.Optional(
            Type.String({ description: "a date to delete the webhook or 'null' to enable it" }),
          ),
          event: Type.Optional(Type.String({ description: 'The webhook event' })),
          id_auth: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          id_service: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          id_user: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          url: Type.Optional(Type.String({ description: 'The webhook callback url' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id_webhook',
    describeRoute({
      description: 'Updates the deleted field with the date of the deletion<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
          description: 'Successful DELETE on Webhook resource',
        },
      },
      summary: 'Deletes a webhook',
      tags: ['Administration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_webhook: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id_webhook/add_to_data',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Number({ description: 'total number of results' })),
                    webhooks: Type.Array(WebhookSchema),
                  }),
                ),
              ),
            },
          },
          description: 'webhooks',
        },
      },
      summary:
        'retrieve the list of the value to add in webhooks when sending the requested webhook',
      tags: ['Administration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_webhook: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:id_webhook/add_to_data',
    describeRoute({
      description:
        'For each parameter, a value will be added in the webhook data. Use the key to set the name of the field. The values that can be added are to be found in the user configuration.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
          description: 'Successful POST on Webhook resource',
        },
      },
      summary: 'Setup a field to store in user config when calling the endpoint',
      tags: ['Administration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_webhook: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id_webhook/add_to_data',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
          description: 'Successful DELETE on Webhook resource',
        },
      },
      summary: 'delete all entries',
      tags: ['Administration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_webhook: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id_webhook/add_to_data/:key',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
          description: 'Successful GET on Webhook resource',
        },
      },
      summary: 'retrieve the value to add in the requested webhook for the requested name',
      tags: ['Administration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_webhook: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          key: Type.String(),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:id_webhook/add_to_data/:key',
    describeRoute({
      description:
        'For each parameter, a value will be added in the webhook data. Use the key to set the name of the field. The values that can be added are to be found in the user configuration.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
          description: 'Successful POST on Webhook resource',
        },
      },
      summary: 'upate the requested field to store in user config when calling the endpoint',
      tags: ['Administration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_webhook: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          key: Type.String(),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id_webhook/add_to_data/:key',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
          description: 'Successful DELETE on Webhook resource',
        },
      },
      summary: 'delete the requested entry',
      tags: ['Administration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_webhook: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          key: Type.String(),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id_webhook/logs',
    describeRoute({
      description:
        'Get logs of the webhooks.<br><br>By default, it selects logs for the last month. You can use "min_date" and "max_date" to change boundary dates.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Number({ description: 'total number of results' })),
                    webhooklogs: Type.Array(WebhookLogSchema),
                  }),
                ),
              ),
            },
          },
          description: 'webhooklogs',
        },
      },
      summary: 'Get webhooks logs.',
      tags: ['Administration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_webhook: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id_user: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          min_date: Type.Optional(Type.String({ format: 'date' })),
          max_date: Type.Optional(Type.String({ format: 'date' })),
          expand: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
