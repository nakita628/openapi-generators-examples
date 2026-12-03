import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  RequestIdSchema,
  MetaSchema,
  ErrorResponseSchema,
  StatusQuerySchema,
  PaginatedMetaSchema,
  SimulationSchema,
  SimulationCreateSchema,
  SimulationUpdateSchema,
  SimulationsRunIncludeEnumSchema,
  SimulationEventSchema,
  SimulationRunIncludesSchema,
  SimulationRunSchema,
} from '../components'

export const simulationsHandler = new Hono()
  .get(
    '/simulations',
    describeRoute({
      operationId: 'list-simulations',
      summary: 'List simulations',
      description:
        'Returns a paginated list of simulations. Use the query parameters to [page through results](https://developer.paddle.com/api-reference/about/pagination).',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(SimulationSchema),
                    meta: PaginatedMetaSchema,
                  }),
                ),
              ),
              examples: {
                'List simulations (200)': {
                  summary: 'List simulations (200)',
                  value: {
                    data: [
                      {
                        id: 'ntfsim_01j82fs5pvrdse93e1kawqy2fr',
                        notification_setting_id: 'ntfset_01j8259dtga48jwekrv2pmk0kp',
                        name: 'Refund or chargeback created',
                        type: 'adjustment.created',
                        status: 'active',
                        payload: null,
                        config: null,
                        last_run_at: '2024-09-18T11:55:18.261049Z',
                        created_at: '2024-09-18T11:55:15.547675Z',
                        updated_at: '2024-09-18T11:55:18.261225Z',
                      },
                      {
                        id: 'ntfsim_01j82d9tc19c67jds5vzbzjcns',
                        notification_setting_id: 'ntfset_01j82d983j814ypzx7m1fw2jpz',
                        name: 'Subscription created using pricing page on website',
                        type: 'subscription_creation',
                        status: 'active',
                        payload: null,
                        config: {
                          subscription_cancellation: null,
                          subscription_creation: {
                            entities: {
                              customer_id: null,
                              address_id: null,
                              business_id: null,
                              payment_method_id: null,
                              discount_id: null,
                              transaction_id: null,
                              items: null,
                            },
                            options: {
                              customer_simulated_as: 'existing_email_matched',
                              business_simulated_as: 'not_provided',
                              discount_simulated_as: 'not_provided',
                            },
                          },
                          subscription_pause: null,
                          subscription_renewal: null,
                          subscription_resume: null,
                        },
                        last_run_at: null,
                        created_at: '2024-09-18T11:11:55.265125Z',
                        updated_at: '2024-09-18T11:54:18.543265Z',
                      },
                    ],
                    meta: {
                      pagination: {
                        per_page: 50,
                        estimated_total: 2,
                        next: 'https://api.paddle.dev/simulations?after=ntfsim_01j55cce7pz60k2a4dfeh1c9sa',
                        has_more: false,
                      },
                      request_id: 'ad095054-41bc-4907-907d-da18310aea49',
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
      tags: ['Simulations'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/simulations/list-simulations',
        description: 'List simulations',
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
          notification_setting_id: Schema.optionalKey(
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
            Schema.decodeTo(Schema.Array(StatusQuerySchema)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['active']))),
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
    '/simulations',
    describeRoute({
      operationId: 'create-simulation',
      summary: 'Create a simulation',
      description:
        "Creates a new simulation for a notification setting (notification destination).\n\nsimulated webhook payloads with real data. The API key making the request needs read permissions:\n\n* For the entities you provided, or the request fails.\n* For related entities which aren't nested in the entities you provided, or static examples will be used instead.\n\nFor example, when creating a subscription renewal scenario simulation with an API key that has a `subscription.read` permission but not a `transaction.read` permission,\nthe request succeeds and the subscription data will be used in simulated payloads, but the related transaction data won't be used in payloads and falls back to a static example.\n\nIf you don't provide a `config.entities` object, simulated webhook payloads are populated with static examples.\n\nIf successful, your response includes a copy of the new simulation entity.",
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: SimulationSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Standard - 201 Created': {
                  summary: 'Standard - 201 Created',
                  description: 'Create a simulation - subscription renewal failed scenario (201)',
                  value: {
                    data: {
                      id: 'ntfsim_01j82g2mggsgjpb3mjg0xq6p5k',
                      notification_setting_id: 'ntfset_01j82d983j814ypzx7m1fw2jpz',
                      name: 'Create a subscription renewal simulation with config',
                      type: 'subscription_renewal',
                      status: 'active',
                      payload: null,
                      config: {
                        subscription_cancellation: null,
                        subscription_creation: null,
                        subscription_pause: null,
                        subscription_renewal: {
                          entities: { subscription_id: 'sub_01h04vsc0qhwtsbsxh3422wjs4' },
                          options: {
                            payment_outcome: 'recovered_updated_payment_method',
                            dunning_exhausted_action: null,
                          },
                        },
                        subscription_resume: null,
                      },
                      last_run_at: null,
                      created_at: '2024-09-18T12:00:25.616392Z',
                      updated_at: '2024-09-18T12:00:25.616392Z',
                    },
                    meta: { request_id: '72351248-13bf-45be-befe-b3a5b5234588' },
                  },
                },
                'Create a simulation - subscription renewal scenario (201)': {
                  summary: 'Create a simulation - subscription renewal scenario (201)',
                  value: {
                    data: {
                      id: 'ntfsim_01j82g2mggsgjpb3mjg0xq6p5k',
                      notification_setting_id: 'ntfset_01j82d983j814ypzx7m1fw2jpz',
                      name: 'Create a subscription renewal simulation with config',
                      type: 'subscription_renewal',
                      status: 'active',
                      payload: null,
                      config: {
                        subscription_cancellation: null,
                        subscription_creation: null,
                        subscription_pause: null,
                        subscription_renewal: {
                          entities: { subscription_id: 'sub_01h04vsc0qhwtsbsxh3422wjs4' },
                          options: {
                            payment_outcome: 'recovered_updated_payment_method',
                            dunning_exhausted_action: null,
                          },
                        },
                        subscription_resume: null,
                      },
                      last_run_at: null,
                      created_at: '2024-09-18T12:00:25.616392Z',
                      updated_at: '2024-09-18T12:00:25.616392Z',
                    },
                    meta: { request_id: '72351248-13bf-45be-befe-b3a5b5234588' },
                  },
                },
                'Create a simulation - subscription creation scenario (201)': {
                  summary: 'Create a simulation - subscription creation scenario (201)',
                  value: {
                    data: {
                      id: 'ntfsim_01j82g2mggsgjpb3mjg0xq6p5k',
                      notification_setting_id: 'ntfset_01j82d983j814ypzx7m1fw2jpz',
                      name: 'Create a subscription creation simulation with config',
                      type: 'subscription_creation',
                      status: 'active',
                      payload: null,
                      config: {
                        subscription_cancellation: null,
                        subscription_creation: {
                          entities: {
                            customer_id: 'ctm_01grnn4zta5a1mf02jjze7y2ys',
                            address_id: 'add_01gm302t81w94gyjpjpqypkzkf',
                            business_id: 'biz_01grrebrzaee2qj2fqqhmcyzaj',
                            payment_method_id: 'paymtd_01hkm9xwqpbbpr1ksmvg3sx3v1',
                            discount_id: 'dsc_01gv5kpg05xp104ek2fmgjwttf',
                            transaction_id: null,
                            items: [{ price_id: 'pri_01gsz8z1q1n00f12qt82y31smh', quantity: 5 }],
                          },
                          options: {
                            customer_simulated_as: 'existing_details_prefilled',
                            business_simulated_as: 'existing_details_prefilled',
                            discount_simulated_as: 'prefilled',
                          },
                        },
                        subscription_pause: null,
                        subscription_renewal: null,
                        subscription_resume: null,
                      },
                      last_run_at: null,
                      created_at: '2024-09-18T12:00:25.616392Z',
                      updated_at: '2024-09-18T12:00:25.616392Z',
                    },
                    meta: { request_id: '72351248-13bf-45be-befe-b3a5b5234588' },
                  },
                },
                'Create a simulation (201)': {
                  summary: 'Create a simulation (201)',
                  value: {
                    data: {
                      id: 'ntfsim_01j82g2mggsgjpb3mjg0xq6p5k',
                      notification_setting_id: 'ntfset_01j82d983j814ypzx7m1fw2jpz',
                      name: 'New US address created for CRM',
                      type: 'address.created',
                      config: null,
                      status: 'active',
                      payload: {
                        id: 'add_01hv8gq3318ktkfengj2r75gfx',
                        city: 'New York',
                        region: 'NY',
                        status: 'active',
                        created_at: '2024-04-12T06:42:58.785Z',
                        first_line: '4050 Jefferson Plaza, 41st Floor',
                        updated_at: '2024-04-12T06:42:58.785Z',
                        custom_data: null,
                        customer_id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                        description: 'Head Office',
                        import_meta: null,
                        postal_code: '10021',
                        second_line: null,
                        country_code: 'US',
                      },
                      last_run_at: null,
                      created_at: '2024-09-18T12:00:25.616392Z',
                      updated_at: '2024-09-18T12:00:25.616392Z',
                    },
                    meta: { request_id: '72351248-13bf-45be-befe-b3a5b5234588' },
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
      tags: ['Simulations'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/simulations/create-simulation',
        description: 'Create a simulation',
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SimulationCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/simulations/:simulation_id',
    describeRoute({
      operationId: 'get-simulation',
      summary: 'Get a simulation',
      description: 'Returns a simulation using its ID.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: SimulationSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get a simulation (200)': {
                  summary: 'Get a simulation (200)',
                  value: {
                    data: {
                      id: 'ntfsim_01j82d9tc19c67jds5vzbzjcns',
                      notification_setting_id: 'ntfset_01j82d983j814ypzx7m1fw2jpz',
                      name: 'Subscription created using pricing page on website',
                      type: 'subscription_creation',
                      status: 'active',
                      payload: null,
                      config: {
                        subscription_cancellation: null,
                        subscription_creation: {
                          entities: {
                            customer_id: null,
                            address_id: null,
                            business_id: null,
                            payment_method_id: null,
                            discount_id: null,
                            transaction_id: null,
                            items: null,
                          },
                          options: {
                            customer_simulated_as: 'existing_email_matched',
                            business_simulated_as: 'not_provided',
                            discount_simulated_as: 'not_provided',
                          },
                        },
                        subscription_pause: null,
                        subscription_renewal: null,
                        subscription_resume: null,
                      },
                      last_run_at: null,
                      created_at: '2024-09-18T11:11:55.265125Z',
                      updated_at: '2024-09-18T11:54:18.543265Z',
                    },
                    meta: { request_id: '3db61fbc-dde6-4a33-9ac1-c2c781e569fc' },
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
      tags: ['Simulations'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/simulations/get-simulation',
        description: 'Get a simulation',
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ simulation_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/simulations/:simulation_id',
    describeRoute({
      operationId: 'update-simulation',
      summary: 'Update a simulation',
      description:
        "Updates a simulation using its ID.\n\nFor scenario simulations, you can optionally include a `config.entities` object in the request body with entity IDs to populate\nsimulated webhook payloads with real data. The API key making the request needs read permissions:\n\n* For the entities you provided, or the request fails.\n* For related entities which aren't nested in the entities you provided, or static examples will be used instead.\n\nFor example, when updating a subscription renewal scenario simulation with an API key that has a `subscription.read` permission but not a `transaction.read` permission,\nthe request succeeds and the subscription data will be used in simulated payloads, but the related transaction data won't be used in payloads and falls back to a static example.\n\nIf you don't provide a `config.entities` object, simulated webhook payloads are populated with static examples.\n\nIf successful, your response includes a copy of the updated simulation entity.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: SimulationSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Update a simulation (200)': {
                  summary: 'Update a simulation (200)',
                  value: {
                    data: {
                      id: 'ntfsim_01j82fs5pvrdse93e1kawqy2fr',
                      notification_setting_id: 'ntfset_01j8259dtga48jwekrv2pmk0kp',
                      name: 'Refund approved',
                      type: 'adjustment.updated',
                      status: 'active',
                      payload: {
                        id: 'adj_01hvgf2s84dr6reszzg29zbvcm',
                        action: 'refund',
                        transaction_id: 'txn_01hvcc93znj3mpqt1tenkjb04y',
                        subscription_id: 'sub_01hvccbx32q2gb40sqx7n42430',
                        customer_id: 'ctm_01hrffh7gvp29kc7xahm8wddwa',
                        reason: 'error',
                        credit_applied_to_balance: null,
                        currency_code: 'USD',
                        status: 'approved',
                        items: [
                          {
                            id: 'adjitm_01hvgf2s84dr6reszzg2gx70gj',
                            item_id: 'txnitm_01hvcc94b7qgz60qmrqmbm19zw',
                            type: 'partial',
                            amount: '100',
                            proration: null,
                            totals: { subtotal: '92', tax: '8', total: '100' },
                          },
                        ],
                        totals: {
                          subtotal: '92',
                          tax: '8',
                          total: '100',
                          fee: '5',
                          earnings: '87',
                          currency_code: 'USD',
                        },
                        payout_totals: {
                          subtotal: '92',
                          tax: '8',
                          total: '100',
                          fee: '5',
                          earnings: '87',
                          currency_code: 'USD',
                        },
                        created_at: '2024-04-15T08:48:20.239695Z',
                        updated_at: '2024-04-15T08:48:20.239695Z',
                      },
                      config: null,
                      last_run_at: '2024-09-18T11:55:18.261049Z',
                      created_at: '2024-09-18T11:55:15.547675Z',
                      updated_at: '2024-09-18T12:07:08.475015Z',
                    },
                    meta: { request_id: 'ab96e6ec-6a2b-4f3a-9e65-3cf7ac29ea99' },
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
      tags: ['Simulations'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/simulations/update-simulation',
        description: 'Update a simulation',
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ simulation_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SimulationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/simulations/:simulation_id/runs',
    describeRoute({
      operationId: 'list-simulation-runs',
      summary: 'List runs for a simulation',
      description:
        'Returns a paginated list of simulation runs. Use the query parameters to [page through results](https://developer.paddle.com/api-reference/about/pagination).\n\nUse the `include` parameter to [include related entities](https://developer.paddle.com/api-reference/about/include-entities) in the response.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(SimulationRunIncludesSchema),
                    meta: PaginatedMetaSchema,
                  }),
                ),
              ),
              examples: {
                'List runs for a simulation (200)': {
                  summary: 'List runs for a simulation (200)',
                  value: {
                    data: [
                      {
                        id: 'ntfsimrun_01j82gvz2cgw08p7mak3gcd3a3',
                        status: 'completed',
                        type: 'subscription_creation',
                        created_at: '2024-09-18T12:14:15.628606Z',
                        updated_at: '2024-09-18T12:14:27.244695Z',
                      },
                      {
                        id: 'ntfsimrun_01j82gjx7fxdc27bsqxf311cbe',
                        status: 'completed',
                        type: 'subscription_creation',
                        created_at: '2024-09-18T12:09:18.831870Z',
                        updated_at: '2024-09-18T12:09:30.613445Z',
                      },
                    ],
                    meta: {
                      pagination: {
                        per_page: 50,
                        estimated_total: 2,
                        next: 'https://api.paddle.dev/simulations/ntfsim_01j82d9tc19c67jds5vzbzjcns/runs?after=ntfsimrun_01j82gjx7fxdc27bsqxf311cbe',
                        has_more: false,
                      },
                      request_id: '12a52c1d-e899-4401-baf4-e836e3178062',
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
      tags: ['Simulation runs'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/simulation-runs/list-simulation-runs',
        description: 'List runs for a simulation',
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ simulation_id: Schema.String }))),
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
              Schema.decodeTo(Schema.Array(SimulationsRunIncludeEnumSchema)),
            ),
          ),
          order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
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
    '/simulations/:simulation_id/runs',
    describeRoute({
      operationId: 'create-simulation-run',
      summary: 'Create a run for a simulation',
      description:
        'Creates a new simulation run for a simulation.\n\nIf successful, your response includes a copy of the new simulation run entity.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: SimulationRunSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Create a run for a simulation (201)': {
                  summary: 'Create a run for a simulation (201)',
                  value: {
                    data: {
                      id: 'ntfsimrun_01j82h13n87yq2sfv187hm2r0p',
                      status: 'pending',
                      type: 'subscription_creation',
                      created_at: '2024-09-18T12:17:04.168467Z',
                      updated_at: '2024-09-18T12:17:04.168467Z',
                    },
                    meta: { request_id: '2201997e-d23b-4a49-acdb-8a9f8cc72ff6' },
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
      tags: ['Simulation runs'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/simulation-runs/create-simulation-run',
        description: 'Create a run for a simulation',
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ simulation_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/simulations/:simulation_id/runs/:simulation_run_id',
    describeRoute({
      operationId: 'get-simulation-run',
      summary: 'Get a run for a simulation',
      description:
        'Returns a simulation run using its ID.\n\nUse the `include` parameter to include related entities in the response.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: SimulationRunIncludesSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get a run for a simulation (200)': {
                  summary: 'Get a run for a simulation (200)',
                  value: {
                    data: {
                      id: 'ntfsimrun_01j82h13n87yq2sfv187hm2r0p',
                      status: 'completed',
                      type: 'subscription_creation',
                      created_at: '2024-09-18T12:17:04.168467Z',
                      updated_at: '2024-09-18T12:17:17.663481Z',
                    },
                    meta: { request_id: 'eb5331b5-496d-41ed-9e15-dce968e3bbc6' },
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
      tags: ['Simulation runs'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/simulation-runs/get-simulation-run',
        description: 'Get a run for a simulation',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ simulation_id: Schema.String, simulation_run_id: Schema.String }),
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
              Schema.decodeTo(Schema.Array(SimulationsRunIncludeEnumSchema)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/simulations/:simulation_id/runs/:simulation_run_id/events',
    describeRoute({
      operationId: 'list-simulations-events',
      summary: 'List events for a simulation run',
      description:
        'Returns a paginated list of simulations. Use the query parameters to [page through results](https://developer.paddle.com/api-reference/about/pagination).',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(SimulationEventSchema),
                    meta: PaginatedMetaSchema,
                  }),
                ),
              ),
              examples: {
                'List events for a simulation run (200)': {
                  summary: 'List events for a simulation run (200)',
                  value: {
                    data: [
                      {
                        id: 'ntfsimevt_01j82hf8jrwjsf9337a35tqghp',
                        status: 'success',
                        event_type: 'adjustment.updated',
                        payload: {
                          id: 'adj_01hvgf2s84dr6reszzg29zbvcm',
                          items: [
                            {
                              id: 'adjitm_01hvgf2s84dr6reszzg2gx70gj',
                              type: 'partial',
                              amount: '100',
                              totals: { tax: '8', total: '100', subtotal: '92' },
                              item_id: 'txnitm_01hvcc94b7qgz60qmrqmbm19zw',
                              proration: null,
                            },
                          ],
                          action: 'refund',
                          reason: 'error',
                          status: 'pending_approval',
                          totals: {
                            fee: '5',
                            tax: '8',
                            total: '100',
                            earnings: '87',
                            subtotal: '92',
                            currency_code: 'USD',
                          },
                          created_at: '2024-04-15T08:48:20.239695Z',
                          updated_at: '2024-04-15T08:48:20.239695Z',
                          customer_id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                          currency_code: 'USD',
                          payout_totals: {
                            fee: '5',
                            tax: '8',
                            total: '100',
                            earnings: '87',
                            subtotal: '92',
                            currency_code: 'USD',
                          },
                          transaction_id: 'txn_01hvcc93znj3mpqt1tenkjb04y',
                          subscription_id: 'sub_01hvccbx32q2gb40sqx7n42430',
                          credit_applied_to_balance: null,
                        },
                        request: {
                          body: '{"event_id":"ntfsimevt_01j82hf8jrwjsf9337a35tqghp","event_type":"adjustment.updated","occurred_at":"2024-09-18T12:24:47.960617Z","data":{"id":"adj_01hvgf2s84dr6reszzg29zbvcm","items":[{"id":"adjitm_01hvgf2s84dr6reszzg2gx70gj","type":"partial","amount":"100","totals":{"tax":"8","total":"100","subtotal":"92"},"item_id":"txnitm_01hvcc94b7qgz60qmrqmbm19zw","proration":null}],"action":"refund","reason":"error","status":"pending_approval","totals":{"fee":"5","tax":"8","total":"100","earnings":"87","subtotal":"92","currency_code":"USD"},"created_at":"2024-04-15T08:48:20.239695Z","updated_at":"2024-04-15T08:48:20.239695Z","customer_id":"ctm_01hv6y1jedq4p1n0yqn5ba3ky4","currency_code":"USD","payout_totals":{"fee":"5","tax":"8","total":"100","earnings":"87","subtotal":"92","currency_code":"USD"},"transaction_id":"txn_01hvcc93znj3mpqt1tenkjb04y","subscription_id":"sub_01hvccbx32q2gb40sqx7n42430","credit_applied_to_balance":null}}',
                        },
                        response: {
                          body: '{"status":"SUCCESS","message":"Request handled by Hookdeck. Check your dashboard to inspect the request: https://dashboard.hookdeck.com/requests/req_6ob9lGLoCA2qKWS6VGXR","request_id":"req_6ob9lGLoCA2qKWS6VGXR"}',
                          status_code: 200,
                        },
                        created_at: '2024-09-18T12:24:47.960617Z',
                        updated_at: '2024-09-18T12:24:48.309530Z',
                      },
                    ],
                    meta: {
                      pagination: {
                        per_page: 50,
                        estimated_total: 1,
                        next: 'https://api.paddle.dev/simulations/ntfsim_01j82fs5pvrdse93e1kawqy2fr/runs/ntfsimrun_01j82hf8heprevaj34ez32gmwz/events?after=ntfsimevt_01j82hf8jrwjsf9337a35tqghp',
                        has_more: false,
                      },
                      request_id: 'f1726ebc-383d-45da-ab71-2c811b3c6ce8',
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
      tags: ['Simulation run events'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/simulation-events/list-simulation-events',
        description: 'List events for a simulation run',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ simulation_id: Schema.String, simulation_run_id: Schema.String }),
      ),
    ),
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
    '/simulations/:simulation_id/runs/:simulation_run_id/events/:simulation_event_id',
    describeRoute({
      operationId: 'get-simulation-event',
      summary: 'Get an event for a simulation run',
      description: 'Returns a simulation event using its ID.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: SimulationEventSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get an event for a simulation run (200)': {
                  summary: 'Get an event for a simulation run (200)',
                  value: {
                    data: {
                      id: 'ntfsimevt_01j82hf8jrwjsf9337a35tqghp',
                      status: 'success',
                      event_type: 'adjustment.updated',
                      payload: {
                        id: 'adj_01hvgf2s84dr6reszzg29zbvcm',
                        items: [
                          {
                            id: 'adjitm_01hvgf2s84dr6reszzg2gx70gj',
                            type: 'partial',
                            amount: '100',
                            totals: { tax: '8', total: '100', subtotal: '92' },
                            item_id: 'txnitm_01hvcc94b7qgz60qmrqmbm19zw',
                            proration: null,
                          },
                        ],
                        action: 'refund',
                        reason: 'error',
                        status: 'pending_approval',
                        totals: {
                          fee: '5',
                          tax: '8',
                          total: '100',
                          earnings: '87',
                          subtotal: '92',
                          currency_code: 'USD',
                        },
                        created_at: '2024-04-15T08:48:20.239695Z',
                        updated_at: '2024-04-15T08:48:20.239695Z',
                        customer_id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                        currency_code: 'USD',
                        payout_totals: {
                          fee: '5',
                          tax: '8',
                          total: '100',
                          earnings: '87',
                          subtotal: '92',
                          currency_code: 'USD',
                        },
                        transaction_id: 'txn_01hvcc93znj3mpqt1tenkjb04y',
                        subscription_id: 'sub_01hvccbx32q2gb40sqx7n42430',
                        credit_applied_to_balance: null,
                      },
                      request: {
                        body: '{"event_id":"ntfsimevt_01j82hf8jrwjsf9337a35tqghp","event_type":"adjustment.updated","occurred_at":"2024-09-18T12:24:47.960617Z","data":{"id":"adj_01hvgf2s84dr6reszzg29zbvcm","items":[{"id":"adjitm_01hvgf2s84dr6reszzg2gx70gj","type":"partial","amount":"100","totals":{"tax":"8","total":"100","subtotal":"92"},"item_id":"txnitm_01hvcc94b7qgz60qmrqmbm19zw","proration":null}],"action":"refund","reason":"error","status":"pending_approval","totals":{"fee":"5","tax":"8","total":"100","earnings":"87","subtotal":"92","currency_code":"USD"},"created_at":"2024-04-15T08:48:20.239695Z","updated_at":"2024-04-15T08:48:20.239695Z","customer_id":"ctm_01hv6y1jedq4p1n0yqn5ba3ky4","currency_code":"USD","payout_totals":{"fee":"5","tax":"8","total":"100","earnings":"87","subtotal":"92","currency_code":"USD"},"transaction_id":"txn_01hvcc93znj3mpqt1tenkjb04y","subscription_id":"sub_01hvccbx32q2gb40sqx7n42430","credit_applied_to_balance":null}}',
                      },
                      response: {
                        body: '{"status":"SUCCESS","message":"Request handled by Hookdeck. Check your dashboard to inspect the request: https://dashboard.hookdeck.com/requests/req_6ob9lGLoCA2qKWS6VGXR","request_id":"req_6ob9lGLoCA2qKWS6VGXR"}',
                        status_code: 200,
                      },
                      created_at: '2024-09-18T12:24:47.960617Z',
                      updated_at: '2024-09-18T12:24:48.309530Z',
                    },
                    meta: { request_id: '76421aed-4a64-4eb6-b14e-72407f5ec40e' },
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
      tags: ['Simulation run events'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/simulation-events/get-simulation-event',
        description: 'Get an event for a simulation run',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          simulation_id: Schema.String,
          simulation_run_id: Schema.String,
          simulation_event_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/:simulation_id/runs/:simulation_run_id/events/:simulation_event_id/replay',
    describeRoute({
      operationId: 'replay-simulation-run-event',
      summary: 'Replay an event for a simulation run',
      description:
        'Attempts to resend a simulation run log using its ID.\n\nPaddle creates a new simulation run log entity for the replay, related to the same simulation run.\n\nIf successful, your response includes the new simulation run log entity.',
      responses: {
        '202': {
          description:
            'The request has been accepted for processing, but processing has not yet completed.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: SimulationEventSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Replay an event for a simulation run (202)': {
                  summary: 'Replay an event for a simulation run (202)',
                  value: {
                    data: {
                      id: 'ntfsimevt_01j82j3tr93j99gfv26tsngc27',
                      status: 'pending',
                      event_type: 'address.created',
                      payload: {
                        id: 'add_01hv8gq3318ktkfengj2r75gfx',
                        city: 'New York',
                        region: 'NY',
                        status: 'active',
                        created_at: '2024-04-12T06:42:58.785Z',
                        first_line: '4050 Jefferson Plaza, 41st Floor',
                        updated_at: '2024-04-12T06:42:58.785Z',
                        custom_data: null,
                        customer_id: 'ctm_01hv6y1jedq4p1n0yqn5ba3ky4',
                        description: 'Head Office',
                        import_meta: null,
                        postal_code: '10021',
                        second_line: null,
                        country_code: 'US',
                      },
                      request: null,
                      response: null,
                      created_at: '2024-09-18T12:36:01.929359Z',
                      updated_at: '2024-09-18T12:37:35.659788Z',
                    },
                    meta: { request_id: '0369cb98-380b-40a9-bfd8-8ac4856c05f6' },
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
      tags: ['Simulation run events'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/simulation-events/replay-simulation-run-event',
        description: 'Replay an event for a simulation run',
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          simulation_id: Schema.String,
          simulation_run_id: Schema.String,
          simulation_event_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
