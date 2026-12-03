import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AssigneeProximityEnumSchema,
  LocationTypeEnumSchema,
  OrderSerializerV2Schema,
  PaginatedOrderSerializerV2ListSchema,
  PatchedOrderSerializerV2Schema,
  TaskCategoryEnumSchema,
  TaskStateEnumSchema,
} from '../components'

export const ordersHandler = new Hono()
  .get(
    '/orders/',
    describeRoute({
      operationId: 'orders_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(PaginatedOrderSerializerV2ListSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['orders'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          account: v.string(),
          created_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          created_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          created_at__gt: v.string(),
          created_at__gt_or_isnull: v.string(),
          created_at__gte: v.string(),
          created_at__gte_or_isnull: v.string(),
          created_at__lt: v.string(),
          created_at__lt_or_isnull: v.string(),
          created_at__lte: v.string(),
          created_at__lte_or_isnull: v.string(),
          cursor: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          external_id: v.string(),
          id: v.string(),
          ordering: v.string(),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          reference: v.string(),
          search: v.string(),
          updated_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          updated_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          updated_at__gt: v.string(),
          updated_at__gt_or_isnull: v.string(),
          updated_at__gte: v.string(),
          updated_at__gte_or_isnull: v.string(),
          updated_at__lt: v.string(),
          updated_at__lt_or_isnull: v.string(),
          updated_at__lte: v.string(),
          updated_at__lte_or_isnull: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/',
    describeRoute({
      operationId: 'orders_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(OrderSerializerV2Schema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['orders'],
    }),
    validator('json', OrderSerializerV2Schema),
    validator(
      'form',
      v.object({
        account: v.pipe(v.string(), v.url()),
        auto_assign: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        client: v.optional(v.pipe(v.string(), v.url())),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        description: v.optional(v.string()),
        documents: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.url())),
          ),
          v.metadata({ readOnly: true }),
        ),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        id: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        orderer: v.optional(
          v.partial(
            v.object({
              company: v.pipe(v.string(), v.maxCodePoints(200)),
              emails: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(100))),
              ),
              name: v.pipe(v.string(), v.maxCodePoints(200)),
              notes: v.string(),
              phones: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(100))),
              ),
            }),
          ),
        ),
        reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        tasks: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.url())),
          ),
        ),
        tasks_data: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.object({
                  account: v.pipe(v.string(), v.url()),
                  actions: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
                  address: v.optional(
                    v.object({
                      apartment_number: v.optional(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
                      ),
                      city: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                      country: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                      country_code: v.optional(v.pipe(v.string(), v.maxCodePoints(2))),
                      formatted_address: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                      geocode_failed_at: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      geocoded_at: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      google_place_id: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                      house_number: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                      location: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.object({
                              coordinates: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                ),
                                v.length(2),
                              ),
                              type: LocationTypeEnumSchema,
                            }),
                          ),
                        ),
                      ),
                      point_of_interest: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                      postal_code: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                      raw_address: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                      state: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                      street: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
                    }),
                  ),
                  assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  assignee_proximity: v.pipe(
                    AssigneeProximityEnumSchema,
                    v.metadata({ readOnly: true }),
                  ),
                  auto_assign: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                  ),
                  barcodes: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.maxCodePoints(128))),
                    ),
                  ),
                  cancelled_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  category: v.optional(TaskCategoryEnumSchema),
                  complete_after: v.optional(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  complete_before: v.optional(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  completed_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  contact: v.optional(
                    v.partial(
                      v.object({
                        company: v.pipe(v.string(), v.maxCodePoints(200)),
                        emails: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.maxCodePoints(100))),
                        ),
                        name: v.pipe(v.string(), v.maxCodePoints(200)),
                        notes: v.string(),
                        phones: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.maxCodePoints(100))),
                        ),
                      }),
                    ),
                  ),
                  contact_address: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.url())),
                      v.metadata({ writeOnly: true }),
                    ),
                  ),
                  contact_address_external_id: v.optional(
                    v.pipe(v.nullable(v.string()), v.metadata({ writeOnly: true })),
                  ),
                  counts: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
                  created_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  description: v.optional(v.string()),
                  documents: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.url())),
                    ),
                  ),
                  duration: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(v.object({})),
                    ),
                  ),
                  external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
                  forms: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
                  id: v.optional(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                    ),
                  ),
                  issues: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  metafields: v.optional(v.record(v.string(), v.any())),
                  order: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  orderer: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.url())),
                      v.metadata({ writeOnly: true }),
                    ),
                  ),
                  orderer_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
                  position: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number', minimum: 0, maximum: 253402300799 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(0),
                          v.maxValue(253402300799),
                        ),
                      ),
                    ),
                  ),
                  priority: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                  reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                  route: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  scheduled_time: v.optional(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  signatures: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.url())),
                    ),
                  ),
                  size: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                minimum: -2147483648,
                                maximum: 2147483647,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  state: v.pipe(TaskStateEnumSchema, v.metadata({ readOnly: true })),
                  trackers: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.url())),
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  updated_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
                }),
              ),
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:id/',
    describeRoute({
      operationId: 'orders_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(OrderSerializerV2Schema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['orders'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:id/',
    describeRoute({
      operationId: 'orders_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(OrderSerializerV2Schema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['orders'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', OrderSerializerV2Schema),
    validator(
      'form',
      v.object({
        account: v.pipe(v.string(), v.url()),
        auto_assign: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        client: v.optional(v.pipe(v.string(), v.url())),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        description: v.optional(v.string()),
        documents: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.url())),
          ),
          v.metadata({ readOnly: true }),
        ),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        id: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        orderer: v.optional(
          v.partial(
            v.object({
              company: v.pipe(v.string(), v.maxCodePoints(200)),
              emails: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(100))),
              ),
              name: v.pipe(v.string(), v.maxCodePoints(200)),
              notes: v.string(),
              phones: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(100))),
              ),
            }),
          ),
        ),
        reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        tasks: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.url())),
          ),
        ),
        tasks_data: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.object({
                  account: v.pipe(v.string(), v.url()),
                  actions: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
                  address: v.optional(
                    v.object({
                      apartment_number: v.optional(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
                      ),
                      city: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                      country: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                      country_code: v.optional(v.pipe(v.string(), v.maxCodePoints(2))),
                      formatted_address: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                      geocode_failed_at: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      geocoded_at: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      google_place_id: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                      house_number: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                      location: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.object({
                              coordinates: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                ),
                                v.length(2),
                              ),
                              type: LocationTypeEnumSchema,
                            }),
                          ),
                        ),
                      ),
                      point_of_interest: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                      postal_code: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                      raw_address: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                      state: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                      street: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
                    }),
                  ),
                  assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  assignee_proximity: v.pipe(
                    AssigneeProximityEnumSchema,
                    v.metadata({ readOnly: true }),
                  ),
                  auto_assign: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                  ),
                  barcodes: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.maxCodePoints(128))),
                    ),
                  ),
                  cancelled_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  category: v.optional(TaskCategoryEnumSchema),
                  complete_after: v.optional(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  complete_before: v.optional(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  completed_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  contact: v.optional(
                    v.partial(
                      v.object({
                        company: v.pipe(v.string(), v.maxCodePoints(200)),
                        emails: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.maxCodePoints(100))),
                        ),
                        name: v.pipe(v.string(), v.maxCodePoints(200)),
                        notes: v.string(),
                        phones: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.maxCodePoints(100))),
                        ),
                      }),
                    ),
                  ),
                  contact_address: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.url())),
                      v.metadata({ writeOnly: true }),
                    ),
                  ),
                  contact_address_external_id: v.optional(
                    v.pipe(v.nullable(v.string()), v.metadata({ writeOnly: true })),
                  ),
                  counts: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
                  created_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  description: v.optional(v.string()),
                  documents: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.url())),
                    ),
                  ),
                  duration: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(v.object({})),
                    ),
                  ),
                  external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
                  forms: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
                  id: v.optional(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                    ),
                  ),
                  issues: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  metafields: v.optional(v.record(v.string(), v.any())),
                  order: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  orderer: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.url())),
                      v.metadata({ writeOnly: true }),
                    ),
                  ),
                  orderer_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
                  position: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number', minimum: 0, maximum: 253402300799 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(0),
                          v.maxValue(253402300799),
                        ),
                      ),
                    ),
                  ),
                  priority: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                  reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                  route: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  scheduled_time: v.optional(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  signatures: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.url())),
                    ),
                  ),
                  size: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                minimum: -2147483648,
                                maximum: 2147483647,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  state: v.pipe(TaskStateEnumSchema, v.metadata({ readOnly: true })),
                  trackers: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.url())),
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  updated_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
                }),
              ),
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orders/:id/',
    describeRoute({
      operationId: 'orders_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(OrderSerializerV2Schema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['orders'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', PatchedOrderSerializerV2Schema),
    validator(
      'form',
      v.partial(
        v.object({
          account: v.pipe(v.string(), v.url()),
          auto_assign: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          client: v.pipe(v.string(), v.url()),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
          created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
          description: v.string(),
          documents: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.url())),
            ),
            v.metadata({ readOnly: true }),
          ),
          external_id: v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
          id: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          orderer: v.partial(
            v.object({
              company: v.pipe(v.string(), v.maxCodePoints(200)),
              emails: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(100))),
              ),
              name: v.pipe(v.string(), v.maxCodePoints(200)),
              notes: v.string(),
              phones: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(100))),
              ),
            }),
          ),
          reference: v.pipe(v.string(), v.maxCodePoints(100)),
          tasks: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.url())),
          ),
          tasks_data: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.object({
                  account: v.pipe(v.string(), v.url()),
                  actions: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
                  address: v.optional(
                    v.object({
                      apartment_number: v.optional(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
                      ),
                      city: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                      country: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                      country_code: v.optional(v.pipe(v.string(), v.maxCodePoints(2))),
                      formatted_address: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                      geocode_failed_at: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      geocoded_at: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      google_place_id: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                      house_number: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                      location: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.object({
                              coordinates: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                ),
                                v.length(2),
                              ),
                              type: LocationTypeEnumSchema,
                            }),
                          ),
                        ),
                      ),
                      point_of_interest: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                      postal_code: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                      raw_address: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
                      state: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                      street: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
                    }),
                  ),
                  assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  assignee_proximity: v.pipe(
                    AssigneeProximityEnumSchema,
                    v.metadata({ readOnly: true }),
                  ),
                  auto_assign: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                  ),
                  barcodes: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.maxCodePoints(128))),
                    ),
                  ),
                  cancelled_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  category: v.optional(TaskCategoryEnumSchema),
                  complete_after: v.optional(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  complete_before: v.optional(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  completed_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  contact: v.optional(
                    v.partial(
                      v.object({
                        company: v.pipe(v.string(), v.maxCodePoints(200)),
                        emails: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.maxCodePoints(100))),
                        ),
                        name: v.pipe(v.string(), v.maxCodePoints(200)),
                        notes: v.string(),
                        phones: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.maxCodePoints(100))),
                        ),
                      }),
                    ),
                  ),
                  contact_address: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.url())),
                      v.metadata({ writeOnly: true }),
                    ),
                  ),
                  contact_address_external_id: v.optional(
                    v.pipe(v.nullable(v.string()), v.metadata({ writeOnly: true })),
                  ),
                  counts: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
                  created_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  description: v.optional(v.string()),
                  documents: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.url())),
                    ),
                  ),
                  duration: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(v.object({})),
                    ),
                  ),
                  external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
                  forms: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
                  id: v.optional(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                    ),
                  ),
                  issues: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  metafields: v.optional(v.record(v.string(), v.any())),
                  order: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  orderer: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.url())),
                      v.metadata({ writeOnly: true }),
                    ),
                  ),
                  orderer_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
                  position: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number', minimum: 0, maximum: 253402300799 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(0),
                          v.maxValue(253402300799),
                        ),
                      ),
                    ),
                  ),
                  priority: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                  reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
                  route: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  scheduled_time: v.optional(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  signatures: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.url())),
                    ),
                  ),
                  size: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                minimum: -2147483648,
                                maximum: 2147483647,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  state: v.pipe(TaskStateEnumSchema, v.metadata({ readOnly: true })),
                  trackers: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.url())),
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  updated_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
                }),
              ),
            ),
            v.metadata({ writeOnly: true }),
          ),
          updated_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
          url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
