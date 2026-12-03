import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { AdminModel } from './model'

export const admin = new Elysia()
  .model({ Error: ErrorSchema })
  .put('/admin/users/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminUpdateUserParams,
    body: AdminModel.adminUpdateUserBody,
    response: {
      200: AdminModel.adminUpdateUserResponse200,
      400: 'Error',
      401: t.Void(),
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Admin'],
      summary: 'Update a user (admin)',
      description:
        "Update a user's role, bookmark quota, storage quota, or browser crawling setting. Requires admin role. You cannot update your own user account via this endpoint.",
      operationId: 'adminUpdateUser',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/admin/jobs/trigger/recrawl', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.adminTriggerRecrawlBody,
    response: {
      200: AdminModel.adminTriggerRecrawlResponse200,
      400: 'Error',
      401: t.Void(),
      403: 'Error',
    },
    detail: {
      tags: ['Admin'],
      summary: 'Trigger recrawl of links (admin)',
      description:
        'Trigger a recrawl of link bookmarks. You can filter by crawl status to target specific bookmarks (e.g., only failed ones) and by how recently they were modified. Optionally run AI inference after crawling. Requires admin role.',
      operationId: 'adminTriggerRecrawl',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/admin/jobs/trigger/reindex', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.adminTriggerReindexBody,
    response: { 200: AdminModel.adminTriggerReindexResponse200, 401: t.Void(), 403: 'Error' },
    detail: {
      tags: ['Admin'],
      summary: 'Trigger reindex of all bookmarks (admin)',
      description:
        'Trigger a reindex of bookmarks in the search engine. Without modifiedWithinSeconds, this clears the existing index and re-queues all bookmarks. When set, only bookmarks modified within that many seconds are re-queued and the existing index is preserved. Requires admin role.',
      operationId: 'adminTriggerReindex',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/admin/jobs/trigger/inference', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.adminTriggerInferenceBody,
    response: {
      200: AdminModel.adminTriggerInferenceResponse200,
      400: 'Error',
      401: t.Void(),
      403: 'Error',
    },
    detail: {
      tags: ['Admin'],
      summary: 'Trigger AI inference on bookmarks (admin)',
      description:
        'Trigger AI inference (tagging or summarization) on bookmarks. You can filter by status and by how recently bookmarks were modified. Requires admin role.',
      operationId: 'adminTriggerInference',
      security: [{ bearerAuth: [] }],
    },
  })
