import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  UpdateLocationNfsResponseSchema,
  UpdateLocationNfsRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceUpdateLocationNfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.UpdateLocationNfs',
  describeRoute({
    operationId: 'UpdateLocationNfs',
    description:
      'Updates some of the parameters of a previously created location for Network File System (NFS) access. For information about creating an NFS location, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html">Creating a location for NFS</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateLocationNfsResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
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
      'x-amz-target': "'FmrsService.UpdateLocationNfs'",
    }),
  ),
  validator('json', UpdateLocationNfsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
