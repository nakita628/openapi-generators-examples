import { Hono } from 'hono'
import {
  getAutocompleteAddressesHandler,
  getAutocompleteAddressesAddressGbrHandler,
  getAutocompleteAddressesAddressUsaHandler,
} from '../routes'

export const autocompleteHandler = new Hono()
  .get(
    '/autocomplete/addresses',
    getAutocompleteAddressesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/autocomplete/addresses/:address/gbr',
    getAutocompleteAddressesAddressGbrHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/autocomplete/addresses/:address/usa',
    getAutocompleteAddressesAddressUsaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
