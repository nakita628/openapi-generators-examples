import { Elysia } from 'elysia'
import { ServiceVersionSchema } from '../../components/schemas'
import { VersionModel } from './model'

export const version = new Elysia()
  .model({ ServiceVersion: ServiceVersionSchema })
  .get('/version', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServiceVersion' },
    detail: {
      tags: [],
      description: 'Returns the version object for the service, including db schema version info',
      operationId: 'version_check',
    },
  })
