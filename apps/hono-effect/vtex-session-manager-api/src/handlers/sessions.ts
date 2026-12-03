import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreatenewsessionRequestSchema, EditsessionRequestSchema } from '../components'

export const sessionsHandler = new Hono()
  .get(
    '/sessions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.String.annotate({
            jsonSchemaExamples: ['namespace1.key1,namespace2.key2'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions',
    sValidator('json', Schema.toStandardSchemaV1(CreatenewsessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sessions',
    sValidator('json', Schema.toStandardSchemaV1(EditsessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
