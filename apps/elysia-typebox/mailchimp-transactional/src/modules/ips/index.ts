import { Elysia } from 'elysia'
import {
  ApiKeySchema,
  ErrorSchema,
  IPSchema,
  IPInvalidCustomDnsErrorSchema,
  IPInvalidDeletePoolErrorSchema,
  IPInvalidEmptyDefaultPoolErrorSchema,
  IPNotFoundErrorSchema,
  IPOrPoolNotFoundErrorSchema,
  IPPoolNotFoundErrorSchema,
  IPsCancelWarmupRequestSchema,
  IPsCheckCustomDnsRequestSchema,
  IPsCheckCustomDnsResponseSchema,
  IPsCreatePoolRequestSchema,
  IPsDeletePoolRequestSchema,
  IPsDeletePoolResponseSchema,
  IPsDeleteRequestSchema,
  IPsDeleteResponseSchema,
  IPsInfoRequestSchema,
  IPsListPoolsRequestSchema,
  IPsListPoolsResponseSchema,
  IPsListRequestSchema,
  IPsListResponseSchema,
  IPsPoolSchema,
  IPsPoolInfoRequestSchema,
  IPsProvisionRequestSchema,
  IPsProvisionResponseSchema,
  IPsSetCustomDnsRequestSchema,
  IPsSetPoolRequestSchema,
  IPsStartWarmupRequestSchema,
  IPsWarmupStatusSchema,
  InvalidKeyErrorSchema,
  PaymentRequiredErrorSchema,
  ServerErrorSchema,
} from '../../components/schemas'
import { IpsModel } from './model'

export const ips = new Elysia()
  .model({
    ApiKey: ApiKeySchema,
    Error: ErrorSchema,
    IP: IPSchema,
    IPInvalidCustomDnsError: IPInvalidCustomDnsErrorSchema,
    IPInvalidDeletePoolError: IPInvalidDeletePoolErrorSchema,
    IPInvalidEmptyDefaultPoolError: IPInvalidEmptyDefaultPoolErrorSchema,
    IPNotFoundError: IPNotFoundErrorSchema,
    IPOrPoolNotFoundError: IPOrPoolNotFoundErrorSchema,
    IPPoolNotFoundError: IPPoolNotFoundErrorSchema,
    IPsCancelWarmupRequest: IPsCancelWarmupRequestSchema,
    IPsCheckCustomDnsRequest: IPsCheckCustomDnsRequestSchema,
    IPsCheckCustomDnsResponse: IPsCheckCustomDnsResponseSchema,
    IPsCreatePoolRequest: IPsCreatePoolRequestSchema,
    IPsDeletePoolRequest: IPsDeletePoolRequestSchema,
    IPsDeletePoolResponse: IPsDeletePoolResponseSchema,
    IPsDeleteRequest: IPsDeleteRequestSchema,
    IPsDeleteResponse: IPsDeleteResponseSchema,
    IPsInfoRequest: IPsInfoRequestSchema,
    IPsListPoolsRequest: IPsListPoolsRequestSchema,
    IPsListPoolsResponse: IPsListPoolsResponseSchema,
    IPsListRequest: IPsListRequestSchema,
    IPsListResponse: IPsListResponseSchema,
    IPsPool: IPsPoolSchema,
    IPsPoolInfoRequest: IPsPoolInfoRequestSchema,
    IPsProvisionRequest: IPsProvisionRequestSchema,
    IPsProvisionResponse: IPsProvisionResponseSchema,
    IPsSetCustomDnsRequest: IPsSetCustomDnsRequestSchema,
    IPsSetPoolRequest: IPsSetPoolRequestSchema,
    IPsStartWarmupRequest: IPsStartWarmupRequestSchema,
    IPsWarmupStatus: IPsWarmupStatusSchema,
    InvalidKeyError: InvalidKeyErrorSchema,
    PaymentRequiredError: PaymentRequiredErrorSchema,
    ServerError: ServerErrorSchema,
  })
  .post('/ips/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IPsListRequest',
    response: { 200: 'IPsListResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['IPs'],
      summary: 'List dedicated IPs',
      description: 'Lists your dedicated IPs.',
      operationId: 'ips/list',
    },
  })
  .post('/ips/info', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IPsInfoRequest',
    response: { 200: 'IP', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['IPs'],
      summary: 'Get dedicated IP information',
      description: 'Retrieves information about a single dedicated IP.',
      operationId: 'ips/info',
    },
  })
  .post('/ips/provision', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IPsProvisionRequest',
    response: {
      200: 'IPsProvisionResponse',
      401: 'InvalidKeyError',
      402: 'PaymentRequiredError',
      404: 'IPPoolNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['IPs'],
      summary: 'Request dedicated IP provisioning',
      description:
        'Requests an additional dedicated IP for your account. Accounts may have one outstanding request at any time, and provisioning requests are processed within 24 hours.',
      operationId: 'ips/provision',
    },
  })
  .post('/ips/start-warmup', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IPsStartWarmupRequest',
    response: { 200: 'IP', 401: 'InvalidKeyError', 404: 'IPNotFoundError', 500: 'ServerError' },
    detail: {
      tags: ['IPs'],
      summary: 'Start IP warmup process',
      description:
        'Begins the warmup process for a dedicated IP. During the warmup process, Mandrill will gradually increase the percentage of your mail that is sent over the warming-up IP, over a period of roughly 30 days. The rest of your mail will be sent over shared IPs or other dedicated IPs in the same pool.',
      operationId: 'ips/start-warmup',
    },
  })
  .post('/ips/cancel-warmup', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IPsCancelWarmupRequest',
    response: { 200: 'IP', 401: 'InvalidKeyError', 404: 'IPNotFoundError', 500: 'ServerError' },
    detail: {
      tags: ['IPs'],
      summary: 'Cancel IP warmup process',
      description: 'Cancels the warmup process for a dedicated IP.',
      operationId: 'ips/cancel-warmup',
    },
  })
  .post('/ips/set-pool', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IPsSetPoolRequest',
    response: {
      200: 'IP',
      400: 'IPInvalidEmptyDefaultPoolError',
      401: 'InvalidKeyError',
      404: 'IPOrPoolNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['IPs'],
      summary: 'Move IP to different pool',
      description: 'Moves a dedicated IP to a different pool.',
      operationId: 'ips/set-pool',
    },
  })
  .post('/ips/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IPsDeleteRequest',
    response: { 200: 'IPsDeleteResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['IPs'],
      summary: 'Delete dedicated IP',
      description: 'Deletes a dedicated IP. This is permanent and cannot be undone.',
      operationId: 'ips/delete',
    },
  })
  .post('/ips/list-pools', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IPsListPoolsRequest',
    response: { 200: 'IPsListPoolsResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['IPs'],
      summary: 'List dedicated IP pools',
      description: 'Lists your dedicated IP pools.',
      operationId: 'ips/list-pools',
    },
  })
  .post('/ips/pool-info', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IPsPoolInfoRequest',
    response: {
      200: 'IPsPool',
      401: 'InvalidKeyError',
      404: 'IPPoolNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['IPs'],
      summary: 'Get pool information',
      description: 'Describes a single dedicated IP pool.',
      operationId: 'ips/pool-info',
    },
  })
  .post('/ips/create-pool', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IPsCreatePoolRequest',
    response: { 200: 'IPsPool', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['IPs'],
      summary: 'Create dedicated IP pool',
      description:
        'Creates a pool and returns it. If a pool already exists with this name, no action will be performed.',
      operationId: 'ips/create-pool',
    },
  })
  .post('/ips/delete-pool', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IPsDeletePoolRequest',
    response: {
      200: 'IPsDeletePoolResponse',
      400: 'IPInvalidDeletePoolError',
      401: 'InvalidKeyError',
      404: 'IPPoolNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['IPs'],
      summary: 'Delete dedicated IP pool',
      description:
        'Deletes a pool. A pool must be empty before you can delete it, and you cannot delete your default pool.',
      operationId: 'ips/delete-pool',
    },
  })
  .post('/ips/check-custom-dns', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IPsCheckCustomDnsRequest',
    response: {
      200: 'IPsCheckCustomDnsResponse',
      401: 'InvalidKeyError',
      404: 'IPNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['IPs'],
      summary: 'Test custom DNS configuration',
      description:
        'Tests whether a domain name is valid for use as the custom reverse DNS for a dedicated IP.',
      operationId: 'ips/check-custom-dns',
    },
  })
  .post('/ips/set-custom-dns', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IPsSetCustomDnsRequest',
    response: {
      200: 'IP',
      400: 'IPInvalidCustomDnsError',
      401: 'InvalidKeyError',
      404: 'IPNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['IPs'],
      summary: 'Configure custom DNS for IP',
      description: 'Configures the custom DNS name for a dedicated IP.',
      operationId: 'ips/set-custom-dns',
    },
  })
