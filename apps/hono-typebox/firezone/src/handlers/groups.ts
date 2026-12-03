import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  MembershipPutRequestSchema,
  GroupCreateRequestSchema,
  MembershipPatchRequestSchema,
  GroupUpdateRequestSchema,
} from '../components'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_cursor: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        directory_id: Type.Optional(Type.String()),
        entity_type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/groups', tbValidator('json', GroupCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/groups/:group_id/memberships',
    tbValidator('param', Type.Object({ group_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:group_id/memberships',
    tbValidator('param', Type.Object({ group_id: Type.String() })),
    tbValidator('json', MembershipPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:group_id/memberships',
    tbValidator('param', Type.Object({ group_id: Type.String() })),
    tbValidator('json', MembershipPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/groups/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', GroupUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/groups/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/groups/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', GroupUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
