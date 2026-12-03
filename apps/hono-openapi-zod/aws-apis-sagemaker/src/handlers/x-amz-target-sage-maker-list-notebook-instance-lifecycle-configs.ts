import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ListNotebookInstanceLifecycleConfigsOutputSchema,
  ListNotebookInstanceLifecycleConfigsInputSchema,
} from '../components'

export const xAmzTargetSageMakerListNotebookInstanceLifecycleConfigsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs',
  describeRoute({
    operationId: 'ListNotebookInstanceLifecycleConfigs',
    description:
      'Lists notebook instance lifestyle configurations created with the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateNotebookInstanceLifecycleConfig.html">CreateNotebookInstanceLifecycleConfig</a> API.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(ListNotebookInstanceLifecycleConfigsOutputSchema),
          },
        },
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
      'x-amz-target': z.literal('SageMaker.ListNotebookInstanceLifecycleConfigs'),
    }),
  ),
  validator('json', ListNotebookInstanceLifecycleConfigsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
