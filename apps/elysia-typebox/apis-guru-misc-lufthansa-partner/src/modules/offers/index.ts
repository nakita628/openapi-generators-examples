import { Elysia } from 'elysia'
import { OffersModel } from './model'

export const offers = new Elysia()
  .get('/offers/fares/allfares', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OffersModel.AllFaresQuery,
    headers: OffersModel.AllFaresHeaders,
    response: { 200: OffersModel.AllFaresResponse200 },
    detail: {
      tags: ['Offers'],
      summary: 'All Fares',
      description:
        'Retrieves all available fares for a specific Origin & Destination pair on a given date. Available fares are: One-way and Return for 4U. Return only for OS',
      operationId: 'All Fares',
      security: [{ auth: [] }],
    },
  })
  .get('/offers/fares/bestfares', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OffersModel.BestFaresQuery,
    headers: OffersModel.BestFaresHeaders,
    response: { 200: OffersModel.BestFaresResponse200 },
    detail: {
      tags: ['Offers'],
      summary: 'Best Fares',
      description:
        'Retrieve best fares for the requested journey across multiple days or multiple months.',
      operationId: 'Best Fares',
      security: [{ auth: [] }],
    },
  })
  .get('/offers/fares/deeplink', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OffersModel.DeepLinksQuery,
    headers: OffersModel.DeepLinksHeaders,
    response: { 200: OffersModel.DeepLinksResponse200 },
    detail: {
      tags: ['Offers'],
      summary: 'Deep Links',
      description: 'Returns valid deep links for the provided input parameters',
      operationId: 'Deep Links',
      security: [{ auth: [] }],
    },
  })
  .get('/offers/fares/deeplink/ffp', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OffersModel.LHDeepLinksFFPQuery,
    headers: OffersModel.LHDeepLinksFFPHeaders,
    response: { 200: OffersModel.LHDeepLinksFFPResponse200 },
    detail: {
      tags: ['Offers'],
      summary: 'LH Deep Links - FFP',
      description: 'Returns valid LH deep links (FFP - links to flight selection screen on LH.COM)',
      operationId: 'LH Deep Links - FFP',
      security: [{ auth: [] }],
    },
  })
  .get('/offers/fares/deeplink/itco', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OffersModel.LHDeepLinksITCOQuery,
    headers: OffersModel.LHDeepLinksITCOHeaders,
    response: { 200: OffersModel.LHDeepLinksITCOResponse200 },
    detail: {
      tags: ['Offers'],
      summary: 'LH Deep Links - ITCO',
      description: 'Returns valid LH deep links (ITCO - links to shopping cart on LH.COM)',
      operationId: 'LH Deep Links - ITCO',
      security: [{ auth: [] }],
    },
  })
  .get('/offers/fares/fares', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OffersModel.FaresQuery,
    headers: OffersModel.FaresHeaders,
    response: { 200: OffersModel.FaresResponse200 },
    detail: {
      tags: ['Offers'],
      summary: 'Fares',
      description:
        'Retrieve all available fares per fare family for a specific Origin & Destination on a given date',
      operationId: 'Fares',
      security: [{ auth: [] }],
    },
  })
  .get('/offers/fares/lowestfares', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OffersModel.LowestFaresQuery,
    headers: OffersModel.LowestFaresHeaders,
    response: { 200: OffersModel.LowestFaresResponse200 },
    detail: {
      tags: ['Offers'],
      summary: 'Lowest Fares',
      description:
        'Retrieve lowest fare for a specific Origin & Destination pair on a given date. Available fares are: One-way and Return for 4U. Return only for OS & LH',
      operationId: 'Lowest Fares',
      security: [{ auth: [] }],
    },
  })
  .get('/offers/fares/subscriptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OffersModel.FaresSubscriptionsQuery,
    headers: OffersModel.FaresSubscriptionsHeaders,
    response: { 200: OffersModel.FaresSubscriptionsResponse200 },
    detail: {
      tags: ['Offers'],
      summary: 'Fares Subscriptions',
      description:
        'Create a subscription for best price O&D. Receive regular updates on lowest fares',
      operationId: 'Fares Subscriptions',
      security: [{ auth: [] }],
    },
  })
  .get('/offers/ond/route/:origin/:destination', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: OffersModel.ONDRouteParams,
    query: OffersModel.ONDRouteQuery,
    headers: OffersModel.ONDRouteHeaders,
    response: { 200: OffersModel.ONDRouteResponse200 },
    detail: {
      tags: ['Offers'],
      summary: 'OND Route',
      description: 'Returns LH route origin & destination information',
      operationId: 'OND Route',
      security: [{ auth: [] }],
    },
  })
  .get('/offers/ond/status', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OffersModel.ONDStatusQuery,
    headers: OffersModel.ONDStatusHeaders,
    response: { 200: OffersModel.ONDStatusResponse200 },
    detail: {
      tags: ['Offers'],
      summary: 'OND Status',
      description:
        'Returns LH network route status information. Search for recently added or retired routes',
      operationId: 'OND Status',
      security: [{ auth: [] }],
    },
  })
  .get('/offers/ond/top', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OffersModel.TopONDQuery,
    headers: OffersModel.TopONDHeaders,
    response: { 200: OffersModel.TopONDResponse200 },
    detail: {
      tags: ['Offers'],
      summary: 'Top OND',
      description: 'Returns LH Top routes per country or across all countries',
      operationId: 'Top OND',
      security: [{ auth: [] }],
    },
  })
