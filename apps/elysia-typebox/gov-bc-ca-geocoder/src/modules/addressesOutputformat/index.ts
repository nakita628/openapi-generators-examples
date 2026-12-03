import { Elysia, t } from 'elysia'
import { AddressesOutputformatModel } from './model'

export const addressesOutputformat = new Elysia().get(
  '/addresses.:outputFormat',
  ({ params, query }) => { throw new Error('Not implemented') },
  {
    params: AddressesOutputformatModel.getAddressesByOutputFormatParams,
    query: AddressesOutputformatModel.getAddressesByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['sites', 'intersections'],
      summary: 'Geocode an address',
      description:
        'Represents the set of geocoded and standardized sites and intersections whose address best matches a given query address.',
      operationId: 'getAddresses.ByOutputFormat',
    },
  },
)
