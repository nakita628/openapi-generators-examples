import { Hono } from 'hono'
import {
  postAddressesPlacesAutocompleteHandler,
  postAddressesPlacesDetailsHandler,
} from '../routes'

export const addressesHandler = new Hono()
  .post(
    '/addresses/places_autocomplete',
    postAddressesPlacesAutocompleteHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/addresses/places_details',
    postAddressesPlacesDetailsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
