import { Elysia } from 'elysia'
import { VersionModel } from './model'

export const version = new Elysia().get('/__version__', () => { throw new Error('Not implemented') }, {
  response: { 200: VersionModel.__version__Response200 },
  detail: { tags: ['Utilities'], operationId: '__version__' },
})
