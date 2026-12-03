import { Hono } from 'hono'
import {
  getActionDeleteVerifiedEmailAddressHandler,
  postActionDeleteVerifiedEmailAddressHandler,
} from '../routes'

export const actionDeleteVerifiedEmailAddressHandler = new Hono()
  .get(
    '/#Action=DeleteVerifiedEmailAddress',
    getActionDeleteVerifiedEmailAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteVerifiedEmailAddress',
    postActionDeleteVerifiedEmailAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
