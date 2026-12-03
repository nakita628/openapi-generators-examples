import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        ScheduleIdentifier: z.string().max(2147483647),
        ScheduleDefinitions: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        ),
        Action: z.literal('ModifySnapshotSchedule'),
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
      z.object({ Action: z.literal('ModifySnapshotSchedule'), Version: z.literal('2012-12-01') }),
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
