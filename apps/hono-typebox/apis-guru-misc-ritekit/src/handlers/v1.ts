import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v1Handler = new Hono()
  .get(
    '/v1/emoji/auto-emojify',
    tbValidator('query', Type.Object({ text: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/emoji/suggestions',
    tbValidator('query', Type.Object({ text: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/images/animate',
    tbValidator('query', Type.Object({ url: Type.String(), type: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/images/logo', tbValidator('query', Type.Object({ domain: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/images/quote',
    tbValidator(
      'query',
      Type.Object({
        quote: Type.String(),
        author: Type.String(),
        fontSize: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        quoteFont: Type.String(),
        quoteFontColor: Type.String(),
        authorFont: Type.String(),
        authorFontColor: Type.String(),
        enableHighlight: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        highlightColor: Type.String(),
        bgType: Type.String(),
        backgroundColor: Type.String(),
        gradientType: Type.String(),
        gradientColor1: Type.String(),
        gradientColor2: Type.String(),
        brandLogo: Type.String(),
        animation: Type.String(),
        showQuoteMark: Type.Optional(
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
  .get('/v1/link/cta', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/link/short-link',
    tbValidator(
      'query',
      Type.Object({
        url: Type.String(),
        cta: Codec(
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
    '/v1/search/trending',
    tbValidator(
      'query',
      Type.Object({
        green: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        latin: Type.Optional(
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
  .get(
    '/v1/stats/auto-hashtag',
    tbValidator(
      'query',
      Type.Object({
        post: Type.String(),
        maxHashtags: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        hashtagPosition: Type.Optional(Type.String({ default: 'auto' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/hashtag-suggestions',
    tbValidator('query', Type.Object({ text: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/history/:hashtag',
    tbValidator('param', Type.Object({ hashtag: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/multiple-hashtags',
    tbValidator('query', Type.Object({ tags: Type.Array(Type.Any()) })),
    (c) => { throw new Error('Not implemented') },
  )
