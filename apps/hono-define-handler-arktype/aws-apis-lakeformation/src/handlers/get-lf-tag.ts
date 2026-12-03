import { Hono } from 'hono'
import { postGetLFTagHandler } from '../routes'

export const getLfTagHandler = new Hono().post(
  '/GetLFTag',
  postGetLFTagHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
