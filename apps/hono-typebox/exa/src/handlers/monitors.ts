import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateSearchMonitorParametersSchema,
  BatchMonitorsRequestSchema,
  UpdateSearchMonitorParametersSchema,
} from '../components'

export const monitorsHandler = new Hono()
  .get(
    '/monitors',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('paused'), Type.Literal('disabled')], {
            description: 'Filter monitors by status',
          }),
        ),
        cursor: Type.Optional(
          Type.String({ description: 'Pagination cursor from a previous response' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(
          Type.String({
            maxLength: 250,
            description: 'Filter monitors by name (case-insensitive substring match)',
          }),
        ),
        metadata: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            propertyNames: Type.String(),
            description:
              'Filter monitors by metadata key-value pairs (exact match, AND semantics). Use bracket notation: `metadata[key]=value`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/monitors', tbValidator('json', CreateSearchMonitorParametersSchema), (c) => { throw new Error('Not implemented') })
  .post('/monitors/batch', tbValidator('json', BatchMonitorsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/monitors/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'The monitor ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/monitors/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'The monitor ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/monitors/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'The monitor ID' }) })),
    tbValidator('json', UpdateSearchMonitorParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/monitors/:id/trigger',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'The monitor ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitors/:id/runs',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'The monitor ID' }) })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.String({ description: 'Pagination cursor from a previous response' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitors/:id/runs/:runId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ description: 'The monitor ID' }),
        runId: Type.String({ description: 'The run ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
