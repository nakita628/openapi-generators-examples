import { Hono } from 'hono'
import { postV1VehiclesHandler } from '../routes'

export const v1Handler = new Hono().post(
  '/v1/vehicles',
  postV1VehiclesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
