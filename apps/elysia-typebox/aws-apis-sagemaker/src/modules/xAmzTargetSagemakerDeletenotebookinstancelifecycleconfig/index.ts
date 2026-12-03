import { Elysia, t } from 'elysia'
import {
  DeleteNotebookInstanceLifecycleConfigInputSchema,
  NotebookInstanceLifecycleConfigNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletenotebookinstancelifecycleconfigModel } from './model'

export const xAmzTargetSagemakerDeletenotebookinstancelifecycleconfig = new Elysia()
  .model({
    DeleteNotebookInstanceLifecycleConfigInput: DeleteNotebookInstanceLifecycleConfigInputSchema,
    NotebookInstanceLifecycleConfigName: NotebookInstanceLifecycleConfigNameSchema,
  })
  .post(
    '/#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSagemakerDeletenotebookinstancelifecycleconfigModel.DeleteNotebookInstanceLifecycleConfigHeaders,
      body: 'DeleteNotebookInstanceLifecycleConfigInput',
      response: { 200: t.Void() },
      detail: {
        tags: [],
        description: 'Deletes a notebook instance lifecycle configuration.',
        operationId: 'DeleteNotebookInstanceLifecycleConfig',
      },
    },
  )
