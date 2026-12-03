import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const meteringHandler = new Hono()
  .get(
    '/metering/reading',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metering/reading',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '1.8.0': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Meter Reading (prefered in Wh)',
            }),
          ),
          account: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Stromkonto account (address) associated with this metering.',
            }),
          ),
          energy: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Alias for 1.8.0' }),
          ),
          secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Some private password you might choose on first update. However you need to use the same secret on every further posts.',
            }),
          ),
          value: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Alias for 1.8.0' }),
          ),
          zip: Schema.optionalKey(
            Schema.String.annotate({ description: 'Zipcode (Postleitzahl) of metered location' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
