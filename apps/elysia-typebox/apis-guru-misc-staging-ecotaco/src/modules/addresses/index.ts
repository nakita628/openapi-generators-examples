import { Elysia, t } from 'elysia'
import { AddressesModel } from './model'

export const addresses = new Elysia()
  .post('/addresses/places_autocomplete', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AddressesModel.GetAutocompletePlacesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Adresses'],
      summary: 'Get autocomplete places',
      description:
        'For searching places just send the following attributes :\n\n- **longitude** (optional, float) : The location longitude for the seach\n\n- **latitude** (optional, float) : The location latitude for the seach\n\n- **search** (required, string) : The search text (most than 3 char)',
      operationId: 'Get autocomplete places',
    },
  })
  .post('/addresses/places_details', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AddressesModel.GetAutocompletePlacesDetailsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Adresses'],
      summary: 'Get autocomplete places details',
      operationId: 'Get autocomplete places details',
    },
  })
