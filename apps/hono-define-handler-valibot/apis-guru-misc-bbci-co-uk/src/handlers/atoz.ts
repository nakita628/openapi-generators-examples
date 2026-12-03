import { Hono } from 'hono'
import { getAtozLetterProgrammesHandler } from '../routes'

export const atozHandler = new Hono().get(
  '/atoz/:letter/programmes',
  getAtozLetterProgrammesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
