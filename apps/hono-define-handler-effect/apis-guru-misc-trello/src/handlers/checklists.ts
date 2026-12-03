import { Hono } from 'hono'
import {
  postChecklistsHandler,
  getChecklistsIdChecklistHandler,
  putChecklistsIdChecklistHandler,
  deleteChecklistsIdChecklistHandler,
  getChecklistsIdChecklistBoardHandler,
  getChecklistsIdChecklistBoardFieldHandler,
  getChecklistsIdChecklistCardsHandler,
  getChecklistsIdChecklistCardsFilterHandler,
  getChecklistsIdChecklistCheckItemsHandler,
  postChecklistsIdChecklistCheckItemsHandler,
  getChecklistsIdChecklistCheckItemsIdCheckItemHandler,
  deleteChecklistsIdChecklistCheckItemsIdCheckItemHandler,
  putChecklistsIdChecklistIdCardHandler,
  putChecklistsIdChecklistNameHandler,
  putChecklistsIdChecklistPosHandler,
  getChecklistsIdChecklistFieldHandler,
} from '../routes'

export const checklistsHandler = new Hono()
  .post(
    '/checklists',
    postChecklistsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/checklists/:idChecklist',
    getChecklistsIdChecklistHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/checklists/:idChecklist',
    putChecklistsIdChecklistHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/checklists/:idChecklist',
    deleteChecklistsIdChecklistHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/checklists/:idChecklist/board',
    getChecklistsIdChecklistBoardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/checklists/:idChecklist/board/:field',
    getChecklistsIdChecklistBoardFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/checklists/:idChecklist/cards',
    getChecklistsIdChecklistCardsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/checklists/:idChecklist/cards/:filter',
    getChecklistsIdChecklistCardsFilterHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/checklists/:idChecklist/checkItems',
    getChecklistsIdChecklistCheckItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/checklists/:idChecklist/checkItems',
    postChecklistsIdChecklistCheckItemsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/checklists/:idChecklist/checkItems/:idCheckItem',
    getChecklistsIdChecklistCheckItemsIdCheckItemHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/checklists/:idChecklist/checkItems/:idCheckItem',
    deleteChecklistsIdChecklistCheckItemsIdCheckItemHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/checklists/:idChecklist/idCard',
    putChecklistsIdChecklistIdCardHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/checklists/:idChecklist/name',
    putChecklistsIdChecklistNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/checklists/:idChecklist/pos',
    putChecklistsIdChecklistPosHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/checklists/:idChecklist/:field',
    getChecklistsIdChecklistFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
