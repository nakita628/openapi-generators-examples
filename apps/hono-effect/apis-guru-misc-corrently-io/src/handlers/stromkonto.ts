import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const stromkontoHandler = new Hono()
  .get(
    '/stromkonto/balances',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stromkonto/choices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stromkonto/login',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stromkonto/prepareTransaction',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.optionalKey(
            Schema.String.annotate({ description: 'Stromkonto account address of sender' }),
          ),
          signature: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Signature per Stromkonto setting (might be simple email confirmation link)',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({ description: 'Stromkonto account address of reciever' }),
          ),
          value: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Amount to transfer (in Watthours for electricity, or pcs for trees)',
            }),
          ),
          variation: Schema.optionalKey(
            Schema.Literals(['gsb', 'erzeugung', 'eigenstrom', 'co2', 'baeume']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stromkonto/register',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String),
          first_name: Schema.optionalKey(Schema.String),
          last_name: Schema.optionalKey(Schema.String),
          zipcode: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
