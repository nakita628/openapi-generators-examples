import { Hono } from 'hono'
import { postGetTerminalsUnderAccountHandler } from '../routes'

export const getTerminalsUnderAccountHandler = new Hono().post(
  '/getTerminalsUnderAccount',
  postGetTerminalsUnderAccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
