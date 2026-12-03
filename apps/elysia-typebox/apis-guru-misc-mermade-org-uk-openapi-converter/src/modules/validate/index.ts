import { Elysia } from 'elysia'
import { ValidationResultSchema } from '../../components/schemas'
import { ValidateModel } from './model'

export const validate = new Elysia()
  .model({ ValidationResult: ValidationResultSchema })
  .get('/validate', ({ query }) => { throw new Error('Not implemented') }, {
    query: ValidateModel.validateUrlQuery,
    response: { 200: 'ValidationResult' },
    detail: {
      tags: ['validation'],
      summary: 'Validate an OpenAPI 3.0.x definition',
      operationId: 'validateUrl',
    },
  })
  .post('/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: ValidateModel.validateBody,
    response: { 200: 'ValidationResult', 400: ValidateModel.validateResponse400 },
    detail: {
      tags: ['validation'],
      summary: 'Validate an OpenAPI 3.0.x definition supplied in the body of the request',
      operationId: 'validate',
    },
  })
