import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TypesDurationSchema, IndicesUpdateAliasesActionSchema } from '../components'

export const aliasesHandler = new Hono().post(
  '/_aliases',
  tbValidator(
    'query',
    Type.Object({
      master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      actions: Type.Optional(
        Type.Array(IndicesUpdateAliasesActionSchema, { description: 'Actions to perform.' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
