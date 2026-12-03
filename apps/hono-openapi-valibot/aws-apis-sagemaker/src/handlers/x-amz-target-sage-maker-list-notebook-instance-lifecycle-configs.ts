import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      'x-amz-target': v.literal('SageMaker.ListNotebookInstanceLifecycleConfigs'),
    }),
  ),
  validator('json', ListNotebookInstanceLifecycleConfigsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
