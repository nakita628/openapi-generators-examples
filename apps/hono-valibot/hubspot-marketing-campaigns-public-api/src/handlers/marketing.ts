import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  BatchInputPublicCampaignBatchUpdateItemSchema,
  BatchInputPublicCampaignDeleteInputSchema,
  BatchInputPublicCampaignInputSchema,
  BatchInputPublicCampaignReadInputSchema,
  PublicBudgetItemInputSchema,
  PublicCampaignCloneInputSchema,
  PublicCampaignInputSchema,
  PublicSpendItemInputSchema,
} from '../components'

export const marketingHandler = new Hono()
  .get(
    '/marketing/campaigns/2026-09',
    sValidator(
      'query',
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: [null] })),
          properties: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
          sort: v.pipe(v.string(), v.metadata({ examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/marketing/campaigns/2026-09', sValidator('json', PublicCampaignInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/marketing/campaigns/2026-09/asset-types', (c) => { throw new Error('Not implemented') })
  .post(
    '/marketing/campaigns/2026-09/batch/archive',
    sValidator('json', BatchInputPublicCampaignDeleteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/batch/create',
    sValidator('json', BatchInputPublicCampaignInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/batch/read',
    sValidator(
      'query',
      v.partial(
        v.object({
          endDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
          properties: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
          startDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
        }),
      ),
    ),
    sValidator('json', BatchInputPublicCampaignReadInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/batch/update',
    sValidator('json', BatchInputPublicCampaignBatchUpdateItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/clone',
    sValidator('json', PublicCampaignCloneInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/marketing/campaigns/2026-09/clone/asset-types', (c) => { throw new Error('Not implemented') })
  .get(
    '/marketing/campaigns/2026-09/clone/:campaignGuid/status',
    sValidator(
      'param',
      v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid',
    sValidator(
      'param',
      v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          endDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
          properties: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
          startDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid',
    sValidator(
      'param',
      v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/campaigns/2026-09/:campaignGuid',
    sValidator(
      'param',
      v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator('json', PublicCampaignInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType',
    sValidator(
      'param',
      v.object({
        assetType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
          limit: v.pipe(v.string(), v.metadata({ examples: [null] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType/:assetId',
    sValidator(
      'param',
      v.object({
        assetId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        assetType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType/:assetId',
    sValidator(
      'param',
      v.object({
        assetId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        assetType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/:campaignGuid/budget',
    sValidator(
      'param',
      v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator('json', PublicBudgetItemInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/totals',
    sValidator(
      'param',
      v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId',
    sValidator(
      'param',
      v.object({
        budgetId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId',
    sValidator(
      'param',
      v.object({
        budgetId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', PublicBudgetItemInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId',
    sValidator(
      'param',
      v.object({
        budgetId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/reports/contacts/:contactType',
    sValidator(
      'param',
      v.object({
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
        contactType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
          startDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/reports/metrics',
    sValidator(
      'param',
      v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          endDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/reports/revenue',
    sValidator(
      'param',
      v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          attributionModel: v.pipe(v.string(), v.metadata({ examples: [null] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/:campaignGuid/spend',
    sValidator(
      'param',
      v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator('json', PublicSpendItemInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/spend/:spendId',
    sValidator(
      'param',
      v.object({
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
        spendId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/campaigns/2026-09/:campaignGuid/spend/:spendId',
    sValidator(
      'param',
      v.object({
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
        spendId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator('json', PublicSpendItemInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid/spend/:spendId',
    sValidator(
      'param',
      v.object({
        campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
        spendId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
