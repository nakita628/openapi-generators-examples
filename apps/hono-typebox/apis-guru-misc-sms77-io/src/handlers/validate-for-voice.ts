import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const validateForVoiceHandler = new Hono().post(
  '/validate_for_voice',
  tbValidator(
    'query',
    Type.Object({ number: Type.String(), callback: Type.Optional(Type.String({ format: 'uri' })) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
