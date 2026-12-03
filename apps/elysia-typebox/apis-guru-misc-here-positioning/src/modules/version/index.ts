import { Elysia } from 'elysia'
import { ApiVersionSchema } from '../../components/schemas'
import { VersionModel } from './model'

export const version = new Elysia()
  .model({ ApiVersion: ApiVersionSchema })
  .get('/version', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiVersion' },
    detail: {
      tags: ['API Information'],
      summary: 'API version',
      description: 'Retrieves API Specification version information',
      operationId: 'getApiVersion',
    },
  })
