import { Elysia } from 'elysia'
import {
  BaseIndexResponseSchema,
  ErrorSchema,
  LinkSchema,
  PaginationSchema,
  SpinSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SpinsModel } from './model'

export const spins = new Elysia()
  .model({
    BaseIndexResponse: BaseIndexResponseSchema,
    Error: ErrorSchema,
    Link: LinkSchema,
    Pagination: PaginationSchema,
    Spin: SpinSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/spins', ({ query }) => { throw new Error('Not implemented') }, {
    query: SpinsModel.getSpinsQuery,
    response: { 200: SpinsModel.getSpinsResponse200 },
    detail: {
      tags: ['Spin'],
      summary: 'Returns spins optionally filtered by {start} and/or {end} datetimes',
      description:
        'Get Spins optionally filtered by a datetime range. Only past Spins will be returned.\n',
      operationId: 'getSpins',
    },
  })
  .post('/spins', ({ body }) => { throw new Error('Not implemented') }, {
    body: SpinsModel.postSpinsBody,
    response: { 201: 'Spin', 422: SpinsModel.postSpinsResponse422, default: 'Error' },
    detail: {
      tags: ['Spin'],
      summary: 'Log a Spin',
      description: 'An endpoint for automation systems to log spins into the spin table.',
      operationId: 'postSpins',
    },
  })
  .get('/spins/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpinsModel.getSpinsByIdParams,
    query: SpinsModel.getSpinsByIdQuery,
    response: { 200: 'Spin', 404: 'Error' },
    detail: { tags: ['Spin'], summary: 'Get a Spin by id', operationId: 'getSpinsById' },
  })
