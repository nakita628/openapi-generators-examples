import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DescribeSnapshotScheduleOutputSchema,
  DescribeSnapshotScheduleInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DescribeSnapshotScheduleHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeSnapshotSchedule',
  describeRoute({
    operationId: 'DescribeSnapshotSchedule',
    description:
      'Describes the snapshot schedule for the specified gateway volume. The snapshot schedule information includes intervals at which snapshots are automatically initiated on the volume. This operation is only supported in the cached volume and stored volume types.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeSnapshotScheduleOutputSchema) } },
      },
      '480': {
        description: 'InvalidGatewayRequestException',
        content: { 'application/json': { schema: resolver(InvalidGatewayRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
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
      'x-amz-target': "'StorageGateway_20130630.DescribeSnapshotSchedule'",
    }),
  ),
  validator('json', DescribeSnapshotScheduleInputSchema),
  (c) => { throw new Error('Not implemented') },
)
