import { Elysia, t } from 'elysia'
import { TimezoneTxtModel } from './model'

export const timezoneTxt = new Elysia().get('/timezone.txt', () => { throw new Error('Not implemented') }, {
  response: { default: t.Void() },
  detail: { tags: [], summary: 'a listing of all timezones.', operationId: 'getTimezone.txt' },
})
