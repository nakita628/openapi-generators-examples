import { Elysia } from 'elysia'
import { EndpointSchema, EndpointsSchema, ErrorSchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({ Endpoint: EndpointSchema, Endpoints: EndpointsSchema, Error: ErrorSchema })
  .get('/', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Endpoints', default: 'Error' },
    detail: {
      tags: ['Discovery'],
      summary: 'Return list of root endpoints',
      description: 'Returns a list of root endpoints.',
      operationId: 'getAPIEndpoints',
    },
  })
