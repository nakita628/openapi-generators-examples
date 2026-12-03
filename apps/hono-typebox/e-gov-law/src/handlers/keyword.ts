import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CategoryCdSchema,
  LawNumEraSchema,
  LawNumTypeSchema,
  LawTypeSchema,
  ResponseFormatSchema,
} from '../components'

export const keywordHandler = new Hono().get(
  '/keyword',
  tbValidator(
    'query',
    Type.Object({
      keyword: Type.String(),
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
      law_type: Type.Optional(Type.Array(LawTypeSchema)),
      asof: Type.Optional(Type.String({ format: 'date' })),
      category_cd: Type.Optional(Type.Array(CategoryCdSchema)),
      promulgation_date_from: Type.Optional(Type.String({ format: 'date' })),
      promulgation_date_to: Type.Optional(Type.String({ format: 'date' })),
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
      sentences_limit: Type.Optional(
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
      sentence_text_size: Type.Optional(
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
      highlight_tag: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
