import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const routingNumbersHandler = new Hono().get(
  '/routing_numbers',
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
        routing_number: Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 9, {
            expected: 'a string of 9 characters',
          }),
        ).annotate({ description: 'Filter financial institutions by routing number.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
