import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { OkResponse, ProxyErrorResponse, UnauthorizedResponse } from '../components'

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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
          'x-apideck-service-id': Schema.String,
          'x-apideck-downstream-url': Schema.String,
          'x-apideck-downstream-authorization': Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
          'x-apideck-service-id': Schema.String,
          'x-apideck-downstream-url': Schema.String,
          'x-apideck-downstream-authorization': Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
          'x-apideck-service-id': Schema.String,
          'x-apideck-downstream-url': Schema.String,
          'x-apideck-downstream-authorization': Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
          'x-apideck-service-id': Schema.String,
          'x-apideck-downstream-url': Schema.String,
          'x-apideck-downstream-authorization': Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
          'x-apideck-service-id': Schema.String,
          'x-apideck-downstream-url': Schema.String,
          'x-apideck-downstream-authorization': Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
          'x-apideck-service-id': Schema.String,
          'x-apideck-downstream-url': Schema.String,
          'x-apideck-downstream-authorization': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
