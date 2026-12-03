import { Hono } from 'hono'
import {
  getActionGetCustomVerificationEmailTemplateHandler,
  postActionGetCustomVerificationEmailTemplateHandler,
} from '../routes'

export const actionGetCustomVerificationEmailTemplateHandler = new Hono()
  .get(
    '/#Action=GetCustomVerificationEmailTemplate',
    getActionGetCustomVerificationEmailTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetCustomVerificationEmailTemplate',
    postActionGetCustomVerificationEmailTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
