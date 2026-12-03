import { Hono } from 'hono'
import { postFinalizeCutoverHandler } from '../routes'

export const finalizeCutoverHandler = new Hono().post(
  '/FinalizeCutover',
  postFinalizeCutoverHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
