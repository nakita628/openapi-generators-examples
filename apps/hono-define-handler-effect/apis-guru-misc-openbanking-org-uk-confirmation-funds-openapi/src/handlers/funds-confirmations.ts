import { Hono } from 'hono'
import { postFundsConfirmationsHandler } from '../routes'

export const fundsConfirmationsHandler = new Hono().post(
  '/funds-confirmations',
  postFundsConfirmationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
