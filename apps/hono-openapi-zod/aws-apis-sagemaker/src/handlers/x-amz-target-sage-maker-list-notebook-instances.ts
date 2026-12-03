import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      'x-amz-target': z.literal('SageMaker.ListNotebookInstances'),
    }),
  ),
  validator('json', ListNotebookInstancesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
