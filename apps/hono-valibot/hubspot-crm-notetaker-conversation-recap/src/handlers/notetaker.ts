import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const notetakerHandler = new Hono().get(
  '/notetaker/2026-09/conversation/recap/:objectTypeId/:objectId',
  sValidator(
    'param',
    v.object({
      objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
