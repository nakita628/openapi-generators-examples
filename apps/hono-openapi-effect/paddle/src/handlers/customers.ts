import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  RequestIdSchema,
  MetaSchema,
  ErrorResponseSchema,
  AddressCreateSchema,
  CustomerIdSchema,
  AddressSchema,
  StatusQuerySchema,
  PaginatedMetaSchema,
  AddressUpdateSchema,
  BusinessCreateSchema,
  BusinessSchema,
  BusinessUpdateSchema,
  CustomerCreateSchema,
  CustomerSchema,
  CustomerIncludesSchema,
  CustomerUpdateSchema,
  CreditBalanceSchema,
  CustomerAuthenticationTokenSchema,
  CustomerPortalSessionSchema,
  CustomerPortalSessionCreateSchema,
  CustomerPaymentMethodSchema,
} from '../components'

export const customersHandler = new Hono()
  .get(
    '/customers/:customer_id/addresses',
    describeRoute({
      operationId: 'list-addresses',
      summary: 'List addresses for a customer',
      description:
        'Returns a paginated list of addresses for a customer. Use the query parameters to page through results.\n\nBy default, Paddle returns addresses that are `active`. Use the `status` query parameter to return addresses that are archived.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.Array(AddressSchema), meta: PaginatedMetaSchema }),
                ),
              ),
              examples: {
                'List addresses for a customer (200)': {
                  summary: 'List addresses for a customer (200)',
                  value: {
                    data: [
                      {
                        id: 'add_01hv8h6jj90jjz0d71m6hj4r9z',
                        status: 'active',
                        customer_id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                        description: 'Sales Office',
                        first_line: '8700 Edgemont Road',
                        second_line: null,
                        city: 'Phoenix',
                        postal_code: '85051',
                        region: 'AZ',
                        country_code: 'US',
                        custom_data: null,
                        created_at: '2024-04-12T06:51:26.153Z',
                        updated_at: '2024-04-12T06:51:26.153Z',
                        import_meta: {
                          external_id: '59f25141-28c3-4447-b77c-dae5677537f0',
                          imported_from: 'paddle_classic',
                        },
                      },
                      {
                        id: 'add_01hv8gwdfkw5z6d1yy6pa3xyrz',
                        status: 'active',
                        customer_id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                        description: 'California Office',
                        first_line: '5400 E Washington Drive, Floor 2',
                        second_line: null,
                        city: 'San Jose',
                        postal_code: '95314',
                        region: 'CA',
                        country_code: 'US',
                        custom_data: { crm_id: '08bcfb7a-41d8-4747-9ade-3d885c287d0f' },
                        created_at: '2024-04-12T06:45:53.267Z',
                        updated_at: '2024-04-12T06:47:01.533006Z',
                        import_meta: null,
                      },
                      {
                        id: 'add_01hv8gq3318ktkfengj2r75gfx',
                        status: 'active',
                        customer_id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                        description: 'Head Office',
                        first_line: '4050 Jefferson Plaza, 41st Floor',
                        second_line: null,
                        city: 'New York',
                        postal_code: '10021',
                        region: 'NY',
                        country_code: 'US',
                        custom_data: null,
                        created_at: '2024-04-12T06:42:58.785Z',
                        updated_at: '2024-04-12T06:42:58.785Z',
                        import_meta: null,
                      },
                    ],
                    meta: {
                      request_id: 'd195779a-5cbe-41e1-8dbb-537057978d1b',
                      pagination: {
                        per_page: 50,
                        next: 'https://api.paddle.com/customers/ctm_01hv6y1jedq4p1n0yqn5ba3ky4/addresses?after=add_01hv8gq3318ktkfengj2r75gfx',
                        has_more: false,
                        estimated_total: 3,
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
      tags: ['Addresses'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/addresses/list-addresses',
        description: 'List addresses for a customer',
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema }))),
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
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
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
    '/customers/:customer_id/addresses',
    describeRoute({
      operationId: 'create-address',
      summary: 'Create an address for a customer',
      description:
        'Creates a new address for a customer.\n\nFor tax calculation, fraud prevention, and compliance purposes, you must include a `postal_code` when creating addresses for some countries. For example, ZIP codes in the USA and postcodes in the UK. See: [Supported countries](https://developer.paddle.com/concepts/sell/supported-countries-locales)\n\nIf successful, your response includes a copy of the new address entity.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: AddressSchema, meta: MetaSchema })),
              ),
              examples: {
                'Create an address for a customer (201)': {
                  summary: 'Create an address for a customer (201)',
                  value: {
                    data: {
                      id: 'add_01hv8gq3318ktkfengj2r75gfx',
                      status: 'active',
                      customer_id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                      description: 'Head Office',
                      first_line: '4050 Jefferson Plaza, 41st Floor',
                      second_line: null,
                      city: 'New York',
                      postal_code: '10021',
                      region: 'NY',
                      country_code: 'US',
                      custom_data: null,
                      created_at: '2024-04-12T06:42:58.785Z',
                      updated_at: '2024-04-12T06:42:58.785Z',
                      import_meta: null,
                    },
                    meta: { request_id: 'dd6bbb71-6551-4e4a-843c-b10611cddb6e' },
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
      tags: ['Addresses'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/addresses/create-address',
        description: 'Create an address for a customer',
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(AddressCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/addresses/:address_id',
    describeRoute({
      operationId: 'get-address',
      summary: 'Get an address for a customer',
      description: 'Returns an address for a customer using its ID and related customer ID.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: AddressSchema, meta: MetaSchema })),
              ),
              examples: {
                'Get an address for a customer (200)': {
                  summary: 'Get an address for a customer (200)',
                  value: {
                    data: {
                      id: 'add_01hv8gq3318ktkfengj2r75gfx',
                      status: 'active',
                      customer_id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                      description: 'Head Office',
                      first_line: '4050 Jefferson Plaza, 41st Floor',
                      second_line: null,
                      city: 'New York',
                      postal_code: '10021',
                      region: 'NY',
                      country_code: 'US',
                      custom_data: null,
                      created_at: '2024-04-12T06:42:58.785Z',
                      updated_at: '2024-04-12T06:42:58.785Z',
                      import_meta: null,
                    },
                    meta: { request_id: '74671066-d786-4e0c-9eb4-418d168d3a19' },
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
      tags: ['Addresses'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/addresses/get-address',
        description: 'Get an address for a customer',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address_id: Schema.String, customer_id: CustomerIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:customer_id/addresses/:address_id',
    describeRoute({
      operationId: 'update-address',
      summary: 'Update an address for a customer',
      description:
        'Updates an address for a customer using its ID and related customer ID.\n\nIf successful, your response includes a copy of the updated address entity.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: AddressSchema, meta: MetaSchema })),
              ),
              examples: {
                'Update an address for a customer (200)': {
                  summary: 'Update an address for a customer (200)',
                  value: {
                    data: {
                      id: 'add_01hv8gwdfkw5z6d1yy6pa3xyrz',
                      status: 'active',
                      customer_id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                      description: 'California Office',
                      first_line: '5400 E Washington Drive, Floor 2',
                      second_line: null,
                      city: 'San Jose',
                      postal_code: '95314',
                      region: 'CA',
                      country_code: 'US',
                      custom_data: { crm_id: '08bcfb7a-41d8-4747-9ade-3d885c287d0f' },
                      created_at: '2024-04-12T06:45:53.267Z',
                      updated_at: '2024-04-12T06:47:01.533006Z',
                      import_meta: null,
                    },
                    meta: { request_id: 'c3308aa6-fdba-457d-af96-6a51e7292b90' },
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
      tags: ['Addresses'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/addresses/update-address',
        description: 'Update an address for a customer',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address_id: Schema.String, customer_id: CustomerIdSchema }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddressUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/businesses',
    describeRoute({
      operationId: 'list-businesses',
      summary: 'List businesses for a customer',
      description:
        'Returns a paginated list of businesses for a customer. Use the query parameters to page through results.\n\nBy default, Paddle returns businesses that are `active`. Use the `status` query parameter to return businesses that are archived.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.Array(BusinessSchema), meta: PaginatedMetaSchema }),
                ),
              ),
              examples: {
                'List businesses for a customer (200)': {
                  summary: 'List businesses for a customer (200)',
                  value: {
                    data: [
                      {
                        id: 'biz_01hv8j0z17hv4ew8teebwjmfcb',
                        status: 'active',
                        customer_id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                        name: 'HighFly LLC.',
                        company_number: '555829503785',
                        tax_identifier: '555810433',
                        contacts: [{ name: 'Blair Lopez', email: 'blair@example.com' }],
                        custom_data: null,
                        created_at: '2024-04-12T07:05:50.887Z',
                        updated_at: '2024-04-12T07:05:50.887Z',
                        import_meta: null,
                      },
                      {
                        id: 'biz_01hv8hkr641vmpwytx38znv56k',
                        status: 'active',
                        customer_id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                        name: 'Uplift Inc.',
                        company_number: '555775291485',
                        tax_identifier: '555952383',
                        contacts: [
                          { name: 'Parker Jones', email: 'parker@example.com' },
                          { name: 'Jo Riley', email: 'jo@example.com' },
                          { name: 'Jesse Garcia', email: 'jo@example.com' },
                        ],
                        custom_data: { crm_id: 'eb9b8d9b-7dd6-48e6-8c39-8557bba5eaa9' },
                        created_at: '2024-04-12T06:58:37.892Z',
                        updated_at: '2024-04-12T07:01:03.510528Z',
                        import_meta: null,
                      },
                    ],
                    meta: {
                      request_id: 'ec0cc200-3610-4726-a374-a2df142baff8',
                      pagination: {
                        per_page: 50,
                        next: 'https://api.paddle.com/customers/ctm_01hv6y1jedq4p1n0yqn5ba3ky4/businesses?after=biz_01hv8hkr641vmpwytx38znv56k',
                        has_more: false,
                        estimated_total: 2,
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
      tags: ['Businesses'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/businesses/list-businesses',
        description: 'List businesses for a customer',
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema }))),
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
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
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
    '/customers/:customer_id/businesses',
    describeRoute({
      operationId: 'create-business',
      summary: 'Create a business for a customer',
      description:
        'Creates a new business for a customer.\n\nIf successful, your response includes a copy of the new business entity.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: BusinessSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Create a business for a customer (201)': {
                  summary: 'Create a business for a customer (201)',
                  value: {
                    data: {
                      id: 'biz_01hv8hkr641vmpwytx38znv56k',
                      status: 'active',
                      customer_id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                      name: 'Uplift Inc.',
                      company_number: '555775291485',
                      tax_identifier: '555952383',
                      contacts: [{ name: 'Parker Jones', email: 'parker@example.com' }],
                      custom_data: null,
                      created_at: '2024-04-12T06:58:37.892Z',
                      updated_at: '2024-04-12T06:58:37.892Z',
                      import_meta: null,
                    },
                    meta: { request_id: 'e925073f-12cd-4871-825d-2c43632edbc0' },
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
      tags: ['Businesses'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/businesses/create-business',
        description: 'Create a business for a customer',
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(BusinessCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/businesses/:business_id',
    describeRoute({
      operationId: 'get-business',
      summary: 'Get a business for a customer',
      description: 'Returns a business for a customer using its ID and related customer ID.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: BusinessSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get a business for a customer (200)': {
                  summary: 'Get a business for a customer (200)',
                  value: {
                    data: {
                      id: 'biz_01hv8hkr641vmpwytx38znv56k',
                      status: 'active',
                      customer_id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                      name: 'Uplift Inc.',
                      company_number: '555775291485',
                      tax_identifier: '555952383',
                      contacts: [
                        { name: 'Parker Jones', email: 'parker@example.com' },
                        { name: 'Jo Riley', email: 'jo@example.com' },
                        { name: 'Jesse Garcia', email: 'jo@example.com' },
                      ],
                      custom_data: { crm_id: 'eb9b8d9b-7dd6-48e6-8c39-8557bba5eaa9' },
                      created_at: '2024-04-12T06:58:37.892Z',
                      updated_at: '2024-04-12T07:01:03.510528Z',
                      import_meta: null,
                    },
                    meta: { request_id: '2889a1a0-2844-4a1a-a7f1-81f5c82d5433' },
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
      tags: ['Businesses'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/businesses/get-business',
        description: 'Get a business for a customer',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ business_id: Schema.String, customer_id: CustomerIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:customer_id/businesses/:business_id',
    describeRoute({
      operationId: 'update-business',
      summary: 'Update a business for a customer',
      description:
        'Updates a business for a customer using its ID and related customer ID.\n\nIf successful, your response includes a copy of the updated business entity.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: BusinessSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Update a business for a customer (200)': {
                  summary: 'Update a business for a customer (200)',
                  value: {
                    data: {
                      id: 'biz_01hv8hkr641vmpwytx38znv56k',
                      status: 'active',
                      customer_id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                      name: 'Uplift Inc.',
                      company_number: '555775291485',
                      tax_identifier: '555952383',
                      contacts: [
                        { name: 'Parker Jones', email: 'parker@example.com' },
                        { name: 'Jo Riley', email: 'jo@example.com' },
                        { name: 'Jesse Garcia', email: 'jo@example.com' },
                      ],
                      custom_data: { crm_id: 'eb9b8d9b-7dd6-48e6-8c39-8557bba5eaa9' },
                      created_at: '2024-04-12T06:58:37.892Z',
                      updated_at: '2024-04-12T07:01:03.510528Z',
                      import_meta: null,
                    },
                    meta: { request_id: '88b7fded-60ef-4507-ad6c-105bc9f88085' },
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
      tags: ['Businesses'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/businesses/update-business',
        description: 'Update a business for a customer',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ business_id: Schema.String, customer_id: CustomerIdSchema }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BusinessUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers',
    describeRoute({
      operationId: 'list-customers',
      summary: 'List customers',
      description:
        'Returns a paginated list of customers. Use the query parameters to page through results.\n\nBy default, Paddle returns customers that are `active`. Use the `status` query parameter to return customers that are archived.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.Array(CustomerSchema), meta: PaginatedMetaSchema }),
                ),
              ),
              examples: {
                'List customers (200)': {
                  summary: 'List customers (200)',
                  value: {
                    data: [
                      {
                        id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                        status: 'active',
                        custom_data: null,
                        name: 'Jo Brown-Anderson',
                        email: 'jo@example.com',
                        marketing_consent: false,
                        locale: 'en',
                        created_at: '2024-04-11T15:57:24.813Z',
                        updated_at: '2024-04-11T15:59:56.658719Z',
                        import_meta: null,
                      },
                      {
                        id: 'ctm_01h844q4mznqpgqgm6evgw1w63',
                        status: 'active',
                        custom_data: null,
                        name: 'Jamie Price',
                        email: 'jamie@example.com',
                        marketing_consent: false,
                        locale: 'en',
                        created_at: '2023-08-18T10:58:05.087Z',
                        updated_at: '2024-04-11T15:55:02.727195Z',
                        import_meta: null,
                      },
                      {
                        id: 'ctm_01h844p3h41s12zs5mn4axja51',
                        status: 'active',
                        custom_data: null,
                        name: 'Alex Wilson',
                        email: 'alex@example.com',
                        marketing_consent: false,
                        locale: 'en',
                        created_at: '2023-08-18T10:57:31.172Z',
                        updated_at: '2024-04-11T15:55:19.492484Z',
                        import_meta: null,
                      },
                      {
                        id: 'ctm_01hrffh7gvp29kc7xahm8wddwa',
                        status: 'active',
                        custom_data: null,
                        name: 'Sam Miller',
                        email: 'sam@example.com',
                        marketing_consent: false,
                        locale: 'en',
                        created_at: '2024-03-08T16:49:53.691Z',
                        updated_at: '2024-04-11T16:03:57.924146Z',
                        import_meta: null,
                      },
                    ],
                    meta: {
                      request_id: '913dee78-d496-4d13-a93e-09d834c208dd',
                      pagination: {
                        per_page: 50,
                        next: 'https://api.paddle.com/customers?after=ctm_01h8441jn5pcwrfhwh78jqt8hk',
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
      tags: ['Customers'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/customers/list-customers',
        description: 'List customers',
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
          email: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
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
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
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
    '/customers',
    describeRoute({
      operationId: 'create-customer',
      summary: 'Create a customer',
      description:
        'Creates a new customer.\n\nIf successful, your response includes a copy of the new customer entity.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: CustomerSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Create a customer (201)': {
                  summary: 'Create a customer (201)',
                  value: {
                    data: {
                      id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                      status: 'active',
                      custom_data: null,
                      name: 'Jo Brown',
                      email: 'jo@example.com',
                      marketing_consent: false,
                      locale: 'en',
                      created_at: '2024-04-11T15:57:24.813Z',
                      updated_at: '2024-04-11T15:57:24.813Z',
                      import_meta: null,
                    },
                    meta: { request_id: '9bcdcc29-e180-4055-ad3d-d37e5dc5e56d' },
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
      tags: ['Customers'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/customers/create-customer',
        description: 'Create a customer',
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CustomerCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id',
    describeRoute({
      operationId: 'get-customer',
      summary: 'Get a customer',
      description: 'Returns a customer using its ID.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: CustomerIncludesSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get a customer (200)': {
                  summary: 'Get a customer (200)',
                  value: {
                    data: {
                      id: 'ctm_01hrffh7gvp29kc7xahm8wddwa',
                      status: 'active',
                      custom_data: null,
                      name: 'Sam Miller',
                      email: 'sam@example.com',
                      marketing_consent: false,
                      locale: 'en',
                      created_at: '2024-03-08T16:49:53.691Z',
                      updated_at: '2024-04-11T16:03:57.924146Z',
                      import_meta: null,
                    },
                    meta: { request_id: 'aa0009cb-18f7-4538-b1cd-ad29d91cfaa7' },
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
      tags: ['Customers'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/customers/get-customer',
        description: 'Get a customer',
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:customer_id',
    describeRoute({
      operationId: 'update-customer',
      summary: 'Update a customer',
      description:
        'Updates a customer using its ID.\n\nIf successful, your response includes a copy of the updated customer entity.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: CustomerSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Update a customer (200)': {
                  summary: 'Update a customer (200)',
                  value: {
                    data: {
                      id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                      status: 'active',
                      custom_data: null,
                      name: 'Jo Brown-Anderson',
                      email: 'jo@example.com',
                      marketing_consent: false,
                      locale: 'en',
                      created_at: '2024-04-11T15:57:24.813Z',
                      updated_at: '2024-04-11T15:59:56.658719Z',
                      import_meta: null,
                    },
                    meta: { request_id: 'bfa19139-37cc-48ef-8e75-215587e71ab2' },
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
      tags: ['Customers'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/customers/update-customer',
        description: 'Update a customer',
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(CustomerUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/credit-balances',
    describeRoute({
      operationId: 'list-credit-balances',
      summary: 'List credit balances for a customer',
      description:
        "Returns a list of credit balances for each currency for a customer. Each balance has three totals:\n\n* `available`: total available to use.\n* `reserved`: total temporarily reserved for billed transactions.\n* `used`: total amount of credit used.\n\nCredit is added to the `available` total initially. When used, it moves to the `used` total.\n\nThe `reserved` total is used when a credit balance is applied to a transaction that's marked as `billed`, like when working with an issued invoice. It's not available for other transactions at this point, but isn't considered `used` until the transaction is completed. If a `billed` transaction is `canceled`, any reserved credit moves back to `available`.\n\nCredit balances are created automatically by Paddle when you take an action that results in Paddle creating a credit for a customer, like making prorated changes to a subscription. An empty `data` array is returned where a customer has no credit balances.\n\nThe response is not paginated.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.Array(CreditBalanceSchema), meta: MetaSchema }),
                ),
              ),
              examples: {
                'List credit balances for a customer (200)': {
                  summary: 'List credit balances for a customer (200)',
                  value: {
                    data: [
                      {
                        customer_id: 'ctm_01gw9m680k848184fpttwr0b7z',
                        currency_code: 'USD',
                        balance: { available: '550', reserved: '900', used: '1300' },
                      },
                    ],
                    meta: { request_id: '32cf1966-ed49-47d6-a76a-a9b8f7843245' },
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
      tags: ['Customers'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/customers/list-credit-balances',
        description: 'List credit balances for a customer',
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency_code: Schema.optionalKey(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/auth-token',
    describeRoute({
      operationId: 'generate-customer-authentication-token',
      summary: 'Generate an authentication token for a customer',
      description:
        "Generates an authentication token for a customer. You can pass a generated authentication token to Paddle.js when opening a checkout to let customers work with saved payment methods.\n\nAuthentication tokens are temporary and shouldn't be cached. They're valid until the `expires_at` date returned in the response.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: CustomerAuthenticationTokenSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Generate an authentication token for a customer (200)': {
                  summary: 'Generate an authentication token for a customer (200)',
                  value: {
                    data: {
                      customer_auth_token:
                        'pca_01hwyzq8hmdwed5p4jc4hnv6bh_01hwwggymjn0yhhb2gr4p91276_6xaav4lydudt6bgmuefeaf2xnu3umegx',
                      expires_at: '2024-05-03T10:34:12.34Z',
                    },
                    meta: { request_id: 'fa176777-4bca-49ec-aa1e-f53885333cb7' },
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
      tags: ['Customers'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/customers/generate-customer-authentication-token',
        description: 'Generate an authentication token for a customer',
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/portal-sessions',
    describeRoute({
      operationId: 'create-customer-portal-session',
      summary: 'Create a customer portal session',
      description:
        "Creates a customer portal session for a customer.\n\nThe [customer portal](https://developer.paddle.com/concepts/customer-portal) is a secure, Paddle-hosted site that allows\ncustomers to manage their own subscriptions, payments, and account information without you having to build custom billing screens.\n\nCustomers can:\n\n* View transaction history\n* Download invoices\n* Update payment methods\n* Manage their subscriptions including making changes or cancellations\n* Revise details on completed transactions\n\nYou can create a customer portal session to generate authenticated links for a customer\nso that they're automatically signed in to the portal. It's typically used when linking to\nthe customer portal from your app where customers are already authenticated.\n\nYou can include an array of `subscription_ids` to generate authenticated portal links that let customers make\nchanges to their subscriptions. You can use these links as part of subscription management workflows rather than\nbuilding your own billing screens.\n\nCustomer portal sessions are temporary and shouldn't be cached.\n\nThe customer portal is fully hosted by Paddle. For security and the best customer experience, don't embed the customer\nportal in an iframe.",
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: CustomerPortalSessionSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Create a customer portal session (201)': {
                  summary: 'Create a customer portal session (201)',
                  value: {
                    data: {
                      id: 'cpls_01h4ge9r64c22exjsx0fy8b48b',
                      customer_id: 'ctm_01gysfvfy7vqhpzkq8rjmrq7an',
                      urls: {
                        general: {
                          overview:
                            'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=overview&token=pga_eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJjdG1fMDFncm5uNHp0YTVhMW1mMDJqanplN3kyeXMiLCJuYW1lIjoiSm9obiBEb2UiLCJpYXQiOjE3Mjc2NzkyMzh9._oO12IejzdKmyKTwb7BLjmiILkx4_cSyGjXraOBUI_g',
                        },
                        subscriptions: [
                          {
                            id: 'sub_01h04vsc0qhwtsbsxh3422wjs4',
                            cancel_subscription:
                              'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=cancel_subscription&subscription_id=sub_01h04vsc0qhwtsbsxh3422wjs4&token=pga_eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJjdG1fMDFncm5uNHp0YTVhMW1mMDJqanplN3kyeXMiLCJuYW1lIjoiSm9obiBEb2UiLCJpYXQiOjE3Mjc2NzkyMzh9._oO12IejzdKmyKTwb7BLjmiILkx4_cSyGjXraOBUI_g',
                            update_subscription_payment_method:
                              'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=update_subscription_payment_method&subscription_id=sub_01h04vsc0qhwtsbsxh3422wjs4&token=pga_eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJjdG1fMDFncm5uNHp0YTVhMW1mMDJqanplN3kyeXMiLCJuYW1lIjoiSm9obiBEb2UiLCJpYXQiOjE3Mjc2NzkyMzh9._oO12IejzdKmyKTwb7BLjmiILkx4_cSyGjXraOBUI_g',
                            view_subscription:
                              'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=view_subscription&subscription_id=sub_01h04vsc0qhwtsbsxh3422wjs4&token=pga_eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJjdG1fMDFncm5uNHp0YTVhMW1mMDJqanplN3kyeXMiLCJuYW1lIjoiSm9obiBEb2UiLCJpYXQiOjE3Mjc2NzkyMzh9._oO12IejzdKmyKTwb7BLjmiILkx4_cSyGjXraOBUI_g',
                          },
                        ],
                      },
                      created_at: '2024-10-25T06:53:58Z',
                    },
                    meta: { request_id: 'fa176777-4bca-49ec-aa1e-f53885333cb7' },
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
      tags: ['Customer portals'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/customer-portals/create-customer-portal-session',
        description: 'Create a customer portal session',
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(CustomerPortalSessionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/payment-methods',
    describeRoute({
      operationId: 'list-customer-payment-methods',
      summary: 'List payment methods for a customer',
      description:
        'Returns a paginated list of payment methods that a customer has saved.  Use the query parameters to page through results.\n\nCustomers can choose to save payment methods when purchasing one-time items and subscriptions by checking a box when completing checkout. You can present customers with their saved payment methods when they make a purchase in the future.\n\nReturns an empty list where customers have not saved any payment methods, or have deleted all previously saved payment methods.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(CustomerPaymentMethodSchema),
                    meta: PaginatedMetaSchema,
                  }),
                ),
              ),
              examples: {
                'List payment methods for a customer (200)': {
                  summary: 'List payment methods for a customer (200)',
                  value: {
                    data: [
                      {
                        customer_id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                        address_id: 'add_01j2jfab8zcjy524w6e4s1knjy',
                        id: 'paymtd_01j2jff1m3es31sdkejpaym164',
                        type: 'card',
                        card: {
                          cardholder_name: 'Sam Miller',
                          type: 'visa',
                          last4: '4242',
                          expiry_month: 5,
                          expiry_year: 2025,
                        },
                        paypal: null,
                        origin: 'saved_during_purchase',
                        saved_at: '2024-07-12T03:23:26Z',
                        updated_at: '2024-10-29T14:12:28.018784Z',
                        underlying_details: null,
                        south_korea_local_card: null,
                      },
                    ],
                    meta: {
                      request_id: '0a5ed361-6e13-4cf0-bcad-cca2fca21dca',
                      pagination: {
                        per_page: 50,
                        next: 'https://api.paddle.com/customers/ctm_01hv6y1jedq4p1n0yqn5ba3ky4/payment-methods?after=paymtd_01j2jff1m3es31sdkejpaym164',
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
      tags: ['Payment methods'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/payment-methods/list-payment-methods',
        description: 'List payment methods for a customer',
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          address_id: Schema.optionalKey(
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
          supports_checkout: Schema.optionalKey(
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
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/payment-methods/:payment_method_id',
    describeRoute({
      operationId: 'get-customer-payment-method',
      summary: 'Get a payment method for a customer',
      description: 'Returns a payment method for a customer using its ID and related customer ID.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: CustomerPaymentMethodSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get a payment method for a customer (200)': {
                  summary: 'Get a payment method for a customer (200)',
                  value: {
                    data: {
                      customer_id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                      address_id: 'add_01j2jfab8zcjy524w6e4s1knjy',
                      id: 'paymtd_01j2jff1m3es31sdkejpaym164',
                      type: 'card',
                      card: {
                        cardholder_name: 'Sam Miller',
                        type: 'visa',
                        last4: '4242',
                        expiry_month: 5,
                        expiry_year: 2025,
                      },
                      paypal: null,
                      origin: 'saved_during_purchase',
                      saved_at: '2024-07-12T03:23:26Z',
                      updated_at: '2024-10-29T14:12:28.018784Z',
                      underlying_details: null,
                      south_korea_local_card: null,
                    },
                    meta: { request_id: '03dae283-b7e9-47dc-b8c0-229576d90139' },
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
      tags: ['Payment methods'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/payment-methods/get-payment-method',
        description: 'Get a payment method for a customer',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customer_id: CustomerIdSchema, payment_method_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:customer_id/payment-methods/:payment_method_id',
    describeRoute({
      operationId: 'delete-customer-payment-method',
      summary: 'Delete a payment method for a customer',
      description:
        "Deletes a customer payment method using its ID.\n\nDeleted payment methods are no longer saved and presented to the customer for future purchases.\n\nSaved payment methods can't be deleted if tied to an `active`, `trialing`, `paused`, or `past_due` subscription. Update the subscription's payment method first, then delete the saved payment method.\n\nThere's no way to recover a deleted saved payment method. It's permanently removed from that customer.",
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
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
      tags: ['Payment methods'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/payment-methods/delete-payment-method',
        description: 'Delete a payment method for a customer',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customer_id: CustomerIdSchema, payment_method_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
