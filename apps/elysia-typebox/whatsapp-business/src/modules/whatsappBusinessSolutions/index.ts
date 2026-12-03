import { Elysia } from 'elysia'
import {
  ApplicationNodeSchema,
  CursorPagingSchema,
  GraphAPIErrorSchema,
  WhatsAppBusinessAccountPermissionTaskSchema,
  WhatsAppBusinessSolutionSchema,
  WhatsAppBusinessSolutionPendingStatusSchema,
  WhatsAppBusinessSolutionStatusSchema,
  WhatsAppBusinessSolutionsResponseSchema,
} from '../../components/schemas'
import { WhatsappBusinessSolutionsModel } from './model'

export const whatsappBusinessSolutions = new Elysia()
  .model({
    ApplicationNode: ApplicationNodeSchema,
    CursorPaging: CursorPagingSchema,
    GraphAPIError: GraphAPIErrorSchema,
    WhatsAppBusinessAccountPermissionTask: WhatsAppBusinessAccountPermissionTaskSchema,
    WhatsAppBusinessSolution: WhatsAppBusinessSolutionSchema,
    WhatsAppBusinessSolutionPendingStatus: WhatsAppBusinessSolutionPendingStatusSchema,
    WhatsAppBusinessSolutionStatus: WhatsAppBusinessSolutionStatusSchema,
    WhatsAppBusinessSolutionsResponse: WhatsAppBusinessSolutionsResponseSchema,
  })
  .get(
    '/:Version/:Application-ID/whatsapp_business_solutions',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: WhatsappBusinessSolutionsModel.getApplicationWhatsAppBusinessSolutionsParams,
      query: WhatsappBusinessSolutionsModel.getApplicationWhatsAppBusinessSolutionsQuery,
      headers: WhatsappBusinessSolutionsModel.getApplicationWhatsAppBusinessSolutionsHeaders,
      response: {
        200: 'WhatsAppBusinessSolutionsResponse',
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
        summary: 'Get Multi-Partner Solutions for Application',
        description:
          "Retrieve all WhatsApp Business Multi-Partner Solutions associated with the specified application.\nThis includes both solutions owned by the application and solutions where the application\nacts as a partner.\n\n\n**Use Cases:**\n- Retrieve all solutions for an application's portfolio management\n- Filter solutions by ownership role (owner vs partner)\n- Monitor solution lifecycle and status changes across multiple solutions\n- Verify solution configuration before business onboarding operations\n- Check pending approval requests and status transitions\n\n\n**Filtering:**\nUse the `role` parameter to filter solutions by the application's relationship:\n- `OWNER`: Only solutions owned by this application\n- `PARTNER`: Only solutions where this application is a partner\n- No role parameter: All solutions (both owned and partnered)\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nSolution details can be cached for short periods, but status information may change\nfrequently during transitions. Implement appropriate cache invalidation strategies.\n",
        operationId: 'getApplicationWhatsAppBusinessSolutions',
        security: [{ bearerAuth: [] }],
      },
    },
  )
