import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const licenseeHandler = new Hono()
  .get('/licensee', (c) => { throw new Error('Not implemented') })
  .post(
    '/licensee',
    tbValidator(
      'form',
      Type.Object({
        active: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        markedForTransfer: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        name: Type.Optional(Type.String()),
        number: Type.Optional(
          Type.String({
            description:
              'Unique number (across all Products of a Vendor) that identifies the Licensee. Vendor can assign this number when creating a Licensee or let NetLicensing generate one. Read-only after creation of the first License for the Licensee',
          }),
        ),
        productNumber: Type.String({
          description: "'productNumber' to assign new Licensee object",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/licensee/:licenseeNumber',
    tbValidator('param', Type.Object({ licenseeNumber: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee/:licenseeNumber',
    tbValidator('param', Type.Object({ licenseeNumber: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        markedForTransfer: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        name: Type.Optional(Type.String()),
        number: Type.Optional(Type.String({ description: 'New Licensee number (update).' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/licensee/:licenseeNumber',
    tbValidator('param', Type.Object({ licenseeNumber: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        forceCascade: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee/:licenseeNumber/transfer',
    tbValidator('param', Type.Object({ licenseeNumber: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        sourceLicenseeNumber: Type.String({
          description: 'Licensee number which Licenses to be transferred',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee/:licenseeNumber/validate',
    tbValidator('param', Type.Object({ licenseeNumber: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        action: Type.Optional(
          Type.Union([Type.Literal('checkOut'), Type.Literal('checkIn')], {
            description:
              "'Floating' licensing model: check-out or check-in session action, to allocate or return it from/to the pool of available sessions",
          }),
        ),
        licenseeName: Type.Optional(
          Type.String({
            description:
              'Human-readable name for the auto-created Licensee (will be set as custom Licensee property)',
          }),
        ),
        nodeSecret: Type.Optional(
          Type.String({ description: "'Node-Locked' licensing model: specifies unique secret" }),
        ),
        productModuleNumber: Type.Optional(
          Type.String({ description: "'Node-Locked' licensing model: product module number" }),
        ),
        productNumber: Type.Optional(
          Type.String({
            description:
              "Product number, must be provided when 'Licensee auto-create' is enabled (see also Product JavaDoc). Identifies the Product to which new Licensee should be added",
          }),
        ),
        sessionId: Type.Optional(
          Type.String({
            description: "'Floating' licensing model: specifies unique session identifier",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
