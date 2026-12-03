import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const rulesHandler = new Hono().get(
  '/rules',
  tbValidator(
    'query',
    Type.Object({
      type: Type.Optional(Type.String()),
      'rule_name[]': Type.Optional(Type.Array(Type.String())),
      'rule_group[]': Type.Optional(Type.Array(Type.String())),
      'file[]': Type.Optional(Type.Array(Type.String())),
      'match[]': Type.Optional(Type.Array(Type.String())),
      exclude_alerts: Type.Optional(Type.String()),
      group_limit: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      group_next_token: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
