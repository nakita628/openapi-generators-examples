import { Elysia } from 'elysia'
import {
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { VindecodeModel } from './model'

export const vindecode = new Elysia()
  .model({
    GenericResponse: GenericResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/vinDecode', ({ query }) => { throw new Error('Not implemented') }, {
    query: VindecodeModel.vinDecode_vinDecode_getQuery,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Vehicle Data', 'Starter Plan Or Greater'],
      summary: 'Vin decoder and Recall Info',
      description:
        'Decodes the provided North American vin and provides recall information if available. \nWe require at least the first 12 out of 17 characters in the vin to attempt a decode. The vin is not case sensitive.\nIf passEmpty (default False) is True we will also include the empty fields in the response json. \nIf includeRecall (default True) is True we will include recall data reported to the NHTSA. Set False for a faster response.',
      operationId: 'vinDecode_vinDecode_get',
    },
  })
