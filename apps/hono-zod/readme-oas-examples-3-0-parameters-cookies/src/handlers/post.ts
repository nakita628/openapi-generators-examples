import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const postHandler = new Hono().post(
  '/post',
  sValidator(
    'cookie',
    z.object({ foo: z.string().exactOptional(), bar: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
