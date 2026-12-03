import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const latestpostsHandler = new Hono().get(
  '/latestposts/:topic_slug',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        topic_slug: Schema.String.annotate({ jsonSchemaExamples: ['artificial-intelligence'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
