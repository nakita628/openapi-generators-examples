import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'account?': 'string',
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': 'string',
        'created_at__gt_or_isnull?': 'string',
        'created_at__gte?': 'string',
        'created_at__gte_or_isnull?': 'string',
        'created_at__lt?': 'string',
        'created_at__lt_or_isnull?': 'string',
        'created_at__lte?': 'string',
        'created_at__lte_or_isnull?': 'string',
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'external_id?': 'string',
        'id?': 'string',
        'ordering?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'reference?': 'string',
        'search?': 'string',
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': 'string',
        'updated_at__gt_or_isnull?': 'string',
        'updated_at__gte?': 'string',
        'updated_at__gte_or_isnull?': 'string',
        'updated_at__lt?': 'string',
        'updated_at__lt_or_isnull?': 'string',
        'updated_at__lte?': 'string',
        'updated_at__lte_or_isnull?': 'string',
      }),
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
      type({
        account: 'string.url',
        'auto_assign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'client?': 'string.url',
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_by: 'string.url',
        'description?': 'string',
        documents: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.url[]'),
        'external_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'id?': 'string.uuid | null',
        'orderer?': type({
          'company?': type('string').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
          'emails?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).array(),
          ),
          'name?': type('string').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
          'notes?': 'string',
          'phones?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).array(),
          ),
        }),
        'reference?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'tasks?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.url[]'),
        'tasks_data?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              account: 'string.url',
              actions: type({ '[string]': 'unknown' }),
              'address?': type({
                'apartment_number?': type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  ),
                ).or('null'),
                'city?': type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
                'country?': type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
                'country_code?': type('string').narrow(
                  (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
                ),
                'formatted_address?': type('string').narrow(
                  (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
                ),
                geocode_failed_at: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                geocoded_at: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                'google_place_id?': type('string').narrow(
                  (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
                ),
                'house_number?': type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
                'location?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type({
                      coordinates: type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type(
                            type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            }),
                          ).array(),
                        ).and(type('unknown[] == 2')),
                      ),
                      type: LocationTypeEnumSchema,
                    }),
                  ).or('null'),
                ),
                'point_of_interest?': type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
                'postal_code?': type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
                'raw_address?': type('string').narrow(
                  (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
                ),
                'state?': type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
                'street?': type('string').narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                ),
              }),
              'assignee?': 'string.url | null',
              assignee_proximity: AssigneeProximityEnumSchema,
              'auto_assign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'barcodes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
                  ),
                ).array(),
              ),
              cancelled_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'category?': TaskCategoryEnumSchema,
              'complete_after?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'complete_before?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              completed_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'contact?': type({
                'company?': type('string').narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                ),
                'emails?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                    ),
                  ).array(),
                ),
                'name?': type('string').narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                ),
                'notes?': 'string',
                'phones?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                    ),
                  ).array(),
                ),
              }),
              'contact_address?': 'string.url | null',
              'contact_address_external_id?': 'string | null',
              counts: type({ '[string]': 'unknown' }),
              created_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'description?': 'string',
              'documents?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string.url[]'),
              'duration?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(type({})).or('null'),
              ),
              'external_id?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
              ).or('null'),
              forms: type({ '[string]': 'unknown' }),
              'id?': 'string.uuid | null',
              issues: type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              'metafields?': type({ '[string]': 'unknown' }),
              'order?': 'string.url | null',
              'orderer?': 'string.url | null',
              orderer_name: 'string',
              'position?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .to('number >= 0 & number <= 253402300799'),
                ).or('null'),
              ),
              'priority?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'reference?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'route?': 'string.url | null',
              'scheduled_time?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'signatures?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string.url[]'),
              'size?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                    ).array(),
                  ),
                ).or('null'),
              ),
              state: TaskStateEnumSchema,
              trackers: type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string.url[]'),
              updated_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              url: 'string.url',
            }),
          ).array(),
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: 'string.url',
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('json', OrderSerializerV2Schema),
    validator(
      'form',
      type({
        account: 'string.url',
        'auto_assign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'client?': 'string.url',
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_by: 'string.url',
        'description?': 'string',
        documents: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.url[]'),
        'external_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'id?': 'string.uuid | null',
        'orderer?': type({
          'company?': type('string').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
          'emails?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).array(),
          ),
          'name?': type('string').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
          'notes?': 'string',
          'phones?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).array(),
          ),
        }),
        'reference?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'tasks?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.url[]'),
        'tasks_data?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              account: 'string.url',
              actions: type({ '[string]': 'unknown' }),
              'address?': type({
                'apartment_number?': type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  ),
                ).or('null'),
                'city?': type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
                'country?': type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
                'country_code?': type('string').narrow(
                  (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
                ),
                'formatted_address?': type('string').narrow(
                  (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
                ),
                geocode_failed_at: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                geocoded_at: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                'google_place_id?': type('string').narrow(
                  (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
                ),
                'house_number?': type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
                'location?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type({
                      coordinates: type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type(
                            type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            }),
                          ).array(),
                        ).and(type('unknown[] == 2')),
                      ),
                      type: LocationTypeEnumSchema,
                    }),
                  ).or('null'),
                ),
                'point_of_interest?': type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
                'postal_code?': type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
                'raw_address?': type('string').narrow(
                  (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
                ),
                'state?': type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
                'street?': type('string').narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                ),
              }),
              'assignee?': 'string.url | null',
              assignee_proximity: AssigneeProximityEnumSchema,
              'auto_assign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'barcodes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
                  ),
                ).array(),
              ),
              cancelled_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'category?': TaskCategoryEnumSchema,
              'complete_after?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'complete_before?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              completed_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'contact?': type({
                'company?': type('string').narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                ),
                'emails?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                    ),
                  ).array(),
                ),
                'name?': type('string').narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                ),
                'notes?': 'string',
                'phones?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                    ),
                  ).array(),
                ),
              }),
              'contact_address?': 'string.url | null',
              'contact_address_external_id?': 'string | null',
              counts: type({ '[string]': 'unknown' }),
              created_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'description?': 'string',
              'documents?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string.url[]'),
              'duration?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(type({})).or('null'),
              ),
              'external_id?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
              ).or('null'),
              forms: type({ '[string]': 'unknown' }),
              'id?': 'string.uuid | null',
              issues: type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              'metafields?': type({ '[string]': 'unknown' }),
              'order?': 'string.url | null',
              'orderer?': 'string.url | null',
              orderer_name: 'string',
              'position?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .to('number >= 0 & number <= 253402300799'),
                ).or('null'),
              ),
              'priority?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'reference?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'route?': 'string.url | null',
              'scheduled_time?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'signatures?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string.url[]'),
              'size?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                    ).array(),
                  ),
                ).or('null'),
              ),
              state: TaskStateEnumSchema,
              trackers: type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string.url[]'),
              updated_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              url: 'string.url',
            }),
          ).array(),
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: 'string.url',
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
    validator('param', type({ id: 'string.uuid' })),
    validator('json', PatchedOrderSerializerV2Schema),
    validator(
      'form',
      type({
        'account?': 'string.url',
        'auto_assign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'client?': 'string.url',
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_by?': 'string.url',
        'description?': 'string',
        'documents?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.url[]'),
        'external_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'id?': 'string.uuid | null',
        'orderer?': type({
          'company?': type('string').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
          'emails?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).array(),
          ),
          'name?': type('string').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
          'notes?': 'string',
          'phones?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).array(),
          ),
        }),
        'reference?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'tasks?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.url[]'),
        'tasks_data?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              account: 'string.url',
              actions: type({ '[string]': 'unknown' }),
              'address?': type({
                'apartment_number?': type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  ),
                ).or('null'),
                'city?': type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
                'country?': type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
                'country_code?': type('string').narrow(
                  (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
                ),
                'formatted_address?': type('string').narrow(
                  (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
                ),
                geocode_failed_at: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                geocoded_at: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                'google_place_id?': type('string').narrow(
                  (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
                ),
                'house_number?': type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
                'location?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type({
                      coordinates: type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type(
                            type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            }),
                          ).array(),
                        ).and(type('unknown[] == 2')),
                      ),
                      type: LocationTypeEnumSchema,
                    }),
                  ).or('null'),
                ),
                'point_of_interest?': type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
                'postal_code?': type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
                'raw_address?': type('string').narrow(
                  (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
                ),
                'state?': type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
                'street?': type('string').narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                ),
              }),
              'assignee?': 'string.url | null',
              assignee_proximity: AssigneeProximityEnumSchema,
              'auto_assign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'barcodes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
                  ),
                ).array(),
              ),
              cancelled_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'category?': TaskCategoryEnumSchema,
              'complete_after?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'complete_before?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              completed_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'contact?': type({
                'company?': type('string').narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                ),
                'emails?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                    ),
                  ).array(),
                ),
                'name?': type('string').narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                ),
                'notes?': 'string',
                'phones?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                    ),
                  ).array(),
                ),
              }),
              'contact_address?': 'string.url | null',
              'contact_address_external_id?': 'string | null',
              counts: type({ '[string]': 'unknown' }),
              created_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'description?': 'string',
              'documents?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string.url[]'),
              'duration?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(type({})).or('null'),
              ),
              'external_id?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
              ).or('null'),
              forms: type({ '[string]': 'unknown' }),
              'id?': 'string.uuid | null',
              issues: type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              'metafields?': type({ '[string]': 'unknown' }),
              'order?': 'string.url | null',
              'orderer?': 'string.url | null',
              orderer_name: 'string',
              'position?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .to('number >= 0 & number <= 253402300799'),
                ).or('null'),
              ),
              'priority?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'reference?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'route?': 'string.url | null',
              'scheduled_time?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'signatures?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string.url[]'),
              'size?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                    ).array(),
                  ),
                ).or('null'),
              ),
              state: TaskStateEnumSchema,
              trackers: type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string.url[]'),
              updated_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              url: 'string.url',
            }),
          ).array(),
        ),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': 'string.url',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
