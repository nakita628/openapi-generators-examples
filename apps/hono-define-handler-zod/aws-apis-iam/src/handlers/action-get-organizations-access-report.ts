import { Hono } from 'hono'
import {
  getActionGetOrganizationsAccessReportHandler,
  postActionGetOrganizationsAccessReportHandler,
} from '../routes'

export const actionGetOrganizationsAccessReportHandler = new Hono()
  .get(
    '/#Action=GetOrganizationsAccessReport',
    getActionGetOrganizationsAccessReportHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetOrganizationsAccessReport',
    postActionGetOrganizationsAccessReportHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
