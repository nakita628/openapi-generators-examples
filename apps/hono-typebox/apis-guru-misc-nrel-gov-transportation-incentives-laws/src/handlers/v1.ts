import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v1Handler = new Hono()
  .get(
    '/v1/category-list.:output_format',
    tbValidator(
      'param',
      Type.Object({
        output_format: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
        ),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
        type: Type.Optional(
          Type.Union([
            Type.Literal('tech'),
            Type.Literal('user'),
            Type.Literal('regulation'),
            Type.Literal('incentive'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pocs.:output_format',
    tbValidator(
      'param',
      Type.Object({
        output_format: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
        ),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
        jurisdiction: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:id.:output_format',
    tbValidator(
      'param',
      Type.Object({
        output_format: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
        ),
        id: Codec(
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
    tbValidator(
      'query',
      Type.Object({
        api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
        poc: Type.Optional(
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
        expired: Type.Optional(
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
