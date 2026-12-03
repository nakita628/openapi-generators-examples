import { Elysia, t } from 'elysia'
import { RequestapikeyModel } from './model'

export const requestapikey = new Elysia().post('/requestApiKey', ({ body }) => { throw new Error('Not implemented') }, {
  body: RequestapikeyModel.requestApiKeyBody,
  response: { 200: t.Void() },
  detail: { tags: ['Request Api Key'], summary: 'requestApiKey', operationId: 'requestApiKey' },
})
