import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IPsListResponseSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(IPsListRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IPSchema)) } },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(IPsInfoRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IPsProvisionResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '404': IPPoolNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(IPsProvisionRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IPSchema)) } },
        },
        '401': UnauthorizedResponse,
        '404': IPNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(IPsStartWarmupRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IPSchema)) } },
        },
        '401': UnauthorizedResponse,
        '404': IPNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(IPsCancelWarmupRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IPSchema)) } },
        },
        '400': IPInvalidEmptyDefaultPoolResponse,
        '401': UnauthorizedResponse,
        '404': IPOrPoolNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(IPsSetPoolRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IPsDeleteResponseSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(IPsDeleteRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IPsListPoolsResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(IPsListPoolsRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IPsPoolSchema)) } },
        },
        '401': UnauthorizedResponse,
        '404': IPPoolNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(IPsPoolInfoRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IPsPoolSchema)) } },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(IPsCreatePoolRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IPsDeletePoolResponseSchema)),
            },
          },
        },
        '400': IPInvalidDeletePoolResponse,
        '401': UnauthorizedResponse,
        '404': IPPoolNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(IPsDeletePoolRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IPsCheckCustomDnsResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': IPNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(IPsCheckCustomDnsRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IPSchema)) } },
        },
        '400': IPInvalidCustomDnsResponse,
        '401': UnauthorizedResponse,
        '404': IPNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(IPsSetCustomDnsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
