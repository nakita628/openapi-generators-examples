import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isLessThanOrEqualToBigInt(100n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(50n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          modifiedSince: Schema.optionalKey(Schema.String),
          createdSince: Schema.optionalKey(Schema.String),
          isDeleted: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deletedAt: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
              jsonSchemaExamples: ['2017-05-12T12:30:00Z'],
            }),
          ),
          id: Schema.String.annotate({
            description: 'Unique Category ID as saved in the shop\n',
            jsonSchemaExamples: ['CAT123'],
          }),
          isDeleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "category deleted from the shop's database",
              jsonSchemaExamples: [true],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
              jsonSchemaExamples: ['Electronics'],
            }),
          ),
          updateEnabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Facilitate to update the existing category in the same request (updateEnabled = true)',
            jsonSchemaExamples: [false],
          }),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL to the category',
              jsonSchemaExamples: ['http://mydomain.com/category/electronics'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories/batch',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categories: Schema.Array(
            Schema.Struct({
              deletedAt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
                  jsonSchemaExamples: ['2017-05-12T12:30:00Z'],
                }),
              ),
              id: Schema.String.annotate({
                description: 'Unique Category ID as saved in the shop\n',
                jsonSchemaExamples: ['CAT123'],
              }),
              isDeleted: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "category deleted from the shop's database",
                  jsonSchemaExamples: [true],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
                  jsonSchemaExamples: ['Electronics'],
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'URL to the category',
                  jsonSchemaExamples: ['http://mydomain.com/category/electronics'],
                }),
              ),
            }),
          ).annotate({ description: 'array of categories objects' }),
          updateEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Facilitate to update the existing categories in the same request (updateEnabled = true)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
