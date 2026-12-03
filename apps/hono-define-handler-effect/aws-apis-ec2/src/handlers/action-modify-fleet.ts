import { Hono } from 'hono'
import { getActionModifyFleetHandler, postActionModifyFleetHandler } from '../routes'

export const actionModifyFleetHandler = new Hono()
  .get(
    '/#Action=ModifyFleet',
    getActionModifyFleetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyFleet',
    postActionModifyFleetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
