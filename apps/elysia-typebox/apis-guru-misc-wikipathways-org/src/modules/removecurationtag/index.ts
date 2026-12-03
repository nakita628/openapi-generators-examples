import { Elysia, t } from 'elysia'
import { RemovecurationtagModel } from './model'

export const removecurationtag = new Elysia().get('/removeCurationTag', ({ query }) => { throw new Error('Not implemented') }, {
  query: RemovecurationtagModel.getRemoveCurationTagQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['All functions', 'Search'],
    description: 'removeCurationTagRemove a curation tag from a pathway.',
    operationId: 'getRemoveCurationTag',
  },
})
