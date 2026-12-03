import { Hono } from 'hono'
import {
  getPromotionalCreditsAccountCreditIdHandler,
  getPromotionalCreditsHandler,
  postPromotionalCreditsDeductHandler,
  postPromotionalCreditsSetHandler,
  postPromotionalCreditsAddHandler,
} from '../routes'

export const promotionalCreditsHandler = new Hono()
  .get(
    '/promotional_credits/:account-credit-id',
    getPromotionalCreditsAccountCreditIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/promotional_credits',
    getPromotionalCreditsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/promotional_credits/deduct',
    postPromotionalCreditsDeductHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/promotional_credits/set',
    postPromotionalCreditsSetHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/promotional_credits/add',
    postPromotionalCreditsAddHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
