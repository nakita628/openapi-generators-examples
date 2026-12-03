import { Elysia } from 'elysia'
import {
  GraphAPIErrorSchema,
  WhatsAppBusinessAccountConfigurablePermissionTaskSchema,
  WhatsAppBusinessSolutionCreateRequestSchema,
  WhatsAppBusinessSolutionCreateResponseSchema,
} from '../../components/schemas'
import { WhatsappBusinessSolutionModel } from './model'

export const whatsappBusinessSolution = new Elysia()
  .model({
    GraphAPIError: GraphAPIErrorSchema,
    WhatsAppBusinessAccountConfigurablePermissionTask:
      WhatsAppBusinessAccountConfigurablePermissionTaskSchema,
    WhatsAppBusinessSolutionCreateRequest: WhatsAppBusinessSolutionCreateRequestSchema,
    WhatsAppBusinessSolutionCreateResponse: WhatsAppBusinessSolutionCreateResponseSchema,
  })
  .post('/:Version/:Application-ID/whatsapp_business_solution', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: WhatsappBusinessSolutionModel.createWhatsAppBusinessSolutionParams,
    headers: WhatsappBusinessSolutionModel.createWhatsAppBusinessSolutionHeaders,
    body: 'WhatsAppBusinessSolutionCreateRequest',
    response: {
      200: 'WhatsAppBusinessSolutionCreateResponse',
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
      summary: 'Create Multi-Partner Solution',
      description:
        'Create a new Multi-Partner Solution that defines permission distribution between\na solution owner app and a partner app for WhatsApp Business messaging collaboration.\n\n\n**Permission Logic:**\n- Only one partner (owner or partner app) can have MESSAGING permission\n- At least one partner must have MESSAGING permission\n- Both partners automatically receive default solution partner permissions\n- Empty permission arrays indicate no configurable permissions for that partner\n\n\n**Solution Lifecycle:**\n- Solutions are created with INITIATED status\n- Require subsequent activation workflow through solution management\n- Can be managed through Partner Dashboard or solution management APIs\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply with WhatsApp Business Management throttling.\nUse appropriate retry logic with exponential backoff for rate-limited requests.\n\n\n**Validation:**\n- Partner app must be accessible and have proper capabilities\n- Permission combinations are validated against business logic rules\n- Solution names must meet length and content requirements\n',
      operationId: 'createWhatsAppBusinessSolution',
      security: [{ bearerAuth: [] }],
    },
  })
