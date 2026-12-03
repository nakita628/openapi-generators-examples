import { Hono } from 'hono'
import { getChamberofcommerceChamberOfCommerceNumberCompanyinformationHandler } from '../routes'

export const chamberofcommerceHandler = new Hono().get(
  '/chamberofcommerce/:chamberOfCommerceNumber/companyinformation',
  getChamberofcommerceChamberOfCommerceNumberCompanyinformationHandler(
    async (c, { param, header }) => { throw new Error('Not implemented') },
  ),
)
