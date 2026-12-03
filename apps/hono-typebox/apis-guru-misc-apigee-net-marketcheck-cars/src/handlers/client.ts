import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const clientHandler = new Hono()
  .get(
    '/client/configure/get',
    tbValidator(
      'query',
      Type.Object({
        api_key: Type.Optional(Type.String()),
        country: Type.Union([Type.Literal('US'), Type.Literal('CA'), Type.Literal('UK')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/client/configure/set',
    tbValidator(
      'query',
      Type.Object({
        api_key: Type.Optional(Type.String()),
        country: Type.Union([Type.Literal('US'), Type.Literal('CA'), Type.Literal('UK')]),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({ csvfile: Type.String({ description: 'csv file with filters' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
