import { Hono } from 'hono'
import { getDescriptionHandler } from '../routes'

export const descriptionHandler = new Hono().get(
  '/description',
  getDescriptionHandler(async (c) => { throw new Error('Not implemented') }),
)
