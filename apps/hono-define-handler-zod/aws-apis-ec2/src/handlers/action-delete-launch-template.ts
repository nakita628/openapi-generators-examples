import { Hono } from 'hono'
import {
  getActionDeleteLaunchTemplateHandler,
  postActionDeleteLaunchTemplateHandler,
} from '../routes'

export const actionDeleteLaunchTemplateHandler = new Hono()
  .get(
    '/#Action=DeleteLaunchTemplate',
    getActionDeleteLaunchTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteLaunchTemplate',
    postActionDeleteLaunchTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
