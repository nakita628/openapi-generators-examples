import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UrlsAggsQueriesSchema } from '../components'

export const projectsHandler = new Hono()
  .get(
    '/projects/:username',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:username/:project_slug/features/url_rewriting/rules_validator',
    sValidator('param', z.object({ username: z.string(), project_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:username/:project_slug/filters',
    sValidator('param', z.object({ username: z.string(), project_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:username/:project_slug/filters/:identifier',
    sValidator(
      'param',
      z.object({ username: z.string(), project_slug: z.string(), identifier: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:username/:project_slug/urls/aggs',
    sValidator('param', z.object({ username: z.string(), project_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        area: z.enum(['current', 'disappeared', 'new']).default('current').exactOptional(),
        last_analysis_slug: z.string().exactOptional(),
        nb_analyses: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(20),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator('json', UrlsAggsQueriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
