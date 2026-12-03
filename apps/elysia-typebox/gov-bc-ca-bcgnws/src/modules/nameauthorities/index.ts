import { Elysia, t } from 'elysia'
import { NameauthoritiesModel } from './model'

export const nameauthorities = new Elysia().get('/nameAuthorities', ({ query }) => { throw new Error('Not implemented') }, {
  query: NameauthoritiesModel.getNameAuthoritiesQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['name authority'],
    summary: 'Get all name authorities',
    description:
      'Gets a list of all name authorities responsible for naming decisions of the geographical names in the BC Geographical Names Information System (BCGNIS)',
    operationId: 'getNameAuthorities',
  },
})
