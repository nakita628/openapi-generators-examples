import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'id?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': "'ASC' | 'DESC'",
        'sortBy?': "'createdAt' | 'duration' | 'cost'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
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
                type(
                  type(
                    type(type(BarInsightSchema).and({ type: "'bar'" })).or(
                      type(PieInsightSchema).and({ type: "'pie'" }),
                    ),
                  ).or(type(LineInsightSchema).and({ type: "'line'" })),
                ).or(type(TextInsightSchema).and({ type: "'text'" })),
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
      type(
        type(
          type(type(CreateBarInsightFromCallTableDTOSchema).and({ type: "'bar'" })).or(
            type(CreatePieInsightFromCallTableDTOSchema).and({ type: "'pie'" }),
          ),
        ).or(type(CreateLineInsightFromCallTableDTOSchema).and({ type: "'line'" })),
      ).or(type(CreateTextInsightFromCallTableDTOSchema).and({ type: "'text'" })),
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
                type(
                  type(
                    type(type(BarInsightSchema).and({ type: "'bar'" })).or(
                      type(PieInsightSchema).and({ type: "'pie'" }),
                    ),
                  ).or(type(LineInsightSchema).and({ type: "'line'" })),
                ).or(type(TextInsightSchema).and({ type: "'text'" })),
              ),
            },
          },
        },
      },
      tags: ['Insight'],
      security: [{ bearer: [] }],
    }),
    validator('param', type({ id: 'string.uuid' })),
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
                type(
                  type(
                    type(type(BarInsightSchema).and({ type: "'bar'" })).or(
                      type(PieInsightSchema).and({ type: "'pie'" }),
                    ),
                  ).or(type(LineInsightSchema).and({ type: "'line'" })),
                ).or(type(TextInsightSchema).and({ type: "'text'" })),
              ),
            },
          },
        },
      },
      tags: ['Insight'],
      security: [{ bearer: [] }],
    }),
    validator('param', type({ id: 'string.uuid' })),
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
                type(
                  type(
                    type(type(BarInsightSchema).and({ type: "'bar'" })).or(
                      type(PieInsightSchema).and({ type: "'pie'" }),
                    ),
                  ).or(type(LineInsightSchema).and({ type: "'line'" })),
                ).or(type(TextInsightSchema).and({ type: "'text'" })),
              ),
            },
          },
        },
      },
      tags: ['Insight'],
      security: [{ bearer: [] }],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type(
        type(
          type(type(UpdateBarInsightFromCallTableDTOSchema).and({ type: "'bar'" })).or(
            type(UpdatePieInsightFromCallTableDTOSchema).and({ type: "'pie'" }),
          ),
        ).or(type(UpdateLineInsightFromCallTableDTOSchema).and({ type: "'line'" })),
      ).or(type(UpdateTextInsightFromCallTableDTOSchema).and({ type: "'text'" })),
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
    validator('param', type({ id: 'string.uuid' })),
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
      type(
        type(
          type(type(CreateBarInsightFromCallTableDTOSchema).and({ type: "'bar'" })).or(
            type(CreatePieInsightFromCallTableDTOSchema).and({ type: "'pie'" }),
          ),
        ).or(type(CreateLineInsightFromCallTableDTOSchema).and({ type: "'line'" })),
      ).or(type(CreateTextInsightFromCallTableDTOSchema).and({ type: "'text'" })),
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
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': "'ASC' | 'DESC'",
        'sortBy?': "'createdAt' | 'duration' | 'cost'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('json', UpdateBoardDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
