import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const topicHandler = new Hono().get(
  '/topic/:topic_name',
  tbValidator('param', Type.Object({ topic_name: Type.String() })),
  tbValidator(
    'query',
    Type.Object({
      message: Type.Optional(Type.String()),
      base64_message: Type.Optional(Type.String()),
    }),
  ),
  tbValidator('header', Type.Object({ authorization: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
