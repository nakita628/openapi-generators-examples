import { Elysia } from 'elysia'
import { BaseErrorSchema, ErrorREGISTRYNOTFOUNDSchema } from '../../components/schemas'
import { ApiRegistryModel } from './model'

export const apiRegistry = new Elysia()
  .model({ BaseError: BaseErrorSchema, ErrorREGISTRYNOTFOUND: ErrorREGISTRYNOTFOUNDSchema })
  .get('/api-registry/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiRegistryModel.getAPIRegistryParams,
    response: { 200: ApiRegistryModel.getAPIRegistryResponse200, 404: 'ErrorREGISTRYNOTFOUND' },
    detail: {
      tags: ['API Registry'],
      summary: 'Retrieve an entry from the API Registry',
      description: "Get an API definition file that's been uploaded to ReadMe.",
      operationId: 'getAPIRegistry',
    },
  })
