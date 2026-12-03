import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClusterSnapshotNotFoundFaultSchema,
  InvalidClusterSnapshotStateFaultSchema,
  InvalidRetentionPeriodFaultSchema,
  ModifyClusterSnapshotResultSchema,
} from '../components'

export const actionModifyClusterSnapshotHandler = new Hono()
  .get(
    '/#Action=ModifyClusterSnapshot',
    describeRoute({
      operationId: 'GET_ModifyClusterSnapshot',
      description:
        '<p>Modifies the settings for a snapshot.</p> <p>This exanmple modifies the manual retention period setting for a cluster snapshot.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyClusterSnapshotResultSchema) } },
        },
        '480': {
          description: 'InvalidClusterSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSnapshotStateFaultSchema) } },
        },
        '481': {
          description: 'ClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSnapshotNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidRetentionPeriodFault',
          content: { 'text/xml': { schema: resolver(InvalidRetentionPeriodFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        SnapshotIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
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
        Action: v.literal('ModifyClusterSnapshot'),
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
    '/#Action=ModifyClusterSnapshot',
    describeRoute({
      operationId: 'POST_ModifyClusterSnapshot',
      description:
        '<p>Modifies the settings for a snapshot.</p> <p>This exanmple modifies the manual retention period setting for a cluster snapshot.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyClusterSnapshotResultSchema) } },
        },
        '480': {
          description: 'InvalidClusterSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSnapshotStateFaultSchema) } },
        },
        '481': {
          description: 'ClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSnapshotNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidRetentionPeriodFault',
          content: { 'text/xml': { schema: resolver(InvalidRetentionPeriodFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('ModifyClusterSnapshot'), Version: v.literal('2012-12-01') }),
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
