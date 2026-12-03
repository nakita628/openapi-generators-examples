import { Elysia } from 'elysia'
import {
  ACHDetailsSchema,
  AcceptDisputeResponseSchema,
  AccumulateLoyaltyPointsRequestSchema,
  AccumulateLoyaltyPointsResponseSchema,
  AddGroupToCustomerResponseSchema,
  AdditionalRecipientSchema,
  AddressSchema,
  AdjustLoyaltyPointsRequestSchema,
  AdjustLoyaltyPointsResponseSchema,
  AppointmentSegmentSchema,
  AvailabilitySchema,
  BankAccountSchema,
  BankAccountPaymentDetailsSchema,
  BatchChangeInventoryRequestSchema,
  BatchChangeInventoryResponseSchema,
  BatchDeleteCatalogObjectsRequestSchema,
  BatchDeleteCatalogObjectsResponseSchema,
  BatchRetrieveCatalogObjectsRequestSchema,
  BatchRetrieveCatalogObjectsResponseSchema,
  BatchRetrieveInventoryChangesRequestSchema,
  BatchRetrieveInventoryChangesResponseSchema,
  BatchRetrieveInventoryCountsRequestSchema,
  BatchRetrieveInventoryCountsResponseSchema,
  BatchRetrieveOrdersRequestSchema,
  BatchRetrieveOrdersResponseSchema,
  BatchUpsertCatalogObjectsRequestSchema,
  BatchUpsertCatalogObjectsResponseSchema,
  BookingSchema,
  BreakSchema,
  BreakTypeSchema,
  BulkCreateTeamMembersRequestSchema,
  BulkCreateTeamMembersResponseSchema,
  BulkUpdateTeamMembersRequestSchema,
  BulkUpdateTeamMembersResponseSchema,
  BusinessAppointmentSettingsSchema,
  BusinessBookingProfileSchema,
  BusinessHoursSchema,
  BusinessHoursPeriodSchema,
  CalculateLoyaltyPointsRequestSchema,
  CalculateLoyaltyPointsResponseSchema,
  CalculateOrderRequestSchema,
  CalculateOrderResponseSchema,
  CancelBookingRequestSchema,
  CancelBookingResponseSchema,
  CancelInvoiceRequestSchema,
  CancelInvoiceResponseSchema,
  CancelPaymentByIdempotencyKeyRequestSchema,
  CancelPaymentByIdempotencyKeyResponseSchema,
  CancelPaymentResponseSchema,
  CancelSubscriptionResponseSchema,
  CancelTerminalCheckoutResponseSchema,
  CancelTerminalRefundResponseSchema,
  CaptureTransactionResponseSchema,
  CardSchema,
  CardPaymentDetailsSchema,
  CardPaymentTimelineSchema,
  CashDrawerDeviceSchema,
  CashDrawerShiftSchema,
  CashDrawerShiftEventSchema,
  CashDrawerShiftSummarySchema,
  CashPaymentDetailsSchema,
  CatalogCategorySchema,
  CatalogCustomAttributeDefinitionSchema,
  CatalogCustomAttributeDefinitionNumberConfigSchema,
  CatalogCustomAttributeDefinitionSelectionConfigSchema,
  CatalogCustomAttributeDefinitionSelectionConfigCustomAttributeSelectionSchema,
  CatalogCustomAttributeDefinitionStringConfigSchema,
  CatalogCustomAttributeValueSchema,
  CatalogDiscountSchema,
  CatalogIdMappingSchema,
  CatalogImageSchema,
  CatalogInfoResponseSchema,
  CatalogInfoResponseLimitsSchema,
  CatalogItemSchema,
  CatalogItemModifierListInfoSchema,
  CatalogItemOptionSchema,
  CatalogItemOptionForItemSchema,
  CatalogItemOptionValueSchema,
  CatalogItemOptionValueForItemVariationSchema,
  CatalogItemVariationSchema,
  CatalogMeasurementUnitSchema,
  CatalogModifierSchema,
  CatalogModifierListSchema,
  CatalogModifierOverrideSchema,
  CatalogObjectSchema,
  CatalogObjectBatchSchema,
  CatalogObjectReferenceSchema,
  CatalogPricingRuleSchema,
  CatalogProductSetSchema,
  CatalogQuerySchema,
  CatalogQueryExactSchema,
  CatalogQueryItemVariationsForItemOptionValuesSchema,
  CatalogQueryItemsForItemOptionsSchema,
  CatalogQueryItemsForModifierListSchema,
  CatalogQueryItemsForTaxSchema,
  CatalogQueryPrefixSchema,
  CatalogQueryRangeSchema,
  CatalogQuerySetSchema,
  CatalogQuerySortedAttributeSchema,
  CatalogQueryTextSchema,
  CatalogQuickAmountSchema,
  CatalogQuickAmountsSettingsSchema,
  CatalogStockConversionSchema,
  CatalogSubscriptionPlanSchema,
  CatalogTaxSchema,
  CatalogTimePeriodSchema,
  CatalogV1IdSchema,
  ChargeRequestSchema,
  ChargeRequestAdditionalRecipientSchema,
  ChargeResponseSchema,
  CheckoutSchema,
  CompletePaymentResponseSchema,
  CoordinatesSchema,
  CreateBookingRequestSchema,
  CreateBookingResponseSchema,
  CreateBreakTypeRequestSchema,
  CreateBreakTypeResponseSchema,
  CreateCardRequestSchema,
  CreateCardResponseSchema,
  CreateCheckoutRequestSchema,
  CreateCheckoutResponseSchema,
  CreateCustomerCardRequestSchema,
  CreateCustomerCardResponseSchema,
  CreateCustomerGroupRequestSchema,
  CreateCustomerGroupResponseSchema,
  CreateCustomerRequestSchema,
  CreateCustomerResponseSchema,
  CreateDeviceCodeRequestSchema,
  CreateDeviceCodeResponseSchema,
  CreateDisputeEvidenceTextRequestSchema,
  CreateDisputeEvidenceTextResponseSchema,
  CreateGiftCardActivityRequestSchema,
  CreateGiftCardActivityResponseSchema,
  CreateGiftCardRequestSchema,
  CreateGiftCardResponseSchema,
  CreateInvoiceRequestSchema,
  CreateInvoiceResponseSchema,
  CreateLocationRequestSchema,
  CreateLocationResponseSchema,
  CreateLoyaltyAccountRequestSchema,
  CreateLoyaltyAccountResponseSchema,
  CreateLoyaltyRewardRequestSchema,
  CreateLoyaltyRewardResponseSchema,
  CreateOrderRequestSchema,
  CreateOrderResponseSchema,
  CreatePaymentRequestSchema,
  CreatePaymentResponseSchema,
  CreateRefundRequestSchema,
  CreateRefundResponseSchema,
  CreateShiftRequestSchema,
  CreateShiftResponseSchema,
  CreateSubscriptionRequestSchema,
  CreateSubscriptionResponseSchema,
  CreateTeamMemberRequestSchema,
  CreateTeamMemberResponseSchema,
  CreateTerminalCheckoutRequestSchema,
  CreateTerminalCheckoutResponseSchema,
  CreateTerminalRefundRequestSchema,
  CreateTerminalRefundResponseSchema,
  CustomAttributeFilterSchema,
  CustomerSchema,
  CustomerCreationSourceFilterSchema,
  CustomerFilterSchema,
  CustomerGroupSchema,
  CustomerPreferencesSchema,
  CustomerQuerySchema,
  CustomerSegmentSchema,
  CustomerSortSchema,
  CustomerTextFilterSchema,
  DateRangeSchema,
  DeleteBreakTypeResponseSchema,
  DeleteCatalogObjectResponseSchema,
  DeleteCustomerCardResponseSchema,
  DeleteCustomerGroupResponseSchema,
  DeleteCustomerResponseSchema,
  DeleteDisputeEvidenceResponseSchema,
  DeleteInvoiceResponseSchema,
  DeleteLoyaltyRewardResponseSchema,
  DeleteShiftResponseSchema,
  DeleteSnippetResponseSchema,
  DeviceCheckoutOptionsSchema,
  DeviceCodeSchema,
  DeviceDetailsSchema,
  DigitalWalletDetailsSchema,
  DisableCardResponseSchema,
  DisputeSchema,
  DisputeEvidenceSchema,
  DisputeEvidenceFileSchema,
  DisputedPaymentSchema,
  EmployeeSchema,
  EmployeeWageSchema,
  ErrorSchema,
  ExternalPaymentDetailsSchema,
  FilterValueSchema,
  GANSourceSchema,
  GetBankAccountByV1IdResponseSchema,
  GetBankAccountResponseSchema,
  GetBreakTypeResponseSchema,
  GetDeviceCodeResponseSchema,
  GetEmployeeWageResponseSchema,
  GetInvoiceResponseSchema,
  GetPaymentRefundResponseSchema,
  GetPaymentResponseSchema,
  GetShiftResponseSchema,
  GetTeamMemberWageResponseSchema,
  GetTerminalCheckoutResponseSchema,
  GetTerminalRefundResponseSchema,
  GiftCardSchema,
  GiftCardActivitySchema,
  GiftCardActivityActivateSchema,
  GiftCardActivityAdjustDecrementSchema,
  GiftCardActivityAdjustIncrementSchema,
  GiftCardActivityBlockSchema,
  GiftCardActivityClearBalanceSchema,
  GiftCardActivityDeactivateSchema,
  GiftCardActivityImportSchema,
  GiftCardActivityImportReversalSchema,
  GiftCardActivityLoadSchema,
  GiftCardActivityRedeemSchema,
  GiftCardActivityRefundSchema,
  GiftCardActivityUnblockSchema,
  GiftCardActivityUnlinkedActivityRefundSchema,
  InfoSchema,
  InventoryAdjustmentSchema,
  InventoryAdjustmentGroupSchema,
  InventoryChangeSchema,
  InventoryCountSchema,
  InventoryPhysicalCountSchema,
  InventoryTransferSchema,
  InvoiceSchema,
  InvoiceAcceptedPaymentMethodsSchema,
  InvoiceCustomFieldSchema,
  InvoiceFilterSchema,
  InvoicePaymentReminderSchema,
  InvoicePaymentRequestSchema,
  InvoiceQuerySchema,
  InvoiceRecipientSchema,
  InvoiceSortSchema,
  ItemVariationLocationOverridesSchema,
  JobAssignmentSchema,
  LinkCustomerToGiftCardRequestSchema,
  LinkCustomerToGiftCardResponseSchema,
  ListBankAccountsResponseSchema,
  ListBreakTypesResponseSchema,
  ListCardsResponseSchema,
  ListCashDrawerShiftEventsResponseSchema,
  ListCashDrawerShiftsResponseSchema,
  ListCatalogResponseSchema,
  ListCustomerGroupsResponseSchema,
  ListCustomerSegmentsResponseSchema,
  ListCustomersResponseSchema,
  ListDeviceCodesResponseSchema,
  ListDisputeEvidenceResponseSchema,
  ListDisputesResponseSchema,
  ListEmployeeWagesResponseSchema,
  ListEmployeesResponseSchema,
  ListGiftCardActivitiesResponseSchema,
  ListGiftCardsResponseSchema,
  ListInvoicesResponseSchema,
  ListLocationsResponseSchema,
  ListLoyaltyProgramsResponseSchema,
  ListMerchantsResponseSchema,
  ListPaymentRefundsResponseSchema,
  ListPaymentsResponseSchema,
  ListRefundsResponseSchema,
  ListSitesResponseSchema,
  ListSubscriptionEventsResponseSchema,
  ListTeamMemberBookingProfilesResponseSchema,
  ListTeamMemberWagesResponseSchema,
  ListTransactionsResponseSchema,
  ListWorkweekConfigsResponseSchema,
  LocationSchema,
  LoyaltyAccountSchema,
  LoyaltyAccountExpiringPointDeadlineSchema,
  LoyaltyAccountMappingSchema,
  LoyaltyEventSchema,
  LoyaltyEventAccumulatePointsSchema,
  LoyaltyEventAdjustPointsSchema,
  LoyaltyEventCreateRewardSchema,
  LoyaltyEventDateTimeFilterSchema,
  LoyaltyEventDeleteRewardSchema,
  LoyaltyEventExpirePointsSchema,
  LoyaltyEventFilterSchema,
  LoyaltyEventLocationFilterSchema,
  LoyaltyEventLoyaltyAccountFilterSchema,
  LoyaltyEventOrderFilterSchema,
  LoyaltyEventOtherSchema,
  LoyaltyEventQuerySchema,
  LoyaltyEventRedeemRewardSchema,
  LoyaltyEventTypeFilterSchema,
  LoyaltyProgramSchema,
  LoyaltyProgramAccrualRuleSchema,
  LoyaltyProgramExpirationPolicySchema,
  LoyaltyProgramRewardDefinitionSchema,
  LoyaltyProgramRewardTierSchema,
  LoyaltyProgramTerminologySchema,
  LoyaltyRewardSchema,
  MeasurementUnitSchema,
  MeasurementUnitCustomSchema,
  MerchantSchema,
  MoneySchema,
  OrderSchema,
  OrderEntrySchema,
  OrderFulfillmentSchema,
  OrderFulfillmentPickupDetailsSchema,
  OrderFulfillmentPickupDetailsCurbsidePickupDetailsSchema,
  OrderFulfillmentRecipientSchema,
  OrderFulfillmentShipmentDetailsSchema,
  OrderLineItemSchema,
  OrderLineItemAppliedDiscountSchema,
  OrderLineItemAppliedTaxSchema,
  OrderLineItemDiscountSchema,
  OrderLineItemModifierSchema,
  OrderLineItemPricingBlocklistsSchema,
  OrderLineItemPricingBlocklistsBlockedDiscountSchema,
  OrderLineItemPricingBlocklistsBlockedTaxSchema,
  OrderLineItemTaxSchema,
  OrderMoneyAmountsSchema,
  OrderPricingOptionsSchema,
  OrderQuantityUnitSchema,
  OrderReturnSchema,
  OrderReturnDiscountSchema,
  OrderReturnLineItemSchema,
  OrderReturnLineItemModifierSchema,
  OrderReturnServiceChargeSchema,
  OrderReturnTaxSchema,
  OrderRewardSchema,
  OrderRoundingAdjustmentSchema,
  OrderServiceChargeSchema,
  OrderSourceSchema,
  PayOrderRequestSchema,
  PayOrderResponseSchema,
  PaymentSchema,
  PaymentRefundSchema,
  ProcessingFeeSchema,
  PublishInvoiceRequestSchema,
  PublishInvoiceResponseSchema,
  RangeSchema,
  ReasonSchema,
  RedeemLoyaltyRewardRequestSchema,
  RedeemLoyaltyRewardResponseSchema,
  RefundSchema,
  RefundPaymentRequestSchema,
  RefundPaymentResponseSchema,
  RegisterDomainRequestSchema,
  RegisterDomainResponseSchema,
  RemoveGroupFromCustomerResponseSchema,
  ResumeSubscriptionResponseSchema,
  RetrieveBookingResponseSchema,
  RetrieveBusinessBookingProfileResponseSchema,
  RetrieveCardResponseSchema,
  RetrieveCashDrawerShiftResponseSchema,
  RetrieveCatalogObjectResponseSchema,
  RetrieveCustomerGroupResponseSchema,
  RetrieveCustomerResponseSchema,
  RetrieveCustomerSegmentResponseSchema,
  RetrieveDisputeEvidenceResponseSchema,
  RetrieveDisputeResponseSchema,
  RetrieveEmployeeResponseSchema,
  RetrieveGiftCardFromGANRequestSchema,
  RetrieveGiftCardFromGANResponseSchema,
  RetrieveGiftCardFromNonceRequestSchema,
  RetrieveGiftCardFromNonceResponseSchema,
  RetrieveGiftCardResponseSchema,
  RetrieveInventoryAdjustmentResponseSchema,
  RetrieveInventoryChangesResponseSchema,
  RetrieveInventoryCountResponseSchema,
  RetrieveInventoryPhysicalCountResponseSchema,
  RetrieveInventoryTransferResponseSchema,
  RetrieveLocationResponseSchema,
  RetrieveLoyaltyAccountResponseSchema,
  RetrieveLoyaltyProgramResponseSchema,
  RetrieveLoyaltyRewardResponseSchema,
  RetrieveMerchantResponseSchema,
  RetrieveOrderResponseSchema,
  RetrieveSnippetResponseSchema,
  RetrieveSubscriptionResponseSchema,
  RetrieveTeamMemberBookingProfileResponseSchema,
  RetrieveTeamMemberResponseSchema,
  RetrieveTransactionResponseSchema,
  RetrieveWageSettingResponseSchema,
  RiskEvaluationSchema,
  SearchAvailabilityFilterSchema,
  SearchAvailabilityQuerySchema,
  SearchAvailabilityRequestSchema,
  SearchAvailabilityResponseSchema,
  SearchCatalogItemsRequestSchema,
  SearchCatalogItemsResponseSchema,
  SearchCatalogObjectsRequestSchema,
  SearchCatalogObjectsResponseSchema,
  SearchCustomersRequestSchema,
  SearchCustomersResponseSchema,
  SearchInvoicesRequestSchema,
  SearchInvoicesResponseSchema,
  SearchLoyaltyAccountsRequestSchema,
  SearchLoyaltyAccountsRequestLoyaltyAccountQuerySchema,
  SearchLoyaltyAccountsResponseSchema,
  SearchLoyaltyEventsRequestSchema,
  SearchLoyaltyEventsResponseSchema,
  SearchLoyaltyRewardsRequestSchema,
  SearchLoyaltyRewardsRequestLoyaltyRewardQuerySchema,
  SearchLoyaltyRewardsResponseSchema,
  SearchOrdersCustomerFilterSchema,
  SearchOrdersDateTimeFilterSchema,
  SearchOrdersFilterSchema,
  SearchOrdersFulfillmentFilterSchema,
  SearchOrdersQuerySchema,
  SearchOrdersRequestSchema,
  SearchOrdersResponseSchema,
  SearchOrdersSortSchema,
  SearchOrdersSourceFilterSchema,
  SearchOrdersStateFilterSchema,
  SearchShiftsRequestSchema,
  SearchShiftsResponseSchema,
  SearchSubscriptionsFilterSchema,
  SearchSubscriptionsQuerySchema,
  SearchSubscriptionsRequestSchema,
  SearchSubscriptionsResponseSchema,
  SearchTeamMembersFilterSchema,
  SearchTeamMembersQuerySchema,
  SearchTeamMembersRequestSchema,
  SearchTeamMembersResponseSchema,
  SearchTerminalCheckoutsRequestSchema,
  SearchTerminalCheckoutsResponseSchema,
  SearchTerminalRefundsRequestSchema,
  SearchTerminalRefundsResponseSchema,
  SegmentFilterSchema,
  ShiftSchema,
  ShiftFilterSchema,
  ShiftQuerySchema,
  ShiftSortSchema,
  ShiftWageSchema,
  ShiftWorkdaySchema,
  SiteSchema,
  SnippetSchema,
  SourceApplicationSchema,
  StandardUnitDescriptionSchema,
  StandardUnitDescriptionGroupSchema,
  StatusSchema,
  SubmitEvidenceResponseSchema,
  SubscriptionSchema,
  SubscriptionEventSchema,
  SubscriptionPhaseSchema,
  TaxIdsSchema,
  TeamMemberSchema,
  TeamMemberAssignedLocationsSchema,
  TeamMemberBookingProfileSchema,
  TeamMemberWageSchema,
  TenderSchema,
  TenderCardDetailsSchema,
  TenderCashDetailsSchema,
  TerminalCheckoutSchema,
  TerminalCheckoutQuerySchema,
  TerminalCheckoutQueryFilterSchema,
  TerminalCheckoutQuerySortSchema,
  TerminalRefundSchema,
  TerminalRefundQuerySchema,
  TerminalRefundQueryFilterSchema,
  TerminalRefundQuerySortSchema,
  TimeRangeSchema,
  TipSettingsSchema,
  TransactionSchema,
  TypeSchema,
  UnlinkCustomerFromGiftCardRequestSchema,
  UnlinkCustomerFromGiftCardResponseSchema,
  UpdateBookingRequestSchema,
  UpdateBookingResponseSchema,
  UpdateBreakTypeRequestSchema,
  UpdateBreakTypeResponseSchema,
  UpdateCustomerGroupRequestSchema,
  UpdateCustomerGroupResponseSchema,
  UpdateCustomerRequestSchema,
  UpdateCustomerResponseSchema,
  UpdateInvoiceRequestSchema,
  UpdateInvoiceResponseSchema,
  UpdateItemModifierListsRequestSchema,
  UpdateItemModifierListsResponseSchema,
  UpdateItemTaxesRequestSchema,
  UpdateItemTaxesResponseSchema,
  UpdateLocationRequestSchema,
  UpdateLocationResponseSchema,
  UpdateOrderRequestSchema,
  UpdateOrderResponseSchema,
  UpdatePaymentRequestSchema,
  UpdatePaymentResponseSchema,
  UpdateShiftRequestSchema,
  UpdateShiftResponseSchema,
  UpdateSubscriptionRequestSchema,
  UpdateSubscriptionResponseSchema,
  UpdateTeamMemberRequestSchema,
  UpdateTeamMemberResponseSchema,
  UpdateWageSettingRequestSchema,
  UpdateWageSettingResponseSchema,
  UpdateWorkweekConfigRequestSchema,
  UpdateWorkweekConfigResponseSchema,
  UpsertCatalogObjectRequestSchema,
  UpsertCatalogObjectResponseSchema,
  UpsertSnippetRequestSchema,
  UpsertSnippetResponseSchema,
  VoidTransactionResponseSchema,
  WageSettingSchema,
  WorkweekConfigSchema,
  InvoiceDeliveryMethodInvoiceDeliveryMethodSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    ACHDetails: ACHDetailsSchema,
    AcceptDisputeResponse: AcceptDisputeResponseSchema,
    AccumulateLoyaltyPointsRequest: AccumulateLoyaltyPointsRequestSchema,
    AccumulateLoyaltyPointsResponse: AccumulateLoyaltyPointsResponseSchema,
    AddGroupToCustomerResponse: AddGroupToCustomerResponseSchema,
    AdditionalRecipient: AdditionalRecipientSchema,
    Address: AddressSchema,
    AdjustLoyaltyPointsRequest: AdjustLoyaltyPointsRequestSchema,
    AdjustLoyaltyPointsResponse: AdjustLoyaltyPointsResponseSchema,
    AppointmentSegment: AppointmentSegmentSchema,
    Availability: AvailabilitySchema,
    BankAccount: BankAccountSchema,
    BankAccountPaymentDetails: BankAccountPaymentDetailsSchema,
    BatchChangeInventoryRequest: BatchChangeInventoryRequestSchema,
    BatchChangeInventoryResponse: BatchChangeInventoryResponseSchema,
    BatchDeleteCatalogObjectsRequest: BatchDeleteCatalogObjectsRequestSchema,
    BatchDeleteCatalogObjectsResponse: BatchDeleteCatalogObjectsResponseSchema,
    BatchRetrieveCatalogObjectsRequest: BatchRetrieveCatalogObjectsRequestSchema,
    BatchRetrieveCatalogObjectsResponse: BatchRetrieveCatalogObjectsResponseSchema,
    BatchRetrieveInventoryChangesRequest: BatchRetrieveInventoryChangesRequestSchema,
    BatchRetrieveInventoryChangesResponse: BatchRetrieveInventoryChangesResponseSchema,
    BatchRetrieveInventoryCountsRequest: BatchRetrieveInventoryCountsRequestSchema,
    BatchRetrieveInventoryCountsResponse: BatchRetrieveInventoryCountsResponseSchema,
    BatchRetrieveOrdersRequest: BatchRetrieveOrdersRequestSchema,
    BatchRetrieveOrdersResponse: BatchRetrieveOrdersResponseSchema,
    BatchUpsertCatalogObjectsRequest: BatchUpsertCatalogObjectsRequestSchema,
    BatchUpsertCatalogObjectsResponse: BatchUpsertCatalogObjectsResponseSchema,
    Booking: BookingSchema,
    Break: BreakSchema,
    BreakType: BreakTypeSchema,
    BulkCreateTeamMembersRequest: BulkCreateTeamMembersRequestSchema,
    BulkCreateTeamMembersResponse: BulkCreateTeamMembersResponseSchema,
    BulkUpdateTeamMembersRequest: BulkUpdateTeamMembersRequestSchema,
    BulkUpdateTeamMembersResponse: BulkUpdateTeamMembersResponseSchema,
    BusinessAppointmentSettings: BusinessAppointmentSettingsSchema,
    BusinessBookingProfile: BusinessBookingProfileSchema,
    BusinessHours: BusinessHoursSchema,
    BusinessHoursPeriod: BusinessHoursPeriodSchema,
    CalculateLoyaltyPointsRequest: CalculateLoyaltyPointsRequestSchema,
    CalculateLoyaltyPointsResponse: CalculateLoyaltyPointsResponseSchema,
    CalculateOrderRequest: CalculateOrderRequestSchema,
    CalculateOrderResponse: CalculateOrderResponseSchema,
    CancelBookingRequest: CancelBookingRequestSchema,
    CancelBookingResponse: CancelBookingResponseSchema,
    CancelInvoiceRequest: CancelInvoiceRequestSchema,
    CancelInvoiceResponse: CancelInvoiceResponseSchema,
    CancelPaymentByIdempotencyKeyRequest: CancelPaymentByIdempotencyKeyRequestSchema,
    CancelPaymentByIdempotencyKeyResponse: CancelPaymentByIdempotencyKeyResponseSchema,
    CancelPaymentResponse: CancelPaymentResponseSchema,
    CancelSubscriptionResponse: CancelSubscriptionResponseSchema,
    CancelTerminalCheckoutResponse: CancelTerminalCheckoutResponseSchema,
    CancelTerminalRefundResponse: CancelTerminalRefundResponseSchema,
    CaptureTransactionResponse: CaptureTransactionResponseSchema,
    Card: CardSchema,
    CardPaymentDetails: CardPaymentDetailsSchema,
    CardPaymentTimeline: CardPaymentTimelineSchema,
    CashDrawerDevice: CashDrawerDeviceSchema,
    CashDrawerShift: CashDrawerShiftSchema,
    CashDrawerShiftEvent: CashDrawerShiftEventSchema,
    CashDrawerShiftSummary: CashDrawerShiftSummarySchema,
    CashPaymentDetails: CashPaymentDetailsSchema,
    CatalogCategory: CatalogCategorySchema,
    CatalogCustomAttributeDefinition: CatalogCustomAttributeDefinitionSchema,
    CatalogCustomAttributeDefinitionNumberConfig:
      CatalogCustomAttributeDefinitionNumberConfigSchema,
    CatalogCustomAttributeDefinitionSelectionConfig:
      CatalogCustomAttributeDefinitionSelectionConfigSchema,
    CatalogCustomAttributeDefinitionSelectionConfigCustomAttributeSelection:
      CatalogCustomAttributeDefinitionSelectionConfigCustomAttributeSelectionSchema,
    CatalogCustomAttributeDefinitionStringConfig:
      CatalogCustomAttributeDefinitionStringConfigSchema,
    CatalogCustomAttributeValue: CatalogCustomAttributeValueSchema,
    CatalogDiscount: CatalogDiscountSchema,
    CatalogIdMapping: CatalogIdMappingSchema,
    CatalogImage: CatalogImageSchema,
    CatalogInfoResponse: CatalogInfoResponseSchema,
    CatalogInfoResponseLimits: CatalogInfoResponseLimitsSchema,
    CatalogItem: CatalogItemSchema,
    CatalogItemModifierListInfo: CatalogItemModifierListInfoSchema,
    CatalogItemOption: CatalogItemOptionSchema,
    CatalogItemOptionForItem: CatalogItemOptionForItemSchema,
    CatalogItemOptionValue: CatalogItemOptionValueSchema,
    CatalogItemOptionValueForItemVariation: CatalogItemOptionValueForItemVariationSchema,
    CatalogItemVariation: CatalogItemVariationSchema,
    CatalogMeasurementUnit: CatalogMeasurementUnitSchema,
    CatalogModifier: CatalogModifierSchema,
    CatalogModifierList: CatalogModifierListSchema,
    CatalogModifierOverride: CatalogModifierOverrideSchema,
    CatalogObject: CatalogObjectSchema,
    CatalogObjectBatch: CatalogObjectBatchSchema,
    CatalogObjectReference: CatalogObjectReferenceSchema,
    CatalogPricingRule: CatalogPricingRuleSchema,
    CatalogProductSet: CatalogProductSetSchema,
    CatalogQuery: CatalogQuerySchema,
    CatalogQueryExact: CatalogQueryExactSchema,
    CatalogQueryItemVariationsForItemOptionValues:
      CatalogQueryItemVariationsForItemOptionValuesSchema,
    CatalogQueryItemsForItemOptions: CatalogQueryItemsForItemOptionsSchema,
    CatalogQueryItemsForModifierList: CatalogQueryItemsForModifierListSchema,
    CatalogQueryItemsForTax: CatalogQueryItemsForTaxSchema,
    CatalogQueryPrefix: CatalogQueryPrefixSchema,
    CatalogQueryRange: CatalogQueryRangeSchema,
    CatalogQuerySet: CatalogQuerySetSchema,
    CatalogQuerySortedAttribute: CatalogQuerySortedAttributeSchema,
    CatalogQueryText: CatalogQueryTextSchema,
    CatalogQuickAmount: CatalogQuickAmountSchema,
    CatalogQuickAmountsSettings: CatalogQuickAmountsSettingsSchema,
    CatalogStockConversion: CatalogStockConversionSchema,
    CatalogSubscriptionPlan: CatalogSubscriptionPlanSchema,
    CatalogTax: CatalogTaxSchema,
    CatalogTimePeriod: CatalogTimePeriodSchema,
    CatalogV1Id: CatalogV1IdSchema,
    ChargeRequest: ChargeRequestSchema,
    ChargeRequestAdditionalRecipient: ChargeRequestAdditionalRecipientSchema,
    ChargeResponse: ChargeResponseSchema,
    Checkout: CheckoutSchema,
    CompletePaymentResponse: CompletePaymentResponseSchema,
    Coordinates: CoordinatesSchema,
    CreateBookingRequest: CreateBookingRequestSchema,
    CreateBookingResponse: CreateBookingResponseSchema,
    CreateBreakTypeRequest: CreateBreakTypeRequestSchema,
    CreateBreakTypeResponse: CreateBreakTypeResponseSchema,
    CreateCardRequest: CreateCardRequestSchema,
    CreateCardResponse: CreateCardResponseSchema,
    CreateCheckoutRequest: CreateCheckoutRequestSchema,
    CreateCheckoutResponse: CreateCheckoutResponseSchema,
    CreateCustomerCardRequest: CreateCustomerCardRequestSchema,
    CreateCustomerCardResponse: CreateCustomerCardResponseSchema,
    CreateCustomerGroupRequest: CreateCustomerGroupRequestSchema,
    CreateCustomerGroupResponse: CreateCustomerGroupResponseSchema,
    CreateCustomerRequest: CreateCustomerRequestSchema,
    CreateCustomerResponse: CreateCustomerResponseSchema,
    CreateDeviceCodeRequest: CreateDeviceCodeRequestSchema,
    CreateDeviceCodeResponse: CreateDeviceCodeResponseSchema,
    CreateDisputeEvidenceTextRequest: CreateDisputeEvidenceTextRequestSchema,
    CreateDisputeEvidenceTextResponse: CreateDisputeEvidenceTextResponseSchema,
    CreateGiftCardActivityRequest: CreateGiftCardActivityRequestSchema,
    CreateGiftCardActivityResponse: CreateGiftCardActivityResponseSchema,
    CreateGiftCardRequest: CreateGiftCardRequestSchema,
    CreateGiftCardResponse: CreateGiftCardResponseSchema,
    CreateInvoiceRequest: CreateInvoiceRequestSchema,
    CreateInvoiceResponse: CreateInvoiceResponseSchema,
    CreateLocationRequest: CreateLocationRequestSchema,
    CreateLocationResponse: CreateLocationResponseSchema,
    CreateLoyaltyAccountRequest: CreateLoyaltyAccountRequestSchema,
    CreateLoyaltyAccountResponse: CreateLoyaltyAccountResponseSchema,
    CreateLoyaltyRewardRequest: CreateLoyaltyRewardRequestSchema,
    CreateLoyaltyRewardResponse: CreateLoyaltyRewardResponseSchema,
    CreateOrderRequest: CreateOrderRequestSchema,
    CreateOrderResponse: CreateOrderResponseSchema,
    CreatePaymentRequest: CreatePaymentRequestSchema,
    CreatePaymentResponse: CreatePaymentResponseSchema,
    CreateRefundRequest: CreateRefundRequestSchema,
    CreateRefundResponse: CreateRefundResponseSchema,
    CreateShiftRequest: CreateShiftRequestSchema,
    CreateShiftResponse: CreateShiftResponseSchema,
    CreateSubscriptionRequest: CreateSubscriptionRequestSchema,
    CreateSubscriptionResponse: CreateSubscriptionResponseSchema,
    CreateTeamMemberRequest: CreateTeamMemberRequestSchema,
    CreateTeamMemberResponse: CreateTeamMemberResponseSchema,
    CreateTerminalCheckoutRequest: CreateTerminalCheckoutRequestSchema,
    CreateTerminalCheckoutResponse: CreateTerminalCheckoutResponseSchema,
    CreateTerminalRefundRequest: CreateTerminalRefundRequestSchema,
    CreateTerminalRefundResponse: CreateTerminalRefundResponseSchema,
    CustomAttributeFilter: CustomAttributeFilterSchema,
    Customer: CustomerSchema,
    CustomerCreationSourceFilter: CustomerCreationSourceFilterSchema,
    CustomerFilter: CustomerFilterSchema,
    CustomerGroup: CustomerGroupSchema,
    CustomerPreferences: CustomerPreferencesSchema,
    CustomerQuery: CustomerQuerySchema,
    CustomerSegment: CustomerSegmentSchema,
    CustomerSort: CustomerSortSchema,
    CustomerTextFilter: CustomerTextFilterSchema,
    DateRange: DateRangeSchema,
    DeleteBreakTypeResponse: DeleteBreakTypeResponseSchema,
    DeleteCatalogObjectResponse: DeleteCatalogObjectResponseSchema,
    DeleteCustomerCardResponse: DeleteCustomerCardResponseSchema,
    DeleteCustomerGroupResponse: DeleteCustomerGroupResponseSchema,
    DeleteCustomerResponse: DeleteCustomerResponseSchema,
    DeleteDisputeEvidenceResponse: DeleteDisputeEvidenceResponseSchema,
    DeleteInvoiceResponse: DeleteInvoiceResponseSchema,
    DeleteLoyaltyRewardResponse: DeleteLoyaltyRewardResponseSchema,
    DeleteShiftResponse: DeleteShiftResponseSchema,
    DeleteSnippetResponse: DeleteSnippetResponseSchema,
    DeviceCheckoutOptions: DeviceCheckoutOptionsSchema,
    DeviceCode: DeviceCodeSchema,
    DeviceDetails: DeviceDetailsSchema,
    DigitalWalletDetails: DigitalWalletDetailsSchema,
    DisableCardResponse: DisableCardResponseSchema,
    Dispute: DisputeSchema,
    DisputeEvidence: DisputeEvidenceSchema,
    DisputeEvidenceFile: DisputeEvidenceFileSchema,
    DisputedPayment: DisputedPaymentSchema,
    Employee: EmployeeSchema,
    EmployeeWage: EmployeeWageSchema,
    Error: ErrorSchema,
    ExternalPaymentDetails: ExternalPaymentDetailsSchema,
    FilterValue: FilterValueSchema,
    GANSource: GANSourceSchema,
    GetBankAccountByV1IdResponse: GetBankAccountByV1IdResponseSchema,
    GetBankAccountResponse: GetBankAccountResponseSchema,
    GetBreakTypeResponse: GetBreakTypeResponseSchema,
    GetDeviceCodeResponse: GetDeviceCodeResponseSchema,
    GetEmployeeWageResponse: GetEmployeeWageResponseSchema,
    GetInvoiceResponse: GetInvoiceResponseSchema,
    GetPaymentRefundResponse: GetPaymentRefundResponseSchema,
    GetPaymentResponse: GetPaymentResponseSchema,
    GetShiftResponse: GetShiftResponseSchema,
    GetTeamMemberWageResponse: GetTeamMemberWageResponseSchema,
    GetTerminalCheckoutResponse: GetTerminalCheckoutResponseSchema,
    GetTerminalRefundResponse: GetTerminalRefundResponseSchema,
    GiftCard: GiftCardSchema,
    GiftCardActivity: GiftCardActivitySchema,
    GiftCardActivityActivate: GiftCardActivityActivateSchema,
    GiftCardActivityAdjustDecrement: GiftCardActivityAdjustDecrementSchema,
    GiftCardActivityAdjustIncrement: GiftCardActivityAdjustIncrementSchema,
    GiftCardActivityBlock: GiftCardActivityBlockSchema,
    GiftCardActivityClearBalance: GiftCardActivityClearBalanceSchema,
    GiftCardActivityDeactivate: GiftCardActivityDeactivateSchema,
    GiftCardActivityImport: GiftCardActivityImportSchema,
    GiftCardActivityImportReversal: GiftCardActivityImportReversalSchema,
    GiftCardActivityLoad: GiftCardActivityLoadSchema,
    GiftCardActivityRedeem: GiftCardActivityRedeemSchema,
    GiftCardActivityRefund: GiftCardActivityRefundSchema,
    GiftCardActivityUnblock: GiftCardActivityUnblockSchema,
    GiftCardActivityUnlinkedActivityRefund: GiftCardActivityUnlinkedActivityRefundSchema,
    Info: InfoSchema,
    InventoryAdjustment: InventoryAdjustmentSchema,
    InventoryAdjustmentGroup: InventoryAdjustmentGroupSchema,
    InventoryChange: InventoryChangeSchema,
    InventoryCount: InventoryCountSchema,
    InventoryPhysicalCount: InventoryPhysicalCountSchema,
    InventoryTransfer: InventoryTransferSchema,
    Invoice: InvoiceSchema,
    InvoiceAcceptedPaymentMethods: InvoiceAcceptedPaymentMethodsSchema,
    InvoiceCustomField: InvoiceCustomFieldSchema,
    InvoiceFilter: InvoiceFilterSchema,
    InvoicePaymentReminder: InvoicePaymentReminderSchema,
    InvoicePaymentRequest: InvoicePaymentRequestSchema,
    InvoiceQuery: InvoiceQuerySchema,
    InvoiceRecipient: InvoiceRecipientSchema,
    InvoiceSort: InvoiceSortSchema,
    ItemVariationLocationOverrides: ItemVariationLocationOverridesSchema,
    JobAssignment: JobAssignmentSchema,
    LinkCustomerToGiftCardRequest: LinkCustomerToGiftCardRequestSchema,
    LinkCustomerToGiftCardResponse: LinkCustomerToGiftCardResponseSchema,
    ListBankAccountsResponse: ListBankAccountsResponseSchema,
    ListBreakTypesResponse: ListBreakTypesResponseSchema,
    ListCardsResponse: ListCardsResponseSchema,
    ListCashDrawerShiftEventsResponse: ListCashDrawerShiftEventsResponseSchema,
    ListCashDrawerShiftsResponse: ListCashDrawerShiftsResponseSchema,
    ListCatalogResponse: ListCatalogResponseSchema,
    ListCustomerGroupsResponse: ListCustomerGroupsResponseSchema,
    ListCustomerSegmentsResponse: ListCustomerSegmentsResponseSchema,
    ListCustomersResponse: ListCustomersResponseSchema,
    ListDeviceCodesResponse: ListDeviceCodesResponseSchema,
    ListDisputeEvidenceResponse: ListDisputeEvidenceResponseSchema,
    ListDisputesResponse: ListDisputesResponseSchema,
    ListEmployeeWagesResponse: ListEmployeeWagesResponseSchema,
    ListEmployeesResponse: ListEmployeesResponseSchema,
    ListGiftCardActivitiesResponse: ListGiftCardActivitiesResponseSchema,
    ListGiftCardsResponse: ListGiftCardsResponseSchema,
    ListInvoicesResponse: ListInvoicesResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListLoyaltyProgramsResponse: ListLoyaltyProgramsResponseSchema,
    ListMerchantsResponse: ListMerchantsResponseSchema,
    ListPaymentRefundsResponse: ListPaymentRefundsResponseSchema,
    ListPaymentsResponse: ListPaymentsResponseSchema,
    ListRefundsResponse: ListRefundsResponseSchema,
    ListSitesResponse: ListSitesResponseSchema,
    ListSubscriptionEventsResponse: ListSubscriptionEventsResponseSchema,
    ListTeamMemberBookingProfilesResponse: ListTeamMemberBookingProfilesResponseSchema,
    ListTeamMemberWagesResponse: ListTeamMemberWagesResponseSchema,
    ListTransactionsResponse: ListTransactionsResponseSchema,
    ListWorkweekConfigsResponse: ListWorkweekConfigsResponseSchema,
    Location: LocationSchema,
    LoyaltyAccount: LoyaltyAccountSchema,
    LoyaltyAccountExpiringPointDeadline: LoyaltyAccountExpiringPointDeadlineSchema,
    LoyaltyAccountMapping: LoyaltyAccountMappingSchema,
    LoyaltyEvent: LoyaltyEventSchema,
    LoyaltyEventAccumulatePoints: LoyaltyEventAccumulatePointsSchema,
    LoyaltyEventAdjustPoints: LoyaltyEventAdjustPointsSchema,
    LoyaltyEventCreateReward: LoyaltyEventCreateRewardSchema,
    LoyaltyEventDateTimeFilter: LoyaltyEventDateTimeFilterSchema,
    LoyaltyEventDeleteReward: LoyaltyEventDeleteRewardSchema,
    LoyaltyEventExpirePoints: LoyaltyEventExpirePointsSchema,
    LoyaltyEventFilter: LoyaltyEventFilterSchema,
    LoyaltyEventLocationFilter: LoyaltyEventLocationFilterSchema,
    LoyaltyEventLoyaltyAccountFilter: LoyaltyEventLoyaltyAccountFilterSchema,
    LoyaltyEventOrderFilter: LoyaltyEventOrderFilterSchema,
    LoyaltyEventOther: LoyaltyEventOtherSchema,
    LoyaltyEventQuery: LoyaltyEventQuerySchema,
    LoyaltyEventRedeemReward: LoyaltyEventRedeemRewardSchema,
    LoyaltyEventTypeFilter: LoyaltyEventTypeFilterSchema,
    LoyaltyProgram: LoyaltyProgramSchema,
    LoyaltyProgramAccrualRule: LoyaltyProgramAccrualRuleSchema,
    LoyaltyProgramExpirationPolicy: LoyaltyProgramExpirationPolicySchema,
    LoyaltyProgramRewardDefinition: LoyaltyProgramRewardDefinitionSchema,
    LoyaltyProgramRewardTier: LoyaltyProgramRewardTierSchema,
    LoyaltyProgramTerminology: LoyaltyProgramTerminologySchema,
    LoyaltyReward: LoyaltyRewardSchema,
    MeasurementUnit: MeasurementUnitSchema,
    MeasurementUnitCustom: MeasurementUnitCustomSchema,
    Merchant: MerchantSchema,
    Money: MoneySchema,
    Order: OrderSchema,
    OrderEntry: OrderEntrySchema,
    OrderFulfillment: OrderFulfillmentSchema,
    OrderFulfillmentPickupDetails: OrderFulfillmentPickupDetailsSchema,
    OrderFulfillmentPickupDetailsCurbsidePickupDetails:
      OrderFulfillmentPickupDetailsCurbsidePickupDetailsSchema,
    OrderFulfillmentRecipient: OrderFulfillmentRecipientSchema,
    OrderFulfillmentShipmentDetails: OrderFulfillmentShipmentDetailsSchema,
    OrderLineItem: OrderLineItemSchema,
    OrderLineItemAppliedDiscount: OrderLineItemAppliedDiscountSchema,
    OrderLineItemAppliedTax: OrderLineItemAppliedTaxSchema,
    OrderLineItemDiscount: OrderLineItemDiscountSchema,
    OrderLineItemModifier: OrderLineItemModifierSchema,
    OrderLineItemPricingBlocklists: OrderLineItemPricingBlocklistsSchema,
    OrderLineItemPricingBlocklistsBlockedDiscount:
      OrderLineItemPricingBlocklistsBlockedDiscountSchema,
    OrderLineItemPricingBlocklistsBlockedTax: OrderLineItemPricingBlocklistsBlockedTaxSchema,
    OrderLineItemTax: OrderLineItemTaxSchema,
    OrderMoneyAmounts: OrderMoneyAmountsSchema,
    OrderPricingOptions: OrderPricingOptionsSchema,
    OrderQuantityUnit: OrderQuantityUnitSchema,
    OrderReturn: OrderReturnSchema,
    OrderReturnDiscount: OrderReturnDiscountSchema,
    OrderReturnLineItem: OrderReturnLineItemSchema,
    OrderReturnLineItemModifier: OrderReturnLineItemModifierSchema,
    OrderReturnServiceCharge: OrderReturnServiceChargeSchema,
    OrderReturnTax: OrderReturnTaxSchema,
    OrderReward: OrderRewardSchema,
    OrderRoundingAdjustment: OrderRoundingAdjustmentSchema,
    OrderServiceCharge: OrderServiceChargeSchema,
    OrderSource: OrderSourceSchema,
    PayOrderRequest: PayOrderRequestSchema,
    PayOrderResponse: PayOrderResponseSchema,
    Payment: PaymentSchema,
    PaymentRefund: PaymentRefundSchema,
    ProcessingFee: ProcessingFeeSchema,
    PublishInvoiceRequest: PublishInvoiceRequestSchema,
    PublishInvoiceResponse: PublishInvoiceResponseSchema,
    Range: RangeSchema,
    Reason: ReasonSchema,
    RedeemLoyaltyRewardRequest: RedeemLoyaltyRewardRequestSchema,
    RedeemLoyaltyRewardResponse: RedeemLoyaltyRewardResponseSchema,
    Refund: RefundSchema,
    RefundPaymentRequest: RefundPaymentRequestSchema,
    RefundPaymentResponse: RefundPaymentResponseSchema,
    RegisterDomainRequest: RegisterDomainRequestSchema,
    RegisterDomainResponse: RegisterDomainResponseSchema,
    RemoveGroupFromCustomerResponse: RemoveGroupFromCustomerResponseSchema,
    ResumeSubscriptionResponse: ResumeSubscriptionResponseSchema,
    RetrieveBookingResponse: RetrieveBookingResponseSchema,
    RetrieveBusinessBookingProfileResponse: RetrieveBusinessBookingProfileResponseSchema,
    RetrieveCardResponse: RetrieveCardResponseSchema,
    RetrieveCashDrawerShiftResponse: RetrieveCashDrawerShiftResponseSchema,
    RetrieveCatalogObjectResponse: RetrieveCatalogObjectResponseSchema,
    RetrieveCustomerGroupResponse: RetrieveCustomerGroupResponseSchema,
    RetrieveCustomerResponse: RetrieveCustomerResponseSchema,
    RetrieveCustomerSegmentResponse: RetrieveCustomerSegmentResponseSchema,
    RetrieveDisputeEvidenceResponse: RetrieveDisputeEvidenceResponseSchema,
    RetrieveDisputeResponse: RetrieveDisputeResponseSchema,
    RetrieveEmployeeResponse: RetrieveEmployeeResponseSchema,
    RetrieveGiftCardFromGANRequest: RetrieveGiftCardFromGANRequestSchema,
    RetrieveGiftCardFromGANResponse: RetrieveGiftCardFromGANResponseSchema,
    RetrieveGiftCardFromNonceRequest: RetrieveGiftCardFromNonceRequestSchema,
    RetrieveGiftCardFromNonceResponse: RetrieveGiftCardFromNonceResponseSchema,
    RetrieveGiftCardResponse: RetrieveGiftCardResponseSchema,
    RetrieveInventoryAdjustmentResponse: RetrieveInventoryAdjustmentResponseSchema,
    RetrieveInventoryChangesResponse: RetrieveInventoryChangesResponseSchema,
    RetrieveInventoryCountResponse: RetrieveInventoryCountResponseSchema,
    RetrieveInventoryPhysicalCountResponse: RetrieveInventoryPhysicalCountResponseSchema,
    RetrieveInventoryTransferResponse: RetrieveInventoryTransferResponseSchema,
    RetrieveLocationResponse: RetrieveLocationResponseSchema,
    RetrieveLoyaltyAccountResponse: RetrieveLoyaltyAccountResponseSchema,
    RetrieveLoyaltyProgramResponse: RetrieveLoyaltyProgramResponseSchema,
    RetrieveLoyaltyRewardResponse: RetrieveLoyaltyRewardResponseSchema,
    RetrieveMerchantResponse: RetrieveMerchantResponseSchema,
    RetrieveOrderResponse: RetrieveOrderResponseSchema,
    RetrieveSnippetResponse: RetrieveSnippetResponseSchema,
    RetrieveSubscriptionResponse: RetrieveSubscriptionResponseSchema,
    RetrieveTeamMemberBookingProfileResponse: RetrieveTeamMemberBookingProfileResponseSchema,
    RetrieveTeamMemberResponse: RetrieveTeamMemberResponseSchema,
    RetrieveTransactionResponse: RetrieveTransactionResponseSchema,
    RetrieveWageSettingResponse: RetrieveWageSettingResponseSchema,
    RiskEvaluation: RiskEvaluationSchema,
    SearchAvailabilityFilter: SearchAvailabilityFilterSchema,
    SearchAvailabilityQuery: SearchAvailabilityQuerySchema,
    SearchAvailabilityRequest: SearchAvailabilityRequestSchema,
    SearchAvailabilityResponse: SearchAvailabilityResponseSchema,
    SearchCatalogItemsRequest: SearchCatalogItemsRequestSchema,
    SearchCatalogItemsResponse: SearchCatalogItemsResponseSchema,
    SearchCatalogObjectsRequest: SearchCatalogObjectsRequestSchema,
    SearchCatalogObjectsResponse: SearchCatalogObjectsResponseSchema,
    SearchCustomersRequest: SearchCustomersRequestSchema,
    SearchCustomersResponse: SearchCustomersResponseSchema,
    SearchInvoicesRequest: SearchInvoicesRequestSchema,
    SearchInvoicesResponse: SearchInvoicesResponseSchema,
    SearchLoyaltyAccountsRequest: SearchLoyaltyAccountsRequestSchema,
    SearchLoyaltyAccountsRequestLoyaltyAccountQuery:
      SearchLoyaltyAccountsRequestLoyaltyAccountQuerySchema,
    SearchLoyaltyAccountsResponse: SearchLoyaltyAccountsResponseSchema,
    SearchLoyaltyEventsRequest: SearchLoyaltyEventsRequestSchema,
    SearchLoyaltyEventsResponse: SearchLoyaltyEventsResponseSchema,
    SearchLoyaltyRewardsRequest: SearchLoyaltyRewardsRequestSchema,
    SearchLoyaltyRewardsRequestLoyaltyRewardQuery:
      SearchLoyaltyRewardsRequestLoyaltyRewardQuerySchema,
    SearchLoyaltyRewardsResponse: SearchLoyaltyRewardsResponseSchema,
    SearchOrdersCustomerFilter: SearchOrdersCustomerFilterSchema,
    SearchOrdersDateTimeFilter: SearchOrdersDateTimeFilterSchema,
    SearchOrdersFilter: SearchOrdersFilterSchema,
    SearchOrdersFulfillmentFilter: SearchOrdersFulfillmentFilterSchema,
    SearchOrdersQuery: SearchOrdersQuerySchema,
    SearchOrdersRequest: SearchOrdersRequestSchema,
    SearchOrdersResponse: SearchOrdersResponseSchema,
    SearchOrdersSort: SearchOrdersSortSchema,
    SearchOrdersSourceFilter: SearchOrdersSourceFilterSchema,
    SearchOrdersStateFilter: SearchOrdersStateFilterSchema,
    SearchShiftsRequest: SearchShiftsRequestSchema,
    SearchShiftsResponse: SearchShiftsResponseSchema,
    SearchSubscriptionsFilter: SearchSubscriptionsFilterSchema,
    SearchSubscriptionsQuery: SearchSubscriptionsQuerySchema,
    SearchSubscriptionsRequest: SearchSubscriptionsRequestSchema,
    SearchSubscriptionsResponse: SearchSubscriptionsResponseSchema,
    SearchTeamMembersFilter: SearchTeamMembersFilterSchema,
    SearchTeamMembersQuery: SearchTeamMembersQuerySchema,
    SearchTeamMembersRequest: SearchTeamMembersRequestSchema,
    SearchTeamMembersResponse: SearchTeamMembersResponseSchema,
    SearchTerminalCheckoutsRequest: SearchTerminalCheckoutsRequestSchema,
    SearchTerminalCheckoutsResponse: SearchTerminalCheckoutsResponseSchema,
    SearchTerminalRefundsRequest: SearchTerminalRefundsRequestSchema,
    SearchTerminalRefundsResponse: SearchTerminalRefundsResponseSchema,
    SegmentFilter: SegmentFilterSchema,
    Shift: ShiftSchema,
    ShiftFilter: ShiftFilterSchema,
    ShiftQuery: ShiftQuerySchema,
    ShiftSort: ShiftSortSchema,
    ShiftWage: ShiftWageSchema,
    ShiftWorkday: ShiftWorkdaySchema,
    Site: SiteSchema,
    Snippet: SnippetSchema,
    SourceApplication: SourceApplicationSchema,
    StandardUnitDescription: StandardUnitDescriptionSchema,
    StandardUnitDescriptionGroup: StandardUnitDescriptionGroupSchema,
    Status: StatusSchema,
    SubmitEvidenceResponse: SubmitEvidenceResponseSchema,
    Subscription: SubscriptionSchema,
    SubscriptionEvent: SubscriptionEventSchema,
    SubscriptionPhase: SubscriptionPhaseSchema,
    TaxIds: TaxIdsSchema,
    TeamMember: TeamMemberSchema,
    TeamMemberAssignedLocations: TeamMemberAssignedLocationsSchema,
    TeamMemberBookingProfile: TeamMemberBookingProfileSchema,
    TeamMemberWage: TeamMemberWageSchema,
    Tender: TenderSchema,
    TenderCardDetails: TenderCardDetailsSchema,
    TenderCashDetails: TenderCashDetailsSchema,
    TerminalCheckout: TerminalCheckoutSchema,
    TerminalCheckoutQuery: TerminalCheckoutQuerySchema,
    TerminalCheckoutQueryFilter: TerminalCheckoutQueryFilterSchema,
    TerminalCheckoutQuerySort: TerminalCheckoutQuerySortSchema,
    TerminalRefund: TerminalRefundSchema,
    TerminalRefundQuery: TerminalRefundQuerySchema,
    TerminalRefundQueryFilter: TerminalRefundQueryFilterSchema,
    TerminalRefundQuerySort: TerminalRefundQuerySortSchema,
    TimeRange: TimeRangeSchema,
    TipSettings: TipSettingsSchema,
    Transaction: TransactionSchema,
    Type: TypeSchema,
    UnlinkCustomerFromGiftCardRequest: UnlinkCustomerFromGiftCardRequestSchema,
    UnlinkCustomerFromGiftCardResponse: UnlinkCustomerFromGiftCardResponseSchema,
    UpdateBookingRequest: UpdateBookingRequestSchema,
    UpdateBookingResponse: UpdateBookingResponseSchema,
    UpdateBreakTypeRequest: UpdateBreakTypeRequestSchema,
    UpdateBreakTypeResponse: UpdateBreakTypeResponseSchema,
    UpdateCustomerGroupRequest: UpdateCustomerGroupRequestSchema,
    UpdateCustomerGroupResponse: UpdateCustomerGroupResponseSchema,
    UpdateCustomerRequest: UpdateCustomerRequestSchema,
    UpdateCustomerResponse: UpdateCustomerResponseSchema,
    UpdateInvoiceRequest: UpdateInvoiceRequestSchema,
    UpdateInvoiceResponse: UpdateInvoiceResponseSchema,
    UpdateItemModifierListsRequest: UpdateItemModifierListsRequestSchema,
    UpdateItemModifierListsResponse: UpdateItemModifierListsResponseSchema,
    UpdateItemTaxesRequest: UpdateItemTaxesRequestSchema,
    UpdateItemTaxesResponse: UpdateItemTaxesResponseSchema,
    UpdateLocationRequest: UpdateLocationRequestSchema,
    UpdateLocationResponse: UpdateLocationResponseSchema,
    UpdateOrderRequest: UpdateOrderRequestSchema,
    UpdateOrderResponse: UpdateOrderResponseSchema,
    UpdatePaymentRequest: UpdatePaymentRequestSchema,
    UpdatePaymentResponse: UpdatePaymentResponseSchema,
    UpdateShiftRequest: UpdateShiftRequestSchema,
    UpdateShiftResponse: UpdateShiftResponseSchema,
    UpdateSubscriptionRequest: UpdateSubscriptionRequestSchema,
    UpdateSubscriptionResponse: UpdateSubscriptionResponseSchema,
    UpdateTeamMemberRequest: UpdateTeamMemberRequestSchema,
    UpdateTeamMemberResponse: UpdateTeamMemberResponseSchema,
    UpdateWageSettingRequest: UpdateWageSettingRequestSchema,
    UpdateWageSettingResponse: UpdateWageSettingResponseSchema,
    UpdateWorkweekConfigRequest: UpdateWorkweekConfigRequestSchema,
    UpdateWorkweekConfigResponse: UpdateWorkweekConfigResponseSchema,
    UpsertCatalogObjectRequest: UpsertCatalogObjectRequestSchema,
    UpsertCatalogObjectResponse: UpsertCatalogObjectResponseSchema,
    UpsertSnippetRequest: UpsertSnippetRequestSchema,
    UpsertSnippetResponse: UpsertSnippetResponseSchema,
    VoidTransactionResponse: VoidTransactionResponseSchema,
    WageSetting: WageSettingSchema,
    WorkweekConfig: WorkweekConfigSchema,
    InvoiceDeliveryMethodInvoiceDeliveryMethod: InvoiceDeliveryMethodInvoiceDeliveryMethodSchema,
  })
  .post('/v2/apple-pay/domains', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RegisterDomainRequest',
    response: { 200: 'RegisterDomainResponse' },
    detail: {
      tags: ['ApplePay'],
      summary: 'RegisterDomain',
      description:
        'Activates a domain for use with Apple Pay on the Web and Square. A validation\nis performed on this domain by Apple to ensure that it is properly set up as\nan Apple Pay enabled domain.\n\nThis endpoint provides an easy way for platform developers to bulk activate\nApple Pay on the Web with Square for merchants using their platform.\n\nTo learn more about Web Apple Pay, see\n[Add the Apple Pay on the Web Button](https://developer.squareup.com/docs/payment-form/add-digital-wallets/apple-pay).',
      operationId: 'RegisterDomain',
      security: [{ oauth2: [] }],
    },
  })
  .get('/v2/bank-accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListBankAccountsQuery,
    response: { 200: 'ListBankAccountsResponse' },
    detail: {
      tags: ['BankAccounts'],
      summary: 'ListBankAccounts',
      description:
        'Returns a list of [BankAccount](https://developer.squareup.com/reference/square_2021-08-18/objects/BankAccount) objects linked to a Square account.',
      operationId: 'ListBankAccounts',
      security: [{ oauth2: ['BANK_ACCOUNTS_READ'] }],
    },
  })
  .get('/v2/bank-accounts/by-v1-id/:v1_bank_account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetBankAccountByV1IdParams,
    response: { 200: 'GetBankAccountByV1IdResponse' },
    detail: {
      tags: ['BankAccounts'],
      summary: 'GetBankAccountByV1Id',
      description:
        'Returns details of a [BankAccount](https://developer.squareup.com/reference/square_2021-08-18/objects/BankAccount) identified by V1 bank account ID.',
      operationId: 'GetBankAccountByV1Id',
      security: [{ oauth2: ['BANK_ACCOUNTS_READ'] }],
    },
  })
  .get('/v2/bank-accounts/:bank_account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetBankAccountParams,
    response: { 200: 'GetBankAccountResponse' },
    detail: {
      tags: ['BankAccounts'],
      summary: 'GetBankAccount',
      description:
        'Returns details of a [BankAccount](https://developer.squareup.com/reference/square_2021-08-18/objects/BankAccount)\nlinked to a Square account.',
      operationId: 'GetBankAccount',
      security: [{ oauth2: ['BANK_ACCOUNTS_READ'] }],
    },
  })
  .post('/v2/bookings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateBookingRequest',
    response: { 200: 'CreateBookingResponse' },
    detail: {
      tags: ['Bookings'],
      summary: 'CreateBooking',
      description: 'Creates a booking.',
      operationId: 'CreateBooking',
      security: [{ oauth2: ['APPOINTMENTS_WRITE'] }],
    },
  })
  .post('/v2/bookings/availability/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchAvailabilityRequest',
    response: { 200: 'SearchAvailabilityResponse' },
    detail: {
      tags: ['Bookings'],
      summary: 'SearchAvailability',
      description: 'Searches for availabilities for booking.',
      operationId: 'SearchAvailability',
      security: [{ oauth2: ['APPOINTMENTS_READ'] }],
    },
  })
  .get('/v2/bookings/business-booking-profile', () => { throw new Error('Not implemented') }, {
    response: { 200: 'RetrieveBusinessBookingProfileResponse' },
    detail: {
      tags: ['Bookings'],
      summary: 'RetrieveBusinessBookingProfile',
      description: "Retrieves a seller's booking profile.",
      operationId: 'RetrieveBusinessBookingProfile',
      security: [{ oauth2: ['APPOINTMENTS_BUSINESS_SETTINGS_READ'] }],
    },
  })
  .get('/v2/bookings/team-member-booking-profiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListTeamMemberBookingProfilesQuery,
    response: { 200: 'ListTeamMemberBookingProfilesResponse' },
    detail: {
      tags: ['Bookings'],
      summary: 'ListTeamMemberBookingProfiles',
      description: 'Lists booking profiles for team members.',
      operationId: 'ListTeamMemberBookingProfiles',
      security: [{ oauth2: ['APPOINTMENTS_BUSINESS_SETTINGS_READ'] }],
    },
  })
  .get('/v2/bookings/team-member-booking-profiles/:team_member_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveTeamMemberBookingProfileParams,
    response: { 200: 'RetrieveTeamMemberBookingProfileResponse' },
    detail: {
      tags: ['Bookings'],
      summary: 'RetrieveTeamMemberBookingProfile',
      description: "Retrieves a team member's booking profile.",
      operationId: 'RetrieveTeamMemberBookingProfile',
      security: [{ oauth2: ['APPOINTMENTS_BUSINESS_SETTINGS_READ'] }],
    },
  })
  .get('/v2/bookings/:booking_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveBookingParams,
    response: { 200: 'RetrieveBookingResponse' },
    detail: {
      tags: ['Bookings'],
      summary: 'RetrieveBooking',
      description: 'Retrieves a booking.',
      operationId: 'RetrieveBooking',
      security: [{ oauth2: ['APPOINTMENTS_READ'] }],
    },
  })
  .put('/v2/bookings/:booking_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateBookingParams,
    body: 'UpdateBookingRequest',
    response: { 200: 'UpdateBookingResponse' },
    detail: {
      tags: ['Bookings'],
      summary: 'UpdateBooking',
      description: 'Updates a booking.',
      operationId: 'UpdateBooking',
      security: [{ oauth2: ['APPOINTMENTS_WRITE'] }],
    },
  })
  .post('/v2/bookings/:booking_id/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.CancelBookingParams,
    body: 'CancelBookingRequest',
    response: { 200: 'CancelBookingResponse' },
    detail: {
      tags: ['Bookings'],
      summary: 'CancelBooking',
      description: 'Cancels an existing booking.',
      operationId: 'CancelBooking',
      security: [{ oauth2: ['APPOINTMENTS_WRITE'] }],
    },
  })
  .get('/v2/cards', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListCardsQuery,
    response: { 200: 'ListCardsResponse' },
    detail: {
      tags: ['Cards'],
      summary: 'ListCards',
      description:
        'Retrieves a list of cards owned by the account making the request.\nA max of 25 cards will be returned.',
      operationId: 'ListCards',
      security: [{ oauth2: ['PAYMENTS_READ'] }],
    },
  })
  .post('/v2/cards', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateCardRequest',
    response: { 200: 'CreateCardResponse' },
    detail: {
      tags: ['Cards'],
      summary: 'CreateCard',
      description: 'Adds a card on file to an existing merchant.',
      operationId: 'CreateCard',
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
    },
  })
  .get('/v2/cards/:card_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveCardParams,
    response: { 200: 'RetrieveCardResponse' },
    detail: {
      tags: ['Cards'],
      summary: 'RetrieveCard',
      description: 'Retrieves details for a specific Card.',
      operationId: 'RetrieveCard',
      security: [{ oauth2: ['PAYMENTS_READ'] }],
    },
  })
  .post('/v2/cards/:card_id/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.DisableCardParams,
    response: { 200: 'DisableCardResponse' },
    detail: {
      tags: ['Cards'],
      summary: 'DisableCard',
      description:
        'Disables the card, preventing any further updates or charges.\nDisabling an already disabled card is allowed but has no effect.',
      operationId: 'DisableCard',
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
    },
  })
  .get('/v2/cash-drawers/shifts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListCashDrawerShiftsQuery,
    response: { 200: 'ListCashDrawerShiftsResponse' },
    detail: {
      tags: ['CashDrawers'],
      summary: 'ListCashDrawerShifts',
      description:
        'Provides the details for all of the cash drawer shifts for a location\nin a date range.',
      operationId: 'ListCashDrawerShifts',
      security: [{ oauth2: ['CASH_DRAWER_READ'] }],
    },
  })
  .get('/v2/cash-drawers/shifts/:shift_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveCashDrawerShiftParams,
    query: V2Model.RetrieveCashDrawerShiftQuery,
    response: { 200: 'RetrieveCashDrawerShiftResponse' },
    detail: {
      tags: ['CashDrawers'],
      summary: 'RetrieveCashDrawerShift',
      description:
        'Provides the summary details for a single cash drawer shift. See\n[ListCashDrawerShiftEvents](https://developer.squareup.com/reference/square_2021-08-18/cash-drawers-api/list-cash-drawer-shift-events) for a list of cash drawer shift events.',
      operationId: 'RetrieveCashDrawerShift',
      security: [{ oauth2: ['CASH_DRAWER_READ'] }],
    },
  })
  .get('/v2/cash-drawers/shifts/:shift_id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.ListCashDrawerShiftEventsParams,
    query: V2Model.ListCashDrawerShiftEventsQuery,
    response: { 200: 'ListCashDrawerShiftEventsResponse' },
    detail: {
      tags: ['CashDrawers'],
      summary: 'ListCashDrawerShiftEvents',
      description: 'Provides a paginated list of events for a single cash drawer shift.',
      operationId: 'ListCashDrawerShiftEvents',
      security: [{ oauth2: ['CASH_DRAWER_READ'] }],
    },
  })
  .post('/v2/catalog/batch-delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchDeleteCatalogObjectsRequest',
    response: { 200: 'BatchDeleteCatalogObjectsResponse' },
    detail: {
      tags: ['Catalog'],
      summary: 'BatchDeleteCatalogObjects',
      description:
        'Deletes a set of [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem)s based on the\nprovided list of target IDs and returns a set of successfully deleted IDs in\nthe response. Deletion is a cascading event such that all children of the\ntargeted object are also deleted. For example, deleting a CatalogItem will\nalso delete all of its [CatalogItemVariation](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItemVariation)\nchildren.\n\n`BatchDeleteCatalogObjects` succeeds even if only a portion of the targeted\nIDs can be deleted. The response will only include IDs that were\nactually deleted.',
      operationId: 'BatchDeleteCatalogObjects',
      security: [{ oauth2: ['ITEMS_WRITE'] }],
    },
  })
  .post('/v2/catalog/batch-retrieve', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchRetrieveCatalogObjectsRequest',
    response: { 200: 'BatchRetrieveCatalogObjectsResponse' },
    detail: {
      tags: ['Catalog'],
      summary: 'BatchRetrieveCatalogObjects',
      description:
        'Returns a set of objects based on the provided ID.\nEach [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem) returned in the set includes all of its\nchild information including: all of its\n[CatalogItemVariation](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItemVariation) objects, references to\nits [CatalogModifierList](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogModifierList) objects, and the ids of\nany [CatalogTax](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogTax) objects that apply to it.',
      operationId: 'BatchRetrieveCatalogObjects',
      security: [{ oauth2: ['ITEMS_READ'] }],
    },
  })
  .post('/v2/catalog/batch-upsert', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchUpsertCatalogObjectsRequest',
    response: { 200: 'BatchUpsertCatalogObjectsResponse' },
    detail: {
      tags: ['Catalog'],
      summary: 'BatchUpsertCatalogObjects',
      description:
        'Creates or updates up to 10,000 target objects based on the provided\nlist of objects. The target objects are grouped into batches and each batch is\ninserted/updated in an all-or-nothing manner. If an object within a batch is\nmalformed in some way, or violates a database constraint, the entire batch\ncontaining that item will be disregarded. However, other batches in the same\nrequest may still succeed. Each batch may contain up to 1,000 objects, and\nbatches will be processed in order as long as the total object count for the\nrequest (items, variations, modifier lists, discounts, and taxes) is no more\nthan 10,000.',
      operationId: 'BatchUpsertCatalogObjects',
      security: [{ oauth2: ['ITEMS_WRITE'] }],
    },
  })
  .get('/v2/catalog/info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CatalogInfoResponse' },
    detail: {
      tags: ['Catalog'],
      summary: 'CatalogInfo',
      description:
        'Retrieves information about the Square Catalog API, such as batch size\nlimits that can be used by the `BatchUpsertCatalogObjects` endpoint.',
      operationId: 'CatalogInfo',
      security: [{ oauth2: ['ITEMS_READ'] }],
    },
  })
  .get('/v2/catalog/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListCatalogQuery,
    response: { 200: 'ListCatalogResponse' },
    detail: {
      tags: ['Catalog'],
      summary: 'ListCatalog',
      description:
        'Returns a list of [CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject)s that includes\nall objects of a set of desired types (for example, all [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem)\nand [CatalogTax](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogTax) objects) in the catalog. The `types` parameter\nis specified as a comma-separated list of valid [CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject) types:\n`ITEM`, `ITEM_VARIATION`, `MODIFIER`, `MODIFIER_LIST`, `CATEGORY`, `DISCOUNT`, `TAX`, `IMAGE`.\n\n__Important:__ ListCatalog does not return deleted catalog items. To retrieve\ndeleted catalog items, use [SearchCatalogObjects](https://developer.squareup.com/reference/square_2021-08-18/catalog-api/search-catalog-objects)\nand set the `include_deleted_objects` attribute value to `true`.',
      operationId: 'ListCatalog',
      security: [{ oauth2: ['ITEMS_READ'] }],
    },
  })
  .post('/v2/catalog/object', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpsertCatalogObjectRequest',
    response: { 200: 'UpsertCatalogObjectResponse' },
    detail: {
      tags: ['Catalog'],
      summary: 'UpsertCatalogObject',
      description:
        'Creates or updates the target [CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject).',
      operationId: 'UpsertCatalogObject',
      security: [{ oauth2: ['ITEMS_WRITE'] }],
    },
  })
  .get('/v2/catalog/object/:object_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveCatalogObjectParams,
    query: V2Model.RetrieveCatalogObjectQuery,
    response: { 200: 'RetrieveCatalogObjectResponse' },
    detail: {
      tags: ['Catalog'],
      summary: 'RetrieveCatalogObject',
      description:
        'Returns a single [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem) as a\n[CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject) based on the provided ID. The returned\nobject includes all of the relevant [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem)\ninformation including: [CatalogItemVariation](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItemVariation)\nchildren, references to its\n[CatalogModifierList](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogModifierList) objects, and the ids of\nany [CatalogTax](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogTax) objects that apply to it.',
      operationId: 'RetrieveCatalogObject',
      security: [{ oauth2: ['ITEMS_READ'] }],
    },
  })
  .delete('/v2/catalog/object/:object_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteCatalogObjectParams,
    response: { 200: 'DeleteCatalogObjectResponse' },
    detail: {
      tags: ['Catalog'],
      summary: 'DeleteCatalogObject',
      description:
        'Deletes a single [CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject) based on the\nprovided ID and returns the set of successfully deleted IDs in the response.\nDeletion is a cascading event such that all children of the targeted object\nare also deleted. For example, deleting a [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem)\nwill also delete all of its\n[CatalogItemVariation](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItemVariation) children.',
      operationId: 'DeleteCatalogObject',
      security: [{ oauth2: ['ITEMS_WRITE'] }],
    },
  })
  .post('/v2/catalog/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchCatalogObjectsRequest',
    response: { 200: 'SearchCatalogObjectsResponse' },
    detail: {
      tags: ['Catalog'],
      summary: 'SearchCatalogObjects',
      description:
        'Searches for [CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject) of any type by matching supported search attribute values,\nexcluding custom attribute values on items or item variations, against one or more of the specified query expressions.\n\nThis (`SearchCatalogObjects`) endpoint differs from the [SearchCatalogItems](https://developer.squareup.com/reference/square_2021-08-18/catalog-api/search-catalog-items)\nendpoint in the following aspects:\n\n- `SearchCatalogItems` can only search for items or item variations, whereas `SearchCatalogObjects` can search for any type of catalog objects.\n- `SearchCatalogItems` supports the custom attribute query filters to return items or item variations that contain custom attribute values, where `SearchCatalogObjects` does not.\n- `SearchCatalogItems` does not support the `include_deleted_objects` filter to search for deleted items or item variations, whereas `SearchCatalogObjects` does.\n- The both endpoints have different call conventions, including the query filter formats.',
      operationId: 'SearchCatalogObjects',
      security: [{ oauth2: ['ITEMS_READ'] }],
    },
  })
  .post('/v2/catalog/search-catalog-items', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchCatalogItemsRequest',
    response: { 200: 'SearchCatalogItemsResponse' },
    detail: {
      tags: ['Catalog'],
      summary: 'SearchCatalogItems',
      description:
        'Searches for catalog items or item variations by matching supported search attribute values, including\ncustom attribute values, against one or more of the specified query expressions.\n\nThis (`SearchCatalogItems`) endpoint differs from the [SearchCatalogObjects](https://developer.squareup.com/reference/square_2021-08-18/catalog-api/search-catalog-objects)\nendpoint in the following aspects:\n\n- `SearchCatalogItems` can only search for items or item variations, whereas `SearchCatalogObjects` can search for any type of catalog objects.\n- `SearchCatalogItems` supports the custom attribute query filters to return items or item variations that contain custom attribute values, where `SearchCatalogObjects` does not.\n- `SearchCatalogItems` does not support the `include_deleted_objects` filter to search for deleted items or item variations, whereas `SearchCatalogObjects` does.\n- The both endpoints use different call conventions, including the query filter formats.',
      operationId: 'SearchCatalogItems',
      security: [{ oauth2: ['ITEMS_READ'] }],
    },
  })
  .post('/v2/catalog/update-item-modifier-lists', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateItemModifierListsRequest',
    response: { 200: 'UpdateItemModifierListsResponse' },
    detail: {
      tags: ['Catalog'],
      summary: 'UpdateItemModifierLists',
      description:
        'Updates the [CatalogModifierList](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogModifierList) objects\nthat apply to the targeted [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem) without having\nto perform an upsert on the entire item.',
      operationId: 'UpdateItemModifierLists',
      security: [{ oauth2: ['ITEMS_WRITE'] }],
    },
  })
  .post('/v2/catalog/update-item-taxes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateItemTaxesRequest',
    response: { 200: 'UpdateItemTaxesResponse' },
    detail: {
      tags: ['Catalog'],
      summary: 'UpdateItemTaxes',
      description:
        'Updates the [CatalogTax](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogTax) objects that apply to the\ntargeted [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem) without having to perform an\nupsert on the entire item.',
      operationId: 'UpdateItemTaxes',
      security: [{ oauth2: ['ITEMS_WRITE'] }],
    },
  })
  .get('/v2/customers', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListCustomersQuery,
    response: { 200: 'ListCustomersResponse' },
    detail: {
      tags: ['Customers'],
      summary: 'ListCustomers',
      description:
        'Lists customer profiles associated with a Square account.\n\nUnder normal operating conditions, newly created or updated customer profiles become available\nfor the listing operation in well under 30 seconds. Occasionally, propagation of the new or updated\nprofiles can take closer to one minute or longer, especially during network incidents and outages.',
      operationId: 'ListCustomers',
      security: [{ oauth2: ['CUSTOMERS_READ'] }],
    },
  })
  .post('/v2/customers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateCustomerRequest',
    response: { 200: 'CreateCustomerResponse' },
    detail: {
      tags: ['Customers'],
      summary: 'CreateCustomer',
      description:
        'Creates a new customer for a business.\n\nYou must provide at least one of the following values in your request to this\nendpoint:\n\n- `given_name`\n- `family_name`\n- `company_name`\n- `email_address`\n- `phone_number`',
      operationId: 'CreateCustomer',
      security: [{ oauth2: ['CUSTOMERS_WRITE'] }],
    },
  })
  .get('/v2/customers/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListCustomerGroupsQuery,
    response: { 200: 'ListCustomerGroupsResponse' },
    detail: {
      tags: ['CustomerGroups'],
      summary: 'ListCustomerGroups',
      description: 'Retrieves the list of customer groups of a business.',
      operationId: 'ListCustomerGroups',
      security: [{ oauth2: ['CUSTOMERS_READ'] }],
    },
  })
  .post('/v2/customers/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateCustomerGroupRequest',
    response: { 200: 'CreateCustomerGroupResponse' },
    detail: {
      tags: ['CustomerGroups'],
      summary: 'CreateCustomerGroup',
      description:
        'Creates a new customer group for a business.\n\nThe request must include the `name` value of the group.',
      operationId: 'CreateCustomerGroup',
      security: [{ oauth2: ['CUSTOMERS_WRITE'] }],
    },
  })
  .get('/v2/customers/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveCustomerGroupParams,
    response: { 200: 'RetrieveCustomerGroupResponse' },
    detail: {
      tags: ['CustomerGroups'],
      summary: 'RetrieveCustomerGroup',
      description: 'Retrieves a specific customer group as identified by the `group_id` value.',
      operationId: 'RetrieveCustomerGroup',
      security: [{ oauth2: ['CUSTOMERS_READ'] }],
    },
  })
  .put('/v2/customers/groups/:group_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateCustomerGroupParams,
    body: 'UpdateCustomerGroupRequest',
    response: { 200: 'UpdateCustomerGroupResponse' },
    detail: {
      tags: ['CustomerGroups'],
      summary: 'UpdateCustomerGroup',
      description: 'Updates a customer group as identified by the `group_id` value.',
      operationId: 'UpdateCustomerGroup',
      security: [{ oauth2: ['CUSTOMERS_WRITE', 'CUSTOMERS_READ'] }],
    },
  })
  .delete('/v2/customers/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteCustomerGroupParams,
    response: { 200: 'DeleteCustomerGroupResponse' },
    detail: {
      tags: ['CustomerGroups'],
      summary: 'DeleteCustomerGroup',
      description: 'Deletes a customer group as identified by the `group_id` value.',
      operationId: 'DeleteCustomerGroup',
      security: [{ oauth2: ['CUSTOMERS_WRITE'] }],
    },
  })
  .post('/v2/customers/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchCustomersRequest',
    response: { 200: 'SearchCustomersResponse' },
    detail: {
      tags: ['Customers'],
      summary: 'SearchCustomers',
      description:
        'Searches the customer profiles associated with a Square account using a supported query filter.\n\nCalling `SearchCustomers` without any explicit query filter returns all\ncustomer profiles ordered alphabetically based on `given_name` and\n`family_name`.\n\nUnder normal operating conditions, newly created or updated customer profiles become available\nfor the search operation in well under 30 seconds. Occasionally, propagation of the new or updated\nprofiles can take closer to one minute or longer, especially during network incidents and outages.',
      operationId: 'SearchCustomers',
      security: [{ oauth2: ['CUSTOMERS_READ'] }],
    },
  })
  .get('/v2/customers/segments', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListCustomerSegmentsQuery,
    response: { 200: 'ListCustomerSegmentsResponse' },
    detail: {
      tags: ['CustomerSegments'],
      summary: 'ListCustomerSegments',
      description: 'Retrieves the list of customer segments of a business.',
      operationId: 'ListCustomerSegments',
      security: [{ oauth2: ['CUSTOMERS_READ'] }],
    },
  })
  .get('/v2/customers/segments/:segment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveCustomerSegmentParams,
    response: { 200: 'RetrieveCustomerSegmentResponse' },
    detail: {
      tags: ['CustomerSegments'],
      summary: 'RetrieveCustomerSegment',
      description: 'Retrieves a specific customer segment as identified by the `segment_id` value.',
      operationId: 'RetrieveCustomerSegment',
      security: [{ oauth2: ['CUSTOMERS_READ'] }],
    },
  })
  .get('/v2/customers/:customer_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveCustomerParams,
    response: { 200: 'RetrieveCustomerResponse' },
    detail: {
      tags: ['Customers'],
      summary: 'RetrieveCustomer',
      description: 'Returns details for a single customer.',
      operationId: 'RetrieveCustomer',
      security: [{ oauth2: ['CUSTOMERS_READ'] }],
    },
  })
  .put('/v2/customers/:customer_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateCustomerParams,
    body: 'UpdateCustomerRequest',
    response: { 200: 'UpdateCustomerResponse' },
    detail: {
      tags: ['Customers'],
      summary: 'UpdateCustomer',
      description:
        'Updates a customer profile. To change an attribute, specify the new value. To remove an attribute, specify the value as an empty string or empty object.\n\nAs a best practice, you should include the `version` field in the request to enable [optimistic concurrency](https://developer.squareup.com/docs/working-with-apis/optimistic-concurrency) control. The value must be set to the current version of the customer profile.\n\nTo update a customer profile that was created by merging existing profiles, you must use the ID of the newly created profile.\n\nYou cannot use this endpoint to change cards on file. To make changes, use the [Cards API](https://developer.squareup.com/reference/square_2021-08-18/cards-api) or [Gift Cards API](https://developer.squareup.com/reference/square_2021-08-18/gift-cards-api).',
      operationId: 'UpdateCustomer',
      security: [{ oauth2: ['CUSTOMERS_WRITE'] }],
    },
  })
  .delete('/v2/customers/:customer_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteCustomerParams,
    query: V2Model.DeleteCustomerQuery,
    response: { 200: 'DeleteCustomerResponse' },
    detail: {
      tags: ['Customers'],
      summary: 'DeleteCustomer',
      description:
        'Deletes a customer profile from a business. This operation also unlinks any associated cards on file. \n\nAs a best practice, you should include the `version` field in the request to enable [optimistic concurrency](https://developer.squareup.com/docs/working-with-apis/optimistic-concurrency) control. The value must be set to the current version of the customer profile. \n\nTo delete a customer profile that was created by merging existing profiles, you must use the ID of the newly created profile.',
      operationId: 'DeleteCustomer',
      security: [{ oauth2: ['CUSTOMERS_WRITE'] }],
    },
  })
  .post('/v2/customers/:customer_id/cards', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.CreateCustomerCardParams,
    body: 'CreateCustomerCardRequest',
    response: { 200: 'CreateCustomerCardResponse' },
    detail: {
      tags: ['Customers'],
      summary: 'CreateCustomerCard',
      description:
        'Adds a card on file to an existing customer.\n\nAs with charges, calls to `CreateCustomerCard` are idempotent. Multiple\ncalls with the same card nonce return the same card record that was created\nwith the provided nonce during the _first_ call.',
      operationId: 'CreateCustomerCard',
      security: [{ oauth2: ['CUSTOMERS_WRITE'] }],
    },
  })
  .delete('/v2/customers/:customer_id/cards/:card_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteCustomerCardParams,
    response: { 200: 'DeleteCustomerCardResponse' },
    detail: {
      tags: ['Customers'],
      summary: 'DeleteCustomerCard',
      description: 'Removes a card on file from a customer.',
      operationId: 'DeleteCustomerCard',
      security: [{ oauth2: ['CUSTOMERS_WRITE'] }],
    },
  })
  .put('/v2/customers/:customer_id/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.AddGroupToCustomerParams,
    response: { 200: 'AddGroupToCustomerResponse' },
    detail: {
      tags: ['Customers'],
      summary: 'AddGroupToCustomer',
      description:
        'Adds a group membership to a customer.\n\nThe customer is identified by the `customer_id` value\nand the customer group is identified by the `group_id` value.',
      operationId: 'AddGroupToCustomer',
      security: [{ oauth2: ['CUSTOMERS_WRITE'] }],
    },
  })
  .delete('/v2/customers/:customer_id/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RemoveGroupFromCustomerParams,
    response: { 200: 'RemoveGroupFromCustomerResponse' },
    detail: {
      tags: ['Customers'],
      summary: 'RemoveGroupFromCustomer',
      description:
        'Removes a group membership from a customer.\n\nThe customer is identified by the `customer_id` value\nand the customer group is identified by the `group_id` value.',
      operationId: 'RemoveGroupFromCustomer',
      security: [{ oauth2: ['CUSTOMERS_WRITE'] }],
    },
  })
  .get('/v2/devices/codes', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListDeviceCodesQuery,
    response: { 200: 'ListDeviceCodesResponse' },
    detail: {
      tags: ['Devices'],
      summary: 'ListDeviceCodes',
      description: 'Lists all DeviceCodes associated with the merchant.',
      operationId: 'ListDeviceCodes',
      security: [{ oauth2: ['DEVICE_CREDENTIAL_MANAGEMENT'] }],
    },
  })
  .post('/v2/devices/codes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateDeviceCodeRequest',
    response: { 200: 'CreateDeviceCodeResponse' },
    detail: {
      tags: ['Devices'],
      summary: 'CreateDeviceCode',
      description:
        'Creates a DeviceCode that can be used to login to a Square Terminal device to enter the connected\nterminal mode.',
      operationId: 'CreateDeviceCode',
      security: [{ oauth2: ['DEVICE_CREDENTIAL_MANAGEMENT'] }],
    },
  })
  .get('/v2/devices/codes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetDeviceCodeParams,
    response: { 200: 'GetDeviceCodeResponse' },
    detail: {
      tags: ['Devices'],
      summary: 'GetDeviceCode',
      description: 'Retrieves DeviceCode with the associated ID.',
      operationId: 'GetDeviceCode',
      security: [{ oauth2: ['DEVICE_CREDENTIAL_MANAGEMENT'] }],
    },
  })
  .get('/v2/disputes', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListDisputesQuery,
    response: { 200: 'ListDisputesResponse' },
    detail: {
      tags: ['Disputes'],
      summary: 'ListDisputes',
      description: 'Returns a list of disputes associated with a particular account.',
      operationId: 'ListDisputes',
      security: [{ oauth2: ['DISPUTES_READ'] }],
    },
  })
  .get('/v2/disputes/:dispute_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveDisputeParams,
    response: { 200: 'RetrieveDisputeResponse' },
    detail: {
      tags: ['Disputes'],
      summary: 'RetrieveDispute',
      description: 'Returns details about a specific dispute.',
      operationId: 'RetrieveDispute',
      security: [{ oauth2: ['DISPUTES_READ'] }],
    },
  })
  .post('/v2/disputes/:dispute_id/accept', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.AcceptDisputeParams,
    response: { 200: 'AcceptDisputeResponse' },
    detail: {
      tags: ['Disputes'],
      summary: 'AcceptDispute',
      description:
        'Accepts the loss on a dispute. Square returns the disputed amount to the cardholder and\nupdates the dispute state to ACCEPTED.\n\nSquare debits the disputed amount from the seller’s Square account. If the Square account\ndoes not have sufficient funds, Square debits the associated bank account.',
      operationId: 'AcceptDispute',
      security: [{ oauth2: ['DISPUTES_WRITE'] }],
    },
  })
  .get('/v2/disputes/:dispute_id/evidence', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.ListDisputeEvidenceParams,
    query: V2Model.ListDisputeEvidenceQuery,
    response: { 200: 'ListDisputeEvidenceResponse' },
    detail: {
      tags: ['Disputes'],
      summary: 'ListDisputeEvidence',
      description: 'Returns a list of evidence associated with a dispute.',
      operationId: 'ListDisputeEvidence',
      security: [{ oauth2: ['DISPUTES_READ'] }],
    },
  })
  .post('/v2/disputes/:dispute_id/evidence-text', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.CreateDisputeEvidenceTextParams,
    body: 'CreateDisputeEvidenceTextRequest',
    response: { 200: 'CreateDisputeEvidenceTextResponse' },
    detail: {
      tags: ['Disputes'],
      summary: 'CreateDisputeEvidenceText',
      description: 'Uploads text to use as evidence for a dispute challenge.',
      operationId: 'CreateDisputeEvidenceText',
      security: [{ oauth2: ['DISPUTES_WRITE'] }],
    },
  })
  .get('/v2/disputes/:dispute_id/evidence/:evidence_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveDisputeEvidenceParams,
    response: { 200: 'RetrieveDisputeEvidenceResponse' },
    detail: {
      tags: ['Disputes'],
      summary: 'RetrieveDisputeEvidence',
      description:
        'Returns the evidence metadata specified by the evidence ID in the request URL path\n\nYou must maintain a copy of the evidence you upload if you want to reference it later. You cannot\ndownload the evidence after you upload it.',
      operationId: 'RetrieveDisputeEvidence',
      security: [{ oauth2: ['DISPUTES_READ'] }],
    },
  })
  .delete('/v2/disputes/:dispute_id/evidence/:evidence_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteDisputeEvidenceParams,
    response: { 200: 'DeleteDisputeEvidenceResponse' },
    detail: {
      tags: ['Disputes'],
      summary: 'DeleteDisputeEvidence',
      description:
        'Removes specified evidence from a dispute.\n\nSquare does not send the bank any evidence that is removed. Also, you cannot remove evidence after\nsubmitting it to the bank using [SubmitEvidence](https://developer.squareup.com/reference/square_2021-08-18/disputes-api/submit-evidence).',
      operationId: 'DeleteDisputeEvidence',
      security: [{ oauth2: ['DISPUTES_WRITE'] }],
    },
  })
  .post('/v2/disputes/:dispute_id/submit-evidence', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.SubmitEvidenceParams,
    response: { 200: 'SubmitEvidenceResponse' },
    detail: {
      tags: ['Disputes'],
      summary: 'SubmitEvidence',
      description:
        "Submits evidence to the cardholder's bank.\n\nBefore submitting evidence, Square compiles all available evidence. This includes evidence uploaded\nusing the [CreateDisputeEvidenceFile](https://developer.squareup.com/reference/square_2021-08-18/disputes-api/create-dispute-evidence-file) and\n[CreateDisputeEvidenceText](https://developer.squareup.com/reference/square_2021-08-18/disputes-api/create-dispute-evidence-text) endpoints and\nevidence automatically provided by Square, when available.",
      operationId: 'SubmitEvidence',
      security: [{ oauth2: ['DISPUTES_WRITE'] }],
    },
  })
  .get('/v2/employees', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getV2EmployeesQuery,
    response: { 200: 'ListEmployeesResponse' },
    detail: {
      tags: ['Employees'],
      summary: 'ListEmployees',
      operationId: 'getV2Employees',
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
    },
  })
  .get('/v2/employees/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2EmployeesByIdParams,
    response: { 200: 'RetrieveEmployeeResponse' },
    detail: {
      tags: ['Employees'],
      summary: 'RetrieveEmployee',
      operationId: 'getV2EmployeesById',
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
    },
  })
  .get('/v2/gift-cards', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListGiftCardsQuery,
    response: { 200: 'ListGiftCardsResponse' },
    detail: {
      tags: ['GiftCards'],
      summary: 'ListGiftCards',
      description:
        'Lists all gift cards. You can specify optional filters to retrieve \na subset of the gift cards.',
      operationId: 'ListGiftCards',
      security: [{ oauth2: ['GIFTCARDS_READ'] }],
    },
  })
  .post('/v2/gift-cards', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateGiftCardRequest',
    response: { 200: 'CreateGiftCardResponse' },
    detail: {
      tags: ['GiftCards'],
      summary: 'CreateGiftCard',
      description:
        'Creates a digital gift card or registers a physical (plastic) gift card. You must activate the gift card before \nit can be used for payment. For more information, see \n[Selling gift cards](https://developer.squareup.com/docs/gift-cards/using-gift-cards-api#selling-square-gift-cards).',
      operationId: 'CreateGiftCard',
      security: [{ oauth2: ['GIFTCARDS_WRITE'] }],
    },
  })
  .get('/v2/gift-cards/activities', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListGiftCardActivitiesQuery,
    response: { 200: 'ListGiftCardActivitiesResponse' },
    detail: {
      tags: ['GiftCardActivities'],
      summary: 'ListGiftCardActivities',
      description:
        "Lists gift card activities. By default, you get gift card activities for all\ngift cards in the seller's account. You can optionally specify query parameters to\nfilter the list. For example, you can get a list of gift card activities for a gift card,\nfor all gift cards in a specific region, or for activities within a time window.",
      operationId: 'ListGiftCardActivities',
      security: [{ oauth2: ['GIFTCARDS_READ'] }],
    },
  })
  .post('/v2/gift-cards/activities', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateGiftCardActivityRequest',
    response: { 200: 'CreateGiftCardActivityResponse' },
    detail: {
      tags: ['GiftCardActivities'],
      summary: 'CreateGiftCardActivity',
      description:
        'Creates a gift card activity. For more information, see \n[GiftCardActivity](https://developer.squareup.com/docs/gift-cards/using-gift-cards-api#giftcardactivity) and \n[Using activated gift cards](https://developer.squareup.com/docs/gift-cards/using-gift-cards-api#using-activated-gift-cards).',
      operationId: 'CreateGiftCardActivity',
      security: [{ oauth2: ['GIFTCARDS_WRITE'] }],
    },
  })
  .post('/v2/gift-cards/from-gan', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RetrieveGiftCardFromGANRequest',
    response: { 200: 'RetrieveGiftCardFromGANResponse' },
    detail: {
      tags: ['GiftCards'],
      summary: 'RetrieveGiftCardFromGAN',
      description: 'Retrieves a gift card using the gift card account number (GAN).',
      operationId: 'RetrieveGiftCardFromGAN',
      security: [{ oauth2: ['GIFTCARDS_READ'] }],
    },
  })
  .post('/v2/gift-cards/from-nonce', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RetrieveGiftCardFromNonceRequest',
    response: { 200: 'RetrieveGiftCardFromNonceResponse' },
    detail: {
      tags: ['GiftCards'],
      summary: 'RetrieveGiftCardFromNonce',
      description:
        'Retrieves a gift card using a nonce (a secure token) that represents the gift card.',
      operationId: 'RetrieveGiftCardFromNonce',
      security: [{ oauth2: ['GIFTCARDS_READ'] }],
    },
  })
  .post('/v2/gift-cards/:gift_card_id/link-customer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.LinkCustomerToGiftCardParams,
    body: 'LinkCustomerToGiftCardRequest',
    response: { 200: 'LinkCustomerToGiftCardResponse' },
    detail: {
      tags: ['GiftCards'],
      summary: 'LinkCustomerToGiftCard',
      description: 'Links a customer to a gift card',
      operationId: 'LinkCustomerToGiftCard',
      security: [{ oauth2: ['GIFTCARDS_WRITE'] }],
    },
  })
  .post('/v2/gift-cards/:gift_card_id/unlink-customer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UnlinkCustomerFromGiftCardParams,
    body: 'UnlinkCustomerFromGiftCardRequest',
    response: { 200: 'UnlinkCustomerFromGiftCardResponse' },
    detail: {
      tags: ['GiftCards'],
      summary: 'UnlinkCustomerFromGiftCard',
      description: 'Unlinks a customer from a gift card',
      operationId: 'UnlinkCustomerFromGiftCard',
      security: [{ oauth2: ['GIFTCARDS_WRITE'] }],
    },
  })
  .get('/v2/gift-cards/:gift_card_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveGiftCardParams,
    response: { 200: 'RetrieveGiftCardResponse' },
    detail: {
      tags: ['GiftCards'],
      summary: 'RetrieveGiftCard',
      description: 'Retrieves a gift card using its ID.',
      operationId: 'RetrieveGiftCard',
      security: [{ oauth2: ['GIFTCARDS_READ'] }],
    },
  })
  .get('/v2/inventory/adjustment/:adjustment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeprecatedRetrieveInventoryAdjustmentParams,
    response: { 200: 'RetrieveInventoryAdjustmentResponse' },
    detail: {
      tags: ['Inventory'],
      summary: 'DeprecatedRetrieveInventoryAdjustment',
      description:
        'Deprecated version of [RetrieveInventoryAdjustment](https://developer.squareup.com/reference/square_2021-08-18/inventory-api/retrieve-inventory-adjustment) after the endpoint URL \nis updated to conform to the standard convention.',
      operationId: 'DeprecatedRetrieveInventoryAdjustment',
      security: [{ oauth2: ['INVENTORY_READ'] }],
    },
  })
  .get('/v2/inventory/adjustments/:adjustment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveInventoryAdjustmentParams,
    response: { 200: 'RetrieveInventoryAdjustmentResponse' },
    detail: {
      tags: ['Inventory'],
      summary: 'RetrieveInventoryAdjustment',
      description:
        'Returns the [InventoryAdjustment](https://developer.squareup.com/reference/square_2021-08-18/objects/InventoryAdjustment) object\nwith the provided `adjustment_id`.',
      operationId: 'RetrieveInventoryAdjustment',
      security: [{ oauth2: ['INVENTORY_READ'] }],
    },
  })
  .post('/v2/inventory/batch-change', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchChangeInventoryRequest',
    response: { 200: 'BatchChangeInventoryResponse' },
    detail: {
      tags: ['Inventory'],
      summary: 'DeprecatedBatchChangeInventory',
      description:
        'Deprecated version of [BatchChangeInventory](https://developer.squareup.com/reference/square_2021-08-18/inventory-api/batch-change-inventory) after the endpoint URL \nis updated to conform to the standard convention.',
      operationId: 'DeprecatedBatchChangeInventory',
      security: [{ oauth2: ['INVENTORY_WRITE'] }],
    },
  })
  .post('/v2/inventory/batch-retrieve-changes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchRetrieveInventoryChangesRequest',
    response: { 200: 'BatchRetrieveInventoryChangesResponse' },
    detail: {
      tags: ['Inventory'],
      summary: 'DeprecatedBatchRetrieveInventoryChanges',
      description:
        'Deprecated version of [BatchRetrieveInventoryChanges](https://developer.squareup.com/reference/square_2021-08-18/inventory-api/batch-retrieve-inventory-changes) after the endpoint URL \nis updated to conform to the standard convention.',
      operationId: 'DeprecatedBatchRetrieveInventoryChanges',
      security: [{ oauth2: ['INVENTORY_READ'] }],
    },
  })
  .post('/v2/inventory/batch-retrieve-counts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchRetrieveInventoryCountsRequest',
    response: { 200: 'BatchRetrieveInventoryCountsResponse' },
    detail: {
      tags: ['Inventory'],
      summary: 'DeprecatedBatchRetrieveInventoryCounts',
      description:
        'Deprecated version of [BatchRetrieveInventoryCounts](https://developer.squareup.com/reference/square_2021-08-18/inventory-api/batch-retrieve-inventory-counts) after the endpoint URL \nis updated to conform to the standard convention.',
      operationId: 'DeprecatedBatchRetrieveInventoryCounts',
      security: [{ oauth2: ['INVENTORY_READ'] }],
    },
  })
  .post('/v2/inventory/changes/batch-create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchChangeInventoryRequest',
    response: { 200: 'BatchChangeInventoryResponse' },
    detail: {
      tags: ['Inventory'],
      summary: 'BatchChangeInventory',
      description:
        'Applies adjustments and counts to the provided item quantities.\n\nOn success: returns the current calculated counts for all objects\nreferenced in the request.\nOn failure: returns a list of related errors.',
      operationId: 'BatchChangeInventory',
      security: [{ oauth2: ['INVENTORY_WRITE'] }],
    },
  })
  .post('/v2/inventory/changes/batch-retrieve', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchRetrieveInventoryChangesRequest',
    response: { 200: 'BatchRetrieveInventoryChangesResponse' },
    detail: {
      tags: ['Inventory'],
      summary: 'BatchRetrieveInventoryChanges',
      description:
        'Returns historical physical counts and adjustments based on the\nprovided filter criteria.\n\nResults are paginated and sorted in ascending order according their\n`occurred_at` timestamp (oldest first).\n\nBatchRetrieveInventoryChanges is a catch-all query endpoint for queries\nthat cannot be handled by other, simpler endpoints.',
      operationId: 'BatchRetrieveInventoryChanges',
      security: [{ oauth2: ['INVENTORY_READ'] }],
    },
  })
  .post('/v2/inventory/counts/batch-retrieve', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchRetrieveInventoryCountsRequest',
    response: { 200: 'BatchRetrieveInventoryCountsResponse' },
    detail: {
      tags: ['Inventory'],
      summary: 'BatchRetrieveInventoryCounts',
      description:
        'Returns current counts for the provided\n[CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject)s at the requested\n[Location](https://developer.squareup.com/reference/square_2021-08-18/objects/Location)s.\n\nResults are paginated and sorted in descending order according to their\n`calculated_at` timestamp (newest first).\n\nWhen `updated_after` is specified, only counts that have changed since that\ntime (based on the server timestamp for the most recent change) are\nreturned. This allows clients to perform a "sync" operation, for example\nin response to receiving a Webhook notification.',
      operationId: 'BatchRetrieveInventoryCounts',
      security: [{ oauth2: ['INVENTORY_READ'] }],
    },
  })
  .get('/v2/inventory/physical-count/:physical_count_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeprecatedRetrieveInventoryPhysicalCountParams,
    response: { 200: 'RetrieveInventoryPhysicalCountResponse' },
    detail: {
      tags: ['Inventory'],
      summary: 'DeprecatedRetrieveInventoryPhysicalCount',
      description:
        'Deprecated version of [RetrieveInventoryPhysicalCount](https://developer.squareup.com/reference/square_2021-08-18/inventory-api/retrieve-inventory-physical-count) after the endpoint URL \nis updated to conform to the standard convention.',
      operationId: 'DeprecatedRetrieveInventoryPhysicalCount',
      security: [{ oauth2: ['INVENTORY_READ'] }],
    },
  })
  .get('/v2/inventory/physical-counts/:physical_count_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveInventoryPhysicalCountParams,
    response: { 200: 'RetrieveInventoryPhysicalCountResponse' },
    detail: {
      tags: ['Inventory'],
      summary: 'RetrieveInventoryPhysicalCount',
      description:
        'Returns the [InventoryPhysicalCount](https://developer.squareup.com/reference/square_2021-08-18/objects/InventoryPhysicalCount)\nobject with the provided `physical_count_id`.',
      operationId: 'RetrieveInventoryPhysicalCount',
      security: [{ oauth2: ['INVENTORY_READ'] }],
    },
  })
  .get('/v2/inventory/transfers/:transfer_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveInventoryTransferParams,
    response: { 200: 'RetrieveInventoryTransferResponse' },
    detail: {
      tags: ['Inventory'],
      summary: 'RetrieveInventoryTransfer',
      description:
        'Returns the [InventoryTransfer](https://developer.squareup.com/reference/square_2021-08-18/objects/InventoryTransfer) object\nwith the provided `transfer_id`.',
      operationId: 'RetrieveInventoryTransfer',
      security: [{ oauth2: ['INVENTORY_READ'] }],
    },
  })
  .get('/v2/inventory/:catalog_object_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveInventoryCountParams,
    query: V2Model.RetrieveInventoryCountQuery,
    response: { 200: 'RetrieveInventoryCountResponse' },
    detail: {
      tags: ['Inventory'],
      summary: 'RetrieveInventoryCount',
      description:
        'Retrieves the current calculated stock count for a given\n[CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject) at a given set of\n[Location](https://developer.squareup.com/reference/square_2021-08-18/objects/Location)s. Responses are paginated and unsorted.\nFor more sophisticated queries, use a batch endpoint.',
      operationId: 'RetrieveInventoryCount',
      security: [{ oauth2: ['INVENTORY_READ'] }],
    },
  })
  .get('/v2/inventory/:catalog_object_id/changes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveInventoryChangesParams,
    query: V2Model.RetrieveInventoryChangesQuery,
    response: { 200: 'RetrieveInventoryChangesResponse' },
    detail: {
      tags: ['Inventory'],
      summary: 'RetrieveInventoryChanges',
      description:
        'Returns a set of physical counts and inventory adjustments for the\nprovided [CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject) at the requested\n[Location](https://developer.squareup.com/reference/square_2021-08-18/objects/Location)s. \n\nYou can achieve the same result by calling [BatchRetrieveInventoryChanges](https://developer.squareup.com/reference/square_2021-08-18/inventory-api/batch-retrieve-inventory-changes) \nand having the `catalog_object_ids` list contain a single element of the `CatalogObject` ID.\n\nResults are paginated and sorted in descending order according to their\n`occurred_at` timestamp (newest first).\n\nThere are no limits on how far back the caller can page. This endpoint can be \nused to display recent changes for a specific item. For more\nsophisticated queries, use a batch endpoint.',
      operationId: 'RetrieveInventoryChanges',
      security: [{ oauth2: ['INVENTORY_READ'] }],
    },
  })
  .get('/v2/invoices', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListInvoicesQuery,
    response: { 200: 'ListInvoicesResponse' },
    detail: {
      tags: ['Invoices'],
      summary: 'ListInvoices',
      description:
        'Returns a list of invoices for a given location. The response \nis paginated. If truncated, the response includes a `cursor` that you    \nuse in a subsequent request to retrieve the next set of invoices.',
      operationId: 'ListInvoices',
      security: [{ oauth2: ['INVOICES_READ'] }],
    },
  })
  .post('/v2/invoices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateInvoiceRequest',
    response: { 200: 'CreateInvoiceResponse' },
    detail: {
      tags: ['Invoices'],
      summary: 'CreateInvoice',
      description:
        "Creates a draft [invoice](https://developer.squareup.com/reference/square_2021-08-18/objects/Invoice) \nfor an order created using the Orders API.\n\nA draft invoice remains in your account and no action is taken. \nYou must publish the invoice before Square can process it (send it to the customer's email address or charge the customer’s card on file).",
      operationId: 'CreateInvoice',
      security: [{ oauth2: ['ORDERS_WRITE', 'INVOICES_WRITE'] }],
    },
  })
  .post('/v2/invoices/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchInvoicesRequest',
    response: { 200: 'SearchInvoicesResponse' },
    detail: {
      tags: ['Invoices'],
      summary: 'SearchInvoices',
      description:
        'Searches for invoices from a location specified in \nthe filter. You can optionally specify customers in the filter for whom to \nretrieve invoices. In the current implementation, you can only specify one location and \noptionally one customer.\n\nThe response is paginated. If truncated, the response includes a `cursor` \nthat you use in a subsequent request to retrieve the next set of invoices.',
      operationId: 'SearchInvoices',
      security: [{ oauth2: ['INVOICES_READ'] }],
    },
  })
  .get('/v2/invoices/:invoice_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetInvoiceParams,
    response: { 200: 'GetInvoiceResponse' },
    detail: {
      tags: ['Invoices'],
      summary: 'GetInvoice',
      description: 'Retrieves an invoice by invoice ID.',
      operationId: 'GetInvoice',
      security: [{ oauth2: ['INVOICES_READ'] }],
    },
  })
  .put('/v2/invoices/:invoice_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateInvoiceParams,
    body: 'UpdateInvoiceRequest',
    response: { 200: 'UpdateInvoiceResponse' },
    detail: {
      tags: ['Invoices'],
      summary: 'UpdateInvoice',
      description:
        'Updates an invoice by modifying fields, clearing fields, or both. For most updates, you can use a sparse \n`Invoice` object to add fields or change values and use the `fields_to_clear` field to specify fields to clear. \nHowever, some restrictions apply. For example, you cannot change the `order_id` or `location_id` field and you \nmust provide the complete `custom_fields` list to update a custom field. Published invoices have additional restrictions.',
      operationId: 'UpdateInvoice',
      security: [{ oauth2: ['ORDERS_WRITE', 'INVOICES_WRITE'] }],
    },
  })
  .delete('/v2/invoices/:invoice_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteInvoiceParams,
    query: V2Model.DeleteInvoiceQuery,
    response: { 200: 'DeleteInvoiceResponse' },
    detail: {
      tags: ['Invoices'],
      summary: 'DeleteInvoice',
      description:
        'Deletes the specified invoice. When an invoice is deleted, the \nassociated order status changes to CANCELED. You can only delete a draft \ninvoice (you cannot delete a published invoice, including one that is scheduled for processing).',
      operationId: 'DeleteInvoice',
      security: [{ oauth2: ['ORDERS_WRITE', 'INVOICES_WRITE'] }],
    },
  })
  .post('/v2/invoices/:invoice_id/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.CancelInvoiceParams,
    body: 'CancelInvoiceRequest',
    response: { 200: 'CancelInvoiceResponse' },
    detail: {
      tags: ['Invoices'],
      summary: 'CancelInvoice',
      description:
        'Cancels an invoice. The seller cannot collect payments for \nthe canceled invoice.\n\nYou cannot cancel an invoice in the `DRAFT` state or in a terminal state: `PAID`, `REFUNDED`, `CANCELED`, or `FAILED`.',
      operationId: 'CancelInvoice',
      security: [{ oauth2: ['ORDERS_WRITE', 'INVOICES_WRITE'] }],
    },
  })
  .post('/v2/invoices/:invoice_id/publish', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.PublishInvoiceParams,
    body: 'PublishInvoiceRequest',
    response: { 200: 'PublishInvoiceResponse' },
    detail: {
      tags: ['Invoices'],
      summary: 'PublishInvoice',
      description:
        "Publishes the specified draft invoice. \n\nAfter an invoice is published, Square \nfollows up based on the invoice configuration. For example, Square \nsends the invoice to the customer's email address, charges the customer's card on file, or does \nnothing. Square also makes the invoice available on a Square-hosted invoice page. \n\nThe invoice `status` also changes from `DRAFT` to a status \nbased on the invoice configuration. For example, the status changes to `UNPAID` if \nSquare emails the invoice or `PARTIALLY_PAID` if Square charge a card on file for a portion of the \ninvoice amount.",
      operationId: 'PublishInvoice',
      security: [{ oauth2: ['ORDERS_WRITE', 'INVOICES_WRITE'] }],
    },
  })
  .get('/v2/labor/break-types', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListBreakTypesQuery,
    response: { 200: 'ListBreakTypesResponse' },
    detail: {
      tags: ['Labor'],
      summary: 'ListBreakTypes',
      description: 'Returns a paginated list of `BreakType` instances for a business.',
      operationId: 'ListBreakTypes',
      security: [{ oauth2: ['TIMECARDS_SETTINGS_READ'] }],
    },
  })
  .post('/v2/labor/break-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateBreakTypeRequest',
    response: { 200: 'CreateBreakTypeResponse' },
    detail: {
      tags: ['Labor'],
      summary: 'CreateBreakType',
      description:
        'Creates a new `BreakType`.\n\nA `BreakType` is a template for creating `Break` objects.\nYou must provide the following values in your request to this\nendpoint:\n\n- `location_id`\n- `break_name`\n- `expected_duration`\n- `is_paid`\n\nYou can only have three `BreakType` instances per location. If you attempt to add a fourth\n`BreakType` for a location, an `INVALID_REQUEST_ERROR` "Exceeded limit of 3 breaks per location."\nis returned.',
      operationId: 'CreateBreakType',
      security: [{ oauth2: ['TIMECARDS_SETTINGS_WRITE'] }],
    },
  })
  .get('/v2/labor/break-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetBreakTypeParams,
    response: { 200: 'GetBreakTypeResponse' },
    detail: {
      tags: ['Labor'],
      summary: 'GetBreakType',
      description: 'Returns a single `BreakType` specified by `id`.',
      operationId: 'GetBreakType',
      security: [{ oauth2: ['TIMECARDS_SETTINGS_READ'] }],
    },
  })
  .put('/v2/labor/break-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateBreakTypeParams,
    body: 'UpdateBreakTypeRequest',
    response: { 200: 'UpdateBreakTypeResponse' },
    detail: {
      tags: ['Labor'],
      summary: 'UpdateBreakType',
      description: 'Updates an existing `BreakType`.',
      operationId: 'UpdateBreakType',
      security: [{ oauth2: ['TIMECARDS_SETTINGS_WRITE', 'TIMECARDS_SETTINGS_READ'] }],
    },
  })
  .delete('/v2/labor/break-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteBreakTypeParams,
    response: { 200: 'DeleteBreakTypeResponse' },
    detail: {
      tags: ['Labor'],
      summary: 'DeleteBreakType',
      description:
        'Deletes an existing `BreakType`.\n\nA `BreakType` can be deleted even if it is referenced from a `Shift`.',
      operationId: 'DeleteBreakType',
      security: [{ oauth2: ['TIMECARDS_SETTINGS_WRITE'] }],
    },
  })
  .get('/v2/labor/employee-wages', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListEmployeeWagesQuery,
    response: { 200: 'ListEmployeeWagesResponse' },
    detail: {
      tags: ['Labor'],
      summary: 'ListEmployeeWages',
      description: 'Returns a paginated list of `EmployeeWage` instances for a business.',
      operationId: 'ListEmployeeWages',
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
    },
  })
  .get('/v2/labor/employee-wages/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetEmployeeWageParams,
    response: { 200: 'GetEmployeeWageResponse' },
    detail: {
      tags: ['Labor'],
      summary: 'GetEmployeeWage',
      description: 'Returns a single `EmployeeWage` specified by `id`.',
      operationId: 'GetEmployeeWage',
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
    },
  })
  .post('/v2/labor/shifts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateShiftRequest',
    response: { 200: 'CreateShiftResponse' },
    detail: {
      tags: ['Labor'],
      summary: 'CreateShift',
      description:
        'Creates a new `Shift`.\n\nA `Shift` represents a complete workday for a single employee.\nYou must provide the following values in your request to this\nendpoint:\n\n- `location_id`\n- `employee_id`\n- `start_at`\n\nAn attempt to create a new `Shift` can result in a `BAD_REQUEST` error when:\n- The `status` of the new `Shift` is `OPEN` and the employee has another\nshift with an `OPEN` status.\n- The `start_at` date is in the future.\n- The `start_at` or `end_at` date overlaps another shift for the same employee.\n- The `Break` instances are set in the request and a break `start_at`\nis before the `Shift.start_at`, a break `end_at` is after\nthe `Shift.end_at`, or both.',
      operationId: 'CreateShift',
      security: [{ oauth2: ['TIMECARDS_WRITE'] }],
    },
  })
  .post('/v2/labor/shifts/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchShiftsRequest',
    response: { 200: 'SearchShiftsResponse' },
    detail: {
      tags: ['Labor'],
      summary: 'SearchShifts',
      description:
        'Returns a paginated list of `Shift` records for a business.\nThe list to be returned can be filtered by:\n- Location IDs.\n- Employee IDs.\n- Shift status (`OPEN` and `CLOSED`).\n- Shift start.\n- Shift end.\n- Workday details.\n\nThe list can be sorted by:\n- `start_at`.\n- `end_at`.\n- `created_at`.\n- `updated_at`.',
      operationId: 'SearchShifts',
      security: [{ oauth2: ['TIMECARDS_READ'] }],
    },
  })
  .get('/v2/labor/shifts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetShiftParams,
    response: { 200: 'GetShiftResponse' },
    detail: {
      tags: ['Labor'],
      summary: 'GetShift',
      description: 'Returns a single `Shift` specified by `id`.',
      operationId: 'GetShift',
      security: [{ oauth2: ['TIMECARDS_READ'] }],
    },
  })
  .put('/v2/labor/shifts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateShiftParams,
    body: 'UpdateShiftRequest',
    response: { 200: 'UpdateShiftResponse' },
    detail: {
      tags: ['Labor'],
      summary: 'UpdateShift',
      description:
        'Updates an existing `Shift`.\n\nWhen adding a `Break` to a `Shift`, any earlier `Break` instances in the `Shift` have\nthe `end_at` property set to a valid RFC-3339 datetime string.\n\nWhen closing a `Shift`, all `Break` instances in the `Shift` must be complete with `end_at`\nset on each `Break`.',
      operationId: 'UpdateShift',
      security: [{ oauth2: ['TIMECARDS_WRITE', 'TIMECARDS_READ'] }],
    },
  })
  .delete('/v2/labor/shifts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteShiftParams,
    response: { 200: 'DeleteShiftResponse' },
    detail: {
      tags: ['Labor'],
      summary: 'DeleteShift',
      description: 'Deletes a `Shift`.',
      operationId: 'DeleteShift',
      security: [{ oauth2: ['TIMECARDS_WRITE'] }],
    },
  })
  .get('/v2/labor/team-member-wages', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListTeamMemberWagesQuery,
    response: { 200: 'ListTeamMemberWagesResponse' },
    detail: {
      tags: ['Labor'],
      summary: 'ListTeamMemberWages',
      description: 'Returns a paginated list of `TeamMemberWage` instances for a business.',
      operationId: 'ListTeamMemberWages',
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
    },
  })
  .get('/v2/labor/team-member-wages/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetTeamMemberWageParams,
    response: { 200: 'GetTeamMemberWageResponse' },
    detail: {
      tags: ['Labor'],
      summary: 'GetTeamMemberWage',
      description: 'Returns a single `TeamMemberWage` specified by `id `.',
      operationId: 'GetTeamMemberWage',
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
    },
  })
  .get('/v2/labor/workweek-configs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListWorkweekConfigsQuery,
    response: { 200: 'ListWorkweekConfigsResponse' },
    detail: {
      tags: ['Labor'],
      summary: 'ListWorkweekConfigs',
      description: 'Returns a list of `WorkweekConfig` instances for a business.',
      operationId: 'ListWorkweekConfigs',
      security: [{ oauth2: ['TIMECARDS_SETTINGS_READ'] }],
    },
  })
  .put('/v2/labor/workweek-configs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateWorkweekConfigParams,
    body: 'UpdateWorkweekConfigRequest',
    response: { 200: 'UpdateWorkweekConfigResponse' },
    detail: {
      tags: ['Labor'],
      summary: 'UpdateWorkweekConfig',
      description: 'Updates a `WorkweekConfig`.',
      operationId: 'UpdateWorkweekConfig',
      security: [{ oauth2: ['TIMECARDS_SETTINGS_WRITE', 'TIMECARDS_SETTINGS_READ'] }],
    },
  })
  .get('/v2/locations', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['Locations'],
      summary: 'ListLocations',
      description:
        'Provides information of all locations of a business.\n\nMany Square API endpoints require a `location_id` parameter.\nThe `id` field of the [`Location`](https://developer.squareup.com/reference/square_2021-08-18/objects/Location) objects returned by this\nendpoint correspond to that `location_id` parameter.',
      operationId: 'ListLocations',
      security: [{ oauth2: ['MERCHANT_PROFILE_READ'] }],
    },
  })
  .post('/v2/locations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateLocationRequest',
    response: { 200: 'CreateLocationResponse' },
    detail: {
      tags: ['Locations'],
      summary: 'CreateLocation',
      description: 'Creates a location.',
      operationId: 'CreateLocation',
      security: [{ oauth2: ['MERCHANT_PROFILE_WRITE'] }],
    },
  })
  .get('/v2/locations/:location_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveLocationParams,
    response: { 200: 'RetrieveLocationResponse' },
    detail: {
      tags: ['Locations'],
      summary: 'RetrieveLocation',
      description:
        'Retrieves details of a location. You can specify "main" \nas the location ID to retrieve details of the \nmain location.',
      operationId: 'RetrieveLocation',
      security: [{ oauth2: ['MERCHANT_PROFILE_READ'] }],
    },
  })
  .put('/v2/locations/:location_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateLocationParams,
    body: 'UpdateLocationRequest',
    response: { 200: 'UpdateLocationResponse' },
    detail: {
      tags: ['Locations'],
      summary: 'UpdateLocation',
      description: 'Updates a location.',
      operationId: 'UpdateLocation',
      security: [{ oauth2: ['MERCHANT_PROFILE_WRITE'] }],
    },
  })
  .post('/v2/locations/:location_id/checkouts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.CreateCheckoutParams,
    body: 'CreateCheckoutRequest',
    response: { 200: 'CreateCheckoutResponse' },
    detail: {
      tags: ['Checkout'],
      summary: 'CreateCheckout',
      description:
        'Links a `checkoutId` to a `checkout_page_url` that customers are\ndirected to in order to provide their payment information using a\npayment processing workflow hosted on connect.squareup.com.',
      operationId: 'CreateCheckout',
      security: [{ oauth2: ['PAYMENTS_WRITE', 'ORDERS_WRITE'] }],
    },
  })
  .get('/v2/locations/:location_id/refunds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2LocationsByLocation_idRefundsParams,
    query: V2Model.getV2LocationsByLocation_idRefundsQuery,
    response: { 200: 'ListRefundsResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'ListRefunds',
      description:
        "Lists refunds for one of a business's locations.\n\nIn addition to full or partial tender refunds processed through Square APIs,\nrefunds may result from itemized returns or exchanges through Square's\nPoint of Sale applications.\n\nRefunds with a `status` of `PENDING` are not currently included in this\nendpoint's response.\n\nMax results per [page](https://developer.squareup.com/docs/working-with-apis/pagination): 50",
      operationId: 'getV2LocationsByLocation_idRefunds',
      security: [{ oauth2: ['PAYMENTS_READ'] }],
    },
  })
  .get('/v2/locations/:location_id/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.ListTransactionsParams,
    query: V2Model.ListTransactionsQuery,
    response: { 200: 'ListTransactionsResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'ListTransactions',
      description:
        'Lists transactions for a particular location.\n\nTransactions include payment information from sales and exchanges and refund\ninformation from returns and exchanges.\n\nMax results per [page](https://developer.squareup.com/docs/working-with-apis/pagination): 50',
      operationId: 'ListTransactions',
      security: [{ oauth2: ['PAYMENTS_READ'] }],
    },
  })
  .post('/v2/locations/:location_id/transactions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.ChargeParams,
    body: 'ChargeRequest',
    response: { 200: 'ChargeResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'Charge',
      description:
        "Charges a card represented by a card nonce or a customer's card on file.\n\nYour request to this endpoint must include _either_:\n\n- A value for the `card_nonce` parameter (to charge a card payment token generated\nwith the Web Payments SDK)\n- Values for the `customer_card_id` and `customer_id` parameters (to charge\na customer's card on file)\n\nIn order for an eCommerce payment to potentially qualify for\n[Square chargeback protection](https://squareup.com/help/article/5394), you\n_must_ provide values for the following parameters in your request:\n\n- `buyer_email_address`\n- At least one of `billing_address` or `shipping_address`\n\nWhen this response is returned, the amount of Square's processing fee might not yet be\ncalculated. To obtain the processing fee, wait about ten seconds and call\n[RetrieveTransaction](https://developer.squareup.com/reference/square_2021-08-18/transactions-api/retrieve-transaction). See the `processing_fee_money`\nfield of each [Tender included](https://developer.squareup.com/reference/square_2021-08-18/objects/Tender) in the transaction.",
      operationId: 'Charge',
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
    },
  })
  .get('/v2/locations/:location_id/transactions/:transaction_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveTransactionParams,
    response: { 200: 'RetrieveTransactionResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'RetrieveTransaction',
      description: 'Retrieves details for a single transaction.',
      operationId: 'RetrieveTransaction',
      security: [{ oauth2: ['PAYMENTS_READ'] }],
    },
  })
  .post('/v2/locations/:location_id/transactions/:transaction_id/capture', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.CaptureTransactionParams,
    response: { 200: 'CaptureTransactionResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'CaptureTransaction',
      description:
        'Captures a transaction that was created with the [Charge](https://developer.squareup.com/reference/square_2021-08-18/transactions-api/charge)\nendpoint with a `delay_capture` value of `true`.\n\n\nSee [Delayed capture transactions](https://developer.squareup.com/docs/payments/transactions/overview#delayed-capture)\nfor more information.',
      operationId: 'CaptureTransaction',
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
    },
  })
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/refund',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.postV2LocationsByLocation_idTransactionsByTransaction_idRefundParams,
      body: 'CreateRefundRequest',
      response: { 200: 'CreateRefundResponse' },
      detail: {
        tags: ['Transactions'],
        summary: 'CreateRefund',
        description:
          'Initiates a refund for a previously charged tender.\n\nYou must issue a refund within 120 days of the associated payment. See\n[this article](https://squareup.com/help/us/en/article/5060) for more information\non refund behavior.\n\nNOTE: Card-present transactions with Interac credit cards **cannot be\nrefunded using the Connect API**. Interac transactions must refunded\nin-person (e.g., dipping the card using POS app).',
        operationId: 'postV2LocationsByLocation_idTransactionsByTransaction_idRefund',
        security: [{ oauth2: ['PAYMENTS_WRITE'] }],
      },
    },
  )
  .post('/v2/locations/:location_id/transactions/:transaction_id/void', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.VoidTransactionParams,
    response: { 200: 'VoidTransactionResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'VoidTransaction',
      description:
        'Cancels a transaction that was created with the [Charge](https://developer.squareup.com/reference/square_2021-08-18/transactions-api/charge)\nendpoint with a `delay_capture` value of `true`.\n\n\nSee [Delayed capture transactions](https://developer.squareup.com/docs/payments/transactions/overview#delayed-capture)\nfor more information.',
      operationId: 'VoidTransaction',
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
    },
  })
  .post('/v2/loyalty/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateLoyaltyAccountRequest',
    response: { 200: 'CreateLoyaltyAccountResponse' },
    detail: {
      tags: ['Loyalty'],
      summary: 'CreateLoyaltyAccount',
      description:
        'Creates a loyalty account. To create a loyalty account, you must provide the `program_id` and a `mapping` with the `phone_number` of the buyer.',
      operationId: 'CreateLoyaltyAccount',
      security: [{ oauth2: ['LOYALTY_WRITE'] }],
    },
  })
  .post('/v2/loyalty/accounts/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchLoyaltyAccountsRequest',
    response: { 200: 'SearchLoyaltyAccountsResponse' },
    detail: {
      tags: ['Loyalty'],
      summary: 'SearchLoyaltyAccounts',
      description:
        'Searches for loyalty accounts in a loyalty program.  \n\nYou can search for a loyalty account using the phone number or customer ID associated with the account. To return all loyalty accounts, specify an empty `query` object or omit it entirely.  \n\nSearch results are sorted by `created_at` in ascending order.',
      operationId: 'SearchLoyaltyAccounts',
      security: [{ oauth2: ['LOYALTY_READ'] }],
    },
  })
  .get('/v2/loyalty/accounts/:account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveLoyaltyAccountParams,
    response: { 200: 'RetrieveLoyaltyAccountResponse' },
    detail: {
      tags: ['Loyalty'],
      summary: 'RetrieveLoyaltyAccount',
      description: 'Retrieves a loyalty account.',
      operationId: 'RetrieveLoyaltyAccount',
      security: [{ oauth2: ['LOYALTY_READ'] }],
    },
  })
  .post('/v2/loyalty/accounts/:account_id/accumulate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.AccumulateLoyaltyPointsParams,
    body: 'AccumulateLoyaltyPointsRequest',
    response: { 200: 'AccumulateLoyaltyPointsResponse' },
    detail: {
      tags: ['Loyalty'],
      summary: 'AccumulateLoyaltyPoints',
      description:
        "Adds points to a loyalty account.\n\n- If you are using the Orders API to manage orders, you only provide the `order_id`. \nThe endpoint reads the order to compute points to add to the buyer's account.\n- If you are not using the Orders API to manage orders, \nyou first perform a client-side computation to compute the points.  \nFor spend-based and visit-based programs, you can first call \n[CalculateLoyaltyPoints](https://developer.squareup.com/reference/square_2021-08-18/loyalty-api/calculate-loyalty-points) to compute the points  \nthat you provide to this endpoint. \n\n__Note:__ The country of the seller's Square account determines whether tax is included in the purchase amount when accruing points for spend-based and visit-based programs. \nFor more information, see [Availability of Square Loyalty](https://developer.squareup.com/docs/loyalty-api/overview#loyalty-market-availability).",
      operationId: 'AccumulateLoyaltyPoints',
      security: [{ oauth2: ['LOYALTY_WRITE'] }],
    },
  })
  .post('/v2/loyalty/accounts/:account_id/adjust', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.AdjustLoyaltyPointsParams,
    body: 'AdjustLoyaltyPointsRequest',
    response: { 200: 'AdjustLoyaltyPointsResponse' },
    detail: {
      tags: ['Loyalty'],
      summary: 'AdjustLoyaltyPoints',
      description:
        "Adds points to or subtracts points from a buyer's account. \n\nUse this endpoint only when you need to manually adjust points. Otherwise, in your application flow, you call \n[AccumulateLoyaltyPoints](https://developer.squareup.com/reference/square_2021-08-18/loyalty-api/accumulate-loyalty-points) \nto add points when a buyer pays for the purchase.",
      operationId: 'AdjustLoyaltyPoints',
      security: [{ oauth2: ['LOYALTY_WRITE'] }],
    },
  })
  .post('/v2/loyalty/events/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchLoyaltyEventsRequest',
    response: { 200: 'SearchLoyaltyEventsResponse' },
    detail: {
      tags: ['Loyalty'],
      summary: 'SearchLoyaltyEvents',
      description:
        "Searches for loyalty events.\n\nA Square loyalty program maintains a ledger of events that occur during the lifetime of a \nbuyer's loyalty account. Each change in the point balance \n(for example, points earned, points redeemed, and points expired) is \nrecorded in the ledger. Using this endpoint, you can search the ledger for events.\n\nSearch results are sorted by `created_at` in descending order.",
      operationId: 'SearchLoyaltyEvents',
      security: [{ oauth2: ['LOYALTY_READ'] }],
    },
  })
  .get('/v2/loyalty/programs', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListLoyaltyProgramsResponse' },
    detail: {
      tags: ['Loyalty'],
      summary: 'ListLoyaltyPrograms',
      description:
        "Returns a list of loyalty programs in the seller's account.\nLoyalty programs define how buyers can earn points and redeem points for rewards. Square sellers can have only one loyalty program, which is created and managed from the Seller Dashboard. For more information, see [Loyalty Program Overview](https://developer.squareup.com/docs/loyalty/overview).\n\n\nReplaced with [RetrieveLoyaltyProgram](https://developer.squareup.com/reference/square_2021-08-18/loyalty-api/retrieve-loyalty-program) when used with the keyword `main`.",
      operationId: 'ListLoyaltyPrograms',
      security: [{ oauth2: ['LOYALTY_READ'] }],
    },
  })
  .get('/v2/loyalty/programs/:program_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveLoyaltyProgramParams,
    response: { 200: 'RetrieveLoyaltyProgramResponse' },
    detail: {
      tags: ['Loyalty'],
      summary: 'RetrieveLoyaltyProgram',
      description:
        "Retrieves the loyalty program in a seller's account, specified by the program ID or the keyword `main`. \n\nLoyalty programs define how buyers can earn points and redeem points for rewards. Square sellers can have only one loyalty program, which is created and managed from the Seller Dashboard. For more information, see [Loyalty Program Overview](https://developer.squareup.com/docs/loyalty/overview).",
      operationId: 'RetrieveLoyaltyProgram',
      security: [{ oauth2: ['LOYALTY_READ'] }],
    },
  })
  .post('/v2/loyalty/programs/:program_id/calculate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.CalculateLoyaltyPointsParams,
    body: 'CalculateLoyaltyPointsRequest',
    response: { 200: 'CalculateLoyaltyPointsResponse' },
    detail: {
      tags: ['Loyalty'],
      summary: 'CalculateLoyaltyPoints',
      description:
        "Calculates the points a purchase earns.\n\n- If you are using the Orders API to manage orders, you provide `order_id` in the request. The \nendpoint calculates the points by reading the order.\n- If you are not using the Orders API to manage orders, you provide the purchase amount in \nthe request for the endpoint to calculate the points.\n\nAn application might call this endpoint to show the points that a buyer can earn with the \nspecific purchase.\n\n__Note:__ The country of the seller's Square account determines whether tax is included in the purchase amount when accruing points for spend-based and visit-based programs. \nFor more information, see [Availability of Square Loyalty](https://developer.squareup.com/docs/loyalty-api/overview#loyalty-market-availability).",
      operationId: 'CalculateLoyaltyPoints',
      security: [{ oauth2: ['LOYALTY_READ'] }],
    },
  })
  .post('/v2/loyalty/rewards', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateLoyaltyRewardRequest',
    response: { 200: 'CreateLoyaltyRewardResponse' },
    detail: {
      tags: ['Loyalty'],
      summary: 'CreateLoyaltyReward',
      description:
        'Creates a loyalty reward. In the process, the endpoint does following:\n\n- Uses the `reward_tier_id` in the request to determine the number of points \nto lock for this reward. \n- If the request includes `order_id`, it adds the reward and related discount to the order. \n\nAfter a reward is created, the points are locked and \nnot available for the buyer to redeem another reward.',
      operationId: 'CreateLoyaltyReward',
      security: [{ oauth2: ['LOYALTY_WRITE'] }],
    },
  })
  .post('/v2/loyalty/rewards/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchLoyaltyRewardsRequest',
    response: { 200: 'SearchLoyaltyRewardsResponse' },
    detail: {
      tags: ['Loyalty'],
      summary: 'SearchLoyaltyRewards',
      description:
        'Searches for loyalty rewards in a loyalty account. \n\nIn the current implementation, the endpoint supports search by the reward `status`.\n\nIf you know a reward ID, use the \n[RetrieveLoyaltyReward](https://developer.squareup.com/reference/square_2021-08-18/loyalty-api/retrieve-loyalty-reward) endpoint.\n\nSearch results are sorted by `updated_at` in descending order.',
      operationId: 'SearchLoyaltyRewards',
      security: [{ oauth2: ['LOYALTY_READ'] }],
    },
  })
  .get('/v2/loyalty/rewards/:reward_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveLoyaltyRewardParams,
    response: { 200: 'RetrieveLoyaltyRewardResponse' },
    detail: {
      tags: ['Loyalty'],
      summary: 'RetrieveLoyaltyReward',
      description: 'Retrieves a loyalty reward.',
      operationId: 'RetrieveLoyaltyReward',
      security: [{ oauth2: ['LOYALTY_READ'] }],
    },
  })
  .delete('/v2/loyalty/rewards/:reward_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteLoyaltyRewardParams,
    response: { 200: 'DeleteLoyaltyRewardResponse' },
    detail: {
      tags: ['Loyalty'],
      summary: 'DeleteLoyaltyReward',
      description:
        'Deletes a loyalty reward by doing the following:\n\n- Returns the loyalty points back to the loyalty account.\n- If an order ID was specified when the reward was created \n(see [CreateLoyaltyReward](https://developer.squareup.com/reference/square_2021-08-18/loyalty-api/create-loyalty-reward)), \nit updates the order by removing the reward and related \ndiscounts.\n\nYou cannot delete a reward that has reached the terminal state (REDEEMED).',
      operationId: 'DeleteLoyaltyReward',
      security: [{ oauth2: ['LOYALTY_WRITE'] }],
    },
  })
  .post('/v2/loyalty/rewards/:reward_id/redeem', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.RedeemLoyaltyRewardParams,
    body: 'RedeemLoyaltyRewardRequest',
    response: { 200: 'RedeemLoyaltyRewardResponse' },
    detail: {
      tags: ['Loyalty'],
      summary: 'RedeemLoyaltyReward',
      description:
        'Redeems a loyalty reward.\n\nThe endpoint sets the reward to the `REDEEMED` terminal state. \n\nIf you are using your own order processing system (not using the \nOrders API), you call this endpoint after the buyer paid for the \npurchase.\n\nAfter the reward reaches the terminal state, it cannot be deleted. \nIn other words, points used for the reward cannot be returned \nto the account.',
      operationId: 'RedeemLoyaltyReward',
      security: [{ oauth2: ['LOYALTY_WRITE'] }],
    },
  })
  .get('/v2/merchants', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListMerchantsQuery,
    response: { 200: 'ListMerchantsResponse' },
    detail: {
      tags: ['Merchants'],
      summary: 'ListMerchants',
      description:
        "Returns `Merchant` information for a given access token.\n\nIf you don't know a `Merchant` ID, you can use this endpoint to retrieve the merchant ID for an access token.\nYou can specify your personal access token to get your own merchant information or specify an OAuth token\nto get the information for the  merchant that granted you access.\n\nIf you know the merchant ID, you can also use the [RetrieveMerchant](https://developer.squareup.com/reference/square_2021-08-18/merchants-api/retrieve-merchant)\nendpoint to get the merchant information.",
      operationId: 'ListMerchants',
      security: [{ oauth2: ['MERCHANT_PROFILE_READ'] }],
    },
  })
  .get('/v2/merchants/:merchant_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveMerchantParams,
    response: { 200: 'RetrieveMerchantResponse' },
    detail: {
      tags: ['Merchants'],
      summary: 'RetrieveMerchant',
      description: 'Retrieve a `Merchant` object for the given `merchant_id`.',
      operationId: 'RetrieveMerchant',
      security: [{ oauth2: ['MERCHANT_PROFILE_READ'] }],
    },
  })
  .post('/v2/orders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateOrderRequest',
    response: { 200: 'CreateOrderResponse' },
    detail: {
      tags: ['Orders'],
      summary: 'CreateOrder',
      description:
        'Creates a new [order](https://developer.squareup.com/reference/square_2021-08-18/objects/Order) that can include information about products for\npurchase and settings to apply to the purchase.\n\nTo pay for a created order, see \n[Pay for Orders](https://developer.squareup.com/docs/orders-api/pay-for-orders).\n\nYou can modify open orders using the [UpdateOrder](https://developer.squareup.com/reference/square_2021-08-18/orders-api/update-order) endpoint.',
      operationId: 'CreateOrder',
      security: [{ oauth2: ['ORDERS_WRITE'] }],
    },
  })
  .post('/v2/orders/batch-retrieve', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchRetrieveOrdersRequest',
    response: { 200: 'BatchRetrieveOrdersResponse' },
    detail: {
      tags: ['Orders'],
      summary: 'BatchRetrieveOrders',
      description:
        'Retrieves a set of [orders](https://developer.squareup.com/reference/square_2021-08-18/objects/Order) by their IDs.\n\nIf a given order ID does not exist, the ID is ignored instead of generating an error.',
      operationId: 'BatchRetrieveOrders',
      security: [{ oauth2: ['ORDERS_READ'] }],
    },
  })
  .post('/v2/orders/calculate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CalculateOrderRequest',
    response: { 200: 'CalculateOrderResponse' },
    detail: {
      tags: ['Orders'],
      summary: 'CalculateOrder',
      description: 'Enables applications to preview order pricing without creating an order.',
      operationId: 'CalculateOrder',
      security: [{ oauth2: [] }],
    },
  })
  .post('/v2/orders/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchOrdersRequest',
    response: { 200: 'SearchOrdersResponse' },
    detail: {
      tags: ['Orders'],
      summary: 'SearchOrders',
      description:
        'Search all orders for one or more locations. Orders include all sales,\nreturns, and exchanges regardless of how or when they entered the Square\necosystem (such as Point of Sale, Invoices, and Connect APIs).\n\n`SearchOrders` requests need to specify which locations to search and define a\n[SearchOrdersQuery](https://developer.squareup.com/reference/square_2021-08-18/objects/SearchOrdersQuery) object that controls\nhow to sort or filter the results. Your `SearchOrdersQuery` can:\n\n  Set filter criteria.\n  Set the sort order.\n  Determine whether to return results as complete `Order` objects or as\n[OrderEntry](https://developer.squareup.com/reference/square_2021-08-18/objects/OrderEntry) objects.\n\nNote that details for orders processed with Square Point of Sale while in\noffline mode might not be transmitted to Square for up to 72 hours. Offline\norders have a `created_at` value that reflects the time the order was created,\nnot the time it was subsequently transmitted to Square.',
      operationId: 'SearchOrders',
      security: [{ oauth2: ['ORDERS_READ'] }],
    },
  })
  .get('/v2/orders/:order_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2OrdersByOrder_idParams,
    response: { 200: 'RetrieveOrderResponse' },
    detail: {
      tags: ['Orders'],
      summary: 'RetrieveOrder',
      description:
        'Retrieves an [Order](https://developer.squareup.com/reference/square_2021-08-18/objects/Order) by ID.',
      operationId: 'getV2OrdersByOrder_id',
      security: [{ oauth2: ['ORDERS_READ'] }],
    },
  })
  .put('/v2/orders/:order_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.putV2OrdersByOrder_idParams,
    body: 'UpdateOrderRequest',
    response: { 200: 'UpdateOrderResponse' },
    detail: {
      tags: ['Orders'],
      summary: 'UpdateOrder',
      description:
        'Updates an open [order](https://developer.squareup.com/reference/square_2021-08-18/objects/Order) by adding, replacing, or deleting\nfields. Orders with a `COMPLETED` or `CANCELED` state cannot be updated.\n\nAn `UpdateOrder` request requires the following:\n\n- The `order_id` in the endpoint path, identifying the order to update.\n- The latest `version` of the order to update.\n- The [sparse order](https://developer.squareup.com/docs/orders-api/manage-orders#sparse-order-objects)\ncontaining only the fields to update and the version to which the update is\nbeing applied.\n- If deleting fields, the [dot notation paths](https://developer.squareup.com/docs/orders-api/manage-orders#on-dot-notation)\nidentifying the fields to clear.\n\nTo pay for an order, see \n[Pay for Orders](https://developer.squareup.com/docs/orders-api/pay-for-orders).',
      operationId: 'putV2OrdersByOrder_id',
      security: [{ oauth2: ['ORDERS_WRITE'] }],
    },
  })
  .post('/v2/orders/:order_id/pay', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.PayOrderParams,
    body: 'PayOrderRequest',
    response: { 200: 'PayOrderResponse' },
    detail: {
      tags: ['Orders'],
      summary: 'PayOrder',
      description:
        'Pay for an [order](https://developer.squareup.com/reference/square_2021-08-18/objects/Order) using one or more approved [payments](https://developer.squareup.com/reference/square_2021-08-18/objects/Payment)\nor settle an order with a total of `0`.\n\nThe total of the `payment_ids` listed in the request must be equal to the order\ntotal. Orders with a total amount of `0` can be marked as paid by specifying an empty\narray of `payment_ids` in the request.\n\nTo be used with `PayOrder`, a payment must:\n\n- Reference the order by specifying the `order_id` when [creating the payment](https://developer.squareup.com/reference/square_2021-08-18/payments-api/create-payment).\nAny approved payments that reference the same `order_id` not specified in the\n`payment_ids` is canceled.\n- Be approved with [delayed capture](https://developer.squareup.com/docs/payments-api/take-payments#delayed-capture).\nUsing a delayed capture payment with `PayOrder` completes the approved payment.',
      operationId: 'PayOrder',
      security: [{ oauth2: ['PAYMENTS_WRITE', 'ORDERS_WRITE'] }],
    },
  })
  .get('/v2/payments', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getV2PaymentsQuery,
    response: { 200: 'ListPaymentsResponse' },
    detail: {
      tags: ['Payments'],
      summary: 'ListPayments',
      description:
        'Retrieves a list of payments taken by the account making the request.\n\nResults are eventually consistent, and new payments or changes to payments might take several\nseconds to appear.\n\nThe maximum results per page is 100.',
      operationId: 'getV2Payments',
      security: [{ oauth2: ['PAYMENTS_READ'] }],
    },
  })
  .post('/v2/payments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePaymentRequest',
    response: { 200: 'CreatePaymentResponse' },
    detail: {
      tags: ['Payments'],
      summary: 'CreatePayment',
      description:
        'Creates a payment using the provided source. You can use this endpoint \nto charge a card (credit/debit card or    \nSquare gift card) or record a payment that the seller received outside of Square \n(cash payment from a buyer or a payment that an external entity \nprocessed on behalf of the seller).\n\nThe endpoint creates a \n`Payment` object and returns it in the response.',
      operationId: 'CreatePayment',
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
    },
  })
  .post('/v2/payments/cancel', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CancelPaymentByIdempotencyKeyRequest',
    response: { 200: 'CancelPaymentByIdempotencyKeyResponse' },
    detail: {
      tags: ['Payments'],
      summary: 'CancelPaymentByIdempotencyKey',
      description:
        'Cancels (voids) a payment identified by the idempotency key that is specified in the\nrequest.\n\nUse this method when the status of a `CreatePayment` request is unknown (for example, after you send a\n`CreatePayment` request, a network error occurs and you do not get a response). In this case, you can\ndirect Square to cancel the payment using this endpoint. In the request, you provide the same\nidempotency key that you provided in your `CreatePayment` request that you want to cancel. After\ncanceling the payment, you can submit your `CreatePayment` request again.\n\nNote that if no payment with the specified idempotency key is found, no action is taken and the endpoint\nreturns successfully.',
      operationId: 'CancelPaymentByIdempotencyKey',
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
    },
  })
  .get('/v2/payments/:payment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetPaymentParams,
    response: { 200: 'GetPaymentResponse' },
    detail: {
      tags: ['Payments'],
      summary: 'GetPayment',
      description: 'Retrieves details for a specific payment.',
      operationId: 'GetPayment',
      security: [{ oauth2: ['PAYMENTS_READ'] }],
    },
  })
  .put('/v2/payments/:payment_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdatePaymentParams,
    body: 'UpdatePaymentRequest',
    response: { 200: 'UpdatePaymentResponse' },
    detail: {
      tags: ['Payments'],
      summary: 'UpdatePayment',
      description:
        'Updates a payment with the APPROVED status.\nYou can update the `amount_money` and `tip_money` using this endpoint.',
      operationId: 'UpdatePayment',
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
    },
  })
  .post('/v2/payments/:payment_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.CancelPaymentParams,
    response: { 200: 'CancelPaymentResponse' },
    detail: {
      tags: ['Payments'],
      summary: 'CancelPayment',
      description:
        'Cancels (voids) a payment. You can use this endpoint to cancel a payment with \nthe APPROVED `status`.',
      operationId: 'CancelPayment',
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
    },
  })
  .post('/v2/payments/:payment_id/complete', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.CompletePaymentParams,
    response: { 200: 'CompletePaymentResponse' },
    detail: {
      tags: ['Payments'],
      summary: 'CompletePayment',
      description:
        'Completes (captures) a payment.\nBy default, payments are set to complete immediately after they are created.\n\nYou can use this endpoint to complete a payment with the APPROVED `status`.',
      operationId: 'CompletePayment',
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
    },
  })
  .get('/v2/refunds', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListPaymentRefundsQuery,
    response: { 200: 'ListPaymentRefundsResponse' },
    detail: {
      tags: ['Refunds'],
      summary: 'ListPaymentRefunds',
      description:
        'Retrieves a list of refunds for the account making the request.\n\nResults are eventually consistent, and new refunds or changes to refunds might take several\nseconds to appear.\n\nThe maximum results per page is 100.',
      operationId: 'ListPaymentRefunds',
      security: [{ oauth2: ['PAYMENTS_READ'] }],
    },
  })
  .post('/v2/refunds', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefundPaymentRequest',
    response: { 200: 'RefundPaymentResponse' },
    detail: {
      tags: ['Refunds'],
      summary: 'RefundPayment',
      description:
        'Refunds a payment. You can refund the entire payment amount or a\nportion of it. You can use this endpoint to refund a card payment or record a \nrefund of a cash or external payment. For more information, see\n[Refund Payment](https://developer.squareup.com/docs/payments-api/refund-payments).',
      operationId: 'RefundPayment',
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
    },
  })
  .get('/v2/refunds/:refund_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetPaymentRefundParams,
    response: { 200: 'GetPaymentRefundResponse' },
    detail: {
      tags: ['Refunds'],
      summary: 'GetPaymentRefund',
      description: 'Retrieves a specific refund using the `refund_id`.',
      operationId: 'GetPaymentRefund',
      security: [{ oauth2: ['PAYMENTS_READ'] }],
    },
  })
  .get('/v2/sites', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListSitesResponse' },
    detail: {
      tags: ['Sites'],
      summary: 'ListSites',
      description:
        'Lists the Square Online sites that belong to a seller.\n\n\n__Note:__ Square Online APIs are publicly available as part of an early access program. For more information, see [Early access program for Square Online APIs](https://developer.squareup.com/docs/online-api#early-access-program-for-square-online-apis).',
      operationId: 'ListSites',
      security: [{ oauth2: ['ONLINE_STORE_SITE_READ'] }],
    },
  })
  .get('/v2/sites/:site_id/snippet', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveSnippetParams,
    response: { 200: 'RetrieveSnippetResponse' },
    detail: {
      tags: ['Snippets'],
      summary: 'RetrieveSnippet',
      description:
        'Retrieves your snippet from a Square Online site. A site can contain snippets from multiple snippet applications, but you can retrieve only the snippet that was added by your application.\n\nYou can call [ListSites](https://developer.squareup.com/reference/square_2021-08-18/sites-api/list-sites) to get the IDs of the sites that belong to a seller.\n\n\n__Note:__ Square Online APIs are publicly available as part of an early access program. For more information, see [Early access program for Square Online APIs](https://developer.squareup.com/docs/online-api#early-access-program-for-square-online-apis).',
      operationId: 'RetrieveSnippet',
      security: [{ oauth2: ['ONLINE_STORE_SNIPPETS_READ'] }],
    },
  })
  .post('/v2/sites/:site_id/snippet', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpsertSnippetParams,
    body: 'UpsertSnippetRequest',
    response: { 200: 'UpsertSnippetResponse' },
    detail: {
      tags: ['Snippets'],
      summary: 'UpsertSnippet',
      description:
        'Adds a snippet to a Square Online site or updates the existing snippet on the site. \nThe snippet code is appended to the end of the `head` element on every page of the site, except checkout pages. A snippet application can add one snippet to a given site. \n\nYou can call [ListSites](https://developer.squareup.com/reference/square_2021-08-18/sites-api/list-sites) to get the IDs of the sites that belong to a seller.\n\n\n__Note:__ Square Online APIs are publicly available as part of an early access program. For more information, see [Early access program for Square Online APIs](https://developer.squareup.com/docs/online-api#early-access-program-for-square-online-apis).',
      operationId: 'UpsertSnippet',
      security: [{ oauth2: ['ONLINE_STORE_SNIPPETS_WRITE'] }],
    },
  })
  .delete('/v2/sites/:site_id/snippet', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteSnippetParams,
    response: { 200: 'DeleteSnippetResponse' },
    detail: {
      tags: ['Snippets'],
      summary: 'DeleteSnippet',
      description:
        'Removes your snippet from a Square Online site.\n\nYou can call [ListSites](https://developer.squareup.com/reference/square_2021-08-18/sites-api/list-sites) to get the IDs of the sites that belong to a seller.\n\n\n__Note:__ Square Online APIs are publicly available as part of an early access program. For more information, see [Early access program for Square Online APIs](https://developer.squareup.com/docs/online-api#early-access-program-for-square-online-apis).',
      operationId: 'DeleteSnippet',
      security: [{ oauth2: ['ONLINE_STORE_SNIPPETS_WRITE'] }],
    },
  })
  .post('/v2/subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateSubscriptionRequest',
    response: { 200: 'CreateSubscriptionResponse' },
    detail: {
      tags: ['Subscriptions'],
      summary: 'CreateSubscription',
      description:
        "Creates a subscription for a customer to a subscription plan.\n\nIf you provide a card on file in the request, Square charges the card for\nthe subscription. Otherwise, Square bills an invoice to the customer's email\naddress. The subscription starts immediately, unless the request includes\nthe optional `start_date`. Each individual subscription is associated with a particular location.",
      operationId: 'CreateSubscription',
      security: [
        {
          oauth2: [
            'CUSTOMERS_READ',
            'PAYMENTS_WRITE',
            'SUBSCRIPTIONS_WRITE',
            'ITEMS_READ',
            'ORDERS_WRITE',
            'INVOICES_WRITE',
          ],
        },
      ],
    },
  })
  .post('/v2/subscriptions/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchSubscriptionsRequest',
    response: { 200: 'SearchSubscriptionsResponse' },
    detail: {
      tags: ['Subscriptions'],
      summary: 'SearchSubscriptions',
      description:
        'Searches for subscriptions.\nResults are ordered chronologically by subscription creation date. If\nthe request specifies more than one location ID,\nthe endpoint orders the result\nby location ID, and then by creation date within each location. If no locations are given\nin the query, all locations are searched.\n\nYou can also optionally specify `customer_ids` to search by customer.\nIf left unset, all customers\nassociated with the specified locations are returned.\nIf the request specifies customer IDs, the endpoint orders results\nfirst by location, within location by customer ID, and within\ncustomer by subscription creation date.\n\nFor more information, see\n[Retrieve subscriptions](https://developer.squareup.com/docs/subscriptions-api/overview#retrieve-subscriptions).',
      operationId: 'SearchSubscriptions',
      security: [{ oauth2: ['SUBSCRIPTIONS_READ'] }],
    },
  })
  .get('/v2/subscriptions/:subscription_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveSubscriptionParams,
    response: { 200: 'RetrieveSubscriptionResponse' },
    detail: {
      tags: ['Subscriptions'],
      summary: 'RetrieveSubscription',
      description: 'Retrieves a subscription.',
      operationId: 'RetrieveSubscription',
      security: [{ oauth2: ['SUBSCRIPTIONS_READ'] }],
    },
  })
  .put('/v2/subscriptions/:subscription_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateSubscriptionParams,
    body: 'UpdateSubscriptionRequest',
    response: { 200: 'UpdateSubscriptionResponse' },
    detail: {
      tags: ['Subscriptions'],
      summary: 'UpdateSubscription',
      description:
        'Updates a subscription. You can set, modify, and clear the\n`subscription` field values.',
      operationId: 'UpdateSubscription',
      security: [
        {
          oauth2: [
            'CUSTOMERS_READ',
            'PAYMENTS_WRITE',
            'SUBSCRIPTIONS_WRITE',
            'ITEMS_READ',
            'ORDERS_WRITE',
            'INVOICES_WRITE',
          ],
        },
      ],
    },
  })
  .post('/v2/subscriptions/:subscription_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.CancelSubscriptionParams,
    response: { 200: 'CancelSubscriptionResponse' },
    detail: {
      tags: ['Subscriptions'],
      summary: 'CancelSubscription',
      description:
        'Sets the `canceled_date` field to the end of the active billing period.\nAfter this date, the status changes from ACTIVE to CANCELED.',
      operationId: 'CancelSubscription',
      security: [{ oauth2: ['SUBSCRIPTIONS_WRITE'] }],
    },
  })
  .get('/v2/subscriptions/:subscription_id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.ListSubscriptionEventsParams,
    query: V2Model.ListSubscriptionEventsQuery,
    response: { 200: 'ListSubscriptionEventsResponse' },
    detail: {
      tags: ['Subscriptions'],
      summary: 'ListSubscriptionEvents',
      description:
        'Lists all events for a specific subscription.\nIn the current implementation, only `START_SUBSCRIPTION` and `STOP_SUBSCRIPTION` (when the subscription was canceled) events are returned.',
      operationId: 'ListSubscriptionEvents',
      security: [{ oauth2: ['SUBSCRIPTIONS_READ'] }],
    },
  })
  .post('/v2/subscriptions/:subscription_id/resume', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.ResumeSubscriptionParams,
    response: { 200: 'ResumeSubscriptionResponse' },
    detail: {
      tags: ['Subscriptions'],
      summary: 'ResumeSubscription',
      description: 'Resumes a deactivated subscription.',
      operationId: 'ResumeSubscription',
      security: [
        {
          oauth2: [
            'CUSTOMERS_READ',
            'PAYMENTS_WRITE',
            'SUBSCRIPTIONS_WRITE',
            'ITEMS_READ',
            'ORDERS_WRITE',
            'INVOICES_WRITE',
          ],
        },
      ],
    },
  })
  .post('/v2/team-members', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateTeamMemberRequest',
    response: { 200: 'CreateTeamMemberResponse' },
    detail: {
      tags: ['Team'],
      summary: 'CreateTeamMember',
      description:
        'Creates a single `TeamMember` object. The `TeamMember` object is returned on successful creates.\nYou must provide the following values in your request to this endpoint:\n- `given_name`\n- `family_name`\n\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#createteammember).',
      operationId: 'CreateTeamMember',
      security: [{ oauth2: ['EMPLOYEES_WRITE'] }],
    },
  })
  .post('/v2/team-members/bulk-create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkCreateTeamMembersRequest',
    response: { 200: 'BulkCreateTeamMembersResponse' },
    detail: {
      tags: ['Team'],
      summary: 'BulkCreateTeamMembers',
      description:
        'Creates multiple `TeamMember` objects. The created `TeamMember` objects are returned on successful creates.\nThis process is non-transactional and processes as much of the request as possible. If one of the creates in\nthe request cannot be successfully processed, the request is not marked as failed, but the body of the response\ncontains explicit error information for the failed create.\n\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#bulk-create-team-members).',
      operationId: 'BulkCreateTeamMembers',
      security: [{ oauth2: ['EMPLOYEES_WRITE'] }],
    },
  })
  .post('/v2/team-members/bulk-update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkUpdateTeamMembersRequest',
    response: { 200: 'BulkUpdateTeamMembersResponse' },
    detail: {
      tags: ['Team'],
      summary: 'BulkUpdateTeamMembers',
      description:
        'Updates multiple `TeamMember` objects. The updated `TeamMember` objects are returned on successful updates.\nThis process is non-transactional and processes as much of the request as possible. If one of the updates in\nthe request cannot be successfully processed, the request is not marked as failed, but the body of the response\ncontains explicit error information for the failed update.\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#bulk-update-team-members).',
      operationId: 'BulkUpdateTeamMembers',
      security: [{ oauth2: ['EMPLOYEES_WRITE'] }],
    },
  })
  .post('/v2/team-members/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchTeamMembersRequest',
    response: { 200: 'SearchTeamMembersResponse' },
    detail: {
      tags: ['Team'],
      summary: 'SearchTeamMembers',
      description:
        'Returns a paginated list of `TeamMember` objects for a business.\nThe list can be filtered by the following:\n- location IDs\n- `status`',
      operationId: 'SearchTeamMembers',
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
    },
  })
  .get('/v2/team-members/:team_member_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveTeamMemberParams,
    response: { 200: 'RetrieveTeamMemberResponse' },
    detail: {
      tags: ['Team'],
      summary: 'RetrieveTeamMember',
      description:
        'Retrieves a `TeamMember` object for the given `TeamMember.id`.\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#retrieve-a-team-member).',
      operationId: 'RetrieveTeamMember',
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
    },
  })
  .put('/v2/team-members/:team_member_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateTeamMemberParams,
    body: 'UpdateTeamMemberRequest',
    response: { 200: 'UpdateTeamMemberResponse' },
    detail: {
      tags: ['Team'],
      summary: 'UpdateTeamMember',
      description:
        'Updates a single `TeamMember` object. The `TeamMember` object is returned on successful updates.\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#update-a-team-member).',
      operationId: 'UpdateTeamMember',
      security: [{ oauth2: ['EMPLOYEES_WRITE'] }],
    },
  })
  .get('/v2/team-members/:team_member_id/wage-setting', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetrieveWageSettingParams,
    response: { 200: 'RetrieveWageSettingResponse' },
    detail: {
      tags: ['Team'],
      summary: 'RetrieveWageSetting',
      description:
        'Retrieves a `WageSetting` object for a team member specified\nby `TeamMember.id`.\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#retrievewagesetting).',
      operationId: 'RetrieveWageSetting',
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
    },
  })
  .put('/v2/team-members/:team_member_id/wage-setting', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateWageSettingParams,
    body: 'UpdateWageSettingRequest',
    response: { 200: 'UpdateWageSettingResponse' },
    detail: {
      tags: ['Team'],
      summary: 'UpdateWageSetting',
      description:
        'Creates or updates a `WageSetting` object. The object is created if a\n`WageSetting` with the specified `team_member_id` does not exist. Otherwise,\nit fully replaces the `WageSetting` object for the team member.\nThe `WageSetting` is returned on a successful update.\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#create-or-update-a-wage-setting).',
      operationId: 'UpdateWageSetting',
      security: [{ oauth2: ['EMPLOYEES_WRITE'] }],
    },
  })
  .post('/v2/terminals/checkouts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateTerminalCheckoutRequest',
    response: { 200: 'CreateTerminalCheckoutResponse' },
    detail: {
      tags: ['Terminal'],
      summary: 'CreateTerminalCheckout',
      description:
        'Creates a Terminal checkout request and sends it to the specified device to take a payment\nfor the requested amount.',
      operationId: 'CreateTerminalCheckout',
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
    },
  })
  .post('/v2/terminals/checkouts/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchTerminalCheckoutsRequest',
    response: { 200: 'SearchTerminalCheckoutsResponse' },
    detail: {
      tags: ['Terminal'],
      summary: 'SearchTerminalCheckouts',
      description:
        'Retrieves a filtered list of Terminal checkout requests created by the account making the request.',
      operationId: 'SearchTerminalCheckouts',
      security: [{ oauth2: ['PAYMENTS_READ'] }],
    },
  })
  .get('/v2/terminals/checkouts/:checkout_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetTerminalCheckoutParams,
    response: { 200: 'GetTerminalCheckoutResponse' },
    detail: {
      tags: ['Terminal'],
      summary: 'GetTerminalCheckout',
      description: 'Retrieves a Terminal checkout request by `checkout_id`.',
      operationId: 'GetTerminalCheckout',
      security: [{ oauth2: ['PAYMENTS_READ'] }],
    },
  })
  .post('/v2/terminals/checkouts/:checkout_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.CancelTerminalCheckoutParams,
    response: { 200: 'CancelTerminalCheckoutResponse' },
    detail: {
      tags: ['Terminal'],
      summary: 'CancelTerminalCheckout',
      description: 'Cancels a Terminal checkout request if the status of the request permits it.',
      operationId: 'CancelTerminalCheckout',
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
    },
  })
  .post('/v2/terminals/refunds', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateTerminalRefundRequest',
    response: { 200: 'CreateTerminalRefundResponse' },
    detail: {
      tags: ['Terminal'],
      summary: 'CreateTerminalRefund',
      description: 'Creates a request to refund an Interac payment completed on a Square Terminal.',
      operationId: 'CreateTerminalRefund',
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
    },
  })
  .post('/v2/terminals/refunds/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchTerminalRefundsRequest',
    response: { 200: 'SearchTerminalRefundsResponse' },
    detail: {
      tags: ['Terminal'],
      summary: 'SearchTerminalRefunds',
      description:
        'Retrieves a filtered list of Interac Terminal refund requests created by the seller making the request.',
      operationId: 'SearchTerminalRefunds',
      security: [{ oauth2: ['PAYMENTS_READ'] }],
    },
  })
  .get('/v2/terminals/refunds/:terminal_refund_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetTerminalRefundParams,
    response: { 200: 'GetTerminalRefundResponse' },
    detail: {
      tags: ['Terminal'],
      summary: 'GetTerminalRefund',
      description: 'Retrieves an Interac Terminal refund object by ID.',
      operationId: 'GetTerminalRefund',
      security: [{ oauth2: ['PAYMENTS_READ'] }],
    },
  })
  .post('/v2/terminals/refunds/:terminal_refund_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.CancelTerminalRefundParams,
    response: { 200: 'CancelTerminalRefundResponse' },
    detail: {
      tags: ['Terminal'],
      summary: 'CancelTerminalRefund',
      description:
        'Cancels an Interac Terminal refund request by refund request ID if the status of the request permits it.',
      operationId: 'CancelTerminalRefund',
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
    },
  })
