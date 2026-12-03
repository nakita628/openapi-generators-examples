import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ResourceModel } from './model'

export const resource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/resource/scan', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ResourceModel.StartResourceScanHeaders,
    body: ResourceModel.StartResourceScanBody,
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Immediately starts a scan of the policies applied to the specified resource.',
      operationId: 'StartResourceScan',
    },
  })
