import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PaginatedReviewListSchema, ReviewSchema } from '../components'

export const reviewsHandler = new Hono()
  .get(
    '/reviews/',
    describeRoute({
      operationId: 'reviews_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(PaginatedReviewListSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(PaginatedReviewListSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['reviews'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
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
          format: v.picklist(['json', 'xlsx']),
          ordering: v.string(),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          tracker: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reviews/',
    describeRoute({
      operationId: 'reviews_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(ReviewSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(ReviewSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }, {}],
      tags: ['reviews'],
    }),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
    validator('json', ReviewSchema),
    validator(
      'form',
      v.object({
        comment: v.optional(v.string()),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        last_assignee: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        last_task: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        rating: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 5 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(5),
        ),
        tracker: v.pipe(v.string(), v.url()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reviews/:id/',
    describeRoute({
      operationId: 'reviews_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(ReviewSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(ReviewSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['reviews'],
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
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
    (c) => { throw new Error('Not implemented') },
  )
