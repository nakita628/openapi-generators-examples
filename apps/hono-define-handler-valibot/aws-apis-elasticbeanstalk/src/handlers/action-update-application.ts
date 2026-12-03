import { Hono } from 'hono'
import { getActionUpdateApplicationHandler, postActionUpdateApplicationHandler } from '../routes'

export const actionUpdateApplicationHandler = new Hono()
  .get(
    '/#Action=UpdateApplication',
    getActionUpdateApplicationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateApplication',
    postActionUpdateApplicationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
