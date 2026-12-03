import { Hono } from 'hono'
import { getActionUpdateAccessKeyHandler, postActionUpdateAccessKeyHandler } from '../routes'

export const actionUpdateAccessKeyHandler = new Hono()
  .get(
    '/#Action=UpdateAccessKey',
    getActionUpdateAccessKeyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateAccessKey',
    postActionUpdateAccessKeyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
