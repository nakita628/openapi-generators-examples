import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CategoryCdSchema,
  LawNumEraSchema,
  LawNumTypeSchema,
  LawTypeSchema,
  MissionSchema,
  RepealStatusSchema,
  ResponseFormatSchema,
} from '../components'

export const lawsHandler = new Hono().get(
  '/laws',
  tbValidator(
    'query',
    Type.Object({
      law_id: Type.Optional(Type.String()),
      law_num: Type.Optional(Type.String()),
      law_num_era: Type.Optional(LawNumEraSchema),
      law_num_num: Type.Optional(Type.String()),
      law_num_type: Type.Optional(LawNumTypeSchema),
      law_num_year: Type.Optional(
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
      law_title: Type.Optional(Type.String()),
      law_title_kana: Type.Optional(Type.String()),
      law_type: Type.Optional(Type.Array(LawTypeSchema)),
      amendment_law_id: Type.Optional(Type.String()),
      asof: Type.Optional(Type.String({ format: 'date' })),
      category_cd: Type.Optional(Type.Array(CategoryCdSchema)),
      mission: Type.Optional(Type.Array(MissionSchema)),
      omit_current_revision_info: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      promulgation_date_from: Type.Optional(Type.String({ format: 'date' })),
      promulgation_date_to: Type.Optional(Type.String({ format: 'date' })),
      repeal_status: Type.Optional(Type.Array(RepealStatusSchema)),
      limit: Type.Optional(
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
      offset: Type.Optional(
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
      order: Type.Optional(Type.String()),
      response_format: Type.Optional(Type.Union([ResponseFormatSchema, Type.Null()])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
