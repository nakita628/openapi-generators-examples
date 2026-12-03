import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'after?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'properties?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': 'string',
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
      type({
        'endDate?': 'string',
        'properties?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'startDate?': 'string',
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
    sValidator('param', type({ campaignGuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid',
    sValidator('param', type({ campaignGuid: 'string' })),
    sValidator(
      'query',
      type({
        'endDate?': 'string',
        'properties?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'startDate?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid',
    sValidator('param', type({ campaignGuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/campaigns/2026-09/:campaignGuid',
    sValidator('param', type({ campaignGuid: 'string' })),
    sValidator('json', PublicCampaignInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType',
    sValidator('param', type({ assetType: 'string', campaignGuid: 'string' })),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'endDate?': 'string',
        'limit?': 'string',
        'startDate?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType/:assetId',
    sValidator('param', type({ assetId: 'string', assetType: 'string', campaignGuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType/:assetId',
    sValidator('param', type({ assetId: 'string', assetType: 'string', campaignGuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/:campaignGuid/budget',
    sValidator('param', type({ campaignGuid: 'string' })),
    sValidator('json', PublicBudgetItemInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/totals',
    sValidator('param', type({ campaignGuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId',
    sValidator(
      'param',
      type({
        budgetId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        campaignGuid: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId',
    sValidator(
      'param',
      type({
        budgetId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        campaignGuid: 'string',
      }),
    ),
    sValidator('json', PublicBudgetItemInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId',
    sValidator(
      'param',
      type({
        budgetId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        campaignGuid: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/reports/contacts/:contactType',
    sValidator('param', type({ campaignGuid: 'string', contactType: 'string' })),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'endDate?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startDate?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/reports/metrics',
    sValidator('param', type({ campaignGuid: 'string' })),
    sValidator('query', type({ 'endDate?': 'string', 'startDate?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/reports/revenue',
    sValidator('param', type({ campaignGuid: 'string' })),
    sValidator(
      'query',
      type({ 'attributionModel?': 'string', 'endDate?': 'string', 'startDate?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/:campaignGuid/spend',
    sValidator('param', type({ campaignGuid: 'string' })),
    sValidator('json', PublicSpendItemInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/spend/:spendId',
    sValidator(
      'param',
      type({
        campaignGuid: 'string',
        spendId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/campaigns/2026-09/:campaignGuid/spend/:spendId',
    sValidator(
      'param',
      type({
        campaignGuid: 'string',
        spendId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        campaignGuid: 'string',
        spendId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
