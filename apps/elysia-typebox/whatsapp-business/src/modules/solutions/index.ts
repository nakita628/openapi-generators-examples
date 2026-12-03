import { Elysia } from 'elysia'
import {
  ApplicationNodeSchema,
  GraphAPIErrorSchema,
  PaginationCursorsSchema,
  PagingSchema,
  SolutionsListSchema,
  WhatsAppBusinessAccountPermissionTaskSchema,
  WhatsAppBusinessSolutionSchema,
  WhatsAppBusinessSolutionPendingStatusSchema,
  WhatsAppBusinessSolutionStatusSchema,
} from '../../components/schemas'
import { SolutionsModel } from './model'

export const solutions = new Elysia()
  .model({
    ApplicationNode: ApplicationNodeSchema,
    GraphAPIError: GraphAPIErrorSchema,
    PaginationCursors: PaginationCursorsSchema,
    Paging: PagingSchema,
    SolutionsList: SolutionsListSchema,
    WhatsAppBusinessAccountPermissionTask: WhatsAppBusinessAccountPermissionTaskSchema,
    WhatsAppBusinessSolution: WhatsAppBusinessSolutionSchema,
    WhatsAppBusinessSolutionPendingStatus: WhatsAppBusinessSolutionPendingStatusSchema,
    WhatsAppBusinessSolutionStatus: WhatsAppBusinessSolutionStatusSchema,
  })
  .get('/:Version/:WABA-ID/solutions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SolutionsModel.listWabaSolutionsParams,
    query: SolutionsModel.listWabaSolutionsQuery,
    headers: SolutionsModel.listWabaSolutionsHeaders,
    response: {
      200: 'SolutionsList',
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
      summary: 'List Multi-Partner Solutions for WABA',
      description:
        'Retrieve a paginated list of Multi-Partner Solutions associated with the specified\nWhatsApp Business Account. This endpoint supports field selection and cursor-based\npagination for efficient data retrieval.\n\n\n**Use Cases:**\n- Discover available Multi-Partner Solutions for business onboarding\n- Monitor solution status and availability across your WABA\n- Retrieve solution ownership and permission details\n- Filter solutions by specific fields or status requirements\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nSolution listings can be cached for short periods, but status information may change\nfrequently during transitions. Implement appropriate cache invalidation strategies.\n\n\n**Pagination:**\nThis endpoint supports cursor-based pagination using `limit`, `after`, and `before`\nparameters. Use the `paging` object in responses to navigate through result sets.\n',
      operationId: 'listWabaSolutions',
      security: [{ bearerAuth: [] }],
    },
  })
