import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const notetakerHandler = new Hono().get(
  '/notetaker/2026-09/conversation/recap/:objectTypeId/:objectId',
  sValidator(
    'param',
    z.object({
      objectId: z.string().meta({ examples: [null] }),
      objectTypeId: z.string().meta({ examples: [null] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
