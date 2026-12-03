import { Hono } from 'hono'
import {
  getActionCreateInstanceProfileHandler,
  postActionCreateInstanceProfileHandler,
} from '../routes'

export const actionCreateInstanceProfileHandler = new Hono()
  .get(
    '/#Action=CreateInstanceProfile',
    getActionCreateInstanceProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateInstanceProfile',
    postActionCreateInstanceProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
