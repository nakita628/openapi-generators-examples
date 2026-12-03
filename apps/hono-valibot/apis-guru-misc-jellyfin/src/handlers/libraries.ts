import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const librariesHandler = new Hono().get(
  '/Libraries/AvailableOptions',
  sValidator(
    'query',
    v.partial(
      v.object({
        libraryContentType: v.pipe(v.nullable(v.string()), v.description('Library content type.')),
        isNewLibrary: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether this is a new library.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
