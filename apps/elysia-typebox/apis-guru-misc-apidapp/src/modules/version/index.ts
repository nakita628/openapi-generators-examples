import { Elysia } from 'elysia'
import { EmptySchema } from '../../components/schemas'
import { VersionModel } from './model'

export const version = new Elysia()
  .model({ Empty: EmptySchema })
  .get('/version', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: { tags: [], description: 'Get API version info', operationId: 'getVersion' },
  })
  .options('/version', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsVersion' },
  })
