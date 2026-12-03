import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreateListRequestSchema,
  CreateListResultSchema,
  ElementsSchema,
  ElementsListSchema,
  InternalServerExceptionSchema,
  TagSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  DescriptionSchema,
  NoDashIdentifierSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  VariableTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeCreatelistModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeCreatelist = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreateListRequest: CreateListRequestSchema,
    CreateListResult: CreateListResultSchema,
    Elements: ElementsSchema,
    ElementsList: ElementsListSchema,
    InternalServerException: InternalServerExceptionSchema,
    Tag: TagSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Description: DescriptionSchema,
    NoDashIdentifier: NoDashIdentifierSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    VariableType: VariableTypeSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.CreateList', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeCreatelistModel.CreateListHeaders,
    body: 'CreateListRequest',
    response: {
      200: 'CreateListResult',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p> Creates a list. </p> <p>List is a set of input data for a variable in your event dataset. You use the input data in a rule that\'s associated with your detector. For more information, see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/lists.html">Lists</a>.</p>',
      operationId: 'CreateList',
    },
  })
