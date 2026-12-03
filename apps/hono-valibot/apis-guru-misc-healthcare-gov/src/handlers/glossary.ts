import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const glossaryHandler = new Hono().get(
  '/glossary/:pageName:mediaTypeExtension',
  sValidator('param', v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
