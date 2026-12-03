import { Hono } from 'hono'
import {
  getActionGetIdentityMailFromDomainAttributesHandler,
  postActionGetIdentityMailFromDomainAttributesHandler,
} from '../routes'

export const actionGetIdentityMailFromDomainAttributesHandler = new Hono()
  .get(
    '/#Action=GetIdentityMailFromDomainAttributes',
    getActionGetIdentityMailFromDomainAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetIdentityMailFromDomainAttributes',
    postActionGetIdentityMailFromDomainAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
