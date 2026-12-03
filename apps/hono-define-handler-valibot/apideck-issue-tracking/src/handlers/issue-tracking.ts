import { Hono } from 'hono'
import {
  getIssueTrackingCollectionsHandler,
  getIssueTrackingCollectionsCollectionIdHandler,
  getIssueTrackingCollectionsCollectionIdTagsHandler,
  getIssueTrackingCollectionsCollectionIdTicketsHandler,
  postIssueTrackingCollectionsCollectionIdTicketsHandler,
  getIssueTrackingCollectionsCollectionIdTicketsTicketIdHandler,
  deleteIssueTrackingCollectionsCollectionIdTicketsTicketIdHandler,
  patchIssueTrackingCollectionsCollectionIdTicketsTicketIdHandler,
  getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsHandler,
  postIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsHandler,
  getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdHandler,
  deleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdHandler,
  patchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdHandler,
  getIssueTrackingCollectionsCollectionIdUsersHandler,
  getIssueTrackingCollectionsCollectionIdUsersIdHandler,
} from '../routes'

export const issueTrackingHandler = new Hono()
  .get(
    '/issue-tracking/collections',
    getIssueTrackingCollectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/issue-tracking/collections/:collection_id',
    getIssueTrackingCollectionsCollectionIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/issue-tracking/collections/:collection_id/tags',
    getIssueTrackingCollectionsCollectionIdTagsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/issue-tracking/collections/:collection_id/tickets',
    getIssueTrackingCollectionsCollectionIdTicketsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/issue-tracking/collections/:collection_id/tickets',
    postIssueTrackingCollectionsCollectionIdTicketsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id',
    getIssueTrackingCollectionsCollectionIdTicketsTicketIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id',
    deleteIssueTrackingCollectionsCollectionIdTicketsTicketIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id',
    patchIssueTrackingCollectionsCollectionIdTicketsTicketIdHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id/comments',
    getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id/comments',
    postIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id/comments/:id',
    getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id/comments/:id',
    deleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id/comments/:id',
    patchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/issue-tracking/collections/:collection_id/users',
    getIssueTrackingCollectionsCollectionIdUsersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/issue-tracking/collections/:collection_id/users/:id',
    getIssueTrackingCollectionsCollectionIdUsersIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
