import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        start: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects',
    sValidator(
      'query',
      z.object({
        repository: z.url(),
        language: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        mode: z.enum(['full', 'sparse', 'upload']).exactOptional(),
        commit: z.string().exactOptional(),
        date: z.iso.datetime({ offset: true }).exactOptional(),
        'worker-label': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project-id',
    sValidator('param', z.object({ 'project-id': z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project-id',
    sValidator('param', z.object({ 'project-id': z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project-id/settings/analysis-configuration',
    sValidator('param', z.object({ 'project-id': z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({ source: z.enum(['repository', 'administrator']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:project-id/settings/analysis-configuration',
    sValidator('param', z.object({ 'project-id': z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:provider/:org/:name',
    sValidator('param', z.object({ provider: z.string(), org: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
