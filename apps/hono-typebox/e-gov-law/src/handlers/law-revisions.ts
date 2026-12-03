import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AmendmentTypeSchema,
  CategoryCdSchema,
  CurrentRevisionStatusSchema,
  MissionSchema,
  RepealStatusSchema,
  ResponseFormatSchema,
} from '../components'

export const lawRevisionsHandler = new Hono().get(
  '/law_revisions/:law_id_or_num',
  tbValidator('param', Type.Object({ law_id_or_num: Type.String() })),
  tbValidator(
    'query',
    Type.Object({
      law_title: Type.Optional(Type.String()),
      law_title_kana: Type.Optional(Type.String()),
      amendment_date_from: Type.Optional(Type.String({ format: 'date' })),
      amendment_date_to: Type.Optional(Type.String({ format: 'date' })),
      amendment_law_id: Type.Optional(Type.String()),
      amendment_law_num: Type.Optional(Type.String()),
      amendment_law_title: Type.Optional(Type.String()),
      amendment_law_title_kana: Type.Optional(Type.String()),
      amendment_promulgate_date_from: Type.Optional(Type.String({ format: 'date' })),
      amendment_promulgate_date_to: Type.Optional(Type.String({ format: 'date' })),
      amendment_type: Type.Optional(Type.Array(AmendmentTypeSchema)),
      category_cd: Type.Optional(Type.Array(CategoryCdSchema)),
      current_revision_status: Type.Optional(Type.Array(CurrentRevisionStatusSchema)),
      mission: Type.Optional(Type.Array(MissionSchema)),
      remain_in_force: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      repeal_date_from: Type.Optional(Type.String({ format: 'date' })),
      repeal_date_to: Type.Optional(Type.String({ format: 'date' })),
      repeal_status: Type.Optional(Type.Array(RepealStatusSchema)),
      updated_from: Type.Optional(Type.String({ format: 'date' })),
      updated_to: Type.Optional(Type.String({ format: 'date' })),
      response_format: Type.Optional(Type.Union([ResponseFormatSchema, Type.Null()])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
