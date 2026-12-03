import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PossibleListsSchema } from '../components'

export const namesHandler = new Hono().get(
  '/names/',
  sValidator('query', type({ name: 'string', 'list?': PossibleListsSchema })),
  (c) => { throw new Error('Not implemented') },
)
