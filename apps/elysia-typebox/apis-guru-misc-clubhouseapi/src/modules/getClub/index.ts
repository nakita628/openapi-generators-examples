import { Elysia, t } from 'elysia'
import { GetClubModel } from './model'

export const getClub = new Elysia().post('/get_club', ({ body }) => { throw new Error('Not implemented') }, {
  body: GetClubModel.postGet_clubBody,
  response: { 200: t.Void() },
  detail: { tags: [], summary: 'gets club by id', operationId: 'postGet_club' },
})
