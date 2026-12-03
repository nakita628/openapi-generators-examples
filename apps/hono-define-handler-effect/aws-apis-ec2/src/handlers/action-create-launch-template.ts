import { Hono } from 'hono'
import {
  getActionCreateLaunchTemplateHandler,
  postActionCreateLaunchTemplateHandler,
} from '../routes'

export const actionCreateLaunchTemplateHandler = new Hono()
  .get(
    '/#Action=CreateLaunchTemplate',
    getActionCreateLaunchTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateLaunchTemplate',
    postActionCreateLaunchTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
