import { Hono } from 'hono'
import {
  getActionGetCredentialReportHandler,
  postActionGetCredentialReportHandler,
} from '../routes'

export const actionGetCredentialReportHandler = new Hono()
  .get(
    '/#Action=GetCredentialReport',
    getActionGetCredentialReportHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetCredentialReport',
    postActionGetCredentialReportHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
