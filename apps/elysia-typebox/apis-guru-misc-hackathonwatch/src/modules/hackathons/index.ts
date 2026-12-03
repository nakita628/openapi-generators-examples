import { Elysia, t } from 'elysia'
import { HackathonsModel } from './model'

export const hackathons = new Elysia().get('/hackathons/coming.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: HackathonsModel.GETHackathonsComingFormatQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['hackathons'],
    summary: 'Return a list of coming hackathons',
    operationId: 'GET-hackathons-coming---format-',
  },
})
