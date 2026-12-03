import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { ResourcesModel } from './model'

export const resources = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/resources', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ResourcesModel.GetResourcesHeaders,
    response: { 200: ResourcesModel.GetResourcesResponse200, default: 'Error' },
    detail: {
      tags: ['Resources', 'System information endpoints'],
      summary: 'List all known resources',
      operationId: 'GetResources',
    },
  })
