import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DeleteResourceShareResponseSchema,
  IdempotentParameterMismatchExceptionSchema,
  InvalidClientTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidStateTransitionExceptionSchema,
  MalformedArnExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  UnknownResourceExceptionSchema,
} from '../../components/schemas'
import { DeleteresourceshareResourcesharearnModel } from './model'

export const deleteresourceshareResourcesharearn = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DeleteResourceShareResponse: DeleteResourceShareResponseSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    InvalidClientTokenException: InvalidClientTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidStateTransitionException: InvalidStateTransitionExceptionSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
  })
  .delete('/deleteresourceshare#resourceShareArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DeleteresourceshareResourcesharearnModel.DeleteResourceShareQuery,
    headers: DeleteresourceshareResourcesharearnModel.DeleteResourceShareHeaders,
    response: {
      200: 'DeleteResourceShareResponse',
      480: 'OperationNotPermittedException',
      481: 'IdempotentParameterMismatchException',
      482: 'InvalidStateTransitionException',
      483: 'UnknownResourceException',
      484: 'MalformedArnException',
      485: 'InvalidClientTokenException',
      486: 'InvalidParameterException',
      487: 'ServerInternalException',
      488: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes the specified resource share.</p> <important> <p>This doesn't delete any of the resources that were associated with the resource share; it only stops the sharing of those resources through this resource share.</p> </important>",
      operationId: 'DeleteResourceShare',
    },
  })
