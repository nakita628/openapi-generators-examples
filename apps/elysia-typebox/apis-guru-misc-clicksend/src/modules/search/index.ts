import { Elysia, t } from 'elysia'
import { SearchModel } from './model'

export const search = new Elysia().get('/search/contacts-lists?q=:q', ({ params }) => { throw new Error('Not implemented') }, {
  params: SearchModel.SearchContactsListsParams,
  response: { 200: t.Void() },
  detail: {
    tags: ['Search'],
    summary: 'Search Contacts-Lists',
    operationId: 'Search Contacts-Lists',
  },
})
