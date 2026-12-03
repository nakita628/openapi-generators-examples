import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIESnowballJobManagementService.GetSoftwareUpdates'",
    }),
  ),
  validator('json', GetSoftwareUpdatesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
