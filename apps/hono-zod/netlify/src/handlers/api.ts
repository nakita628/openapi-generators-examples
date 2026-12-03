import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono().get(
  '/api/v1/sites/:site_id/env',
  sValidator('param', z.object({ site_id: z.string() })),
  sValidator(
    'query',
    z.object({
      context_name: z
        .enum(['all', 'dev', 'dev-server', 'branch-deploy', 'deploy-preview', 'production'])
        .exactOptional(),
      scope: z.enum(['builds', 'functions', 'runtime', 'post_processing']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
