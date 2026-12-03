import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dellistenoireHandler = new Hono().post(
  '/dellistenoire',
  tbValidator(
    'query',
    Type.Object({ keyid: Type.String(), delListeNoire: Type.Literal('1'), num: Type.String() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
