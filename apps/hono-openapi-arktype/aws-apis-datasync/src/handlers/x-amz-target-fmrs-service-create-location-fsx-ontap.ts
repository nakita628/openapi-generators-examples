import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  CreateLocationFsxOntapResponseSchema,
  CreateLocationFsxOntapRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceCreateLocationFsxOntapHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationFsxOntap',
  describeRoute({
    operationId: 'CreateLocationFsxOntap',
    description:
      'Creates an endpoint for an Amazon FSx for NetApp ONTAP file system that DataSync can access for a transfer. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-ontap-location.html">Creating a location for FSx for ONTAP</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateLocationFsxOntapResponseSchema) } },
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
      'x-amz-target': "'FmrsService.CreateLocationFsxOntap'",
    }),
  ),
  validator('json', CreateLocationFsxOntapRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
