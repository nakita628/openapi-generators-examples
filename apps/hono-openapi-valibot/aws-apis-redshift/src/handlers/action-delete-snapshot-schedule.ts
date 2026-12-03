import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ScheduleIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('DeleteSnapshotSchedule'),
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
      v.object({ Action: v.literal('DeleteSnapshotSchedule'), Version: v.literal('2012-12-01') }),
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
