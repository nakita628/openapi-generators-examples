import { Hono } from 'hono'
import { postExudeTypeDataHandler, postExudeTypeFileHandler } from '../routes'

export const exudeHandler = new Hono()
  .post(
    '/exude/:type/data',
    postExudeTypeDataHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exude/:type/file',
    postExudeTypeFileHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
