import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const reportingHandler = new Hono()
  .get(
    '/reporting/insight',
    describeRoute({
      operationId: 'InsightController_findAll',
      summary: 'Get Insights',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InsightPaginatedResponseSchema)),
            },
          },
        },
      },
      tags: ['Insight'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
          sortBy: Type.Optional(
            Type.Union([Type.Literal('createdAt'), Type.Literal('duration'), Type.Literal('cost')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([BarInsightSchema, Type.Object({ type: Type.Literal('bar') })]),
                    Type.Intersect([PieInsightSchema, Type.Object({ type: Type.Literal('pie') })]),
                    Type.Intersect([
                      LineInsightSchema,
                      Type.Object({ type: Type.Literal('line') }),
                    ]),
                    Type.Intersect([
                      TextInsightSchema,
                      Type.Object({ type: Type.Literal('text') }),
                    ]),
                  ]),
                ),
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
      toStandardSchemaV1(
        Type.Union([
          Type.Intersect([
            CreateBarInsightFromCallTableDTOSchema,
            Type.Object({ type: Type.Literal('bar') }),
          ]),
          Type.Intersect([
            CreatePieInsightFromCallTableDTOSchema,
            Type.Object({ type: Type.Literal('pie') }),
          ]),
          Type.Intersect([
            CreateLineInsightFromCallTableDTOSchema,
            Type.Object({ type: Type.Literal('line') }),
          ]),
          Type.Intersect([
            CreateTextInsightFromCallTableDTOSchema,
            Type.Object({ type: Type.Literal('text') }),
          ]),
        ]),
      ),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([BarInsightSchema, Type.Object({ type: Type.Literal('bar') })]),
                    Type.Intersect([PieInsightSchema, Type.Object({ type: Type.Literal('pie') })]),
                    Type.Intersect([
                      LineInsightSchema,
                      Type.Object({ type: Type.Literal('line') }),
                    ]),
                    Type.Intersect([
                      TextInsightSchema,
                      Type.Object({ type: Type.Literal('text') }),
                    ]),
                  ]),
                ),
              ),
            },
          },
        },
      },
      tags: ['Insight'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([BarInsightSchema, Type.Object({ type: Type.Literal('bar') })]),
                    Type.Intersect([PieInsightSchema, Type.Object({ type: Type.Literal('pie') })]),
                    Type.Intersect([
                      LineInsightSchema,
                      Type.Object({ type: Type.Literal('line') }),
                    ]),
                    Type.Intersect([
                      TextInsightSchema,
                      Type.Object({ type: Type.Literal('text') }),
                    ]),
                  ]),
                ),
              ),
            },
          },
        },
      },
      tags: ['Insight'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([BarInsightSchema, Type.Object({ type: Type.Literal('bar') })]),
                    Type.Intersect([PieInsightSchema, Type.Object({ type: Type.Literal('pie') })]),
                    Type.Intersect([
                      LineInsightSchema,
                      Type.Object({ type: Type.Literal('line') }),
                    ]),
                    Type.Intersect([
                      TextInsightSchema,
                      Type.Object({ type: Type.Literal('text') }),
                    ]),
                  ]),
                ),
              ),
            },
          },
        },
      },
      tags: ['Insight'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Intersect([
            UpdateBarInsightFromCallTableDTOSchema,
            Type.Object({ type: Type.Literal('bar') }),
          ]),
          Type.Intersect([
            UpdatePieInsightFromCallTableDTOSchema,
            Type.Object({ type: Type.Literal('pie') }),
          ]),
          Type.Intersect([
            UpdateLineInsightFromCallTableDTOSchema,
            Type.Object({ type: Type.Literal('line') }),
          ]),
          Type.Intersect([
            UpdateTextInsightFromCallTableDTOSchema,
            Type.Object({ type: Type.Literal('text') }),
          ]),
        ]),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InsightRunResponseSchema)) },
          },
        },
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InsightRunResponseSchema)) },
          },
        },
      },
      tags: ['Insight'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(InsightRunDTOSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InsightRunResponseSchema)) },
          },
        },
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InsightRunResponseSchema)) },
          },
        },
      },
      tags: ['Insight'],
      security: [{ bearer: [] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Intersect([
            CreateBarInsightFromCallTableDTOSchema,
            Type.Object({ type: Type.Literal('bar') }),
          ]),
          Type.Intersect([
            CreatePieInsightFromCallTableDTOSchema,
            Type.Object({ type: Type.Literal('pie') }),
          ]),
          Type.Intersect([
            CreateLineInsightFromCallTableDTOSchema,
            Type.Object({ type: Type.Literal('line') }),
          ]),
          Type.Intersect([
            CreateTextInsightFromCallTableDTOSchema,
            Type.Object({ type: Type.Literal('text') }),
          ]),
        ]),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BoardPaginatedResponseSchema)),
            },
          },
        },
      },
      tags: ['Board'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
          sortBy: Type.Optional(
            Type.Union([Type.Literal('createdAt'), Type.Literal('duration'), Type.Literal('cost')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BoardSchema)) } },
        },
      },
      tags: ['Board'],
      security: [{ bearer: [] }],
    }),
    validator('json', toStandardSchemaV1(CreateBoardDTOSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BoardSchema)) } },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BoardSchema)) } },
        },
      },
      tags: ['Board'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BoardSchema)) } },
        },
      },
      tags: ['Board'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BoardSchema)) } },
        },
      },
      tags: ['Board'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(UpdateBoardDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
