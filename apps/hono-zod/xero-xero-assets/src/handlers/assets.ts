import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AssetSchema, AssetStatusQueryParamSchema } from '../components'

export const assetsHandler = new Hono()
  .get(
    '/Assets',
    sValidator(
      'query',
      z.object({
        status: AssetStatusQueryParamSchema,
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        orderBy: z
          .enum([
            'AssetType',
            'AssetName',
            'AssetNumber',
            'PurchaseDate',
            'PurchasePrice',
            'DisposalDate',
            'DisposalPrice',
          ])
          .meta({ examples: ['AssetName'] })
          .exactOptional(),
        sortDirection: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['ASC'] })
          .exactOptional(),
        filterBy: z
          .string()
          .meta({ examples: ['Company Car'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Assets',
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Assets/:id',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['00000000-0000-0000-0000-000000000000'] }) }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
