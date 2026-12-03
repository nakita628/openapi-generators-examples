import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ProjectsSearchSchema } from '../components'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    sValidator(
      'query',
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
        order: z
          .enum(['published_date', 'modified_date', 'views'])
          .default('published_date')
          .exactOptional(),
        order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        institution: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        published_since: z.string().exactOptional(),
        group: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-cursor': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/search',
    sValidator('header', z.object({ 'x-cursor': z.uuid().exactOptional() })),
    sValidator('json', ProjectsSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id',
    sValidator('param', z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/articles',
    sValidator('param', z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
