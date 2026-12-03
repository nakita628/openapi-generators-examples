import { Hono } from 'hono'
import { postDescriptionGenerateHandler } from '../routes'

export const descriptionHandler = new Hono().post(
  '/description/generate',
  postDescriptionGenerateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
