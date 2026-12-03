import { Elysia, t } from 'elysia'
import { HostedModel } from './model'

export const hosted = new Elysia().get('/hosted', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['hosted'], summary: 'List Hosted VoIP domains', operationId: 'getHosted' },
})
