import { Hono } from 'hono'
import {
  getActionDescribeLaunchTemplatesHandler,
  postActionDescribeLaunchTemplatesHandler,
} from '../routes'

export const actionDescribeLaunchTemplatesHandler = new Hono()
  .get(
    '/#Action=DescribeLaunchTemplates',
    getActionDescribeLaunchTemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeLaunchTemplates',
    postActionDescribeLaunchTemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
