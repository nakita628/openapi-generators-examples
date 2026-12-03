import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        ScheduleIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'DeleteSnapshotSchedule'",
        Version: "'2012-12-01'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
    validator('query', type({ Action: "'DeleteSnapshotSchedule'", Version: "'2012-12-01'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
