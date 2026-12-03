import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const svgconvertHandler = new Hono().post(
  '/svgconvert',
  sValidator('form', z.object({ file: z.file().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
