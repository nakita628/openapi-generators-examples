import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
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
      z.object({
        endDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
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
    sValidator('param', z.object({ campaignGuid: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid',
    sValidator('param', z.object({ campaignGuid: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        endDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid',
    sValidator('param', z.object({ campaignGuid: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/campaigns/2026-09/:campaignGuid',
    sValidator('param', z.object({ campaignGuid: z.string().meta({ examples: [null] }) })),
    sValidator('json', PublicCampaignInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType',
    sValidator(
      'param',
      z.object({
        assetType: z.string().meta({ examples: [null] }),
        campaignGuid: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType/:assetId',
    sValidator(
      'param',
      z.object({
        assetId: z.string().meta({ examples: [null] }),
        assetType: z.string().meta({ examples: [null] }),
        campaignGuid: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType/:assetId',
    sValidator(
      'param',
      z.object({
        assetId: z.string().meta({ examples: [null] }),
        assetType: z.string().meta({ examples: [null] }),
        campaignGuid: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/:campaignGuid/budget',
    sValidator('param', z.object({ campaignGuid: z.string().meta({ examples: [null] }) })),
    sValidator('json', PublicBudgetItemInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/totals',
    sValidator('param', z.object({ campaignGuid: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId',
    sValidator(
      'param',
      z.object({
        budgetId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
        campaignGuid: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId',
    sValidator(
      'param',
      z.object({
        budgetId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
        campaignGuid: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PublicBudgetItemInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId',
    sValidator(
      'param',
      z.object({
        budgetId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
        campaignGuid: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/reports/contacts/:contactType',
    sValidator(
      'param',
      z.object({
        campaignGuid: z.string().meta({ examples: [null] }),
        contactType: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/reports/metrics',
    sValidator('param', z.object({ campaignGuid: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        endDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/reports/revenue',
    sValidator('param', z.object({ campaignGuid: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        attributionModel: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/:campaignGuid/spend',
    sValidator('param', z.object({ campaignGuid: z.string().meta({ examples: [null] }) })),
    sValidator('json', PublicSpendItemInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/spend/:spendId',
    sValidator(
      'param',
      z.object({
        campaignGuid: z.string().meta({ examples: [null] }),
        spendId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/campaigns/2026-09/:campaignGuid/spend/:spendId',
    sValidator(
      'param',
      z.object({
        campaignGuid: z.string().meta({ examples: [null] }),
        spendId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PublicSpendItemInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid/spend/:spendId',
    sValidator(
      'param',
      z.object({
        campaignGuid: z.string().meta({ examples: [null] }),
        spendId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
