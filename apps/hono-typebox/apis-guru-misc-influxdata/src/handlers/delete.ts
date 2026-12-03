import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DeletePredicateRequestSchema } from '../components'

export const deleteHandler = new Hono().post(
  '/delete',
  tbValidator(
    'query',
    Type.Object({
      org: Type.Optional(
        Type.String({ description: 'Only points from this organization are deleted.' }),
      ),
      bucket: Type.Optional(
        Type.String({ description: 'Only points from this bucket are deleted.' }),
      ),
      orgID: Type.Optional(Type.String()),
      bucketID: Type.Optional(
        Type.String({ description: 'Only points from this bucket ID are deleted.' }),
      ),
    }),
  ),
  tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
  tbValidator('json', DeletePredicateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
