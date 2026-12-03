import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        ScheduleIdentifier: z.string().max(2147483647).exactOptional(),
        DisassociateSchedule: z.stringbool().exactOptional(),
        Action: z.literal('ModifyClusterSnapshotSchedule'),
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
      z.object({
        Action: z.literal('ModifyClusterSnapshotSchedule'),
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
