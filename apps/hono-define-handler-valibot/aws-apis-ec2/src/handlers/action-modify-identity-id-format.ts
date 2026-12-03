import { Hono } from 'hono'
import {
  getActionModifyIdentityIdFormatHandler,
  postActionModifyIdentityIdFormatHandler,
} from '../routes'

export const actionModifyIdentityIdFormatHandler = new Hono()
  .get(
    '/#Action=ModifyIdentityIdFormat',
    getActionModifyIdentityIdFormatHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyIdentityIdFormat',
    postActionModifyIdentityIdFormatHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
