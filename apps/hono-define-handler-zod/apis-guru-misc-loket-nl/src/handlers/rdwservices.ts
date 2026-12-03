import { Hono } from 'hono'
import { getRdwservicesAdditionaltaxliabilityHandler } from '../routes'

export const rdwservicesHandler = new Hono().get(
  '/rdwservices/additionaltaxliability',
  getRdwservicesAdditionaltaxliabilityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
