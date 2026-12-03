import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  CreateLocationFsxOpenZfsResponseSchema,
  CreateLocationFsxOpenZfsRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceCreateLocationFsxOpenZfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs',
  describeRoute({
    operationId: 'CreateLocationFsxOpenZfs',
    description:
      '<p>Creates an endpoint for an Amazon FSx for OpenZFS file system that DataSync can access for a transfer. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-openzfs-location.html">Creating a location for FSx for OpenZFS</a>.</p> <note> <p>Request parameters related to <code>SMB</code> aren\'t supported with the <code>CreateLocationFsxOpenZfs</code> operation.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateLocationFsxOpenZfsResponseSchema) },
        },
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('FmrsService.CreateLocationFsxOpenZfs'),
    }),
  ),
  validator('json', CreateLocationFsxOpenZfsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
