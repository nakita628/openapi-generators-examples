import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ListNotebookInstancesOutputSchema, ListNotebookInstancesInputSchema } from '../components'

export const xAmzTargetSageMakerListNotebookInstancesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListNotebookInstances',
  describeRoute({
    operationId: 'ListNotebookInstances',
    description:
      "Returns a list of the SageMaker notebook instances in the requester's account in an Amazon Web Services Region. ",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListNotebookInstancesOutputSchema) } },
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
      'x-amz-target': v.literal('SageMaker.ListNotebookInstances'),
    }),
  ),
  validator('json', ListNotebookInstancesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
