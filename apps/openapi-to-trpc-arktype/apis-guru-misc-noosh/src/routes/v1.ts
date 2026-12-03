import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AutomaticInvitationsListVOSchema,
  BigDecimalSchema,
  ClientWorkgroupExpandVOSchema,
  ClientWorkgroupListVOSchema,
  ContactsListVOSchema,
  CountryListVOSchema,
  CustomFieldPersistVOSchema,
  DeactivationReasonListVOSchema,
  EstimateExpandVOSchema,
  EstimateItemPOSchema,
  EstimateListExpandVOSchema,
  EstimatePOSchema,
  FileListResponseVOSchema,
  HTTPStatusSchema,
  HTTPStatusVOSchema,
  InvoiceDetailListExpandVOSchema,
  InvoiceExpandVOSchema,
  MultiExchangeRateListVOSchema,
  MultiExchangeRatePersisitVOSchema,
  ObjectStateListVOSchema,
  OrderDetailVOSchema,
  OrderDetailWithIndicatorVOSchema,
  OrderExpandWorkgroupLevelVOSchema,
  OrderItemPersistVOSchema,
  OrderListVOSchema,
  OrderPOSchema,
  OrderVOSchema,
  OrderWorkgroupLevelListVOSchema,
  ProfileImageVOSchema,
  ProjectCategoryListVOSchema,
  ProjectExpandVOSchema,
  ProjectHomeUserFieldsListVOSchema,
  ProjectListVOSchema,
  ProjectStatusListVOSchema,
  ProjectVOSchema,
  PropertyParamListVOSchema,
  PropertyPersistVOSchema,
  QuoteExpandVOSchema,
  QuoteListVOSchema,
  QuoteOfWgLevelSimpleVOSchema,
  RfeExpandVOSchema,
  RfeListVOSchema,
  RfeSpecPOSchema,
  RfqExpandVOSchema,
  RfqListVOSchema,
  RfqVOSchema,
  RoleListVOSchema,
  ShipmentExpandVOSchema,
  ShipmentListVOSchema,
  ShipmentLocationsPOSTResultVOSchema,
  SpecHTTPStatusVOSchema,
  SpecListVOSchema,
  SpecTemplateExpandVOSchema,
  SpecTemplateListVOSchema,
  SpecTypePersistVOSchema,
  SpecVOSchema,
  SpecVersionPersistVOSchema,
  SupplierWorkgroupExpandVOSchema,
  SupplierWorkgroupListVOSchema,
  TaskCreatedVOSchema,
  TaskExpandVOSchema,
  TaskExpandWorkgroupLevelVOSchema,
  TaskListVOSchema,
  TaskPriorityListVOSchema,
  TaskStatusListVOSchema,
  TaskTypeListVOSchema,
  TaskWorkgroupLevelListVOSchema,
  TeamMemberBaseInfVOSchema,
  TeamMemberListVOSchema,
  TeamTemplateExpandVOSchema,
  TeamTemplateListVOSchema,
  TimeCardDetailVOSchema,
  TimeCardListVOSchema,
  TimeCardReceivedDetailVOSchema,
  UserDetailsExpandVOSchema,
  WgSpecPrdTypeRegPersistVOSchema,
  WgTaskStatusListVOSchema,
  WorkgroupAttributeListVOSchema,
  WorkgroupExpandVOSchema,
  WorkgroupHTTPStatusVOSchema,
  WorkgroupListVOSchema,
  WorkgroupMembersListVOSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Countries: t.procedure.output(CountryListVOSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Workgroups: t.procedure
    .input(type({ 'workgroup_name?': 'string', 'workgroup_types?': 'string[]' }))
    .output(WorkgroupListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdAutomaticInvitations: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(AutomaticInvitationsListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdBillingRecipients: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(ContactsListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdBuyOrders: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(OrderWorkgroupLevelListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdBuyOrdersOrderId: t.procedure
    .input(type({ workgroup_id: 'string', order_id: 'string' }))
    .output(OrderExpandWorkgroupLevelVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdClientWorkgroups: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(ClientWorkgroupListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupId: t.procedure
    .input(type({ workgroup_id: 'string', client_workgroup_id: 'string' }))
    .output(ClientWorkgroupExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategory: t.procedure
    .input(type({ workgroup_id: 'string', client_workgroup_id: 'string' }))
    .output(ProjectCategoryListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFields: t.procedure
    .input(type({ workgroup_id: 'string', client_workgroup_id: 'string' }))
    .output(ProjectHomeUserFieldsListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatus: t.procedure
    .input(type({ workgroup_id: 'string', client_workgroup_id: 'string' }))
    .output(ProjectStatusListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdContacts: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(ContactsListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdContactsUserId: t.procedure
    .input(type({ workgroup_id: 'string', user_id: 'string' }))
    .output(UserDetailsExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdCustomTaskStatus: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(WgTaskStatusListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdCustomTaskTypes: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(TaskTypeListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdDeactivationReasons: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(DeactivationReasonListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdDefaultTaskPriority: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(TaskPriorityListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdDefaultTaskStatus: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(TaskStatusListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdDetail: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(WorkgroupExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdDetail: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        'address_line1?': type('string').describe(''),
        'address_line2?': type('string').describe(''),
        'address_line3?': type('string').describe(''),
        'city?': type('string').describe(''),
        'country?': type('string').describe(''),
        'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
        'decimal_places?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'postal?': type('string').describe(''),
        'state?': type('string').describe(''),
        'workgroup_name?': type('string').describe(''),
      }),
    )
    .output(WorkgroupHTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdExchangeRate: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(MultiExchangeRateListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdExchangeRate: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        'exchange_rates?': type(MultiExchangeRatePersisitVOSchema).array().describe(''),
      }),
    )
    .output(HTTPStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdMyTimeCards: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(TimeCardListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardId: t.procedure
    .input(type({ workgroup_id: 'string', timeCard_id: 'string' }))
    .output(TimeCardDetailVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProductTypes: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(WorkgroupAttributeListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypes: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(WorkgroupAttributeListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProductTypesOfSpecTypes: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        'enableDifferentiatePrdTypePreference?': type('boolean').describe(''),
        'spec_prdType_list?': type(SpecTypePersistVOSchema).array().describe(''),
      }),
    )
    .output(WgSpecPrdTypeRegPersistVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProfileImage: t.procedure
    .input(type({ workgroup_id: 'string', body: 'File' }))
    .output(ProfileImageVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectCategory: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(ProjectCategoryListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectHomeUserFields: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(ProjectHomeUserFieldsListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectStatus: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(ProjectStatusListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjects: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(ProjectListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjects: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        'client_account?': type('string').describe(''),
        'client_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'client_workgroup_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'comments?': type('string').describe(''),
        'completion_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
        'deactivation_reason_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'is_active?': type('boolean').describe(''),
        'is_hot?': type('boolean').describe(''),
        'is_paper_direct?': type('boolean').describe(''),
        'project_category_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'project_description?': type('string').describe(''),
        'project_name?': type('string').describe(''),
        'project_number?': type('string').describe(''),
        'project_owner_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        project_status_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
      }),
    )
    .output(ProjectVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectId: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string' }))
    .output(ProjectExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectId: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        project_id: 'string',
        'client_account?': type('string').describe(''),
        'client_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'client_workgroup_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'comments?': type('string').describe(''),
        'completion_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
        'deactivation_reason_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'is_active?': type('boolean').describe(''),
        'is_hot?': type('boolean').describe(''),
        'is_paper_direct?': type('boolean').describe(''),
        'project_category_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'project_description?': type('string').describe(''),
        'project_name?': type('string').describe(''),
        'project_number?': type('string').describe(''),
        'project_owner_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        project_status_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
      }),
    )
    .output(HTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkgroupsWorkgroupIdProjectsProjectId: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string' }))
    .output(HTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkgroupsWorkgroupIdProjectsProjectId: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        project_id: 'string',
        'client_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'client_workgroup_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'comments?': type('string').describe(''),
        'completion_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
        'deactivation_reason_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'is_active?': type('boolean').describe(''),
        'is_hot?': type('boolean').describe(''),
        'project_category_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'project_description?': type('string').describe(''),
        'project_name?': type('string').describe(''),
        'project_number?': type('string').describe(''),
        'project_status_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
      }),
    )
    .output(HTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrders: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string' }))
    .output(OrderListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrders: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        project_id: 'string',
        'buyer_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'comments?': type('string').describe(''),
        'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
        'invoice_or_billing_recipient?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'order_completion_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'order_items?': type(OrderItemPersistVOSchema).array().describe(''),
        'other_selection_reason?': type('string').describe(''),
        'payment_method_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'payment_reference_no?': type('string').describe(''),
        'sellOrder?': type('boolean').describe(''),
        'shipping?': BigDecimalSchema,
        'supplier_reference?': type('string').describe(''),
        'supplier_selection_reason_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'supplier_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'tax?': type('string').describe(''),
        'title?': type('string').describe(''),
      }),
    )
    .output(OrderPOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderId: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string', order_id: 'string' }))
    .output(OrderDetailVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderId: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        project_id: 'string',
        order_id: 'string',
        'action?': type('string').describe('accept or reject'),
        'budget_type_field_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'comments?': type('string').describe(''),
        'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
        'order_completion_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'other_selection_reason?': type('string').describe(''),
        'overs_percent?': BigDecimalSchema,
        'payment_method_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'payment_reference_no?': type('string').describe(''),
        'reject_reason?': type('string').describe(''),
        'supplier_selection_reason_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'unders_percent?': BigDecimalSchema,
      }),
    )
    .output(OrderVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdChildren: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        project_id: 'string',
        'childProjectIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(''),
      }),
    )
    .output(HTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimates: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string' }))
    .output(EstimateListExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdEstimates: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        project_id: 'string',
        'comments?': type('string').describe(''),
        'description?': type('string').describe(''),
        'estimate_items?': type(EstimateItemPOSchema).array().describe(''),
        'estimate_title?': type('string').describe(''),
        'expiration_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'owner_reference?': type('string').describe(''),
        'rfe_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
      }),
    )
    .output(EstimatePOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateId: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string', estimate_id: 'string' }))
    .output(EstimateExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderId: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string', order_id: 'string' }))
    .output(InvoiceDetailListExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceId: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string', invoice_id: 'string' }))
    .output(InvoiceExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFiles: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string', invoice_id: 'string' }))
    .output(FileListResponseVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserId: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string', user_id: 'string' }))
    .output(RoleListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderId: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string', order_id: 'string' }))
    .output(OrderDetailWithIndicatorVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotes: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        project_id: 'string',
        'quote_state_id, use filters={"quote_state_id":111111}?': 'string',
      }),
    )
    .output(QuoteListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteId: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string', quote_id: 'string' }))
    .output(QuoteExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteId: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        project_id: 'string',
        quote_id: 'string',
        'action?': type('string').describe(''),
        'po_number?': type('string').describe(''),
        'state_change_comments?': type('string').describe(''),
      }),
    )
    .output(HTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfes: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string' }))
    .output(RfeListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdRfes: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        project_id: 'string',
        'description?': type('string').describe(''),
        'details?': type('string').describe(''),
        'estimate_due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'proposed_order_completion_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'rfe_number?': type('string').describe(''),
        'rfe_title?': type('string').describe(''),
        'specs?': type(RfeSpecPOSchema).array().describe(''),
        'supplier_user_ids?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(''),
      }),
    )
    .output(RfqVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeId: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string', rfe_id: 'string' }))
    .output(RfeExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqs: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string' }))
    .output(RfqListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqId: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string', rfq_id: 'string' }))
    .output(RfqExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrders: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string' }))
    .output(OrderListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderId: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string', order_id: 'string' }))
    .output(OrderDetailVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderId: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        project_id: 'string',
        order_id: 'string',
        'action?': type('string').describe('accept or reject'),
        'budget_type_field_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'comments?': type('string').describe(''),
        'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
        'order_completion_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'other_selection_reason?': type('string').describe(''),
        'overs_percent?': BigDecimalSchema,
        'payment_method_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'payment_reference_no?': type('string').describe(''),
        'reject_reason?': type('string').describe(''),
        'supplier_selection_reason_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'unders_percent?': BigDecimalSchema,
      }),
    )
    .output(OrderVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdShipments: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string' }))
    .output(ShipmentListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdShipments: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        project_id: 'string',
        'address_line1?': type('string').describe(''),
        'address_line2?': type('string').describe(''),
        'address_line3?': type('string').describe(''),
        'batch_label?': type('string').describe(''),
        'city?': type('string').describe(''),
        'company_name?': type('string').describe(''),
        'country_iso_code?': type('string').describe(''),
        'delivery_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'description_or_title?': type('string').describe(''),
        'email?': type('string').describe(''),
        'first_name?': type('string').describe(''),
        'inner_carton_label?': type('string').describe(''),
        'last_name?': type('string').describe(''),
        'middle_name?': type('string').describe(''),
        'outer_carton_label?': type('string').describe(''),
        'pallet_lablel?': type('string').describe(''),
        'poof_type?': type('string').describe(''),
        'postal_code?': type('string').describe(''),
        'request_type?': type('string').describe(''),
        'requested_quantity?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'shipment_custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
        'shipment_request_custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
        'shipping_carrier?': type('string').describe(''),
        'shipping_instruction?': type('string').describe(''),
        'shpping_method?': type('string').describe(''),
        'spec_ids?': type('string').describe(''),
        'state?': type('string').describe(''),
        'work_phone_number?': type('string').describe(''),
        'workgroup_name?': type('string').describe(''),
      }),
    )
    .output(ShipmentLocationsPOSTResultVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentId: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string', shipment_id: 'string' }))
    .output(ShipmentExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdLocationsLocationId: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        project_id: 'string',
        shipment_id: 'string',
        location_id: 'string',
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'qty_received?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'qty_requested?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'qty_shipped?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'received_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'shipped_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'shipping_cost?': BigDecimalSchema,
        'type?': type('string').describe(''),
      }),
    )
    .output(HTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecs: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string' }))
    .output(SpecListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdSpecs: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        project_id: 'string',
        'jsonBody?': type('boolean').describe(''),
        'product_type_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_1?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_2?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_3?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_4?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_5?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'sku?': type('string').describe(''),
        'spec_name?': type('string').describe(''),
        'spec_template_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'spec_type_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'versions?': type(SpecVersionPersistVOSchema).array().describe(''),
      }),
    )
    .output(SpecVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string', spec_id: 'string' }))
    .output(SpecListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        project_id: 'string',
        spec_id: 'string',
        'inks_and_paper?': type(PropertyPersistVOSchema).array().describe(''),
        'product_type_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_1?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_2?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_3?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_4?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_5?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'sku?': type('string').describe(''),
        'spec_name?': type('string').describe(''),
      }),
    )
    .output(SpecHTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTasks: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string' }))
    .output(TaskListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdTasks: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        project_id: 'string',
        'actual_duration?': type('number').describe(''),
        'actual_duration_hour?': type('number').describe(''),
        'actual_end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'actual_start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'assign_to_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'comments?': type('string').describe(''),
        'contributors?': type('string').describe(''),
        'custom_status_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'description?': type('string').describe(''),
        'name?': type('string').describe(''),
        'percentage_complete?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'priority?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'revised_duration?': type('number').describe(''),
        'revised_duration_hour?': type('number').describe(''),
        'revised_end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'revised_start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'status_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'task_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'task_type_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
      }),
    )
    .output(TaskCreatedVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskId: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string', task_id: 'string' }))
    .output(TaskExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProject: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string' }))
    .output(TeamMemberListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembers: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string' }))
    .output(TeamMemberListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembers: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        project_id: 'string',
        role_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
      }),
    )
    .output(TeamMemberBaseInfVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersTeammemberId: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string', teammember_id: 'string' }))
    .output(TeamMemberBaseInfVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdQuoteStates: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(ObjectStateListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdQuotes: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        'quote_state_id, use filters={"quote_state_id":111111}?': 'string',
      }),
    )
    .output(QuoteOfWgLevelSimpleVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdReceivedTimeCards: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(TimeCardListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardId: t.procedure
    .input(type({ workgroup_id: 'string', timeCard_id: 'string' }))
    .output(TimeCardReceivedDetailVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSellOrders: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(OrderWorkgroupLevelListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSellOrdersOrderId: t.procedure
    .input(type({ workgroup_id: 'string', order_id: 'string' }))
    .output(OrderExpandWorkgroupLevelVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSpecTemplates: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(SpecTemplateListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateId: t.procedure
    .input(type({ workgroup_id: 'string', spec_template_id: 'string' }))
    .output(SpecTemplateExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFields: t.procedure
    .input(type({ workgroup_id: 'string', spec_type_id: 'string' }))
    .output(PropertyParamListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSupplierWorkgroups: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(SupplierWorkgroupListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupId: t.procedure
    .input(type({ workgroup_id: 'string', bu_supplier_workgroup_id: 'string' }))
    .output(SupplierWorkgroupExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdTaskTypes: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(TaskTypeListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdTasks: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(TaskWorkgroupLevelListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdTasksTaskId: t.procedure
    .input(type({ workgroup_id: 'string', task_id: 'string' }))
    .output(TaskExpandWorkgroupLevelVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdTeamTemplates: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(TeamTemplateListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateId: t.procedure
    .input(type({ workgroup_id: 'string', team_template_id: 'string' }))
    .output(TeamTemplateExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdWorkgroupMembers: t.procedure
    .input(type({ workgroup_id: 'string' }))
    .output(WorkgroupMembersListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdWorkgroupMembersUserId: t.procedure
    .input(type({ workgroup_id: 'string', user_id: 'string' }))
    .output(UserDetailsExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
