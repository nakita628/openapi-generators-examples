import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const hooksHandler = new Hono()
  .get(
    '/hooks/:integrationId/:token',
    describeRoute({
      tags: ['Incoming Webhooks'],
      summary: 'Execute Incoming Webhook',
      description:
        "Send data to an incoming webhook created under **Manage** → **Workspace** → **Integrations**. For setup details, see <a href='https://docs.rocket.chat/docs/integrations' target='_blank'>Integrations</a>.\n\nAuthentication uses the integration ID and token in the URL. User auth headers are not required.\n\nRequests are limited by the workspace API rate limiter (**Manage** → **Workspace** → **Settings** → **Rate Limiter** → **API Rate Limiter**). The limit is applied to the webhook path. The same webhook shares one rate-limit budget across different query strings and hosts.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Rate limit keyed by webhook path only, ignoring query string and host. |",
      operationId: 'get-hooks-integrationId-token',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.Boolean()) })),
              ),
              examples: { 'Example 1': { value: { success: true } } },
            },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'Error, too many requests. Please slow down. You must wait 28 seconds before trying this endpoint again. [error-too-many-requests]',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ integrationId: Type.String(), token: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks/:integrationId/:token',
    describeRoute({
      tags: ['Incoming Webhooks'],
      summary: 'Execute Incoming Webhook',
      description:
        "Send data to an incoming webhook created under **Manage** → **Workspace** → **Integrations**. For setup details, see <a href='https://docs.rocket.chat/docs/integrations' target='_blank'>Integrations</a>.\n\nAuthentication uses the integration ID and token in the URL. User auth headers are not required.\n\nRequests are limited by the workspace API rate limiter (**Manage** → **Workspace** → **Settings** → **Rate Limiter** → **API Rate Limiter**). The limit is applied to the webhook path. The same webhook shares one rate-limit budget across different query strings and hosts.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Rate limit keyed by webhook path only, ignoring query string and host. |",
      operationId: 'post-hooks-integrationId-token',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.Boolean()) })),
              ),
              examples: { 'Example 1': { value: { success: true } } },
            },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'Error, too many requests. Please slow down. You must wait 28 seconds before trying this endpoint again. [error-too-many-requests]',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ integrationId: Type.String(), token: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ text: Type.String({ description: 'The message text to post.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
