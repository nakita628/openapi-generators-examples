import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ArticleSearchSchema } from '../components'

export const articlesHandler = new Hono()
  .get(
    '/articles',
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
          .enum(['published_date', 'modified_date', 'views', 'shares', 'downloads', 'cites'])
          .default('published_date')
          .exactOptional(),
        order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        institution: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        published_since: z.string().exactOptional(),
        modified_since: z.string().exactOptional(),
        group: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        resource_doi: z.string().exactOptional(),
        item_type: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        doi: z.string().exactOptional(),
        handle: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-cursor': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/articles/search',
    sValidator('header', z.object({ 'x-cursor': z.uuid().exactOptional() })),
    sValidator('json', ArticleSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/articles/:article_id',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/articles/:article_id/files',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/articles/:article_id/files/:file_id',
    sValidator(
      'param',
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        file_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/articles/:article_id/versions',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/articles/:article_id/versions/:v_number',
    sValidator(
      'param',
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        v_number: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/articles/:article_id/versions/:v_number/confidentiality',
    sValidator(
      'param',
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        v_number: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/articles/:article_id/versions/:v_number/embargo',
    sValidator(
      'param',
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        v_number: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
