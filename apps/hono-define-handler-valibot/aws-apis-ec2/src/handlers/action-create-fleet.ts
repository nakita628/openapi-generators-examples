import { Hono } from 'hono'
import { getActionCreateFleetHandler, postActionCreateFleetHandler } from '../routes'

export const actionCreateFleetHandler = new Hono()
  .get(
    '/#Action=CreateFleet',
    getActionCreateFleetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateFleet',
    postActionCreateFleetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
