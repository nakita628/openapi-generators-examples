import { Hono } from 'hono'
import {
  getActionSetInstanceProtectionHandler,
  postActionSetInstanceProtectionHandler,
} from '../routes'

export const actionSetInstanceProtectionHandler = new Hono()
  .get(
    '/#Action=SetInstanceProtection',
    getActionSetInstanceProtectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetInstanceProtection',
    postActionSetInstanceProtectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
