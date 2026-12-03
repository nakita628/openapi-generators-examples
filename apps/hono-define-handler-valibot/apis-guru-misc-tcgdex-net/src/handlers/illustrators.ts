import { Hono } from 'hono'
import { getIllustratorsHandler, getIllustratorsIllustratorHandler } from '../routes'

export const illustratorsHandler = new Hono()
  .get(
    '/illustrators',
    getIllustratorsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/illustrators/:illustrator',
    getIllustratorsIllustratorHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
