import { Hono } from 'hono'
import { getActionGetInstanceProfileHandler, postActionGetInstanceProfileHandler } from '../routes'

export const actionGetInstanceProfileHandler = new Hono()
  .get(
    '/#Action=GetInstanceProfile',
    getActionGetInstanceProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetInstanceProfile',
    postActionGetInstanceProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
