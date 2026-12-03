import { t } from 'elysia'
import {
  AdvanceReceiptBasicLineParamsSchema,
  AdvanceReceiptReductionLineParamsSchema,
  AdvanceReceiptRequestBaseSchema,
  BasicCostBudgetRequestPropertiesSchema,
  BillingCreatingMethodTypeSchema,
  BusinessRequestBaseSchema,
  ChargeEmployeeIdSchema,
  ChargeMemberIdSchema,
  CostBudgetCreateRequestDetailSchema,
  CostBudgetRequestBaseSchema,
  DeliveryRequestBaseSchema,
  InternalMemoSchema,
  PeriodicSaleRequestBaseSchema,
  ProcurementCostBudgetRequestPropertiesSchema,
  ProcurementRequestBaseSchema,
  ProcurementUpdateRequestBodySchema,
  PurchaseOrderRequestBaseSchema,
  QuotationRequestBaseSchema,
  RecurrenceRuleSchema,
  ReportingSectionIdSchema,
  SaleRequestBaseSchema,
  SalesOrderRequestBaseSchema,
  SalesScheduleUpdateParamsSchema,
  WithCompanyIdSchema,
} from './schemas'

export const BusinessCreateRequestRequestBodySchema = t.Intersect([
  WithCompanyIdSchema,
  BusinessRequestBaseSchema,
  t.Object({}, { additionalProperties: false }),
])

export const BusinessUpdateRequestRequestBodySchema = t.Intersect([
  WithCompanyIdSchema,
  BusinessRequestBaseSchema,
])

export const BusinessCancelRequestRequestBodySchema = WithCompanyIdSchema

export const BusinessCloseRequestRequestBodySchema = WithCompanyIdSchema

export const BusinessReopenRequestRequestBodySchema = WithCompanyIdSchema

export const CostBudgetCreateRequestRequestBodySchema = t.Intersect([
  WithCompanyIdSchema,
  CostBudgetCreateRequestDetailSchema,
])

export const CostBudgetUpdateRequestRequestBodySchema = t.Intersect([
  WithCompanyIdSchema,
  CostBudgetRequestBaseSchema,
  BasicCostBudgetRequestPropertiesSchema,
  ProcurementCostBudgetRequestPropertiesSchema,
])

export const CostBudgetCancelRequestRequestBodySchema = WithCompanyIdSchema

export const PurchaseOrderCreateRequestRequestBodySchema = t.Intersect([
  WithCompanyIdSchema,
  t.Object({}, { additionalProperties: false }),
  PurchaseOrderRequestBaseSchema,
])

export const PurchaseOrderUpdateRequestRequestBodySchema = t.Intersect([
  WithCompanyIdSchema,
  t.Object(
    {
      branch_no: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            example: 1,
            description: '枝番',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  PurchaseOrderRequestBaseSchema,
])

export const PurchaseOrderCancellationRequestRequestBodySchema = WithCompanyIdSchema

export const QuotationCreateRequestRequestBodySchema = t.Intersect([
  WithCompanyIdSchema,
  t.Object({}, { additionalProperties: false }),
  QuotationRequestBaseSchema,
])

export const QuotationUpdateRequestRequestBodySchema = t.Intersect([
  WithCompanyIdSchema,
  QuotationRequestBaseSchema,
  t.Object(
    {
      branch_no: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            example: 1,
            description: '枝番',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
])

export const QuotationCancellationRequestRequestBodySchema = WithCompanyIdSchema

export const SalesOrderCreateRequestRequestBodySchema = t.Intersect([
  WithCompanyIdSchema,
  SalesOrderRequestBaseSchema,
  t.Object({}, { additionalProperties: false }),
])

export const SalesOrderUpdateRequestRequestBodySchema = t.Intersect([
  WithCompanyIdSchema,
  SalesOrderRequestBaseSchema,
  t.Object(
    {
      delivery_template_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 10001,
          description: '納品書テンプレートID',
        }),
      ),
      invoice_template_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 10002,
          description: '請求書テンプレートID',
        }),
      ),
    },
    { additionalProperties: false },
  ),
])

export const SalesOrderCancelRequestRequestBodySchema = WithCompanyIdSchema

export const DeliveryCreateRequestRequestBodySchema = t.Intersect([
  WithCompanyIdSchema,
  t.Object(
    {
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
    },
    { additionalProperties: false },
  ),
  DeliveryRequestBaseSchema,
])

export const DeliveryUpdateRequestRequestBodySchema = t.Intersect([
  WithCompanyIdSchema,
  DeliveryRequestBaseSchema,
  t.Object(
    {
      branch_no: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            example: 1,
            description: '枝番',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
])

export const DeliveryCancelRequestRequestBodySchema = WithCompanyIdSchema

export const SaleCreateRequestRequestBodySchema = t.Intersect([
  WithCompanyIdSchema,
  t.Object(
    {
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
      billing_creating_method_type: BillingCreatingMethodTypeSchema,
    },
    { additionalProperties: false },
  ),
  SaleRequestBaseSchema,
])

export const SaleUpdateRequestRequestBodySchema = t.Intersect([
  WithCompanyIdSchema,
  SaleRequestBaseSchema,
  t.Object(
    {
      invoice_template_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 10002,
          description: '請求書テンプレートID',
        }),
      ),
    },
    { additionalProperties: false },
  ),
])

export const SaleCancelRequestRequestBodySchema = WithCompanyIdSchema

export const PeriodicSaleCreateRequestRequestBodySchema = t.Intersect([
  WithCompanyIdSchema,
  t.Object({}, { additionalProperties: false }),
  PeriodicSaleRequestBaseSchema,
])

export const PeriodicSaleUpdateRequestRequestBodySchema = t.Intersect([
  WithCompanyIdSchema,
  PeriodicSaleRequestBaseSchema,
  t.Object(
    {
      invoice_template_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9223372036854776000,
          example: 10002,
          description: '請求書テンプレートID',
        }),
      ),
    },
    { additionalProperties: false },
  ),
])

export const PeriodicSaleCancelRequestRequestBodySchema = WithCompanyIdSchema

export const SalesScheduleUpdateRequestRequestBodySchema = t.Intersect([
  WithCompanyIdSchema,
  SalesScheduleUpdateParamsSchema,
])

export const SalesScheduleActualizationRequestRequestBodySchema = WithCompanyIdSchema

export const OtherCostCreateRequestRequestBodySchema = t.Intersect([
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
])

export const OtherCostUpdateRequestRequestBodySchema = t.Intersect([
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
])

export const OtherCostRestorationRequestRequestBodySchema = WithCompanyIdSchema

export const OtherCostCancellationRequestRequestBodySchema = WithCompanyIdSchema

export const ProcurementCreateRequestRequestBodySchema = t.Intersect([
  WithCompanyIdSchema,
  t.Object({}, { additionalProperties: false }),
  ProcurementRequestBaseSchema,
])

export const ProcurementUpdateRequestRequestBodySchema = t.Intersect([
  WithCompanyIdSchema,
  ProcurementUpdateRequestBodySchema,
])

export const ProcurementCancellationRequestRequestBodySchema = WithCompanyIdSchema

export const AdvanceReceiptCreateRequestRequestBodySchema = t.Intersect([
  WithCompanyIdSchema,
  t.Object({}, { additionalProperties: false }),
  AdvanceReceiptRequestBaseSchema,
])

export const AdvanceReceiptUpdateRequestRequestBodySchema = t.Intersect([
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
            t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 3001 }),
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
])

export const AdvanceReceiptCancelRequestRequestBodySchema = WithCompanyIdSchema

export const AdvanceReceiptReductionRequestRequestBodySchema = t.Intersect([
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
])

export const AdvanceReceiptPeriodicReductionRequestRequestBodySchema = t.Intersect([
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
])
