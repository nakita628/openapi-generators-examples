import { Hono } from 'hono'
import {
  getActionModifyVerifiedAccessInstanceHandler,
  postActionModifyVerifiedAccessInstanceHandler,
} from '../routes'

export const actionModifyVerifiedAccessInstanceHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessInstance',
    getActionModifyVerifiedAccessInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyVerifiedAccessInstance',
    postActionModifyVerifiedAccessInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
