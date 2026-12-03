import { Elysia } from 'elysia'
import {
  CreateLogPatternRequestSchema,
  CreateLogPatternResponseSchema,
  InternalServerExceptionSchema,
  LogPatternSchema,
  LogPatternNameSchema,
  LogPatternRankSchema,
  LogPatternRegexSchema,
  LogPatternSetNameSchema,
  ResourceGroupNameSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetEc2windowsbarleyserviceCreatelogpatternModel } from './model'

export const xAmzTargetEc2windowsbarleyserviceCreatelogpattern = new Elysia()
  .model({
    CreateLogPatternRequest: CreateLogPatternRequestSchema,
    CreateLogPatternResponse: CreateLogPatternResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    LogPattern: LogPatternSchema,
    LogPatternName: LogPatternNameSchema,
    LogPatternRank: LogPatternRankSchema,
    LogPatternRegex: LogPatternRegexSchema,
    LogPatternSetName: LogPatternSetNameSchema,
    ResourceGroupName: ResourceGroupNameSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetEc2windowsbarleyserviceCreatelogpatternModel.CreateLogPatternHeaders,
    body: 'CreateLogPatternRequest',
    response: {
      200: 'CreateLogPatternResponse',
      480: 'ResourceInUseException',
      481: 'ResourceNotFoundException',
      482: 'ValidationException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Adds an log pattern to a <code>LogPatternSet</code>.',
      operationId: 'CreateLogPattern',
    },
  })
