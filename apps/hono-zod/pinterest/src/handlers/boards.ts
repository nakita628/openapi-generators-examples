import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BoardCreateSchema,
  BoardPrivacyFilterSchema,
  BoardSectionCreateSchema,
  BoardSectionUpdateWithRequiredBodySchema,
  BoardWithUpdatePrivacyUpdateSchema,
  CreativeTypeSchema,
} from '../components'

export const boardsHandler = new Hono()
  .get(
    '/boards',
    sValidator(
      'query',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        privacy: BoardPrivacyFilterSchema.exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards',
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', BoardCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:board_id',
    sValidator('param', z.object({ board_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:board_id',
    sValidator('param', z.object({ board_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/boards/:board_id',
    sValidator('param', z.object({ board_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', BoardWithUpdatePrivacyUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:board_id/pins',
    sValidator('param', z.object({ board_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({
        creative_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CreativeTypeSchema),
          )
          .exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        pin_metrics: z.stringbool().default(false).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:board_id/sections',
    sValidator('param', z.object({ board_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:board_id/sections',
    sValidator('param', z.object({ board_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', BoardSectionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:board_id/sections/:section_id',
    sValidator(
      'param',
      z.object({ board_id: z.string().regex(/^\d+$/), section_id: z.string().regex(/^\d+$/) }),
    ),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/boards/:board_id/sections/:section_id',
    sValidator(
      'param',
      z.object({ board_id: z.string().regex(/^\d+$/), section_id: z.string().regex(/^\d+$/) }),
    ),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', BoardSectionUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:board_id/sections/:section_id/pins',
    sValidator(
      'param',
      z.object({ board_id: z.string().regex(/^\d+$/), section_id: z.string().regex(/^\d+$/) }),
    ),
    sValidator(
      'query',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
