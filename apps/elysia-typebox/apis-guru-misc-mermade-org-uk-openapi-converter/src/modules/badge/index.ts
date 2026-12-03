import { Elysia, t } from 'elysia'
import { BadgeModel } from './model'

export const badge = new Elysia().get('/badge', ({ query }) => { throw new Error('Not implemented') }, {
  query: BadgeModel.getBadgeQuery,
  response: { 301: t.Void() },
  detail: {
    tags: ['validation'],
    summary: "Return a redirect to a badge svg file depending on a source definition's validity",
    operationId: 'getBadge',
  },
})
