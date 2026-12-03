import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const templatesHandler = new Hono()
  .get('/templates', (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/:id/file',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/helm',
    sValidator(
      'query',
      z.object({
        repo: z.string(),
        chart: z.string().exactOptional(),
        useCache: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/helm/:command',
    sValidator('param', z.object({ command: z.string() })),
    sValidator(
      'query',
      z.object({
        repo: z.string().exactOptional(),
        chart: z.string(),
        version: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
