import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const chargersHandler = new Hono()
  .get(
    '/chargers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'field[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['chargeState', 'location']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chargers/:chargerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chargerId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chargers/:chargerId/charging',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chargerId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['START', 'STOP']).annotate({
            description: 'Charging action to perform',
            jsonSchemaExamples: ['START'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
