import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'connect-protocol-version': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('1')
          .describe('Define the version of the Connect protocol'),
        'connect-timeout-ms?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Define the timeout, in ms'),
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
      type({
        'connect-protocol-version': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('1')
          .describe('Define the version of the Connect protocol'),
        'connect-timeout-ms?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Define the timeout, in ms'),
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
      type({
        'connect-protocol-version': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('1')
          .describe('Define the version of the Connect protocol'),
        'connect-timeout-ms?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Define the timeout, in ms'),
      }),
    ),
    validator('json', MetastoreV1GetTenantsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
