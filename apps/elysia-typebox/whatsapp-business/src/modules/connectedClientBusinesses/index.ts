import { Elysia } from 'elysia'
import {
  BusinessStatusSchema,
  BusinessVerificationStatusSchema,
  ConnectedClientBusinessSchema,
  ConnectedClientBusinessesResponseSchema,
  CursorPagingSchema,
  GraphAPIErrorSchema,
} from '../../components/schemas'
import { ConnectedClientBusinessesModel } from './model'

export const connectedClientBusinesses = new Elysia()
  .model({
    BusinessStatus: BusinessStatusSchema,
    BusinessVerificationStatus: BusinessVerificationStatusSchema,
    ConnectedClientBusiness: ConnectedClientBusinessSchema,
    ConnectedClientBusinessesResponse: ConnectedClientBusinessesResponseSchema,
    CursorPaging: CursorPagingSchema,
    GraphAPIError: GraphAPIErrorSchema,
  })
  .get(
    '/:Version/:Application-ID/connected_client_businesses',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ConnectedClientBusinessesModel.getConnectedClientBusinessesParams,
      query: ConnectedClientBusinessesModel.getConnectedClientBusinessesQuery,
      headers: ConnectedClientBusinessesModel.getConnectedClientBusinessesHeaders,
      response: {
        200: 'ConnectedClientBusinessesResponse',
        400: 'GraphAPIError',
        401: 'GraphAPIError',
        403: 'GraphAPIError',
        404: 'GraphAPIError',
        422: 'GraphAPIError',
        429: 'GraphAPIError',
        500: 'GraphAPIError',
      },
      detail: {
        tags: ['Application Business Connections'],
        summary: 'Get Connected Client Businesses',
        description:
          'Retrieve a list of client businesses connected to the specified application.\n\n\n**Use Cases:**\n- Monitor application-business client relationships\n- Verify connected business configurations\n- Retrieve business connection status and details\n- Manage client business access and permissions\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nBusiness connection data can be cached for moderate periods, but status information may change.\nImplement appropriate cache invalidation strategies.\n',
        operationId: 'getConnectedClientBusinesses',
        security: [{ bearerAuth: [] }],
      },
    },
  )
