import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListTagsOutputSchema, ListTagsInputSchema } from '../components'

export const xAmzTargetSageMakerListTagsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListTags',
  describeRoute({
    operationId: 'ListTags',
    description: 'Returns the tags for the specified SageMaker resource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTagsOutputSchema) } },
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
      'x-amz-target': "'SageMaker.ListTags'",
    }),
  ),
  validator('json', ListTagsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
