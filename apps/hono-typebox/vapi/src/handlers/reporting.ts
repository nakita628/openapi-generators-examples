import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  UpdateBarInsightFromCallTableDTOSchema,
  UpdatePieInsightFromCallTableDTOSchema,
  UpdateLineInsightFromCallTableDTOSchema,
  UpdateTextInsightFromCallTableDTOSchema,
  CreateBarInsightFromCallTableDTOSchema,
  CreatePieInsightFromCallTableDTOSchema,
  CreateLineInsightFromCallTableDTOSchema,
  CreateTextInsightFromCallTableDTOSchema,
  InsightRunDTOSchema,
  CreateBoardDTOSchema,
  UpdateBoardDTOSchema,
} from '../components'

export const reportingHandler = new Hono()
  .get(
    '/reporting/insight',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/insight',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reporting/insight/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reporting/insight/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/reporting/insight/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/insight/:id/run',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', InsightRunDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/insight/preview',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reporting/board',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/reporting/board', tbValidator('json', CreateBoardDTOSchema), (c) => { throw new Error('Not implemented') })
  .get('/reporting/board/default/metrics-overview', (c) => { throw new Error('Not implemented') })
  .get(
    '/reporting/board/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reporting/board/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/reporting/board/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateBoardDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
