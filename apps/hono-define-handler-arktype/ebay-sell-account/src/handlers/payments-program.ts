import { Hono } from 'hono'
import {
  getPaymentsProgramMarketplaceIdPaymentsProgramTypeHandler,
  getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingHandler,
} from '../routes'

export const paymentsProgramHandler = new Hono()
  .get(
    '/payments_program/:marketplace_id/:payments_program_type',
    getPaymentsProgramMarketplaceIdPaymentsProgramTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payments_program/:marketplace_id/:payments_program_type/onboarding',
    getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
