import { Hono } from 'hono'
import {
  getApiV1DonationsCarbonCalculateHandler,
  getApiV1DonationsCarbonStatsHandler,
  postApiV1DonationsCreateHandler,
  getApiV1DonationsCryptoCalculateHandler,
  getApiV1DonationsIndexHandler,
  getApiV1DonationsShowHandler,
  getApiV1NonprofitsListHandler,
  getApiV1NonprofitsShowHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/donations/carbon_calculate',
    getApiV1DonationsCarbonCalculateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/donations/carbon_stats',
    getApiV1DonationsCarbonStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/donations/create',
    postApiV1DonationsCreateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/donations/crypto_calculate',
    getApiV1DonationsCryptoCalculateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/donations/index',
    getApiV1DonationsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/donations/show',
    getApiV1DonationsShowHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/nonprofits/list',
    getApiV1NonprofitsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/nonprofits/show',
    getApiV1NonprofitsShowHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
