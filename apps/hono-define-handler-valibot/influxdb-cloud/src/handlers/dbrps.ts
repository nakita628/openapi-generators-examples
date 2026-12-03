import { Hono } from 'hono'
import {
  getDbrpsHandler,
  postDbrpsHandler,
  getDbrpsDbrpIDHandler,
  deleteDbrpsDbrpIDHandler,
  patchDbrpsDbrpIDHandler,
} from '../routes'

export const dbrpsHandler = new Hono()
  .get(
    '/dbrps',
    getDbrpsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbrps',
    postDbrpsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbrps/:dbrpID',
    getDbrpsDbrpIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbrps/:dbrpID',
    deleteDbrpsDbrpIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dbrps/:dbrpID',
    patchDbrpsDbrpIDHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
