import { Hono } from 'hono'
import {
  getActionCreateLaunchTemplateVersionHandler,
  postActionCreateLaunchTemplateVersionHandler,
} from '../routes'

export const actionCreateLaunchTemplateVersionHandler = new Hono()
  .get(
    '/#Action=CreateLaunchTemplateVersion',
    getActionCreateLaunchTemplateVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateLaunchTemplateVersion',
    postActionCreateLaunchTemplateVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
