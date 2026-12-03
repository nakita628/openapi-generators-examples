import { Hono } from 'hono'
import {
  getActionSetIdentityFeedbackForwardingEnabledHandler,
  postActionSetIdentityFeedbackForwardingEnabledHandler,
} from '../routes'

export const actionSetIdentityFeedbackForwardingEnabledHandler = new Hono()
  .get(
    '/#Action=SetIdentityFeedbackForwardingEnabled',
    getActionSetIdentityFeedbackForwardingEnabledHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetIdentityFeedbackForwardingEnabled',
    postActionSetIdentityFeedbackForwardingEnabledHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
