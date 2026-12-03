import { Elysia } from 'elysia'
import {
  GraphAPIErrorSchema,
  SolutionRejectRequestSchema,
  SolutionRejectResponseSchema,
} from '../../components/schemas'
import { RejectModel } from './model'

export const reject = new Elysia()
  .model({
    GraphAPIError: GraphAPIErrorSchema,
    SolutionRejectRequest: SolutionRejectRequestSchema,
    SolutionRejectResponse: SolutionRejectResponseSchema,
  })
  .post('/:Version/:Solution-ID/reject', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RejectModel.rejectSolutionRequestParams,
    headers: RejectModel.rejectSolutionRequestHeaders,
    body: 'SolutionRejectRequest',
    response: {
      200: 'SolutionRejectResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Multi-Partner Solutions'],
      summary: 'Reject Multi-Partner Solution Request',
      description:
        'Reject a pending partnership request or deactivation request for a Multi-Partner Solution.\nThis endpoint allows solution owners to decline incoming requests and maintain control\nover their solution partnerships and lifecycle.\n\n\n**Use Cases:**\n- Reject partnership requests from unauthorized or incompatible applications\n- Decline deactivation requests to keep solutions active\n- Maintain solution security and partnership quality\n- Control solution access and collaboration boundaries\n\n\n**Request Types:**\n- `PARTNERSHIP_REQUEST`: Reject an incoming partnership request from another app\n- `DEACTIVATION_REQUEST`: Reject a request to deactivate the solution\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Business Logic:**\n- Only solution owners can reject requests for their solutions\n- Partnership rejections require the partner_app_id parameter\n- Rejection actions are permanent and cannot be undone through this API\n- Rejected requests may need to be resubmitted through proper channels\n',
      operationId: 'rejectSolutionRequest',
      security: [{ bearerAuth: [] }],
    },
  })
