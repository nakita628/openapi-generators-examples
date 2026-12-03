import { Hono } from 'hono'
import { getOralquestionsListHandler } from '../routes'

export const oralquestionsHandler = new Hono().get(
  '/oralquestions/list',
  getOralquestionsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
