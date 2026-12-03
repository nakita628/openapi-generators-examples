import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const searchHandler = new Hono().get(
  '/search',
  tbValidator(
    'query',
    Type.Object({
      term: Type.String(),
      include: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('tv'),
            Type.Literal('movies'),
            Type.Literal('people'),
            Type.Literal('other'),
          ]),
        ),
      ),
      group: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      max_results: Type.Optional(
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
            (value) => Number(value) <= 50,
            () => 'must be <= 50',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      max_rating: Type.Optional(Type.String()),
      device: Type.Optional(Type.String({ default: 'web_browser' })),
      sub: Type.Optional(Type.String()),
      segments: Type.Optional(Type.Array(Type.String())),
      ff: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('all'),
            Type.Literal('idp'),
            Type.Literal('ldp'),
            Type.Literal('hb'),
            Type.Literal('rpt'),
            Type.Literal('cas'),
            Type.Literal('lrl'),
            Type.Literal('cd'),
          ]),
        ),
      ),
      lang: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
