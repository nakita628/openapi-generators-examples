import { Hono } from 'hono'
import {
  postListsHandler,
  getListsIdListHandler,
  putListsIdListHandler,
  getListsIdListActionsHandler,
  postListsIdListArchiveAllCardsHandler,
  getListsIdListBoardHandler,
  getListsIdListBoardFieldHandler,
  getListsIdListCardsHandler,
  postListsIdListCardsHandler,
  getListsIdListCardsFilterHandler,
  putListsIdListClosedHandler,
  putListsIdListIdBoardHandler,
  postListsIdListMoveAllCardsHandler,
  putListsIdListNameHandler,
  putListsIdListPosHandler,
  putListsIdListSubscribedHandler,
  getListsIdListFieldHandler,
} from '../routes'

export const listsHandler = new Hono()
  .post(
    '/lists',
    postListsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:idList',
    getListsIdListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lists/:idList',
    putListsIdListHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:idList/actions',
    getListsIdListActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lists/:idList/archiveAllCards',
    postListsIdListArchiveAllCardsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:idList/board',
    getListsIdListBoardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:idList/board/:field',
    getListsIdListBoardFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:idList/cards',
    getListsIdListCardsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lists/:idList/cards',
    postListsIdListCardsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:idList/cards/:filter',
    getListsIdListCardsFilterHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lists/:idList/closed',
    putListsIdListClosedHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lists/:idList/idBoard',
    putListsIdListIdBoardHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lists/:idList/moveAllCards',
    postListsIdListMoveAllCardsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lists/:idList/name',
    putListsIdListNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lists/:idList/pos',
    putListsIdListPosHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lists/:idList/subscribed',
    putListsIdListSubscribedHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:idList/:field',
    getListsIdListFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
