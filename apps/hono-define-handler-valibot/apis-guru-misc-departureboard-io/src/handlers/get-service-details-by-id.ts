import { Hono } from 'hono'
import { getGetServiceDetailsByIDServiceIDHandler } from '../routes'

export const getServiceDetailsByIdHandler = new Hono().get(
  '/getServiceDetailsByID/:serviceID',
  getGetServiceDetailsByIDServiceIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
