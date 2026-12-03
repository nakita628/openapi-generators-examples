import { Hono } from 'hono'
import { postStartCutoverHandler } from '../routes'

export const startCutoverHandler = new Hono().post(
  '/StartCutover',
  postStartCutoverHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
