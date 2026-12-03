import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const generatePartialYaraRulesHandler = new Hono().post(
  '/generate-partial-yara-rules',
  sValidator(
    'form',
    v.object({
      file: v.pipe(v.file(), v.description('file')),
      is_unpacking_required: v.optional(v.picklist(['true', 'false'])),
      minimum_string_length: v.optional(v.string()),
      strings_to_ignore: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.minLength(0),
          v.maxLength(1000),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
