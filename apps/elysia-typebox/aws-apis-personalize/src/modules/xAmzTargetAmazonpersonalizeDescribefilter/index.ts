import { Elysia } from 'elysia'
import {
  ArnSchema,
  DateSchema,
  DescribeFilterRequestSchema,
  DescribeFilterResponseSchema,
  FailureReasonSchema,
  FilterSchema,
  FilterExpressionSchema,
  InvalidInputExceptionSchema,
  NameSchema,
  ResourceNotFoundExceptionSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDescribefilterModel } from './model'

export const xAmzTargetAmazonpersonalizeDescribefilter = new Elysia()
  .model({
    Arn: ArnSchema,
    Date: DateSchema,
    DescribeFilterRequest: DescribeFilterRequestSchema,
    DescribeFilterResponse: DescribeFilterResponseSchema,
    FailureReason: FailureReasonSchema,
    Filter: FilterSchema,
    FilterExpression: FilterExpressionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Name: NameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.DescribeFilter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeDescribefilterModel.DescribeFilterHeaders,
    body: 'DescribeFilterRequest',
    response: {
      200: 'DescribeFilterResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: "Describes a filter's properties.",
      operationId: 'DescribeFilter',
    },
  })
