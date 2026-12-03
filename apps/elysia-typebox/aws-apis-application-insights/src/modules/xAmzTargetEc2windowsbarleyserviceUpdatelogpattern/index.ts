import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  LogPatternSchema,
  LogPatternNameSchema,
  LogPatternRankSchema,
  LogPatternRegexSchema,
  LogPatternSetNameSchema,
  ResourceGroupNameSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateLogPatternRequestSchema,
  UpdateLogPatternResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetEc2windowsbarleyserviceUpdatelogpatternModel } from './model'

export const xAmzTargetEc2windowsbarleyserviceUpdatelogpattern = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    LogPattern: LogPatternSchema,
    LogPatternName: LogPatternNameSchema,
    LogPatternRank: LogPatternRankSchema,
    LogPatternRegex: LogPatternRegexSchema,
    LogPatternSetName: LogPatternSetNameSchema,
    ResourceGroupName: ResourceGroupNameSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateLogPatternRequest: UpdateLogPatternRequestSchema,
    UpdateLogPatternResponse: UpdateLogPatternResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetEc2windowsbarleyserviceUpdatelogpatternModel.UpdateLogPatternHeaders,
    body: 'UpdateLogPatternRequest',
    response: {
      200: 'UpdateLogPatternResponse',
      480: 'ResourceInUseException',
      481: 'ResourceNotFoundException',
      482: 'ValidationException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Adds a log pattern to a <code>LogPatternSet</code>.',
      operationId: 'UpdateLogPattern',
    },
  })
