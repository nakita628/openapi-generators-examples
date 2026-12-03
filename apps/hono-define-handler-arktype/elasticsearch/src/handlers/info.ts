import { Hono } from 'hono'
import { getInfoTargetHandler } from '../routes'

export const infoHandler = new Hono().get(
  '/_info/:target',
  getInfoTargetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
