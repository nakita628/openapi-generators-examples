import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ElementsSchema,
  ElementsListSchema,
  GetListElementsRequestSchema,
  GetListElementsResultSchema,
  InternalServerExceptionSchema,
  ListsElementsMaxResultsSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  NextTokenSchema,
  NoDashIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeGetlistelementsModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeGetlistelements = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Elements: ElementsSchema,
    ElementsList: ElementsListSchema,
    GetListElementsRequest: GetListElementsRequestSchema,
    GetListElementsResult: GetListElementsResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListsElementsMaxResults: ListsElementsMaxResultsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    NextToken: NextTokenSchema,
    NoDashIdentifier: NoDashIdentifierSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.GetListElements',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwshawksnestservicefacadeGetlistelementsModel.GetListElementsQuery,
      headers: XAmzTargetAwshawksnestservicefacadeGetlistelementsModel.GetListElementsHeaders,
      body: 'GetListElementsRequest',
      response: {
        200: 'GetListElementsResult',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
        483: 'ThrottlingException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description: ' Gets all the elements in the specified list. ',
        operationId: 'GetListElements',
      },
    },
  )
