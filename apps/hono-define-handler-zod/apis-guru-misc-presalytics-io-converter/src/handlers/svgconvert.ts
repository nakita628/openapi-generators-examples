import { Hono } from 'hono'
import { postSvgconvertHandler } from '../routes'

export const svgconvertHandler = new Hono().post(
  '/svgconvert',
  postSvgconvertHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
