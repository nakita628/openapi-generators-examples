import { Elysia, t } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api/v1/donations/carbon_calculate', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1DonationsCarbon_calculateQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Calculate shipping carbon offset',
      description:
        'Calculates the donation amount (to CarbonFund 501\\(c\\)3) needed to offset a physical shipment. This calculation depends on the weight, primary transportation method, and distance of the shipment. Provide the distance of the shipment using the origin and destination address, or directly with the number of miles. For convenience, this endpoint also returns the id of the nonprofit CarbonFund, for making a subsequent donation to. See the [Carbon offsets guide](/recipes/carbon-offsets/) for more on using this endpoint.',
      operationId: 'getApiV1DonationsCarbon_calculate',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/v1/donations/carbon_stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1DonationsCarbon_statsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Retrieve carbon offset stats',
      description:
        'Measures your carbon offset impact in relatable terms. Provide the id of a donation to CarbonFund to see stats about that specific donation. If you omit the donation id, this endpoint returns aggregate stats for all of your CarbonFund donations.',
      operationId: 'getApiV1DonationsCarbon_stats',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/v1/donations/create', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1DonationsCreateQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: [],
      summary: 'Create a donation',
      description:
        'Creates a donation to any nonprofit. CHANGE keeps track of your donations, bills you at the end of the month, and handles the nonprofit payouts for you.',
      operationId: 'postApiV1DonationsCreate',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/v1/donations/crypto_calculate', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1DonationsCrypto_calculateQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Calculate crypto carbon offset',
      description:
        'Calculates the donation amount (to CarbonFund 501\\(c\\)3) needed to offset a cryptocurrency transaction. For convenience, this endpoint also returns the id of the nonprofit CarbonFund, for making a subsequent donation to. See the [Carbon offsets guide](/recipes/carbon-offsets/) for more on using this endpoint.',
      operationId: 'getApiV1DonationsCrypto_calculate',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/v1/donations/index', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1DonationsIndexQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'List your donations',
      description:
        "Retrieves a list of donations you've previously made. The donations are returned in order of creation, with the most recent donations appearing first. This endpoint is paginated.",
      operationId: 'getApiV1DonationsIndex',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/v1/donations/show', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1DonationsShowQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Retrieve a donation',
      description: "Retrieves the details of a donation you've previously made.",
      operationId: 'getApiV1DonationsShow',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/v1/nonprofits/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1NonprofitsListQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Search a nonprofit',
      description:
        'Retrieves a list of nonprofits whose names match the provided name. This endpoint is paginated.',
      operationId: 'getApiV1NonprofitsList',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/v1/nonprofits/show', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1NonprofitsShowQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Show a nonprofit',
      description: 'Retrieves information for a nonprofit.',
      operationId: 'getApiV1NonprofitsShow',
      security: [{ basic_auth: [] }],
    },
  })
