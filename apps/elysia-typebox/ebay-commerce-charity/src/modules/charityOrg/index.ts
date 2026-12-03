import { Elysia, t } from 'elysia'
import {
  AddressSchema,
  CharityOrgSchema,
  CharitySearchResponseSchema,
  GeoCoordinatesSchema,
  ImageSchema,
  LocationSchema,
} from '../../components/schemas'
import { CharityOrgModel } from './model'

export const charityOrg = new Elysia()
  .model({
    Address: AddressSchema,
    CharityOrg: CharityOrgSchema,
    CharitySearchResponse: CharitySearchResponseSchema,
    GeoCoordinates: GeoCoordinatesSchema,
    Image: ImageSchema,
    Location: LocationSchema,
  })
  .get('/charity_org', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CharityOrgModel.getCharityOrgsQuery,
    headers: CharityOrgModel.getCharityOrgsHeaders,
    response: { 200: 'CharitySearchResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['charity_org'],
      description:
        'This call is used to search for supported charitable organizations. It allows users to search for a specific charitable organization, or for multiple charitable organizations, from a particular charitable domain and/or geographical region, or by using search criteria.<br /><br />The call returns paginated search results containing the charitable organizations that match the specified criteria.',
      operationId: 'getCharityOrgs',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
    },
  })
  .get('/charity_org/:charity_org_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CharityOrgModel.getCharityOrgParams,
    headers: CharityOrgModel.getCharityOrgHeaders,
    response: { 200: 'CharityOrg', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['charity_org'],
      description:
        'This call is used to retrieve detailed information about supported charitable organizations. It allows users to retrieve the details for a specific charitable organization using its charity organization ID.',
      operationId: 'getCharityOrg',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
    },
  })
