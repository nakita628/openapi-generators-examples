import { Elysia, t } from 'elysia'
import { V2Model } from './model'

export const v2 = new Elysia().get('/v2', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), 203: t.Void() },
  detail: { tags: [], summary: 'Show API version details', operationId: 'getVersionDetailsv2' },
})
