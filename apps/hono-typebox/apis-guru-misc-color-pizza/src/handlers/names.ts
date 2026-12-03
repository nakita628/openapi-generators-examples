import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PossibleListsSchema } from '../components'

export const namesHandler = new Hono().get(
  '/names/',
  tbValidator(
    'query',
    Type.Object({ name: Type.String(), list: Type.Optional(PossibleListsSchema) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
