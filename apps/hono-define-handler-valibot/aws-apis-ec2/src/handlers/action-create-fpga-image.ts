import { Hono } from 'hono'
import { getActionCreateFpgaImageHandler, postActionCreateFpgaImageHandler } from '../routes'

export const actionCreateFpgaImageHandler = new Hono()
  .get(
    '/#Action=CreateFpgaImage',
    getActionCreateFpgaImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateFpgaImage',
    postActionCreateFpgaImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
