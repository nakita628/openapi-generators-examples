import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceInUseSchema,
  ListStudioLifecycleConfigsResponseSchema,
  ListStudioLifecycleConfigsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListStudioLifecycleConfigsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs',
  describeRoute({
    operationId: 'ListStudioLifecycleConfigs',
    description: 'Lists the Studio Lifecycle Configurations in your Amazon Web Services Account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListStudioLifecycleConfigsResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('SageMaker.ListStudioLifecycleConfigs'),
    }),
  ),
  validator('json', ListStudioLifecycleConfigsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
