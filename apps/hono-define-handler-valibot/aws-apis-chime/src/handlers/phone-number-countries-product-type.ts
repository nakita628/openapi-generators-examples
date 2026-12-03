import { Hono } from 'hono'
import { getPhoneNumberCountriesProductTypeHandler } from '../routes'

export const phoneNumberCountriesProductTypeHandler = new Hono().get(
  '/phone-number-countries#product-type',
  getPhoneNumberCountriesProductTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
