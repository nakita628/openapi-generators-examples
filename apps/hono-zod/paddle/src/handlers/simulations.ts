import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .default(50)
          .exactOptional(),
        notification_setting_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StatusQuerySchema),
          )
          .default(['active'])
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'skip-count': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/simulations', sValidator('json', SimulationCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/simulations/:simulation_id',
    sValidator('param', z.object({ simulation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/simulations/:simulation_id',
    sValidator('param', z.object({ simulation_id: z.string() })),
    sValidator('json', SimulationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/simulations/:simulation_id/runs',
    sValidator('param', z.object({ simulation_id: z.string() })),
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .default(50)
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SimulationsRunIncludeEnumSchema),
          )
          .exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'skip-count': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/:simulation_id/runs',
    sValidator('param', z.object({ simulation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/simulations/:simulation_id/runs/:simulation_run_id',
    sValidator('param', z.object({ simulation_id: z.string(), simulation_run_id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SimulationsRunIncludeEnumSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/simulations/:simulation_id/runs/:simulation_run_id/events',
    sValidator('param', z.object({ simulation_id: z.string(), simulation_run_id: z.string() })),
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .default(50)
          .exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'skip-count': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/simulations/:simulation_id/runs/:simulation_run_id/events/:simulation_event_id',
    sValidator(
      'param',
      z.object({
        simulation_id: z.string(),
        simulation_run_id: z.string(),
        simulation_event_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/:simulation_id/runs/:simulation_run_id/events/:simulation_event_id/replay',
    sValidator(
      'param',
      z.object({
        simulation_id: z.string(),
        simulation_run_id: z.string(),
        simulation_event_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
