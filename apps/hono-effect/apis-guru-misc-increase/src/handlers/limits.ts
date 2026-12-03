import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { CreateALimitParametersSchema, UpdateALimitParametersSchema } from '../components'

export const limitsHandler = new Hono()
  .get(
    '/limits',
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
          model_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'The model to retrieve limits for.' }),
          ),
          status: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'The status to retrieve limits for.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/limits',
    sValidator('json', Schema.toStandardSchemaV1(CreateALimitParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/limits/:limit_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit_id: Schema.String.annotate({
            description: 'The identifier of the Limit to retrieve.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/limits/:limit_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit_id: Schema.String.annotate({ description: 'The limit to update.' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateALimitParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
