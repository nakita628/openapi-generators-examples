import { Hono } from 'hono'
import {
  getActionDescribePlatformVersionHandler,
  postActionDescribePlatformVersionHandler,
} from '../routes'

export const actionDescribePlatformVersionHandler = new Hono()
  .get(
    '/#Action=DescribePlatformVersion',
    getActionDescribePlatformVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribePlatformVersion',
    postActionDescribePlatformVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
