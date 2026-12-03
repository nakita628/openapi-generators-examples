import { Hono } from 'hono'
import { getGetzipcodeinfoHandler } from '../routes'

export const getzipcodeinfoHandler = new Hono().get(
  '/getzipcodeinfo',
  getGetzipcodeinfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
