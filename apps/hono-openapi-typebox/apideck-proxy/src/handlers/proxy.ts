import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OkResponse, ProxyErrorResponse, UnauthorizedResponse } from '../components'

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

export const proxyHandler = new Hono()
  .get(
    '/proxy',
    describeRoute({
      description:
        'Proxies a downstream GET request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
      operationId: 'getProxy',
      responses: { '200': OkResponse, '401': UnauthorizedResponse, default: ProxyErrorResponse },
      security: [{ apiKey: [] }],
      summary: 'GET',
      tags: ['Execute'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.String(),
          'x-apideck-downstream-url': Type.String(),
          'x-apideck-downstream-authorization': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/proxy',
    describeRoute({
      description:
        'Proxies a downstream PUT request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
      operationId: 'putProxy',
      responses: { '200': OkResponse, '401': UnauthorizedResponse, default: ProxyErrorResponse },
      security: [{ apiKey: [] }],
      summary: 'PUT',
      tags: ['Execute'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.String(),
          'x-apideck-downstream-url': Type.String(),
          'x-apideck-downstream-authorization': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proxy',
    describeRoute({
      description:
        'Proxies a downstream POST request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
      operationId: 'postProxy',
      responses: { '200': OkResponse, '401': UnauthorizedResponse, default: ProxyErrorResponse },
      security: [{ apiKey: [] }],
      summary: 'POST',
      tags: ['Execute'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.String(),
          'x-apideck-downstream-url': Type.String(),
          'x-apideck-downstream-authorization': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/proxy',
    describeRoute({
      description:
        'Proxies a downstream DELETE request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
      operationId: 'deleteProxy',
      responses: { '200': OkResponse, '401': UnauthorizedResponse, default: ProxyErrorResponse },
      security: [{ apiKey: [] }],
      summary: 'DELETE',
      tags: ['Execute'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.String(),
          'x-apideck-downstream-url': Type.String(),
          'x-apideck-downstream-authorization': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/proxy',
    describeRoute({
      description:
        'Proxies a downstream OPTION request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
      operationId: 'optionsProxy',
      responses: { '200': OkResponse, '401': UnauthorizedResponse, default: ProxyErrorResponse },
      security: [{ apiKey: [] }],
      summary: 'OPTIONS',
      tags: ['Execute'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.String(),
          'x-apideck-downstream-url': Type.String(),
          'x-apideck-downstream-authorization': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/proxy',
    describeRoute({
      description:
        'Proxies a downstream PATCH request to a service and injects the necessary credentials into a request stored in Vault. This allows you to have an additional security layer and logging without needing to rely on Unify for normalization.\n**Note**: Vault will proxy all data to the downstream URL and method/verb in the headers.\n',
      operationId: 'patchProxy',
      responses: { '200': OkResponse, '401': UnauthorizedResponse, default: ProxyErrorResponse },
      security: [{ apiKey: [] }],
      summary: 'PATCH',
      tags: ['Execute'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.String(),
          'x-apideck-downstream-url': Type.String(),
          'x-apideck-downstream-authorization': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
