import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiHandler = new Hono().get(
  '/api/v1/sites/:site_id/env',
  tbValidator('param', Type.Object({ site_id: Type.String() })),
  tbValidator(
    'query',
    Type.Object({
      context_name: Type.Optional(
        Type.Union([
          Type.Literal('all'),
          Type.Literal('dev'),
          Type.Literal('dev-server'),
          Type.Literal('branch-deploy'),
          Type.Literal('deploy-preview'),
          Type.Literal('production'),
        ]),
      ),
      scope: Type.Optional(
        Type.Union([
          Type.Literal('builds'),
          Type.Literal('functions'),
          Type.Literal('runtime'),
          Type.Literal('post_processing'),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
