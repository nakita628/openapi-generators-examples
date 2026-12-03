import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const applyYaraRulesHandler = new Hono().post(
  '/apply-yara-rules',
  sValidator(
    'form',
    v.object({
      file: v.pipe(v.file(), v.description('file')),
      is_unpacking_required: v.optional(v.picklist(['true', 'false'])),
      rules: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.description('Rule as BASE-64 encoded string'))),
        v.minLength(1),
        v.maxLength(10),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
