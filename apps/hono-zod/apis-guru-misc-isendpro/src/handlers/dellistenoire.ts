import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dellistenoireHandler = new Hono().post(
  '/dellistenoire',
  sValidator(
    'query',
    z.object({ keyid: z.string(), delListeNoire: z.literal('1'), num: z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
