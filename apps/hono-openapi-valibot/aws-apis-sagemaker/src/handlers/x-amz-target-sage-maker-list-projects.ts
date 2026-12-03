import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ListProjectsOutputSchema, ListProjectsInputSchema } from '../components'

export const xAmzTargetSageMakerListProjectsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListProjects',
  describeRoute({
    operationId: 'ListProjects',
    description: 'Gets a list of the projects in an Amazon Web Services account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListProjectsOutputSchema) } },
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
      'x-amz-target': v.literal('SageMaker.ListProjects'),
    }),
  ),
  validator('json', ListProjectsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
