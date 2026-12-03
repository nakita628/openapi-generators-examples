import { Hono } from 'hono'
import { getInputsHandler } from '../routes'

export const inputsHandler = new Hono().get(
  '/inputs',
  getInputsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
