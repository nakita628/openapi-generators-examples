import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  WithCompanyIdSchema,
  ChargeEmployeeIdSchema,
  ChargeMemberIdSchema,
  ReportingSectionIdSchema,
  InternalMemoSchema,
  RecurrenceRuleSchema,
  AdvanceReceiptBasicLineParamsSchema,
  AdvanceReceiptRequestBaseSchema,
  AdvanceReceiptReductionLineParamsSchema,
  AdvanceReceiptCollectionStatusChangeRequestSchema,
} from '../components'

export const advanceReceiptsHandler = new Hono()
  .get(
    '/advance_receipts',
    sValidator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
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
        'customer_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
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
        ),
        'charge_employee_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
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
        ),
        'charge_member_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
            ),
          ).array(),
        ),
        'business_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
            ),
          ).array(),
        ),
        'billing_status?': "'not_billed' | 'partially_billed' | 'billed' | 'none'",
        'collection_status?':
          "'not_settled' | 'partially_settled' | 'settled' | 'invalidated' | 'none'",
        'canceled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/advance_receipts',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/advance_receipts/:id',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/advance_receipts/:id',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      }),
    ),
    sValidator(
      'json',
      type(WithCompanyIdSchema).and(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/advance_receipts/:id/cancellation',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      }),
    ),
    sValidator('json', WithCompanyIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/advance_receipts/:id/reduction',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      }),
    ),
    sValidator(
      'json',
      type(WithCompanyIdSchema).and(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/advance_receipts/:id/periodic_reduction',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      }),
    ),
    sValidator(
      'json',
      type(WithCompanyIdSchema).and(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/advance_receipts/:id/collection_status',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      }),
    ),
    sValidator('json', AdvanceReceiptCollectionStatusChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
