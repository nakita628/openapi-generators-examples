import { Hono } from 'hono'
import {
  getBoardsHandler,
  postBoardsHandler,
  getBoardsBoardIdHandler,
  deleteBoardsBoardIdHandler,
  patchBoardsBoardIdHandler,
  getBoardsBoardIdPinsHandler,
  getBoardsBoardIdSectionsHandler,
  postBoardsBoardIdSectionsHandler,
  deleteBoardsBoardIdSectionsSectionIdHandler,
  patchBoardsBoardIdSectionsSectionIdHandler,
  getBoardsBoardIdSectionsSectionIdPinsHandler,
} from '../routes'

export const boardsHandler = new Hono()
  .get(
    '/boards',
    getBoardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/boards',
    postBoardsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:board_id',
    getBoardsBoardIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/boards/:board_id',
    deleteBoardsBoardIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/boards/:board_id',
    patchBoardsBoardIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:board_id/pins',
    getBoardsBoardIdPinsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:board_id/sections',
    getBoardsBoardIdSectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/boards/:board_id/sections',
    postBoardsBoardIdSectionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/boards/:board_id/sections/:section_id',
    deleteBoardsBoardIdSectionsSectionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/boards/:board_id/sections/:section_id',
    patchBoardsBoardIdSectionsSectionIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:board_id/sections/:section_id/pins',
    getBoardsBoardIdSectionsSectionIdPinsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
