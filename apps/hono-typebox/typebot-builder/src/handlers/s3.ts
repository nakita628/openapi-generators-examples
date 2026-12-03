import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const s3Handler = new Hono().get(
  '/s3/private/:rest',
  tbValidator('param', Type.Object({ rest: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
