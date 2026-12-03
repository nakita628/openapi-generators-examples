import { Hono } from 'hono'
import { getActionUpdateUserHandler, postActionUpdateUserHandler } from '../routes'

export const actionUpdateUserHandler = new Hono()
  .get(
    '/#Action=UpdateUser',
    getActionUpdateUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateUser',
    postActionUpdateUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
