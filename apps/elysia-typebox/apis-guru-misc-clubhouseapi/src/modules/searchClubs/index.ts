import { Elysia, t } from 'elysia'
import { SearchClubsModel } from './model'

export const searchClubs = new Elysia().post('/search_clubs', ({ body }) => { throw new Error('Not implemented') }, {
  body: SearchClubsModel.postSearch_clubsBody,
  response: { 200: t.Void() },
  detail: { tags: [], summary: 'search clubs.', operationId: 'postSearch_clubs' },
})
