import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ProductSearchSchema } from '../components'

export const productSearchHandler = new Hono().get(
  '/product_search/:facets',
  describeRoute({
    description: 'Lists the products for a given query.',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProductSearchSchema)) },
        },
        description: 'List of products for the given query.',
      },
    },
    summary: 'Get list of products for a query',
    tags: ['Product List Page'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        facets: Schema.NullOr(Schema.String).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('/')),
        ),
      }),
    ),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        query: Schema.optionalKey(Schema.String),
        simulationBehavior: Schema.NullOr(Schema.Literals(['default', 'skip', 'only1P'])).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
        count: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(24))),
        page: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        sort: Schema.optionalKey(
          Schema.NullOr(
            Schema.Literals([
              'price:desc',
              'price:asc',
              'orders:desc',
              'name:desc',
              'name:asc',
              'release:desc',
              'discount:desc',
            ]),
          ),
        ),
        locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
        hideUnavailableItems: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
