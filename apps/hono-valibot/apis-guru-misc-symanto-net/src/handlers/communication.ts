import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PostRequestSchema } from '../components'

export const communicationHandler = new Hono().post(
  '/communication',
  sValidator(
    'query',
    v.object({
      all: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  sValidator('json', PostRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
