import { Hono } from 'hono'
import { postDeleteFleetHandler } from '../routes'

export const deleteFleetHandler = new Hono().post(
  '/deleteFleet',
  postDeleteFleetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
