import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v2Handler = new Hono().get(
  '/v2/instagram/hashtags-cleaner',
  tbValidator('query', Type.Object({ post: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
