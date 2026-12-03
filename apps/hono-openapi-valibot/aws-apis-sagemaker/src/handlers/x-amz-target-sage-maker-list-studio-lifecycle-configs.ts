import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('SageMaker.ListStudioLifecycleConfigs'),
    }),
  ),
  validator('json', ListStudioLifecycleConfigsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
