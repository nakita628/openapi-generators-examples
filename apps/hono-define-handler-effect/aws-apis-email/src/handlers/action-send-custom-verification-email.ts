import { Hono } from 'hono'
import {
  getActionSendCustomVerificationEmailHandler,
  postActionSendCustomVerificationEmailHandler,
} from '../routes'

export const actionSendCustomVerificationEmailHandler = new Hono()
  .get(
    '/#Action=SendCustomVerificationEmail',
    getActionSendCustomVerificationEmailHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SendCustomVerificationEmail',
    postActionSendCustomVerificationEmailHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
