import { Elysia, t } from 'elysia'
import {
  ApiErrorSchema,
  OrganizationSchema,
  OrganizationAddressSchema,
  WhoIsResponseSchema,
} from '../../components/schemas'
import { WhoisModel } from './model'

export const whois = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    Organization: OrganizationSchema,
    OrganizationAddress: OrganizationAddressSchema,
    WhoIsResponse: WhoIsResponseSchema,
  })
  .get('/whois/:id4n', ({ params }) => { throw new Error('Not implemented') }, {
    params: WhoisModel.resolveWhoIsEntryParams,
    response: {
      200: 'WhoIsResponse',
      202: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      405: 'ApiError',
      406: 'ApiError',
      415: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Public Services', 'WhoIs'],
      summary: 'Resolve owner of id4n',
      operationId: 'resolveWhoIsEntry',
    },
  })
