import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ResourceCreateRequestSchema,
  PoolMemberPutRequestSchema,
  ResourceUpdateRequestSchema,
  PoolMemberPatchRequestSchema,
} from '../components'

export const resourcesHandler = new Hono()
  .get(
    '/resources',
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
        type: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        address: Type.Optional(Type.String()),
        ip_stack: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/resources', tbValidator('json', ResourceCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/resources/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/resources/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ResourceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/resources/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/resources/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ResourceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:resource_id/pool_members',
    tbValidator('param', Type.Object({ resource_id: Type.String() })),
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
    '/resources/:resource_id/pool_members',
    tbValidator('param', Type.Object({ resource_id: Type.String() })),
    tbValidator('json', PoolMemberPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/resources/:resource_id/pool_members',
    tbValidator('param', Type.Object({ resource_id: Type.String() })),
    tbValidator('json', PoolMemberPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
