import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PostRequestSchema } from '../components'

export const topicSentimentHandler = new Hono().post(
  '/topic-sentiment',
  tbValidator(
    'query',
    Type.Object({
      domain: Type.Optional(
        Type.Union([
          Type.Literal('Ecom'),
          Type.Literal('Employee'),
          Type.Literal('Hotel'),
          Type.Literal('Restaurant'),
        ]),
      ),
    }),
  ),
  tbValidator('json', PostRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
