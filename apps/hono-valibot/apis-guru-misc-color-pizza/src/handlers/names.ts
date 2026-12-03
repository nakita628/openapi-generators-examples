import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PossibleListsSchema } from '../components'

export const namesHandler = new Hono().get(
  '/names/',
  sValidator('query', v.object({ name: v.string(), list: v.optional(PossibleListsSchema) })),
  (c) => { throw new Error('Not implemented') },
)
