import { Hono } from 'hono'
import {
  getActionSetIdentityDkimEnabledHandler,
  postActionSetIdentityDkimEnabledHandler,
} from '../routes'

export const actionSetIdentityDkimEnabledHandler = new Hono()
  .get(
    '/#Action=SetIdentityDkimEnabled',
    getActionSetIdentityDkimEnabledHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetIdentityDkimEnabled',
    postActionSetIdentityDkimEnabledHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
