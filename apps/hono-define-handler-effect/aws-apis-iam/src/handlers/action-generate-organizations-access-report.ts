import { Hono } from 'hono'
import {
  getActionGenerateOrganizationsAccessReportHandler,
  postActionGenerateOrganizationsAccessReportHandler,
} from '../routes'

export const actionGenerateOrganizationsAccessReportHandler = new Hono()
  .get(
    '/#Action=GenerateOrganizationsAccessReport',
    getActionGenerateOrganizationsAccessReportHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GenerateOrganizationsAccessReport',
    postActionGenerateOrganizationsAccessReportHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
