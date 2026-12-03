import { Elysia } from 'elysia'
import {
  BusinessNodeSchema,
  BusinessOwnedObjectOnBehalfOfRequestSchema,
  BusinessRequestStatusSchema,
  GraphAPIErrorSchema,
  InProgressOnBehalfRequestResponseSchema,
  PaginationInfoSchema,
} from '../../components/schemas'
import { InProgressOnbehalfRequestModel } from './model'

export const inProgressOnbehalfRequest = new Elysia()
  .model({
    BusinessNode: BusinessNodeSchema,
    BusinessOwnedObjectOnBehalfOfRequest: BusinessOwnedObjectOnBehalfOfRequestSchema,
    BusinessRequestStatus: BusinessRequestStatusSchema,
    GraphAPIError: GraphAPIErrorSchema,
    InProgressOnBehalfRequestResponse: InProgressOnBehalfRequestResponseSchema,
    PaginationInfo: PaginationInfoSchema,
  })
  .get('/:Version/:WABA-ID/in_progress_onbehalf_request', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: InProgressOnbehalfRequestModel.getInProgressOnBehalfRequestsParams,
    query: InProgressOnbehalfRequestModel.getInProgressOnBehalfRequestsQuery,
    headers: InProgressOnbehalfRequestModel.getInProgressOnBehalfRequestsHeaders,
    response: {
      200: 'InProgressOnBehalfRequestResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['WhatsApp Business Account On-Behalf Requests'],
      summary: 'Get In-Progress On-Behalf Requests',
      description:
        "Retrieve a list of in-progress on-behalf requests for the specified WhatsApp Business Account.\nThese requests represent pending business relationship requests that have been sent from\nthis WhatsApp Business Account to other businesses and are awaiting approval.\n\n\n**Use Cases:**\n- Monitor pending on-behalf requests sent from your WhatsApp Business Account\n- Track business partnership request status and workflow\n- Retrieve details about requesting and receiving businesses for pending requests\n- Manage business relationship approval processes\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Pagination:**\nThis endpoint supports cursor-based pagination. Use the 'after' and 'before' parameters\nto navigate through large result sets. The response includes pagination URLs for convenience.\n",
      operationId: 'getInProgressOnBehalfRequests',
      security: [{ bearerAuth: [] }],
    },
  })
