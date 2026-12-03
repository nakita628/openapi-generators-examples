import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        taskId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/source-code/2026-09/:environment/content/:path',
    sValidator(
      'param',
      z.object({
        environment: z.string().meta({ examples: [null] }),
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cms/source-code/2026-09/:environment/content/:path',
    sValidator(
      'param',
      z.object({
        environment: z.string().meta({ examples: [null] }),
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'form',
      z
        .object({
          file: z
            .file()
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/source-code/2026-09/:environment/content/:path',
    sValidator(
      'param',
      z.object({
        environment: z.string().meta({ examples: [null] }),
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'form',
      z
        .object({
          file: z
            .file()
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cms/source-code/2026-09/:environment/content/:path',
    sValidator(
      'param',
      z.object({
        environment: z.string().meta({ examples: [null] }),
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/source-code/2026-09/:environment/metadata/:path',
    sValidator(
      'param',
      z.object({
        environment: z.string().meta({ examples: [null] }),
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        properties: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/source-code/2026-09/:environment/validate/:path',
    sValidator(
      'param',
      z.object({
        environment: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'form',
      z
        .object({
          file: z
            .file()
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
