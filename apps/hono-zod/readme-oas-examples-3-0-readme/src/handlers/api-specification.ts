import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiSpecificationHandler = new Hono()
  .get(
    '/api-specification',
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
    '/api-specification',
    sValidator('header', z.object({ 'x-readme-version': z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        spec: z
          .file()
          .meta({ description: 'OpenAPI/Swagger file. We accept JSON or YAML.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api-specification/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'form',
      z.object({
        spec: z
          .file()
          .meta({ description: 'OpenAPI/Swagger file. We accept JSON or YAML.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api-specification/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
