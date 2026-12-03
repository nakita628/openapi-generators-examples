import { Hono } from 'hono'
import {
  getAccountNumbersHandler,
  postAccountNumbersHandler,
  getAccountNumbersAccountNumberIdHandler,
  patchAccountNumbersAccountNumberIdHandler,
} from '../routes'

export const accountNumbersHandler = new Hono()
  .get(
    '/account_numbers',
    getAccountNumbersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account_numbers',
    postAccountNumbersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account_numbers/:account_number_id',
    getAccountNumbersAccountNumberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account_numbers/:account_number_id',
    patchAccountNumbersAccountNumberIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
