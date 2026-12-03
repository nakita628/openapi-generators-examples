import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GetBlockRequestSchema } from '../components'

export const getBlockHandler = new Hono().post(
  '/getBlock',
  tbValidator(
    'header',
    Type.Object({ authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }) }),
  ),
  tbValidator('json', GetBlockRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
