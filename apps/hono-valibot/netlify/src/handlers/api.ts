import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono().get(
  '/api/v1/sites/:site_id/env',
  sValidator('param', v.object({ site_id: v.string() })),
  sValidator(
    'query',
    v.partial(
      v.object({
        context_name: v.picklist([
          'all',
          'dev',
          'dev-server',
          'branch-deploy',
          'deploy-preview',
          'production',
        ]),
        scope: v.picklist(['builds', 'functions', 'runtime', 'post_processing']),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
