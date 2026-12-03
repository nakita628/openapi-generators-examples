import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v12Handler = new Hono().patch(
  '/v12/deployments/:id/cancel',
  tbValidator(
    'param',
    Type.Object({
      id: Type.String({
        description: 'The unique identifier of the deployment.',
        examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
      }),
    }),
  ),
  tbValidator(
    'query',
    Type.Object({
      teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
