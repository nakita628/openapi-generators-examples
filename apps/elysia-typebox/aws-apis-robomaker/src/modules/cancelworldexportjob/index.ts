import { Elysia } from 'elysia'
import {
  CancelWorldExportJobResponseSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { CancelworldexportjobModel } from './model'

export const cancelworldexportjob = new Elysia()
  .model({
    CancelWorldExportJobResponse: CancelWorldExportJobResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/cancelWorldExportJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CancelworldexportjobModel.CancelWorldExportJobHeaders,
    body: CancelworldexportjobModel.CancelWorldExportJobBody,
    response: {
      200: 'CancelWorldExportJobResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Cancels the specified export job.',
      operationId: 'CancelWorldExportJob',
    },
  })
