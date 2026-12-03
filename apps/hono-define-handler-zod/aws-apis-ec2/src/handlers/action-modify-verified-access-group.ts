import { Hono } from 'hono'
import {
  getActionModifyVerifiedAccessGroupHandler,
  postActionModifyVerifiedAccessGroupHandler,
} from '../routes'

export const actionModifyVerifiedAccessGroupHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessGroup',
    getActionModifyVerifiedAccessGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyVerifiedAccessGroup',
    postActionModifyVerifiedAccessGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
