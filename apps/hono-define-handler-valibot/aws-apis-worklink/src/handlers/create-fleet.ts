import { Hono } from 'hono'
import { postCreateFleetHandler } from '../routes'

export const createFleetHandler = new Hono().post(
  '/createFleet',
  postCreateFleetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
