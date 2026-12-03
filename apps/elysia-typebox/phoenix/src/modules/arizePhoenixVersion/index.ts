import { Elysia } from 'elysia'
import { ArizePhoenixVersionModel } from './model'

export const arizePhoenixVersion = new Elysia().get('/arize_phoenix_version', () => { throw new Error('Not implemented') }, {
  response: { 200: ArizePhoenixVersionModel.version_arize_phoenix_version_getResponse200 },
  detail: { tags: [], summary: 'Version', operationId: 'version_arize_phoenix_version_get' },
})
