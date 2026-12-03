import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValueExceptionSchema,
  UpdateActionResultsMessageSchema,
  StringSchema,
  ServiceUpdateNotFoundFaultSchema,
} from '../components'

export const actionBatchApplyUpdateActionHandler = new Hono()
  .get(
    '/#Action=BatchApplyUpdateAction',
    describeRoute({
      operationId: 'GET_BatchApplyUpdateAction',
      description:
        'Apply the service update. For more information on service updates and applying them, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/applying-updates.html">Applying Service Updates</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateActionResultsMessageSchema) } },
        },
        '480': {
          description: 'ServiceUpdateNotFoundFault',
          content: { 'text/xml': { schema: resolver(ServiceUpdateNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ReplicationGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema).max(20),
          )
          .exactOptional(),
        CacheClusterIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema).max(20),
          )
          .exactOptional(),
        ServiceUpdateName: z.string(),
        Action: z.literal('BatchApplyUpdateAction'),
        Version: z.literal('2015-02-02'),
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
    '/#Action=BatchApplyUpdateAction',
    describeRoute({
      operationId: 'POST_BatchApplyUpdateAction',
      description:
        'Apply the service update. For more information on service updates and applying them, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/applying-updates.html">Applying Service Updates</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateActionResultsMessageSchema) } },
        },
        '480': {
          description: 'ServiceUpdateNotFoundFault',
          content: { 'text/xml': { schema: resolver(ServiceUpdateNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('BatchApplyUpdateAction'), Version: z.literal('2015-02-02') }),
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
