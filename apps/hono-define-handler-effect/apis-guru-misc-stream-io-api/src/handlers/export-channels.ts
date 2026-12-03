import { Hono } from 'hono'
import { postExportChannelsHandler, getExportChannelsIdHandler } from '../routes'

export const exportChannelsHandler = new Hono()
  .post(
    '/export_channels',
    postExportChannelsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export_channels/:id',
    getExportChannelsIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
