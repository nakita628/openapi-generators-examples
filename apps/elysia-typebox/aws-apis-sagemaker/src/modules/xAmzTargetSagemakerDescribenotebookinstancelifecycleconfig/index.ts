import { Elysia } from 'elysia'
import {
  CreationTimeSchema,
  DescribeNotebookInstanceLifecycleConfigInputSchema,
  DescribeNotebookInstanceLifecycleConfigOutputSchema,
  LastModifiedTimeSchema,
  NotebookInstanceLifecycleConfigArnSchema,
  NotebookInstanceLifecycleConfigContentSchema,
  NotebookInstanceLifecycleConfigListSchema,
  NotebookInstanceLifecycleConfigNameSchema,
  NotebookInstanceLifecycleHookSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribenotebookinstancelifecycleconfigModel } from './model'

export const xAmzTargetSagemakerDescribenotebookinstancelifecycleconfig = new Elysia()
  .model({
    CreationTime: CreationTimeSchema,
    DescribeNotebookInstanceLifecycleConfigInput:
      DescribeNotebookInstanceLifecycleConfigInputSchema,
    DescribeNotebookInstanceLifecycleConfigOutput:
      DescribeNotebookInstanceLifecycleConfigOutputSchema,
    LastModifiedTime: LastModifiedTimeSchema,
    NotebookInstanceLifecycleConfigArn: NotebookInstanceLifecycleConfigArnSchema,
    NotebookInstanceLifecycleConfigContent: NotebookInstanceLifecycleConfigContentSchema,
    NotebookInstanceLifecycleConfigList: NotebookInstanceLifecycleConfigListSchema,
    NotebookInstanceLifecycleConfigName: NotebookInstanceLifecycleConfigNameSchema,
    NotebookInstanceLifecycleHook: NotebookInstanceLifecycleHookSchema,
  })
  .post(
    '/#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSagemakerDescribenotebookinstancelifecycleconfigModel.DescribeNotebookInstanceLifecycleConfigHeaders,
      body: 'DescribeNotebookInstanceLifecycleConfigInput',
      response: { 200: 'DescribeNotebookInstanceLifecycleConfigOutput' },
      detail: {
        tags: [],
        description:
          '<p>Returns a description of a notebook instance lifecycle configuration.</p> <p>For information about notebook instance lifestyle configurations, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/notebook-lifecycle-config.html">Step 2.1: (Optional) Customize a Notebook Instance</a>.</p>',
        operationId: 'DescribeNotebookInstanceLifecycleConfig',
      },
    },
  )
