import { Hono } from 'hono'
import { postGetWorkUnitsHandler } from '../routes'

export const getWorkUnitsHandler = new Hono().post(
  '/GetWorkUnits',
  postGetWorkUnitsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
