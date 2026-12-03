import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'SageMaker.ListStudioLifecycleConfigs'",
    }),
  ),
  validator('json', ListStudioLifecycleConfigsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
