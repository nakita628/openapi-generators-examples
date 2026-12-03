import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BuildParametersSchema, ParallelSchema, RevisionSchema, TagSchema } from '../components'

export const projectHandler = new Hono()
  .get(
    '/project/:username/:project',
    sValidator('param', z.object({ username: z.string(), project: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(30)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        filter: z.enum(['completed', 'successful', 'failed', 'running']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project',
    sValidator('param', z.object({ username: z.string(), project: z.string() })),
    sValidator(
      'json',
      z.object({
        build_parameters: BuildParametersSchema.exactOptional(),
        parallel: ParallelSchema.exactOptional(),
        revision: RevisionSchema.exactOptional(),
        tag: TagSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:username/:project/build-cache',
    sValidator('param', z.object({ username: z.string(), project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/checkout-key',
    sValidator('param', z.object({ username: z.string(), project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/checkout-key',
    sValidator('param', z.object({ username: z.string(), project: z.string() })),
    sValidator('json', z.enum(['deploy-key', 'github-user-key'])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/checkout-key/:fingerprint',
    sValidator(
      'param',
      z.object({ username: z.string(), project: z.string(), fingerprint: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:username/:project/checkout-key/:fingerprint',
    sValidator(
      'param',
      z.object({ username: z.string(), project: z.string(), fingerprint: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/envvar',
    sValidator('param', z.object({ username: z.string(), project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/envvar',
    sValidator('param', z.object({ username: z.string(), project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/envvar/:name',
    sValidator('param', z.object({ username: z.string(), project: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:username/:project/envvar/:name',
    sValidator('param', z.object({ username: z.string(), project: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/ssh-key',
    sValidator('param', z.object({ username: z.string(), project: z.string() })),
    sValidator('header', z.object({ 'content-type': z.literal('application/json') })),
    sValidator(
      'json',
      z.object({ hostname: z.string().exactOptional(), private_key: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/tree/:branch',
    sValidator(
      'param',
      z.object({ username: z.string(), project: z.string(), branch: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        build_parameters: BuildParametersSchema.exactOptional(),
        parallel: ParallelSchema.exactOptional(),
        revision: RevisionSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/:build_num',
    sValidator(
      'param',
      z.object({
        username: z.string(),
        project: z.string(),
        build_num: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/:build_num/artifacts',
    sValidator(
      'param',
      z.object({
        username: z.string(),
        project: z.string(),
        build_num: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/:build_num/cancel',
    sValidator(
      'param',
      z.object({
        username: z.string(),
        project: z.string(),
        build_num: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/:build_num/retry',
    sValidator(
      'param',
      z.object({
        username: z.string(),
        project: z.string(),
        build_num: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/:build_num/tests',
    sValidator(
      'param',
      z.object({
        username: z.string(),
        project: z.string(),
        build_num: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
