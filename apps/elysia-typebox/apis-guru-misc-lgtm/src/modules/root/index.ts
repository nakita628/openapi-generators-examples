import { Elysia } from 'elysia'
import { VersionSchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({ Version: VersionSchema })
  .get('/', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Version' },
    detail: {
      tags: ['API root'],
      summary: 'Version information',
      description: 'Get the version information of this API.',
      operationId: 'getVersion',
      security: [{ 'access-token': [] }],
    },
  })
