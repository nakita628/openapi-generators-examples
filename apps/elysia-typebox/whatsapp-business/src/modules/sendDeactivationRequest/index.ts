import { Elysia } from 'elysia'
import {
  GraphAPIErrorSchema,
  WhatsAppBusinessSolutionDeactivationRequestSchema,
  WhatsAppBusinessSolutionDeactivationResponseSchema,
} from '../../components/schemas'
import { SendDeactivationRequestModel } from './model'

export const sendDeactivationRequest = new Elysia()
  .model({
    GraphAPIError: GraphAPIErrorSchema,
    WhatsAppBusinessSolutionDeactivationRequest: WhatsAppBusinessSolutionDeactivationRequestSchema,
    WhatsAppBusinessSolutionDeactivationResponse:
      WhatsAppBusinessSolutionDeactivationResponseSchema,
  })
  .post('/:Version/:Solution-ID/send_deactivation_request', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SendDeactivationRequestModel.sendSolutionDeactivationRequestParams,
    headers: SendDeactivationRequestModel.sendSolutionDeactivationRequestHeaders,
    body: 'WhatsAppBusinessSolutionDeactivationRequest',
    response: {
      200: 'WhatsAppBusinessSolutionDeactivationResponse',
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
      summary: 'Send Multi-Partner Solution Deactivation Request',
      description:
        'Submit a deactivation request for a Multi-Partner Solution. This initiates\na workflow to transition the solution from its current state to deactivated,\nfollowing proper business validation and approval processes.\n\n\n**Use Cases:**\n- Request deactivation of an active Multi-Partner Solution\n- Initiate solution lifecycle transition management\n- Trigger business workflow for solution deactivation approval\n- Programmatically manage solution lifecycle states\n\n\n**Business Logic:**\n- Solution must be in ACTIVE or INITIATED state to be eligible for deactivation\n- Deactivation requests are processed asynchronously\n- Solution status will transition to PENDING_DEACTIVATION during processing\n- Final deactivation requires business approval workflow completion\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Workflow:**\n1. Validate solution ownership and permissions\n2. Check solution eligibility for deactivation\n3. Submit deactivation request to business workflow\n4. Return confirmation with tracking identifier\n',
      operationId: 'sendSolutionDeactivationRequest',
      security: [{ bearerAuth: [] }],
    },
  })
