import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetLabelsRequestSchema,
  GetLabelsResultSchema,
  InternalServerExceptionSchema,
  LabelSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  DescriptionSchema,
  FraudDetectorArnSchema,
  IdentifierSchema,
  LabelListSchema,
  LabelsMaxResultsSchema,
  StringSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeGetlabelsModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeGetlabels = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetLabelsRequest: GetLabelsRequestSchema,
    GetLabelsResult: GetLabelsResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    Label: LabelSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Description: DescriptionSchema,
    FraudDetectorArn: FraudDetectorArnSchema,
    Identifier: IdentifierSchema,
    LabelList: LabelListSchema,
    LabelsMaxResults: LabelsMaxResultsSchema,
    String: StringSchema,
    Time: TimeSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.GetLabels', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwshawksnestservicefacadeGetlabelsModel.GetLabelsQuery,
    headers: XAmzTargetAwshawksnestservicefacadeGetlabelsModel.GetLabelsHeaders,
    body: 'GetLabelsRequest',
    response: {
      200: 'GetLabelsResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Gets all labels or a specific label if name is provided. This is a paginated API. If you provide a null <code>maxResults</code>, this action retrieves a maximum of 50 records per page. If you provide a <code>maxResults</code>, the value must be between 10 and 50. To get the next page results, provide the pagination token from the <code>GetGetLabelsResponse</code> as part of your request. A null pagination token fetches the records from the beginning. ',
      operationId: 'GetLabels',
    },
  })
