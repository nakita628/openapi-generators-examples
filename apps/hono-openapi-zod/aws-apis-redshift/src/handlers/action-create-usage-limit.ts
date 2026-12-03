import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnsupportedOperationFaultSchema,
  ClusterNotFoundFaultSchema,
  InvalidClusterStateFaultSchema,
  LimitExceededFaultSchema,
  TagSchema,
  TagLimitExceededFaultSchema,
  UsageLimitSchema,
  UsageLimitAlreadyExistsFaultSchema,
  InvalidUsageLimitFaultSchema,
} from '../components'

export const actionCreateUsageLimitHandler = new Hono()
  .get(
    '/#Action=CreateUsageLimit',
    describeRoute({
      operationId: 'GET_CreateUsageLimit',
      description:
        'Creates a usage limit for a specified Amazon Redshift feature on a cluster. The usage limit is identified by the returned usage limit identifier.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UsageLimitSchema) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
        '482': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '483': {
          description: 'UsageLimitAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(UsageLimitAlreadyExistsFaultSchema) } },
        },
        '484': {
          description: 'InvalidUsageLimitFault',
          content: { 'text/xml': { schema: resolver(InvalidUsageLimitFaultSchema) } },
        },
        '485': {
          description: 'TagLimitExceededFault',
          content: { 'text/xml': { schema: resolver(TagLimitExceededFaultSchema) } },
        },
        '486': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        FeatureType: z.enum(['spectrum', 'concurrency-scaling', 'cross-region-datasharing']),
        LimitType: z.enum(['time', 'data-scanned']),
        Amount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        Period: z.enum(['daily', 'weekly', 'monthly']).exactOptional(),
        BreachAction: z.enum(['log', 'emit-metric', 'disable']).exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateUsageLimit'),
        Version: z.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateUsageLimit',
    describeRoute({
      operationId: 'POST_CreateUsageLimit',
      description:
        'Creates a usage limit for a specified Amazon Redshift feature on a cluster. The usage limit is identified by the returned usage limit identifier.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UsageLimitSchema) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
        '482': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '483': {
          description: 'UsageLimitAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(UsageLimitAlreadyExistsFaultSchema) } },
        },
        '484': {
          description: 'InvalidUsageLimitFault',
          content: { 'text/xml': { schema: resolver(InvalidUsageLimitFaultSchema) } },
        },
        '485': {
          description: 'TagLimitExceededFault',
          content: { 'text/xml': { schema: resolver(TagLimitExceededFaultSchema) } },
        },
        '486': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateUsageLimit'), Version: z.literal('2012-12-01') }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
