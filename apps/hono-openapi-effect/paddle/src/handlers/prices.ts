import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  RequestIdSchema,
  MetaSchema,
  ErrorResponseSchema,
  StatusQuerySchema,
  PaginatedMetaSchema,
  DurationIntervalSchema,
  PriceSchema,
  PriceCreateSchema,
  PriceListIncludeEnumSchema,
  CatalogTypeQueryEnumSchema,
  PriceIncludesSchema,
  PriceIncludeEnumSchema,
  PriceWithProductCollectionIncludesSchema,
  PriceUpdateSchema,
} from '../components'

export const pricesHandler = new Hono()
  .get(
    '/prices',
    describeRoute({
      operationId: 'list-prices',
      summary: 'List prices',
      description:
        'Returns a paginated list of prices. Use the query parameters to page through results.\n\nBy default, Paddle returns prices that are `active`. Use the `status` query parameter to return prices that are archived.\n\nUse the `include` parameter to include the related product entity in the response.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(PriceIncludesSchema),
                    meta: PaginatedMetaSchema,
                  }),
                ),
              ),
              examples: {
                'List prices (200)': {
                  summary: 'List prices (200)',
                  value: {
                    data: [
                      {
                        id: 'pri_01h1vjg3sqjj1y9tvazkdqe5vt',
                        product_id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                        type: 'standard',
                        description: 'Annual',
                        name: 'Annual (recurring addon)',
                        billing_cycle: { interval: 'year', frequency: 1 },
                        trial_period: null,
                        tax_mode: 'account_setting',
                        unit_price: { amount: '100000', currency_code: 'USD' },
                        unit_price_overrides: [],
                        custom_data: null,
                        status: 'active',
                        quantity: { minimum: 1, maximum: 1 },
                        import_meta: null,
                        created_at: '2023-06-01T13:31:34.071379Z',
                        updated_at: '2024-04-05T14:33:40.972651Z',
                      },
                      {
                        id: 'pri_01h1vjfevh5etwq3rb416a23h2',
                        product_id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                        type: 'standard',
                        description: 'Monthly',
                        name: 'Monthly (recurring addon)',
                        billing_cycle: { interval: 'month', frequency: 1 },
                        trial_period: null,
                        tax_mode: 'account_setting',
                        unit_price: { amount: '10000', currency_code: 'USD' },
                        unit_price_overrides: [],
                        custom_data: null,
                        status: 'active',
                        quantity: { minimum: 1, maximum: 100 },
                        import_meta: null,
                        created_at: '2023-06-01T13:31:12.625056Z',
                        updated_at: '2024-04-09T07:23:00.907834Z',
                      },
                      {
                        id: 'pri_01gvne87kv8vbqa9jkfbmgtsed',
                        product_id: 'pro_01gsz4vmqbjk3x4vvtafffd540',
                        type: 'standard',
                        description: 'Monthly',
                        name: 'Monthly (per seat)',
                        billing_cycle: { interval: 'month', frequency: 1 },
                        trial_period: null,
                        tax_mode: 'account_setting',
                        unit_price: { amount: '5000', currency_code: 'USD' },
                        unit_price_overrides: [],
                        custom_data: null,
                        status: 'active',
                        quantity: { minimum: 1, maximum: 100 },
                        import_meta: null,
                        created_at: '2023-03-16T14:47:43.995985Z',
                        updated_at: '2024-04-09T07:29:19.91977Z',
                      },
                      {
                        id: 'pri_01gsz98e27ak2tyhexptwc58yk',
                        product_id: 'pro_01gsz97mq9pa4fkyy0wqenepkz',
                        type: 'standard',
                        description: 'One-time addon',
                        name: 'One-time addon',
                        billing_cycle: null,
                        trial_period: null,
                        tax_mode: 'account_setting',
                        unit_price: { amount: '19900', currency_code: 'USD' },
                        unit_price_overrides: [],
                        custom_data: null,
                        status: 'active',
                        quantity: { minimum: 1, maximum: 1 },
                        import_meta: null,
                        created_at: '2023-02-23T14:01:28.391712Z',
                        updated_at: '2024-04-09T07:23:10.921392Z',
                      },
                      {
                        id: 'pri_01gsz96z29d88jrmsf2ztbfgjg',
                        product_id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                        type: 'standard',
                        description: 'Annual (recurring addon)',
                        name: 'Annual (recurring addon)',
                        billing_cycle: { interval: 'year', frequency: 1 },
                        trial_period: null,
                        tax_mode: 'account_setting',
                        unit_price: { amount: '300000', currency_code: 'USD' },
                        unit_price_overrides: [],
                        custom_data: null,
                        status: 'active',
                        quantity: { minimum: 1, maximum: 1 },
                        import_meta: null,
                        created_at: '2023-02-23T14:00:40.265185Z',
                        updated_at: '2024-03-25T14:31:18.587603Z',
                      },
                      {
                        id: 'pri_01gsz95g2zrkagg294kpstx54r',
                        product_id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                        type: 'standard',
                        description: 'Monthly (recurring addon)',
                        name: 'Monthly (recurring addon)',
                        billing_cycle: { interval: 'month', frequency: 1 },
                        trial_period: null,
                        tax_mode: 'account_setting',
                        unit_price: { amount: '25000', currency_code: 'USD' },
                        unit_price_overrides: [],
                        custom_data: null,
                        status: 'active',
                        quantity: { minimum: 1, maximum: 1 },
                        import_meta: null,
                        created_at: '2023-02-23T13:59:52.159927Z',
                        updated_at: '2024-04-09T07:27:48.018296Z',
                      },
                      {
                        id: 'pri_01gsz91wy9k1yn7kx82aafwvea',
                        product_id: 'pro_01gsz4vmqbjk3x4vvtafffd540',
                        type: 'standard',
                        description: 'Annual',
                        name: 'Annual (per seat)',
                        billing_cycle: { interval: 'year', frequency: 1 },
                        trial_period: null,
                        tax_mode: 'account_setting',
                        unit_price: { amount: '50000', currency_code: 'USD' },
                        unit_price_overrides: [],
                        custom_data: null,
                        status: 'active',
                        quantity: { minimum: 1, maximum: 100 },
                        import_meta: null,
                        created_at: '2023-02-23T13:57:54.249913Z',
                        updated_at: '2024-04-05T14:32:00.471447Z',
                      },
                      {
                        id: 'pri_01gsz8z1q1n00f12qt82y31smh',
                        product_id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                        type: 'standard',
                        description: 'Annual',
                        name: 'Annual (per seat)',
                        billing_cycle: { interval: 'year', frequency: 1 },
                        trial_period: null,
                        tax_mode: 'account_setting',
                        unit_price: { amount: '30000', currency_code: 'USD' },
                        unit_price_overrides: [],
                        custom_data: null,
                        status: 'active',
                        quantity: { minimum: 1, maximum: 999 },
                        import_meta: null,
                        created_at: '2023-02-23T13:56:20.833019Z',
                        updated_at: '2024-04-11T13:47:49.566301Z',
                      },
                      {
                        id: 'pri_01gsz8x8sawmvhz1pv30nge1ke',
                        product_id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                        type: 'standard',
                        description: 'Monthly',
                        name: 'Monthly (per seat)',
                        billing_cycle: { interval: 'month', frequency: 1 },
                        trial_period: null,
                        tax_mode: 'account_setting',
                        unit_price: { amount: '3000', currency_code: 'USD' },
                        unit_price_overrides: [],
                        custom_data: null,
                        status: 'active',
                        quantity: { minimum: 1, maximum: 999 },
                        import_meta: null,
                        created_at: '2023-02-23T13:55:22.538367Z',
                        updated_at: '2024-04-11T13:54:52.254748Z',
                      },
                      {
                        id: 'pri_01gsz8s48pyr4mbhvv2xfggesg',
                        product_id: 'pro_01gsz4s0w61y0pp88528f1wvvb',
                        type: 'standard',
                        description: 'Annual',
                        name: 'Annual (per seat)',
                        billing_cycle: { interval: 'year', frequency: 1 },
                        trial_period: null,
                        tax_mode: 'account_setting',
                        unit_price: { amount: '10000', currency_code: 'USD' },
                        unit_price_overrides: [],
                        custom_data: null,
                        status: 'active',
                        quantity: { minimum: 1, maximum: 100 },
                        import_meta: null,
                        created_at: '2023-02-23T13:53:06.838342Z',
                        updated_at: '2024-04-09T07:24:33.205169Z',
                      },
                      {
                        id: 'pri_01gsz8ntc6z7npqqp6j4ys0w1w',
                        product_id: 'pro_01gsz4s0w61y0pp88528f1wvvb',
                        type: 'standard',
                        description: 'Monthly',
                        name: 'Monthly (per seat)',
                        billing_cycle: { interval: 'month', frequency: 1 },
                        trial_period: null,
                        tax_mode: 'account_setting',
                        unit_price: { amount: '1000', currency_code: 'USD' },
                        unit_price_overrides: [],
                        custom_data: null,
                        status: 'active',
                        quantity: { minimum: 1, maximum: 100 },
                        import_meta: null,
                        created_at: '2023-02-23T13:51:18.406674Z',
                        updated_at: '2024-04-05T14:29:40.000454Z',
                      },
                    ],
                    meta: {
                      request_id: 'f44951b7-d24c-42cd-9477-57e659822674',
                      pagination: {
                        per_page: 50,
                        next: 'https://api.paddle.com/prices?after=pri_01gsz8ntc6z7npqqp6j4ys0w1w',
                        has_more: false,
                        estimated_total: 1,
                      },
                    },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Prices'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/prices/list-prices',
        description: 'List prices',
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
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
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(PriceListIncludeEnumSchema)),
            ),
          ),
          order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
          product_id: Schema.optionalKey(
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
          status: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(StatusQuerySchema)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['active']))),
          recurring: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'billing_cycle.interval': Schema.optionalKey(DurationIntervalSchema),
          'billing_cycle.frequency': Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          type: Schema.optionalKey(CatalogTypeQueryEnumSchema),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prices',
    describeRoute({
      operationId: 'create-price',
      summary: 'Create a price',
      description:
        "Creates a new price.\n\nPrices describe how you charge for products. You must include a `product_id` in your request to relate this price to a product.\n\nIf you omit the `quantity` object, Paddle automatically sets a minimum of `1` and a maximum of `100` for you. This means the most units that a customer can buy is 100. Set a quantity if you'd like to offer a different amount.\n\nIf successful, your response includes a copy of the new price entity.",
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: PriceSchema, meta: MetaSchema })),
              ),
              examples: {
                'Create a price with a paid trial (201)': {
                  summary: 'Create a price with a paid trial (201)',
                  value: {
                    data: {
                      id: 'pri_01hv0vax6rv18t4tamj848ne4d',
                      product_id: 'pro_01htz88xpr0mm7b3ta2pjkr7w2',
                      type: 'standard',
                      description: 'Monthly (per seat) with 14 day paid trial',
                      name: 'Monthly (per seat)',
                      billing_cycle: { interval: 'month', frequency: 1 },
                      trial_period: {
                        interval: 'day',
                        frequency: 14,
                        requires_payment_method: true,
                        unit_price: { amount: '100', currency_code: 'USD' },
                      },
                      tax_mode: 'account_setting',
                      unit_price: { amount: '500', currency_code: 'USD' },
                      unit_price_overrides: [],
                      custom_data: null,
                      status: 'active',
                      quantity: { minimum: 1, maximum: 100 },
                      import_meta: null,
                      created_at: '2024-04-09T07:14:38.424504286Z',
                      updated_at: '2024-04-09T07:14:38.424504359Z',
                    },
                    meta: { request_id: '9e7f51e8-838b-4b2c-b0fa-d52d0593354c' },
                  },
                },
                'Create a price (201)': {
                  summary: 'Create a price (201)',
                  value: {
                    data: {
                      id: 'pri_01hv0vax6rv18t4tamj848ne4d',
                      product_id: 'pro_01htz88xpr0mm7b3ta2pjkr7w2',
                      type: 'standard',
                      description: 'Monthly (per seat) with 14 day trial',
                      name: 'Monthly (per seat)',
                      billing_cycle: { interval: 'month', frequency: 1 },
                      trial_period: {
                        interval: 'day',
                        frequency: 14,
                        requires_payment_method: false,
                      },
                      tax_mode: 'account_setting',
                      unit_price: { amount: '500', currency_code: 'USD' },
                      unit_price_overrides: [],
                      custom_data: null,
                      status: 'active',
                      quantity: { minimum: 1, maximum: 100 },
                      import_meta: null,
                      created_at: '2024-04-09T07:14:38.424504286Z',
                      updated_at: '2024-04-09T07:14:38.424504359Z',
                    },
                    meta: { request_id: '9e7f51e8-838b-4b2c-b0fa-d52d0593354c' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Prices'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/prices/create-price',
        description: 'Create a price',
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PriceCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prices/:price_id',
    describeRoute({
      operationId: 'get-price',
      summary: 'Get a price',
      description:
        'Returns a price using its ID.\n\nUse the `include` parameter to include the related product entity in the response.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: PriceWithProductCollectionIncludesSchema,
                    meta: MetaSchema,
                  }),
                ),
              ),
              examples: {
                'Get a price (200)': {
                  summary: 'Get a price (200)',
                  value: {
                    data: {
                      id: 'pri_01gsz8x8sawmvhz1pv30nge1ke',
                      product_id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                      type: 'standard',
                      description: 'Monthly',
                      name: 'Monthly (per seat)',
                      billing_cycle: { interval: 'month', frequency: 1 },
                      trial_period: null,
                      tax_mode: 'account_setting',
                      unit_price: { amount: '3000', currency_code: 'USD' },
                      unit_price_overrides: [],
                      custom_data: null,
                      status: 'active',
                      quantity: { minimum: 1, maximum: 999 },
                      import_meta: null,
                      created_at: '2023-02-23T13:55:22.538367Z',
                      updated_at: '2024-04-11T13:54:52.254748Z',
                    },
                    meta: { request_id: 'ad44ee69-87c9-4d43-9d51-6c2c701c94f6' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Prices'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/prices/get-price',
        description: 'Get a price',
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ price_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(PriceIncludeEnumSchema)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/prices/:price_id',
    describeRoute({
      operationId: 'update-price',
      summary: 'Update a price',
      description:
        'Updates a price using its ID.\n\nIf successful, your response includes a copy of the updated price entity.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: PriceSchema, meta: MetaSchema })),
              ),
              examples: {
                'Update a price (200)': {
                  summary: 'Update a price (200)',
                  value: {
                    data: {
                      id: 'pri_01hv0vax6rv18t4tamj848ne4d',
                      product_id: 'pro_01htz88xpr0mm7b3ta2pjkr7w2',
                      type: 'standard',
                      description: 'Monthly (per seat) with 14 day trial',
                      name: 'Monthly (per seat)',
                      billing_cycle: { interval: 'month', frequency: 1 },
                      trial_period: {
                        interval: 'day',
                        frequency: 14,
                        requires_payment_method: false,
                      },
                      tax_mode: 'account_setting',
                      unit_price: { amount: '500', currency_code: 'USD' },
                      unit_price_overrides: [
                        {
                          country_codes: ['IE', 'FR', 'DE'],
                          unit_price: { amount: '700', currency_code: 'EUR' },
                        },
                        {
                          country_codes: ['GB'],
                          unit_price: { amount: '600', currency_code: 'GBP' },
                        },
                      ],
                      custom_data: null,
                      status: 'active',
                      quantity: { minimum: 1, maximum: 100 },
                      import_meta: null,
                      created_at: '2024-04-09T07:14:38.424504Z',
                      updated_at: '2024-04-09T07:15:53.950721Z',
                    },
                    meta: { request_id: 'ceb43bdd-c373-4893-952a-ed4f7ad4f2c8' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Prices'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/prices/update-price',
        description: 'Update a price',
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ price_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PriceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
