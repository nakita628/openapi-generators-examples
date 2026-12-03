import { Elysia } from 'elysia'
import {
  CreationTimeSchema,
  EntityDescriptionSchema,
  EntityNameSchema,
  ListModelPackageGroupsInputSchema,
  ListModelPackageGroupsOutputSchema,
  MaxResultsSchema,
  ModelPackageGroupArnSchema,
  ModelPackageGroupSortBySchema,
  ModelPackageGroupStatusSchema,
  ModelPackageGroupSummarySchema,
  ModelPackageGroupSummaryListSchema,
  NameContainsSchema,
  NextTokenSchema,
  SortOrderSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListmodelpackagegroupsModel } from './model'

export const xAmzTargetSagemakerListmodelpackagegroups = new Elysia()
  .model({
    CreationTime: CreationTimeSchema,
    EntityDescription: EntityDescriptionSchema,
    EntityName: EntityNameSchema,
    ListModelPackageGroupsInput: ListModelPackageGroupsInputSchema,
    ListModelPackageGroupsOutput: ListModelPackageGroupsOutputSchema,
    MaxResults: MaxResultsSchema,
    ModelPackageGroupArn: ModelPackageGroupArnSchema,
    ModelPackageGroupSortBy: ModelPackageGroupSortBySchema,
    ModelPackageGroupStatus: ModelPackageGroupStatusSchema,
    ModelPackageGroupSummary: ModelPackageGroupSummarySchema,
    ModelPackageGroupSummaryList: ModelPackageGroupSummaryListSchema,
    NameContains: NameContainsSchema,
    NextToken: NextTokenSchema,
    SortOrder: SortOrderSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListModelPackageGroups', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListmodelpackagegroupsModel.ListModelPackageGroupsQuery,
    headers: XAmzTargetSagemakerListmodelpackagegroupsModel.ListModelPackageGroupsHeaders,
    body: 'ListModelPackageGroupsInput',
    response: { 200: 'ListModelPackageGroupsOutput' },
    detail: {
      tags: [],
      description: 'Gets a list of the model groups in your Amazon Web Services account.',
      operationId: 'ListModelPackageGroups',
    },
  })
