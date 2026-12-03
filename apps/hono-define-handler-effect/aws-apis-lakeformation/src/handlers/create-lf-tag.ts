import { Hono } from 'hono'
import { postCreateLFTagHandler } from '../routes'

export const createLfTagHandler = new Hono().post(
  '/CreateLFTag',
  postCreateLFTagHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
