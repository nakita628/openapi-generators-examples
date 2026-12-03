import { Elysia } from 'elysia'
import { TmxModel } from './model'

export const tmx = new Elysia().get('/tmx/v1/corporate-events', ({ query }) => { throw new Error('Not implemented') }, {
  query: TmxModel.getTmxV1CorporateEventsQuery,
  response: {
    200: TmxModel.getTmxV1CorporateEventsResponse200,
    400: TmxModel.getTmxV1CorporateEventsResponse400,
  },
  detail: {
    tags: ['tmx'],
    description:
      'Contains corporate events and announcements for publicly traded companies, including earnings releases, conferences, dividends, and business updates sourced from TMX.',
    operationId: 'get_tmx_v1_corporate-events',
  },
})
