import { Elysia } from 'elysia'
import {
  ApplicationNodeSchema,
  GraphAPIErrorSchema,
  WhatsAppBusinessAccountPermissionTaskSchema,
  WhatsAppBusinessSolutionSchema,
  WhatsAppBusinessSolutionPendingStatusSchema,
  WhatsAppBusinessSolutionStatusSchema,
} from '../../components/schemas'
import { RejectDeactivationRequestModel } from './model'

export const rejectDeactivationRequest = new Elysia()
  .model({
    ApplicationNode: ApplicationNodeSchema,
    GraphAPIError: GraphAPIErrorSchema,
    WhatsAppBusinessAccountPermissionTask: WhatsAppBusinessAccountPermissionTaskSchema,
    WhatsAppBusinessSolution: WhatsAppBusinessSolutionSchema,
    WhatsAppBusinessSolutionPendingStatus: WhatsAppBusinessSolutionPendingStatusSchema,
    WhatsAppBusinessSolutionStatus: WhatsAppBusinessSolutionStatusSchema,
  })
  .post(
    '/:Version/:Solution-ID/reject_deactivation_request',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RejectDeactivationRequestModel.rejectSolutionDeactivationRequestParams,
      query: RejectDeactivationRequestModel.rejectSolutionDeactivationRequestQuery,
      headers: RejectDeactivationRequestModel.rejectSolutionDeactivationRequestHeaders,
      body: RejectDeactivationRequestModel.rejectSolutionDeactivationRequestBody,
      response: {
        200: 'WhatsAppBusinessSolution',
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
        summary: 'Reject Multi-Partner Solution Deactivation Request',
        description:
          'Reject a pending deactivation request for a Multi-Partner Solution. This endpoint allows\nsolution partners to decline deactivation requests from solution owners, maintaining the\nsolution in its current active operational state.\n\n\n**Use Cases:**\n- Reject deactivation requests from solution owners\n- Maintain active solution partnerships when deactivation is not appropriate\n- Respond programmatically to deactivation requests through API integration\n- Keep solutions operational when business requirements or partnerships change\n\n\n**Business Logic:**\n- Solution status remains ACTIVE after successful rejection\n- StatusForPendingRequest transitions from PENDING_DEACTIVATION to NONE\n- All existing solution configurations and permissions are preserved\n- Solution partners receive notifications about the rejection decision\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Permissions:**\nRequires whatsapp_business_management permission and valid solution partnership relationship.\n',
        operationId: 'rejectSolutionDeactivationRequest',
        security: [{ bearerAuth: [] }],
      },
    },
  )
