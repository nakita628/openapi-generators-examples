import { Hono } from 'hono'
import {
  getActionGetIdentityDkimAttributesHandler,
  postActionGetIdentityDkimAttributesHandler,
} from '../routes'

export const actionGetIdentityDkimAttributesHandler = new Hono()
  .get(
    '/#Action=GetIdentityDkimAttributes',
    getActionGetIdentityDkimAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetIdentityDkimAttributes',
    postActionGetIdentityDkimAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
