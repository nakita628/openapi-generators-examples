import { Hono } from 'hono'
import {
  getActionDeleteAuthenticationProfileHandler,
  postActionDeleteAuthenticationProfileHandler,
} from '../routes'

export const actionDeleteAuthenticationProfileHandler = new Hono()
  .get(
    '/#Action=DeleteAuthenticationProfile',
    getActionDeleteAuthenticationProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteAuthenticationProfile',
    postActionDeleteAuthenticationProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
