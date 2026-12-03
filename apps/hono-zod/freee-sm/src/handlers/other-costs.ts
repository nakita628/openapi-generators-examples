import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WithCompanyIdSchema } from '../components'

export const otherCostsHandler = new Hono()
  .get(
    '/other_costs',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
        start_amount_excluding_tax: z.coerce
          .bigint()
          .pipe(z.int64().min(-999999999999n).max(999999999999n))
          .exactOptional(),
        end_amount_excluding_tax: z.coerce
          .bigint()
          .pipe(z.int64().min(-999999999999n).max(999999999999n))
          .exactOptional(),
        'business_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .length(26)
                .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
          )
          .exactOptional(),
        other_cost_no: z
          .string()
          .meta({ examples: ['OC-2024-0001'] })
          .exactOptional(),
        canceled: z.stringbool().default(false).exactOptional(),
        start_last_updated_date: z.iso
          .date()
          .meta({ examples: ['2025-01-01'] })
          .exactOptional(),
        end_last_updated_date: z.iso
          .date()
          .meta({ examples: ['2025-05-01'] })
          .exactOptional(),
        start_incurred_date: z.iso
          .date()
          .meta({ examples: ['2025-01-01'] })
          .exactOptional(),
        end_incurred_date: z.iso
          .date()
          .meta({ examples: ['2025-12-31'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/other_costs',
    sValidator(
      'json',
      z.intersection(
        WithCompanyIdSchema,
        z.strictObject({
          business_id: z
            .string()
            .length(26)
            .nullable()
            .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
            .exactOptional(),
          amount_excluding_tax: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(-999999999999n).max(999999999999n))
            .meta({ description: '税抜金額', examples: [10000] }),
          incurred_date: z.iso.date().meta({ description: '発生日', examples: ['2025-04-01'] }),
          memo: z
            .string()
            .nullable()
            .meta({ description: 'メモ', examples: ['その他原価メモ'] })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/other_costs/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/other_costs/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    sValidator(
      'json',
      z.intersection(
        WithCompanyIdSchema,
        z.strictObject({
          business_id: z
            .string()
            .length(26)
            .nullable()
            .meta({ description: '案件ID', examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] })
            .exactOptional(),
          amount_excluding_tax: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(-999999999999n).max(999999999999n))
            .meta({ description: '税抜金額', examples: [10000] })
            .exactOptional(),
          incurred_date: z.iso
            .date()
            .meta({ description: '発生日', examples: ['2025-04-01'] })
            .exactOptional(),
          memo: z
            .string()
            .nullable()
            .meta({ description: 'メモ', examples: ['その他原価メモ'] })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/other_costs/:id/restoration',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    sValidator('json', WithCompanyIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/other_costs/:id/cancellation',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    sValidator('json', WithCompanyIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
