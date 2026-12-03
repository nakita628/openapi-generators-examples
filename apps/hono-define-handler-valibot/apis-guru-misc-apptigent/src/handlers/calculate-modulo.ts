import { Hono } from 'hono'
import { postCalculateModuloHandler } from '../routes'

export const calculateModuloHandler = new Hono().post(
  '/CalculateModulo',
  postCalculateModuloHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
