import { Elysia, t } from 'elysia'
import { SavecurationtagModel } from './model'

export const savecurationtag = new Elysia().get('/saveCurationTag', ({ query }) => { throw new Error('Not implemented') }, {
  query: SavecurationtagModel.getSaveCurationTagQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['All functions', 'Write (create/update/delete)', 'Curation tags'],
    description: 'saveCurationTag',
    operationId: 'getSaveCurationTag',
  },
})
