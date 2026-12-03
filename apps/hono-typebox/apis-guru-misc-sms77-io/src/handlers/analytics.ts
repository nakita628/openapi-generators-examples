import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const analyticsHandler = new Hono().get(
  '/analytics',
  tbValidator(
    'query',
    Type.Object({
      start: Type.Optional(Type.String()),
      end: Type.Optional(Type.String()),
      label: Type.Optional(Type.String()),
      subaccounts: Type.Optional(Type.String()),
      group_by: Type.Optional(
        Type.Union([
          Type.Literal('date'),
          Type.Literal('label'),
          Type.Literal('subaccount'),
          Type.Literal('country'),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
