import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const applyYaraRulesHandler = new Hono().post(
  '/apply-yara-rules',
  tbValidator(
    'form',
    Type.Object({
      file: Type.String({ description: 'file' }),
      is_unpacking_required: Type.Optional(
        Type.Union([Type.Literal('true'), Type.Literal('false')]),
      ),
      rules: Type.Array(Type.String({ description: 'Rule as BASE-64 encoded string' }), {
        minItems: 1,
        maxItems: 10,
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
