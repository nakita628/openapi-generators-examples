import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  RequestIdSchema,
  MetaSchema,
  ErrorResponseSchema,
  StatusQuerySchema,
  PaginatedMetaSchema,
  ProductSchema,
  ProductCreateSchema,
  CatalogTypeQueryEnumSchema,
  ProductIncludeEnumSchema,
  TaxCategoryQueryEnumSchema,
  ProductIncludesSchema,
  ProductUpdateSchema,
} from '../components'

export const productsHandler = new Hono()
  .get(
    '/products',
    describeRoute({
      operationId: 'list-products',
      summary: 'List products',
      description:
        'Returns a paginated list of products. Use the query parameters to page through results.\n\nBy default, Paddle returns products that are `active`. Use the `status` query parameter to return products that are archived.\n\nUse the `include` parameter to include related price entities in the response.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(ProductIncludesSchema),
                    meta: PaginatedMetaSchema,
                  }),
                ),
              ),
              examples: {
                'List products (200)': {
                  summary: 'List products (200)',
                  value: {
                    data: [
                      {
                        id: 'pro_01h1vjes1y163xfj1rh1tkfb65',
                        name: 'Analytics addon',
                        tax_category: 'standard',
                        type: 'standard',
                        description:
                          'Unlock advanced insights into your flight data with enhanced analytics and reporting features. Includes customizable reporting templates and trend analysis across flights.',
                        image_url:
                          'https://paddle.s3.amazonaws.com/user/165798/97dRpA6SXzcE6ekK9CAr_analytics.png',
                        custom_data: null,
                        status: 'active',
                        import_meta: null,
                        created_at: '2023-06-01T13:30:50.302Z',
                        updated_at: '2024-04-05T15:47:17.163Z',
                      },
                      {
                        id: 'pro_01gsz97mq9pa4fkyy0wqenepkz',
                        name: 'Custom domains',
                        tax_category: 'standard',
                        type: 'standard',
                        description:
                          'Make AeroEdit truly your own with custom domains. Custom domains reinforce your brand identity and make it easy for your team to access your account.',
                        image_url:
                          'https://paddle.s3.amazonaws.com/user/165798/XIG7UXoJQHmlIAiKcnkA_custom-domains.png',
                        custom_data: null,
                        status: 'active',
                        import_meta: null,
                        created_at: '2023-02-23T14:01:02.441Z',
                        updated_at: '2024-04-05T15:43:28.971Z',
                      },
                      {
                        id: 'pro_01gsz92krfzy3hcx5h5rtgnfwz',
                        name: 'VIP support',
                        tax_category: 'standard',
                        type: 'standard',
                        description:
                          'Get exclusive access to our expert team of product specialists, available to help you make the most of your AeroEdit subscription.',
                        image_url:
                          'https://paddle.s3.amazonaws.com/user/165798/qgyipKJwRtq98YNboipo_vip-support.png',
                        custom_data: null,
                        status: 'active',
                        import_meta: null,
                        created_at: '2023-02-23T13:58:17.615Z',
                        updated_at: '2024-04-05T15:44:02.893Z',
                      },
                      {
                        id: 'pro_01gsz4vmqbjk3x4vvtafffd540',
                        name: 'AeroEdit Enterprise',
                        tax_category: 'standard',
                        type: 'standard',
                        description:
                          'The ultimate solution for organizations, featuring all Pro capabilities plus multi-user support, advanced data storage capabilities, plus personalized onboarding, dedicated account management, and the ability to pay via invoice.',
                        image_url:
                          'https://paddle.s3.amazonaws.com/user/165798/Ws808ziTS76a6YbnMkiK_enterprise.png',
                        custom_data: {
                          features: {
                            aircraft_performance: true,
                            compliance_monitoring: true,
                            flight_log_management: true,
                            payment_by_invoice: true,
                            route_planning: true,
                            sso: true,
                          },
                          suggested_addons: [],
                          upgrade_description:
                            'Ready to reach new heights? Upgrade to enterprise to unlock single sign-on, payment by invoice, and dedicated account management.',
                        },
                        status: 'active',
                        import_meta: null,
                        created_at: '2023-02-23T12:44:34.923Z',
                        updated_at: '2024-04-05T15:58:28.309Z',
                      },
                      {
                        id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                        name: 'AeroEdit Pro',
                        tax_category: 'standard',
                        type: 'standard',
                        description:
                          'Designed for professional pilots, including all features plus in Basic plus compliance monitoring, route optimization, and third-party integrations.',
                        image_url:
                          'https://paddle.s3.amazonaws.com/user/165798/bT1XUOJAQhOUxGs83cbk_pro.png',
                        custom_data: {
                          features: {
                            aircraft_performance: true,
                            compliance_monitoring: true,
                            flight_log_management: true,
                            payment_by_invoice: false,
                            route_planning: true,
                            sso: false,
                          },
                          suggested_addons: [
                            'pro_01h1vjes1y163xfj1rh1tkfb65',
                            'pro_01gsz97mq9pa4fkyy0wqenepkz',
                          ],
                          upgrade_description:
                            'Move from Basic to Pro to take advantage of aircraft performance, advanced route planning, and compliance monitoring.',
                        },
                        status: 'active',
                        import_meta: null,
                        created_at: '2023-02-23T12:43:46.605Z',
                        updated_at: '2024-04-05T15:53:44.687Z',
                      },
                      {
                        id: 'pro_01gsz4s0w61y0pp88528f1wvvb',
                        name: 'AeroEdit Basic',
                        tax_category: 'standard',
                        type: 'standard',
                        description:
                          'Ideal for hobbyist pilots AeroEdit Basic offers flight log creation, editing, basic performance tracking, route planning, and export options.',
                        image_url:
                          'https://paddle.s3.amazonaws.com/user/165798/oi0r8qNmQzuNpj9pLHcT_basic.png',
                        custom_data: {
                          features: {
                            aircraft_performance: false,
                            compliance_monitoring: false,
                            flight_log_management: true,
                            payment_by_invoice: false,
                            route_planning: false,
                            sso: false,
                          },
                          suggested_addons: [
                            'pro_01h1vjes1y163xfj1rh1tkfb65',
                            'pro_01gsz97mq9pa4fkyy0wqenepkz',
                          ],
                          upgrade_description: null,
                        },
                        status: 'active',
                        import_meta: null,
                        created_at: '2023-02-23T12:43:09.062Z',
                        updated_at: '2024-04-05T15:56:39.477Z',
                      },
                    ],
                    meta: {
                      request_id: 'bb093d50-ddb5-401a-a5ba-034b187b396e',
                      pagination: {
                        per_page: 50,
                        next: 'https://api.paddle.com/products?after=pro_01gsz4s0w61y0pp88528f1wvvb',
                        has_more: false,
                        estimated_total: 6,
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
      tags: ['Products'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/products/list-products',
        description: 'List products',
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
              Schema.decodeTo(Schema.Array(ProductIncludeEnumSchema)),
            ),
          ),
          order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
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
          tax_category: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TaxCategoryQueryEnumSchema)),
            ),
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
    '/products',
    describeRoute({
      operationId: 'create-product',
      summary: 'Create a product',
      description:
        "Creates a new product.\n\nPaddle does not upload product images to a CDN. For `image_url`, you should host images on an HTTPS server that's publicly accessible. We recommend using square images (`1:1` ratio).\n\nIf successful, your response includes a copy of the new product entity.",
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: ProductSchema, meta: MetaSchema })),
              ),
              examples: {
                'Create a product (201)': {
                  summary: 'Create a product (201)',
                  value: {
                    data: {
                      id: 'pro_01htz88xpr0mm7b3ta2pjkr7w2',
                      name: 'AeroEdit Student',
                      tax_category: 'standard',
                      type: 'standard',
                      description:
                        'Essential tools for student pilots to manage flight logs, analyze performance, and plan routes, and ensure compliance. Valid student pilot certificate from the FAA required.',
                      image_url:
                        'https://paddle.s3.amazonaws.com/user/165798/bT1XUOJAQhOUxGs83cbk_pro.png',
                      custom_data: {
                        features: {
                          aircraft_performance: true,
                          compliance_monitoring: false,
                          flight_log_management: true,
                          payment_by_invoice: false,
                          route_planning: true,
                          sso: false,
                        },
                        suggested_addons: [
                          'pro_01h1vjes1y163xfj1rh1tkfb65',
                          'pro_01gsz97mq9pa4fkyy0wqenepkz',
                        ],
                        upgrade_description: null,
                      },
                      status: 'active',
                      import_meta: null,
                      created_at: '2024-04-08T16:22:16.024Z',
                      updated_at: '2024-04-08T16:22:16.024Z',
                    },
                    meta: { request_id: 'cf40234b-e140-44d1-a83f-7bbdedd88589' },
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
      tags: ['Products'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/products/create-product',
        description: 'Create product',
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ProductCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/:product_id',
    describeRoute({
      operationId: 'get-product',
      summary: 'Get a product',
      description:
        'Returns a product using its ID.\n\nUse the `include` parameter to include related price entities in the response.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: ProductIncludesSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get a product (200)': {
                  summary: 'Get a product (200)',
                  value: {
                    data: {
                      id: 'pro_01gsz4t5hdjse780zja8vvr7jg',
                      name: 'AeroEdit Pro',
                      tax_category: 'standard',
                      type: 'standard',
                      description:
                        'Designed for professional pilots, including all features plus in Basic plus compliance monitoring, route optimization, and third-party integrations.',
                      image_url:
                        'https://paddle.s3.amazonaws.com/user/165798/bT1XUOJAQhOUxGs83cbk_pro.png',
                      custom_data: {
                        features: {
                          aircraft_performance: true,
                          compliance_monitoring: true,
                          flight_log_management: true,
                          payment_by_invoice: false,
                          route_planning: true,
                          sso: false,
                        },
                        suggested_addons: [
                          'pro_01h1vjes1y163xfj1rh1tkfb65',
                          'pro_01gsz97mq9pa4fkyy0wqenepkz',
                        ],
                        upgrade_description:
                          'Move from Basic to Pro to take advantage of aircraft performance, advanced route planning, and compliance monitoring.',
                      },
                      status: 'active',
                      import_meta: null,
                      created_at: '2023-02-23T12:43:46.605Z',
                      updated_at: '2024-04-05T15:53:44.687Z',
                    },
                    meta: { request_id: 'ccb21d76-1e13-4a5e-afb8-0f4c9f20ac07' },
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
      tags: ['Products'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/products/get-product',
        description: 'Get a product',
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ product_id: Schema.String }))),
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
              Schema.decodeTo(Schema.Array(ProductIncludeEnumSchema)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/products/:product_id',
    describeRoute({
      operationId: 'update-product',
      summary: 'Update a product',
      description:
        "Updates a product using its ID.\n\nPaddle does not upload product images to a CDN. For `image_url`, you should host images on an HTTPS server that's publicly accessible. We recommend using square images (`1:1` ratio).\n\nIf successful, your response includes a copy of the updated product entity.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: ProductSchema, meta: MetaSchema })),
              ),
              examples: {
                'Update a product (200)': {
                  summary: 'Update a product (200)',
                  value: {
                    data: {
                      id: 'pro_01htz88xpr0mm7b3ta2pjkr7w2',
                      name: 'AeroEdit for learner pilots',
                      tax_category: 'standard',
                      type: 'standard',
                      description:
                        'Essential tools for student pilots to manage flight logs, analyze performance, and plan routes, and ensure compliance. Valid student pilot certificate from the FAA required.',
                      image_url:
                        'https://paddle.s3.amazonaws.com/user/165798/bT1XUOJAQhOUxGs83cbk_pro.png',
                      custom_data: {
                        features: {
                          aircraft_performance: true,
                          compliance_monitoring: false,
                          flight_log_management: true,
                          payment_by_invoice: false,
                          route_planning: true,
                          sso: false,
                        },
                        suggested_addons: [
                          'pro_01h1vjes1y163xfj1rh1tkfb65',
                          'pro_01gsz97mq9pa4fkyy0wqenepkz',
                        ],
                        upgrade_description: null,
                      },
                      status: 'active',
                      import_meta: null,
                      created_at: '2024-04-08T16:22:16.024Z',
                      updated_at: '2024-04-08T16:27:59.074Z',
                    },
                    meta: { request_id: '6e0077bb-9f36-465c-a303-eaaf9d4d44aa' },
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
      tags: ['Products'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/products/update-product',
        description: 'Update a product',
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ product_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ProductUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
