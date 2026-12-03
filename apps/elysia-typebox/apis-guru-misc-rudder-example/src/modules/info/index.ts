import { Elysia } from 'elysia'
import { ApiEndpointsSchema, ApiVersionSchema, ApiVersionsSchema } from '../../components/schemas'
import { InfoModel } from './model'

export const info = new Elysia()
  .model({
    ApiEndpoints: ApiEndpointsSchema,
    ApiVersion: ApiVersionSchema,
    ApiVersions: ApiVersionsSchema,
  })
  .get('/info', () => { throw new Error('Not implemented') }, {
    response: { 200: InfoModel.apiGeneralInformationsResponse200 },
    detail: {
      tags: ['API Info'],
      summary: 'List all endoints',
      description: 'List all endpoints and their version',
      operationId: 'apiGeneralInformations',
    },
  })
  .get('/info/details/:endpointName', ({ params }) => { throw new Error('Not implemented') }, {
    params: InfoModel.apiInformationsParams,
    response: { 200: InfoModel.apiInformationsResponse200 },
    detail: {
      tags: ['API Info'],
      summary: 'Get information about one API endpoint',
      description: 'Get the description and the list of supported version for one API endpoint',
      operationId: 'apiInformations',
    },
  })
  .get('/info/:sectionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: InfoModel.apiSubInformationsParams,
    response: { 200: InfoModel.apiSubInformationsResponse200 },
    detail: {
      tags: ['API Info'],
      summary: 'Get information on endpoint in a section',
      description: 'Get all endpoints in the given section with their supported version.',
      operationId: 'apiSubInformations',
    },
  })
