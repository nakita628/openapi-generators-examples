import { Hono } from 'hono'
import {
  getActionModifyLaunchTemplateHandler,
  postActionModifyLaunchTemplateHandler,
} from '../routes'

export const actionModifyLaunchTemplateHandler = new Hono()
  .get(
    '/#Action=ModifyLaunchTemplate',
    getActionModifyLaunchTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyLaunchTemplate',
    postActionModifyLaunchTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
