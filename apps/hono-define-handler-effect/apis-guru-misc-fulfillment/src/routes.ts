import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AuthHeaderParamsSchema = Schema.String
export const ExternalSkuNameParamParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const FromDateParamParamsSchema = Schema.String
export const HydrateParamParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(Schema.Literals(['integrator', 'lineItems', 'trackingNumbers.carrier'])),
      ),
    ),
  ),
)
export const LimitParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(80)))
export const MerchantParamParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(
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
            .check(Schema.isInt()),
        ),
      ),
    ),
  ),
)
export const PageParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
export const ToDateParamParamsSchema = Schema.String
export const WarehouseParamParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(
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
            .check(Schema.isInt()),
        ),
      ),
    ),
  ),
)

export const ApiKeySecurityScheme = {
  description: '',
  in: 'header',
  name: 'x-api-key',
  type: 'apiKey',
}
export const FdcAuthSecurityScheme = {
  flows: {
    implicit: {
      authorizationUrl: 'https://api.fulfillment.com/v2/oauth/authorize',
      scopes: { oms: 'read & write access' },
    },
    password: {
      refreshUrl: 'https://api.fulfillment.com/v2/oauth/access_token',
      scopes: { oms: 'read & write access' },
      tokenUrl: 'https://api.fulfillment.com/v2/oauth/access_token',
    },
  },
  type: 'oauth2',
}

export const getAccountingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromDate: Schema.String,
      toDate: Schema.String,
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(80))),
      warehouseIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      orderIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      hydrate: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Literal('items'))),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            fees: Schema.optionalKey(
              Schema.Struct({
                box: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ).annotate({ description: '' }),
                ),
                envelope: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ).annotate({ description: '' }),
                ),
                fulfillment: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ).annotate({ description: '' }),
                ),
                insert: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ).annotate({ description: '' }),
                ),
                kitting: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ).annotate({ description: '' }),
                ),
                picking: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ).annotate({ description: '' }),
                ),
                postage: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ).annotate({ description: '' }),
                ),
                print: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ).annotate({ description: '' }),
                ),
                total: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ).annotate({ description: '' }),
                ),
              }),
            ),
            itemCount: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Total number of items accounted for',
              }),
            ),
            items: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                  ),
                  name: Schema.optionalKey(Schema.String),
                  quantity: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                  ),
                  wmsItemId: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            merchant: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the merchant' }),
                ),
              }),
            ),
            order: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'FDC order id' }),
                ),
                invoiceDate: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({
                    description: 'Date of the order when it was recorded by accounting.',
                  }),
                ),
                merchantOrderId: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Merchant order id',
                  }),
                ),
                recordedDate: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({ description: 'Date of the order when it was initially received.' }),
                ),
              }),
            ),
            warehouse: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
                ),
                shortName: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the merchant' }),
                ),
              }),
            ),
          }),
        ),
      ),
      meta: Schema.optionalKey(
        Schema.Struct({
          pagination: Schema.optionalKey(
            Schema.Struct({
              count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Count of records returned in response, this will be equal to or less then the limit parameter',
                }),
              ),
              currentPage: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Current page of the response, this will match the page parameter',
                }),
              ),
              total: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Total number of records available to request',
                }),
              ),
              totalPages: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Total number of pages available to request',
                }),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getInventoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(80))),
      merchantIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      warehouseIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      externalSkuNames: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            item: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'FDC ID for this Item',
                  }),
                ),
                skuReference: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Sku reference name for this item' }),
                ),
              }).annotate({ description: 'Item this inventory data is based on' }),
            ),
            merchant: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Merchants name for this item' }),
                ),
              }).annotate({ description: 'Merchant that owns this item' }),
            ),
            quantity: Schema.optionalKey(
              Schema.Struct({
                total: Schema.optionalKey(
                  Schema.Struct({
                    availableToPromise: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of items that are available to be used in an order',
                      }),
                    ),
                  }),
                ),
              }),
            ),
          }),
        ),
      ),
      meta: Schema.optionalKey(
        Schema.Struct({
          pagination: Schema.optionalKey(
            Schema.Struct({
              count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Count of records returned in response, this will be equal to or less then the limit parameter',
                }),
              ),
              currentPage: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Current page of the response, this will match the page parameter',
                }),
              ),
              total: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Total number of records available to request',
                }),
              ),
              totalPages: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Total number of pages available to request',
                }),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
})

export const postOauthAccessTokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        ...Schema.Struct({
          password: Schema.String.annotate({ description: '' }),
          username: Schema.String.annotate({ description: '' }),
        }).fields,
        ...Schema.Struct({
          client_id: Schema.String.annotate({ description: 'Id and secret provided by FDC' }),
          client_secret: Schema.String,
          grant_type: Schema.Literals(['password', 'refresh_token']).annotate({
            description: "Indicates how you're authenticating your request",
          }),
          scope: Schema.Literal('oms')
            .pipe(Schema.withDecodingDefault(Effect.succeed('oms')))
            .annotate({ description: 'Currently limited to Order Management System' }),
        }).fields,
      }),
      (() => {
        const M0 = Schema.Struct({
          refresh_token: Schema.String.annotate({
            description:
              'You may request future tokens with the `refresh_token` from your previous `/oauth/access_token` request',
          }),
        })
        const M1 = Schema.suspend(
          () => Paths1oauth1accessTokenPostRequestBodyContentApplication1jsonSchemaOneOf0AllOf1,
        )
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      access_token: Schema.optionalKey(Schema.String),
      expires_in: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      refresh_token: Schema.optionalKey(Schema.String),
      token_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Bearer'))),
    }),
  ),
})

export const getOrdersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromDate: Schema.String,
      toDate: Schema.String,
      merchantIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      warehouseIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(80))),
      hydrate: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['integrator', 'lineItems', 'trackingNumbers.carrier'])),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Paths1ordersPostResponses201ContentApplication1jsonSchema,
      (() => {
        const M0 = Paths1ordersPostResponses201ContentApplication1jsonSchema
        const M1 = Schema.Struct({
          integrator: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          lineItems: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                inventoryDetails: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      expirationDate: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ),
                      ),
                      lotNum: Schema.optionalKey(Schema.String),
                      quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      serialNum: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                lineDetails: Schema.optionalKey(
                  Schema.Struct({
                    description: Schema.optionalKey(Schema.String),
                    externalSku: Schema.optionalKey(Schema.String),
                    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    name: Schema.optionalKey(Schema.String),
                    totalQuantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
                requestedSkuData: Schema.optionalKey(
                  Schema.Struct({
                    declaredValue: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^[0-9.]+$/)),
                    ),
                    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    sku: Schema.optionalKey(Schema.String),
                  }),
                ),
              }).annotate({ description: '' }),
            ),
          ),
          trackingNumbers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                carrier: Schema.optionalKey(
                  Schema.Struct({
                    canReprintPostage: Schema.optionalKey(Schema.Boolean),
                    enabled: Schema.optionalKey(Schema.Boolean),
                    id: Schema.Number.check(Schema.isInt()),
                    includePeripherals: Schema.optionalKey(Schema.Boolean),
                    internalRatesOnly: Schema.optionalKey(Schema.Boolean),
                    name: Schema.String,
                    requiresDimensions: Schema.optionalKey(Schema.Boolean),
                    symbol: Schema.String,
                  }),
                ),
              }),
            ),
          ),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })().annotate({
        description:
          'Requires hydrate to be set in the request and the corresponding node will be filled.',
      }),
    ]).annotate({ description: 'Standard Order Response or a Hydrated Response' }),
  ),
})

export const postOrdersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      integrator: Schema.optionalKey(
        Schema.Literals([
          '1ShoppingCart',
          '3dCart',
          'AdobeBC',
          'AmazonAU',
          'AmazonEU',
          'AmazonNA',
          'BigCommerce',
          'BrandBoom',
          'BrightPearl',
          'BuyGoods',
          'Celery',
          'ChannelAdvisor',
          'Clickbank',
          'CommerceHub',
          'Custom',
          'Demandware',
          'Ebay',
          'Ecwid',
          'Etsy',
          'FoxyCart',
          'Goodsie',
          'Infusionsoft',
          'Konnektive',
          'LimeLight',
          'Linio',
          'Linnworks',
          'Magento',
          'Netsuite',
          'NewEgg',
          'Nexternal',
          'NuOrder',
          'Opencart',
          'OrderWave',
          'osCommerce1',
          'Overstock',
          'PayPal',
          'PrestaShop',
          'Pricefalls',
          'Quickbooks',
          'Rakuten',
          'Sears',
          'Sellbrite',
          'SellerCloud',
          'Shipstation',
          'Shopify',
          'Skubana',
          'SolidCommerce',
          'SparkPay',
          'SpreeCommerce',
          'spsCommerce',
          'StitchLabs',
          'StoneEdge',
          'TradeGecko',
          'UltraCart',
          'Volusion',
          'VTEX',
          'Walmart',
          'WooCommerce',
          'Yahoo',
        ]).annotate({
          description:
            'Use of this property requires special permission and must be discussed with your account executive; values are restricted while custom values need to be accepted by your AE.',
        }),
      ),
      items: Schema.Array(
        Schema.Struct({
          declaredValue: Schema.String.check(Schema.isPattern(/^[0-9.]+$/)).annotate({
            description:
              'Using USD, a per unit value of a single SKU. If your declaring a kit this is the sum total for a single kit. In both scenarios we will multiply the `declaredValue` against the `quantity` for customs declaration.',
            jsonSchemaExamples: ['129.99'],
          }),
          quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          sku: Schema.String,
        }),
      ),
      merchantId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Necessary if you have a multitenancy account, otherwise we will associate the order with your account',
        }),
      ),
      merchantOrderId: Schema.String.annotate({
        description: 'Unique ID provided by the merchant',
      }),
      notes: Schema.optionalKey(Schema.String),
      recipient: Schema.Struct({
        address1: Schema.String.annotate({ description: 'Address Line 1' }),
        address2: Schema.optionalKey(Schema.String.annotate({ description: 'Address Line 2' })),
        addressLocality: Schema.String.annotate({ description: 'City' }),
        addressRegion: Schema.String.annotate({ description: 'Province / State' }),
        companyName: Schema.optionalKey(Schema.String),
        country: Schema.String.annotate({
          description: 'Country, for best results please provide the two character ISO code',
        }),
        email: Schema.String.annotate({
          description: 'Email, required for international shipments',
        }),
        firstName: Schema.String,
        lastName: Schema.String,
        phone: Schema.String.annotate({
          description: 'Phone number, required for international shipments',
        }),
        postalCode: Schema.optionalKey(
          Schema.String.annotate({ description: 'Postal Code / Zip' }),
        ),
      }),
      shippingMethod: Schema.String.annotate({
        description: 'Custom for you, it will be mapped to an actual method within the OMS UI',
        jsonSchemaExamples: ['Ground'],
      }),
      warehouse: Schema.optionalKey(
        Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }).annotate({
          description:
            'We automatically select a warehouse based on inventory availability, requested carrier and delivery schedule, and carrier cost. You may however override this process. Because this is not recommended please inform your AE prior to using so they may enable this feature.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      currentStatus: Schema.Struct({
        createdBy: Schema.optionalKey(
          Schema.suspend(
            () =>
              Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
          ),
        ),
        date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'DateTime of Status Event' }),
        ),
        id: Schema.Number.check(Schema.isInt()),
        reason: Schema.optionalKey(
          Schema.String.annotate({ description: 'Explanation for status' }),
        ),
        status: Schema.optionalKey(
          Schema.Struct({
            actionRequiredBy: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Human readable description of responsible party to resolve the issue',
                  }),
                ),
              }).annotate({ description: 'Responsibility for resolving this issue' }),
            ),
            code: Schema.String.check(Schema.isPattern(/^\d{6}$/)).annotate({
              description: 'Code, see [status codes](#section/Getting-Started/Status-Codes)',
            }),
            detail: Schema.optionalKey(Schema.String),
            detailCode: Schema.String.check(Schema.isPattern(/^\d{2}$/)),
            id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Depricated, use code instead',
              }),
            ),
            isClosed: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Depricated, does this status event close the order',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Depricated, use stage/state instead' }),
            ),
            reason: Schema.optionalKey(Schema.String.annotate({ description: 'Depricated' })),
            stage: Schema.Struct({
              code: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
            }),
            state: Schema.Struct({
              code: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
            }),
          }),
        ),
      }),
      departDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'DateTime order departed an FDC warehouse' }),
      ),
      dispatchDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'DateTime order was dispatched for fulfillment by FDC' }),
      ),
      id: Schema.Number.check(Schema.isInt()).annotate({ description: 'FDC ID for this order' }),
      merchant: Schema.Struct({
        id: Schema.Number.check(Schema.isInt()),
        name: Schema.String.annotate({ description: 'Merchant Company Name' }),
      }),
      merchantOrderId: Schema.String.annotate({ description: 'Merchant provided ID' }),
      merchantShippingMethod: Schema.String.annotate({ description: 'Requested ship method' }),
      originalConsignee: Schema.Struct({
        address1: Schema.String,
        address2: Schema.optionalKey(Schema.String),
        addressLocality: Schema.String.annotate({ description: 'City' }),
        addressRegion: Schema.String.annotate({ description: 'Province / State' }),
        companyName: Schema.optionalKey(Schema.String),
        country: Schema.String.annotate({
          description: 'Ideally provide the two character ISO code',
        }),
        email: Schema.optionalKey(Schema.String),
        firstName: Schema.String,
        id: Schema.Number.check(Schema.isInt()),
        iso: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            iso2: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[A-Z]{2}/)).annotate({
                description: 'Two character ISO code',
              }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Country Name' })),
          }),
        ),
        lastName: Schema.String,
        phone: Schema.optionalKey(Schema.String),
        postalCode: Schema.String.annotate({ description: 'Postal Code / Zip' }),
        updatedAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedBy: Schema.optionalKey(
          Schema.suspend(
            () =>
              Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
          ),
        ),
      }).annotate({ description: '' }),
      parentOrder: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Reference to parent `id` if order was grouped',
            }),
          ),
        }),
      ),
      purchaseOrderNum: Schema.optionalKey(
        Schema.String.annotate({ description: 'Merchant provided PO#' }),
      ),
      recordedOn: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'DateTime order was recorded by FDC' }),
      trackingNumbers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            barcodeScanValue: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The computer readable alternative to the human readable',
                jsonSchemaDeprecated: true,
              }),
            ),
            carrier: Schema.optionalKey(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })),
            value: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The human readable tracking number recipients (consignee) expect',
              }),
            ),
          }),
        ),
      ),
      validatedConsignee: Schema.suspend(
        () => Paths1ordersPostResponses201ContentApplication1jsonSchemaPropertiesOriginalConsignee,
      ),
      warehouse: Schema.optionalKey(
        Schema.Struct({ id: Schema.Number.check(Schema.isInt()) }).annotate({ description: '' }),
      ),
    }),
  ),
})

export const getOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      merchantId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      hydrate: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['integrator', 'lineItems', 'trackingNumbers.carrier'])),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Paths1ordersGetResponses200ContentApplication1jsonSchema),
})

export const deleteOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Paths1ordersPostResponses201ContentApplication1jsonSchema),
})

export const putOrdersIdShipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      trackingNumber: Schema.String.annotate({ description: 'Tracking number of package' }),
      weightOverride: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ description: 'Override predicted weight of package' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Paths1ordersPostResponses201ContentApplication1jsonSchema),
})

export const putOrdersIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      reason: Schema.String.annotate({ description: 'Human-readable description' }),
      status: Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^\d{6}$/)) }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Paths1ordersPostResponses201ContentApplication1jsonSchema),
})

export const getReturnsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromDate: Schema.String,
      toDate: Schema.String,
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(80))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            comments: Schema.optionalKey(Schema.NullOr(Schema.String)),
            createdAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            createdBy: Schema.suspend(
              () =>
                Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
            ),
            id: Schema.Number.check(Schema.isInt()),
            order: Schema.optionalKey(
              Schema.NullOr(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  merchantId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  merchantOrderId: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            reason: Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              title: Schema.String,
            }),
            returnedBy: Schema.optionalKey(Schema.String),
            rmaItems: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  comments: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  item: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      sku: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  nonRestockedReason: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Struct({
                        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        title: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  quantityExpected: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())),
                  ),
                  quantityRestocked: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  quantityReturned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  quantityShipped: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
            ),
            rmaNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
            status: Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              title: Schema.String,
            }),
            updatedAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            updatedBy: Schema.Struct({ id: Schema.Number.check(Schema.isInt()) }),
          }),
        ),
      ),
      meta: Schema.optionalKey(
        Schema.Struct({
          pagination: Schema.optionalKey(
            Schema.Struct({
              count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Count of records returned in response, this will be equal to or less then the limit parameter',
                }),
              ),
              currentPage: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Current page of the response, this will match the page parameter',
                }),
              ),
              total: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Total number of records available to request',
                }),
              ),
              totalPages: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Total number of pages available to request',
                }),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
})

export const putReturnsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.Array(
        Schema.Struct({
          quantityExpected: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
          ).annotate({ jsonSchemaExamples: [1] }),
          sku: Schema.String,
        }),
      ),
      merchantOrderId: Schema.optionalKey(Schema.String),
      recipient: Schema.suspend(
        () => Paths1ordersPostRequestBodyContentApplication1jsonSchemaPropertiesRecipient,
      ),
      rmaNumber: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        items: Schema.Array(
          Schema.Struct({
            quantityExpected: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
            ).annotate({ jsonSchemaExamples: [1] }),
            sku: Schema.String,
          }),
        ),
        merchantOrderId: Schema.optionalKey(Schema.String),
        recipient: Schema.Struct({
          address1: Schema.String,
          address2: Schema.optionalKey(Schema.String),
          addressLocality: Schema.String.annotate({ description: 'City' }),
          addressRegion: Schema.String.annotate({ description: 'Province / State' }),
          companyName: Schema.optionalKey(Schema.String),
          country: Schema.String.annotate({
            description: 'Ideally provide the two character ISO code',
          }),
          email: Schema.optionalKey(Schema.String),
          firstName: Schema.String,
          id: Schema.Number.check(Schema.isInt()),
          iso: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              iso2: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/[A-Z]{2}/)).annotate({
                  description: 'Two character ISO code',
                }),
              ),
              name: Schema.optionalKey(Schema.String.annotate({ description: 'Country Name' })),
            }),
          ),
          lastName: Schema.String,
          phone: Schema.optionalKey(Schema.String),
          postalCode: Schema.String.annotate({ description: 'Postal Code / Zip' }),
          updatedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedBy: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
            ),
          ),
        }).annotate({ description: '' }),
        rmaNumber: Schema.String,
      }),
      Paths1returnsPutResponses201ContentApplication1jsonSchema,
    ]),
  ),
})

export const getTrackHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ trackingNumber: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      destination: Schema.optionalKey(
        Schema.suspend(
          () => Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOrigin,
        ),
      ),
      fdcOrderId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      firstCheckedDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      firstTransitEvent: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      lastCheckedDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      lastUpdatedDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      origin: Schema.optionalKey(
        Schema.Struct({
          bbox: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          centerline: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOriginPropertiesGeometry,
            ),
          ),
          geometry: Schema.Struct({
            coordinates: Schema.Union([
              Schema.Array(
                Schema.suspend(
                  () =>
                    Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOriginPropertiesGeometryPropertiesCoordinatesOneOf1,
                ),
              ),
              Schema.Array(Schema.Number),
            ]),
            type: Schema.Literals([
              'Point',
              'LineString',
              'Polygon',
              'MultiPoint',
              'MultiLineString',
              'MultiPolygon',
            ]).annotate({ description: 'the geometry type', jsonSchemaExamples: ['Point'] }),
          }).annotate({
            description: 'GeoJSon geometry',
            jsonSchemaExternalDocs: {
              url: 'http://geojson.org/geojson-spec.html#geometry-objects',
            },
          }),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          properties: Schema.Struct({ name: Schema.optionalKey(Schema.String) }),
          title: Schema.optionalKey(Schema.String),
          type: Schema.Literal('Feature').annotate({ jsonSchemaExamples: ['Feature'] }),
        }).annotate({
          description: 'GeoJSon Feature',
          jsonSchemaExternalDocs: { url: 'https://tools.ietf.org/html/rfc7946#section-3.2' },
        }),
      ),
      status: Schema.optionalKey(Schema.String),
      statusCategoryCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      statusDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      statusMessage: Schema.optionalKey(Schema.String),
      trackedEvents: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            eventCategory: Schema.optionalKey(Schema.String),
            eventCategoryCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            eventDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            eventLocation: Schema.optionalKey(
              Schema.suspend(
                () => Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOrigin,
              ),
            ),
            eventSource: Schema.optionalKey(
              Schema.Literals(['carrier', 'internal']).annotate({
                jsonSchemaExamples: ['carrier'],
              }),
            ),
            eventStatus: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      trackingNumber: Schema.optionalKey(
        Schema.Struct({
          barcodeScanValue: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The computer readable alternative to the human readable',
              jsonSchemaDeprecated: true,
            }),
          ),
          carrier: Schema.optionalKey(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The human readable tracking number recipients (consignee) expect',
            }),
          ),
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const getUsersMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey: Schema.optionalKey(
        Schema.String.annotate({ description: 'Depricated', jsonSchemaDeprecated: true }),
      ),
      contactInfo: Schema.optionalKey(
        Schema.Struct({
          apiKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Depricated', jsonSchemaDeprecated: true }),
          ),
          contactInfo: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1ordersPostResponses201ContentApplication1jsonSchemaPropertiesOriginalConsignee,
            ),
          ),
          createDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          deptLeader: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
          id: Schema.Number.check(Schema.isInt()),
          merchant: Schema.optionalKey(
            Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
          ),
          name: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Boolean),
          updatedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedBy: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          username: Schema.optionalKey(Schema.String),
        }).annotate({ description: '' }),
      ),
      createDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      deptLeader: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
      id: Schema.Number.check(Schema.isInt()),
      merchant: Schema.optionalKey(
        Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      name: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.Boolean),
      updatedAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedBy: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      username: Schema.optionalKey(Schema.String),
    }).annotate({ description: '' }),
  ),
})
