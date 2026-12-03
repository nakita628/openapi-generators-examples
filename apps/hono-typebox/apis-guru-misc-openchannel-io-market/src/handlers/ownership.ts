import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const ownershipHandler = new Hono()
  .get(
    '/ownership',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        pageNumber: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ownership/install',
    tbValidator(
      'query',
      Type.Object({
        appId: Type.String(),
        userId: Type.String(),
        modelId: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        customData: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ownership/uninstall/:ownershipId',
    tbValidator('param', Type.Object({ ownershipId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        userId: Type.String(),
        cancelOwnership: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        customData: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ownership/:ownershipId',
    tbValidator('param', Type.Object({ ownershipId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ownership/:ownershipId',
    tbValidator('param', Type.Object({ ownershipId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        customData: Type.Optional(Type.String()),
        expires: Type.Optional(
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
  .patch(
    '/ownership/:ownershipId',
    tbValidator('param', Type.Object({ ownershipId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        customData: Type.Optional(Type.String()),
        expires: Type.Optional(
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
