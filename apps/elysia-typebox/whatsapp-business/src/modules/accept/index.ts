import { Elysia } from 'elysia'
import {
  GraphAPIErrorSchema,
  WhatsAppBusinessSolutionAcceptRequestSchema,
  WhatsAppBusinessSolutionAcceptResponseSchema,
  WhatsAppBusinessSolutionPartnerStatusSchema,
} from '../../components/schemas'
import { AcceptModel } from './model'

export const accept = new Elysia()
  .model({
    GraphAPIError: GraphAPIErrorSchema,
    WhatsAppBusinessSolutionAcceptRequest: WhatsAppBusinessSolutionAcceptRequestSchema,
    WhatsAppBusinessSolutionAcceptResponse: WhatsAppBusinessSolutionAcceptResponseSchema,
    WhatsAppBusinessSolutionPartnerStatus: WhatsAppBusinessSolutionPartnerStatusSchema,
  })
  .post('/:Version/:Solution-ID/accept', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AcceptModel.acceptWhatsAppBusinessSolutionParams,
    headers: AcceptModel.acceptWhatsAppBusinessSolutionHeaders,
    body: 'WhatsAppBusinessSolutionAcceptRequest',
    response: {
      200: 'WhatsAppBusinessSolutionAcceptResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Multi-Partner Solutions', 'WhatsApp Business API'],
      summary: 'Accept Multi-Partner Solution Invitation',
      description:
        "Accept an invitation to participate in a Multi-Partner Solution as a partner application.\nThis endpoint transitions the partner's status from NOTIFICATION_SENT to ACCEPTED,\nenabling the solution to progress toward ACTIVE status once all required partners accept.\n\n\n**Use Cases:**\n- Accept partnership invitations for Multi-Partner Solutions\n- Activate partner participation in existing solutions\n- Confirm partner app's commitment to solution terms and conditions\n- Enable solution workflow progression from INITIATED to ACTIVE status\n\n\n**Business Logic:**\n- Only invited partner apps can accept solution invitations\n- Solution must be in INITIATED status to accept partnerships\n- Partner status transitions from NOTIFICATION_SENT to ACCEPTED\n- Solution may become ACTIVE once all required partners accept\n- Acceptance creates formal partnership agreement between apps\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Validation:**\n- Partner app must have received a valid solution invitation\n- Solution must exist and be accessible to the partner app\n- Partner app must have proper permissions and capabilities\n- Acceptance request must include valid partner app identification\n",
      operationId: 'acceptWhatsAppBusinessSolution',
      security: [{ bearerAuth: [] }],
    },
  })
