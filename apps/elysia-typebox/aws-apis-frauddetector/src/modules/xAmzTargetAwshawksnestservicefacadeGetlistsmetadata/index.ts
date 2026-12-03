import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AllowDenyListSchema,
  AllowDenyListsSchema,
  GetListsMetadataRequestSchema,
  GetListsMetadataResultSchema,
  InternalServerExceptionSchema,
  ListsMetadataMaxResultsSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  DescriptionSchema,
  FraudDetectorArnSchema,
  NextTokenSchema,
  NoDashIdentifierSchema,
  TimeSchema,
  VariableTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeGetlistsmetadataModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeGetlistsmetadata = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AllowDenyList: AllowDenyListSchema,
    AllowDenyLists: AllowDenyListsSchema,
    GetListsMetadataRequest: GetListsMetadataRequestSchema,
    GetListsMetadataResult: GetListsMetadataResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListsMetadataMaxResults: ListsMetadataMaxResultsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Description: DescriptionSchema,
    FraudDetectorArn: FraudDetectorArnSchema,
    NextToken: NextTokenSchema,
    NoDashIdentifier: NoDashIdentifierSchema,
    Time: TimeSchema,
    VariableType: VariableTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.GetListsMetadata',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwshawksnestservicefacadeGetlistsmetadataModel.GetListsMetadataQuery,
      headers: XAmzTargetAwshawksnestservicefacadeGetlistsmetadataModel.GetListsMetadataHeaders,
      body: 'GetListsMetadataRequest',
      response: {
        200: 'GetListsMetadataResult',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
        483: 'ThrottlingException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          ' Gets the metadata of either all the lists under the account or the specified list. ',
        operationId: 'GetListsMetadata',
      },
    },
  )
