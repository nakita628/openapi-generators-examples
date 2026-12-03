import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  GetSoftwareUpdatesResultSchema,
  GetSoftwareUpdatesRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceGetSoftwareUpdatesHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates',
  describeRoute({
    operationId: 'GetSoftwareUpdates',
    description:
      'Returns an Amazon S3 presigned URL for an update file associated with a specified <code>JobId</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetSoftwareUpdatesResultSchema) } },
      },
      '480': {
        description: 'InvalidResourceException',
        content: { 'application/json': { schema: resolver(InvalidResourceExceptionSchema) } },
      },
      '481': {
        description: 'InvalidJobStateException',
        content: { 'application/json': { schema: resolver(InvalidJobStateExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSIESnowballJobManagementService.GetSoftwareUpdates'),
    }),
  ),
  validator('json', GetSoftwareUpdatesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
