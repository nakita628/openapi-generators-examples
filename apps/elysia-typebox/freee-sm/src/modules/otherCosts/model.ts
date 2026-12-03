import { t, type UnwrapSchema } from 'elysia'
import {
  OtherCostDetailSchema,
  PaginationMetaSchema,
  WithCompanyIdSchema,
} from '../../components/schemas'

export const OtherCostsModel = {
  get_other_costsQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
    start_amount_excluding_tax: t.Optional(
      t.Integer({ format: 'int64', minimum: -999999999999, maximum: 999999999999 }),
    ),
    end_amount_excluding_tax: t.Optional(
      t.Integer({ format: 'int64', minimum: -999999999999, maximum: 999999999999 }),
    ),
    'business_ids[]': t.Optional(
      t.Array(t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' })),
    ),
    other_cost_no: t.Optional(t.String({ example: 'OC-2024-0001' })),
    canceled: t.Optional(t.Boolean({ default: false })),
    start_last_updated_date: t.Optional(t.Date({ example: '2025-01-01' })),
    end_last_updated_date: t.Optional(t.Date({ example: '2025-05-01' })),
    start_incurred_date: t.Optional(t.Date({ example: '2025-01-01' })),
    end_incurred_date: t.Optional(t.Date({ example: '2025-12-31' })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  get_other_costsResponse200: t.Object(
    { other_costs: t.Array(OtherCostDetailSchema), meta: PaginationMetaSchema },
    { additionalProperties: false },
  ),
  create_other_costBody: t.Intersect([
    WithCompanyIdSchema,
    t.Object(
      {
        business_id: t.Optional(
          t.Union([
            t.String({
              minLength: 26,
              maxLength: 26,
              example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
              description: '案件ID',
            }),
            t.Null(),
          ]),
        ),
        amount_excluding_tax: t.Integer({
          format: 'int64',
          minimum: -999999999999,
          maximum: 999999999999,
          example: 10000,
          description: '税抜金額',
        }),
        incurred_date: t.Date({ example: '2025-04-01', description: '発生日' }),
        memo: t.Optional(
          t.Union([t.String({ example: 'その他原価メモ', description: 'メモ' }), t.Null()]),
        ),
      },
      { additionalProperties: false },
    ),
  ]),
  get_other_costParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  get_other_costQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
  }),
  update_other_costParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  update_other_costBody: t.Intersect([
    WithCompanyIdSchema,
    t.Object(
      {
        business_id: t.Optional(
          t.Union([
            t.String({
              minLength: 26,
              maxLength: 26,
              example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
              description: '案件ID',
            }),
            t.Null(),
          ]),
        ),
        amount_excluding_tax: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: -999999999999,
            maximum: 999999999999,
            example: 10000,
            description: '税抜金額',
          }),
        ),
        incurred_date: t.Optional(t.Date({ example: '2025-04-01', description: '発生日' })),
        memo: t.Optional(
          t.Union([t.String({ example: 'その他原価メモ', description: 'メモ' }), t.Null()]),
        ),
      },
      { additionalProperties: false },
    ),
  ]),
  restore_other_costParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  cancel_other_costParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
} as const

export type OtherCostsModel = {
  [k in keyof typeof OtherCostsModel]: UnwrapSchema<(typeof OtherCostsModel)[k]>
}
