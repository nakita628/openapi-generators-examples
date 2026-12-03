import { Hono } from 'hono'
import {
  postTrashEmptyHandler,
  postTrashRestoreHandler,
  postTrashRestoreAssetsHandler,
} from '../routes'

export const trashHandler = new Hono()
  .post(
    '/trash/empty',
    postTrashEmptyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/trash/restore',
    postTrashRestoreHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/trash/restore/assets',
    postTrashRestoreAssetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
