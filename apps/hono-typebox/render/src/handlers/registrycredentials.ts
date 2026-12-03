import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { RegistryCredentialRegistrySchema } from '../components'

export const registrycredentialsHandler = new Hono()
  .get(
    '/registrycredentials',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.Array(Type.String())),
        username: Type.Optional(Type.Array(Type.String())),
        type: Type.Optional(Type.Array(RegistryCredentialRegistrySchema)),
        createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
        createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
        updatedBefore: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
        ownerId: Type.Optional(Type.Array(Type.String())),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registrycredentials',
    tbValidator(
      'json',
      Type.Object({
        registry: RegistryCredentialRegistrySchema,
        name: Type.String(),
        username: Type.String(),
        authToken: Type.String(),
        ownerId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrycredentials/:registryCredentialId',
    tbValidator('param', Type.Object({ registryCredentialId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registrycredentials/:registryCredentialId',
    tbValidator('param', Type.Object({ registryCredentialId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/registrycredentials/:registryCredentialId',
    tbValidator('param', Type.Object({ registryCredentialId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        registry: RegistryCredentialRegistrySchema,
        name: Type.String(),
        username: Type.String(),
        authToken: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
