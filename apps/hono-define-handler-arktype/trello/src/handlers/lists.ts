import { Hono } from 'hono'
import {
  getListsIdHandler,
  putListsIdHandler,
  postListsHandler,
  postListsIdArchiveAllCardsHandler,
  postListsIdMoveAllCardsHandler,
  putListsIdClosedHandler,
  putListsIdIdBoardHandler,
  putListsIdFieldHandler,
  getListsIdActionsHandler,
  getListsIdBoardHandler,
  getListsIdCardsHandler,
} from '../routes'

export const listsHandler = new Hono()
  .get(
    '/lists/:id',
    getListsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lists/:id',
    putListsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lists',
    postListsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lists/:id/archiveAllCards',
    postListsIdArchiveAllCardsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lists/:id/moveAllCards',
    postListsIdMoveAllCardsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lists/:id/closed',
    putListsIdClosedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lists/:id/idBoard',
    putListsIdIdBoardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lists/:id/:field',
    putListsIdFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:id/actions',
    getListsIdActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:id/board',
    getListsIdBoardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:id/cards',
    getListsIdCardsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
