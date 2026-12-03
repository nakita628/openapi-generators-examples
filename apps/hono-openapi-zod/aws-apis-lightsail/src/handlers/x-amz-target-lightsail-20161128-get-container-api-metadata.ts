import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ServiceExceptionSchema,
  AccessDeniedExceptionSchema,
  UnauthenticatedExceptionSchema,
  GetContainerAPIMetadataResultSchema,
  GetContainerAPIMetadataRequestSchema,
} from '../components'

export const xAmzTargetLightsail20161128GetContainerApiMetadataHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetContainerAPIMetadata',
  describeRoute({
    operationId: 'GetContainerAPIMetadata',
    description:
      'Returns information about Amazon Lightsail containers, such as the current version of the Lightsail Control (lightsailctl) plugin.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetContainerAPIMetadataResultSchema) } },
      },
      '480': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'UnauthenticatedException',
        content: { 'application/json': { schema: resolver(UnauthenticatedExceptionSchema) } },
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
      'x-amz-target': z.literal('Lightsail_20161128.GetContainerAPIMetadata'),
    }),
  ),
  validator('json', GetContainerAPIMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
