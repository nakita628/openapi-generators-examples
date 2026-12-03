import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DogSchema, CatSchema, Object1Schema, Object2Schema } from '../components'

export const nestedOneOfObjectWithNestedOneOfHandler = new Hono().patch(
  '/nested-one-of-object-with-nested-one-of',
  describeRoute({
    summary: 'oneOf request with a nested oneOf, and embedded discriminator',
    responses: { '200': { description: 'OK' } },
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          config: Schema.optionalKey(
            Schema.Union([Object1Schema, Object2Schema, Schema.Union([CatSchema, DogSchema])]),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['config'].includes(key))),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
