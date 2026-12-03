import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  BatchModifyClusterSnapshotsOutputMessageSchema,
  InvalidRetentionPeriodFaultSchema,
  BatchModifyClusterSnapshotsLimitExceededFaultSchema,
} from '../components'

export const actionBatchModifyClusterSnapshotsHandler = new Hono()
  .get(
    '/#Action=BatchModifyClusterSnapshots',
    describeRoute({
      operationId: 'GET_BatchModifyClusterSnapshots',
      description: 'Modifies the settings for a set of cluster snapshots.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(BatchModifyClusterSnapshotsOutputMessageSchema) },
          },
        },
        '480': {
          description: 'InvalidRetentionPeriodFault',
          content: { 'text/xml': { schema: resolver(InvalidRetentionPeriodFaultSchema) } },
        },
        '481': {
          description: 'BatchModifyClusterSnapshotsLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(BatchModifyClusterSnapshotsLimitExceededFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        SnapshotIdentifierList: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        ),
        ManualSnapshotRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Force: z.stringbool().exactOptional(),
        Action: z.literal('BatchModifyClusterSnapshots'),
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
    '/#Action=BatchModifyClusterSnapshots',
    describeRoute({
      operationId: 'POST_BatchModifyClusterSnapshots',
      description: 'Modifies the settings for a set of cluster snapshots.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(BatchModifyClusterSnapshotsOutputMessageSchema) },
          },
        },
        '480': {
          description: 'InvalidRetentionPeriodFault',
          content: { 'text/xml': { schema: resolver(InvalidRetentionPeriodFaultSchema) } },
        },
        '481': {
          description: 'BatchModifyClusterSnapshotsLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(BatchModifyClusterSnapshotsLimitExceededFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('BatchModifyClusterSnapshots'),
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
