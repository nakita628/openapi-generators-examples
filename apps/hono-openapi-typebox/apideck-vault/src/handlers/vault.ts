import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConnectionSchema,
  ConnectionImportDataSchema,
  ConsumerSchema,
  SessionSchema,
  UpdateConsumerRequestSchema,
  BadRequestResponseResponse,
  ConsumerRequestCountsInDateRangeResponseResponse,
  CreateConnectionResponseResponse,
  CreateConsumerResponseResponse,
  CreateSessionResponseResponse,
  DeleteConsumerResponseResponse,
  GetConnectionResponseResponse,
  GetConnectionsResponseResponse,
  GetConsumerResponseResponse,
  GetConsumersResponseResponse,
  GetLogsResponseResponse,
  NotFoundResponseResponse,
  PaymentRequiredResponseResponse,
  UnauthorizedResponseResponse,
  UnexpectedErrorResponseResponse,
  UnprocessableResponseResponse,
  UpdateConnectionResponseResponse,
  UpdateConsumerResponseResponse,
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

export const vaultHandler = new Hono()
  .get(
    '/vault/authorize/:service_id/:application_id',
    describeRoute({
      description:
        "__In most cases the authorize link is provided in the ``/connections`` endpoint. Normally you don't need to manually generate these links.__\n\nUse this endpoint to authenticate a user with a connector. It will return a 301 redirect to the downstream connector endpoints.\n\nAuth links will have a state parameter included to verify the validity of the request. This is the url your users will use to activate OAuth supported integration providers.\n\nVault handles the complete Authorization Code Grant Type Flow for you and will redirect you to the dynamic redirect uri you have appended to the url in case this is missing the default redirect uri you have configured for your Unify application.\n",
      operationId: 'connectionsAuthorize',
      responses: {
        '301': { description: 'redirect' },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [],
      summary: 'Authorize',
      tags: ['Connections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ service_id: Type.String(), application_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          state: Type.String(),
          redirect_uri: Type.String(),
          scope: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/callback',
    describeRoute({
      description:
        'This endpoint gets called after the triggering the authorize flow.\n\nCallback links need a state and code parameter to verify the validity of the request.\n',
      operationId: 'connectionsCallback',
      responses: {
        '301': { description: 'callback' },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [],
      summary: 'Callback',
      tags: ['Connections'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ state: Type.String(), code: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/connections',
    describeRoute({
      description:
        'This endpoint includes all the configured integrations and contains the required assets\nto build an integrations page where your users can install integrations.\nOAuth2 supported integrations will contain authorize and revoke links to handle the authentication flows.\n',
      operationId: 'connectionsAll',
      responses: {
        '200': GetConnectionsResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get all connections',
      tags: ['Connections'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api: Type.Optional(Type.String()),
          configured: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-apideck-consumer-id': Type.String(), 'x-apideck-app-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/connections/:unified_api/:service_id',
    describeRoute({
      description: 'Get a connection',
      operationId: 'connectionsOne',
      responses: {
        '200': GetConnectionResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get connection',
      tags: ['Connections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ service_id: Type.String(), unified_api: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-apideck-consumer-id': Type.String(), 'x-apideck-app-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/connections/:unified_api/:service_id',
    describeRoute({
      description: 'Create an authorized connection\n',
      operationId: 'connectionsAdd',
      responses: {
        '200': CreateConnectionResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Create connection',
      tags: ['Connections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ service_id: Type.String(), unified_api: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-apideck-consumer-id': Type.String(), 'x-apideck-app-id': Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(ConnectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vault/connections/:unified_api/:service_id',
    describeRoute({
      description: 'Deletes a connection',
      operationId: 'connectionsDelete',
      responses: {
        '204': { description: 'Resource deleted' },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Deletes a connection',
      tags: ['Connections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ service_id: Type.String(), unified_api: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-apideck-consumer-id': Type.String(), 'x-apideck-app-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vault/connections/:unified_api/:service_id',
    describeRoute({
      description: 'Update a connection',
      operationId: 'connectionsUpdate',
      responses: {
        '200': UpdateConnectionResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Update connection',
      tags: ['Connections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ service_id: Type.String(), unified_api: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-apideck-consumer-id': Type.String(), 'x-apideck-app-id': Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(ConnectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/connections/:unified_api/:service_id/import',
    describeRoute({
      description: 'Import an authorized connection.\n',
      operationId: 'connectionsImport',
      responses: {
        '200': CreateConnectionResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Import connection',
      tags: ['Connections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ service_id: Type.String(), unified_api: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-apideck-consumer-id': Type.String(), 'x-apideck-app-id': Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(ConnectionImportDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/connections/:unified_api/:service_id/token',
    describeRoute({
      description:
        'Get an access token for a connection and store it in Vault. Currently only supported for connections with the client_credentials OAuth grant type.\n\nNote that the access token will not be returned in the response. A 200 response code indicates a valid access token was stored on the connection.\n',
      operationId: 'connectionsToken',
      responses: {
        '200': GetConnectionResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get Access Token',
      tags: ['Connections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ service_id: Type.String(), unified_api: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-apideck-consumer-id': Type.String(), 'x-apideck-app-id': Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({}, { additionalProperties: false }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/connections/:unified_api/:service_id/:resource/config',
    describeRoute({
      description:
        'This endpoint returns custom settings and their defaults required by connection for a given resource.\n',
      operationId: 'connectionSettingsAll',
      responses: {
        '200': GetConnectionResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get resource settings',
      tags: ['Connections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          unified_api: Type.String(),
          service_id: Type.String(),
          resource: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-apideck-consumer-id': Type.String(), 'x-apideck-app-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vault/connections/:unified_api/:service_id/:resource/config',
    describeRoute({
      description: "Update default values for a connection's resource settings",
      operationId: 'connectionSettingsUpdate',
      responses: {
        '200': UpdateConnectionResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Update settings',
      tags: ['Connections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          service_id: Type.String(),
          unified_api: Type.String(),
          resource: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-apideck-consumer-id': Type.String(), 'x-apideck-app-id': Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(ConnectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/consumers',
    describeRoute({
      description:
        'This endpoint includes all application consumers, along with an aggregated count of requests made.\n',
      operationId: 'consumersAll',
      responses: {
        '200': GetConsumersResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get all consumers',
      tags: ['Consumers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-apideck-app-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/consumers',
    describeRoute({
      description: 'Create a consumer',
      operationId: 'consumersAdd',
      responses: {
        '200': CreateConsumerResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Create consumer',
      tags: ['Consumers'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-apideck-app-id': Type.String() }))),
    validator('json', toStandardSchemaV1(ConsumerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/consumers/:consumer_id',
    describeRoute({
      description:
        'Consumer detail including their aggregated counts with the connections they have authorized.\n',
      operationId: 'consumersOne',
      responses: {
        '200': GetConsumerResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get consumer',
      tags: ['Consumers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ consumer_id: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-apideck-app-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vault/consumers/:consumer_id',
    describeRoute({
      description: 'Delete consumer and all their connections, including credentials.',
      operationId: 'consumersDelete',
      responses: {
        '200': DeleteConsumerResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Delete consumer',
      tags: ['Consumers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ consumer_id: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-apideck-app-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vault/consumers/:consumer_id',
    describeRoute({
      description: 'Update consumer metadata such as name and email.',
      operationId: 'consumersUpdate',
      responses: {
        '200': UpdateConsumerResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Update consumer',
      tags: ['Consumers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ consumer_id: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-apideck-app-id': Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateConsumerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/consumers/:consumer_id/stats',
    describeRoute({
      description: 'Get consumer request counts within a given datetime range.\n',
      operationId: 'consumerRequestCountsAll',
      responses: {
        '200': ConsumerRequestCountsInDateRangeResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Consumer request counts',
      tags: ['Consumers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ consumer_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ start_datetime: Type.String(), end_datetime: Type.String() }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-apideck-app-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/logs',
    describeRoute({
      description: 'This endpoint includes all consumer request logs.\n',
      operationId: 'logsAll',
      responses: {
        '200': GetLogsResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get all consumer request logs',
      tags: ['Logs'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(
            Type.Object({
              connector_id: Type.Optional(
                Type.Union([Type.String({ examples: ['crm+salesforce'] }), Type.Null()]),
              ),
              exclude_unified_apis: Type.Optional(
                Type.Union([Type.String({ examples: ['vault,proxy'] }), Type.Null()]),
              ),
              status_code: Type.Optional(
                Type.Union([
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  Type.Null(),
                ]),
              ),
            }),
          ),
          cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-apideck-app-id': Type.String(), 'x-apideck-consumer-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/revoke/:service_id/:application_id',
    describeRoute({
      description:
        "__In most cases the authorize link is provided in the ``/connections`` endpoint. Normally you don't need to manually generate these links.__\n\nUse this endpoint to revoke an existing OAuth connector.\n\nAuth links will have a state parameter included to verify the validity of the request. This is the url your users will use to activate OAuth supported integration providers.\n\nVault handles the complete revoke flow for you and will redirect you to the dynamic redirect uri you have appended to the url in case this is missing the default redirect uri you have configured for your Unify application.\n",
      operationId: 'connectionsRevoke',
      responses: {
        '301': { description: 'redirect' },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [],
      summary: 'Revoke connection',
      tags: ['Connections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ service_id: Type.String(), application_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ state: Type.String(), redirect_uri: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/sessions',
    describeRoute({
      description:
        'Making a POST request to this endpoint will initiate a Hosted Vault session. Redirect the consumer to the returned\nURL to allow temporary access to manage their integrations and settings.\n\nNote: This is a short lived token that will expire after 1 hour (TTL: 3600).\n',
      operationId: 'sessionsCreate',
      responses: {
        '200': CreateSessionResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Create Session',
      tags: ['Sessions'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-apideck-consumer-id': Type.String(), 'x-apideck-app-id': Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(SessionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
