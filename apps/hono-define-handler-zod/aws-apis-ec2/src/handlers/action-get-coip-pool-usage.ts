import { Hono } from 'hono'
import { getActionGetCoipPoolUsageHandler, postActionGetCoipPoolUsageHandler } from '../routes'

export const actionGetCoipPoolUsageHandler = new Hono()
  .get(
    '/#Action=GetCoipPoolUsage',
    getActionGetCoipPoolUsageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetCoipPoolUsage',
    postActionGetCoipPoolUsageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
