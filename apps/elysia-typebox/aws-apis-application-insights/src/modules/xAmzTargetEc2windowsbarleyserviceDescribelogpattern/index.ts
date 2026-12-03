import { Elysia } from 'elysia'
import {
  DescribeLogPatternRequestSchema,
  DescribeLogPatternResponseSchema,
  InternalServerExceptionSchema,
  LogPatternSchema,
  LogPatternNameSchema,
  LogPatternRankSchema,
  LogPatternRegexSchema,
  LogPatternSetNameSchema,
  ResourceGroupNameSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetEc2windowsbarleyserviceDescribelogpatternModel } from './model'

export const xAmzTargetEc2windowsbarleyserviceDescribelogpattern = new Elysia()
  .model({
    DescribeLogPatternRequest: DescribeLogPatternRequestSchema,
    DescribeLogPatternResponse: DescribeLogPatternResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    LogPattern: LogPatternSchema,
    LogPatternName: LogPatternNameSchema,
    LogPatternRank: LogPatternRankSchema,
    LogPatternRegex: LogPatternRegexSchema,
    LogPatternSetName: LogPatternSetNameSchema,
    ResourceGroupName: ResourceGroupNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetEc2windowsbarleyserviceDescribelogpatternModel.DescribeLogPatternHeaders,
    body: 'DescribeLogPatternRequest',
    response: {
      200: 'DescribeLogPatternResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Describe a specific log pattern from a <code>LogPatternSet</code>.',
      operationId: 'DescribeLogPattern',
    },
  })
