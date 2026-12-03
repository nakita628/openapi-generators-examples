import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  StatusQuerySchema,
  SimulationCreateSchema,
  SimulationUpdateSchema,
  SimulationsRunIncludeEnumSchema,
} from '../components'

export const simulationsHandler = new Hono()
  .get(
    '/simulations',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String())),
        after: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        notification_setting_id: Type.Optional(Type.Array(Type.String())),
        order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
        status: Type.Optional(Type.Array(StatusQuerySchema, { default: ['active'] })),
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/simulations', tbValidator('json', SimulationCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/simulations/:simulation_id',
    tbValidator('param', Type.Object({ simulation_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/simulations/:simulation_id',
    tbValidator('param', Type.Object({ simulation_id: Type.String() })),
    tbValidator('json', SimulationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/simulations/:simulation_id/runs',
    tbValidator('param', Type.Object({ simulation_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String())),
        after: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(SimulationsRunIncludeEnumSchema)),
        order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/:simulation_id/runs',
    tbValidator('param', Type.Object({ simulation_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/simulations/:simulation_id/runs/:simulation_run_id',
    tbValidator(
      'param',
      Type.Object({ simulation_id: Type.String(), simulation_run_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.Array(SimulationsRunIncludeEnumSchema)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/simulations/:simulation_id/runs/:simulation_run_id/events',
    tbValidator(
      'param',
      Type.Object({ simulation_id: Type.String(), simulation_run_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String())),
        after: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/simulations/:simulation_id/runs/:simulation_run_id/events/:simulation_event_id',
    tbValidator(
      'param',
      Type.Object({
        simulation_id: Type.String(),
        simulation_run_id: Type.String(),
        simulation_event_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/:simulation_id/runs/:simulation_run_id/events/:simulation_event_id/replay',
    tbValidator(
      'param',
      Type.Object({
        simulation_id: Type.String(),
        simulation_run_id: Type.String(),
        simulation_event_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
