import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CategoryCdSchema,
  LawNumEraSchema,
  LawNumTypeSchema,
  LawTypeSchema,
  ResponseFormatSchema,
} from '../components'

export const keywordHandler = new Hono().get(
  '/keyword',
  sValidator(
    'query',
    z.object({
      keyword: z.string(),
      law_num: z.string().exactOptional(),
      law_num_era: LawNumEraSchema.exactOptional(),
      law_num_num: z.string().exactOptional(),
      law_num_type: LawNumTypeSchema.exactOptional(),
      law_num_year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      law_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(LawTypeSchema),
        )
        .exactOptional(),
      asof: z.iso.date().exactOptional(),
      category_cd: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CategoryCdSchema),
        )
        .exactOptional(),
      promulgation_date_from: z.iso.date().exactOptional(),
      promulgation_date_to: z.iso.date().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      order: z.string().exactOptional(),
      response_format: z
        .preprocess((val) => (val === 'null' ? null : val), ResponseFormatSchema.nullable())
        .exactOptional(),
      sentences_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sentence_text_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      highlight_tag: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
