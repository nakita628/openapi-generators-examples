import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const analysesHandler = new Hono()
  .get(
    '/analyses/:analysis-id',
    sValidator(
      'param',
      z.object({
        'analysis-id': z
          .string()
          .regex(/[a-f0-9]+/)
          .length(40),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:analysis-id/alerts',
    sValidator('param', z.object({ 'analysis-id': z.string() })),
    sValidator(
      'query',
      z.object({
        'sarif-version': z.string().exactOptional(),
        'excluded-files': z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:project-id',
    sValidator('param', z.object({ 'project-id': z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        commit: z.string(),
        language: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(10),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:project-id/commits/:commit-id',
    sValidator(
      'param',
      z.object({ 'project-id': z.coerce.bigint().pipe(z.int64()), 'commit-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
