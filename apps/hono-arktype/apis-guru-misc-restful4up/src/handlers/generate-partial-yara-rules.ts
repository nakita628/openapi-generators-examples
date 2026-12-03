import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const generatePartialYaraRulesHandler = new Hono().post(
  '/generate-partial-yara-rules',
  sValidator(
    'form',
    type({
      file: type('File').describe('file'),
      'is_unpacking_required?': "'true' | 'false'",
      'minimum_string_length?': 'string',
      'strings_to_ignore?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('0 <= unknown[] <= 1000')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
