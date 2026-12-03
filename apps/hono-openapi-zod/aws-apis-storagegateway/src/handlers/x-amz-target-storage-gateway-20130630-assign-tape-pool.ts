import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  AssignTapePoolOutputSchema,
  AssignTapePoolInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630AssignTapePoolHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.AssignTapePool',
  describeRoute({
    operationId: 'AssignTapePool',
    description:
      'Assigns a tape to a tape pool for archiving. The tape assigned to a pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the S3 storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AssignTapePoolOutputSchema) } },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StorageGateway_20130630.AssignTapePool'),
    }),
  ),
  validator('json', AssignTapePoolInputSchema),
  (c) => { throw new Error('Not implemented') },
)
