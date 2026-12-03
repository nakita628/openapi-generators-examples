import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiSpecificationHandler = new Hono()
  .get(
    '/api-specification',
    sValidator(
      'query',
      v.object({
        perPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-readme-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api-specification',
    sValidator('header', v.partial(v.object({ 'x-readme-version': v.string() }))),
    sValidator(
      'form',
      v.partial(
        v.object({
          spec: v.pipe(v.file(), v.description('OpenAPI/Swagger file. We accept JSON or YAML.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api-specification/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'form',
      v.partial(
        v.object({
          spec: v.pipe(v.file(), v.description('OpenAPI/Swagger file. We accept JSON or YAML.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api-specification/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
