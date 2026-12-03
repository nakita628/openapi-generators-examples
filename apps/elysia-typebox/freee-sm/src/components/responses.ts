import { t } from 'elysia'
import {
  AdvanceReceiptDigestSchema,
  AdvanceReceiptMinimalResponseSchema,
  AdvanceReceiptPeriodicReductionResultSchema,
  AdvanceReceiptReductionResultSchema,
  AmountSetRateSchema,
  AmountSetSchema,
  AuthErrorSchema,
  BillingCreatingMethodTypeWithNoneSchema,
  BusinessDetailSchema,
  BusinessDigestSchema,
  BusinessMinimalResponseSchema,
  BusinessPhase2Schema,
  CollectionMethodTypeWithNoneSchema,
  CostBudgetDetailSchema,
  CostBudgetMinimalResponseSchema,
  CustomFieldDefinitionSchema,
  DealLineTypeSchema,
  DeliveryDigestSchema,
  DeliveryMinimalResponseSchema,
  Employee2Schema,
  MasterItemSchema,
  MasterMemberSchema,
  OtherCostDetailSchema,
  OtherCostMinimalResponseSchema,
  PaginationMetaSchema,
  PeriodicSaleDigestSchema,
  PeriodicSaleLineDetailSchema,
  PeriodicSaleMinimalResponseSchema,
  ProcurementDigestSchema,
  ProcurementMinimalResponseSchema,
  ProductErrorSchema,
  PurchaseOrderDigestSchema,
  PurchaseOrderMinimalResponseSchema,
  QuotationListItemSchema,
  QuotationMinimalResponseSchema,
  RecurrenceRuleSchema,
  SaleDigestSchema,
  SaleMinimalResponseSchema,
  SalesEntrySchema,
  SalesOrderDigestSchema,
  SalesOrderMinimalResponseSchema,
  SalesProgression2Schema,
  SalesScheduleActualizationResultSchema,
  SalesScheduleDetailSchema,
  SalesScheduleDigestSchema,
  SalesScheduleMinimalResponseSchema,
  ScheduledDateRuleSchema,
} from './schemas'

export const BusinessIndexResponseResponseSchema = t.Object(
  { businesses: t.Array(BusinessDigestSchema), meta: PaginationMetaSchema },
  { additionalProperties: false },
)

export const BadRequestErrorResponseResponseSchema = ProductErrorSchema

export const UnauthorizedErrorResponseResponseSchema = AuthErrorSchema

export const ForbiddenErrorResponseResponseSchema = ProductErrorSchema

export const NotFoundErrorResponseResponseSchema = ProductErrorSchema

export const TooManyRequestsErrorResponseResponseSchema = ProductErrorSchema

export const InternalServerErrorResponseResponseSchema = ProductErrorSchema

export const BusinessCreateResponseResponseSchema = BusinessMinimalResponseSchema

export const ConflictErrorResponseResponseSchema = ProductErrorSchema

export const BusinessShowResponseResponseSchema = BusinessDetailSchema

export const BusinessUpdateResponseResponseSchema = BusinessMinimalResponseSchema

export const BusinessCancelResponseResponseSchema = BusinessMinimalResponseSchema

export const BusinessCloseResponseResponseSchema = BusinessMinimalResponseSchema

export const BusinessReopenResponseResponseSchema = BusinessMinimalResponseSchema

export const CostBudgetIndexResponseResponseSchema = t.Object(
  { cost_budgets: t.Array(CostBudgetDetailSchema), meta: PaginationMetaSchema },
  { additionalProperties: false },
)

export const CostBudgetCreateResponseResponseSchema = CostBudgetMinimalResponseSchema

export const CostBudgetShowResponseResponseSchema = CostBudgetDetailSchema

export const CostBudgetUpdateResponseResponseSchema = CostBudgetMinimalResponseSchema

export const CostBudgetCancelResponseResponseSchema = CostBudgetMinimalResponseSchema

export const BusinessPhasesIndexResponseResponseSchema = t.Object(
  { business_phases: t.Array(BusinessPhase2Schema) },
  { additionalProperties: false },
)

export const SalesProgressionIndexResponseResponseSchema = t.Object(
  { sales_progressions: t.Array(SalesProgression2Schema) },
  { additionalProperties: false },
)

export const ItemsIndexResponseResponseSchema = t.Object(
  { items: t.Array(MasterItemSchema) },
  { additionalProperties: false },
)

export const DealLineTypesIndexResponseResponseSchema = t.Object(
  { deal_line_types: t.Array(DealLineTypeSchema) },
  { additionalProperties: false },
)

export const EmployeesIndexResponseResponseSchema = t.Object(
  { employees: t.Array(Employee2Schema) },
  { additionalProperties: false },
)

export const MembersIndexResponseResponseSchema = t.Object(
  { members: t.Array(MasterMemberSchema) },
  { additionalProperties: false },
)

export const CustomFieldDefinitionsIndexResponseResponseSchema = t.Object(
  { custom_field_definitions: t.Array(CustomFieldDefinitionSchema) },
  { additionalProperties: false },
)

export const PurchaseOrderIndexResponseResponseSchema = t.Object(
  { purchase_orders: t.Array(PurchaseOrderDigestSchema), meta: PaginationMetaSchema },
  { additionalProperties: false },
)

export const PurchaseOrderCreateResponseResponseSchema = PurchaseOrderMinimalResponseSchema

export const PurchaseOrderUpdateResponseResponseSchema = PurchaseOrderMinimalResponseSchema

export const PurchaseOrderCancellationResponseResponseSchema = PurchaseOrderMinimalResponseSchema

export const QuotationIndexResponseResponseSchema = t.Object(
  { quotations: t.Array(QuotationListItemSchema), meta: PaginationMetaSchema },
  { additionalProperties: false },
)

export const QuotationCreateResponseResponseSchema = QuotationMinimalResponseSchema

export const QuotationUpdateResponseResponseSchema = QuotationMinimalResponseSchema

export const QuotationCancellationResponseResponseSchema = QuotationMinimalResponseSchema

export const SalesOrderIndexResponseResponseSchema = t.Object(
  { sales_orders: t.Array(SalesOrderDigestSchema), meta: PaginationMetaSchema },
  { additionalProperties: false },
)

export const SalesOrderCreateResponseResponseSchema = SalesOrderMinimalResponseSchema

export const SalesOrderUpdateResponseResponseSchema = SalesOrderMinimalResponseSchema

export const SalesOrderCancelResponseResponseSchema = SalesOrderMinimalResponseSchema

export const DeliveryIndexResponseResponseSchema = t.Object(
  { deliveries: t.Array(DeliveryDigestSchema), meta: PaginationMetaSchema },
  { additionalProperties: false },
)

export const DeliveryCreateResponseResponseSchema = DeliveryMinimalResponseSchema

export const DeliveryUpdateResponseResponseSchema = DeliveryMinimalResponseSchema

export const DeliveryCancelResponseResponseSchema = DeliveryMinimalResponseSchema

export const SalesIndexResponseResponseSchema = t.Object(
  { sales: t.Array(SaleDigestSchema), meta: PaginationMetaSchema },
  { additionalProperties: false },
)

export const SaleCreateResponseResponseSchema = SaleMinimalResponseSchema

export const SaleUpdateResponseResponseSchema = SaleMinimalResponseSchema

export const SaleCancelResponseResponseSchema = SaleMinimalResponseSchema

export const PeriodicSaleListResponseResponseSchema = t.Object(
  { periodic_sales: t.Array(PeriodicSaleDigestSchema), meta: PaginationMetaSchema },
  { additionalProperties: false },
)

export const PeriodicSaleCreateResponseResponseSchema = PeriodicSaleMinimalResponseSchema

export const PeriodicSaleShowResponseResponseSchema = t.Intersect([
  PeriodicSaleDigestSchema,
  t.Object({
    total_amount_set: AmountSetSchema,
    each_amount_set: AmountSetSchema,
    each_amount_set_rates: t.Array(AmountSetRateSchema, { description: '定期売上単体の税率' }),
    customer_order_no: t.Union([
      t.String({ example: 'PO-2025-001', description: '顧客注文No.' }),
      t.Null(),
    ]),
    recurrence_rule: RecurrenceRuleSchema,
    next_sales_on: t.Union([
      t.Date({ example: '2025-05-31', description: '次回売上予定日' }),
      t.Null(),
    ]),
    lines: t.Array(PeriodicSaleLineDetailSchema, { description: '定期売上明細リスト' }),
    billing_creating_method_type: BillingCreatingMethodTypeWithNoneSchema,
    bills_on_rule: t.Union([ScheduledDateRuleSchema, t.Null()]),
    invoice_template_name: t.Optional(
      t.Union([
        t.String({ example: 'デフォルトテンプレート', description: '請求書テンプレート名称' }),
        t.Null(),
      ]),
    ),
    invoice_subject: t.Optional(
      t.Union([t.String({ example: '月額保守費用', description: '請求書件名' }), t.Null()]),
    ),
    collects_on_rule: t.Union([ScheduledDateRuleSchema, t.Null()]),
    collection_method_type: CollectionMethodTypeWithNoneSchema,
  }),
])

export const PeriodicSaleUpdateResponseResponseSchema = PeriodicSaleMinimalResponseSchema

export const SalesEntryListResponseResponseSchema = t.Object(
  { sales_entries: t.Array(SalesEntrySchema), meta: PaginationMetaSchema },
  { additionalProperties: false },
)

export const PeriodicSaleCancelResponseResponseSchema = PeriodicSaleMinimalResponseSchema

export const SalesScheduleIndexResponseResponseSchema = t.Object(
  {
    sales_schedules: t.Array(SalesScheduleDigestSchema, { description: '売上予定一覧' }),
    meta: PaginationMetaSchema,
  },
  { additionalProperties: false },
)

export const SalesScheduleShowResponseResponseSchema = SalesScheduleDetailSchema

export const SalesScheduleShowSeeOtherResponseResponseSchema = t.Void()

export const SalesScheduleDeleteResponseResponseSchema = SalesScheduleMinimalResponseSchema

export const SalesScheduleUpdateResponseResponseSchema = SalesScheduleMinimalResponseSchema

export const SalesScheduleActualizationResponseResponseSchema =
  SalesScheduleActualizationResultSchema

export const OtherCostIndexResponseResponseSchema = t.Object(
  { other_costs: t.Array(OtherCostDetailSchema), meta: PaginationMetaSchema },
  { additionalProperties: false },
)

export const OtherCostCreateResponseResponseSchema = OtherCostMinimalResponseSchema

export const OtherCostUpdateResponseResponseSchema = OtherCostMinimalResponseSchema

export const OtherCostRestorationResponseResponseSchema = OtherCostMinimalResponseSchema

export const OtherCostCancellationResponseResponseSchema = OtherCostMinimalResponseSchema

export const ProcurementIndexResponseResponseSchema = t.Object(
  { procurements: t.Array(ProcurementDigestSchema), meta: PaginationMetaSchema },
  { additionalProperties: false },
)

export const ProcurementCreateResponseResponseSchema = ProcurementMinimalResponseSchema

export const ProcurementUpdateResponseResponseSchema = ProcurementMinimalResponseSchema

export const ProcurementCancellationResponseResponseSchema = ProcurementMinimalResponseSchema

export const AdvanceReceiptIndexResponseResponseSchema = t.Object(
  {
    advance_receipts: t.Array(AdvanceReceiptDigestSchema, { description: '前受金一覧' }),
    meta: PaginationMetaSchema,
  },
  { additionalProperties: false },
)

export const AdvanceReceiptCreateResponseResponseSchema = AdvanceReceiptMinimalResponseSchema

export const AdvanceReceiptUpdateResponseResponseSchema = AdvanceReceiptMinimalResponseSchema

export const AdvanceReceiptCancelResponseResponseSchema = AdvanceReceiptMinimalResponseSchema

export const AdvanceReceiptReductionResponseResponseSchema = AdvanceReceiptReductionResultSchema

export const AdvanceReceiptPeriodicReductionResponseResponseSchema =
  AdvanceReceiptPeriodicReductionResultSchema
