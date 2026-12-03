import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CollectionTypeSchema } from '../components'

export const librariesHandler = new Hono().get(
  '/Libraries/AvailableOptions',
  sValidator(
    'query',
    v.object({
      libraryContentType: v.optional(CollectionTypeSchema),
      isNewLibrary: v.optional(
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
