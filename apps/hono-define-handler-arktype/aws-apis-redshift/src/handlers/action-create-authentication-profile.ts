import { Hono } from 'hono'
import {
  getActionCreateAuthenticationProfileHandler,
  postActionCreateAuthenticationProfileHandler,
} from '../routes'

export const actionCreateAuthenticationProfileHandler = new Hono()
  .get(
    '/#Action=CreateAuthenticationProfile',
    getActionCreateAuthenticationProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateAuthenticationProfile',
    postActionCreateAuthenticationProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
