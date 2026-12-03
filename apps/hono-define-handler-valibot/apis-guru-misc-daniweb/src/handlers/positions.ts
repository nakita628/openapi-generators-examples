import { Hono } from 'hono'
import { postPositionsHandler, deletePositionsIDHandler, patchPositionsIDHandler } from '../routes'

export const positionsHandler = new Hono()
  .post(
    '/positions',
    postPositionsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/positions/:ID',
    deletePositionsIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/positions/:ID',
    patchPositionsIDHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
