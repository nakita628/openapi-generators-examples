import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SecretRoleSchema, WritableSecretSchema } from '../components'

export const secretsHandler = new Hono()
  .get('/secrets/generate-rsa-key-pair/', (c) => { throw new Error('Not implemented') })
  .post('/secrets/get-session-key/', (c) => { throw new Error('Not implemented') })
  .get(
    '/secrets/secret-roles/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        name__n: Type.Optional(Type.String()),
        name__ic: Type.Optional(Type.String()),
        name__nic: Type.Optional(Type.String()),
        name__iew: Type.Optional(Type.String()),
        name__niew: Type.Optional(Type.String()),
        name__isw: Type.Optional(Type.String()),
        name__nisw: Type.Optional(Type.String()),
        name__ie: Type.Optional(Type.String()),
        name__nie: Type.Optional(Type.String()),
        slug__n: Type.Optional(Type.String()),
        slug__ic: Type.Optional(Type.String()),
        slug__nic: Type.Optional(Type.String()),
        slug__iew: Type.Optional(Type.String()),
        slug__niew: Type.Optional(Type.String()),
        slug__isw: Type.Optional(Type.String()),
        slug__nisw: Type.Optional(Type.String()),
        slug__ie: Type.Optional(Type.String()),
        slug__nie: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/secrets/secret-roles/', tbValidator('json', SecretRoleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/secrets/secret-roles/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/secrets/secret-roles/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SecretRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/secrets/secret-roles/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/secrets/secret-roles/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SecretRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/secrets/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        role_id: Type.Optional(Type.String()),
        role: Type.Optional(Type.String()),
        device_id: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        name__n: Type.Optional(Type.String()),
        name__ic: Type.Optional(Type.String()),
        name__nic: Type.Optional(Type.String()),
        name__iew: Type.Optional(Type.String()),
        name__niew: Type.Optional(Type.String()),
        name__isw: Type.Optional(Type.String()),
        name__nisw: Type.Optional(Type.String()),
        name__ie: Type.Optional(Type.String()),
        name__nie: Type.Optional(Type.String()),
        role_id__n: Type.Optional(Type.String()),
        role__n: Type.Optional(Type.String()),
        device_id__n: Type.Optional(Type.String()),
        device__n: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/secrets/secrets/', tbValidator('json', WritableSecretSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/secrets/secrets/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/secrets/secrets/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', WritableSecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/secrets/secrets/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/secrets/secrets/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', WritableSecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
