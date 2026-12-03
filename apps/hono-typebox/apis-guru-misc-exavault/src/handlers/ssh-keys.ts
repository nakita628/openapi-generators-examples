import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const sshKeysHandler = new Hono()
  .get(
    '/ssh-keys',
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String()),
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
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ssh-keys',
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        publicKey: Type.String({
          description:
            'Public Key to provide ExaVault. You can provide the Public Key as formatted from the ssh-keygen command or a standard rfc-4716 format. ',
        }),
        userId: Type.Integer({ description: 'ID of the user to assign the new key to. ' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ssh-keys/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ssh-keys/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
