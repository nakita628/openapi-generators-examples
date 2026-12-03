import { Hono } from 'hono'
import {
  getActionDeleteVerifiedAccessInstanceHandler,
  postActionDeleteVerifiedAccessInstanceHandler,
} from '../routes'

export const actionDeleteVerifiedAccessInstanceHandler = new Hono()
  .get(
    '/#Action=DeleteVerifiedAccessInstance',
    getActionDeleteVerifiedAccessInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteVerifiedAccessInstance',
    postActionDeleteVerifiedAccessInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
