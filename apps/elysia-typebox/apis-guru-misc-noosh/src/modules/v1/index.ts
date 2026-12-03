import { Elysia } from 'elysia'
import {
  AutomaticInvitationVOSchema,
  AutomaticInvitationsListVOSchema,
  BigDecimalSchema,
  BreakoutVOSchema,
  ClientWorkgroupDetailVOSchema,
  ClientWorkgroupExpandVOSchema,
  ClientWorkgroupListVOSchema,
  ClientWorkgroupSimpleVOSchema,
  ContactUserVOSchema,
  ContactsListVOSchema,
  ContactsSimpleVOSchema,
  CountryListVOSchema,
  CountryVOSchema,
  CustomFieldPersistVOSchema,
  DeactivationReasonListVOSchema,
  DeactivationReasonVOSchema,
  ErgoSpecSimpleVOSchema,
  EstimateBaseVOSchema,
  EstimateDetailsVOSchema,
  EstimateExpandVOSchema,
  EstimateItemDetailsVOSchema,
  EstimateItemPOSchema,
  EstimateItemPriceVOSchema,
  EstimateListExpandVOSchema,
  EstimatePOSchema,
  EstimateSimpleVOSchema,
  FileListResponseVOSchema,
  FileVOSchema,
  HTTPStatusSchema,
  HTTPStatusVOSchema,
  InvoiceDetailListExpandVOSchema,
  InvoiceDetailVOSchema,
  InvoiceExpandVOSchema,
  InvoiceItemDetailVOSchema,
  InvoiceItemSimpleVOSchema,
  InvoiceSimpleVOSchema,
  ItemOptionVOSchema,
  MapSchema,
  MultiExchangeRateListVOSchema,
  MultiExchangeRatePersisitVOSchema,
  MultiExchangeRatePersistListVOSchema,
  ObjectStateListVOSchema,
  ObjectStateSimpleVOSchema,
  OrderDetailBaseVOSchema,
  OrderDetailVOSchema,
  OrderDetailWithIndicatorVOSchema,
  OrderDetailWorkgroupLevelVOSchema,
  OrderExpandWorkgroupLevelVOSchema,
  OrderItemPersistVOSchema,
  OrderItemSimpleVOSchema,
  OrderListVOSchema,
  OrderPOSchema,
  OrderSimpleBaseVOSchema,
  OrderSimpleVOSchema,
  OrderUpdPersistVOSchema,
  OrderVOSchema,
  OrderWorkgroupLevelListVOSchema,
  OrderWorkgroupLevelSimpleVOSchema,
  PaperItemPOSchema,
  PersonVOSchema,
  ProductTypeVOSchema,
  ProfileImageVOSchema,
  ProjectBaseVOSchema,
  ProjectCategoryListVOSchema,
  ProjectCategorySimpleVOSchema,
  ProjectDetailVOSchema,
  ProjectExpandVOSchema,
  ProjectHomeUserFieldsListVOSchema,
  ProjectIdListVOSchema,
  ProjectListVOSchema,
  ProjectParentVOSchema,
  ProjectPatchPOSchema,
  ProjectPersistVOSchema,
  ProjectSimpleVOSchema,
  ProjectStatusListVOSchema,
  ProjectStatusSimpleVOSchema,
  ProjectTimeCardVOSchema,
  ProjectVOSchema,
  PropertyPaAndAttVOSchema,
  PropertyParamListVOSchema,
  PropertyParamSimpleVOSchema,
  PropertyPersistVOSchema,
  QuoteBaseVOSchema,
  QuoteDetailVOSchema,
  QuoteExpandVOSchema,
  QuoteItemDetailVOSchema,
  QuoteListVOSchema,
  QuoteOfWgLevelSimpleVOSchema,
  QuotePriceDetailVOSchema,
  QuotePriceSourceVOSchema,
  QuotePutPersistVOSchema,
  QuoteSimpleVOSchema,
  RfeBaseVOSchema,
  RfeDetailsVOSchema,
  RfeExpandVOSchema,
  RfeItemOptionVOSchema,
  RfeItemSimpleEXTVOSchema,
  RfeItemSimpleVOSchema,
  RfeListVOSchema,
  RfePOSchema,
  RfeSimpleVOSchema,
  RfeSpecPOSchema,
  RfeSuEstimateSimpleVOSchema,
  RfqBaseVOSchema,
  RfqDetailsVOSchema,
  RfqExpandVOSchema,
  RfqItemBaseVOSchema,
  RfqListVOSchema,
  RfqSimpleVOSchema,
  RfqVOSchema,
  RoleListVOSchema,
  RoleSimpleVOSchema,
  ShipmentDetailVOSchema,
  ShipmentExpandVOSchema,
  ShipmentListVOSchema,
  ShipmentLocationPersistVOSchema,
  ShipmentLocationPostPersistVOSchema,
  ShipmentLocationsPOSTResultVOSchema,
  ShipmentLocationsPOSTVOSchema,
  ShipmentRequestBaseVOSchema,
  ShipmentSimpleVOSchema,
  SpecBaseVOSchema,
  SpecHTTPStatusVOSchema,
  SpecListVOSchema,
  SpecPersistVOSchema,
  SpecSimpleVOSchema,
  SpecTemplateDetailVOSchema,
  SpecTemplateExpandVOSchema,
  SpecTemplateListVOSchema,
  SpecTemplateSimpleVOSchema,
  SpecTypePersistVOSchema,
  SpecTypeVOSchema,
  SpecUpdatePersistVOSchema,
  SpecVOSchema,
  SpecVersionPersistVOSchema,
  SupplierWorkgroupBasicVOSchema,
  SupplierWorkgroupDetailVOSchema,
  SupplierWorkgroupExpandVOSchema,
  SupplierWorkgroupListVOSchema,
  SupplierWorkgroupSimpleVOSchema,
  TagVOSchema,
  TaskCreatedVOSchema,
  TaskDetailVOSchema,
  TaskDetailWorkgroupLevelVOSchema,
  TaskExpandVOSchema,
  TaskExpandWorkgroupLevelVOSchema,
  TaskListVOSchema,
  TaskPersistVOSchema,
  TaskPriorityListVOSchema,
  TaskPriorityVOSchema,
  TaskSimpleVOSchema,
  TaskStatusListVOSchema,
  TaskStatusVOSchema,
  TaskTimeCardVOSchema,
  TaskTypeListVOSchema,
  TaskTypeSimpleVOSchema,
  TaskWorkgroupLevelListVOSchema,
  TaskWorkgroupLevelSimpleVOSchema,
  TeamMemberBaseInfVOSchema,
  TeamMemberListVOSchema,
  TeamMemberSimpleVOSchema,
  TeamTemplateDetailVOSchema,
  TeamTemplateExpandVOSchema,
  TeamTemplateItemVOSchema,
  TeamTemplateListVOSchema,
  TeamTemplateSimpleVOSchema,
  TimeCardDetailVOSchema,
  TimeCardLineVOSchema,
  TimeCardListVOSchema,
  TimeCardReceivedDetailVOSchema,
  TimeCardSimpleVOSchema,
  UofmSimpleVOSchema,
  UserDetailsExpandVOSchema,
  UserDetailsVOSchema,
  UserFieldsSimpleVOSchema,
  UserPersonVOSchema,
  UserVOSchema,
  WgSpecPrdTypeRegPersistVOSchema,
  WgTaskStatusListVOSchema,
  WgTaskStatusVOSchema,
  WorkgroupAttributeListVOSchema,
  WorkgroupAttributeVOSchema,
  WorkgroupBaseVOSchema,
  WorkgroupDetailVOSchema,
  WorkgroupExpandVOSchema,
  WorkgroupHTTPStatusVOSchema,
  WorkgroupListVOSchema,
  WorkgroupMembersListVOSchema,
  WorkgroupMembersSimpleVOSchema,
  WorkgroupSimpleVOSchema,
  WorkgroupUpdPersistVOSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AutomaticInvitationVO: AutomaticInvitationVOSchema,
    AutomaticInvitationsListVO: AutomaticInvitationsListVOSchema,
    BigDecimal: BigDecimalSchema,
    BreakoutVO: BreakoutVOSchema,
    ClientWorkgroupDetailVO: ClientWorkgroupDetailVOSchema,
    ClientWorkgroupExpandVO: ClientWorkgroupExpandVOSchema,
    ClientWorkgroupListVO: ClientWorkgroupListVOSchema,
    ClientWorkgroupSimpleVO: ClientWorkgroupSimpleVOSchema,
    ContactUserVO: ContactUserVOSchema,
    ContactsListVO: ContactsListVOSchema,
    ContactsSimpleVO: ContactsSimpleVOSchema,
    CountryListVO: CountryListVOSchema,
    CountryVO: CountryVOSchema,
    CustomFieldPersistVO: CustomFieldPersistVOSchema,
    DeactivationReasonListVO: DeactivationReasonListVOSchema,
    DeactivationReasonVO: DeactivationReasonVOSchema,
    ErgoSpecSimpleVO: ErgoSpecSimpleVOSchema,
    EstimateBaseVO: EstimateBaseVOSchema,
    EstimateDetailsVO: EstimateDetailsVOSchema,
    EstimateExpandVO: EstimateExpandVOSchema,
    EstimateItemDetailsVO: EstimateItemDetailsVOSchema,
    EstimateItemPO: EstimateItemPOSchema,
    EstimateItemPriceVO: EstimateItemPriceVOSchema,
    EstimateListExpandVO: EstimateListExpandVOSchema,
    EstimatePO: EstimatePOSchema,
    EstimateSimpleVO: EstimateSimpleVOSchema,
    FileListResponseVO: FileListResponseVOSchema,
    FileVO: FileVOSchema,
    HTTPStatus: HTTPStatusSchema,
    HTTPStatusVO: HTTPStatusVOSchema,
    InvoiceDetailListExpandVO: InvoiceDetailListExpandVOSchema,
    InvoiceDetailVO: InvoiceDetailVOSchema,
    InvoiceExpandVO: InvoiceExpandVOSchema,
    InvoiceItemDetailVO: InvoiceItemDetailVOSchema,
    InvoiceItemSimpleVO: InvoiceItemSimpleVOSchema,
    InvoiceSimpleVO: InvoiceSimpleVOSchema,
    ItemOptionVO: ItemOptionVOSchema,
    Map: MapSchema,
    MultiExchangeRateListVO: MultiExchangeRateListVOSchema,
    MultiExchangeRatePersisitVO: MultiExchangeRatePersisitVOSchema,
    MultiExchangeRatePersistListVO: MultiExchangeRatePersistListVOSchema,
    ObjectStateListVO: ObjectStateListVOSchema,
    ObjectStateSimpleVO: ObjectStateSimpleVOSchema,
    OrderDetailBaseVO: OrderDetailBaseVOSchema,
    OrderDetailVO: OrderDetailVOSchema,
    OrderDetailWithIndicatorVO: OrderDetailWithIndicatorVOSchema,
    OrderDetailWorkgroupLevelVO: OrderDetailWorkgroupLevelVOSchema,
    OrderExpandWorkgroupLevelVO: OrderExpandWorkgroupLevelVOSchema,
    OrderItemPersistVO: OrderItemPersistVOSchema,
    OrderItemSimpleVO: OrderItemSimpleVOSchema,
    OrderListVO: OrderListVOSchema,
    OrderPO: OrderPOSchema,
    OrderSimpleBaseVO: OrderSimpleBaseVOSchema,
    OrderSimpleVO: OrderSimpleVOSchema,
    OrderUpdPersistVO: OrderUpdPersistVOSchema,
    OrderVO: OrderVOSchema,
    OrderWorkgroupLevelListVO: OrderWorkgroupLevelListVOSchema,
    OrderWorkgroupLevelSimpleVO: OrderWorkgroupLevelSimpleVOSchema,
    PaperItemPO: PaperItemPOSchema,
    PersonVO: PersonVOSchema,
    ProductTypeVO: ProductTypeVOSchema,
    ProfileImageVO: ProfileImageVOSchema,
    ProjectBaseVO: ProjectBaseVOSchema,
    ProjectCategoryListVO: ProjectCategoryListVOSchema,
    ProjectCategorySimpleVO: ProjectCategorySimpleVOSchema,
    ProjectDetailVO: ProjectDetailVOSchema,
    ProjectExpandVO: ProjectExpandVOSchema,
    ProjectHomeUserFieldsListVO: ProjectHomeUserFieldsListVOSchema,
    ProjectIdListVO: ProjectIdListVOSchema,
    ProjectListVO: ProjectListVOSchema,
    ProjectParentVO: ProjectParentVOSchema,
    ProjectPatchPO: ProjectPatchPOSchema,
    ProjectPersistVO: ProjectPersistVOSchema,
    ProjectSimpleVO: ProjectSimpleVOSchema,
    ProjectStatusListVO: ProjectStatusListVOSchema,
    ProjectStatusSimpleVO: ProjectStatusSimpleVOSchema,
    ProjectTimeCardVO: ProjectTimeCardVOSchema,
    ProjectVO: ProjectVOSchema,
    PropertyPaAndAttVO: PropertyPaAndAttVOSchema,
    PropertyParamListVO: PropertyParamListVOSchema,
    PropertyParamSimpleVO: PropertyParamSimpleVOSchema,
    PropertyPersistVO: PropertyPersistVOSchema,
    QuoteBaseVO: QuoteBaseVOSchema,
    QuoteDetailVO: QuoteDetailVOSchema,
    QuoteExpandVO: QuoteExpandVOSchema,
    QuoteItemDetailVO: QuoteItemDetailVOSchema,
    QuoteListVO: QuoteListVOSchema,
    QuoteOfWgLevelSimpleVO: QuoteOfWgLevelSimpleVOSchema,
    QuotePriceDetailVO: QuotePriceDetailVOSchema,
    QuotePriceSourceVO: QuotePriceSourceVOSchema,
    QuotePutPersistVO: QuotePutPersistVOSchema,
    QuoteSimpleVO: QuoteSimpleVOSchema,
    RfeBaseVO: RfeBaseVOSchema,
    RfeDetailsVO: RfeDetailsVOSchema,
    RfeExpandVO: RfeExpandVOSchema,
    RfeItemOptionVO: RfeItemOptionVOSchema,
    RfeItemSimpleEXTVO: RfeItemSimpleEXTVOSchema,
    RfeItemSimpleVO: RfeItemSimpleVOSchema,
    RfeListVO: RfeListVOSchema,
    RfePO: RfePOSchema,
    RfeSimpleVO: RfeSimpleVOSchema,
    RfeSpecPO: RfeSpecPOSchema,
    RfeSuEstimateSimpleVO: RfeSuEstimateSimpleVOSchema,
    RfqBaseVO: RfqBaseVOSchema,
    RfqDetailsVO: RfqDetailsVOSchema,
    RfqExpandVO: RfqExpandVOSchema,
    RfqItemBaseVO: RfqItemBaseVOSchema,
    RfqListVO: RfqListVOSchema,
    RfqSimpleVO: RfqSimpleVOSchema,
    RfqVO: RfqVOSchema,
    RoleListVO: RoleListVOSchema,
    RoleSimpleVO: RoleSimpleVOSchema,
    ShipmentDetailVO: ShipmentDetailVOSchema,
    ShipmentExpandVO: ShipmentExpandVOSchema,
    ShipmentListVO: ShipmentListVOSchema,
    ShipmentLocationPersistVO: ShipmentLocationPersistVOSchema,
    ShipmentLocationPostPersistVO: ShipmentLocationPostPersistVOSchema,
    ShipmentLocationsPOSTResultVO: ShipmentLocationsPOSTResultVOSchema,
    ShipmentLocationsPOSTVO: ShipmentLocationsPOSTVOSchema,
    ShipmentRequestBaseVO: ShipmentRequestBaseVOSchema,
    ShipmentSimpleVO: ShipmentSimpleVOSchema,
    SpecBaseVO: SpecBaseVOSchema,
    SpecHTTPStatusVO: SpecHTTPStatusVOSchema,
    SpecListVO: SpecListVOSchema,
    SpecPersistVO: SpecPersistVOSchema,
    SpecSimpleVO: SpecSimpleVOSchema,
    SpecTemplateDetailVO: SpecTemplateDetailVOSchema,
    SpecTemplateExpandVO: SpecTemplateExpandVOSchema,
    SpecTemplateListVO: SpecTemplateListVOSchema,
    SpecTemplateSimpleVO: SpecTemplateSimpleVOSchema,
    SpecTypePersistVO: SpecTypePersistVOSchema,
    SpecTypeVO: SpecTypeVOSchema,
    SpecUpdatePersistVO: SpecUpdatePersistVOSchema,
    SpecVO: SpecVOSchema,
    SpecVersionPersistVO: SpecVersionPersistVOSchema,
    SupplierWorkgroupBasicVO: SupplierWorkgroupBasicVOSchema,
    SupplierWorkgroupDetailVO: SupplierWorkgroupDetailVOSchema,
    SupplierWorkgroupExpandVO: SupplierWorkgroupExpandVOSchema,
    SupplierWorkgroupListVO: SupplierWorkgroupListVOSchema,
    SupplierWorkgroupSimpleVO: SupplierWorkgroupSimpleVOSchema,
    TagVO: TagVOSchema,
    TaskCreatedVO: TaskCreatedVOSchema,
    TaskDetailVO: TaskDetailVOSchema,
    TaskDetailWorkgroupLevelVO: TaskDetailWorkgroupLevelVOSchema,
    TaskExpandVO: TaskExpandVOSchema,
    TaskExpandWorkgroupLevelVO: TaskExpandWorkgroupLevelVOSchema,
    TaskListVO: TaskListVOSchema,
    TaskPersistVO: TaskPersistVOSchema,
    TaskPriorityListVO: TaskPriorityListVOSchema,
    TaskPriorityVO: TaskPriorityVOSchema,
    TaskSimpleVO: TaskSimpleVOSchema,
    TaskStatusListVO: TaskStatusListVOSchema,
    TaskStatusVO: TaskStatusVOSchema,
    TaskTimeCardVO: TaskTimeCardVOSchema,
    TaskTypeListVO: TaskTypeListVOSchema,
    TaskTypeSimpleVO: TaskTypeSimpleVOSchema,
    TaskWorkgroupLevelListVO: TaskWorkgroupLevelListVOSchema,
    TaskWorkgroupLevelSimpleVO: TaskWorkgroupLevelSimpleVOSchema,
    TeamMemberBaseInfVO: TeamMemberBaseInfVOSchema,
    TeamMemberListVO: TeamMemberListVOSchema,
    TeamMemberSimpleVO: TeamMemberSimpleVOSchema,
    TeamTemplateDetailVO: TeamTemplateDetailVOSchema,
    TeamTemplateExpandVO: TeamTemplateExpandVOSchema,
    TeamTemplateItemVO: TeamTemplateItemVOSchema,
    TeamTemplateListVO: TeamTemplateListVOSchema,
    TeamTemplateSimpleVO: TeamTemplateSimpleVOSchema,
    TimeCardDetailVO: TimeCardDetailVOSchema,
    TimeCardLineVO: TimeCardLineVOSchema,
    TimeCardListVO: TimeCardListVOSchema,
    TimeCardReceivedDetailVO: TimeCardReceivedDetailVOSchema,
    TimeCardSimpleVO: TimeCardSimpleVOSchema,
    UofmSimpleVO: UofmSimpleVOSchema,
    UserDetailsExpandVO: UserDetailsExpandVOSchema,
    UserDetailsVO: UserDetailsVOSchema,
    UserFieldsSimpleVO: UserFieldsSimpleVOSchema,
    UserPersonVO: UserPersonVOSchema,
    UserVO: UserVOSchema,
    WgSpecPrdTypeRegPersistVO: WgSpecPrdTypeRegPersistVOSchema,
    WgTaskStatusListVO: WgTaskStatusListVOSchema,
    WgTaskStatusVO: WgTaskStatusVOSchema,
    WorkgroupAttributeListVO: WorkgroupAttributeListVOSchema,
    WorkgroupAttributeVO: WorkgroupAttributeVOSchema,
    WorkgroupBaseVO: WorkgroupBaseVOSchema,
    WorkgroupDetailVO: WorkgroupDetailVOSchema,
    WorkgroupExpandVO: WorkgroupExpandVOSchema,
    WorkgroupHTTPStatusVO: WorkgroupHTTPStatusVOSchema,
    WorkgroupListVO: WorkgroupListVOSchema,
    WorkgroupMembersListVO: WorkgroupMembersListVOSchema,
    WorkgroupMembersSimpleVO: WorkgroupMembersSimpleVOSchema,
    WorkgroupSimpleVO: WorkgroupSimpleVOSchema,
    WorkgroupUpdPersistVO: WorkgroupUpdPersistVOSchema,
  })
  .get('/v1/countries', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CountryListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Country'],
      summary: 'List all countries',
      description: 'List all countries',
      operationId: 'getCountryList',
    },
  })
  .get('/v1/workgroups', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getWorkgroupListQuery,
    response: { 200: 'WorkgroupListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Workgroup'],
      summary: 'List the workgroups',
      description: 'List the workgroups',
      operationId: 'getWorkgroupList',
    },
  })
  .get('/v1/workgroups/:workgroup_id/automaticInvitations', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAutomaticInvitationListParams,
    response: { 200: 'AutomaticInvitationsListVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['My Info'],
      summary: "List current user's automatic invitations info ",
      description: "List current user's automatic invitations info ",
      operationId: 'getAutomaticInvitationList',
    },
  })
  .get('/v1/workgroups/:workgroup_id/billingRecipients', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getBillingRecipientsParams,
    response: { 200: 'ContactsListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Contact'],
      summary: 'List Billing Recipients',
      description: 'List Billing Recipients',
      operationId: 'getBillingRecipients',
    },
  })
  .get('/v1/workgroups/:workgroup_id/buyOrders', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getBuyOrderListOfWorkgroupParams,
    response: { 200: 'OrderWorkgroupLevelListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Order'],
      summary: 'List the buy orders of workgroup',
      description: 'List the buy orders of workgroup',
      operationId: 'getBuyOrderListOfWorkgroup',
    },
  })
  .get('/v1/workgroups/:workgroup_id/buyOrders/:order_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getBuyOrderOfWorkgroupParams,
    response: { 200: 'OrderExpandWorkgroupLevelVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Order'],
      summary: 'Get a specific buy order of workgroup',
      description: 'Get a specific buy order of workgroup',
      operationId: 'getBuyOrderOfWorkgroup',
    },
  })
  .get('/v1/workgroups/:workgroup_id/clientWorkgroups', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getClientWorkgroupListParams,
    response: { 200: 'ClientWorkgroupListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Workgroup'],
      summary: 'List client workgroups',
      description: 'List client workgroups',
      operationId: 'getClientWorkgroupList',
    },
  })
  .get('/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSpecificClientWorkgroupParams,
    response: { 200: 'ClientWorkgroupExpandVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Workgroup'],
      summary: 'Get a specific client workgroups',
      description: 'Get a specific client workgroups',
      operationId: 'getSpecificClientWorkgroup',
    },
  })
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectCategory',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getProjectCategoryListOfClientParams,
      response: {
        200: 'ProjectCategoryListVO',
        404: 'HTTPStatusVO',
        422: 'HTTPStatusVO',
        500: 'HTTPStatusVO',
      },
      detail: {
        tags: ['Project Category'],
        summary: 'List the project categories of client side',
        description: 'List the project categories of client side',
        operationId: 'getProjectCategoryListOfClient',
      },
    },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectHomeUserFields',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getProjectHomeUserFieldListOfClientParams,
      response: { 200: 'ProjectHomeUserFieldsListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
      detail: {
        tags: ['User Fields'],
        summary: 'List projec home user fields of client workgroup',
        description: 'List projec home user fields of client workgroup',
        operationId: 'getProjectHomeUserFieldListOfClient',
      },
    },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectStatus',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getProjectStatusOfClientParams,
      response: { 200: 'ProjectStatusListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
      detail: {
        tags: ['Project Status'],
        summary: 'List the project status of client',
        description: 'List the project status of client',
        operationId: 'getProjectStatusOfClient',
      },
    },
  )
  .get('/v1/workgroups/:workgroup_id/contacts', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getContactListParams,
    response: { 200: 'ContactsListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Contact'],
      summary: 'List the contacts',
      description: 'List the contacts',
      operationId: 'getContactList',
    },
  })
  .get('/v1/workgroups/:workgroup_id/contacts/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getContactUserInfoParams,
    response: { 200: 'UserDetailsExpandVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Contact'],
      summary: 'Contact Info',
      description: 'Contact Info',
      operationId: 'getContactUserInfo',
    },
  })
  .get('/v1/workgroups/:workgroup_id/customTaskStatus', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getWgTaskStatusListOfWorkgroupParams,
    response: { 200: 'WgTaskStatusListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Task'],
      summary: 'Get custom task status of workgroup level',
      description: 'Get custom task status of workgroup level',
      operationId: 'getWgTaskStatusListOfWorkgroup',
    },
  })
  .get('/v1/workgroups/:workgroup_id/customTaskTypes', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getCustomTaskTypesOfWgParams,
    response: { 200: 'TaskTypeListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Task'],
      summary: 'Get custom task types of workgroup level',
      description: 'Get custom task types of workgroup level',
      operationId: 'getCustomTaskTypesOfWg',
    },
  })
  .get('/v1/workgroups/:workgroup_id/deactivationReasons', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDeactivationReasonListParams,
    response: { 200: 'DeactivationReasonListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Deactivation Reason'],
      summary: 'List all deactivation reasons',
      description: 'List all deactivation reasons',
      operationId: 'getDeactivationReasonList',
    },
  })
  .get('/v1/workgroups/:workgroup_id/defaultTaskPriority', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.TaskPriorityListParams,
    response: { 200: 'TaskPriorityListVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Task'],
      summary: 'Get default task priority list',
      description: 'Get default task priority list',
      operationId: 'TaskPriorityList',
    },
  })
  .get('/v1/workgroups/:workgroup_id/defaultTaskStatus', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDefaultTaskStatusListParams,
    response: { 200: 'TaskStatusListVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Task'],
      summary: 'Get default task status list',
      description: 'Get default task status list',
      operationId: 'getDefaultTaskStatusList',
    },
  })
  .get('/v1/workgroups/:workgroup_id/detail', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getWorkgroupDetailParams,
    response: { 200: 'WorkgroupExpandVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Workgroup'],
      summary: 'Detail workgroup info',
      description: 'Detail workgroup info',
      operationId: 'getWorkgroupDetail',
    },
  })
  .put('/v1/workgroups/:workgroup_id/detail', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putWorkgroupParams,
    body: 'WorkgroupUpdPersistVO',
    response: { 200: 'WorkgroupHTTPStatusVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Workgroup'],
      summary: 'Update a specific Workgroup',
      description: 'Update a specific Workgroup',
      operationId: 'putWorkgroup',
    },
  })
  .get('/v1/workgroups/:workgroup_id/exchangeRate', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getExchangeRateListParams,
    response: { 200: 'MultiExchangeRateListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Exchange Rate'],
      summary: 'Get Exchange Rate List',
      description: 'Get Exchange Rate List',
      operationId: 'getExchangeRateList',
    },
  })
  .post('/v1/workgroups/:workgroup_id/exchangeRate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postExchangeRateParams,
    body: 'MultiExchangeRatePersistListVO',
    response: { 200: 'HTTPStatus', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Exchange Rate'],
      summary: 'Create Exchange Rates',
      description: 'Create Exchange Rates',
      operationId: 'postExchangeRate',
    },
  })
  .get('/v1/workgroups/:workgroup_id/myTimeCards', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getMyTimeCardListParams,
    response: { 200: 'TimeCardListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Time Card'],
      summary: 'List my time cards',
      description: 'List my time cards',
      operationId: 'getMyTimeCardList',
    },
  })
  .get('/v1/workgroups/:workgroup_id/myTimeCards/:timeCard_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getMyTimeCardParams,
    response: { 200: 'TimeCardDetailVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Time Card'],
      summary: 'Get a specific my time cards',
      description: 'Get a specific my time cards',
      operationId: 'getMyTimeCard',
    },
  })
  .get('/v1/workgroups/:workgroup_id/productTypes', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getProductTypeListOfWorkgroupParams,
    response: { 200: 'WorkgroupAttributeListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Spec'],
      summary: 'Get product type of workgroup level',
      description: 'Get product type of workgroup level',
      operationId: 'getProductTypeListOfWorkgroup',
    },
  })
  .get('/v1/workgroups/:workgroup_id/productTypesOfSpecTypes', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSpecProductTypeListOfWorkgroupParams,
    response: { 200: 'WorkgroupAttributeListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Spec'],
      summary: 'Get product type of spec level by workgroupId',
      description: 'Get product type of spec level by workgroupId',
      operationId: 'getSpecProductTypeListOfWorkgroup',
    },
  })
  .post('/v1/workgroups/:workgroup_id/productTypesOfSpecTypes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSpecProductTypeListOfWorkgroupParams,
    body: 'WgSpecPrdTypeRegPersistVO',
    response: { 200: 'WgSpecPrdTypeRegPersistVO', 422: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Spec'],
      summary: 'Register product types for spec types',
      description: 'Register product types for spec types',
      operationId: 'postSpecProductTypeListOfWorkgroup',
    },
  })
  .post('/v1/workgroups/:workgroup_id/profileImage', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.uploadProfileImageParams,
    body: V1Model.uploadProfileImageBody,
    response: { 200: 'ProfileImageVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['My Info'],
      summary: 'Upload Profile Image.  A multipart/form-data request with a name "file"',
      description: 'Upload Profile Image.  A multipart/form-data request with a name "file"',
      operationId: 'uploadProfileImage',
    },
  })
  .get('/v1/workgroups/:workgroup_id/projectCategory', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getProjectCategoryListParams,
    response: { 200: 'ProjectCategoryListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Project Category'],
      summary: 'List the project categories',
      description: 'List the project categories',
      operationId: 'getProjectCategoryList',
    },
  })
  .get('/v1/workgroups/:workgroup_id/projectHomeUserFields', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getProjectHomeUserFieldsListParams,
    response: { 200: 'ProjectHomeUserFieldsListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['User Fields'],
      summary: 'List projec home user fields',
      description: 'List projec home user fields',
      operationId: 'getProjectHomeUserFieldsList',
    },
  })
  .get('/v1/workgroups/:workgroup_id/projectStatus', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getProjectStatusParams,
    response: { 200: 'ProjectStatusListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Project Status'],
      summary: 'List the project status',
      description: 'List the project status',
      operationId: 'getProjectStatus',
    },
  })
  .get('/v1/workgroups/:workgroup_id/projects', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getProjectListParams,
    response: { 200: 'ProjectListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Project'],
      summary: 'List the projects',
      description: 'List the projects',
      operationId: 'getProjectList',
    },
  })
  .post('/v1/workgroups/:workgroup_id/projects', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postProjectParams,
    body: 'ProjectPersistVO',
    response: { 200: 'ProjectVO', 422: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Project'],
      summary: 'Create a Project',
      description: 'Create a Project',
      operationId: 'postProject',
    },
  })
  .get('/v1/workgroups/:workgroup_id/projects/:project_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getProjectParams,
    response: { 200: 'ProjectExpandVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Project'],
      summary: 'Get a specific Project',
      description: 'Get a specific Project',
      operationId: 'getProject',
    },
  })
  .put('/v1/workgroups/:workgroup_id/projects/:project_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putProjectParams,
    body: 'ProjectPersistVO',
    response: { 200: 'HTTPStatusVO', 422: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Project'],
      summary: 'Update a specific Project',
      description: 'Update a specific Project',
      operationId: 'putProject',
    },
  })
  .delete('/v1/workgroups/:workgroup_id/projects/:project_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteProjectParams,
    response: { 200: 'HTTPStatusVO', 422: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Project'],
      summary: 'Archieve a specific Project',
      description: 'Archieve a specific Project',
      operationId: 'deleteProject',
    },
  })
  .patch('/v1/workgroups/:workgroup_id/projects/:project_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchProjectParams,
    body: 'ProjectPatchPO',
    response: { 200: 'HTTPStatusVO', 422: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Project'],
      summary: 'Patch a specific Project',
      description: 'Patch a specific Project',
      operationId: 'patchProject',
    },
  })
  .get('/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getBuyOrderListParams,
    response: { 200: 'OrderListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Order'],
      summary: 'List the buy orders',
      description: 'List the buy orders',
      operationId: 'getBuyOrderList',
    },
  })
  .post('/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postBuyOrderParams,
    body: 'OrderPO',
    response: { 200: 'OrderPO', 422: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Order'],
      summary: 'Create a quick buy order',
      description: 'Create a quick buy order',
      operationId: 'postBuyOrder',
    },
  })
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders/:order_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getBuyOrderParams,
      response: { 200: 'OrderDetailVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
      detail: {
        tags: ['Order'],
        summary: 'Get a specific buy order',
        description: 'Get a specific buy order',
        operationId: 'getBuyOrder',
      },
    },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders/:order_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.putBuyOrderParams,
      body: 'OrderUpdPersistVO',
      response: { 200: 'OrderVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
      detail: {
        tags: ['Order'],
        summary: 'Update a specific buy order',
        description: 'Update a specific buy order',
        operationId: 'putBuyOrder',
      },
    },
  )
  .post('/v1/workgroups/:workgroup_id/projects/:project_id/children', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.attachProjectParams,
    body: 'ProjectIdListVO',
    response: { 200: 'HTTPStatusVO', 422: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Project'],
      summary: 'Attach children projects to specific Project',
      description: 'Attach children projects to specific Project',
      operationId: 'attachProject',
    },
  })
  .get('/v1/workgroups/:workgroup_id/projects/:project_id/estimates', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEstimateListParams,
    response: { 200: 'EstimateListExpandVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Estimate'],
      summary: 'List the Estimates',
      description: 'List the Estimates',
      operationId: 'getEstimateList',
    },
  })
  .post('/v1/workgroups/:workgroup_id/projects/:project_id/estimates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postEstimateParams,
    body: 'EstimatePO',
    response: { 200: 'EstimatePO', 422: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Estimate'],
      summary: 'Create a Estimate',
      description: 'Create a Estimate',
      operationId: 'postEstimate',
    },
  })
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates/:estimate_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getEstimateParams,
      response: { 200: 'EstimateExpandVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
      detail: {
        tags: ['Estimate'],
        summary: 'Get a specific estimate of project',
        description: 'Get a specific estimate of project',
        operationId: 'getEstimate',
      },
    },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/orders/:order_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getInvoicesParams,
      response: { 200: 'InvoiceDetailListExpandVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
      detail: {
        tags: ['Invoice'],
        summary: 'List invoices by a specific order',
        description: 'List invoices by a specific order',
        operationId: 'getInvoices',
      },
    },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/:invoice_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getInvoiceParams,
      response: { 200: 'InvoiceExpandVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
      detail: {
        tags: ['Invoice'],
        summary: 'List a specific invoice of project Level',
        description: 'List a specific invoice of project Level',
        operationId: 'getInvoice',
      },
    },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/:invoice_id/files',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getInvoiceFilesParams,
      response: { 200: 'FileListResponseVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
      detail: {
        tags: ['Invoice'],
        summary: 'List files of invoice Level',
        description: 'List files of invoice Level',
        operationId: 'getInvoiceFiles',
      },
    },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/memberroles/:user_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getMemberRolesParams,
      response: { 200: 'RoleListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
      detail: {
        tags: ['Team Member Role'],
        summary: 'List all the role options for the user',
        description: 'List all the role options for the user',
        operationId: 'getMemberRoles',
      },
    },
  )
  .get('/v1/workgroups/:workgroup_id/projects/:project_id/orders/:order_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getOrderParams,
    response: { 200: 'OrderDetailWithIndicatorVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Order'],
      summary: 'Get a specific buy/sell order',
      description: 'Get a specific buy/sell order',
      operationId: 'getOrder',
    },
  })
  .get('/v1/workgroups/:workgroup_id/projects/:project_id/quotes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getQuoteListParams,
    query: V1Model.getQuoteListQuery,
    response: { 200: 'QuoteListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Quote'],
      summary: 'List the quotes',
      description: 'List the quotes',
      operationId: 'getQuoteList',
    },
  })
  .get('/v1/workgroups/:workgroup_id/projects/:project_id/quotes/:quote_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getQuoteParams,
    response: { 200: 'QuoteExpandVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Quote'],
      summary: 'Get a specific quote of project',
      description: 'Get a specific quote of project',
      operationId: 'getQuote',
    },
  })
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/quotes/:quote_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.putQuoteParams,
      body: 'QuotePutPersistVO',
      response: { 200: 'HTTPStatusVO', 422: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
      detail: {
        tags: ['Quote'],
        summary: 'Accept / Reject a Quote',
        description: 'Accept / Reject a Quote',
        operationId: 'putQuote',
      },
    },
  )
  .get('/v1/workgroups/:workgroup_id/projects/:project_id/rfes', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getRfeListParams,
    response: { 200: 'RfeListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['RFE'],
      summary: 'List the RFES',
      description: 'List the RFES',
      operationId: 'getRfeList',
    },
  })
  .post('/v1/workgroups/:workgroup_id/projects/:project_id/rfes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postRfeParams,
    body: 'RfePO',
    response: { 200: 'RfqVO', 422: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['RFE'],
      summary: 'Create a RFE',
      description: 'Create a RFE',
      operationId: 'postRfe',
    },
  })
  .get('/v1/workgroups/:workgroup_id/projects/:project_id/rfes/:rfe_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getRfeParams,
    response: { 200: 'RfeExpandVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['RFE'],
      summary: 'Get a specific Rfe',
      description: 'Get a specific Rfe',
      operationId: 'getRfe',
    },
  })
  .get('/v1/workgroups/:workgroup_id/projects/:project_id/rfqs', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getRfqListParams,
    response: { 200: 'RfqListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Rfq'],
      summary: 'List the rfqs',
      description: 'List the rfqs',
      operationId: 'getRfqList',
    },
  })
  .get('/v1/workgroups/:workgroup_id/projects/:project_id/rfqs/:rfq_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getRfqParams,
    response: { 200: 'RfqExpandVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Rfq'],
      summary: 'Get a specific Rfq',
      description: 'Get a specific Rfq',
      operationId: 'getRfq',
    },
  })
  .get('/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSellOrderListParams,
    response: { 200: 'OrderListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Order'],
      summary: 'List the sell orders',
      description: 'List the sell orders',
      operationId: 'getSellOrderList',
    },
  })
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders/:order_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getSellOrderParams,
      response: { 200: 'OrderDetailVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
      detail: {
        tags: ['Order'],
        summary: 'Get a specific sell order',
        description: 'Get a specific sell order',
        operationId: 'getSellOrder',
      },
    },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders/:order_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.putSellOrderParams,
      body: 'OrderUpdPersistVO',
      response: { 200: 'OrderVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
      detail: {
        tags: ['Order'],
        summary: 'Update / Accept or Reject a specific sell order',
        description: 'Update / Accept or Reject a specific sell order',
        operationId: 'putSellOrder',
      },
    },
  )
  .get('/v1/workgroups/:workgroup_id/projects/:project_id/shipments', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getShipmentListParams,
    response: { 200: 'ShipmentListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Shipment'],
      summary: 'List shipments of project',
      description: 'List shipments of project',
      operationId: 'getShipmentList',
    },
  })
  .post('/v1/workgroups/:workgroup_id/projects/:project_id/shipments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postShipmentParams,
    body: 'ShipmentLocationPostPersistVO',
    response: { 200: 'ShipmentLocationsPOSTResultVO', 422: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Shipment'],
      summary: 'Create a shipment',
      description: 'Create a shipment',
      operationId: 'postShipment',
    },
  })
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments/:shipment_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getShipmentParams,
      response: { 200: 'ShipmentExpandVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
      detail: {
        tags: ['Shipment'],
        summary: 'Get a specific shipment.',
        description: 'Get a specific shipment.',
        operationId: 'getShipment',
      },
    },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments/:shipment_id/locations/:location_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.putShipmentLocationParams,
      body: 'ShipmentLocationPersistVO',
      response: { 200: 'HTTPStatusVO', 422: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
      detail: {
        tags: ['Shipment'],
        summary: 'Update a specific shipment location',
        description: 'Update a specific shipment location',
        operationId: 'putShipmentLocation',
      },
    },
  )
  .get('/v1/workgroups/:workgroup_id/projects/:project_id/specs', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSpecListParams,
    response: { 200: 'SpecListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Spec'],
      summary: 'List specs of project Level',
      description: 'List specs of project Level',
      operationId: 'getSpecList',
    },
  })
  .post('/v1/workgroups/:workgroup_id/projects/:project_id/specs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postSpecParams,
    body: 'SpecPersistVO',
    response: { 200: 'SpecVO', 422: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Spec'],
      summary: 'Create a Spec',
      description: 'Create a Spec',
      operationId: 'postSpec',
    },
  })
  .get('/v1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1WorkgroupsByWorkgroup_idProjectsByProject_idSpecsBySpec_idParams,
    response: { 200: 'SpecListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Spec'],
      summary: 'List a specific spec of project Level',
      description: 'List a specific spec of project Level',
      operationId: 'getV1WorkgroupsByWorkgroup_idProjectsByProject_idSpecsBySpec_id',
    },
  })
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.putV1WorkgroupsByWorkgroup_idProjectsByProject_idSpecsBySpec_idParams,
      body: 'SpecUpdatePersistVO',
      response: { 200: 'SpecHTTPStatusVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
      detail: {
        tags: ['Spec'],
        summary: 'Update a specific Spec',
        description: 'Update a specific Spec',
        operationId: 'putV1WorkgroupsByWorkgroup_idProjectsByProject_idSpecsBySpec_id',
      },
    },
  )
  .get('/v1/workgroups/:workgroup_id/projects/:project_id/tasks', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTaskListOfProjectParams,
    response: { 200: 'TaskListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Task'],
      summary: 'Get task list of project level',
      description: 'Get task list of project level',
      operationId: 'getTaskListOfProject',
    },
  })
  .post('/v1/workgroups/:workgroup_id/projects/:project_id/tasks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postTaskForProjectParams,
    body: 'TaskPersistVO',
    response: { 200: 'TaskCreatedVO', 422: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Task'],
      summary: 'Create a new task',
      description: 'Create a new task',
      operationId: 'postTaskForProject',
    },
  })
  .get('/v1/workgroups/:workgroup_id/projects/:project_id/tasks/:task_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTaskOfProjectParams,
    response: { 200: 'TaskExpandVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Task'],
      summary: 'Get a sepcific task of project level',
      description: 'Get a sepcific task of project level',
      operationId: 'getTaskOfProject',
    },
  })
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teamMembersOfClientProject',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getTeamMemberListOfClientProjectParams,
      response: { 200: 'TeamMemberListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
      detail: {
        tags: ['Team Member'],
        summary: 'List team member of client project side.',
        description: 'List team member of client project side.',
        operationId: 'getTeamMemberListOfClientProject',
      },
    },
  )
  .get('/v1/workgroups/:workgroup_id/projects/:project_id/teammembers', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTeamMemberListOfProjectParams,
    response: { 200: 'TeamMemberListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Team Member'],
      summary: 'List team member of project.',
      description: 'List team member of project.',
      operationId: 'getTeamMemberListOfProject',
    },
  })
  .post('/v1/workgroups/:workgroup_id/projects/:project_id/teammembers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1WorkgroupsByWorkgroup_idProjectsByProject_idTeammembersParams,
    body: 'ContactUserVO',
    response: { 200: 'TeamMemberBaseInfVO', 422: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Team Member'],
      summary: 'Deprecated, please use 1.1 Version',
      description: 'Deprecated, please use 1.1 Version',
      operationId: 'postV1WorkgroupsByWorkgroup_idProjectsByProject_idTeammembers',
    },
  })
  .delete(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers/:teammember_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.deleteTeamMemberOfProjectParams,
      response: { 200: 'TeamMemberBaseInfVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
      detail: {
        tags: ['Team Member'],
        summary: 'Delete a team member for the specific project.',
        description: 'Delete a team member for the specific project.',
        operationId: 'deleteTeamMemberOfProject',
      },
    },
  )
  .get('/v1/workgroups/:workgroup_id/quoteStates', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getQuoteStateListParams,
    response: { 200: 'ObjectStateListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Quote'],
      summary: 'List the quote states',
      description: 'List the quote states',
      operationId: 'getQuoteStateList',
    },
  })
  .get('/v1/workgroups/:workgroup_id/quotes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1WorkgroupsByWorkgroup_idQuotesParams,
    query: V1Model.getV1WorkgroupsByWorkgroup_idQuotesQuery,
    response: { 200: 'QuoteOfWgLevelSimpleVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Quote'],
      summary: 'List the quotes of workgroup level',
      description: 'List the quotes of workgroup level',
      operationId: 'getV1WorkgroupsByWorkgroup_idQuotes',
    },
  })
  .get('/v1/workgroups/:workgroup_id/receivedTimeCards', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getReceivedTimeCardListParams,
    response: { 200: 'TimeCardListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Time Card'],
      summary: 'List received time cards',
      description: 'List received time cards',
      operationId: 'getReceivedTimeCardList',
    },
  })
  .get('/v1/workgroups/:workgroup_id/receivedTimeCards/:timeCard_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getReceivedTimeCardParams,
    response: { 200: 'TimeCardReceivedDetailVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Time Card'],
      summary: 'List a specific received time cards',
      description: 'List a specific received time cards',
      operationId: 'getReceivedTimeCard',
    },
  })
  .get('/v1/workgroups/:workgroup_id/sellOrders', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSellOrderListOfWorkgroupParams,
    response: { 200: 'OrderWorkgroupLevelListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Order'],
      summary: 'List the sell orders of workgrop',
      description: 'List the sell orders of workgrop',
      operationId: 'getSellOrderListOfWorkgroup',
    },
  })
  .get('/v1/workgroups/:workgroup_id/sellOrders/:order_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSellOrderOfWorkgroupParams,
    response: { 200: 'OrderExpandWorkgroupLevelVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Order'],
      summary: 'Get a specific sell order',
      description: 'Get a specific sell order',
      operationId: 'getSellOrderOfWorkgroup',
    },
  })
  .get('/v1/workgroups/:workgroup_id/specTemplates', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSpecTemplateListParams,
    response: { 200: 'SpecTemplateListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Spec Template'],
      summary: 'List Spec Templates of Workgroup Level ',
      description: 'List Spec Templates of Workgroup Level ',
      operationId: 'getSpecTemplateList',
    },
  })
  .get('/v1/workgroups/:workgroup_id/specTemplates/:spec_template_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSpecTemplateParams,
    response: { 200: 'SpecTemplateExpandVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Spec Template'],
      summary: 'Get a specific Spec Template',
      description: 'Get a specific Spec Template',
      operationId: 'getSpecTemplate',
    },
  })
  .get('/v1/workgroups/:workgroup_id/specTypes/:spec_type_id/specTypeFields', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1WorkgroupsByWorkgroup_idSpecTypesBySpec_type_idSpecTypeFieldsParams,
    response: { 200: 'PropertyParamListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Spec'],
      summary: 'Get Spec Type Fields',
      description: 'Get Spec Type Fields',
      operationId: 'getV1WorkgroupsByWorkgroup_idSpecTypesBySpec_type_idSpecTypeFields',
    },
  })
  .get('/v1/workgroups/:workgroup_id/supplierWorkgroups', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSupplierWorkgroupListParams,
    response: { 200: 'SupplierWorkgroupListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Workgroup'],
      summary: 'List supplier workgroups',
      description: 'List supplier workgroups',
      operationId: 'getSupplierWorkgroupList',
    },
  })
  .get(
    '/v1/workgroups/:workgroup_id/supplierWorkgroups/:bu_supplier_workgroup_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getSupplierWorkgroupDetailParams,
      response: { 200: 'SupplierWorkgroupExpandVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
      detail: {
        tags: ['Workgroup'],
        summary: 'Get the specific supplier of My Group',
        description: 'Get the specific supplier of My Group',
        operationId: 'getSupplierWorkgroupDetail',
      },
    },
  )
  .get('/v1/workgroups/:workgroup_id/taskTypes', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTaskTypesOfWorkgroupParams,
    response: { 200: 'TaskTypeListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Task'],
      summary: 'Get task types of workgroup level',
      description: 'Get task types of workgroup level',
      operationId: 'getTaskTypesOfWorkgroup',
    },
  })
  .get('/v1/workgroups/:workgroup_id/tasks', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTaskListOfWorkgroupParams,
    response: { 200: 'TaskWorkgroupLevelListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Task'],
      summary: 'Get task list of workgroup level',
      description: 'Get task list of workgroup level',
      operationId: 'getTaskListOfWorkgroup',
    },
  })
  .get('/v1/workgroups/:workgroup_id/tasks/:task_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTaskOfWorkgroupParams,
    response: { 200: 'TaskExpandWorkgroupLevelVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Task'],
      summary: 'Get a sepcific task of workgroup level',
      description: 'Get a sepcific task of workgroup level',
      operationId: 'getTaskOfWorkgroup',
    },
  })
  .get('/v1/workgroups/:workgroup_id/teamTemplates', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTeamTemplateListParams,
    response: { 200: 'TeamTemplateListVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['My Info'],
      summary: "List current user's team templates info ",
      description: "List current user's team templates info ",
      operationId: 'getTeamTemplateList',
    },
  })
  .get('/v1/workgroups/:workgroup_id/teamTemplates/:team_template_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTeamTemplateDetailParams,
    response: { 200: 'TeamTemplateExpandVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['My Info'],
      summary: "Get current user's team template detal info ",
      description: "Get current user's team template detal info ",
      operationId: 'getTeamTemplateDetail',
    },
  })
  .get('/v1/workgroups/:workgroup_id/workgroupMembers', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getWorkgroupMemberListParams,
    response: { 200: 'WorkgroupMembersListVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Workgroup Members'],
      summary: 'List the workgroup members',
      description: 'List the workgroup members',
      operationId: 'getWorkgroupMemberList',
    },
  })
  .get('/v1/workgroups/:workgroup_id/workgroupMembers/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getWorkgroupMemberInfoParams,
    response: { 200: 'UserDetailsExpandVO', 404: 'HTTPStatusVO', 500: 'HTTPStatusVO' },
    detail: {
      tags: ['Workgroup Members'],
      summary: 'Workgroup Member Info',
      description: 'Workgroup Member Info',
      operationId: 'getWorkgroupMemberInfo',
    },
  })
