import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'connect-protocol-version': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.literal(1),
          )
          .meta({ description: 'Define the version of the Connect protocol' }),
        'connect-timeout-ms': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Define the timeout, in ms' })
          .exactOptional(),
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
      z.object({
        'connect-protocol-version': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.literal(1),
          )
          .meta({ description: 'Define the version of the Connect protocol' }),
        'connect-timeout-ms': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Define the timeout, in ms' })
          .exactOptional(),
      }),
    ),
    validator('json', MetastoreV1QueryMetadataLabelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
