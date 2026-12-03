import { Hono } from 'hono'
import {
  getActionSetIdentityMailFromDomainHandler,
  postActionSetIdentityMailFromDomainHandler,
} from '../routes'

export const actionSetIdentityMailFromDomainHandler = new Hono()
  .get(
    '/#Action=SetIdentityMailFromDomain',
    getActionSetIdentityMailFromDomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetIdentityMailFromDomain',
    postActionSetIdentityMailFromDomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
