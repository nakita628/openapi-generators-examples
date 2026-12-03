import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getglobalnumberinfoHandler = new Hono().get(
  '/getglobalnumberinfo',
  tbValidator('query', Type.Object({ license: Type.String(), intlnumber: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
