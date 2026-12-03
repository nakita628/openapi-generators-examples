import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BarInsightSchema,
  PieInsightSchema,
  LineInsightSchema,
  TextInsightSchema,
  UpdateBarInsightFromCallTableDTOSchema,
  UpdatePieInsightFromCallTableDTOSchema,
  UpdateLineInsightFromCallTableDTOSchema,
  UpdateTextInsightFromCallTableDTOSchema,
  CreateBarInsightFromCallTableDTOSchema,
  CreatePieInsightFromCallTableDTOSchema,
  CreateLineInsightFromCallTableDTOSchema,
  CreateTextInsightFromCallTableDTOSchema,
  InsightRunDTOSchema,
  InsightRunResponseSchema,
  InsightPaginatedResponseSchema,
  BoardSchema,
  CreateBoardDTOSchema,
  UpdateBoardDTOSchema,
  BoardPaginatedResponseSchema,
} from '../components'

export const reportingHandler = new Hono()
  .get(
    '/reporting/insight',
    describeRoute({
      operationId: 'InsightController_findAll',
      summary: 'Get Insights',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(InsightPaginatedResponseSchema) } },
        },
      },
      tags: ['Insight'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
          sortOrder: v.picklist(['ASC', 'DESC']),
          sortBy: v.picklist(['createdAt', 'duration', 'cost']),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          createdAtGt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtLt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtGe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtLe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtGt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtLt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtGe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtLe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/insight',
    describeRoute({
      operationId: 'InsightController_create',
      summary: 'Create Insight',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.intersect([BarInsightSchema, v.object({ type: v.literal('bar') })]),
                  v.intersect([PieInsightSchema, v.object({ type: v.literal('pie') })]),
                  v.intersect([LineInsightSchema, v.object({ type: v.literal('line') })]),
                  v.intersect([TextInsightSchema, v.object({ type: v.literal('text') })]),
                ]),
              ),
            },
          },
        },
      },
      tags: ['Insight'],
      security: [{ bearer: [] }],
    }),
    validator(
      'json',
      v.union([
        v.intersect([CreateBarInsightFromCallTableDTOSchema, v.object({ type: v.literal('bar') })]),
        v.intersect([CreatePieInsightFromCallTableDTOSchema, v.object({ type: v.literal('pie') })]),
        v.intersect([
          CreateLineInsightFromCallTableDTOSchema,
          v.object({ type: v.literal('line') }),
        ]),
        v.intersect([
          CreateTextInsightFromCallTableDTOSchema,
          v.object({ type: v.literal('text') }),
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reporting/insight/:id',
    describeRoute({
      operationId: 'InsightController_findOne',
      summary: 'Get Insight',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.intersect([BarInsightSchema, v.object({ type: v.literal('bar') })]),
                  v.intersect([PieInsightSchema, v.object({ type: v.literal('pie') })]),
                  v.intersect([LineInsightSchema, v.object({ type: v.literal('line') })]),
                  v.intersect([TextInsightSchema, v.object({ type: v.literal('text') })]),
                ]),
              ),
            },
          },
        },
      },
      tags: ['Insight'],
      security: [{ bearer: [] }],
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
  .delete(
    '/reporting/insight/:id',
    describeRoute({
      operationId: 'InsightController_remove',
      summary: 'Delete Insight',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.intersect([BarInsightSchema, v.object({ type: v.literal('bar') })]),
                  v.intersect([PieInsightSchema, v.object({ type: v.literal('pie') })]),
                  v.intersect([LineInsightSchema, v.object({ type: v.literal('line') })]),
                  v.intersect([TextInsightSchema, v.object({ type: v.literal('text') })]),
                ]),
              ),
            },
          },
        },
      },
      tags: ['Insight'],
      security: [{ bearer: [] }],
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
  .patch(
    '/reporting/insight/:id',
    describeRoute({
      operationId: 'InsightController_update',
      summary: 'Update Insight',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.intersect([BarInsightSchema, v.object({ type: v.literal('bar') })]),
                  v.intersect([PieInsightSchema, v.object({ type: v.literal('pie') })]),
                  v.intersect([LineInsightSchema, v.object({ type: v.literal('line') })]),
                  v.intersect([TextInsightSchema, v.object({ type: v.literal('text') })]),
                ]),
              ),
            },
          },
        },
      },
      tags: ['Insight'],
      security: [{ bearer: [] }],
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
    validator(
      'json',
      v.union([
        v.intersect([UpdateBarInsightFromCallTableDTOSchema, v.object({ type: v.literal('bar') })]),
        v.intersect([UpdatePieInsightFromCallTableDTOSchema, v.object({ type: v.literal('pie') })]),
        v.intersect([
          UpdateLineInsightFromCallTableDTOSchema,
          v.object({ type: v.literal('line') }),
        ]),
        v.intersect([
          UpdateTextInsightFromCallTableDTOSchema,
          v.object({ type: v.literal('text') }),
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/insight/:id/run',
    describeRoute({
      operationId: 'InsightController_run',
      summary: 'Run Insight',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(InsightRunResponseSchema) } },
        },
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(InsightRunResponseSchema) } },
        },
      },
      tags: ['Insight'],
      security: [{ bearer: [] }],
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
    validator('json', InsightRunDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/insight/preview',
    describeRoute({
      operationId: 'InsightController_preview',
      summary: 'Preview Insight',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(InsightRunResponseSchema) } },
        },
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(InsightRunResponseSchema) } },
        },
      },
      tags: ['Insight'],
      security: [{ bearer: [] }],
    }),
    validator(
      'json',
      v.union([
        v.intersect([CreateBarInsightFromCallTableDTOSchema, v.object({ type: v.literal('bar') })]),
        v.intersect([CreatePieInsightFromCallTableDTOSchema, v.object({ type: v.literal('pie') })]),
        v.intersect([
          CreateLineInsightFromCallTableDTOSchema,
          v.object({ type: v.literal('line') }),
        ]),
        v.intersect([
          CreateTextInsightFromCallTableDTOSchema,
          v.object({ type: v.literal('text') }),
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reporting/board',
    describeRoute({
      operationId: 'BoardController_findAll',
      summary: 'Get Boards',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(BoardPaginatedResponseSchema) } },
        },
      },
      tags: ['Board'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
          sortOrder: v.picklist(['ASC', 'DESC']),
          sortBy: v.picklist(['createdAt', 'duration', 'cost']),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          createdAtGt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtLt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtGe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtLe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtGt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtLt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtGe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtLe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/board',
    describeRoute({
      operationId: 'BoardController_create',
      summary: 'Create Board',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(BoardSchema) } },
        },
      },
      tags: ['Board'],
      security: [{ bearer: [] }],
    }),
    validator('json', CreateBoardDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reporting/board/default/metrics-overview',
    describeRoute({
      operationId: 'BoardController_metricsOverviewEnsure',
      summary: 'Get Default Metrics Overview Board',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(BoardSchema) } },
        },
      },
      tags: ['Board'],
      security: [{ bearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reporting/board/:id',
    describeRoute({
      operationId: 'BoardController_findOne',
      summary: 'Get Board',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(BoardSchema) } },
        },
      },
      tags: ['Board'],
      security: [{ bearer: [] }],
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
  .delete(
    '/reporting/board/:id',
    describeRoute({
      operationId: 'BoardController_remove',
      summary: 'Delete Board',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(BoardSchema) } },
        },
      },
      tags: ['Board'],
      security: [{ bearer: [] }],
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
  .patch(
    '/reporting/board/:id',
    describeRoute({
      operationId: 'BoardController_update',
      summary: 'Update Board',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(BoardSchema) } },
        },
      },
      tags: ['Board'],
      security: [{ bearer: [] }],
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
    validator('json', UpdateBoardDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
