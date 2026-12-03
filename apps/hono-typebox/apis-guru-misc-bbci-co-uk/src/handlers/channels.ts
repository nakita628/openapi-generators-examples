import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const channelsHandler = new Hono()
  .get(
    '/channels',
    tbValidator(
      'query',
      Type.Object({
        region: Type.Optional(Type.String()),
        lang: Type.Union([
          Type.Literal('en'),
          Type.Literal('cy'),
          Type.Literal('ga'),
          Type.Literal('gd'),
          Type.Literal('pi'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/broadcasts',
    tbValidator('param', Type.Object({ channel: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        lang: Type.Union([
          Type.Literal('en'),
          Type.Literal('cy'),
          Type.Literal('ga'),
          Type.Literal('gd'),
          Type.Literal('pi'),
        ]),
        rights: Type.Optional(
          Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
            default: 'web',
          }),
        ),
        availability: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
        ),
        mixin: Type.Optional(Type.Union([Type.Literal('live'), Type.Literal('promotions')])),
        per_page: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        from: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/highlights',
    tbValidator('param', Type.Object({ channel: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        lang: Type.Union([
          Type.Literal('en'),
          Type.Literal('cy'),
          Type.Literal('ga'),
          Type.Literal('gd'),
          Type.Literal('pi'),
        ]),
        rights: Type.Optional(
          Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
            default: 'web',
          }),
        ),
        availability: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
        ),
        live: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        mixin: Type.Optional(Type.Union([Type.Literal('live'), Type.Literal('promotions')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/programmes',
    tbValidator('param', Type.Object({ channel: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        lang: Type.Union([
          Type.Literal('en'),
          Type.Literal('cy'),
          Type.Literal('ga'),
          Type.Literal('gd'),
          Type.Literal('pi'),
        ]),
        rights: Type.Optional(
          Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
            default: 'web',
          }),
        ),
        availability: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
        ),
        page: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        per_page: Codec(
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
  .get(
    '/channels/:channel/schedule/:date',
    tbValidator('param', Type.Object({ channel: Type.String(), date: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        lang: Type.Union([
          Type.Literal('en'),
          Type.Literal('cy'),
          Type.Literal('ga'),
          Type.Literal('gd'),
          Type.Literal('pi'),
        ]),
        rights: Type.Optional(
          Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
            default: 'web',
          }),
        ),
        availability: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
