import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const deploysHandler = new Hono()
  .post(
    '/deploys/:deploy_id/cancel',
    sValidator('param', v.object({ deploy_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/deploys/:deploy_id', sValidator('param', v.object({ deploy_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/deploys/:deploy_id',
    sValidator('param', v.object({ deploy_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deploys/:deploy_id/lock',
    sValidator('param', v.object({ deploy_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deploys/:deploy_id/unlock',
    sValidator('param', v.object({ deploy_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/deploys/:deploy_id/files/:path',
    sValidator('param', v.object({ deploy_id: v.string(), path: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/deploys/:deploy_id/functions/:name',
    sValidator('param', v.object({ deploy_id: v.string(), name: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          runtime: v.string(),
          invocation_mode: v.string(),
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-nf-retry-count': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/deploys/:deploy_id/server/:code_sha',
    sValidator('param', v.object({ deploy_id: v.string(), code_sha: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-nf-retry-count': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/deploys/:deploy_id/edge_functions/:code_sha',
    sValidator('param', v.object({ deploy_id: v.string(), code_sha: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-nf-retry-count': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
