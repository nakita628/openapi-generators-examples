import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CategorySchema } from '../components'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-readme-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories',
    sValidator('header', z.object({ 'x-readme-version': z.string().exactOptional() })),
    sValidator('json', z.intersection(CategorySchema, z.any())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:slug',
    sValidator('param', z.object({ slug: z.string() })),
    sValidator('header', z.object({ 'x-readme-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/categories/:slug',
    sValidator('param', z.object({ slug: z.string() })),
    sValidator('header', z.object({ 'x-readme-version': z.string().exactOptional() })),
    sValidator('json', CategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/categories/:slug',
    sValidator('param', z.object({ slug: z.string() })),
    sValidator('header', z.object({ 'x-readme-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:slug/docs',
    sValidator('param', z.object({ slug: z.string() })),
    sValidator('header', z.object({ 'x-readme-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
