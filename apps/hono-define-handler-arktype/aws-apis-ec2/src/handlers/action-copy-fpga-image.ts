import { Hono } from 'hono'
import { getActionCopyFpgaImageHandler, postActionCopyFpgaImageHandler } from '../routes'

export const actionCopyFpgaImageHandler = new Hono()
  .get(
    '/#Action=CopyFpgaImage',
    getActionCopyFpgaImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CopyFpgaImage',
    postActionCopyFpgaImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
