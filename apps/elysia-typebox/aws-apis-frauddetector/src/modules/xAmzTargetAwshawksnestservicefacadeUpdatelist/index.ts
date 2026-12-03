import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  ElementsSchema,
  ElementsListSchema,
  InternalServerExceptionSchema,
  ListUpdateModeSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateListRequestSchema,
  UpdateListResultSchema,
  ValidationExceptionSchema,
  DescriptionSchema,
  NoDashIdentifierSchema,
  VariableTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeUpdatelistModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeUpdatelist = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    Elements: ElementsSchema,
    ElementsList: ElementsListSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListUpdateMode: ListUpdateModeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateListRequest: UpdateListRequestSchema,
    UpdateListResult: UpdateListResultSchema,
    ValidationException: ValidationExceptionSchema,
    Description: DescriptionSchema,
    NoDashIdentifier: NoDashIdentifierSchema,
    VariableType: VariableTypeSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateList', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeUpdatelistModel.UpdateListHeaders,
    body: 'UpdateListRequest',
    response: {
      200: 'UpdateListResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
      485: 'ConflictException',
    },
    detail: { tags: [], description: ' Updates a list. ', operationId: 'UpdateList' },
  })
