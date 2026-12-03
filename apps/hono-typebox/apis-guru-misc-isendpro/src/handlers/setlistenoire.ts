import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const setlistenoireHandler = new Hono().post(
  '/setlistenoire',
  tbValidator(
    'query',
    Type.Object({ keyid: Type.String(), setlisteNoire: Type.Literal('1'), num: Type.String() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
