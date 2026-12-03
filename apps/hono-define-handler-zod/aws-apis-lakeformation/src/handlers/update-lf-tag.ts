import { Hono } from 'hono'
import { postUpdateLFTagHandler } from '../routes'

export const updateLfTagHandler = new Hono().post(
  '/UpdateLFTag',
  postUpdateLFTagHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
