import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  ClientErrorResponseSchema,
  IdSchema,
  ServerErrorSchema,
  ServerErrorResponseSchema,
  ValidationErrorSchema,
  ValidationErrorResponseSchema,
} from '../../components/schemas'
import { UtilsModel } from './model'

export const utils = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ClientErrorResponse: ClientErrorResponseSchema,
    Id: IdSchema,
    ServerError: ServerErrorSchema,
    ServerErrorResponse: ServerErrorResponseSchema,
    ValidationError: ValidationErrorSchema,
    ValidationErrorResponse: ValidationErrorResponseSchema,
  })
  .get('/utils/convert-legacy-id/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UtilsModel.GetIdParams,
    response: {
      200: 'Id',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      404: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Util'],
      summary: 'Convert legacy ID to v3 ID.',
      description: 'Retrieves the API v3 ID.',
      operationId: 'GetId',
    },
  })
