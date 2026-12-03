import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  IPsCancelWarmupRequestSchema,
  IPsCheckCustomDnsRequestSchema,
  IPsCheckCustomDnsResponseSchema,
  IPsCreatePoolRequestSchema,
  IPsDeletePoolRequestSchema,
  IPsDeletePoolResponseSchema,
  IPsDeleteRequestSchema,
  IPsDeleteResponseSchema,
  IPSchema,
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
  IPInvalidCustomDnsResponse,
  IPInvalidDeletePoolResponse,
  IPInvalidEmptyDefaultPoolResponse,
  IPNotFoundResponse,
  IPOrPoolNotFoundResponse,
  IPPoolNotFoundResponse,
  UnauthorizedResponse,
  PaymentRequiredResponse,
  ServerErrorResponse,
} from '../components'

export const ipsHandler = new Hono()
  .post(
    '/ips/list',
    describeRoute({
      tags: ['IPs'],
      summary: 'List dedicated IPs',
      description: 'Lists your dedicated IPs.',
      operationId: 'ips/list',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(IPsListResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', IPsListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/info',
    describeRoute({
      tags: ['IPs'],
      summary: 'Get dedicated IP information',
      description: 'Retrieves information about a single dedicated IP.',
      operationId: 'ips/info',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(IPSchema) } },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', IPsInfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/provision',
    describeRoute({
      tags: ['IPs'],
      summary: 'Request dedicated IP provisioning',
      description:
        'Requests an additional dedicated IP for your account. Accounts may have one outstanding request at any time, and provisioning requests are processed within 24 hours.',
      operationId: 'ips/provision',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(IPsProvisionResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '404': IPPoolNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', IPsProvisionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/start-warmup',
    describeRoute({
      tags: ['IPs'],
      summary: 'Start IP warmup process',
      description:
        'Begins the warmup process for a dedicated IP. During the warmup process, Mandrill will gradually increase the percentage of your mail that is sent over the warming-up IP, over a period of roughly 30 days. The rest of your mail will be sent over shared IPs or other dedicated IPs in the same pool.',
      operationId: 'ips/start-warmup',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(IPSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': IPNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', IPsStartWarmupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/cancel-warmup',
    describeRoute({
      tags: ['IPs'],
      summary: 'Cancel IP warmup process',
      description: 'Cancels the warmup process for a dedicated IP.',
      operationId: 'ips/cancel-warmup',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(IPSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': IPNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', IPsCancelWarmupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/set-pool',
    describeRoute({
      tags: ['IPs'],
      summary: 'Move IP to different pool',
      description: 'Moves a dedicated IP to a different pool.',
      operationId: 'ips/set-pool',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(IPSchema) } },
        },
        '400': IPInvalidEmptyDefaultPoolResponse,
        '401': UnauthorizedResponse,
        '404': IPOrPoolNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', IPsSetPoolRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/delete',
    describeRoute({
      tags: ['IPs'],
      summary: 'Delete dedicated IP',
      description: 'Deletes a dedicated IP. This is permanent and cannot be undone.',
      operationId: 'ips/delete',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(IPsDeleteResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', IPsDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/list-pools',
    describeRoute({
      tags: ['IPs'],
      summary: 'List dedicated IP pools',
      description: 'Lists your dedicated IP pools.',
      operationId: 'ips/list-pools',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(IPsListPoolsResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', IPsListPoolsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/pool-info',
    describeRoute({
      tags: ['IPs'],
      summary: 'Get pool information',
      description: 'Describes a single dedicated IP pool.',
      operationId: 'ips/pool-info',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(IPsPoolSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': IPPoolNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', IPsPoolInfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/create-pool',
    describeRoute({
      tags: ['IPs'],
      summary: 'Create dedicated IP pool',
      description:
        'Creates a pool and returns it. If a pool already exists with this name, no action will be performed.',
      operationId: 'ips/create-pool',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(IPsPoolSchema) } },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', IPsCreatePoolRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/delete-pool',
    describeRoute({
      tags: ['IPs'],
      summary: 'Delete dedicated IP pool',
      description:
        'Deletes a pool. A pool must be empty before you can delete it, and you cannot delete your default pool.',
      operationId: 'ips/delete-pool',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(IPsDeletePoolResponseSchema) } },
        },
        '400': IPInvalidDeletePoolResponse,
        '401': UnauthorizedResponse,
        '404': IPPoolNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', IPsDeletePoolRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/check-custom-dns',
    describeRoute({
      tags: ['IPs'],
      summary: 'Test custom DNS configuration',
      description:
        'Tests whether a domain name is valid for use as the custom reverse DNS for a dedicated IP.',
      operationId: 'ips/check-custom-dns',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(IPsCheckCustomDnsResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': IPNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', IPsCheckCustomDnsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/set-custom-dns',
    describeRoute({
      tags: ['IPs'],
      summary: 'Configure custom DNS for IP',
      description: 'Configures the custom DNS name for a dedicated IP.',
      operationId: 'ips/set-custom-dns',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(IPSchema) } },
        },
        '400': IPInvalidCustomDnsResponse,
        '401': UnauthorizedResponse,
        '404': IPNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', IPsSetCustomDnsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
