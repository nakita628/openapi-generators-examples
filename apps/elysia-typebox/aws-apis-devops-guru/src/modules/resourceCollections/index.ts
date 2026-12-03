import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AppBoundaryKeySchema,
  CloudFormationCollectionFilterSchema,
  ConflictExceptionSchema,
  GetResourceCollectionResponseSchema,
  InternalServerExceptionSchema,
  ResourceCollectionFilterSchema,
  ResourceNotFoundExceptionSchema,
  StackNameSchema,
  StackNamesSchema,
  TagCollectionFilterSchema,
  TagCollectionFiltersSchema,
  TagValueSchema,
  TagValuesSchema,
  ThrottlingExceptionSchema,
  UpdateCloudFormationCollectionFilterSchema,
  UpdateResourceCollectionResponseSchema,
  UpdateStackNamesSchema,
  UpdateTagCollectionFilterSchema,
  UpdateTagCollectionFiltersSchema,
  UpdateTagValuesSchema,
  UuidNextTokenSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ResourceCollectionsModel } from './model'

export const resourceCollections = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AppBoundaryKey: AppBoundaryKeySchema,
    CloudFormationCollectionFilter: CloudFormationCollectionFilterSchema,
    ConflictException: ConflictExceptionSchema,
    GetResourceCollectionResponse: GetResourceCollectionResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceCollectionFilter: ResourceCollectionFilterSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StackName: StackNameSchema,
    StackNames: StackNamesSchema,
    TagCollectionFilter: TagCollectionFilterSchema,
    TagCollectionFilters: TagCollectionFiltersSchema,
    TagValue: TagValueSchema,
    TagValues: TagValuesSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateCloudFormationCollectionFilter: UpdateCloudFormationCollectionFilterSchema,
    UpdateResourceCollectionResponse: UpdateResourceCollectionResponseSchema,
    UpdateStackNames: UpdateStackNamesSchema,
    UpdateTagCollectionFilter: UpdateTagCollectionFilterSchema,
    UpdateTagCollectionFilters: UpdateTagCollectionFiltersSchema,
    UpdateTagValues: UpdateTagValuesSchema,
    UuidNextToken: UuidNextTokenSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/resource-collections/:ResourceCollectionType', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ResourceCollectionsModel.GetResourceCollectionParams,
    query: ResourceCollectionsModel.GetResourceCollectionQuery,
    headers: ResourceCollectionsModel.GetResourceCollectionHeaders,
    response: {
      200: 'GetResourceCollectionResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        ' Returns lists Amazon Web Services resources that are of the specified resource collection type. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
      operationId: 'GetResourceCollection',
    },
  })
  .put('/resource-collections', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ResourceCollectionsModel.UpdateResourceCollectionHeaders,
    body: ResourceCollectionsModel.UpdateResourceCollectionBody,
    response: {
      200: 'UpdateResourceCollectionResponse',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        ' Updates the collection of resources that DevOps Guru analyzes. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. This method also creates the IAM role required for you to use DevOps Guru. ',
      operationId: 'UpdateResourceCollection',
    },
  })
