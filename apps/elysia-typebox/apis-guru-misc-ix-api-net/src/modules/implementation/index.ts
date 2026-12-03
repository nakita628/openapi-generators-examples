import { Elysia } from 'elysia'
import {
  ImplementationResponseSchema,
  ImplementationResponsePartialSchema,
} from '../../components/schemas'
import { ImplementationModel } from './model'

export const implementation = new Elysia()
  .model({
    ImplementationResponse: ImplementationResponseSchema,
    ImplementationResponsePartial: ImplementationResponsePartialSchema,
  })
  .get('/implementation', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ImplementationResponse' },
    detail: {
      tags: ['implementation'],
      description: 'Get the API implementation details.',
      operationId: 'api_implementation_read',
    },
  })
