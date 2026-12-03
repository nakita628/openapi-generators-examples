import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ListCodeRepositoriesOutputSchema, ListCodeRepositoriesInputSchema } from '../components'

export const xAmzTargetSageMakerListCodeRepositoriesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListCodeRepositories',
  describeRoute({
    operationId: 'ListCodeRepositories',
    description: 'Gets a list of the Git repositories in your account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListCodeRepositoriesOutputSchema) } },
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
      'x-amz-target': v.literal('SageMaker.ListCodeRepositories'),
    }),
  ),
  validator('json', ListCodeRepositoriesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
