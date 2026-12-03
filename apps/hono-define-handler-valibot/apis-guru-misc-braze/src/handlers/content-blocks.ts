import { Hono } from 'hono'
import { getContentBlocksInfoHandler, getContentBlocksListHandler } from '../routes'

export const contentBlocksHandler = new Hono()
  .get(
    '/content_blocks/info',
    getContentBlocksInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/content_blocks/list',
    getContentBlocksListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
