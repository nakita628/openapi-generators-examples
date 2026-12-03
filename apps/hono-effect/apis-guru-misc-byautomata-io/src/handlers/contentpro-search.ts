import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const contentproSearchHandler = new Hono().get(
  '/contentpro-search',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        terms: Schema.StructWithRest(
          Schema.Struct({
            link: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['terms'].every((key) => key in input))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
