import { Hono } from 'hono'
import { getActionDescribeFpgaImagesHandler, postActionDescribeFpgaImagesHandler } from '../routes'

export const actionDescribeFpgaImagesHandler = new Hono()
  .get(
    '/#Action=DescribeFpgaImages',
    getActionDescribeFpgaImagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeFpgaImages',
    postActionDescribeFpgaImagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
