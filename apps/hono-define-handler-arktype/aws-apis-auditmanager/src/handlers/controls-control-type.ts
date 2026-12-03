import { Hono } from 'hono'
import { getControlsControlTypeHandler } from '../routes'

export const controlsControlTypeHandler = new Hono().get(
  '/controls#controlType',
  getControlsControlTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
