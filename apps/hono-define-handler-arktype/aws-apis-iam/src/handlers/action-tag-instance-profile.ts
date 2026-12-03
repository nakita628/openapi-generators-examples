import { Hono } from 'hono'
import { getActionTagInstanceProfileHandler, postActionTagInstanceProfileHandler } from '../routes'

export const actionTagInstanceProfileHandler = new Hono()
  .get(
    '/#Action=TagInstanceProfile',
    getActionTagInstanceProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=TagInstanceProfile',
    postActionTagInstanceProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
