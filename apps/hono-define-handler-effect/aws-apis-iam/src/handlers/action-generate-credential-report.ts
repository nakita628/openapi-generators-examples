import { Hono } from 'hono'
import {
  getActionGenerateCredentialReportHandler,
  postActionGenerateCredentialReportHandler,
} from '../routes'

export const actionGenerateCredentialReportHandler = new Hono()
  .get(
    '/#Action=GenerateCredentialReport',
    getActionGenerateCredentialReportHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GenerateCredentialReport',
    postActionGenerateCredentialReportHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
