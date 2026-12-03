import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getlistenoireHandler = new Hono().post(
  '/getlistenoire',
  sValidator('query', z.object({ keyid: z.string(), getListeNoire: z.literal('1') })),
  (c) => { throw new Error('Not implemented') },
)
