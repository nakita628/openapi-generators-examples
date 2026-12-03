import { Hono } from 'hono'
import { getGenesisHandler } from '../routes'

export const genesisHandler = new Hono().get(
  '/genesis',
  getGenesisHandler(async (c) => { throw new Error('Not implemented') }),
)
