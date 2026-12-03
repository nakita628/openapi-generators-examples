import { Hono } from 'hono'
import { getActionUpdateGroupHandler, postActionUpdateGroupHandler } from '../routes'

export const actionUpdateGroupHandler = new Hono()
  .get(
    '/#Action=UpdateGroup',
    getActionUpdateGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateGroup',
    postActionUpdateGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
