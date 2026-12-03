import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const notetakerHandler = new Hono().get(
  '/notetaker/2026-09/conversation/recap/:objectTypeId/:objectId',
  tbValidator(
    'param',
    Type.Object({
      objectId: Type.String({ examples: [null] }),
      objectTypeId: Type.String({ examples: [null] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
