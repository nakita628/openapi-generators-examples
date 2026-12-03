import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const convertcurrencyHandler = new Hono().get(
  '/convertcurrency',
  tbValidator(
    'query',
    Type.Object({
      license: Type.String(),
      from: Type.String(),
      to: Type.String(),
      amount: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
