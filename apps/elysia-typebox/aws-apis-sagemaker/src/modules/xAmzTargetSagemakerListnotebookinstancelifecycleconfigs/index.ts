import { Elysia } from 'elysia'
import {
  CreationTimeSchema,
  LastModifiedTimeSchema,
  ListNotebookInstanceLifecycleConfigsInputSchema,
  ListNotebookInstanceLifecycleConfigsOutputSchema,
  MaxResultsSchema,
  NextTokenSchema,
  NotebookInstanceLifecycleConfigArnSchema,
  NotebookInstanceLifecycleConfigNameSchema,
  NotebookInstanceLifecycleConfigNameContainsSchema,
  NotebookInstanceLifecycleConfigSortKeySchema,
  NotebookInstanceLifecycleConfigSortOrderSchema,
  NotebookInstanceLifecycleConfigSummarySchema,
  NotebookInstanceLifecycleConfigSummaryListSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListnotebookinstancelifecycleconfigsModel } from './model'

export const xAmzTargetSagemakerListnotebookinstancelifecycleconfigs = new Elysia()
  .model({
    CreationTime: CreationTimeSchema,
    LastModifiedTime: LastModifiedTimeSchema,
    ListNotebookInstanceLifecycleConfigsInput: ListNotebookInstanceLifecycleConfigsInputSchema,
    ListNotebookInstanceLifecycleConfigsOutput: ListNotebookInstanceLifecycleConfigsOutputSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    NotebookInstanceLifecycleConfigArn: NotebookInstanceLifecycleConfigArnSchema,
    NotebookInstanceLifecycleConfigName: NotebookInstanceLifecycleConfigNameSchema,
    NotebookInstanceLifecycleConfigNameContains: NotebookInstanceLifecycleConfigNameContainsSchema,
    NotebookInstanceLifecycleConfigSortKey: NotebookInstanceLifecycleConfigSortKeySchema,
    NotebookInstanceLifecycleConfigSortOrder: NotebookInstanceLifecycleConfigSortOrderSchema,
    NotebookInstanceLifecycleConfigSummary: NotebookInstanceLifecycleConfigSummarySchema,
    NotebookInstanceLifecycleConfigSummaryList: NotebookInstanceLifecycleConfigSummaryListSchema,
  })
  .post(
    '/#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetSagemakerListnotebookinstancelifecycleconfigsModel.ListNotebookInstanceLifecycleConfigsQuery,
      headers:
        XAmzTargetSagemakerListnotebookinstancelifecycleconfigsModel.ListNotebookInstanceLifecycleConfigsHeaders,
      body: 'ListNotebookInstanceLifecycleConfigsInput',
      response: { 200: 'ListNotebookInstanceLifecycleConfigsOutput' },
      detail: {
        tags: [],
        description:
          'Lists notebook instance lifestyle configurations created with the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateNotebookInstanceLifecycleConfig.html">CreateNotebookInstanceLifecycleConfig</a> API.',
        operationId: 'ListNotebookInstanceLifecycleConfigs',
      },
    },
  )
