import { Elysia, t } from 'elysia'
import { ServerSummariesModel } from './model'

export const serverSummaries = new Elysia().get('/server-summaries', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['SimpliVPNAPI'], operationId: 'GetServerSummaries' },
})
