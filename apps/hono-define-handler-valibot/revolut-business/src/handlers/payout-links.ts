import { Hono } from 'hono'
import {
  getPayoutLinksHandler,
  postPayoutLinksHandler,
  getPayoutLinksPayoutLinkIdHandler,
  postPayoutLinksPayoutLinkIdCancelHandler,
} from '../routes'

export const payoutLinksHandler = new Hono()
  .get(
    '/payout-links',
    getPayoutLinksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payout-links',
    postPayoutLinksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payout-links/:payout_link_id',
    getPayoutLinksPayoutLinkIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payout-links/:payout_link_id/cancel',
    postPayoutLinksPayoutLinkIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
