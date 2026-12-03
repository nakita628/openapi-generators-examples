import { Hono } from 'hono'
import {
  getActionListCustomVerificationEmailTemplatesHandler,
  postActionListCustomVerificationEmailTemplatesHandler,
} from '../routes'

export const actionListCustomVerificationEmailTemplatesHandler = new Hono()
  .get(
    '/#Action=ListCustomVerificationEmailTemplates',
    getActionListCustomVerificationEmailTemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListCustomVerificationEmailTemplates',
    postActionListCustomVerificationEmailTemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
