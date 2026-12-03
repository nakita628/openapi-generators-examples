import { Hono } from 'hono'
import {
  getActionCreateVerifiedAccessGroupHandler,
  postActionCreateVerifiedAccessGroupHandler,
} from '../routes'

export const actionCreateVerifiedAccessGroupHandler = new Hono()
  .get(
    '/#Action=CreateVerifiedAccessGroup',
    getActionCreateVerifiedAccessGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateVerifiedAccessGroup',
    postActionCreateVerifiedAccessGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
