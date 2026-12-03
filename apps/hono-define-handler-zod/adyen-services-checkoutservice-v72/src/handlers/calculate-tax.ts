import { Hono } from 'hono'
import { postCalculateTaxHandler } from '../routes'

export const calculateTaxHandler = new Hono().post(
  '/calculateTax',
  postCalculateTaxHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
