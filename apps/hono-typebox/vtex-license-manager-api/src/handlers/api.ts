import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateUserRequestSchema,
  CreatenewappkeyRequestSchema,
  UpdateappkeyRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/license-manager/site/pvt/logins/list/paged',
    tbValidator(
      'query',
      Type.Object({
        numItems: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'name' })),
        sortType: Type.Optional(Type.String({ default: 'ASC' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'content-type': Type.Optional(Type.String({ default: 'application/json' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/license-manager/site/pvt/roles/list/paged',
    tbValidator(
      'query',
      Type.Object({
        numItems: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'id' })),
        sortType: Type.Optional(Type.String({ default: 'ASC' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'content-type': Type.Optional(Type.String({ default: 'application/json' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/license-manager/users', tbValidator('json', CreateUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/license-manager/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'content-type': Type.String({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/license-manager/users/:userId/roles',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'content-type': Type.String({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/license-manager/users/:userId/roles',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Array(Type.Integer(), { description: 'Array containing IDs of the roles' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/license-manager/users/:userId/roles/:roleId',
    tbValidator('param', Type.Object({ userId: Type.String(), roleId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'content-type': Type.String({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/vlm/account', (c) => { throw new Error('Not implemented') })
  .get('/api/vlm/account/stores', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/vlm/appkeys',
    tbValidator(
      'header',
      Type.Object({ 'content-type': Type.String({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/vlm/appkeys', tbValidator('json', CreatenewappkeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/vlm/appkeys/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateappkeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
