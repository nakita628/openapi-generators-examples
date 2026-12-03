import { Hono } from 'hono'
import {
  getActionUpdateCustomVerificationEmailTemplateHandler,
  postActionUpdateCustomVerificationEmailTemplateHandler,
} from '../routes'

export const actionUpdateCustomVerificationEmailTemplateHandler = new Hono()
  .get(
    '/#Action=UpdateCustomVerificationEmailTemplate',
    getActionUpdateCustomVerificationEmailTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateCustomVerificationEmailTemplate',
    postActionUpdateCustomVerificationEmailTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
