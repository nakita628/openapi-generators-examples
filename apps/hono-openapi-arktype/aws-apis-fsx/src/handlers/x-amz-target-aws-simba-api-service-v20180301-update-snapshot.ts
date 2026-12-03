import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  SnapshotNotFoundSchema,
  UpdateSnapshotResponseSchema,
  UpdateSnapshotRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301UpdateSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UpdateSnapshot',
  describeRoute({
    operationId: 'UpdateSnapshot',
    description: 'Updates the name of an Amazon FSx for OpenZFS snapshot.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateSnapshotResponseSchema) } },
      },
      '480': {
        description: 'BadRequest',
        content: { 'application/json': { schema: resolver(BadRequestSchema) } },
      },
      '481': {
        description: 'SnapshotNotFound',
        content: { 'application/json': { schema: resolver(SnapshotNotFoundSchema) } },
      },
      '482': {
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
      'x-amz-target': "'AWSSimbaAPIService_v20180301.UpdateSnapshot'",
    }),
  ),
  validator('json', UpdateSnapshotRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
