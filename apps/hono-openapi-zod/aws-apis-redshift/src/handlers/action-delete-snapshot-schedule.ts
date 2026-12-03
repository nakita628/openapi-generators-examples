import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  SnapshotScheduleNotFoundFaultSchema,
  InvalidClusterSnapshotScheduleStateFaultSchema,
} from '../components'

export const actionDeleteSnapshotScheduleHandler = new Hono()
  .get(
    '/#Action=DeleteSnapshotSchedule',
    describeRoute({
      operationId: 'GET_DeleteSnapshotSchedule',
      description: 'Deletes a snapshot schedule.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidClusterSnapshotScheduleStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidClusterSnapshotScheduleStateFaultSchema) },
          },
        },
        '481': {
          description: 'SnapshotScheduleNotFoundFault',
          content: { 'text/xml': { schema: resolver(SnapshotScheduleNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ScheduleIdentifier: z.string().max(2147483647),
        Action: z.literal('DeleteSnapshotSchedule'),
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
    '/#Action=DeleteSnapshotSchedule',
    describeRoute({
      operationId: 'POST_DeleteSnapshotSchedule',
      description: 'Deletes a snapshot schedule.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidClusterSnapshotScheduleStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidClusterSnapshotScheduleStateFaultSchema) },
          },
        },
        '481': {
          description: 'SnapshotScheduleNotFoundFault',
          content: { 'text/xml': { schema: resolver(SnapshotScheduleNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteSnapshotSchedule'), Version: z.literal('2012-12-01') }),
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
