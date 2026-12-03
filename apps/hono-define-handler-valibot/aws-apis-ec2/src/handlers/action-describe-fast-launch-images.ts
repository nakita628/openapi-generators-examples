import { Hono } from 'hono'
import {
  getActionDescribeFastLaunchImagesHandler,
  postActionDescribeFastLaunchImagesHandler,
} from '../routes'

export const actionDescribeFastLaunchImagesHandler = new Hono()
  .get(
    '/#Action=DescribeFastLaunchImages',
    getActionDescribeFastLaunchImagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeFastLaunchImages',
    postActionDescribeFastLaunchImagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
