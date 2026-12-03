import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EnumSortOrderSchema } from '../components'

export const dbaasServiceLogsHandler = new Hono().post(
  '/dbaas-service-logs/:service-name',
  tbValidator('param', Type.Object({ 'service-name': Type.String() })),
  tbValidator(
    'json',
    Type.Object({
      limit: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 500,
          description: 'How many log entries to receive at most, up to 500 (default: 100)',
        }),
      ),
      'sort-order': Type.Optional(EnumSortOrderSchema),
      offset: Type.Optional(Type.String({ description: 'Opaque offset identifier' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
