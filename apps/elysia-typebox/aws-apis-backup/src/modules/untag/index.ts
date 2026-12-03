import { Elysia, t } from 'elysia'
import {
  InvalidParameterValueExceptionSchema,
  MissingParameterValueExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { UntagModel } from './model'

export const untag = new Elysia()
  .model({
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    MissingParameterValueException: MissingParameterValueExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
  })
  .post('/untag/:resourceArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UntagModel.UntagResourceParams,
    headers: UntagModel.UntagResourceHeaders,
    body: UntagModel.UntagResourceBody,
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Removes a set of key-value pairs from a recovery point, backup plan, or backup vault identified by an Amazon Resource Name (ARN)',
      operationId: 'UntagResource',
    },
  })
