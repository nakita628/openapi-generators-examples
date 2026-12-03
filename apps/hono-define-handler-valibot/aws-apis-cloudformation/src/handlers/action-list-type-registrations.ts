import { Hono } from 'hono'
import {
  getActionListTypeRegistrationsHandler,
  postActionListTypeRegistrationsHandler,
} from '../routes'

export const actionListTypeRegistrationsHandler = new Hono()
  .get(
    '/#Action=ListTypeRegistrations',
    getActionListTypeRegistrationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListTypeRegistrations',
    postActionListTypeRegistrationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
