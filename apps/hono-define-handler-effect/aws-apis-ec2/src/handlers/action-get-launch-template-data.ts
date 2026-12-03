import { Hono } from 'hono'
import {
  getActionGetLaunchTemplateDataHandler,
  postActionGetLaunchTemplateDataHandler,
} from '../routes'

export const actionGetLaunchTemplateDataHandler = new Hono()
  .get(
    '/#Action=GetLaunchTemplateData',
    getActionGetLaunchTemplateDataHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetLaunchTemplateData',
    postActionGetLaunchTemplateDataHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
