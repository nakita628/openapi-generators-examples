import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClusterNotFoundFaultSchema,
  SnapshotScheduleNotFoundFaultSchema,
  InvalidClusterSnapshotScheduleStateFaultSchema,
} from '../components'

export const actionModifyClusterSnapshotScheduleHandler = new Hono()
  .get(
    '/#Action=ModifyClusterSnapshotSchedule',
    describeRoute({
      operationId: 'GET_ModifyClusterSnapshotSchedule',
      description: 'Modifies a snapshot schedule for a cluster.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'SnapshotScheduleNotFoundFault',
          content: { 'text/xml': { schema: resolver(SnapshotScheduleNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidClusterSnapshotScheduleStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidClusterSnapshotScheduleStateFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        ScheduleIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        DisassociateSchedule: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('ModifyClusterSnapshotSchedule'),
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
    '/#Action=ModifyClusterSnapshotSchedule',
    describeRoute({
      operationId: 'POST_ModifyClusterSnapshotSchedule',
      description: 'Modifies a snapshot schedule for a cluster.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'SnapshotScheduleNotFoundFault',
          content: { 'text/xml': { schema: resolver(SnapshotScheduleNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidClusterSnapshotScheduleStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidClusterSnapshotScheduleStateFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('ModifyClusterSnapshotSchedule'),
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
