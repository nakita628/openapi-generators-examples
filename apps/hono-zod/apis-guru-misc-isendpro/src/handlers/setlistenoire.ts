import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const setlistenoireHandler = new Hono().post(
  '/setlistenoire',
  sValidator(
    'query',
    z.object({ keyid: z.string(), setlisteNoire: z.literal('1'), num: z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
