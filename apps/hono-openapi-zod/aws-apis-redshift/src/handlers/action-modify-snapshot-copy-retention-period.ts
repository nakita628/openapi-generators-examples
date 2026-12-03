import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClusterNotFoundFaultSchema,
  InvalidClusterStateFaultSchema,
  InvalidRetentionPeriodFaultSchema,
  UnauthorizedOperationSchema,
  ModifySnapshotCopyRetentionPeriodResultSchema,
  SnapshotCopyDisabledFaultSchema,
} from '../components'

export const actionModifySnapshotCopyRetentionPeriodHandler = new Hono()
  .get(
    '/#Action=ModifySnapshotCopyRetentionPeriod',
    describeRoute({
      operationId: 'GET_ModifySnapshotCopyRetentionPeriod',
      description:
        'Modifies the number of days to retain snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region. By default, this operation only changes the retention period of copied automated snapshots. The retention periods for both new and existing copied automated snapshots are updated with the new retention period. You can set the manual option to change only the retention periods of copied manual snapshots. If you set this option, only newly copied manual snapshots have the new retention period. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ModifySnapshotCopyRetentionPeriodResultSchema) },
          },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'SnapshotCopyDisabledFault',
          content: { 'text/xml': { schema: resolver(SnapshotCopyDisabledFaultSchema) } },
        },
        '482': {
          description: 'UnauthorizedOperation',
          content: { 'text/xml': { schema: resolver(UnauthorizedOperationSchema) } },
        },
        '483': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
        '484': {
          description: 'InvalidRetentionPeriodFault',
          content: { 'text/xml': { schema: resolver(InvalidRetentionPeriodFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        RetentionPeriod: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        Manual: z.stringbool().exactOptional(),
        Action: z.literal('ModifySnapshotCopyRetentionPeriod'),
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
    '/#Action=ModifySnapshotCopyRetentionPeriod',
    describeRoute({
      operationId: 'POST_ModifySnapshotCopyRetentionPeriod',
      description:
        'Modifies the number of days to retain snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region. By default, this operation only changes the retention period of copied automated snapshots. The retention periods for both new and existing copied automated snapshots are updated with the new retention period. You can set the manual option to change only the retention periods of copied manual snapshots. If you set this option, only newly copied manual snapshots have the new retention period. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ModifySnapshotCopyRetentionPeriodResultSchema) },
          },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'SnapshotCopyDisabledFault',
          content: { 'text/xml': { schema: resolver(SnapshotCopyDisabledFaultSchema) } },
        },
        '482': {
          description: 'UnauthorizedOperation',
          content: { 'text/xml': { schema: resolver(UnauthorizedOperationSchema) } },
        },
        '483': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
        '484': {
          description: 'InvalidRetentionPeriodFault',
          content: { 'text/xml': { schema: resolver(InvalidRetentionPeriodFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('ModifySnapshotCopyRetentionPeriod'),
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
