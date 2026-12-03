import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConnectErrorSchema,
  MetastoreV1DeleteTenantRequestSchema,
  MetastoreV1DeleteTenantResponseSchema,
  MetastoreV1GetTenantRequestSchema,
  MetastoreV1GetTenantResponseSchema,
  MetastoreV1GetTenantsRequestSchema,
  MetastoreV1GetTenantsResponseSchema,
} from '../components'

export const metastoreV1TenantServiceHandler = new Hono()
  .post(
    '/metastore.v1.TenantService/DeleteTenant',
    describeRoute({
      tags: ['metastore.v1.TenantService'],
      summary: 'DeleteTenant',
      operationId: 'metastore.v1.TenantService.DeleteTenant',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(MetastoreV1DeleteTenantResponseSchema) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    validator('json', MetastoreV1DeleteTenantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metastore.v1.TenantService/GetTenant',
    describeRoute({
      tags: ['metastore.v1.TenantService'],
      summary: 'GetTenant',
      operationId: 'metastore.v1.TenantService.GetTenant',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(MetastoreV1GetTenantResponseSchema) } },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    validator('json', MetastoreV1GetTenantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metastore.v1.TenantService/GetTenants',
    describeRoute({
      tags: ['metastore.v1.TenantService'],
      summary: 'GetTenants',
      operationId: 'metastore.v1.TenantService.GetTenants',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(MetastoreV1GetTenantsResponseSchema) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    validator('json', MetastoreV1GetTenantsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
