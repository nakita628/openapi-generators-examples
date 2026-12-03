import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  StatusQuerySchema,
  SimulationCreateSchema,
  SimulationUpdateSchema,
  SimulationsRunIncludeEnumSchema,
} from '../components'

export const simulationsHandler = new Hono()
  .get(
    '/simulations',
    sValidator(
      'query',
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        after: v.optional(v.string()),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        notification_setting_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StatusQuerySchema),
          ),
          ['active'],
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/simulations', sValidator('json', SimulationCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/simulations/:simulation_id',
    sValidator('param', v.object({ simulation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/simulations/:simulation_id',
    sValidator('param', v.object({ simulation_id: v.string() })),
    sValidator('json', SimulationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/simulations/:simulation_id/runs',
    sValidator('param', v.object({ simulation_id: v.string() })),
    sValidator(
      'query',
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        after: v.optional(v.string()),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SimulationsRunIncludeEnumSchema),
          ),
        ),
        order_by: v.optional(v.string(), 'id[DESC]'),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/:simulation_id/runs',
    sValidator('param', v.object({ simulation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/simulations/:simulation_id/runs/:simulation_run_id',
    sValidator('param', v.object({ simulation_id: v.string(), simulation_run_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SimulationsRunIncludeEnumSchema),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/simulations/:simulation_id/runs/:simulation_run_id/events',
    sValidator('param', v.object({ simulation_id: v.string(), simulation_run_id: v.string() })),
    sValidator(
      'query',
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        after: v.optional(v.string()),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        order_by: v.optional(v.string(), 'id[DESC]'),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/simulations/:simulation_id/runs/:simulation_run_id/events/:simulation_event_id',
    sValidator(
      'param',
      v.object({
        simulation_id: v.string(),
        simulation_run_id: v.string(),
        simulation_event_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/:simulation_id/runs/:simulation_run_id/events/:simulation_event_id/replay',
    sValidator(
      'param',
      v.object({
        simulation_id: v.string(),
        simulation_run_id: v.string(),
        simulation_event_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
