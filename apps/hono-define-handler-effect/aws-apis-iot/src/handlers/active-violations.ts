import { Hono } from 'hono'
import { getActiveViolationsHandler } from '../routes'

export const activeViolationsHandler = new Hono().get(
  '/active-violations',
  getActiveViolationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
