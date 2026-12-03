import { Elysia } from 'elysia'
import {
  AdditionalCodeRepositoryNamesOrUrlsSchema,
  CodeRepositoryContainsSchema,
  CodeRepositoryNameOrUrlSchema,
  CreationTimeSchema,
  InstanceTypeSchema,
  LastModifiedTimeSchema,
  ListNotebookInstancesInputSchema,
  ListNotebookInstancesOutputSchema,
  MaxResultsSchema,
  NextTokenSchema,
  NotebookInstanceArnSchema,
  NotebookInstanceLifecycleConfigNameSchema,
  NotebookInstanceNameSchema,
  NotebookInstanceNameContainsSchema,
  NotebookInstanceSortKeySchema,
  NotebookInstanceSortOrderSchema,
  NotebookInstanceStatusSchema,
  NotebookInstanceSummarySchema,
  NotebookInstanceSummaryListSchema,
  NotebookInstanceUrlSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListnotebookinstancesModel } from './model'

export const xAmzTargetSagemakerListnotebookinstances = new Elysia()
  .model({
    AdditionalCodeRepositoryNamesOrUrls: AdditionalCodeRepositoryNamesOrUrlsSchema,
    CodeRepositoryContains: CodeRepositoryContainsSchema,
    CodeRepositoryNameOrUrl: CodeRepositoryNameOrUrlSchema,
    CreationTime: CreationTimeSchema,
    InstanceType: InstanceTypeSchema,
    LastModifiedTime: LastModifiedTimeSchema,
    ListNotebookInstancesInput: ListNotebookInstancesInputSchema,
    ListNotebookInstancesOutput: ListNotebookInstancesOutputSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    NotebookInstanceArn: NotebookInstanceArnSchema,
    NotebookInstanceLifecycleConfigName: NotebookInstanceLifecycleConfigNameSchema,
    NotebookInstanceName: NotebookInstanceNameSchema,
    NotebookInstanceNameContains: NotebookInstanceNameContainsSchema,
    NotebookInstanceSortKey: NotebookInstanceSortKeySchema,
    NotebookInstanceSortOrder: NotebookInstanceSortOrderSchema,
    NotebookInstanceStatus: NotebookInstanceStatusSchema,
    NotebookInstanceSummary: NotebookInstanceSummarySchema,
    NotebookInstanceSummaryList: NotebookInstanceSummaryListSchema,
    NotebookInstanceUrl: NotebookInstanceUrlSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListNotebookInstances', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListnotebookinstancesModel.ListNotebookInstancesQuery,
    headers: XAmzTargetSagemakerListnotebookinstancesModel.ListNotebookInstancesHeaders,
    body: 'ListNotebookInstancesInput',
    response: { 200: 'ListNotebookInstancesOutput' },
    detail: {
      tags: [],
      description:
        "Returns a list of the SageMaker notebook instances in the requester's account in an Amazon Web Services Region. ",
      operationId: 'ListNotebookInstances',
    },
  })
