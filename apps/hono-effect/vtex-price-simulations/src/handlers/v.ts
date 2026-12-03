import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const vHandler = new Hono()
  .post(
    '/_v/custom-prices/rules',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: "User's email",
          }),
          orderType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Order type',
          }),
          pricetable: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Name of the Price Table associated with the scenario',
          }),
          state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Delivery location',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/custom-prices/rules/:priceAssociationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceAssociationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_v/custom-prices/rules/:priceAssociationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceAssociationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderType: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('orderType')),
          ).annotate({ description: 'Order type' }),
          pricetable: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('pricetable1')),
          ).annotate({ description: 'Name of the Price Table associated with the scenario' }),
          state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('RR'))).annotate({
            description: 'Delivery location',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_v/custom-prices/rules/:priceAssociationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceAssociationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/custom-prices/session/schema',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_v/custom-prices/session/schema',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.Array(
            Schema.Struct({
              name: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('orderType')),
              ).annotate({ description: 'Criteria name' }),
              type: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('string')),
              ).annotate({ description: 'Criteria type' }),
            }).pipe(
              Schema.withDecodingDefault(Effect.succeed({ name: 'orderType', type: 'string' })),
            ),
          )
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed([
                  { name: 'orderType', type: 'string' },
                  { name: 'state', type: 'string' },
                ]),
              ),
            )
            .annotate({ description: 'Order Configuration criteria' }),
          useEmail: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: "If the custom price should use the user's e-mail to validate it",
          }),
        }).pipe(
          Schema.withDecodingDefault(
            Effect.succeed({
              fields: [
                { name: 'orderType', type: 'string' },
                { name: 'state', type: 'string' },
              ],
              useEmail: true,
            }),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
