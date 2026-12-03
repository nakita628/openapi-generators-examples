import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  StringSchema,
  SnapshotScheduleNotFoundFaultSchema,
  InvalidScheduleFaultSchema,
  SnapshotScheduleSchema,
  SnapshotScheduleUpdateInProgressFaultSchema,
} from '../components'

export const actionModifySnapshotScheduleHandler = new Hono()
  .get(
    '/#Action=ModifySnapshotSchedule',
    describeRoute({
      operationId: 'GET_ModifySnapshotSchedule',
      description:
        'Modifies a snapshot schedule. Any schedule associated with a cluster is modified asynchronously.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SnapshotScheduleSchema) } },
        },
        '480': {
          description: 'InvalidScheduleFault',
          content: { 'text/xml': { schema: resolver(InvalidScheduleFaultSchema) } },
        },
        '481': {
          description: 'SnapshotScheduleNotFoundFault',
          content: { 'text/xml': { schema: resolver(SnapshotScheduleNotFoundFaultSchema) } },
        },
        '482': {
          description: 'SnapshotScheduleUpdateInProgressFault',
          content: {
            'text/xml': { schema: resolver(SnapshotScheduleUpdateInProgressFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ScheduleIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        ScheduleDefinitions: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
        Action: v.literal('ModifySnapshotSchedule'),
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
    '/#Action=ModifySnapshotSchedule',
    describeRoute({
      operationId: 'POST_ModifySnapshotSchedule',
      description:
        'Modifies a snapshot schedule. Any schedule associated with a cluster is modified asynchronously.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SnapshotScheduleSchema) } },
        },
        '480': {
          description: 'InvalidScheduleFault',
          content: { 'text/xml': { schema: resolver(InvalidScheduleFaultSchema) } },
        },
        '481': {
          description: 'SnapshotScheduleNotFoundFault',
          content: { 'text/xml': { schema: resolver(SnapshotScheduleNotFoundFaultSchema) } },
        },
        '482': {
          description: 'SnapshotScheduleUpdateInProgressFault',
          content: {
            'text/xml': { schema: resolver(SnapshotScheduleUpdateInProgressFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('ModifySnapshotSchedule'), Version: v.literal('2012-12-01') }),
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
