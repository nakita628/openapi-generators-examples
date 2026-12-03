import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const analysesHandler = new Hono()
  .get(
    '/analyses/:analysis-id',
    sValidator(
      'param',
      v.object({ 'analysis-id': v.pipe(v.string(), v.regex(/[a-f0-9]+/), v.codePoints(40)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:analysis-id/alerts',
    sValidator('param', v.object({ 'analysis-id': v.string() })),
    sValidator(
      'query',
      v.object({
        'sarif-version': v.optional(v.string()),
        'excluded-files': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:project-id',
    sValidator(
      'param',
      v.object({
        'project-id': v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        commit: v.string(),
        language: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(10),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:project-id/commits/:commit-id',
    sValidator(
      'param',
      v.object({
        'project-id': v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        'commit-id': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
