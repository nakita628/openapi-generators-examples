import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const librariesHandler = new Hono().get(
  '/Libraries/AvailableOptions',
  sValidator(
    'query',
    z.object({
      libraryContentType: z
        .string()
        .nullable()
        .meta({ description: 'Library content type.' })
        .exactOptional(),
      isNewLibrary: z
        .stringbool()
        .meta({ description: 'Whether this is a new library.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
