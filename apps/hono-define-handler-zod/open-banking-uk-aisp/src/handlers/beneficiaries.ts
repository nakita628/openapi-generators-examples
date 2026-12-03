import { Hono } from 'hono'
import { getBeneficiariesHandler } from '../routes'

export const beneficiariesHandler = new Hono().get(
  '/beneficiaries',
  getBeneficiariesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
