import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceLimitExceededSchema,
  CreateAppResponseSchema,
  CreateAppRequestSchema,
  ResourceInUseSchema,
} from '../components'

export const xAmzTargetSageMakerCreateAppHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateApp',
  describeRoute({
    operationId: 'CreateApp',
    description:
      'Creates a running app for the specified UserProfile. This operation is automatically invoked by Amazon SageMaker Studio upon access to the associated Domain, and when new kernel configurations are selected by the user. A user may have multiple Apps active simultaneously.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateAppResponseSchema) } },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
      },
      '481': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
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
      'x-amz-target': z.literal('SageMaker.CreateApp'),
    }),
  ),
  validator('json', CreateAppRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
