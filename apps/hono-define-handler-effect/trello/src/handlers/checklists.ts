import { Hono } from 'hono'
import {
  postChecklistsHandler,
  getChecklistsIdHandler,
  putChecklistsIdHandler,
  deleteChecklistsIdHandler,
  getChecklistsIdFieldHandler,
  putChecklistsIdFieldHandler,
  getChecklistsIdBoardHandler,
  getChecklistsIdCardsHandler,
  getChecklistsIdCheckItemsHandler,
  postChecklistsIdCheckItemsHandler,
  getChecklistsIdCheckItemsIdCheckItemHandler,
  deleteChecklistsIdCheckItemsIdCheckItemHandler,
} from '../routes'

export const checklistsHandler = new Hono()
  .post(
    '/checklists',
    postChecklistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/checklists/:id',
    getChecklistsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/checklists/:id',
    putChecklistsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/checklists/:id',
    deleteChecklistsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/checklists/:id/:field',
    getChecklistsIdFieldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/checklists/:id/:field',
    putChecklistsIdFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/checklists/:id/board',
    getChecklistsIdBoardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/checklists/:id/cards',
    getChecklistsIdCardsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/checklists/:id/checkItems',
    getChecklistsIdCheckItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/checklists/:id/checkItems',
    postChecklistsIdCheckItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/checklists/:id/checkItems/:idCheckItem',
    getChecklistsIdCheckItemsIdCheckItemHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/checklists/:id/checkItems/:idCheckItem',
    deleteChecklistsIdCheckItemsIdCheckItemHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
