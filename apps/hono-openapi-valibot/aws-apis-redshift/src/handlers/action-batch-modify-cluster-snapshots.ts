import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        SnapshotIdentifierList: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
        ManualSnapshotRetentionPeriod: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('BatchModifyClusterSnapshots'),
        Version: v.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        Action: v.literal('BatchModifyClusterSnapshots'),
        Version: v.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
