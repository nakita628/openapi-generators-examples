import { Elysia, t } from 'elysia'
import {
  ConcurrencySchema,
  InvalidParameterValueExceptionSchema,
  ReservedConcurrentExecutionsSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { _20171031Model } from './model'

export const _20171031 = new Elysia()
  .model({
    Concurrency: ConcurrencySchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ReservedConcurrentExecutions: ReservedConcurrentExecutionsSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .put('/2017-10-31/functions/:FunctionName/concurrency', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: _20171031Model.PutFunctionConcurrencyParams,
    headers: _20171031Model.PutFunctionConcurrencyHeaders,
    body: _20171031Model.PutFunctionConcurrencyBody,
    response: {
      200: 'Concurrency',
      480: 'ServiceException',
      481: 'InvalidParameterValueException',
      482: 'ResourceNotFoundException',
      483: 'TooManyRequestsException',
      484: 'ResourceConflictException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sets the maximum number of simultaneous executions for a function, and reserves capacity for that concurrency level.</p> <p>Concurrency settings apply to the function as a whole, including all published versions and the unpublished version. Reserving concurrency both ensures that your function has capacity to process the specified number of events simultaneously, and prevents it from scaling beyond that level. Use <a>GetFunction</a> to see the current setting for a function.</p> <p>Use <a>GetAccountSettings</a> to see your Regional concurrency limit. You can reserve concurrency for as many functions as you like, as long as you leave at least 100 simultaneous executions unreserved for functions that aren\'t configured with a per-function limit. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-scaling.html">Lambda function scaling</a>.</p>',
      operationId: 'PutFunctionConcurrency',
    },
  })
  .delete('/2017-10-31/functions/:FunctionName/concurrency', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20171031Model.DeleteFunctionConcurrencyParams,
    headers: _20171031Model.DeleteFunctionConcurrencyHeaders,
    response: {
      204: t.Void(),
      480: 'ServiceException',
      481: 'ResourceNotFoundException',
      482: 'TooManyRequestsException',
      483: 'InvalidParameterValueException',
      484: 'ResourceConflictException',
    },
    detail: {
      tags: [],
      description: 'Removes a concurrent execution limit from a function.',
      operationId: 'DeleteFunctionConcurrency',
    },
  })
