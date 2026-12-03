import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSSimbaAPIService_v20180301.UpdateSnapshot'),
    }),
  ),
  validator('json', UpdateSnapshotRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
