import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        company_id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: ['1'], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
              (value) => BigInt(value) >= 1n,
              () => 'must be >= 1',
            ),
            (value) => BigInt(value) <= 9223372036854775808n,
            () => 'must be <= 9223372036854775808',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
        advance_receipt_no: Type.Optional(
          Type.String({ maxLength: 100, examples: ['AR211212-00001'] }),
        ),
        start_advance_receipt_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2025-01-01'] }),
        ),
        end_advance_receipt_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2025-05-01'] }),
        ),
        start_registered_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2025-01-01'] }),
        ),
        end_registered_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2025-05-01'] }),
        ),
        start_last_updated_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2025-01-01'] }),
        ),
        end_last_updated_date: Type.Optional(
          Type.String({ format: 'date', examples: ['2025-05-01'] }),
        ),
        'customer_ids[]': Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: ['12345'], pattern: '^-?\\d+$' }),
                    (value) => BigInt(value) <= 9223372036854775807n,
                    () => 'must be <= 9223372036854775807',
                  ),
                  (value) => BigInt(value) >= 1n,
                  () => 'must be >= 1',
                ),
                (value) => BigInt(value) <= 9223372036854775808n,
                () => 'must be <= 9223372036854775808',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
        ),
        'charge_employee_ids[]': Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: ['1001'], pattern: '^-?\\d+$' }),
                    (value) => BigInt(value) <= 9223372036854775807n,
                    () => 'must be <= 9223372036854775807',
                  ),
                  (value) => BigInt(value) >= 1n,
                  () => 'must be >= 1',
                ),
                (value) => BigInt(value) <= 9223372036854775808n,
                () => 'must be <= 9223372036854775808',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
        ),
        'charge_member_ids[]': Type.Optional(
          Type.Array(
            Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
          ),
        ),
        'business_ids[]': Type.Optional(
          Type.Array(
            Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
          ),
        ),
        billing_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('not_billed'),
              Type.Literal('partially_billed'),
              Type.Literal('billed'),
              Type.Literal('none'),
            ],
            { examples: ['not_billed'] },
          ),
        ),
        collection_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('not_settled'),
              Type.Literal('partially_settled'),
              Type.Literal('settled'),
              Type.Literal('invalidated'),
              Type.Literal('none'),
            ],
            { examples: ['not_settled'] },
          ),
        ),
        canceled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/advance_receipts',
    tbValidator(
      'json',
      Type.Intersect([
        WithCompanyIdSchema,
        Type.Object(
          {},
          {
            additionalProperties: false,
            required: [
              'account_item_id',
              'advance_receipt_date',
              'billing_partner_id',
              'bills_on',
              'business_id',
              'collecting_partner_id',
              'collection_method_type',
              'collects_on',
              'customer_id',
              'lines',
            ],
          },
        ),
        AdvanceReceiptRequestBaseSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/advance_receipts/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        company_id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: ['1'], pattern: '^-?\\d+$' }),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
              (value) => BigInt(value) >= 1n,
              () => 'must be >= 1',
            ),
            (value) => BigInt(value) <= 9223372036854775808n,
            () => 'must be <= 9223372036854775808',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/advance_receipts/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Intersect([
        WithCompanyIdSchema,
        Type.Object(
          {
            account_item_id: Type.Optional(
              Type.Integer({
                minimum: 1,
                maximum: 9223372036854776000,
                description: '勘定科目ID',
                examples: [12345],
              }),
            ),
            accounting_reporting_section_id: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  maximum: 9223372036854776000,
                  description: '会計計上部門ID<br>\n※ 親部門のIDは指定できません',
                  examples: [67890],
                }),
                Type.Null(),
              ]),
            ),
            advance_receipt_date: Type.Optional(
              Type.String({
                format: 'date',
                description: '前受金発生日',
                examples: ['2024-01-31'],
              }),
            ),
            business_id: Type.Optional(
              Type.String({
                minLength: 26,
                maxLength: 26,
                description: '案件ID',
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              }),
            ),
            charge_employee_id: Type.Optional(ChargeEmployeeIdSchema),
            charge_member_id: Type.Optional(ChargeMemberIdSchema),
            customer_id: Type.Optional(
              Type.Integer({
                minimum: 1,
                maximum: 9223372036854776000,
                description: '顧客の取引先ID',
                examples: [1001],
              }),
            ),
            customer_order_no: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 100,
                  description: '顧客注文No.',
                  examples: ['C-PO-20211212-001'],
                }),
                Type.Null(),
              ]),
            ),
            internal_memo: Type.Optional(InternalMemoSchema),
            internal_subject: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 100,
                  description: '前受金タイトル',
                  examples: ['前受金サンプル案件'],
                }),
                Type.Null(),
              ]),
            ),
            item_tag_id: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  maximum: 9223372036854776000,
                  description: '会計品目タグID',
                  examples: [2001],
                }),
                Type.Null(),
              ]),
            ),
            lines: Type.Optional(
              Type.Array(AdvanceReceiptBasicLineParamsSchema, {
                minItems: 1,
                maxItems: 500,
                description: '明細リスト',
              }),
            ),
            memo_tags: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Integer({ minimum: 1, maximum: 9223372036854776000, examples: [3001] }),
                  { description: 'メモタグID' },
                ),
                Type.Null(),
              ]),
            ),
            reporting_section_id: Type.Optional(ReportingSectionIdSchema),
            segment_tag_1_id: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  maximum: 9223372036854776000,
                  description: 'セグメントタグ1のID',
                  examples: [12345],
                }),
                Type.Null(),
              ]),
            ),
            segment_tag_2_id: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  maximum: 9223372036854776000,
                  description: 'セグメントタグ2のID',
                  examples: [12345],
                }),
                Type.Null(),
              ]),
            ),
            segment_tag_3_id: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  maximum: 9223372036854776000,
                  description: 'セグメントタグ3のID',
                  examples: [12345],
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/advance_receipts/:id/cancellation',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    tbValidator('json', WithCompanyIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/advance_receipts/:id/reduction',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Intersect([
        WithCompanyIdSchema,
        Type.Object(
          {
            revenue_recognition_date: Type.String({
              format: 'date',
              description: '売上日',
              examples: ['2024-01-31'],
            }),
            customer_id: Type.Integer({
              minimum: 1,
              maximum: 9223372036854776000,
              description: '顧客の取引先ID',
              examples: [1001],
            }),
            business_id: Type.Optional(
              Type.Union([
                Type.String({
                  minLength: 26,
                  maxLength: 26,
                  description: '案件ID',
                  examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                }),
                Type.Null(),
              ]),
            ),
            subject: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 100,
                  description: '売上タイトル',
                  examples: ['売上サンプル案件'],
                }),
                Type.Null(),
              ]),
            ),
            customer_order_no: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 100,
                  description: '顧客注文No.',
                  examples: ['C-PO-20211212-001'],
                }),
                Type.Null(),
              ]),
            ),
            charge_employee_id: Type.Optional(ChargeEmployeeIdSchema),
            charge_member_id: Type.Optional(ChargeMemberIdSchema),
            reporting_section_id: Type.Optional(ReportingSectionIdSchema),
            internal_memo: Type.Optional(InternalMemoSchema),
            sales_order_id: Type.Optional(
              Type.Union([
                Type.String({
                  minLength: 26,
                  maxLength: 26,
                  description: '受注ID',
                  examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                }),
                Type.Null(),
              ]),
            ),
            delivery_id: Type.Optional(
              Type.Union([
                Type.String({
                  minLength: 26,
                  maxLength: 26,
                  description: '納品ID',
                  examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                }),
                Type.Null(),
              ]),
            ),
            lines: Type.Array(AdvanceReceiptReductionLineParamsSchema, {
              minItems: 1,
              maxItems: 500,
              description: '明細リスト',
            }),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/advance_receipts/:id/periodic_reduction',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Intersect([
        WithCompanyIdSchema,
        Type.Object(
          {
            customer_id: Type.Integer({
              minimum: 1,
              maximum: 9223372036854776000,
              description: '顧客の取引先ID',
              examples: [1001],
            }),
            recurrence_rule: RecurrenceRuleSchema,
            business_id: Type.Optional(
              Type.Union([
                Type.String({
                  minLength: 26,
                  maxLength: 26,
                  description: '案件ID',
                  examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                }),
                Type.Null(),
              ]),
            ),
            subject: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 100,
                  description: '定期売上タイトル',
                  examples: ['サンプル案件定期売上の件'],
                }),
                Type.Null(),
              ]),
            ),
            customer_order_no: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 100,
                  description: '顧客注文No.',
                  examples: ['C-PO-20211212-001'],
                }),
                Type.Null(),
              ]),
            ),
            charge_employee_id: Type.Optional(ChargeEmployeeIdSchema),
            charge_member_id: Type.Optional(ChargeMemberIdSchema),
            reporting_section_id: Type.Optional(ReportingSectionIdSchema),
            internal_memo: Type.Optional(InternalMemoSchema),
            lines: Type.Array(AdvanceReceiptReductionLineParamsSchema, {
              minItems: 1,
              description: '明細リスト',
            }),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/advance_receipts/:id/collection_status',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ minLength: 26, maxLength: 26, examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    tbValidator('json', AdvanceReceiptCollectionStatusChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
