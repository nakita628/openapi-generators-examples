import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreateFilterRequestSchema,
  CreateFilterResponseSchema,
  FilterExpressionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  TooManyTagsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeCreatefilterModel } from './model'

export const xAmzTargetAmazonpersonalizeCreatefilter = new Elysia()
  .model({
    Arn: ArnSchema,
    CreateFilterRequest: CreateFilterRequestSchema,
    CreateFilterResponse: CreateFilterResponseSchema,
    FilterExpression: FilterExpressionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.CreateFilter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeCreatefilterModel.CreateFilterHeaders,
    body: 'CreateFilterRequest',
    response: {
      200: 'CreateFilterResponse',
      480: 'InvalidInputException',
      481: 'ResourceAlreadyExistsException',
      482: 'ResourceNotFoundException',
      483: 'LimitExceededException',
      484: 'TooManyTagsException',
    },
    detail: {
      tags: [],
      description:
        'Creates a recommendation filter. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering recommendations and user segments</a>.',
      operationId: 'CreateFilter',
    },
  })
