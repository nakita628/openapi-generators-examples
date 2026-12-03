import { Hono } from 'hono'
import {
  getActionDescribeLaunchTemplateVersionsHandler,
  postActionDescribeLaunchTemplateVersionsHandler,
} from '../routes'

export const actionDescribeLaunchTemplateVersionsHandler = new Hono()
  .get(
    '/#Action=DescribeLaunchTemplateVersions',
    getActionDescribeLaunchTemplateVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeLaunchTemplateVersions',
    postActionDescribeLaunchTemplateVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
