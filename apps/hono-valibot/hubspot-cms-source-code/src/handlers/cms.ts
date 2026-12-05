import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FileExtractRequestSchema } from '../components'

export const cmsHandler = new Hono()
  .post(
    '/cms/source-code/2026-09/extract/async',
    sValidator('json', FileExtractRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/source-code/2026-09/extract/async/tasks/:taskId/status',
    sValidator(
      'param',
      v.object({
        taskId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/source-code/2026-09/:environment/content/:path',
    sValidator(
      'param',
      v.object({
        environment: v.pipe(v.string(), v.metadata({ examples: [null] })),
        path: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cms/source-code/2026-09/:environment/content/:path',
    sValidator(
      'param',
      v.object({
        environment: v.pipe(v.string(), v.metadata({ examples: [null] })),
        path: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'form',
      v.pipe(
        v.partial(v.object({ file: v.pipe(v.file(), v.metadata({ examples: [null] })) })),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/source-code/2026-09/:environment/content/:path',
    sValidator(
      'param',
      v.object({
        environment: v.pipe(v.string(), v.metadata({ examples: [null] })),
        path: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'form',
      v.pipe(
        v.partial(v.object({ file: v.pipe(v.file(), v.metadata({ examples: [null] })) })),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cms/source-code/2026-09/:environment/content/:path',
    sValidator(
      'param',
      v.object({
        environment: v.pipe(v.string(), v.metadata({ examples: [null] })),
        path: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/source-code/2026-09/:environment/metadata/:path',
    sValidator(
      'param',
      v.object({
        environment: v.pipe(v.string(), v.metadata({ examples: [null] })),
        path: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ properties: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/source-code/2026-09/:environment/validate/:path',
    sValidator(
      'param',
      v.object({
        environment: v.pipe(v.string(), v.metadata({ examples: [null] })),
        path: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'form',
      v.pipe(
        v.partial(v.object({ file: v.pipe(v.file(), v.metadata({ examples: [null] })) })),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
