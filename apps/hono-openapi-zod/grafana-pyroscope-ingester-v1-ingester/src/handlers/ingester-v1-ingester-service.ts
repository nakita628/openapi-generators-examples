import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ConnectErrorSchema,
  IngesterV1BlockMetadataRequestSchema,
  IngesterV1BlockMetadataResponseSchema,
  IngesterV1FlushRequestSchema,
  IngesterV1FlushResponseSchema,
  IngesterV1GetBlockStatsRequestSchema,
  IngesterV1GetBlockStatsResponseSchema,
  IngesterV1ProfileTypesRequestSchema,
  IngesterV1ProfileTypesResponseSchema,
  IngesterV1SeriesRequestSchema,
  IngesterV1SeriesResponseSchema,
  PushV1PushRequestSchema,
  PushV1PushResponseSchema,
  TypesV1GetProfileStatsRequestSchema,
  TypesV1GetProfileStatsResponseSchema,
  TypesV1LabelNamesRequestSchema,
  TypesV1LabelNamesResponseSchema,
  TypesV1LabelValuesRequestSchema,
  TypesV1LabelValuesResponseSchema,
} from '../components'

export const ingesterV1IngesterServiceHandler = new Hono()
  .post(
    '/ingester.v1.IngesterService/BlockMetadata',
    describeRoute({
      tags: ['ingester.v1.IngesterService'],
      summary: 'BlockMetadata',
      operationId: 'ingester.v1.IngesterService.BlockMetadata',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(IngesterV1BlockMetadataResponseSchema) },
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
    validator('json', IngesterV1BlockMetadataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ingester.v1.IngesterService/Flush',
    describeRoute({
      tags: ['ingester.v1.IngesterService'],
      summary: 'Flush',
      operationId: 'ingester.v1.IngesterService.Flush',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(IngesterV1FlushResponseSchema) } },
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
    validator('json', IngesterV1FlushRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ingester.v1.IngesterService/GetBlockStats',
    describeRoute({
      tags: ['ingester.v1.IngesterService'],
      summary: 'GetBlockStats',
      operationId: 'ingester.v1.IngesterService.GetBlockStats',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(IngesterV1GetBlockStatsResponseSchema) },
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
    validator('json', IngesterV1GetBlockStatsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ingester.v1.IngesterService/GetProfileStats',
    describeRoute({
      tags: ['ingester.v1.IngesterService'],
      summary: 'GetProfileStats returns profile stats for the current tenant.',
      description: 'GetProfileStats returns profile stats for the current tenant.',
      operationId: 'ingester.v1.IngesterService.GetProfileStats',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(TypesV1GetProfileStatsResponseSchema) },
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
    validator('json', TypesV1GetProfileStatsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ingester.v1.IngesterService/LabelNames',
    describeRoute({
      tags: ['ingester.v1.IngesterService'],
      summary: 'LabelNames',
      operationId: 'ingester.v1.IngesterService.LabelNames',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TypesV1LabelNamesResponseSchema) } },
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
    validator('json', TypesV1LabelNamesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ingester.v1.IngesterService/LabelValues',
    describeRoute({
      tags: ['ingester.v1.IngesterService'],
      summary: 'LabelValues',
      operationId: 'ingester.v1.IngesterService.LabelValues',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TypesV1LabelValuesResponseSchema) } },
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
    validator('json', TypesV1LabelValuesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ingester.v1.IngesterService/ProfileTypes',
    describeRoute({
      tags: ['ingester.v1.IngesterService'],
      summary:
        'Deprecated: ProfileType call is deprecated in the store components  TODO: Remove this call in release v1.4',
      description:
        'Deprecated: ProfileType call is deprecated in the store components\n TODO: Remove this call in release v1.4',
      operationId: 'ingester.v1.IngesterService.ProfileTypes',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(IngesterV1ProfileTypesResponseSchema) },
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
    validator('json', IngesterV1ProfileTypesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ingester.v1.IngesterService/Push',
    describeRoute({
      tags: ['ingester.v1.IngesterService'],
      summary: 'Push',
      operationId: 'ingester.v1.IngesterService.Push',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PushV1PushResponseSchema) } },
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
    validator('json', PushV1PushRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ingester.v1.IngesterService/Series',
    describeRoute({
      tags: ['ingester.v1.IngesterService'],
      summary: 'Series',
      operationId: 'ingester.v1.IngesterService.Series',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(IngesterV1SeriesResponseSchema) } },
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
    validator('json', IngesterV1SeriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
