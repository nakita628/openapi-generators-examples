import { Hono } from 'hono'
import {
  getActionDeleteLaunchTemplateVersionsHandler,
  postActionDeleteLaunchTemplateVersionsHandler,
} from '../routes'

export const actionDeleteLaunchTemplateVersionsHandler = new Hono()
  .get(
    '/#Action=DeleteLaunchTemplateVersions',
    getActionDeleteLaunchTemplateVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteLaunchTemplateVersions',
    postActionDeleteLaunchTemplateVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
