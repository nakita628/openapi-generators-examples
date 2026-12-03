import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BuildParametersSchema, ParallelSchema, RevisionSchema, TagSchema } from '../components'

export const projectHandler = new Hono()
  .get(
    '/project/:username/:project',
    sValidator('param', v.object({ username: v.string(), project: v.string() })),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        filter: v.optional(v.picklist(['completed', 'successful', 'failed', 'running'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project',
    sValidator('param', v.object({ username: v.string(), project: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          build_parameters: BuildParametersSchema,
          parallel: ParallelSchema,
          revision: RevisionSchema,
          tag: TagSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:username/:project/build-cache',
    sValidator('param', v.object({ username: v.string(), project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/checkout-key',
    sValidator('param', v.object({ username: v.string(), project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/checkout-key',
    sValidator('param', v.object({ username: v.string(), project: v.string() })),
    sValidator('json', v.picklist(['deploy-key', 'github-user-key'])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/checkout-key/:fingerprint',
    sValidator(
      'param',
      v.object({ username: v.string(), project: v.string(), fingerprint: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:username/:project/checkout-key/:fingerprint',
    sValidator(
      'param',
      v.object({ username: v.string(), project: v.string(), fingerprint: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/envvar',
    sValidator('param', v.object({ username: v.string(), project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/envvar',
    sValidator('param', v.object({ username: v.string(), project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/envvar/:name',
    sValidator('param', v.object({ username: v.string(), project: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:username/:project/envvar/:name',
    sValidator('param', v.object({ username: v.string(), project: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/ssh-key',
    sValidator('param', v.object({ username: v.string(), project: v.string() })),
    sValidator('header', v.object({ 'content-type': v.literal('application/json') })),
    sValidator('json', v.partial(v.object({ hostname: v.string(), private_key: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/tree/:branch',
    sValidator(
      'param',
      v.object({ username: v.string(), project: v.string(), branch: v.string() }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          build_parameters: BuildParametersSchema,
          parallel: ParallelSchema,
          revision: RevisionSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/:build_num',
    sValidator(
      'param',
      v.object({
        username: v.string(),
        project: v.string(),
        build_num: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/:build_num/artifacts',
    sValidator(
      'param',
      v.object({
        username: v.string(),
        project: v.string(),
        build_num: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/:build_num/cancel',
    sValidator(
      'param',
      v.object({
        username: v.string(),
        project: v.string(),
        build_num: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:username/:project/:build_num/retry',
    sValidator(
      'param',
      v.object({
        username: v.string(),
        project: v.string(),
        build_num: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:username/:project/:build_num/tests',
    sValidator(
      'param',
      v.object({
        username: v.string(),
        project: v.string(),
        build_num: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
