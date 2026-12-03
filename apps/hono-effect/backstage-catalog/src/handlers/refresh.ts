import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const refreshHandler = new Hono().post(
  '/refresh',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          authorizationToken: Schema.optionalKey(Schema.String),
          entityRef: Schema.String.annotate({
            description: 'The reference to a single entity that should be refreshed',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['authorizationToken', 'entityRef'].includes(key)),
          ),
        )
        .annotate({ description: 'Options for requesting a refresh of entities in the catalog.' }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
