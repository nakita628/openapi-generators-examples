import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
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
    sValidator(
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
  .get('/reporting/insight/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/reporting/insight/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/reporting/insight/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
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
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', InsightRunDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/insight/preview',
    sValidator(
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
    sValidator(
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
  .post('/reporting/board', sValidator('json', CreateBoardDTOSchema), (c) => { throw new Error('Not implemented') })
  .get('/reporting/board/default/metrics-overview', (c) => { throw new Error('Not implemented') })
  .get('/reporting/board/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/reporting/board/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/reporting/board/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', UpdateBoardDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
