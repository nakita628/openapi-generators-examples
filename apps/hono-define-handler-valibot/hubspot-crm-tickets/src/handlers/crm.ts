import { Hono } from 'hono'
import {
  getCrmObjects202609TicketsHandler,
  postCrmObjects202609TicketsHandler,
  postCrmObjects202609TicketsBatchArchiveHandler,
  postCrmObjects202609TicketsBatchCreateHandler,
  postCrmObjects202609TicketsBatchReadHandler,
  postCrmObjects202609TicketsBatchUpdateHandler,
  postCrmObjects202609TicketsBatchUpsertHandler,
  postCrmObjects202609TicketsGdprDeleteHandler,
  postCrmObjects202609TicketsMergeHandler,
  postCrmObjects202609TicketsSearchHandler,
  getCrmObjects202609TicketsTicketIdHandler,
  deleteCrmObjects202609TicketsTicketIdHandler,
  patchCrmObjects202609TicketsTicketIdHandler,
  getCrmObjects202609TicketsTicketIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/tickets',
    getCrmObjects202609TicketsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/tickets',
    postCrmObjects202609TicketsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/tickets/batch/archive',
    postCrmObjects202609TicketsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/tickets/batch/create',
    postCrmObjects202609TicketsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/tickets/batch/read',
    postCrmObjects202609TicketsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/tickets/batch/update',
    postCrmObjects202609TicketsBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/tickets/batch/upsert',
    postCrmObjects202609TicketsBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/tickets/gdpr-delete',
    postCrmObjects202609TicketsGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/tickets/merge',
    postCrmObjects202609TicketsMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/tickets/search',
    postCrmObjects202609TicketsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/tickets/:ticketId',
    getCrmObjects202609TicketsTicketIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/tickets/:ticketId',
    deleteCrmObjects202609TicketsTicketIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/tickets/:ticketId',
    patchCrmObjects202609TicketsTicketIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/tickets/:ticketId/associations/:toObjectType',
    getCrmObjects202609TicketsTicketIdAssociationsToObjectTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/crm/objects/2026-09/:fromObjectType/:fromObjectId/associations/default/:toObjectType/:toObjectId',
    putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId',
    putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId',
    deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
