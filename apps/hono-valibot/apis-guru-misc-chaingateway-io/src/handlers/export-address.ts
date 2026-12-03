import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ExportAddressRequestSchema } from '../components'

export const exportAddressHandler = new Hono().post(
  '/exportAddress',
  sValidator(
    'header',
    v.object({
      authorization: v.pipe(
        v.string(),
        v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      ),
    }),
  ),
  sValidator('json', ExportAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
