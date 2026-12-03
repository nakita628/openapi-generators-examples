import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  UserCreationSchema,
  LoginInformationSchema,
  ExternalLoginInformationSchema,
  GroupCreationSchema,
  PolicySchema,
  ExternalPrincipalCreationSchema,
} from '../components'

export const authHandler = new Hono()
  .post('/auth/login', tbValidator('json', LoginInformationSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/external/principal/login',
    tbValidator('json', ExternalLoginInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users',
    tbValidator(
      'query',
      Type.Object({
        prefix: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/users', tbValidator('json', UserCreationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/groups',
    tbValidator(
      'query',
      Type.Object({
        prefix: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/groups', tbValidator('json', GroupCreationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/groups/:groupId',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/groups/:groupId',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/policies',
    tbValidator(
      'query',
      Type.Object({
        prefix: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/policies', tbValidator('json', PolicySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/policies/:policyId',
    tbValidator('param', Type.Object({ policyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/policies/:policyId',
    tbValidator('param', Type.Object({ policyId: Type.String() })),
    tbValidator('json', PolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/policies/:policyId',
    tbValidator('param', Type.Object({ policyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/groups/:groupId/members',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        prefix: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/groups/:groupId/members/:userId',
    tbValidator('param', Type.Object({ groupId: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/groups/:groupId/members/:userId',
    tbValidator('param', Type.Object({ groupId: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/credentials',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        prefix: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/users/:userId/credentials',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/credentials/:accessKeyId',
    tbValidator('param', Type.Object({ userId: Type.String(), accessKeyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId/credentials/:accessKeyId',
    tbValidator('param', Type.Object({ userId: Type.String(), accessKeyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/groups',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        prefix: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/policies',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        prefix: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        effective: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/users/:userId/policies/:policyId',
    tbValidator('param', Type.Object({ userId: Type.String(), policyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId/policies/:policyId',
    tbValidator('param', Type.Object({ userId: Type.String(), policyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/users/:userId/external/principals',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('query', Type.Object({ principalId: Type.String() })),
    tbValidator('json', ExternalPrincipalCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId/external/principals',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('query', Type.Object({ principalId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/external/principals/ls',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        prefix: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/external/principals',
    tbValidator('query', Type.Object({ principalId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/groups/:groupId/policies',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        prefix: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/groups/:groupId/policies/:policyId',
    tbValidator('param', Type.Object({ groupId: Type.String(), policyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/groups/:groupId/policies/:policyId',
    tbValidator('param', Type.Object({ groupId: Type.String(), policyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
