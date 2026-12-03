import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  UpdateLocationSmbResponseSchema,
  UpdateLocationSmbRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceUpdateLocationSmbHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.UpdateLocationSmb',
  describeRoute({
    operationId: 'UpdateLocationSmb',
    description:
      'Updates some of the parameters of a previously created location for Server Message Block (SMB) file system access. For information about creating an SMB location, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html">Creating a location for SMB</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateLocationSmbResponseSchema) } },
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
      'x-amz-target': "'FmrsService.UpdateLocationSmb'",
    }),
  ),
  validator('json', UpdateLocationSmbRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
