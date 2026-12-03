import { Hono } from 'hono'
import { getActionDeleteFpgaImageHandler, postActionDeleteFpgaImageHandler } from '../routes'

export const actionDeleteFpgaImageHandler = new Hono()
  .get(
    '/#Action=DeleteFpgaImage',
    getActionDeleteFpgaImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteFpgaImage',
    postActionDeleteFpgaImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
