import { Hono } from 'hono'
import {
  getActionGetIdentityVerificationAttributesHandler,
  postActionGetIdentityVerificationAttributesHandler,
} from '../routes'

export const actionGetIdentityVerificationAttributesHandler = new Hono()
  .get(
    '/#Action=GetIdentityVerificationAttributes',
    getActionGetIdentityVerificationAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetIdentityVerificationAttributes',
    postActionGetIdentityVerificationAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
