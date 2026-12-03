import { Hono } from 'hono'
import { getGetweatherzipcodeHandler } from '../routes'

export const getweatherzipcodeHandler = new Hono().get(
  '/getweatherzipcode',
  getGetweatherzipcodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
