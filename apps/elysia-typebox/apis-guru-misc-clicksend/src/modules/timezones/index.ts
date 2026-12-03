import { Elysia, t } from 'elysia'
import { TimezonesModel } from './model'

export const timezones = new Elysia().get('/timezones', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Timezones'],
    summary: 'Get Timezones',
    description: 'Get supported list of timezones.',
    operationId: 'Get Timezones',
  },
})
