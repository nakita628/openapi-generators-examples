import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  DeleteLogPatternRequestSchema,
  DeleteLogPatternResponseSchema,
  InternalServerExceptionSchema,
  LogPatternNameSchema,
  LogPatternSetNameSchema,
  ResourceGroupNameSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetEc2windowsbarleyserviceDeletelogpatternModel } from './model'

export const xAmzTargetEc2windowsbarleyserviceDeletelogpattern = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    DeleteLogPatternRequest: DeleteLogPatternRequestSchema,
    DeleteLogPatternResponse: DeleteLogPatternResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    LogPatternName: LogPatternNameSchema,
    LogPatternSetName: LogPatternSetNameSchema,
    ResourceGroupName: ResourceGroupNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetEc2windowsbarleyserviceDeletelogpatternModel.DeleteLogPatternHeaders,
    body: 'DeleteLogPatternRequest',
    response: {
      200: 'DeleteLogPatternResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'BadRequestException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Removes the specified log pattern from a <code>LogPatternSet</code>.',
      operationId: 'DeleteLogPattern',
    },
  })
