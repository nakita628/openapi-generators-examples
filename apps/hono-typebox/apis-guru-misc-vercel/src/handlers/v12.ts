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
  tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
