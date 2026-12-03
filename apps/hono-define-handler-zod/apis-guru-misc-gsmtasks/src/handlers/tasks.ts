import { Hono } from 'hono'
import {
  getTasksIndexHandler,
  postTasksIndexHandler,
  postTasksReorderIndexHandler,
  postTasksRepositionIndexHandler,
  getTasksIdIndexHandler,
  putTasksIdIndexHandler,
  patchTasksIdIndexHandler,
  postTasksIdAcceptIndexHandler,
  postTasksIdAccountChangeIndexHandler,
  postTasksIdActivateIndexHandler,
  postTasksIdAssignIndexHandler,
  postTasksIdCancelIndexHandler,
  postTasksIdCompleteIndexHandler,
  getTasksIdDocumentsIndexHandler,
  getTasksIdEventsIndexHandler,
  postTasksIdFailIndexHandler,
  postTasksIdRejectIndexHandler,
  getTasksIdSignaturesIndexHandler,
  postTasksIdTransitIndexHandler,
  postTasksIdUnacceptIndexHandler,
  postTasksIdUnassignIndexHandler,
} from '../routes'

export const tasksHandler = new Hono()
  .get(
    '/tasks/',
    getTasksIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/',
    postTasksIndexHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/reorder/',
    postTasksReorderIndexHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/reposition/',
    postTasksRepositionIndexHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:id/',
    getTasksIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tasks/:id/',
    putTasksIdIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tasks/:id/',
    patchTasksIdIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:id/accept/',
    postTasksIdAcceptIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:id/account_change/',
    postTasksIdAccountChangeIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:id/activate/',
    postTasksIdActivateIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:id/assign/',
    postTasksIdAssignIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:id/cancel/',
    postTasksIdCancelIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:id/complete/',
    postTasksIdCompleteIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:id/documents/',
    getTasksIdDocumentsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:id/events/',
    getTasksIdEventsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:id/fail/',
    postTasksIdFailIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:id/reject/',
    postTasksIdRejectIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:id/signatures/',
    getTasksIdSignaturesIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:id/transit/',
    postTasksIdTransitIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:id/unaccept/',
    postTasksIdUnacceptIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:id/unassign/',
    postTasksIdUnassignIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
