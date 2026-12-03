import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  InsufficientPermissionsExceptionSchema,
  NoRunningConfigurationRecorderExceptionSchema,
  PutResourceConfigRequestSchema,
  MaxActiveResourcesExceededExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServicePutResourceConfigHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutResourceConfig',
  describeRoute({
    operationId: 'PutResourceConfig',
    description:
      '<p>Records the configuration state for the resource provided in the request. The configuration state of a resource is represented in Config as Configuration Items. Once this API records the configuration item, you can retrieve the list of configuration items for the custom resource type using existing Config APIs. </p> <note> <p>The custom resource type must be registered with CloudFormation. This API accepts the configuration item registered with CloudFormation.</p> <p>When you call this API, Config only stores configuration state of the resource provided in the request. This API does not change or remediate the configuration of the resource. </p> <p>Write-only schema properites are not recorded as part of the published configuration item.</p> </note>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InsufficientPermissionsException',
        content: {
          'application/json': { schema: resolver(InsufficientPermissionsExceptionSchema) },
        },
      },
      '482': {
        description: 'NoRunningConfigurationRecorderException',
        content: {
          'application/json': { schema: resolver(NoRunningConfigurationRecorderExceptionSchema) },
        },
      },
      '483': {
        description: 'MaxActiveResourcesExceededException',
        content: {
          'application/json': { schema: resolver(MaxActiveResourcesExceededExceptionSchema) },
        },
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
      'x-amz-target': z.literal('StarlingDoveService.PutResourceConfig'),
    }),
  ),
  validator('json', PutResourceConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
