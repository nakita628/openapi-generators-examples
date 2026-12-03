import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConnectErrorSchema,
  MetastoreV1QueryMetadataLabelsRequestSchema,
  MetastoreV1QueryMetadataLabelsResponseSchema,
  MetastoreV1QueryMetadataRequestSchema,
  MetastoreV1QueryMetadataResponseSchema,
} from '../components'

export const metastoreV1MetadataQueryServiceHandler = new Hono()
  .post(
    '/metastore.v1.MetadataQueryService/QueryMetadata',
    describeRoute({
      tags: ['metastore.v1.MetadataQueryService'],
      summary: 'QueryMetadata',
      operationId: 'metastore.v1.MetadataQueryService.QueryMetadata',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(MetastoreV1QueryMetadataResponseSchema) },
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
    validator('json', MetastoreV1QueryMetadataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metastore.v1.MetadataQueryService/QueryMetadataLabels',
    describeRoute({
      tags: ['metastore.v1.MetadataQueryService'],
      summary: 'QueryMetadataLabels',
      operationId: 'metastore.v1.MetadataQueryService.QueryMetadataLabels',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(MetastoreV1QueryMetadataLabelsResponseSchema) },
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
    validator('json', MetastoreV1QueryMetadataLabelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
