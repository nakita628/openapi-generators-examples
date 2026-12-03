import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const eventsHandler = new Hono()
  .get(
    '/events/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
              jsonSchemaExamples: [11.5],
            }),
          ),
          behaviour: Schema.Literals(['one', 'forward', 'all']).annotate({
            description:
              'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
            jsonSchemaExamples: ['all'],
          }),
          note: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A note for the event.',
              jsonSchemaExamples: ['Need more beer.'],
            }),
          ),
          repeat_interval: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The repeat interval of the event.',
              jsonSchemaExamples: [1],
            }),
          ),
          repeat_type: Schema.optionalKey(
            Schema.Literals([
              'once',
              'daily',
              'weekly',
              'fortnightly',
              'monthly',
              'yearly',
              'each weekday',
            ]).annotate({
              description: 'The repeat type of the event.',
              jsonSchemaExamples: ['weekly'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ behaviour: Schema.Literals(['one', 'forward', 'all']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
