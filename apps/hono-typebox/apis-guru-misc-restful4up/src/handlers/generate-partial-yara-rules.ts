import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const generatePartialYaraRulesHandler = new Hono().post(
  '/generate-partial-yara-rules',
  tbValidator(
    'form',
    Type.Object({
      file: Type.String({ description: 'file' }),
      is_unpacking_required: Type.Optional(
        Type.Union([Type.Literal('true'), Type.Literal('false')]),
      ),
      minimum_string_length: Type.Optional(Type.String()),
      strings_to_ignore: Type.Optional(Type.Array(Type.String(), { minItems: 0, maxItems: 1000 })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
