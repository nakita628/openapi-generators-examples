import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const fileToStringHandler = new Hono().post(
  '/FileToString',
  tbValidator(
    'form',
    Type.Object({ file: Type.String({ description: 'Source file (10MB limit)' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
