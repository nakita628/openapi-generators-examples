import { Elysia } from 'elysia'
import { VersionInfoSchema } from '../../components/schemas'
import { VersionModel } from './model'

export const version = new Elysia()
  .model({ VersionInfo: VersionInfoSchema })
  .get('/version', () => { throw new Error('Not implemented') }, {
    response: { 200: 'VersionInfo' },
    detail: {
      tags: ['Monitoring'],
      summary: 'Get version information',
      operationId: 'get_version',
    },
  })
