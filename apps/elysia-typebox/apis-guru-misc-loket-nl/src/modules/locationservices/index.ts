import { Elysia, t } from 'elysia'
import { LocationservicesModel } from './model'

export const locationservices = new Elysia().get(
  '/locationservices/address',
  ({ query, headers }) => { throw new Error('Not implemented') },
  {
    query: LocationservicesModel.GetAddressByPostalCodeAndHouseNumberQuery,
    headers: LocationservicesModel.GetAddressByPostalCodeAndHouseNumberHeaders,
    response: {
      200: t.Void(),
      400: LocationservicesModel.GetAddressByPostalCodeAndHouseNumberResponse400,
      401: LocationservicesModel.GetAddressByPostalCodeAndHouseNumberResponse401,
      403: LocationservicesModel.GetAddressByPostalCodeAndHouseNumberResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Address'],
      summary: 'Acquire the address for a combination of `postalCode` and `houseNumber`',
      description:
        '__Activity name :__  GetAddressyByPostalCodeAndHouseNumber <br/> Acquire the address for a combination of `postalCode` and `houseNumber`.  Only Dutch addresses are supported. Both the postalCode and houseNumber have to be specified as query parameters to perform a succesful call to this endpoint. The city and street name returned by this endpoint are according to the nen standard     <br/>\n',
      operationId: 'GetAddressByPostalCodeAndHouseNumber',
    },
  },
)
