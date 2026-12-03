import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdvanceReceiptBasicLineParamsSchema,
  AdvanceReceiptCollectionStatusChangeRequestSchema,
  AdvanceReceiptDetailSchema,
  AdvanceReceiptDigestSchema,
  AdvanceReceiptMinimalResponseSchema,
  AdvanceReceiptPeriodicReductionResultSchema,
  AdvanceReceiptReductionLineParamsSchema,
  AdvanceReceiptReductionResultSchema,
  AdvanceReceiptRequestBaseSchema,
  ChargeEmployeeIdSchema,
  ChargeMemberIdSchema,
  InternalMemoSchema,
  PaginationMetaSchema,
  RecurrenceRuleSchema,
  ReportingSectionIdSchema,
  WithCompanyIdSchema,
} from '../components'

const t = initTRPC.create()

export const advanceReceiptsRouter = t.router({
  getAdvanceReceipts: t.procedure
    .input(
      type({
        company_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'advance_receipt_no?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'start_advance_receipt_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_advance_receipt_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'start_registered_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_registered_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'start_last_updated_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_last_updated_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'customer_ids[]?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow(
              (data, ctx) =>
                data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
            ),
        ).array(),
        'charge_employee_ids[]?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow(
              (data, ctx) =>
                data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
            ),
        ).array(),
        'charge_member_ids[]?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        ).array(),
        'business_ids[]?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        ).array(),
        'billing_status?': "'not_billed' | 'partially_billed' | 'billed' | 'none'",
        'collection_status?':
          "'not_settled' | 'partially_settled' | 'settled' | 'invalidated' | 'none'",
        'canceled?': 'boolean',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        advance_receipts: type(AdvanceReceiptDigestSchema).array().describe('前受金一覧'),
        meta: PaginationMetaSchema.describe('ページネーション情報'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdvanceReceipts: t.procedure
    .input(
      type(
        type(WithCompanyIdSchema).and(
          type({
            account_item_id: 'unknown',
            advance_receipt_date: 'unknown',
            billing_partner_id: 'unknown',
            bills_on: 'unknown',
            business_id: 'unknown',
            collecting_partner_id: 'unknown',
            collection_method_type: 'unknown',
            collects_on: 'unknown',
            customer_id: 'unknown',
            lines: 'unknown',
            '+': 'reject',
          }),
        ),
      ).and(AdvanceReceiptRequestBaseSchema),
    )
    .output(AdvanceReceiptMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdvanceReceiptsId: t.procedure
    .input(
      type({
        company_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        id: type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      }),
    )
    .output(AdvanceReceiptDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdvanceReceiptsId: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
        body: type(WithCompanyIdSchema).and(
          type({
            'account_item_id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
              .narrow(
                (data, ctx) =>
                  data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
              )
              .describe('勘定科目ID'),
            'accounting_reporting_section_id?': type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .narrow(
                  (data, ctx) =>
                    data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
                ),
            )
              .or('null')
              .describe('会計計上部門ID<br>\n※ 親部門のIDは指定できません'),
            'advance_receipt_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('前受金発生日'),
            'business_id?': type('string')
              .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
              .describe('案件ID'),
            'charge_employee_id?': ChargeEmployeeIdSchema,
            'charge_member_id?': ChargeMemberIdSchema,
            'customer_id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
              .narrow(
                (data, ctx) =>
                  data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
              )
              .describe('顧客の取引先ID'),
            'customer_order_no?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            )
              .or('null')
              .describe('顧客注文No.'),
            'internal_memo?': InternalMemoSchema,
            'internal_subject?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            )
              .or('null')
              .describe('前受金タイトル'),
            'item_tag_id?': type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .narrow(
                  (data, ctx) =>
                    data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
                ),
            )
              .or('null')
              .describe('会計品目タグID'),
            'lines?': type(type(AdvanceReceiptBasicLineParamsSchema).array())
              .and(type('1 <= unknown[] <= 500'))
              .describe('明細リスト'),
            'memo_tags?': type(
              type(
                type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .narrow(
                    (data, ctx) =>
                      data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
                  ),
              ).array(),
            )
              .or('null')
              .describe('メモタグID'),
            'reporting_section_id?': ReportingSectionIdSchema,
            'segment_tag_1_id?': type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .narrow(
                  (data, ctx) =>
                    data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
                ),
            )
              .or('null')
              .describe('セグメントタグ1のID'),
            'segment_tag_2_id?': type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .narrow(
                  (data, ctx) =>
                    data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
                ),
            )
              .or('null')
              .describe('セグメントタグ2のID'),
            'segment_tag_3_id?': type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .narrow(
                  (data, ctx) =>
                    data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
                ),
            )
              .or('null')
              .describe('セグメントタグ3のID'),
            '+': 'reject',
          }),
        ),
      }),
    )
    .output(AdvanceReceiptMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdvanceReceiptsIdCancellation: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
        company_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          )
          .describe('事業所ID'),
      }),
    )
    .output(AdvanceReceiptMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdvanceReceiptsIdReduction: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
        body: type(WithCompanyIdSchema).and(
          type({
            revenue_recognition_date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('売上日'),
            customer_id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
              .narrow(
                (data, ctx) =>
                  data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
              )
              .describe('顧客の取引先ID'),
            'business_id?': type(
              type('string').narrow(
                (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
              ),
            )
              .or('null')
              .describe('案件ID'),
            'subject?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            )
              .or('null')
              .describe('売上タイトル'),
            'customer_order_no?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            )
              .or('null')
              .describe('顧客注文No.'),
            'charge_employee_id?': ChargeEmployeeIdSchema,
            'charge_member_id?': ChargeMemberIdSchema,
            'reporting_section_id?': ReportingSectionIdSchema,
            'internal_memo?': InternalMemoSchema,
            'sales_order_id?': type(
              type('string').narrow(
                (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
              ),
            )
              .or('null')
              .describe('受注ID'),
            'delivery_id?': type(
              type('string').narrow(
                (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
              ),
            )
              .or('null')
              .describe('納品ID'),
            lines: type(type(AdvanceReceiptReductionLineParamsSchema).array())
              .and(type('1 <= unknown[] <= 500'))
              .describe('明細リスト'),
            '+': 'reject',
          }),
        ),
      }),
    )
    .output(AdvanceReceiptReductionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdvanceReceiptsIdPeriodicReduction: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
        body: type(WithCompanyIdSchema).and(
          type({
            customer_id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
              .narrow(
                (data, ctx) =>
                  data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
              )
              .describe('顧客の取引先ID'),
            recurrence_rule: RecurrenceRuleSchema,
            'business_id?': type(
              type('string').narrow(
                (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
              ),
            )
              .or('null')
              .describe('案件ID'),
            'subject?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            )
              .or('null')
              .describe('定期売上タイトル'),
            'customer_order_no?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            )
              .or('null')
              .describe('顧客注文No.'),
            'charge_employee_id?': ChargeEmployeeIdSchema,
            'charge_member_id?': ChargeMemberIdSchema,
            'reporting_section_id?': ReportingSectionIdSchema,
            'internal_memo?': InternalMemoSchema,
            lines: type(type(AdvanceReceiptReductionLineParamsSchema).array())
              .and(type('unknown[] >= 1'))
              .describe('明細リスト'),
            '+': 'reject',
          }),
        ),
      }),
    )
    .output(AdvanceReceiptPeriodicReductionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdvanceReceiptsIdCollectionStatus: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
        body: AdvanceReceiptCollectionStatusChangeRequestSchema,
      }),
    )
    .output(AdvanceReceiptMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
