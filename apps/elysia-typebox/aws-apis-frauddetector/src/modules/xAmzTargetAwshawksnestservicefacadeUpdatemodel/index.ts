import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ModelTypeEnumSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateModelRequestSchema,
  UpdateModelResultSchema,
  ValidationExceptionSchema,
  DescriptionSchema,
  ModelIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeUpdatemodelModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeUpdatemodel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ModelTypeEnum: ModelTypeEnumSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateModelRequest: UpdateModelRequestSchema,
    UpdateModelResult: UpdateModelResultSchema,
    ValidationException: ValidationExceptionSchema,
    Description: DescriptionSchema,
    ModelIdentifier: ModelIdentifierSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateModel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeUpdatemodelModel.UpdateModelHeaders,
    body: 'UpdateModelRequest',
    response: {
      200: 'UpdateModelResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
      485: 'ConflictException',
    },
    detail: { tags: [], description: 'Updates model description.', operationId: 'UpdateModel' },
  })
