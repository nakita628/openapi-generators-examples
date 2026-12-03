import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const postVCustomPricesRulesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: "User's email",
      }),
      id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Price association ID' }),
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
})

export const getVCustomPricesRulesPriceAssociationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: "User's email",
      }),
      id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Price association ID' }),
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
})

export const putVCustomPricesRulesPriceAssociationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: "User's email",
      }),
      id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Price association ID' }),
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
})

export const deleteVCustomPricesRulesPriceAssociationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.String.pipe(
      Schema.withDecodingDefault(
        Effect.succeed(
          'Rule deleted with success: custom_prices-5dc4f3d6-dda6-11ea-835b-12d97a7637bf',
        ),
      ),
    ),
  ),
})

export const getVCustomPricesSessionSchemaHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.Array(
        Schema.Struct({
          name: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('orderType')),
          ).annotate({ description: 'Criteria name' }),
          type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('string'))).annotate({
            description: 'Criteria type',
          }),
        }).pipe(Schema.withDecodingDefault(Effect.succeed({ name: 'orderType', type: 'string' }))),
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
})

export const postVCustomPricesSessionSchemaHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.Array(
        Schema.Struct({
          name: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('orderType')),
          ).annotate({ description: 'Criteria name' }),
          type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('string'))).annotate({
            description: 'Criteria type',
          }),
        }).pipe(Schema.withDecodingDefault(Effect.succeed({ name: 'orderType', type: 'string' }))),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.Array(
        Schema.Struct({
          name: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('orderType')),
          ).annotate({ description: 'Criteria name' }),
          type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('string'))).annotate({
            description: 'Criteria type',
          }),
        }).pipe(Schema.withDecodingDefault(Effect.succeed({ name: 'orderType', type: 'string' }))),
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
})

export const postSessionsIndexHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      public: Schema.Struct({
        customSessionKeys: Schema.Struct({
          value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Order Configuration criteria',
          }),
        })
          .pipe(
            Schema.withDecodingDefault(
              Effect.succeed({ value: '{"state":"ES","orderType":"res"}' }),
            ),
          )
          .annotate({
            description: 'Contains every schema criteria. This is a serialized JSON object',
          }),
      }).annotate({ description: 'Object to register session criteria' }),
    }).annotate({ description: '' }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})
