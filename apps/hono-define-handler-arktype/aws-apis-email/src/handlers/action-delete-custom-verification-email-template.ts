import { Hono } from 'hono'
import {
  getActionDeleteCustomVerificationEmailTemplateHandler,
  postActionDeleteCustomVerificationEmailTemplateHandler,
} from '../routes'

export const actionDeleteCustomVerificationEmailTemplateHandler = new Hono()
  .get(
    '/#Action=DeleteCustomVerificationEmailTemplate',
    getActionDeleteCustomVerificationEmailTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteCustomVerificationEmailTemplate',
    postActionDeleteCustomVerificationEmailTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
