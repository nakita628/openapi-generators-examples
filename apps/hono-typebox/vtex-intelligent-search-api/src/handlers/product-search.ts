import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const productSearchHandler = new Hono().get(
  '/product_search/:facets',
  tbValidator(
    'param',
    Type.Object({
      facets: Type.Optional(Type.Union([Type.String({ default: '/' }), Type.Null()])),
    }),
  ),
  tbValidator(
    'query',
    Type.Object({
      query: Type.Optional(Type.String()),
      simulationBehavior: Type.Optional(
        Type.Union([
          Type.Union([Type.Literal('default'), Type.Literal('skip'), Type.Literal('only1P')], {
            default: 'default',
          }),
          Type.Null(),
        ]),
      ),
      count: Type.Optional(
        Type.Union([
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '24',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Null(),
        ]),
      ),
      page: Type.Optional(
        Type.Union([
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '1',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Null(),
        ]),
      ),
      sort: Type.Optional(
        Type.Union([
          Type.Union([
            Type.Literal('price:desc'),
            Type.Literal('price:asc'),
            Type.Literal('orders:desc'),
            Type.Literal('name:desc'),
            Type.Literal('name:asc'),
            Type.Literal('release:desc'),
            Type.Literal('discount:desc'),
          ]),
          Type.Null(),
        ]),
      ),
      locale: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      hideUnavailableItems: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            default: 'false',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
