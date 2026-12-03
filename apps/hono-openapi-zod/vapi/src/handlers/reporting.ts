import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        id: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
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
                z.xor([
                  z.intersection(BarInsightSchema, z.object({ type: z.literal('bar') })),
                  z.intersection(PieInsightSchema, z.object({ type: z.literal('pie') })),
                  z.intersection(LineInsightSchema, z.object({ type: z.literal('line') })),
                  z.intersection(TextInsightSchema, z.object({ type: z.literal('text') })),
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
      z.xor([
        z.intersection(
          CreateBarInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('bar') }),
        ),
        z.intersection(
          CreatePieInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('pie') }),
        ),
        z.intersection(
          CreateLineInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('line') }),
        ),
        z.intersection(
          CreateTextInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('text') }),
        ),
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
                z.xor([
                  z.intersection(BarInsightSchema, z.object({ type: z.literal('bar') })),
                  z.intersection(PieInsightSchema, z.object({ type: z.literal('pie') })),
                  z.intersection(LineInsightSchema, z.object({ type: z.literal('line') })),
                  z.intersection(TextInsightSchema, z.object({ type: z.literal('text') })),
                ]),
              ),
            },
          },
        },
      },
      tags: ['Insight'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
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
                z.xor([
                  z.intersection(BarInsightSchema, z.object({ type: z.literal('bar') })),
                  z.intersection(PieInsightSchema, z.object({ type: z.literal('pie') })),
                  z.intersection(LineInsightSchema, z.object({ type: z.literal('line') })),
                  z.intersection(TextInsightSchema, z.object({ type: z.literal('text') })),
                ]),
              ),
            },
          },
        },
      },
      tags: ['Insight'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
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
                z.xor([
                  z.intersection(BarInsightSchema, z.object({ type: z.literal('bar') })),
                  z.intersection(PieInsightSchema, z.object({ type: z.literal('pie') })),
                  z.intersection(LineInsightSchema, z.object({ type: z.literal('line') })),
                  z.intersection(TextInsightSchema, z.object({ type: z.literal('text') })),
                ]),
              ),
            },
          },
        },
      },
      tags: ['Insight'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.xor([
        z.intersection(
          UpdateBarInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('bar') }),
        ),
        z.intersection(
          UpdatePieInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('pie') }),
        ),
        z.intersection(
          UpdateLineInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('line') }),
        ),
        z.intersection(
          UpdateTextInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('text') }),
        ),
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
    validator('param', z.object({ id: z.uuid() })),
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
      z.xor([
        z.intersection(
          CreateBarInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('bar') }),
        ),
        z.intersection(
          CreatePieInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('pie') }),
        ),
        z.intersection(
          CreateLineInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('line') }),
        ),
        z.intersection(
          CreateTextInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('text') }),
        ),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator('json', UpdateBoardDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
