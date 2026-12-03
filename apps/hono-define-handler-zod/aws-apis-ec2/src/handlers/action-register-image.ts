import { Hono } from 'hono'
import { getActionRegisterImageHandler, postActionRegisterImageHandler } from '../routes'

export const actionRegisterImageHandler = new Hono()
  .get(
    '/#Action=RegisterImage',
    getActionRegisterImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RegisterImage',
    postActionRegisterImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
