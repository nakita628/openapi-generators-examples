import { Elysia, t } from 'elysia'
import { VxModel } from './model'

export const vx = new Elysia()
  .get('/vX/reference/ipos', ({ query }) => { throw new Error('Not implemented') }, {
    query: VxModel.ListIPOsQuery,
    response: { 200: VxModel.ListIPOsResponse200 },
    detail: {
      tags: ['reference:stocks:ipos'],
      summary: 'IPOs',
      description:
        'The IPOs API provides access to detailed information about Initial Public Offerings (IPOs), including both upcoming and historical events. With this API, you can query for a comprehensive list of IPOs, along with key details such as the issuer name, ticker symbol, ISIN, IPO date, number of shares offered, expected price range, and final offering price. You can filter the results by status to focus on new, rumors, pending, historical, and more.',
      operationId: 'ListIPOs',
    },
  })
  .get('/vX/reference/tickers/:id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VxModel.GetEventsParams,
    query: VxModel.GetEventsQuery,
    response: { 200: VxModel.GetEventsResponse200, 401: t.Void() },
    detail: {
      tags: ['reference:tickers:get'],
      summary: 'Ticker Events',
      description:
        'Get a timeline of events for the entity associated with the given ticker, CUSIP, or Composite FIGI.',
      operationId: 'GetEvents',
    },
  })
