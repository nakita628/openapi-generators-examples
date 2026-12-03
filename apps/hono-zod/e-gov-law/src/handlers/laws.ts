import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  sValidator(
    'query',
    z.object({
      law_id: z.string().exactOptional(),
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
      law_title: z.string().exactOptional(),
      law_title_kana: z.string().exactOptional(),
      law_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(LawTypeSchema),
        )
        .exactOptional(),
      amendment_law_id: z.string().exactOptional(),
      asof: z.iso.date().exactOptional(),
      category_cd: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CategoryCdSchema),
        )
        .exactOptional(),
      mission: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MissionSchema),
        )
        .exactOptional(),
      omit_current_revision_info: z.stringbool().exactOptional(),
      promulgation_date_from: z.iso.date().exactOptional(),
      promulgation_date_to: z.iso.date().exactOptional(),
      repeal_status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(RepealStatusSchema),
        )
        .exactOptional(),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
