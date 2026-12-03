import { Elysia, t } from 'elysia'
import { SetclientapikeyModel } from './model'

export const setclientapikey = new Elysia().get('/setClientApiKey', ({ query }) => { throw new Error('Not implemented') }, {
  query: SetclientapikeyModel.setClientApiKeyQuery,
  response: { 204: t.Void() },
  detail: {
    tags: ['search'],
    summary: 'Switch the API key used to authenticate requests',
    description: 'Switch the API key used to authenticate requests.\n',
    operationId: 'setClientApiKey',
  },
})
