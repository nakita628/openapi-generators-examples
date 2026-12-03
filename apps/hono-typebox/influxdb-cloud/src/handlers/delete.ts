import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DeletePredicateRequestSchema } from '../components'

export const deleteHandler = new Hono().post(
  '/delete',
  tbValidator(
    'query',
    Type.Object({
      org: Type.Optional(Type.String({ description: 'The organization name or ID.' })),
      bucket: Type.Optional(Type.String({ description: 'The bucket name or ID.' })),
      orgID: Type.Optional(Type.String({ description: 'The organization ID.' })),
      bucketID: Type.Optional(Type.String({ description: 'The bucket ID.' })),
    }),
  ),
  tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
  tbValidator('json', DeletePredicateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
