import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const svgconvertHandler = new Hono().post(
  '/svgconvert',
  sValidator('form', type({ 'file?': 'File' })),
  (c) => { throw new Error('Not implemented') },
)
