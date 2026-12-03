import { Hono } from 'hono'
import {
  getActionDescribeFpgaImageAttributeHandler,
  postActionDescribeFpgaImageAttributeHandler,
} from '../routes'

export const actionDescribeFpgaImageAttributeHandler = new Hono()
  .get(
    '/#Action=DescribeFpgaImageAttribute',
    getActionDescribeFpgaImageAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeFpgaImageAttribute',
    postActionDescribeFpgaImageAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
