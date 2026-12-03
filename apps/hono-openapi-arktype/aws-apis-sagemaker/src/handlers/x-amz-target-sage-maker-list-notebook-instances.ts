import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'SageMaker.ListNotebookInstances'",
    }),
  ),
  validator('json', ListNotebookInstancesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
