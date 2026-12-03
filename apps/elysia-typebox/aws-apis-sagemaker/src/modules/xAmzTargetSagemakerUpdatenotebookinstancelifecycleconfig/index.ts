import { Elysia } from 'elysia'
import {
  NotebookInstanceLifecycleConfigContentSchema,
  NotebookInstanceLifecycleConfigListSchema,
  NotebookInstanceLifecycleConfigNameSchema,
  NotebookInstanceLifecycleHookSchema,
  ResourceLimitExceededSchema,
  UpdateNotebookInstanceLifecycleConfigInputSchema,
  UpdateNotebookInstanceLifecycleConfigOutputSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdatenotebookinstancelifecycleconfigModel } from './model'

export const xAmzTargetSagemakerUpdatenotebookinstancelifecycleconfig = new Elysia()
  .model({
    NotebookInstanceLifecycleConfigContent: NotebookInstanceLifecycleConfigContentSchema,
    NotebookInstanceLifecycleConfigList: NotebookInstanceLifecycleConfigListSchema,
    NotebookInstanceLifecycleConfigName: NotebookInstanceLifecycleConfigNameSchema,
    NotebookInstanceLifecycleHook: NotebookInstanceLifecycleHookSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    UpdateNotebookInstanceLifecycleConfigInput: UpdateNotebookInstanceLifecycleConfigInputSchema,
    UpdateNotebookInstanceLifecycleConfigOutput: UpdateNotebookInstanceLifecycleConfigOutputSchema,
  })
  .post(
    '/#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSagemakerUpdatenotebookinstancelifecycleconfigModel.UpdateNotebookInstanceLifecycleConfigHeaders,
      body: 'UpdateNotebookInstanceLifecycleConfigInput',
      response: {
        200: 'UpdateNotebookInstanceLifecycleConfigOutput',
        480: 'ResourceLimitExceeded',
      },
      detail: {
        tags: [],
        description:
          'Updates a notebook instance lifecycle configuration created with the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateNotebookInstanceLifecycleConfig.html">CreateNotebookInstanceLifecycleConfig</a> API.',
        operationId: 'UpdateNotebookInstanceLifecycleConfig',
      },
    },
  )
