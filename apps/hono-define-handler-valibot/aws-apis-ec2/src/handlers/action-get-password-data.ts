import { Hono } from 'hono'
import { getActionGetPasswordDataHandler, postActionGetPasswordDataHandler } from '../routes'

export const actionGetPasswordDataHandler = new Hono()
  .get(
    '/#Action=GetPasswordData',
    getActionGetPasswordDataHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetPasswordData',
    postActionGetPasswordDataHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
