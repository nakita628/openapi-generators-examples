import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ElmSchema, ResponseFormatSchema } from '../components'

export const lawDataHandler = new Hono().get(
  '/law_data/:law_id_or_num_or_revision_id',
  tbValidator('param', Type.Object({ law_id_or_num_or_revision_id: Type.String() })),
  tbValidator(
    'query',
    Type.Object({
      law_full_text_format: Type.Optional(
        Type.Union([Type.Intersect([ResponseFormatSchema], { default: null }), Type.Null()]),
      ),
      asof: Type.Optional(Type.String({ format: 'date' })),
      elm: Type.Optional(ElmSchema),
      json_format: Type.Optional(
        Type.Union([Type.Union([Type.Literal('full'), Type.Literal('light')]), Type.Null()]),
      ),
      omit_amendment_suppl_provision: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      include_attached_file_content: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      response_format: Type.Optional(
        Type.Union([Type.Intersect([ResponseFormatSchema], { default: null }), Type.Null()]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
