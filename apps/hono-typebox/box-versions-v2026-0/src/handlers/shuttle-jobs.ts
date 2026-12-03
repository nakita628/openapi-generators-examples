import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ShuttleJobCreateRequestSchema,
  ShuttleJobStartRequestSchema,
  ShuttleJobUpdateRequestSchema,
} from '../components'

export const shuttleJobsHandler = new Hono()
  .get(
    '/shuttle_jobs',
    tbValidator(
      'query',
      Type.Object({
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_jobs',
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    tbValidator('json', ShuttleJobCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shuttle_jobs/:shuttle_job_id',
    tbValidator('param', Type.Object({ shuttle_job_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shuttle_jobs/:shuttle_job_id',
    tbValidator('param', Type.Object({ shuttle_job_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    tbValidator('json', ShuttleJobUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shuttle_jobs/:shuttle_job_id',
    tbValidator('param', Type.Object({ shuttle_job_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_jobs/:shuttle_job_id/start',
    tbValidator('param', Type.Object({ shuttle_job_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    tbValidator('json', ShuttleJobStartRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_jobs/:shuttle_job_id/stop',
    tbValidator('param', Type.Object({ shuttle_job_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_jobs/:shuttle_job_id/prepare_migration',
    tbValidator('param', Type.Object({ shuttle_job_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
