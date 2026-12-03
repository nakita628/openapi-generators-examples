import { Elysia } from 'elysia'
import { ServerVersionSchema } from '../../components/schemas'
import { VersionModel } from './model'

export const version = new Elysia()
  .model({ ServerVersion: ServerVersionSchema })
  .get('/version', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerVersion' },
    detail: {
      tags: ['miscellaneous'],
      summary: 'Returns the version of the Gitea application',
      operationId: 'getVersion',
    },
  })
