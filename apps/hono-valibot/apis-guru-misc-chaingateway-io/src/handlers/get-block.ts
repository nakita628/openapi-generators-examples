import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GetBlockRequestSchema } from '../components'

export const getBlockHandler = new Hono().post(
  '/getBlock',
  sValidator(
    'header',
    v.object({
      authorization: v.pipe(
        v.string(),
        v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      ),
    }),
  ),
  sValidator('json', GetBlockRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
