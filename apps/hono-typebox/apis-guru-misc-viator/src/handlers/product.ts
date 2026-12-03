import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const productHandler = new Hono()
  .get(
    '/product',
    tbValidator(
      'query',
      Type.Object({
        currencyCode: Type.Optional(Type.String()),
        sortOrder: Type.Optional(
          Type.Union([
            Type.Literal('REVIEW_RATING_A'),
            Type.Literal('REVIEW_RATING_D'),
            Type.Literal('REVIEW_RATING_SUBMISSION_DATE_D'),
          ]),
        ),
        voucherOption: Type.Optional(
          Type.Union([Type.Literal('VOUCHER_PAPER_ONLY'), Type.Literal('VOUCHER_E')]),
        ),
        code: Type.Optional(Type.String()),
        showUnavailable: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        excludeTourGradeAvailability: Type.Optional(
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
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product/photos',
    tbValidator(
      'query',
      Type.Object({
        topX: Type.Optional(Type.String()),
        code: Type.Optional(Type.String()),
        showUnavailable: Type.Optional(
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
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product/reviews',
    tbValidator(
      'query',
      Type.Object({
        sortOrder: Type.Optional(
          Type.Union([
            Type.Literal('REVIEW_RATING_A'),
            Type.Literal('REVIEW_RATING_D'),
            Type.Literal('REVIEW_RATING_SUBMISSION_DATE_D'),
          ]),
        ),
        topX: Type.Optional(Type.String()),
        code: Type.Optional(Type.String()),
        showUnavailable: Type.Optional(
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
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
