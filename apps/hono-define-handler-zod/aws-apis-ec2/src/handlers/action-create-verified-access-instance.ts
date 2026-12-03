import { Hono } from 'hono'
import {
  getActionCreateVerifiedAccessInstanceHandler,
  postActionCreateVerifiedAccessInstanceHandler,
} from '../routes'

export const actionCreateVerifiedAccessInstanceHandler = new Hono()
  .get(
    '/#Action=CreateVerifiedAccessInstance',
    getActionCreateVerifiedAccessInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateVerifiedAccessInstance',
    postActionCreateVerifiedAccessInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
