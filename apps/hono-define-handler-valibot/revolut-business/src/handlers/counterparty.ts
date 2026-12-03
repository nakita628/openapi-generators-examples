import { Hono } from 'hono'
import {
  postCounterpartyHandler,
  getCounterpartyCounterpartyIdHandler,
  deleteCounterpartyCounterpartyIdHandler,
} from '../routes'

export const counterpartyHandler = new Hono()
  .post(
    '/counterparty',
    postCounterpartyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/counterparty/:counterparty_id',
    getCounterpartyCounterpartyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/counterparty/:counterparty_id',
    deleteCounterpartyCounterpartyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
