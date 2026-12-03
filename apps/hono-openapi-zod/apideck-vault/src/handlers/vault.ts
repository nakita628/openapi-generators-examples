import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ service_id: z.string(), application_id: z.string() })),
    validator(
      'query',
      z.object({
        state: z.string(),
        redirect_uri: z.string(),
        scope: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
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
    validator('query', z.object({ state: z.string(), code: z.string() })),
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
      z.object({ api: z.string().exactOptional(), configured: z.stringbool().exactOptional() }),
    ),
    validator(
      'header',
      z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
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
    validator('param', z.object({ service_id: z.string(), unified_api: z.string() })),
    validator(
      'header',
      z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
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
    validator('param', z.object({ service_id: z.string(), unified_api: z.string() })),
    validator(
      'header',
      z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
    ),
    validator('json', ConnectionSchema),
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
    validator('param', z.object({ service_id: z.string(), unified_api: z.string() })),
    validator(
      'header',
      z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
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
    validator('param', z.object({ service_id: z.string(), unified_api: z.string() })),
    validator(
      'header',
      z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
    ),
    validator('json', ConnectionSchema),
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
    validator('param', z.object({ service_id: z.string(), unified_api: z.string() })),
    validator(
      'header',
      z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
    ),
    validator('json', ConnectionImportDataSchema),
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
    validator('param', z.object({ service_id: z.string(), unified_api: z.string() })),
    validator(
      'header',
      z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
    ),
    validator('json', z.strictObject({})),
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
      z.object({ unified_api: z.string(), service_id: z.string(), resource: z.string() }),
    ),
    validator(
      'header',
      z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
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
      z.object({ service_id: z.string(), unified_api: z.string(), resource: z.string() }),
    ),
    validator(
      'header',
      z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
    ),
    validator('json', ConnectionSchema),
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
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-apideck-app-id': z.string() })),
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
    validator('header', z.object({ 'x-apideck-app-id': z.string() })),
    validator('json', ConsumerSchema),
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
    validator('param', z.object({ consumer_id: z.string() })),
    validator('header', z.object({ 'x-apideck-app-id': z.string() })),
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
    validator('param', z.object({ consumer_id: z.string() })),
    validator('header', z.object({ 'x-apideck-app-id': z.string() })),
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
    validator('param', z.object({ consumer_id: z.string() })),
    validator('header', z.object({ 'x-apideck-app-id': z.string() })),
    validator('json', UpdateConsumerRequestSchema),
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
    validator('param', z.object({ consumer_id: z.string() })),
    validator('query', z.object({ start_datetime: z.string(), end_datetime: z.string() })),
    validator('header', z.object({ 'x-apideck-app-id': z.string() })),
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
      z.object({
        filter: z
          .object({
            connector_id: z
              .string()
              .nullable()
              .meta({ examples: ['crm+salesforce'] })
              .exactOptional(),
            exclude_unified_apis: z
              .string()
              .nullable()
              .meta({ examples: ['vault,proxy'] })
              .exactOptional(),
            status_code: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .nullable()
                  .meta({ examples: [201] }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({ 'x-apideck-app-id': z.string(), 'x-apideck-consumer-id': z.string() }),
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
    validator('param', z.object({ service_id: z.string(), application_id: z.string() })),
    validator('query', z.object({ state: z.string(), redirect_uri: z.string() })),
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
      z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
    ),
    validator('json', SessionSchema),
    (c) => { throw new Error('Not implemented') },
  )
