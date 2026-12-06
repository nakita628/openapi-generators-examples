import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AssetSchema, AssetStatusQueryParamSchema } from '../components'

export const assetsHandler = new Hono()
  .get(
    '/Assets',
    sValidator(
      'query',
      v.object({
        status: AssetStatusQueryParamSchema,
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', examples: [1] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', examples: [5] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
        orderBy: v.optional(
          v.pipe(
            v.picklist([
              'AssetType',
              'AssetName',
              'AssetNumber',
              'PurchaseDate',
              'PurchasePrice',
              'DisposalDate',
              'DisposalPrice',
            ]),
            v.metadata({ examples: ['AssetName'] }),
          ),
        ),
        sortDirection: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['ASC'] })),
        ),
        filterBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Company Car'] }))),
      }),
    ),
    sValidator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Assets',
    sValidator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    sValidator('json', AssetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Assets/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['00000000-0000-0000-0000-000000000000'] }),
        ),
      }),
    ),
    sValidator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
