import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono().get(
  '/api/v1/sites/:site_id/env',
  sValidator('param', type({ site_id: 'string' })),
  sValidator(
    'query',
    type({
      'context_name?':
        "'all' | 'dev' | 'dev-server' | 'branch-deploy' | 'deploy-preview' | 'production'",
      'scope?': "'builds' | 'functions' | 'runtime' | 'post_processing'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
