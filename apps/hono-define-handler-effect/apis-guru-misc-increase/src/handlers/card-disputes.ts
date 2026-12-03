import { Hono } from 'hono'
import {
  getCardDisputesHandler,
  postCardDisputesHandler,
  getCardDisputesCardDisputeIdHandler,
} from '../routes'

export const cardDisputesHandler = new Hono()
  .get(
    '/card_disputes',
    getCardDisputesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/card_disputes',
    postCardDisputesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/card_disputes/:card_dispute_id',
    getCardDisputesCardDisputeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
