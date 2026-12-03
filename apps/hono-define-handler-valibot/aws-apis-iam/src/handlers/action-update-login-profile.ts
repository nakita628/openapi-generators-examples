import { Hono } from 'hono'
import { getActionUpdateLoginProfileHandler, postActionUpdateLoginProfileHandler } from '../routes'

export const actionUpdateLoginProfileHandler = new Hono()
  .get(
    '/#Action=UpdateLoginProfile',
    getActionUpdateLoginProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateLoginProfile',
    postActionUpdateLoginProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
