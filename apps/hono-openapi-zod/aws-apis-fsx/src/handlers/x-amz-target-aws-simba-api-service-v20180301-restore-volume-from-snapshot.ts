import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  VolumeNotFoundSchema,
  RestoreVolumeFromSnapshotResponseSchema,
  RestoreVolumeFromSnapshotRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301RestoreVolumeFromSnapshotHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.RestoreVolumeFromSnapshot',
    describeRoute({
      operationId: 'RestoreVolumeFromSnapshot',
      description:
        'Returns an Amazon FSx for OpenZFS volume to the state saved by the specified snapshot.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(RestoreVolumeFromSnapshotResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequest',
          content: { 'application/json': { schema: resolver(BadRequestSchema) } },
        },
        '481': {
          description: 'InternalServerError',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
        '482': {
          description: 'VolumeNotFound',
          content: { 'application/json': { schema: resolver(VolumeNotFoundSchema) } },
        },
      },
    }),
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
        'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.RestoreVolumeFromSnapshot'),
      }),
    ),
    validator('json', RestoreVolumeFromSnapshotRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
