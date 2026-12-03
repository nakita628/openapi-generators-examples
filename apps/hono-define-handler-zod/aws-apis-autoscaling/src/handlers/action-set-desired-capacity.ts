import { Hono } from 'hono'
import { getActionSetDesiredCapacityHandler, postActionSetDesiredCapacityHandler } from '../routes'

export const actionSetDesiredCapacityHandler = new Hono()
  .get(
    '/#Action=SetDesiredCapacity',
    getActionSetDesiredCapacityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetDesiredCapacity',
    postActionSetDesiredCapacityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
