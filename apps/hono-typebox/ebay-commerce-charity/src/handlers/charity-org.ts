import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const charityOrgHandler = new Hono()
  .get(
    '/charity_org',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        registration_ids: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/charity_org/:charity_org_id',
    tbValidator('param', Type.Object({ charity_org_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
