import { Hono } from 'hono'
import { getStagesHandler, getStagesStageHandler } from '../routes'

export const stagesHandler = new Hono()
  .get(
    '/stages',
    getStagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/:stage',
    getStagesStageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
