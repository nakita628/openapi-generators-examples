import { Hono } from 'hono'
import { putBetIdCashinHandler } from '../routes'

export const betIdHandler = new Hono().put(
  '/:betId/cashin',
  putBetIdCashinHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
