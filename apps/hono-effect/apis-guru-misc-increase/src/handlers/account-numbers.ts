import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateAnAccountNumberParametersSchema,
  UpdateAnAccountNumberParametersSchema,
} from '../components'

export const accountNumbersHandler = new Hono()
  .get(
    '/account_numbers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
              .annotate({
                description:
                  'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
              }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'disabled', 'canceled']).annotate({
              description: 'The status to retrieve Account Numbers for.',
            }),
          ),
          account_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter Account Numbers to those belonging to the specified Account.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account_numbers',
    sValidator('json', Schema.toStandardSchemaV1(CreateAnAccountNumberParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account_numbers/:account_number_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_number_id: Schema.String.annotate({
            description: 'The identifier of the Account Number to retrieve.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account_numbers/:account_number_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_number_id: Schema.String.annotate({
            description: 'The identifier of the Account Number.',
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateAnAccountNumberParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
