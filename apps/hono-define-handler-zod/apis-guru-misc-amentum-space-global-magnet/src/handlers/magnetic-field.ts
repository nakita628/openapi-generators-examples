import { Hono } from 'hono'
import { getMagneticFieldHandler } from '../routes'

export const magneticFieldHandler = new Hono().get(
  '/magnetic_field',
  getMagneticFieldHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
