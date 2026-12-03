import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'SageMaker.ListNotebookInstanceLifecycleConfigs'",
    }),
  ),
  validator('json', ListNotebookInstanceLifecycleConfigsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
