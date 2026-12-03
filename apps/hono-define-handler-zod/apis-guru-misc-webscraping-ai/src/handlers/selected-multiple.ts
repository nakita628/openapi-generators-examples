import { Hono } from 'hono'
import { getSelectedMultipleHandler } from '../routes'

export const selectedMultipleHandler = new Hono().get(
  '/selected-multiple',
  getSelectedMultipleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
