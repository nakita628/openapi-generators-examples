import { Hono } from 'hono'
import {
  getActionModifyAuthenticationProfileHandler,
  postActionModifyAuthenticationProfileHandler,
} from '../routes'

export const actionModifyAuthenticationProfileHandler = new Hono()
  .get(
    '/#Action=ModifyAuthenticationProfile',
    getActionModifyAuthenticationProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyAuthenticationProfile',
    postActionModifyAuthenticationProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
