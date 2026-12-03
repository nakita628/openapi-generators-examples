import { Elysia } from 'elysia'
import { Example14Schema } from '../../components/schemas'
import { SupportedTimezonesModel } from './model'

export const supportedTimezones = new Elysia()
  .model({ Example14: Example14Schema })
  .get('/supported_timezones', () => { throw new Error('Not implemented') }, {
    response: { 200: SupportedTimezonesModel.TimezonesResponse200 },
    detail: {
      tags: ['Device Info'],
      summary: 'Timezones',
      description: 'Simply returns a list of all supported timezones.',
      operationId: 'Timezones',
    },
  })
