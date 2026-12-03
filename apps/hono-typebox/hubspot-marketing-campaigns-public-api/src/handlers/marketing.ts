import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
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
        name: Type.Optional(Type.String({ examples: [null] })),
        properties: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
        sort: Type.Optional(Type.String({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/marketing/campaigns/2026-09', tbValidator('json', PublicCampaignInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/marketing/campaigns/2026-09/asset-types', (c) => { throw new Error('Not implemented') })
  .post(
    '/marketing/campaigns/2026-09/batch/archive',
    tbValidator('json', BatchInputPublicCampaignDeleteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/batch/create',
    tbValidator('json', BatchInputPublicCampaignInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/batch/read',
    tbValidator(
      'query',
      Type.Object({
        endDate: Type.Optional(Type.String({ examples: [null] })),
        properties: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
        startDate: Type.Optional(Type.String({ examples: [null] })),
      }),
    ),
    tbValidator('json', BatchInputPublicCampaignReadInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/batch/update',
    tbValidator('json', BatchInputPublicCampaignBatchUpdateItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/clone',
    tbValidator('json', PublicCampaignCloneInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/marketing/campaigns/2026-09/clone/asset-types', (c) => { throw new Error('Not implemented') })
  .get(
    '/marketing/campaigns/2026-09/clone/:campaignGuid/status',
    tbValidator('param', Type.Object({ campaignGuid: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid',
    tbValidator('param', Type.Object({ campaignGuid: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        endDate: Type.Optional(Type.String({ examples: [null] })),
        properties: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
        startDate: Type.Optional(Type.String({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid',
    tbValidator('param', Type.Object({ campaignGuid: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/campaigns/2026-09/:campaignGuid',
    tbValidator('param', Type.Object({ campaignGuid: Type.String({ examples: [null] }) })),
    tbValidator('json', PublicCampaignInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType',
    tbValidator(
      'param',
      Type.Object({
        assetType: Type.String({ examples: [null] }),
        campaignGuid: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        endDate: Type.Optional(Type.String({ examples: [null] })),
        limit: Type.Optional(Type.String({ examples: [null] })),
        startDate: Type.Optional(Type.String({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType/:assetId',
    tbValidator(
      'param',
      Type.Object({
        assetId: Type.String({ examples: [null] }),
        assetType: Type.String({ examples: [null] }),
        campaignGuid: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType/:assetId',
    tbValidator(
      'param',
      Type.Object({
        assetId: Type.String({ examples: [null] }),
        assetType: Type.String({ examples: [null] }),
        campaignGuid: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/:campaignGuid/budget',
    tbValidator('param', Type.Object({ campaignGuid: Type.String({ examples: [null] }) })),
    tbValidator('json', PublicBudgetItemInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/totals',
    tbValidator('param', Type.Object({ campaignGuid: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId',
    tbValidator(
      'param',
      Type.Object({
        budgetId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        campaignGuid: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId',
    tbValidator(
      'param',
      Type.Object({
        budgetId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        campaignGuid: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', PublicBudgetItemInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId',
    tbValidator(
      'param',
      Type.Object({
        budgetId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        campaignGuid: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/reports/contacts/:contactType',
    tbValidator(
      'param',
      Type.Object({
        campaignGuid: Type.String({ examples: [null] }),
        contactType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        endDate: Type.Optional(Type.String({ examples: [null] })),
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
        startDate: Type.Optional(Type.String({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/reports/metrics',
    tbValidator('param', Type.Object({ campaignGuid: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        endDate: Type.Optional(Type.String({ examples: [null] })),
        startDate: Type.Optional(Type.String({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/reports/revenue',
    tbValidator('param', Type.Object({ campaignGuid: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        attributionModel: Type.Optional(Type.String({ examples: [null] })),
        endDate: Type.Optional(Type.String({ examples: [null] })),
        startDate: Type.Optional(Type.String({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/:campaignGuid/spend',
    tbValidator('param', Type.Object({ campaignGuid: Type.String({ examples: [null] }) })),
    tbValidator('json', PublicSpendItemInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/spend/:spendId',
    tbValidator(
      'param',
      Type.Object({
        campaignGuid: Type.String({ examples: [null] }),
        spendId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/campaigns/2026-09/:campaignGuid/spend/:spendId',
    tbValidator(
      'param',
      Type.Object({
        campaignGuid: Type.String({ examples: [null] }),
        spendId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', PublicSpendItemInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid/spend/:spendId',
    tbValidator(
      'param',
      Type.Object({
        campaignGuid: Type.String({ examples: [null] }),
        spendId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
