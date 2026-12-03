import { Elysia } from 'elysia'
import {
  ArnOrNameSchema,
  CreationTimeSchema,
  EntityDescriptionSchema,
  EntityNameSchema,
  ListModelPackagesInputSchema,
  ListModelPackagesOutputSchema,
  MaxResultsSchema,
  ModelApprovalStatusSchema,
  ModelPackageArnSchema,
  ModelPackageSortBySchema,
  ModelPackageStatusSchema,
  ModelPackageSummarySchema,
  ModelPackageSummaryListSchema,
  ModelPackageTypeSchema,
  ModelPackageVersionSchema,
  NameContainsSchema,
  NextTokenSchema,
  SortOrderSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListmodelpackagesModel } from './model'

export const xAmzTargetSagemakerListmodelpackages = new Elysia()
  .model({
    ArnOrName: ArnOrNameSchema,
    CreationTime: CreationTimeSchema,
    EntityDescription: EntityDescriptionSchema,
    EntityName: EntityNameSchema,
    ListModelPackagesInput: ListModelPackagesInputSchema,
    ListModelPackagesOutput: ListModelPackagesOutputSchema,
    MaxResults: MaxResultsSchema,
    ModelApprovalStatus: ModelApprovalStatusSchema,
    ModelPackageArn: ModelPackageArnSchema,
    ModelPackageSortBy: ModelPackageSortBySchema,
    ModelPackageStatus: ModelPackageStatusSchema,
    ModelPackageSummary: ModelPackageSummarySchema,
    ModelPackageSummaryList: ModelPackageSummaryListSchema,
    ModelPackageType: ModelPackageTypeSchema,
    ModelPackageVersion: ModelPackageVersionSchema,
    NameContains: NameContainsSchema,
    NextToken: NextTokenSchema,
    SortOrder: SortOrderSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListModelPackages', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListmodelpackagesModel.ListModelPackagesQuery,
    headers: XAmzTargetSagemakerListmodelpackagesModel.ListModelPackagesHeaders,
    body: 'ListModelPackagesInput',
    response: { 200: 'ListModelPackagesOutput' },
    detail: {
      tags: [],
      description: 'Lists the model packages that have been created.',
      operationId: 'ListModelPackages',
    },
  })
