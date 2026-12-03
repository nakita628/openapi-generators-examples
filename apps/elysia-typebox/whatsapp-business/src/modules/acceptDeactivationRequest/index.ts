import { Elysia } from 'elysia'
import {
  ApplicationNodeSchema,
  GraphAPIErrorSchema,
  WhatsAppBusinessAccountPermissionTaskSchema,
  WhatsAppBusinessSolutionSchema,
  WhatsAppBusinessSolutionPendingStatusSchema,
  WhatsAppBusinessSolutionStatusSchema,
} from '../../components/schemas'
import { AcceptDeactivationRequestModel } from './model'

export const acceptDeactivationRequest = new Elysia()
  .model({
    ApplicationNode: ApplicationNodeSchema,
    GraphAPIError: GraphAPIErrorSchema,
    WhatsAppBusinessAccountPermissionTask: WhatsAppBusinessAccountPermissionTaskSchema,
    WhatsAppBusinessSolution: WhatsAppBusinessSolutionSchema,
    WhatsAppBusinessSolutionPendingStatus: WhatsAppBusinessSolutionPendingStatusSchema,
    WhatsAppBusinessSolutionStatus: WhatsAppBusinessSolutionStatusSchema,
  })
  .post(
    '/:Version/:Solution-ID/accept_deactivation_request',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        AcceptDeactivationRequestModel.acceptWhatsAppBusinessSolutionDeactivationRequestParams,
      query: AcceptDeactivationRequestModel.acceptWhatsAppBusinessSolutionDeactivationRequestQuery,
      headers:
        AcceptDeactivationRequestModel.acceptWhatsAppBusinessSolutionDeactivationRequestHeaders,
      body: AcceptDeactivationRequestModel.acceptWhatsAppBusinessSolutionDeactivationRequestBody,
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
        tags: ['WhatsApp Business Solution Management'],
        summary: 'Accept WhatsApp Business Solution Deactivation Request',
        description:
          'Accepts a pending deactivation request for a WhatsApp Business Multi-Partner Solution.\n\n\nThis endpoint completes the partner approval workflow by accepting a deactivation request\nthat was previously initiated by another solution partner. Upon successful acceptance,\nthe solution status transitions from ACTIVE to DEACTIVATED, and the pending request\nstatus changes from PENDING_DEACTIVATION to NONE.\n\n\n**Important Business Logic:**\n\n- Solution must be in ACTIVE status with PENDING_DEACTIVATION pending status\n\n- All outstanding payments and invoices must be settled before acceptance\n\n- Active marketing campaigns must be concluded or transferred\n\n- Webhook notifications will be sent to all solution partners upon completion\n\n- Solution resources and permissions will be cleaned up according to policy\n',
        operationId: 'acceptWhatsAppBusinessSolutionDeactivationRequest',
        security: [{ bearerAuth: [] }],
      },
    },
  )
