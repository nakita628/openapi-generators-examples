import { Elysia } from 'elysia'
import { FaviconIcoModel } from './model'

export const faviconIco = new Elysia().get('/favicon.ico', () => { throw new Error('Not implemented') }, {
  response: { 200: FaviconIcoModel.favico_favicon_ico_getResponse200 },
  detail: { tags: [], summary: 'Favico', operationId: 'favico_favicon_ico_get' },
})
