import { Elysia } from 'elysia'
import { ResourceSchema, ResourceTypeSchema } from '../../components/schemas'
import { ResourcesModel } from './model'

export const resources = new Elysia()
  .model({ Resource: ResourceSchema, ResourceType: ResourceTypeSchema })
  .get('/resources/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.GetResourceParams,
    response: { 200: 'Resource' },
    detail: {
      tags: [],
      summary: 'Get Resource',
      operationId: 'GetResource',
      security: [{ 'jwt-bearer': ['user'] }],
    },
  })
  .get('/resources/service/:serviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.GetResourcesByServiceParams,
    response: { 200: ResourcesModel.GetResourcesByServiceResponse200 },
    detail: {
      tags: [],
      summary: 'Get Resources by Service',
      operationId: 'GetResourcesByService',
      security: [{ 'jwt-bearer': ['user'] }],
    },
  })
