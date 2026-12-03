import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetModelsRequestSchema,
  GetModelsResultSchema,
  InternalServerExceptionSchema,
  ModelSchema,
  ModelTypeEnumSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  DescriptionSchema,
  FraudDetectorArnSchema,
  ModelIdentifierSchema,
  ModelListSchema,
  ModelsMaxPageSizeSchema,
  StringSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeGetmodelsModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeGetmodels = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetModelsRequest: GetModelsRequestSchema,
    GetModelsResult: GetModelsResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    Model: ModelSchema,
    ModelTypeEnum: ModelTypeEnumSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Description: DescriptionSchema,
    FraudDetectorArn: FraudDetectorArnSchema,
    ModelIdentifier: ModelIdentifierSchema,
    ModelList: ModelListSchema,
    ModelsMaxPageSize: ModelsMaxPageSizeSchema,
    String: StringSchema,
    Time: TimeSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.GetModels', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwshawksnestservicefacadeGetmodelsModel.GetModelsQuery,
    headers: XAmzTargetAwshawksnestservicefacadeGetmodelsModel.GetModelsHeaders,
    body: 'GetModelsRequest',
    response: {
      200: 'GetModelsResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets one or more models. Gets all models for the Amazon Web Services account if no model type and no model id provided. Gets all models for the Amazon Web Services account and model type, if the model type is specified but model id is not provided. Gets a specific model if (model type, model id) tuple is specified. </p> <p>This is a paginated API. If you provide a null <code>maxResults</code>, this action retrieves a maximum of 10 records per page. If you provide a <code>maxResults</code>, the value must be between 1 and 10. To get the next page results, provide the pagination token from the response as part of your request. A null pagination token fetches the records from the beginning.</p>',
      operationId: 'GetModels',
    },
  })
