import { Hono } from 'hono'
import { getOralquestiontimesListHandler } from '../routes'

export const oralquestiontimesHandler = new Hono().get(
  '/oralquestiontimes/list',
  getOralquestiontimesListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
