import { Elysia, t } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia().get('/', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['その他'],
    summary: 'Get Portal Page',
    description: 'ポータルページを返します。',
    operationId: 'get_portal_page',
  },
})
