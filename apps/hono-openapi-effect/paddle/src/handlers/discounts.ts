import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  RequestIdSchema,
  MetaSchema,
  ErrorResponseSchema,
  PaginatedMetaSchema,
  DiscountCreateSchema,
  DiscountIncludeEnumSchema,
  DiscountStatusQueryEnumSchema,
  DiscountModeQueryEnumSchema,
  DiscountIncludesSchema,
  DiscountSchema,
  DiscountUpdateSchema,
} from '../components'

export const discountsHandler = new Hono()
  .get(
    '/discounts',
    describeRoute({
      operationId: 'list-discounts',
      summary: 'List discounts',
      description:
        'Returns a paginated list of discounts. Use the query parameters to page through results.\n\nBy default, Paddle returns discounts that are `active`. Use the `status` query parameter to return discounts that are archived.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(DiscountIncludesSchema),
                    meta: PaginatedMetaSchema,
                  }),
                ),
              ),
              examples: {
                'List discounts (200)': {
                  summary: 'List discounts (200)',
                  value: {
                    data: [
                      {
                        id: 'dsc_01gtgztp8fpchantd5g1wrksa3',
                        status: 'active',
                        description: 'Black Friday 2024',
                        enabled_for_checkout: true,
                        code: 'BF10OFF',
                        type: 'percentage',
                        mode: 'standard',
                        amount: '10',
                        currency_code: 'USD',
                        recur: false,
                        maximum_recurring_intervals: null,
                        usage_limit: 1000,
                        restrict_to: null,
                        expires_at: '2024-12-03T00:00:00Z',
                        times_used: 0,
                        discount_group_id: 'dsg_01js2gqehzccfkywgx1jk2mtsp',
                        custom_data: null,
                        import_meta: null,
                        created_at: '2024-11-28T14:36:14.695Z',
                        updated_at: '2024-11-28T14:36:14.695Z',
                      },
                      {
                        id: 'dsc_01gtf15svsqzgp9325ss4ebmwt',
                        status: 'active',
                        description: 'Introductory offer: $10 off per user for Pro',
                        enabled_for_checkout: true,
                        code: '10OFFPRO',
                        type: 'flat_per_seat',
                        mode: 'standard',
                        amount: '1000',
                        currency_code: 'USD',
                        recur: false,
                        maximum_recurring_intervals: null,
                        usage_limit: null,
                        restrict_to: ['pri_01gsz8x8sawmvhz1pv30nge1ke'],
                        expires_at: '2023-12-05T15:00:00Z',
                        times_used: 0,
                        discount_group_id: null,
                        custom_data: null,
                        import_meta: null,
                        created_at: '2023-03-01T16:48:04.473Z',
                        updated_at: '2023-12-05T14:27:26.844Z',
                      },
                      {
                        id: 'dsc_01gtgraak4chyhnp47rrdv89ad',
                        status: 'active',
                        description: 'Nonprofit discount',
                        enabled_for_checkout: true,
                        code: '98XFAUR91R',
                        type: 'percentage',
                        mode: 'standard',
                        amount: '10',
                        currency_code: null,
                        recur: true,
                        maximum_recurring_intervals: 3,
                        usage_limit: null,
                        restrict_to: [],
                        expires_at: null,
                        times_used: 6,
                        discount_group_id: null,
                        custom_data: null,
                        import_meta: null,
                        created_at: '2023-03-02T08:51:44.356Z',
                        updated_at: '2023-11-07T14:37:41.459Z',
                      },
                      {
                        id: 'dsc_01h83xenpcfjyhkqr4x214m02x',
                        status: 'active',
                        description: 'Nonprofit discount',
                        enabled_for_checkout: false,
                        code: null,
                        type: 'percentage',
                        mode: 'standard',
                        amount: '10',
                        currency_code: null,
                        recur: true,
                        maximum_recurring_intervals: null,
                        usage_limit: null,
                        restrict_to: ['pri_01h83xenpcfjyhkqr4x214m02x'],
                        expires_at: null,
                        times_used: 0,
                        discount_group_id: null,
                        custom_data: null,
                        import_meta: null,
                        created_at: '2023-08-18T08:51:07.596Z',
                        updated_at: '2023-08-18T09:05:17.05Z',
                      },
                    ],
                    meta: {
                      request_id: 'd8f286a6-e049-4a6e-8fa8-a6f145ac3ecf',
                      pagination: {
                        per_page: 50,
                        next: 'https://api.paddle.com/discounts?after=dsc_01h83xenpcfjyhkqr4x214m02x',
                        has_more: false,
                        estimated_total: 4,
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
      tags: ['Discounts'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/discounts/list-discounts',
        description: 'List discounts',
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
              Schema.decodeTo(Schema.Array(DiscountIncludeEnumSchema)),
            ),
          ),
          code: Schema.optionalKey(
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
          order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
          status: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(DiscountStatusQueryEnumSchema)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['active']))),
          mode: Schema.optionalKey(DiscountModeQueryEnumSchema),
          discount_group_id: Schema.optionalKey(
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
    '/discounts',
    describeRoute({
      operationId: 'create-discount',
      summary: 'Create a discount',
      description:
        'Creates a new discount.\n\nIf successful, your response includes a copy of the new discount entity.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: DiscountSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Create a discount (201)': {
                  summary: 'Create a discount (201)',
                  value: {
                    data: {
                      id: 'dsc_01hv6scyf7qdnzcdq01t2y8dx4',
                      status: 'active',
                      description: 'All orders (10% off)',
                      enabled_for_checkout: true,
                      code: 'BF10OFF',
                      type: 'percentage',
                      mode: 'standard',
                      amount: '10',
                      currency_code: null,
                      recur: true,
                      maximum_recurring_intervals: 3,
                      usage_limit: null,
                      restrict_to: null,
                      expires_at: '2024-12-03T00:00:00Z',
                      times_used: 0,
                      discount_group_id: 'dsg_01js2gqehzccfkywgx1jk2mtsp',
                      custom_data: null,
                      import_meta: null,
                      created_at: '2024-11-28T14:36:14.695Z',
                      updated_at: '2024-11-28T14:36:14.695Z',
                    },
                    meta: { request_id: '1681f87f-9c36-4557-a1da-bbb622afa0cc' },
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
      tags: ['Discounts'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/discounts/create-discount',
        description: 'Create a discount',
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DiscountCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discounts/:discount_id',
    describeRoute({
      operationId: 'get-discount',
      summary: 'Get a discount',
      description: 'Returns a discount using its ID.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: DiscountIncludesSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get a discount (200)': {
                  summary: 'Get a discount (200)',
                  value: {
                    data: {
                      id: 'dsc_01hv6scyf7qdnzcdq01t2y8dx4',
                      status: 'active',
                      description: 'All orders (10% off)',
                      enabled_for_checkout: true,
                      code: 'BF10OFF',
                      type: 'percentage',
                      mode: 'standard',
                      amount: '10',
                      currency_code: null,
                      recur: true,
                      maximum_recurring_intervals: 3,
                      usage_limit: null,
                      restrict_to: [
                        'pro_01gsz4t5hdjse780zja8vvr7jg',
                        'pro_01gsz4s0w61y0pp88528f1wvvb',
                      ],
                      expires_at: '2024-12-03T00:00:00Z',
                      times_used: 0,
                      discount_group_id: 'dsg_01js2gqehzccfkywgx1jk2mtsp',
                      custom_data: null,
                      import_meta: null,
                      created_at: '2024-11-28T14:36:14.695Z',
                      updated_at: '2024-11-28T14:36:14.695Z',
                    },
                    meta: { request_id: '74d0b3ed-9eba-437e-bbcc-f5619bb5a661' },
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
      tags: ['Discounts'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/discounts/get-discount',
        description: 'Get a discount',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ discount_id: Schema.String.check(Schema.isPattern(/^dsc_[a-z\d]{26}$/)) }),
      ),
    ),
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
              Schema.decodeTo(Schema.Array(DiscountIncludeEnumSchema)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/discounts/:discount_id',
    describeRoute({
      operationId: 'update-discount',
      summary: 'Update a discount',
      description:
        'Updates a discount using its ID.\n\nIf successful, your response includes a copy of the updated discount entity.\n\nTo update a checkout recovery discount, configure your checkout recovery settings in the dashboard.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: DiscountSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Update a discount (200)': {
                  summary: 'Update a discount (200)',
                  value: {
                    data: {
                      id: 'dsc_01hv6scyf7qdnzcdq01t2y8dx4',
                      status: 'active',
                      description: 'All orders (10% off)',
                      enabled_for_checkout: true,
                      code: 'BF10OFF',
                      type: 'percentage',
                      mode: 'standard',
                      amount: '10',
                      currency_code: null,
                      recur: true,
                      maximum_recurring_intervals: 3,
                      usage_limit: null,
                      restrict_to: [
                        'pro_01gsz4t5hdjse780zja8vvr7jg',
                        'pro_01gsz4s0w61y0pp88528f1wvvb',
                      ],
                      expires_at: '2024-12-03T00:00:00Z',
                      times_used: 0,
                      discount_group_id: 'dsg_01js2gqehzccfkywgx1jk2mtsp',
                      custom_data: null,
                      import_meta: null,
                      created_at: '2024-11-28T14:36:14.695Z',
                      updated_at: '2024-11-28T14:38:12.331Z',
                    },
                    meta: { request_id: 'dd850364-99f7-4e27-bb1e-0a477bdb320b' },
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
      tags: ['Discounts'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/discounts/update-discount',
        description: 'Update a discount',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ discount_id: Schema.String.check(Schema.isPattern(/^dsc_[a-z\d]{26}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DiscountUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
