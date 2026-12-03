import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const applyYaraRulesHandler = new Hono().post(
  '/apply-yara-rules',
  sValidator(
    'form',
    type({
      file: type('File').describe('file'),
      'is_unpacking_required?': "'true' | 'false'",
      rules: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(type('string').describe('Rule as BASE-64 encoded string')).array()).and(
          type('1 <= unknown[] <= 10'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
