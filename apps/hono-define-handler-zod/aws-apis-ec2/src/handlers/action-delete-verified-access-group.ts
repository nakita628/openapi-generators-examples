import { Hono } from 'hono'
import {
  getActionDeleteVerifiedAccessGroupHandler,
  postActionDeleteVerifiedAccessGroupHandler,
} from '../routes'

export const actionDeleteVerifiedAccessGroupHandler = new Hono()
  .get(
    '/#Action=DeleteVerifiedAccessGroup',
    getActionDeleteVerifiedAccessGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteVerifiedAccessGroup',
    postActionDeleteVerifiedAccessGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
