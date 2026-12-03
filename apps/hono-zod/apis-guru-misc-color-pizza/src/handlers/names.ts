import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PossibleListsSchema } from '../components'

export const namesHandler = new Hono().get(
  '/names/',
  sValidator('query', z.object({ name: z.string(), list: PossibleListsSchema.exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
