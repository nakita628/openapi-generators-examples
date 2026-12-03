import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { NewSecretSchema, SecretUpdateSchema } from '../components'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
    '/secrets',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ pattern: '^[a-z0-9-]+$', minLength: 1, maxLength: 255 }),
        ),
      }),
    ),
    tbValidator('json', NewSecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/:secretID',
    tbValidator(
      'param',
      Type.Object({
        secretID: Type.String({
          description:
            'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets/:secretID',
    tbValidator(
      'param',
      Type.Object({
        secretID: Type.String({
          description:
            'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
        }),
      }),
    ),
    tbValidator('json', SecretUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/secrets/:secretID',
    tbValidator(
      'param',
      Type.Object({
        secretID: Type.String({
          description:
            'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
