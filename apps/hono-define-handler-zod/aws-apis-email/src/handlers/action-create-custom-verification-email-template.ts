import { Hono } from 'hono'
import {
  getActionCreateCustomVerificationEmailTemplateHandler,
  postActionCreateCustomVerificationEmailTemplateHandler,
} from '../routes'

export const actionCreateCustomVerificationEmailTemplateHandler = new Hono()
  .get(
    '/#Action=CreateCustomVerificationEmailTemplate',
    getActionCreateCustomVerificationEmailTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateCustomVerificationEmailTemplate',
    postActionCreateCustomVerificationEmailTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
