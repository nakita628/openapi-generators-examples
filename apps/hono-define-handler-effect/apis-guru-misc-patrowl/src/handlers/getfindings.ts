import { Hono } from 'hono'
import { getGetfindingsScanIdHandler } from '../routes'

export const getfindingsHandler = new Hono().get(
  '/getfindings/:scanId',
  getGetfindingsScanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
