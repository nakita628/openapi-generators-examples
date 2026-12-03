import { Hono } from 'hono'
import { getCardsCustomerIdHandler } from '../routes'

export const cardsHandler = new Hono().get(
  '/cards/:customer-id',
  getCardsCustomerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
