import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const referencesHandler = new Hono()
  .get(
    '/references/aircraft/:aircraftCode',
    tbValidator(
      'param',
      Type.Object({ aircraftCode: Type.Optional(Type.String({ default: '33P' })) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(Type.String({ default: '20' })),
        offset: Type.Optional(Type.String({ default: '0' })),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/airlines/:airlineCode',
    tbValidator(
      'param',
      Type.Object({ airlineCode: Type.Optional(Type.String({ default: 'LH' })) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(Type.String({ default: '20' })),
        offset: Type.Optional(Type.String({ default: '0' })),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/airports/nearest/:latitude,:longitude',
    tbValidator(
      'param',
      Type.Object({
        latitude: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        longitude: Codec(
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
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/airports/:airportCode',
    tbValidator(
      'param',
      Type.Object({ airportCode: Type.Optional(Type.String({ default: 'TXL' })) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        lang: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String({ default: '20' })),
        offset: Type.Optional(Type.String({ default: '0' })),
        LHoperated: Type.Optional(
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
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/cities/:cityCode',
    tbValidator('param', Type.Object({ cityCode: Type.Optional(Type.String({ default: 'BER' })) })),
    tbValidator(
      'query',
      Type.Object({
        lang: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String({ default: '20' })),
        offset: Type.Optional(Type.String({ default: '0' })),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/countries/:countryCode',
    tbValidator(
      'param',
      Type.Object({ countryCode: Type.Optional(Type.String({ default: 'DK' })) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        lang: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String({ default: '20' })),
        offset: Type.Optional(Type.String({ default: '0' })),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
