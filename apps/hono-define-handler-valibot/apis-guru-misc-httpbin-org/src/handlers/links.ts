import { Hono } from 'hono'
import { getLinksNOffsetHandler } from '../routes'

export const linksHandler = new Hono().get(
  '/links/:n/:offset',
  getLinksNOffsetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
