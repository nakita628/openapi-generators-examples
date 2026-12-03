import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  sValidator('param', z.object({ law_id_or_num: z.string() })),
  sValidator(
    'query',
    z.object({
      law_title: z.string().exactOptional(),
      law_title_kana: z.string().exactOptional(),
      amendment_date_from: z.iso.date().exactOptional(),
      amendment_date_to: z.iso.date().exactOptional(),
      amendment_law_id: z.string().exactOptional(),
      amendment_law_num: z.string().exactOptional(),
      amendment_law_title: z.string().exactOptional(),
      amendment_law_title_kana: z.string().exactOptional(),
      amendment_promulgate_date_from: z.iso.date().exactOptional(),
      amendment_promulgate_date_to: z.iso.date().exactOptional(),
      amendment_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AmendmentTypeSchema),
        )
        .exactOptional(),
      category_cd: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CategoryCdSchema),
        )
        .exactOptional(),
      current_revision_status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CurrentRevisionStatusSchema),
        )
        .exactOptional(),
      mission: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MissionSchema),
        )
        .exactOptional(),
      remain_in_force: z.stringbool().exactOptional(),
      repeal_date_from: z.iso.date().exactOptional(),
      repeal_date_to: z.iso.date().exactOptional(),
      repeal_status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(RepealStatusSchema),
        )
        .exactOptional(),
      updated_from: z.iso.date().exactOptional(),
      updated_to: z.iso.date().exactOptional(),
      response_format: z
        .preprocess((val) => (val === 'null' ? null : val), ResponseFormatSchema.nullable())
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
