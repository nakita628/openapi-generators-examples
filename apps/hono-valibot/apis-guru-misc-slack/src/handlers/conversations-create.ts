import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const conversationsCreateHandler = new Hono().post(
  '/conversations.create',
  sValidator('header', v.partial(v.object({ token: v.string() }))),
  sValidator(
    'form',
    v.partial(
      v.object({
        is_private: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Create a private channel instead of a public one'),
        ),
        name: v.pipe(v.string(), v.description('Name of the public or private channel to create')),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
