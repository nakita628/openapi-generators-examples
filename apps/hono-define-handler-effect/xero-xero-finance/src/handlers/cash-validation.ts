import { Hono } from 'hono'
import { getCashValidationHandler } from '../routes'

export const cashValidationHandler = new Hono().get(
  '/CashValidation',
  getCashValidationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
