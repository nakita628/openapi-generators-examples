import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getlistenoireHandler = new Hono().post(
  '/getlistenoire',
  tbValidator('query', Type.Object({ keyid: Type.String(), getListeNoire: Type.Literal('1') })),
  (c) => { throw new Error('Not implemented') },
)
