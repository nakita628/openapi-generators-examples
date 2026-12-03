import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CapitalGrantInfoSchema } from '../components'

export const grantsHandler = new Hono()
  .get(
    '/grants',
    tbValidator(
      'query',
      Type.Object({ counterpartyAccountHolderId: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grants',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', CapitalGrantInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/grants/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
