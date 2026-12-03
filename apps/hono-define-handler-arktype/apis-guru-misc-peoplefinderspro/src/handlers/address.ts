import { Hono } from 'hono'
import { postAddressAutocompleteHandler } from '../routes'

export const addressHandler = new Hono().post(
  '/address/autocomplete',
  postAddressAutocompleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
