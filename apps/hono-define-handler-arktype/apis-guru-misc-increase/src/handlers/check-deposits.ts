import { Hono } from 'hono'
import {
  getCheckDepositsHandler,
  postCheckDepositsHandler,
  getCheckDepositsCheckDepositIdHandler,
} from '../routes'

export const checkDepositsHandler = new Hono()
  .get(
    '/check_deposits',
    getCheckDepositsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/check_deposits',
    postCheckDepositsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/check_deposits/:check_deposit_id',
    getCheckDepositsCheckDepositIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
