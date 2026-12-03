import { t, type UnwrapSchema } from 'elysia'
import {
  AdvanceReceiptBasicLineParamsSchema,
  AdvanceReceiptDigestSchema,
  AdvanceReceiptReductionLineParamsSchema,
  AdvanceReceiptRequestBaseSchema,
  ChargeEmployeeIdSchema,
  ChargeMemberIdSchema,
  InternalMemoSchema,
  PaginationMetaSchema,
  RecurrenceRuleSchema,
  ReportingSectionIdSchema,
  WithCompanyIdSchema,
} from '../../components/schemas'

export const AdvanceReceiptsModel = {
  get_advance_receiptsQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
    advance_receipt_no: t.Optional(t.String({ maxLength: 100, example: 'AR211212-00001' })),
    start_advance_receipt_date: t.Optional(t.Date({ example: '2025-01-01' })),
    end_advance_receipt_date: t.Optional(t.Date({ example: '2025-05-01' })),
    start_registered_date: t.Optional(t.Date({ example: '2025-01-01' })),
    end_registered_date: t.Optional(t.Date({ example: '2025-05-01' })),
    start_last_updated_date: t.Optional(t.Date({ example: '2025-01-01' })),
    end_last_updated_date: t.Optional(t.Date({ example: '2025-05-01' })),
    'customer_ids[]': t.Optional(
      t.Array(
        t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 12345 }),
      ),
    ),
    'charge_employee_ids[]': t.Optional(
      t.Array(
        t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 1001 }),
      ),
    ),
    'charge_member_ids[]': t.Optional(
      t.Array(t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' })),
    ),
    'business_ids[]': t.Optional(
      t.Array(t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' })),
    ),
    billing_status: t.Optional(
      t.UnionEnum(['not_billed', 'partially_billed', 'billed', 'none'], {
        example: 'not_billed',
        default: undefined,
      }),
    ),
    collection_status: t.Optional(
      t.UnionEnum(['not_settled', 'partially_settled', 'settled', 'invalidated', 'none'], {
        example: 'not_settled',
        default: undefined,
      }),
    ),
    canceled: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  get_advance_receiptsResponse200: t.Object(
    {
      advance_receipts: t.Array(AdvanceReceiptDigestSchema, { description: '前受金一覧' }),
      meta: PaginationMetaSchema,
    },
    { additionalProperties: false },
  ),
  create_advance_receiptBody: t.Intersect([
    WithCompanyIdSchema,
    t.Object({}, { additionalProperties: false }),
    AdvanceReceiptRequestBaseSchema,
  ]),
  get_advance_receiptParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  get_advance_receiptQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
  }),
  update_advance_receiptParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  update_advance_receiptBody: t.Intersect([
    WithCompanyIdSchema,
    t.Object(
      {
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9223372036854776000,
            example: 12345,
            description: '勘定科目ID',
          }),
        ),
        accounting_reporting_section_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              example: 67890,
              description: '会計計上部門ID<br>\n※ 親部門のIDは指定できません',
            }),
            t.Null(),
          ]),
        ),
        advance_receipt_date: t.Optional(
          t.Date({ example: '2024-01-31', description: '前受金発生日' }),
        ),
        business_id: t.Optional(
          t.String({
            minLength: 26,
            maxLength: 26,
            example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
            description: '案件ID',
          }),
        ),
        charge_employee_id: t.Optional(ChargeEmployeeIdSchema),
        charge_member_id: t.Optional(ChargeMemberIdSchema),
        customer_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9223372036854776000,
            example: 1001,
            description: '顧客の取引先ID',
          }),
        ),
        customer_order_no: t.Optional(
          t.Union([
            t.String({ maxLength: 100, example: 'C-PO-20211212-001', description: '顧客注文No.' }),
            t.Null(),
          ]),
        ),
        internal_memo: t.Optional(InternalMemoSchema),
        internal_subject: t.Optional(
          t.Union([
            t.String({
              maxLength: 100,
              example: '前受金サンプル案件',
              description: '前受金タイトル',
            }),
            t.Null(),
          ]),
        ),
        item_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              example: 2001,
              description: '会計品目タグID',
            }),
            t.Null(),
          ]),
        ),
        lines: t.Optional(
          t.Array(AdvanceReceiptBasicLineParamsSchema, {
            minItems: 1,
            maxItems: 500,
            description: '明細リスト',
          }),
        ),
        memo_tags: t.Optional(
          t.Union([
            t.Array(
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9223372036854776000,
                example: 3001,
              }),
              { description: 'メモタグID' },
            ),
            t.Null(),
          ]),
        ),
        reporting_section_id: t.Optional(ReportingSectionIdSchema),
        segment_tag_1_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              example: 12345,
              description: 'セグメントタグ1のID',
            }),
            t.Null(),
          ]),
        ),
        segment_tag_2_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              example: 12345,
              description: 'セグメントタグ2のID',
            }),
            t.Null(),
          ]),
        ),
        segment_tag_3_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9223372036854776000,
              example: 12345,
              description: 'セグメントタグ3のID',
            }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ]),
  cancel_advance_receiptParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  reduce_advance_receiptParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  reduce_advance_receiptBody: t.Intersect([
    WithCompanyIdSchema,
    t.Object(
      {
        revenue_recognition_date: t.Date({ example: '2024-01-31', description: '売上日' }),
        customer_id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 1001,
          description: '顧客の取引先ID',
        }),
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
        subject: t.Optional(
          t.Union([
            t.String({ maxLength: 100, example: '売上サンプル案件', description: '売上タイトル' }),
            t.Null(),
          ]),
        ),
        customer_order_no: t.Optional(
          t.Union([
            t.String({ maxLength: 100, example: 'C-PO-20211212-001', description: '顧客注文No.' }),
            t.Null(),
          ]),
        ),
        charge_employee_id: t.Optional(ChargeEmployeeIdSchema),
        charge_member_id: t.Optional(ChargeMemberIdSchema),
        reporting_section_id: t.Optional(ReportingSectionIdSchema),
        internal_memo: t.Optional(InternalMemoSchema),
        sales_order_id: t.Optional(
          t.Union([
            t.String({
              minLength: 26,
              maxLength: 26,
              example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
              description: '受注ID',
            }),
            t.Null(),
          ]),
        ),
        delivery_id: t.Optional(
          t.Union([
            t.String({
              minLength: 26,
              maxLength: 26,
              example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
              description: '納品ID',
            }),
            t.Null(),
          ]),
        ),
        lines: t.Array(AdvanceReceiptReductionLineParamsSchema, {
          minItems: 1,
          maxItems: 500,
          description: '明細リスト',
        }),
      },
      { additionalProperties: false },
    ),
  ]),
  create_periodic_reduced_saleParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  create_periodic_reduced_saleBody: t.Intersect([
    WithCompanyIdSchema,
    t.Object(
      {
        customer_id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 1001,
          description: '顧客の取引先ID',
        }),
        recurrence_rule: RecurrenceRuleSchema,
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
        subject: t.Optional(
          t.Union([
            t.String({
              maxLength: 100,
              example: 'サンプル案件定期売上の件',
              description: '定期売上タイトル',
            }),
            t.Null(),
          ]),
        ),
        customer_order_no: t.Optional(
          t.Union([
            t.String({ maxLength: 100, example: 'C-PO-20211212-001', description: '顧客注文No.' }),
            t.Null(),
          ]),
        ),
        charge_employee_id: t.Optional(ChargeEmployeeIdSchema),
        charge_member_id: t.Optional(ChargeMemberIdSchema),
        reporting_section_id: t.Optional(ReportingSectionIdSchema),
        internal_memo: t.Optional(InternalMemoSchema),
        lines: t.Array(AdvanceReceiptReductionLineParamsSchema, {
          minItems: 1,
          description: '明細リスト',
        }),
      },
      { additionalProperties: false },
    ),
  ]),
  update_advance_receipt_collection_statusParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
} as const

export type AdvanceReceiptsModel = {
  [k in keyof typeof AdvanceReceiptsModel]: UnwrapSchema<(typeof AdvanceReceiptsModel)[k]>
}
