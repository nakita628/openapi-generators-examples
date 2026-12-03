import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        privacy: v.optional(BoardPrivacyFilterSchema),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards',
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', BoardCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:board_id',
    sValidator('param', v.object({ board_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:board_id',
    sValidator('param', v.object({ board_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/boards/:board_id',
    sValidator('param', v.object({ board_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', BoardWithUpdatePrivacyUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:board_id/pins',
    sValidator('param', v.object({ board_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.object({
        creative_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CreativeTypeSchema),
          ),
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        pin_metrics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:board_id/sections',
    sValidator('param', v.object({ board_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:board_id/sections',
    sValidator('param', v.object({ board_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', BoardSectionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:board_id/sections/:section_id',
    sValidator(
      'param',
      v.object({
        board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        section_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/boards/:board_id/sections/:section_id',
    sValidator(
      'param',
      v.object({
        board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        section_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', BoardSectionUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:board_id/sections/:section_id/pins',
    sValidator(
      'param',
      v.object({
        board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        section_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
