import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CollectionTypeSchema } from '../components'

export const librariesHandler = new Hono().get(
  '/Libraries/AvailableOptions',
  sValidator(
    'query',
    type({
      'libraryContentType?': CollectionTypeSchema,
      'isNewLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
