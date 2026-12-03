import { Elysia, t } from 'elysia'
import {
  AccountCustomFieldsSchema,
  AccountPasswordRules2Schema,
  CloudStorageProviders2Schema,
  EnvelopeCustomFieldsSchema,
  EnvelopeDocumentFieldsSchema,
  EnvelopeLocksSchema,
  EnvelopeRecipientTabsSchema,
  EnvelopeRecipientsSchema,
  Notary2Schema,
  NotaryJurisdiction2Schema,
  NotificationDefaults2Schema,
  SigningGroupUsers2Schema,
  TemplateCustomFields2Schema,
  TemplateRecipients2Schema,
  AccessCodeFormatSchema,
  AccountAddressSchema,
  AccountIdentityInputOptionSchema,
  AccountIdentityVerificationWorkflowSchema,
  AccountMinimumPasswordLengthSchema,
  AccountNotificationSchema,
  AccountPasswordExpirePasswordDaysSchema,
  AccountPasswordLockoutDurationMinutesSchema,
  AccountPasswordLockoutDurationTypeSchema,
  AccountPasswordMinimumPasswordAgeDaysSchema,
  AccountPasswordQuestionsRequiredSchema,
  AccountPasswordStrengthTypeSchema,
  AccountPasswordStrengthTypeOptionSchema,
  AccountRoleSettingsSchema,
  AccountSettingsInformationSchema,
  AccountSharedAccessSchema,
  AccountSignatureSchema,
  AccountSignatureDefinitionSchema,
  AccountSignatureProviderSchema,
  AccountSignatureProviderOptionSchema,
  AccountSignaturesInformationSchema,
  AccountUISettingsSchema,
  AddOnSchema,
  AddressInformationSchema,
  AddressInformationInputSchema,
  AdminMessageSchema,
  AgentSchema,
  AppStoreReceiptSchema,
  ApproveSchema,
  AskAnAdminSchema,
  AttachmentSchema,
  AuthenticationMethodSchema,
  AuthenticationStatusSchema,
  BccEmailAddressSchema,
  BccEmailArchiveSchema,
  BillingPaymentRequestSchema,
  BillingPlanInformationSchema,
  BrandSchema,
  BrandEmailContentSchema,
  BrandLinkSchema,
  BrandLogosSchema,
  BrandRequestSchema,
  BrandResourceUrlsSchema,
  BrandsRequestSchema,
  BulkSendBatchActionRequestSchema,
  BulkSendBatchRequestSchema,
  BulkSendRequestSchema,
  BulkSendingCopySchema,
  BulkSendingCopyCustomFieldSchema,
  BulkSendingCopyRecipientSchema,
  BulkSendingCopyTabSchema,
  BulkSendingListSchema,
  BulksendingCopyDocGenFormFieldSchema,
  CaptiveRecipientSchema,
  CaptiveRecipientInformationSchema,
  CarbonCopySchema,
  CertifiedDeliverySchema,
  CheckboxSchema,
  ChunkedUploadRequestSchema,
  CloudStorageProviderSchema,
  CommentSchema,
  CommentThreadSchema,
  CommissionCountySchema,
  CommissionExpirationSchema,
  CommissionNumberSchema,
  CommissionStateSchema,
  CompanySchema,
  CompositeTemplateSchema,
  ConditionalRecipientRuleSchema,
  ConditionalRecipientRuleConditionSchema,
  ConditionalRecipientRuleFilterSchema,
  ConnectCustomConfigurationSchema,
  ConnectEventDataSchema,
  ConnectFailureFilterSchema,
  ConnectHistoricalEnvelopeRepublishSchema,
  ConnectOAuthConfigSchema,
  ConnectSalesforceFieldSchema,
  ConnectSalesforceObjectSchema,
  ConnectUserObjectSchema,
  ConsentDetailsSchema,
  ConsoleViewRequestSchema,
  ConsumerDisclosureSchema,
  ContactSchema,
  ContactModRequestSchema,
  ContactPhoneNumberSchema,
  CorrectViewRequestSchema,
  CountrySchema,
  CreditCardInformationSchema,
  CurrencySchema,
  CurrencyFeatureSetPriceSchema,
  CustomFieldSchema,
  CustomSettingsInformationSchema,
  DateSchema,
  DateSignedSchema,
  DateStampPropertiesSchema,
  DeclineSchema,
  DelayedRoutingSchema,
  DelegationInfoSchema,
  DiagnosticsSettingsInformationSchema,
  DirectDebitProcessorInformationSchema,
  DobInformationInputSchema,
  DocGenFormFieldSchema,
  DocGenSyntaxErrorSchema,
  DocumentSchema,
  DocumentFieldsInformationSchema,
  DocumentHtmlCollapsibleDisplaySettingsSchema,
  DocumentHtmlDefinitionSchema,
  DocumentHtmlDisplayAnchorSchema,
  DocumentHtmlDisplaySettingsSchema,
  DocumentTemplateSchema,
  DocumentTemplateListSchema,
  DocumentVisibilitySchema,
  DocumentVisibilityListSchema,
  DowngradeBillingPlanInformationSchema,
  DrawSchema,
  ENoteConfigurationSchema,
  EditorSchema,
  EmailSchema,
  EmailAddressSchema,
  EmailSettingsSchema,
  EnvelopeSchema,
  EnvelopeAttachmentsRequestSchema,
  EnvelopeCustomMetadataSchema,
  EnvelopeDefinitionSchema,
  EnvelopeDelayRuleSchema,
  EnvelopeDocumentSchema,
  EnvelopeEventSchema,
  EnvelopeIdSchema,
  EnvelopeIdsRequestSchema,
  EnvelopeMetadataSchema,
  EnvelopeNotificationRequestSchema,
  EnvelopePurgeConfigurationSchema,
  EnvelopeTemplateSchema,
  EnvelopeTransferRuleSchema,
  EnvelopeTransferRuleInformationSchema,
  EnvelopeTransferRuleRequestSchema,
  ErrorDetailsSchema,
  EventNotificationSchema,
  EventResultSchema,
  ExpirationsSchema,
  ExternalDocumentSourcesSchema,
  ExternalPrimaryAccountRecipientAuthRequirementsSchema,
  FavoriteTemplatesContentItemSchema,
  FavoriteTemplatesInfoSchema,
  FeatureAvailableMetadataSchema,
  FeatureSetSchema,
  FilterSchema,
  FirstNameSchema,
  FolderSchema,
  FolderItemV2Schema,
  FolderSharedItemSchema,
  FoldersRequestSchema,
  ForgottenPasswordInformationSchema,
  FormulaTabSchema,
  FullNameSchema,
  GraphicsContextSchema,
  GroupSchema,
  GroupInformationSchema,
  IdCheckConfigurationSchema,
  IdCheckInformationInputSchema,
  IdCheckSecurityStepSchema,
  InPersonSignerSchema,
  InitialHereSchema,
  InlineTemplateSchema,
  IntermediarySchema,
  JurisdictionSchema,
  JurisdictionSummarySchema,
  LastNameSchema,
  LinkedExternalPrimaryAccountSchema,
  ListSchema,
  ListCustomFieldSchema,
  ListItemSchema,
  LocalePolicySchema,
  LocalePolicyTabSchema,
  LockRequestSchema,
  MatchBoxSchema,
  MemberGroupSharedItemSchema,
  MemberSharedItemsSchema,
  MergeFieldSchema,
  MoneySchema,
  NameValueSchema,
  NewAccountDefinitionSchema,
  NewUsersDefinitionSchema,
  NotarizeSchema,
  NotaryContactDetailsSchema,
  NotaryHostSchema,
  NotaryRecipientSchema,
  NotarySealSchema,
  NoteSchema,
  NotificationSchema,
  NotificationDefaultSettingsSchema,
  NumberSchema,
  NumericalSchema,
  OfflineAttributesSchema,
  PageSchema,
  PageRequestSchema,
  ParticipantSchema,
  PathExtendedElementSchema,
  PaymentDetailsSchema,
  PaymentLineItemSchema,
  PaymentProcessorInformationSchema,
  PaymentSignerValuesSchema,
  PermissionProfileSchema,
  PhoneNumberSchema,
  PlanInformationSchema,
  PolyLineSchema,
  PolyLineOverlaySchema,
  PowerFormSchema,
  PowerFormRecipientSchema,
  PowerFormsRequestSchema,
  PrefillTabsSchema,
  PropertyMetadataSchema,
  ProvinceSchema,
  PurchasedEnvelopesInformationSchema,
  RadioSchema,
  RadioGroupSchema,
  RecipientAdditionalNotificationSchema,
  RecipientAttachmentSchema,
  RecipientDomainSchema,
  RecipientEmailNotificationSchema,
  RecipientEventSchema,
  RecipientGroupSchema,
  RecipientIdentityInputOptionSchema,
  RecipientIdentityPhoneNumberSchema,
  RecipientIdentityVerificationSchema,
  RecipientOptionSchema,
  RecipientPhoneAuthenticationSchema,
  RecipientPhoneNumberSchema,
  RecipientPreviewRequestSchema,
  RecipientProofFileSchema,
  RecipientRoutingSchema,
  RecipientRulesSchema,
  RecipientSMSAuthenticationSchema,
  RecipientSignatureInformationSchema,
  RecipientSignatureProviderSchema,
  RecipientSignatureProviderOptionsSchema,
  RecipientTokenClientURLsSchema,
  RecipientViewRequestSchema,
  ReferralInformationSchema,
  RemindersSchema,
  ReturnUrlRequestSchema,
  ScheduledSendingSchema,
  SealIdentifierSchema,
  SealSignSchema,
  SenderCompanySchema,
  SenderEmailNotificationsSchema,
  SenderNameSchema,
  ServerTemplateSchema,
  SettingsMetadataSchema,
  SharedItemSchema,
  SignHereSchema,
  SignatureGroupSchema,
  SignatureGroupDefSchema,
  SignatureProviderRequiredOptionSchema,
  SignatureTypeSchema,
  SignatureUserSchema,
  SignatureUserDefSchema,
  SignerSchema,
  SignerAttachmentSchema,
  SignerEmailNotificationsSchema,
  SigningGroupSchema,
  SigningGroupInformationSchema,
  SigningGroupUserSchema,
  SmartContractInformationSchema,
  SmartSectionSchema,
  SmartSectionAnchorPositionSchema,
  SmartSectionCollapsibleDisplaySettingsSchema,
  SmartSectionDisplaySettingsSchema,
  SocialAccountInformationSchema,
  SocialAuthenticationSchema,
  SsnSchema,
  Ssn4InformationInputSchema,
  Ssn9InformationInputSchema,
  StampSchema,
  TabAccountSettingsSchema,
  TabGroupSchema,
  TabMetadataSchema,
  TabsSchema,
  TemplateDocumentVisibilityListSchema,
  TemplateNotificationRequestSchema,
  TemplateRoleSchema,
  TemplateSharedItemSchema,
  TemplateTabsSchema,
  TextSchema,
  TextCustomFieldSchema,
  TitleSchema,
  UsageHistorySchema,
  UserAccountManagementGranularInformationSchema,
  UserInfoSchema,
  UserInfoListSchema,
  UserInformationSchema,
  UserInformationListSchema,
  UserProfileSchema,
  UserSettingsInformationSchema,
  UserSharedItemSchema,
  UserSignatureSchema,
  UserSignatureDefinitionSchema,
  UserSignaturesInformationSchema,
  ViewSchema,
  WatermarkSchema,
  WitnessSchema,
  WorkflowSchema,
  WorkflowStepSchema,
  WorkspaceSchema,
  WorkspaceItemSchema,
  WorkspaceItemListSchema,
  WorkspaceSettingsSchema,
  WorkspaceUserSchema,
  WorkspaceUserAuthorizationSchema,
  ZipSchema,
} from '../../components/schemas'
import { V21Model } from './model'

export const v21 = new Elysia()
  .model({
    AccountCustomFields: AccountCustomFieldsSchema,
    AccountPasswordRules2: AccountPasswordRules2Schema,
    CloudStorageProviders2: CloudStorageProviders2Schema,
    EnvelopeCustomFields: EnvelopeCustomFieldsSchema,
    EnvelopeDocumentFields: EnvelopeDocumentFieldsSchema,
    EnvelopeLocks: EnvelopeLocksSchema,
    EnvelopeRecipientTabs: EnvelopeRecipientTabsSchema,
    EnvelopeRecipients: EnvelopeRecipientsSchema,
    Notary2: Notary2Schema,
    NotaryJurisdiction2: NotaryJurisdiction2Schema,
    NotificationDefaults2: NotificationDefaults2Schema,
    SigningGroupUsers2: SigningGroupUsers2Schema,
    TemplateCustomFields2: TemplateCustomFields2Schema,
    TemplateRecipients2: TemplateRecipients2Schema,
    AccessCodeFormat: AccessCodeFormatSchema,
    AccountAddress: AccountAddressSchema,
    AccountIdentityInputOption: AccountIdentityInputOptionSchema,
    AccountIdentityVerificationWorkflow: AccountIdentityVerificationWorkflowSchema,
    AccountMinimumPasswordLength: AccountMinimumPasswordLengthSchema,
    AccountNotification: AccountNotificationSchema,
    AccountPasswordExpirePasswordDays: AccountPasswordExpirePasswordDaysSchema,
    AccountPasswordLockoutDurationMinutes: AccountPasswordLockoutDurationMinutesSchema,
    AccountPasswordLockoutDurationType: AccountPasswordLockoutDurationTypeSchema,
    AccountPasswordMinimumPasswordAgeDays: AccountPasswordMinimumPasswordAgeDaysSchema,
    AccountPasswordQuestionsRequired: AccountPasswordQuestionsRequiredSchema,
    AccountPasswordStrengthType: AccountPasswordStrengthTypeSchema,
    AccountPasswordStrengthTypeOption: AccountPasswordStrengthTypeOptionSchema,
    AccountRoleSettings: AccountRoleSettingsSchema,
    AccountSettingsInformation: AccountSettingsInformationSchema,
    AccountSharedAccess: AccountSharedAccessSchema,
    AccountSignature: AccountSignatureSchema,
    AccountSignatureDefinition: AccountSignatureDefinitionSchema,
    AccountSignatureProvider: AccountSignatureProviderSchema,
    AccountSignatureProviderOption: AccountSignatureProviderOptionSchema,
    AccountSignaturesInformation: AccountSignaturesInformationSchema,
    AccountUISettings: AccountUISettingsSchema,
    AddOn: AddOnSchema,
    AddressInformation: AddressInformationSchema,
    AddressInformationInput: AddressInformationInputSchema,
    AdminMessage: AdminMessageSchema,
    Agent: AgentSchema,
    AppStoreReceipt: AppStoreReceiptSchema,
    Approve: ApproveSchema,
    AskAnAdmin: AskAnAdminSchema,
    Attachment: AttachmentSchema,
    AuthenticationMethod: AuthenticationMethodSchema,
    AuthenticationStatus: AuthenticationStatusSchema,
    BccEmailAddress: BccEmailAddressSchema,
    BccEmailArchive: BccEmailArchiveSchema,
    BillingPaymentRequest: BillingPaymentRequestSchema,
    BillingPlanInformation: BillingPlanInformationSchema,
    Brand: BrandSchema,
    BrandEmailContent: BrandEmailContentSchema,
    BrandLink: BrandLinkSchema,
    BrandLogos: BrandLogosSchema,
    BrandRequest: BrandRequestSchema,
    BrandResourceUrls: BrandResourceUrlsSchema,
    BrandsRequest: BrandsRequestSchema,
    BulkSendBatchActionRequest: BulkSendBatchActionRequestSchema,
    BulkSendBatchRequest: BulkSendBatchRequestSchema,
    BulkSendRequest: BulkSendRequestSchema,
    BulkSendingCopy: BulkSendingCopySchema,
    BulkSendingCopyCustomField: BulkSendingCopyCustomFieldSchema,
    BulkSendingCopyRecipient: BulkSendingCopyRecipientSchema,
    BulkSendingCopyTab: BulkSendingCopyTabSchema,
    BulkSendingList: BulkSendingListSchema,
    BulksendingCopyDocGenFormField: BulksendingCopyDocGenFormFieldSchema,
    CaptiveRecipient: CaptiveRecipientSchema,
    CaptiveRecipientInformation: CaptiveRecipientInformationSchema,
    CarbonCopy: CarbonCopySchema,
    CertifiedDelivery: CertifiedDeliverySchema,
    Checkbox: CheckboxSchema,
    ChunkedUploadRequest: ChunkedUploadRequestSchema,
    CloudStorageProvider: CloudStorageProviderSchema,
    Comment: CommentSchema,
    CommentThread: CommentThreadSchema,
    CommissionCounty: CommissionCountySchema,
    CommissionExpiration: CommissionExpirationSchema,
    CommissionNumber: CommissionNumberSchema,
    CommissionState: CommissionStateSchema,
    Company: CompanySchema,
    CompositeTemplate: CompositeTemplateSchema,
    ConditionalRecipientRule: ConditionalRecipientRuleSchema,
    ConditionalRecipientRuleCondition: ConditionalRecipientRuleConditionSchema,
    ConditionalRecipientRuleFilter: ConditionalRecipientRuleFilterSchema,
    ConnectCustomConfiguration: ConnectCustomConfigurationSchema,
    ConnectEventData: ConnectEventDataSchema,
    ConnectFailureFilter: ConnectFailureFilterSchema,
    ConnectHistoricalEnvelopeRepublish: ConnectHistoricalEnvelopeRepublishSchema,
    ConnectOAuthConfig: ConnectOAuthConfigSchema,
    ConnectSalesforceField: ConnectSalesforceFieldSchema,
    ConnectSalesforceObject: ConnectSalesforceObjectSchema,
    ConnectUserObject: ConnectUserObjectSchema,
    ConsentDetails: ConsentDetailsSchema,
    ConsoleViewRequest: ConsoleViewRequestSchema,
    ConsumerDisclosure: ConsumerDisclosureSchema,
    Contact: ContactSchema,
    ContactModRequest: ContactModRequestSchema,
    ContactPhoneNumber: ContactPhoneNumberSchema,
    CorrectViewRequest: CorrectViewRequestSchema,
    Country: CountrySchema,
    CreditCardInformation: CreditCardInformationSchema,
    Currency: CurrencySchema,
    CurrencyFeatureSetPrice: CurrencyFeatureSetPriceSchema,
    CustomField: CustomFieldSchema,
    CustomSettingsInformation: CustomSettingsInformationSchema,
    Date: DateSchema,
    DateSigned: DateSignedSchema,
    DateStampProperties: DateStampPropertiesSchema,
    Decline: DeclineSchema,
    DelayedRouting: DelayedRoutingSchema,
    DelegationInfo: DelegationInfoSchema,
    DiagnosticsSettingsInformation: DiagnosticsSettingsInformationSchema,
    DirectDebitProcessorInformation: DirectDebitProcessorInformationSchema,
    DobInformationInput: DobInformationInputSchema,
    DocGenFormField: DocGenFormFieldSchema,
    DocGenSyntaxError: DocGenSyntaxErrorSchema,
    Document: DocumentSchema,
    DocumentFieldsInformation: DocumentFieldsInformationSchema,
    DocumentHtmlCollapsibleDisplaySettings: DocumentHtmlCollapsibleDisplaySettingsSchema,
    DocumentHtmlDefinition: DocumentHtmlDefinitionSchema,
    DocumentHtmlDisplayAnchor: DocumentHtmlDisplayAnchorSchema,
    DocumentHtmlDisplaySettings: DocumentHtmlDisplaySettingsSchema,
    DocumentTemplate: DocumentTemplateSchema,
    DocumentTemplateList: DocumentTemplateListSchema,
    DocumentVisibility: DocumentVisibilitySchema,
    DocumentVisibilityList: DocumentVisibilityListSchema,
    DowngradeBillingPlanInformation: DowngradeBillingPlanInformationSchema,
    Draw: DrawSchema,
    ENoteConfiguration: ENoteConfigurationSchema,
    Editor: EditorSchema,
    Email: EmailSchema,
    EmailAddress: EmailAddressSchema,
    EmailSettings: EmailSettingsSchema,
    Envelope: EnvelopeSchema,
    EnvelopeAttachmentsRequest: EnvelopeAttachmentsRequestSchema,
    EnvelopeCustomMetadata: EnvelopeCustomMetadataSchema,
    EnvelopeDefinition: EnvelopeDefinitionSchema,
    EnvelopeDelayRule: EnvelopeDelayRuleSchema,
    EnvelopeDocument: EnvelopeDocumentSchema,
    EnvelopeEvent: EnvelopeEventSchema,
    EnvelopeId: EnvelopeIdSchema,
    EnvelopeIdsRequest: EnvelopeIdsRequestSchema,
    EnvelopeMetadata: EnvelopeMetadataSchema,
    EnvelopeNotificationRequest: EnvelopeNotificationRequestSchema,
    EnvelopePurgeConfiguration: EnvelopePurgeConfigurationSchema,
    EnvelopeTemplate: EnvelopeTemplateSchema,
    EnvelopeTransferRule: EnvelopeTransferRuleSchema,
    EnvelopeTransferRuleInformation: EnvelopeTransferRuleInformationSchema,
    EnvelopeTransferRuleRequest: EnvelopeTransferRuleRequestSchema,
    ErrorDetails: ErrorDetailsSchema,
    EventNotification: EventNotificationSchema,
    EventResult: EventResultSchema,
    Expirations: ExpirationsSchema,
    ExternalDocumentSources: ExternalDocumentSourcesSchema,
    ExternalPrimaryAccountRecipientAuthRequirements:
      ExternalPrimaryAccountRecipientAuthRequirementsSchema,
    FavoriteTemplatesContentItem: FavoriteTemplatesContentItemSchema,
    FavoriteTemplatesInfo: FavoriteTemplatesInfoSchema,
    FeatureAvailableMetadata: FeatureAvailableMetadataSchema,
    FeatureSet: FeatureSetSchema,
    Filter: FilterSchema,
    FirstName: FirstNameSchema,
    Folder: FolderSchema,
    FolderItemV2: FolderItemV2Schema,
    FolderSharedItem: FolderSharedItemSchema,
    FoldersRequest: FoldersRequestSchema,
    ForgottenPasswordInformation: ForgottenPasswordInformationSchema,
    FormulaTab: FormulaTabSchema,
    FullName: FullNameSchema,
    GraphicsContext: GraphicsContextSchema,
    Group: GroupSchema,
    GroupInformation: GroupInformationSchema,
    IdCheckConfiguration: IdCheckConfigurationSchema,
    IdCheckInformationInput: IdCheckInformationInputSchema,
    IdCheckSecurityStep: IdCheckSecurityStepSchema,
    InPersonSigner: InPersonSignerSchema,
    InitialHere: InitialHereSchema,
    InlineTemplate: InlineTemplateSchema,
    Intermediary: IntermediarySchema,
    Jurisdiction: JurisdictionSchema,
    JurisdictionSummary: JurisdictionSummarySchema,
    LastName: LastNameSchema,
    LinkedExternalPrimaryAccount: LinkedExternalPrimaryAccountSchema,
    List: ListSchema,
    ListCustomField: ListCustomFieldSchema,
    ListItem: ListItemSchema,
    LocalePolicy: LocalePolicySchema,
    LocalePolicyTab: LocalePolicyTabSchema,
    LockRequest: LockRequestSchema,
    MatchBox: MatchBoxSchema,
    MemberGroupSharedItem: MemberGroupSharedItemSchema,
    MemberSharedItems: MemberSharedItemsSchema,
    MergeField: MergeFieldSchema,
    Money: MoneySchema,
    NameValue: NameValueSchema,
    NewAccountDefinition: NewAccountDefinitionSchema,
    NewUsersDefinition: NewUsersDefinitionSchema,
    Notarize: NotarizeSchema,
    NotaryContactDetails: NotaryContactDetailsSchema,
    NotaryHost: NotaryHostSchema,
    NotaryRecipient: NotaryRecipientSchema,
    NotarySeal: NotarySealSchema,
    Note: NoteSchema,
    Notification: NotificationSchema,
    NotificationDefaultSettings: NotificationDefaultSettingsSchema,
    Number: NumberSchema,
    Numerical: NumericalSchema,
    OfflineAttributes: OfflineAttributesSchema,
    Page: PageSchema,
    PageRequest: PageRequestSchema,
    Participant: ParticipantSchema,
    PathExtendedElement: PathExtendedElementSchema,
    PaymentDetails: PaymentDetailsSchema,
    PaymentLineItem: PaymentLineItemSchema,
    PaymentProcessorInformation: PaymentProcessorInformationSchema,
    PaymentSignerValues: PaymentSignerValuesSchema,
    PermissionProfile: PermissionProfileSchema,
    PhoneNumber: PhoneNumberSchema,
    PlanInformation: PlanInformationSchema,
    PolyLine: PolyLineSchema,
    PolyLineOverlay: PolyLineOverlaySchema,
    PowerForm: PowerFormSchema,
    PowerFormRecipient: PowerFormRecipientSchema,
    PowerFormsRequest: PowerFormsRequestSchema,
    PrefillTabs: PrefillTabsSchema,
    PropertyMetadata: PropertyMetadataSchema,
    Province: ProvinceSchema,
    PurchasedEnvelopesInformation: PurchasedEnvelopesInformationSchema,
    Radio: RadioSchema,
    RadioGroup: RadioGroupSchema,
    RecipientAdditionalNotification: RecipientAdditionalNotificationSchema,
    RecipientAttachment: RecipientAttachmentSchema,
    RecipientDomain: RecipientDomainSchema,
    RecipientEmailNotification: RecipientEmailNotificationSchema,
    RecipientEvent: RecipientEventSchema,
    RecipientGroup: RecipientGroupSchema,
    RecipientIdentityInputOption: RecipientIdentityInputOptionSchema,
    RecipientIdentityPhoneNumber: RecipientIdentityPhoneNumberSchema,
    RecipientIdentityVerification: RecipientIdentityVerificationSchema,
    RecipientOption: RecipientOptionSchema,
    RecipientPhoneAuthentication: RecipientPhoneAuthenticationSchema,
    RecipientPhoneNumber: RecipientPhoneNumberSchema,
    RecipientPreviewRequest: RecipientPreviewRequestSchema,
    RecipientProofFile: RecipientProofFileSchema,
    RecipientRouting: RecipientRoutingSchema,
    RecipientRules: RecipientRulesSchema,
    RecipientSMSAuthentication: RecipientSMSAuthenticationSchema,
    RecipientSignatureInformation: RecipientSignatureInformationSchema,
    RecipientSignatureProvider: RecipientSignatureProviderSchema,
    RecipientSignatureProviderOptions: RecipientSignatureProviderOptionsSchema,
    RecipientTokenClientURLs: RecipientTokenClientURLsSchema,
    RecipientViewRequest: RecipientViewRequestSchema,
    ReferralInformation: ReferralInformationSchema,
    Reminders: RemindersSchema,
    ReturnUrlRequest: ReturnUrlRequestSchema,
    ScheduledSending: ScheduledSendingSchema,
    SealIdentifier: SealIdentifierSchema,
    SealSign: SealSignSchema,
    SenderCompany: SenderCompanySchema,
    SenderEmailNotifications: SenderEmailNotificationsSchema,
    SenderName: SenderNameSchema,
    ServerTemplate: ServerTemplateSchema,
    SettingsMetadata: SettingsMetadataSchema,
    SharedItem: SharedItemSchema,
    SignHere: SignHereSchema,
    SignatureGroup: SignatureGroupSchema,
    SignatureGroupDef: SignatureGroupDefSchema,
    SignatureProviderRequiredOption: SignatureProviderRequiredOptionSchema,
    SignatureType: SignatureTypeSchema,
    SignatureUser: SignatureUserSchema,
    SignatureUserDef: SignatureUserDefSchema,
    Signer: SignerSchema,
    SignerAttachment: SignerAttachmentSchema,
    SignerEmailNotifications: SignerEmailNotificationsSchema,
    SigningGroup: SigningGroupSchema,
    SigningGroupInformation: SigningGroupInformationSchema,
    SigningGroupUser: SigningGroupUserSchema,
    SmartContractInformation: SmartContractInformationSchema,
    SmartSection: SmartSectionSchema,
    SmartSectionAnchorPosition: SmartSectionAnchorPositionSchema,
    SmartSectionCollapsibleDisplaySettings: SmartSectionCollapsibleDisplaySettingsSchema,
    SmartSectionDisplaySettings: SmartSectionDisplaySettingsSchema,
    SocialAccountInformation: SocialAccountInformationSchema,
    SocialAuthentication: SocialAuthenticationSchema,
    Ssn: SsnSchema,
    Ssn4InformationInput: Ssn4InformationInputSchema,
    Ssn9InformationInput: Ssn9InformationInputSchema,
    Stamp: StampSchema,
    TabAccountSettings: TabAccountSettingsSchema,
    TabGroup: TabGroupSchema,
    TabMetadata: TabMetadataSchema,
    Tabs: TabsSchema,
    TemplateDocumentVisibilityList: TemplateDocumentVisibilityListSchema,
    TemplateNotificationRequest: TemplateNotificationRequestSchema,
    TemplateRole: TemplateRoleSchema,
    TemplateSharedItem: TemplateSharedItemSchema,
    TemplateTabs: TemplateTabsSchema,
    Text: TextSchema,
    TextCustomField: TextCustomFieldSchema,
    Title: TitleSchema,
    UsageHistory: UsageHistorySchema,
    UserAccountManagementGranularInformation: UserAccountManagementGranularInformationSchema,
    UserInfo: UserInfoSchema,
    UserInfoList: UserInfoListSchema,
    UserInformation: UserInformationSchema,
    UserInformationList: UserInformationListSchema,
    UserProfile: UserProfileSchema,
    UserSettingsInformation: UserSettingsInformationSchema,
    UserSharedItem: UserSharedItemSchema,
    UserSignature: UserSignatureSchema,
    UserSignatureDefinition: UserSignatureDefinitionSchema,
    UserSignaturesInformation: UserSignaturesInformationSchema,
    View: ViewSchema,
    Watermark: WatermarkSchema,
    Witness: WitnessSchema,
    Workflow: WorkflowSchema,
    WorkflowStep: WorkflowStepSchema,
    Workspace: WorkspaceSchema,
    WorkspaceItem: WorkspaceItemSchema,
    WorkspaceItemList: WorkspaceItemListSchema,
    WorkspaceSettings: WorkspaceSettingsSchema,
    WorkspaceUser: WorkspaceUserSchema,
    WorkspaceUserAuthorization: WorkspaceUserAuthorizationSchema,
    Zip: ZipSchema,
  })
  .get('/v2.1', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Resources'],
      summary: 'Lists resources for REST version specified',
      description:
        'Retrieves the base resources available for the eSignature REST API.\n\nYou do not need an integrator key to view the REST API versions and resources.\n\n',
      operationId: 'ServiceInformation_GetResourceInformation',
    },
  })
  .post('/v2.1/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NewAccountDefinition',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Creates new accounts.',
      description:
        'Creates new DocuSign accounts.\nYou can use this method to create\na single account\nor up to 100 accounts at a time.\n\n**Note:**  This method is restricted to partner integrations.\nYou must work with DocuSign Professional Services\nor DocuSign Business Development,\nwho will provide you with the Distributor Code\nand Distributor Password\nthat you need to include in the request body.\n\n\nWhen creating a single account,\nthe body of the request is a\n[`newAccountRequest`][newAccountRequest]\nobject.\n\nExample:\n\n```\n{\n  "newAccountRequest": [\n    {\n      "accountName":"Test Account",\n      "distributorCode":"MY_DIST_CODE",\n      "distributorPassword":"MY_DIST_PWD",\n      "initialUser":{\n        "email":"user@emaildomain.com",\n        "firstName":"John",\n        "middleName": "Harry",\n        "lastName":"Doe",\n        "suffixName": "",\n        "userName": "John Doe",\n        "jobTitle": "Engineer",\n        "company": "Test Company"\n      },\n      "addressInformation":{\n        "address1": "1234 Main Street",\n        "address2": "Suite 100",\n        "city": "Seattle",\n        "state": "WA",\n        "postalCode": "98101",\n        "country": "US",\n        "phone": "1234567890",\n        "fax": "1234567891"\n      },\n      "planInformation":{\n        "planId":"37085696-xxxx-xxxx-xxxx-7ea067752959"\n      },\n      "referralInformation":{\n        "includedSeats": "1",\n        "referralCode": "code",\n        "referrerName": "name"\n      }\n    }\n  ]\n}\n\n```\nIf the request succeeds,\nit returns a\n201 (Created) HTTP response code.\nThe response returns the new account ID, password, and the default user\ninformation for each newly created account.\n\n\nWhen creating multiple accounts,\nthe body of the request is a\n`newAccountRequests`\nobject,\nwhich contains one or more\n[`newAccountDefinition`][newAccountDefinition]\nobjects.\nYou can create up to 100 new accounts\nat a time this way.\n\nThe body for a multi-account\ncreation request\nlooks like this in JSON:\n\n```\n{\n  "newAccountRequests": [\n    {\n      "accountName": "accountone",\n      . . .\n    },\n    {\n      "accountName": "accounttwo",\n      . . .\n    }\n  ]\n}\n```\n\nA multi-account request\nlooks like this in XML:\n\n```\n<newAccountsDefinition xmlns:i="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://www.docusign.com/restapi">\n  <newAccountRequests>\n    <newAccountDefinition>\n      . . .\n    </newAccountDefinition>\n    <newAccountDefinition>\n      . . .\n    </newAccountDefinition>\n  </newAccountRequests>\n</newAccountsDefinition>\n```\n\nA multi-account creation request\nmay succeed (report a 201 code)\neven if some accounts could not be created.\nIn this case, the `errorDetails` property\nin the response contains specific information\nabout the failure.\n\n\n\n[newAccountDefinition]: #/definitions/newAccountDefinition\n[nameValue]: #/definitions/nameValue\n[newAccountRequest]: #/definitions/newAccountRequest\n',
      operationId: 'Accounts_PostAccounts',
    },
  })
  .get('/v2.1/accounts/provisioning', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Retrieves the account provisioning information for the account.',
      description: 'Retrieves the account provisioning information for the account.',
      operationId: 'Accounts_GetProvisioning',
    },
  })
  .get('/v2.1/accounts/:accountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Accounts_GetAccountParams,
    query: V21Model.Accounts_GetAccountQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Retrieves the account information for the specified account.',
      description: 'Retrieves the account information for the specified account.',
      operationId: 'Accounts_GetAccount',
    },
  })
  .delete('/v2.1/accounts/:accountId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.Accounts_DeleteAccountParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Deletes the specified account.',
      description:
        'This closes the specified account. You must be an account admin to close your account. Once closed, an account must be reopened by DocuSign.',
      operationId: 'Accounts_DeleteAccount',
    },
  })
  .get('/v2.1/accounts/:accountId/billing_charges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.BillingCharges_GetAccountBillingChargesParams,
    query: V21Model.BillingCharges_GetAccountBillingChargesQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Gets list of recurring and usage charges for the account.',
      description:
        'Retrieves the list of recurring and usage charges for the account. This can be used to determine the charge structure and usage of charge plan items. \n\nPrivileges required: account administrator ',
      operationId: 'BillingCharges_GetAccountBillingCharges',
    },
  })
  .get('/v2.1/accounts/:accountId/billing_invoices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.BillingInvoices_GetBillingInvoicesParams,
    query: V21Model.BillingInvoices_GetBillingInvoicesQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Get a List of Billing Invoices',
      description:
        'Retrieves a list of invoices for the account. If the from date or to date queries are not specified, the response returns invoices for the last 365 days.\n\nPrivileges required: account administrator ',
      operationId: 'BillingInvoices_GetBillingInvoices',
    },
  })
  .get('/v2.1/accounts/:accountId/billing_invoices/:invoiceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.BillingInvoices_GetBillingInvoiceParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Retrieves a billing invoice.',
      description:
        "Retrieves the specified invoice.\n\n**Note:** If the `pdfAvailable` property in the response is set to *true*, you can download a PDF version of the invoice. To download the PDF, make the call again and change the value of the `Accept` property in the header to `Accept: application/pdf`.\n\nPrivileges required: account administrator\n\nThe response returns a list of charges and information about the charges. Quantities are usually shown as 'unlimited' or an integer. Amounts are shown in the currency set for the account.\n\n**Response**\nThe following table provides a description of the different `chargeName` property values. The information will grow as more chargeable items are added to the system.\n\n| chargeName | Description |\n| --- | --- |\n| id_check | ID Check Charge |\n| in_person_signing | In Person Signing charge |\n| envelopes Included | Sent Envelopes for the account |\n| age_verify | Age verification check |\n| ofac | OFAC Check |\n| id_confirm | ID confirmation check |\n| student_authentication | STAN PIN authentication check |\n| wet_sign_fax | Pages for returning signed documents by fax |\n| attachment_fax | Pages for returning attachments by fax |\n| phone_authentication | Phone authentication charge |\n| powerforms | PowerForm envelopes sent |\n| signer_payments | Payment processing charge |\n| outbound_fax | Send by fax charge |\n| bulk_recipient_envelopes | Bulk Recipient Envelopes sent |\n| sms_authentications | SMS authentication charge |\n| saml_authentications | SAML authentication charge |\n| express_signer_certificate | DocuSign Express Certificate charge |\n| personal_signer_certificate | Personal Signer Certificate charge |\n| safe_certificate | SAFE BioPharma Signer Certificate charge |\n| seats | Included active seats charge |\n| open_trust_certificate | OpenTrust Signer Certificate charge |",
      operationId: 'BillingInvoices_GetBillingInvoice',
    },
  })
  .get('/v2.1/accounts/:accountId/billing_invoices_past_due', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.BillingInvoices_GetBillingInvoicesPastDueParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Get a list of past due invoices.',
      description:
        'Returns a list past due invoices for the account and notes if payment can be made through the REST API. \n\nPrivileges Required: account administrator',
      operationId: 'BillingInvoices_GetBillingInvoicesPastDue',
    },
  })
  .get('/v2.1/accounts/:accountId/billing_payments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.BillingPayments_GetPaymentListParams,
    query: V21Model.BillingPayments_GetPaymentListQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Gets payment information for one or more payments.',
      description:
        'Retrieves a list containing information about one or more payments. If the from date or to date queries are not used, the response returns payment information for the last 365 days. \n\nPrivileges required: account administrator ',
      operationId: 'BillingPayments_GetPaymentList',
    },
  })
  .post('/v2.1/accounts/:accountId/billing_payments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.BillingPayments_PostPaymentParams,
    body: 'BillingPaymentRequest',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Posts a payment to a past due invoice.',
      description:
        'Posts a payment to a past due invoice.\n\nThis method can only be used if the `paymentAllowed` value for a past due invoice is true. This can be determined calling [Billing::listInvoicesPastDue](/docs/esign-rest-api/reference/billing/invoices/listpastdue/).\n\nThe response returns information for a single payment\nif a payment ID was used in the endpoint, or a list of payments.\nIf the from date or to date queries or payment ID are not used,\nthe response returns payment information for the last 365 days.\n\nIf the request was for a single payment ID, the `nextUri` and `previousUri` properties are not returned.\n\nPrivileges required: account administrator\n',
      operationId: 'BillingPayments_PostPayment',
    },
  })
  .get('/v2.1/accounts/:accountId/billing_payments/:paymentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.BillingPayments_GetPaymentParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Gets billing payment information for a specific payment.',
      description:
        'Retrieves the information for a specified payment. \n\nPrivileges required: account administrator ',
      operationId: 'BillingPayments_GetPayment',
    },
  })
  .get('/v2.1/accounts/:accountId/billing_plan', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.BillingPlan_GetBillingPlanParams,
    query: V21Model.BillingPlan_GetBillingPlanQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['BillingPlans'],
      summary: 'Get Account Billing Plan',
      description:
        'Retrieves the billing plan information for the specified account, including the current billing plan, successor plans, billing address, and billing credit card.\n\nBy default the successor plan and credit card information is included in the response. You can exclude this information from the response by adding the appropriate optional query string and setting it to **false.**\n\nResponse\n\nThe response returns the billing plan information, including the currency code, for the plan. The `billingPlan` and `succesorPlans` property values are the same as those shown in the [Billing: getBillingPlan](/docs/esign-rest-api/reference/billing/billingplans/get/) reference. the `billingAddress` and `creditCardInformation` property values are the same as those shown in the [Billing: updatePlan](/docs/esign-rest-api/reference/billing/billingplans/update/) reference.\n\n**Note:** When credit card number information displays, a mask is applied to the response so that only the last 4 digits of the card number are visible.\n',
      operationId: 'BillingPlan_GetBillingPlan',
    },
  })
  .put('/v2.1/accounts/:accountId/billing_plan', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.BillingPlan_PutBillingPlanParams,
    query: V21Model.BillingPlan_PutBillingPlanQuery,
    body: 'BillingPlanInformation',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['BillingPlans'],
      summary: 'Updates an account billing plan.',
      description:
        'Updates the billing plan information, billing address, and credit card information for the specified account.',
      operationId: 'BillingPlan_PutBillingPlan',
    },
  })
  .get('/v2.1/accounts/:accountId/billing_plan/credit_card', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.BillingPlan_GetCreditCardInfoParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['BillingPlans'],
      summary: 'Get credit card information',
      description:
        'This method returns information about a credit card associated with an account.',
      operationId: 'BillingPlan_GetCreditCardInfo',
    },
  })
  .get('/v2.1/accounts/:accountId/billing_plan/downgrade', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.BillingPlan_GetDowngradeRequestBillingInfoParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['BillingPlans'],
      summary: 'Returns downgrade plan information for the specified account.',
      operationId: 'BillingPlan_GetDowngradeRequestBillingInfo',
    },
  })
  .put('/v2.1/accounts/:accountId/billing_plan/downgrade', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.BillingPlan_PutDowngradeAccountBillingPlanParams,
    body: 'DowngradeBillingPlanInformation',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['BillingPlans'],
      summary: 'Queues downgrade billing plan request for an account.',
      operationId: 'BillingPlan_PutDowngradeAccountBillingPlan',
    },
  })
  .put('/v2.1/accounts/:accountId/billing_plan/purchased_envelopes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.PurchasedEnvelopes_PutPurchasedEnvelopesParams,
    body: 'PurchasedEnvelopesInformation',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['BillingPlans'],
      summary: 'Reserved: Purchase additional envelopes.',
      description:
        'Reserved: At this time, this endpoint is limited to DocuSign internal use only. Completes the purchase of envelopes for your account. The actual purchase is done as part of an internal workflow interaction with an envelope vendor.',
      operationId: 'PurchasedEnvelopes_PutPurchasedEnvelopes',
    },
  })
  .get('/v2.1/accounts/:accountId/brands', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Brands_GetBrandsParams,
    query: V21Model.Brands_GetBrandsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountBrands'],
      summary: 'Gets a list of brands.',
      description:
        'This method returns details about all of the brands associated with an account,\nincluding the default brand profiles.\n\nEither or both of the following settings must be enabled for the account to use this method:\n\n- `canSelfBrandSign`\n- `canSelfBrandSend`\n\n### Related topics\n\n- [How to create a brand](/docs/esign-rest-api/how-to/create-brand/)\n',
      operationId: 'Brands_GetBrands',
    },
  })
  .post('/v2.1/accounts/:accountId/brands', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Brands_PostBrandsParams,
    body: 'Brand',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountBrands'],
      summary: 'Creates one or more brand profiles for an account.',
      description:
        'This method creates one or more brand profile files for an account.\n\nTo specify logos for the brand,\nuse the\n[AccountBrands: updateLogo](/docs/esign-rest-api/reference/accounts/accountbrands/updatelogo/)\nmethod\nafter you create the brand.\n\n\nEither or both of the following settings must be enabled for the account to use this method:\n\n- `canSelfBrandSign`\n- `canSelfBrandSend`\n\n### Related topics\n\n- [How to create a brand](/docs/esign-rest-api/how-to/create-brand/)\n',
      operationId: 'Brands_PostBrands',
    },
  })
  .delete('/v2.1/accounts/:accountId/brands', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Brands_DeleteBrandsParams,
    body: 'BrandsRequest',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountBrands'],
      summary: 'Deletes one or more brand profiles.',
      description:
        'This method deletes one or more brand profiles from an account, based on the brand IDs that you include in the `brandsRequest`.\n\nEither or both of the following settings must be enabled for the account to use this method:\n\n- `canSelfBrandSign`\n- `canSelfBrandSend`\n\n### Related topics\n\n- [How to create a brand](/docs/esign-rest-api/how-to/create-brand/)\n',
      operationId: 'Brands_DeleteBrands',
    },
  })
  .get('/v2.1/accounts/:accountId/brands/:brandId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Brand_GetBrandParams,
    query: V21Model.Brand_GetBrandQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountBrands'],
      summary: 'Gets information about a brand.',
      description:
        'This method returns details about an account brand.\n\n**Note:** Branding for either signing or sending must be enabled for the account (`canSelfBrandSend` , `canSelfBrandSign`, or both of these account settings must be **true**).',
      operationId: 'Brand_GetBrand',
    },
  })
  .put('/v2.1/accounts/:accountId/brands/:brandId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Brand_PutBrandParams,
    query: V21Model.Brand_PutBrandQuery,
    body: 'Brand',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountBrands'],
      summary: 'Updates an existing brand.',
      description:
        'This method updates an account brand. \n\n**Note:** Branding for either signing or sending must be enabled for the account (`canSelfBrandSend` , `canSelfBrandSign`, or both of these account settings must be **true**).',
      operationId: 'Brand_PutBrand',
    },
  })
  .delete('/v2.1/accounts/:accountId/brands/:brandId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.Brand_DeleteBrandParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountBrands'],
      summary: 'Deletes a brand.',
      description:
        'This method deletes a brand from an account.\n\n**Note:** Branding for either signing or sending must be enabled for the account (`canSelfBrandSend` , `canSelfBrandSign`, or both of these account settings must be **true**).',
      operationId: 'Brand_DeleteBrand',
    },
  })
  .get('/v2.1/accounts/:accountId/brands/:brandId/file', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.BrandExport_GetBrandExportFileParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountBrands'],
      summary: 'Exports a brand.',
      description:
        'This method exports information about a brand to an XML file.\n\n**Note:** Branding for either signing or sending must be enabled for the account (`canSelfBrandSend` , `canSelfBrandSign`, or both of these account settings must be **true**).',
      operationId: 'BrandExport_GetBrandExportFile',
    },
  })
  .get('/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.BrandLogo_GetBrandLogoParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountBrands'],
      summary: 'Gets a brand logo.',
      description:
        'This method returns a specific logo that is used in a brand.\n\n**Note:** Branding for either signing or sending must be enabled for the account (`canSelfBrandSend` , `canSelfBrandSign`, or both of these account settings must be **true**).',
      operationId: 'BrandLogo_GetBrandLogo',
    },
  })
  .put('/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.BrandLogo_PutBrandLogoParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountBrands'],
      summary: 'Updates a brand logo.',
      description:
        'This method updates a single brand logo.\n\nYou pass in the new version of the resource in the `Content-Disposition` header. Example:\n\n`Content-Disposition: form-data; name="file"; filename="logo.jpg"`\n\n**Note:** Branding for either signing or sending must be enabled for the account (`canSelfBrandSend` , `canSelfBrandSign`, or both of these account settings must be **true**).',
      operationId: 'BrandLogo_PutBrandLogo',
    },
  })
  .delete('/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.BrandLogo_DeleteBrandLogoParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountBrands'],
      summary: 'Deletes a brand logo.',
      description:
        'This method deletes a single logo from an account brand.\n\n**Note:** Branding for either signing or sending must be enabled for the account (`canSelfBrandSend` , `canSelfBrandSign`, or both of these account settings must be **true**).',
      operationId: 'BrandLogo_DeleteBrandLogo',
    },
  })
  .get('/v2.1/accounts/:accountId/brands/:brandId/resources', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.BrandResources_GetBrandResourcesListParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountBrands'],
      summary: 'Returns metadata about the branding resources for an account.',
      description:
        'This method returns metadata about the branding resources that are associated with an account.\n\n**Note:** Branding for either signing or sending must be enabled for the account (`canSelfBrandSend` , `canSelfBrandSign`, or both of these account settings must be **true**).',
      operationId: 'BrandResources_GetBrandResourcesList',
    },
  })
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/resources/:resourceContentType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.BrandResources_GetBrandResourcesParams,
      query: V21Model.BrandResources_GetBrandResourcesQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['AccountBrands'],
        summary: 'Returns a branding resource file.',
        description:
          'This method returns a specific branding resource file.\n\nA brand uses a set of brand resource files to control the sending, signing, email message, and captive (embedded) signing experiences.  You can modify the default email messages and formats in these files and upload them to your brand to customize the user experience.\n\n**Important:** When you upload a modified resource file, only the elements that differ from the master resource file are saved as your resource file. Similarly, when you download your resource files, only the modified elements are included in the file. \n\n**Note:** Branding for either signing or sending must be enabled for the account (`canSelfBrandSend` , `canSelfBrandSign`, or both of these account settings must be **true**).',
        operationId: 'BrandResources_GetBrandResources',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/brands/:brandId/resources/:resourceContentType',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.BrandResources_PutBrandResourcesParams,
      body: V21Model.BrandResources_PutBrandResourcesBody,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['AccountBrands'],
        summary: 'Updates a branding resource file.',
        description:
          'This method updates a branding resource file.\n\nYou pass in the new version of the resource file in the `Content-Disposition` header. Example:\n\n`Content-Disposition: form-data; name="file"; filename="DocuSign_SigningResource_4328673.xml"`\n\n**Note:** Branding for either signing or sending must be enabled for the account (`canSelfBrandSend` , `canSelfBrandSign`, or both of these account settings must be **true**).\n\n**Important:** Customizing resource files is an advanced branding configuration option which can significantly impact your account, and should be done only by someone with expertise in XML and HTML. The master resource files are subject to change without notice. If you customize your resource files, after each release, DocuSign recommends you review any changes and update your custom files as needed.\n\nWhen you upload a modified resource file, only the elements that differ from the master resource file are saved as your resource file. Similarly, when you download your resource files, only the modified elements are included in the file.',
        operationId: 'BrandResources_PutBrandResources',
      },
    },
  )
  .get('/v2.1/accounts/:accountId/bulk_send_batch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.BulkSendV2Batch_GetBulkSendBatchesParams,
    query: V21Model.BulkSendV2Batch_GetBulkSendBatchesQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['BulkSend'],
      summary: 'Returns a list of bulk send batch summaries. ',
      description:
        'Returns a summary of bulk send batches.\n\nUse the `batch_ids` query parameter to narrow the list of batches.',
      operationId: 'BulkSendV2Batch_GetBulkSendBatches',
    },
  })
  .get('/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.BulkSendV2Batch_GetBulkSendBatchStatusParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['BulkSend'],
      summary: 'Gets the status of a specific bulk send batch.',
      description:
        'Gets the general status of a specific bulk send batch such as:\n\n- number of successes\n- number pending\n- number of errors\n\nThe `bulkErrors` property of the response object contains more information about the errors.\n\n### Related topics\n\n- [How to bulk send envelopes](/docs/esign-rest-api/how-to/bulk-send-envelopes/)\n',
      operationId: 'BulkSendV2Batch_GetBulkSendBatchStatus',
    },
  })
  .put('/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.BulkSendV2Batch_PutBulkSendBatchStatusParams,
    body: 'BulkSendBatchRequest',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['BulkSend'],
      summary: 'Updates the name of a bulk send batch.',
      description: 'Updates the name of a bulk send batch.',
      operationId: 'BulkSendV2Batch_PutBulkSendBatchStatus',
    },
  })
  .get(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId/envelopes',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.BulkSendV2Envelopes_GetBulkSendBatchEnvelopesParams,
      query: V21Model.BulkSendV2Envelopes_GetBulkSendBatchEnvelopesQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['BulkSend'],
        summary: 'Gets envelopes from a specific bulk send batch.',
        description:
          'This method returns a list of envelopes in a specified bulk batch. Use the query parameters to filter and sort the envelopes by different attributes.',
        operationId: 'BulkSendV2Envelopes_GetBulkSendBatchEnvelopes',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId/:bulkAction',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.BulkSendV2Batch_PutBulkSendBatchActionParams,
      body: 'BulkSendBatchActionRequest',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['BulkSend'],
        summary: 'Applies a bulk action to all envelopes from a specified bulk send.',
        description:
          'Use this endpoint to resend, correct, or void all envelopes from a specified bulk send.',
        operationId: 'BulkSendV2Batch_PutBulkSendBatchAction',
      },
    },
  )
  .get('/v2.1/accounts/:accountId/bulk_send_lists', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.BulkSendV2CRUD_GetBulkSendListsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['BulkSend'],
      summary: 'Gets bulk send lists.',
      description:
        'This method returns a list of bulk send lists belonging to the current user, as well as basic information about each list.',
      operationId: 'BulkSendV2CRUD_GetBulkSendLists',
    },
  })
  .post('/v2.1/accounts/:accountId/bulk_send_lists', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.BulkSendV2CRUD_PostBulkSendListParams,
    body: 'BulkSendingList',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['BulkSend'],
      summary: 'Creates a bulk send list.',
      description:
        "This method creates a bulk send list that you can use to send an envelope to up to 1,000 recipients at once.\n\n### Related topics\n\n- [How to bulk send envelopes](/docs/esign-rest-api/how-to/bulk-send-envelopes/)\n\n### Errors\n\n| Error code                                              | Description                                                                                                                                                                                                                                                                              |\n| :------------------------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| BULK_SEND_MAX_COPIES_EXCEEDED                           | A bulk sending list cannot specify more than XXX copies in the mailing list. Call the settings API endpoint to find the maximum number of copies in a batch allowed for your account. In almost all cases, the default limit is 1000.                                                    |\n| BULK_SEND_RECIPIENT_IDS_MUST_BE_UNIQUE                  | No two recipientIds can be same within a bulkCopy. Same restriction as a regular envelope applies. Specify unique recipient IDs for each recipient within a bulkCopy (model for envelope in mailing list).                                                                               |\n| BULK_SEND_RECIPIENT_ID_REQUIRED                         | If no RoleName is present, recipientID is required in mailing list's bulkCopy. Add a roleName (that coalesces with template/envelope) or a recipientID.                                                                                                                                  |\n| BULK_SEND_RECIPIENT_NAME_REQUIRED                       | Recipient {0} has no name. Specify a name for the recipient.                                                                                                                                                                                                                             |\n| BULK_SEND_EMAIL_ADDRESS_REQUIRED_FOR_EMAIL_RECIPIENT    | Recipient {0} is an email recipient with no email address. Specify an email for the email recipient.                                                                                                                                                                                     |\n| BULK_SEND_FAX_NUMBER_REQUIRED_FOR_FAX_RECIPIENT         | Recipient {0} is a fax recipient with no fax number. Specify a fax number for the fax recipient.                                                                                                                                                                                         |\n| BULK_SEND_FAX_NUMBER_NOT_VALID                          | Recipient {0} specifies fax number {1}, which is not valid. Specify a valid fax number for the fax recipient.                                                                                                                                                                            |\n| BULK_SEND_EMAIL_ADDRESS_NOT_VALID                       | Recipient {0} specifies email address {1}, which is not a valid email address.  Specify a valid email address for the recipient.                                                                                                                                                         |\n| BULK_SEND_PHONE_NUMBER_REQURED_FOR_SMS_AUTH             | Recipient {0} specifies SMS auth, but no number was provided. Specify a phone number for the SMS auth recipient.                                                                                                                                                                         |\n| BULK_SEND_PHONE_NUMBER_INVALID_FOR_SMS_AUTH             | Recipient {0} specifies phone number {1} for SMS auth, which is not valid. Specify a valid phone number for the SMS auth recipient.                                                                                                                                                      |\n| BULK_SEND_ROLE_NAMES_MUST_BE_UNIQUE                     | Recipient role names cannot be duplicated; role {duplicateRecipientRole} appears multiple times. Use unique roleNames for recipients.                                                                                                                                                    |\n| BULK_SEND_CANNOT_USE_BOTH_ROLE_AND_ID_ON_SAME_RECIPIENT | Recipients cannot have both ID and Role; {0} has both. Specify a roleName or recipientId, but not both for the same recipient.                                                                                                                                                           |\n| BULK_SEND_CANNOT_USE_BOTH_ROLE_AND_ID_IN_SAME_LIST      | Cannot use both recipient role and ID in the same list. Specify a roleName or recipientId, but not both in the same list.                                                                                                                                                                |\n| BULK_SEND_INVALID_ID_CHECK_CONFIGURATION                | Recipient {0} specified SMS authentication, but no SMS auth settings were provided. Provide an SMS auth setting (proper ID configuration) if SMS auth is specified.                                                                                                                      |\n| BULK_SEND_INVALID_SBS_INPUT_CONFIGURATION               | Recipient {0} has more than one signature provider specified. Or signingProviderName is not specified. Or Signature provider : {0} is either unknown or not an available pen for this account. One or more SBS configuration is missing or invalid. The error details provide specifics. |\n| BULK_SEND_TAB_LABELS_MUST_BE_UNIQUE                     | Tab label {0} is duplicated. Needs to be unique. Use a unique tab label.                                                                                                                                                                                                                 |\n| BULK_SEND_TAB_LABEL_REQUIRED                            | Tab label is required. Specify a tab label.                                                                                                                                                                                                                                              |\n| BULK_SEND_TAB_VALUE_REQUIRED                            | Tab Label value is required. Specify a value for the tab label.                                                                                                                                                                                                                          |\n| BULK_SEND_ENVELOPE_CUSTOM_FIELD_NAME_MUST_BE_UNIQUE     | Custom fields must have distinct names. The field {0} appears more than once in a copy. Use unique names for custom fields.                                                                                                                                                              |\n| BULK_SEND_ENVELOPE_CUSTOM_FIELD_NAME_REQUIRED           | All custom fields must have names. Specify a name for the custom field.                                                                                                                                                                                                                  |\n| BULK_SEND_ENVELOPE_CUSTOM_FIELD_VALUE_REQUIRED          | Custom field {0} has no value. A custom field can have an empty value, but it cannot have a null value. Specify a value for the custom field.                                                                                                                                            |",
      operationId: 'BulkSendV2CRUD_PostBulkSendList',
    },
  })
  .get('/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.BulkSendV2CRUD_GetBulkSendListParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['BulkSend'],
      summary: 'Gets a specific bulk send list.',
      description:
        'This method returns all of the details associated with a specific bulk send list that belongs to the current user.',
      operationId: 'BulkSendV2CRUD_GetBulkSendList',
    },
  })
  .put('/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.BulkSendV2CRUD_PutBulkSendListParams,
    body: 'BulkSendingList',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['BulkSend'],
      summary: 'Updates a bulk send list.',
      description: 'This method replaces the definition of an existing bulk send list.',
      operationId: 'BulkSendV2CRUD_PutBulkSendList',
    },
  })
  .delete('/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.BulkSendV2CRUD_DeleteBulkSendListParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['BulkSend'],
      summary: 'Deletes a bulk send list.',
      description: 'This method deletes a bulk send list.',
      operationId: 'BulkSendV2CRUD_DeleteBulkSendList',
    },
  })
  .post(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId/send',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.BulkSendV2Send_PostBulkSendRequestParams,
      body: 'BulkSendRequest',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['BulkSend'],
        summary: 'Creates a bulk send request.',
        description:
          "This method initiates the bulk send process. It generates a bulk send request based on an [existing bulk send list][create_list] and an envelope or template.\n\nConsider using the [BulkSend::createBulkSendTestRequest][create_test] method to test your bulk send list for compatibility with the envelope or template that you want to send first. To learn about the complete bulk send flow, see the [Bulk Send overview][BulkSendOverview].\n\nIf the envelopes were successfully queued for asynchronous processing, the response contains a `batchId` that you can use to get the status of the batch. If a failure occurs, the API returns an error message.\n\n**Note:** Partial success or failure generally does not occur. Only the entire batch is queued for asynchronous processing.\n\n### Related topics\n\n- [How to bulk send envelopes](/docs/esign-rest-api/how-to/bulk-send-envelopes/)\n\n\n### Errors\n\nThis method returns the following errors:\n\n| Error code                                                 | Description                                                                                                                                                                                                                                                                                            |\n| :--------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| BULK_SEND_ENVELOPE_NOT_IN_SENDABLE_STATE                   | Envelope {0} is not in a sendable state. The envelope is not complete. Make sure it has a sendable status, such as `created`.                                                                                                                                                                          |\n| BULK_SEND_ENVELOPE_LIST_CONTAINS_NO_COPIES                 | Cannot send an envelope with a bulk sending list which contains no copies.  The list you're trying to bulk send is empty. Make sure the bulk sending list you're using contains recipients.                                                                                                            |\n| BULK_SEND_ENVELOPE_LIST_CONTAINS_TOO_MANY_COPIES           | Bulk sending list contains more than {0} copies. The list you're trying to bulk send will cause your account to exceed the 1,000-copy limit imposed for all accounts. Try sending two or more separate lists.                                                                                          |\n| BULK_SEND_ENVELOPE_CANNOT_BE_NULL                          | Cannot send a bulk list without an envelope. Specify the envelope ID or template ID for the envelope you want to bulk send.                                                                                                                                                                            |\n| BULK_SEND_BLOB_STORE_ERROR                                 | Could not save copy of bulk sending list. An error writing to the database occurred. Try again. If the error persists, contact DocuSign Support.                                                                                                                                                       |\n| BULK_SEND_ACCOUNT_HAS_TOO_MANY_QUEUED_ENVELOPES            | Cannot send this bulk sending list because doing so would exceed the maximum of {maxCopies} in-flight envelopes. This account currently has {unprocessedEnvelopes} envelopes waiting to be processed. Please try again later.\" .Try again later, or contact DocuSign Support to request a higher tier. |\n| BULK_SEND_ENVELOPE_NOT_FOUND                               | Envelope {envelopeOrTemplateId} does not exist or you do not have permission to access it. The envelopeId or templateId specified could not be found. Specify a valid value.                                                                                                                           |\n| BULK_SEND_LIST_NOT_FOUND                                   | Bulk Sending list {listId} does not exist or you do not have permission to access it. The mailingListId specified could not be found. Specify a valid value.                                                                                                                                           |\n| BULK_SEND_ENVELOPE_HAS_NO_RECIPIENTS                       | Bulk sending copy contains recipients, but the specified envelope does not. The recipients on the envelope and the bulk send list do not match. Make sure the envelope and list are compatible for sending.                                                                                            |\n| BULK_SEND_RECIPIENT_ID_DOES_NOT_EXIST_IN_ENVELOPE          | Recipient {0} does not exist in the envelope. Add the missing recipient to the envelope.                                                                                                                                                                                                               |\n| BULK_SEND_RECIPIENT_ID_DOES_NOT_MATCH                      | Recipient ID {envelopeMember.ID} does not match. Make sure the recipient information in the list and the envelope match up.                                                                                                                                                                            |\n| BULK_SEND_ENVELOPE_HAS_BULK_RECIPIENT                      | Recipient {0} is a bulk recipient.  This is not supported. No legacy 'bulk recipient' allowed. In v2.1 of the eSignature API, you must use a bulk send list instead of a bulk recipient. See the API documentation for details.                                                                        |\n| BULK_SEND_RECIPIENT_ROLE_DOES_NOT_MATCH                    | Recipient Role {envelopeMember.RoleName} does not match. Make sure the recipient information in the list and the envelope is compatible.                                                                                                                                                               |\n| BULK_SEND_DUPLICATE_RECIPIENT_DETECTED                     | Duplicate recipients ({0}) not allowed, unless recipients have unique routing order specified on envelope.                                                                                                                                                                                             |\n| BULK_SEND_ENVELOPE_HAS_NO_TABS                             | Bulk sending copy contains tabs, but the specified envelope does not. List and envelope tabs cannot be coalesced. Make sure they are compatible for sending.                                                                                                                                           |\n| BULK_SEND_TAB_LABEL_DOES_NOT_EXIST_IN_ENVELOPE             | Tab with label {0} does not exist in envelope. Add the tab label to the envelope, remove the label from the list, or make sure you're specifying the correct list and envelope.                                                                                                                        |\n| BULK_SEND_TAB_DOES_NOT_MATCH                               | Tab {0} does not match {0} in envelope. A tab exists on the list that does not match or is missing on the envelope. Make sure the tabs on the list and the envelope match.                                                                                                                             |\n| BULK_SEND_ENVELOPE_HAS_NO_ENVELOPE_CUSTOM_FIELDS           | Bulk sending copy contains custom fields, but the specified envelope does not. There are custom fields on the list that the envelope does not have. Make sure that any custom fields on the list and the envelope match.                                                                               |\n| BULK_SEND_ENVELOPE_CUSTOM_FIELD_DOES_NOT_EXIST_IN_ENVELOPE | Custom field {0} does not exist in the envelope. Either add the custom field on the list to the envelope, remove the custom field from the list, or make sure you're specifying the correct list and envelope.                                                                                         |\n| BULK_SEND_ENVELOPE_CUSTOM_FIELD_NAME_DOES_NOT_MATCH        | Custom field names must match. {0} and {1} do not match. The custom field names on the list and the envelope do not match. Use identical names for both.                                                                                                                                               |\n\n[create_list]:      /docs/esign-rest-api/reference/bulkenvelopes/bulksend/createbulksendlist/\n[create_test]:      /docs/esign-rest-api/reference/bulkenvelopes/bulksend/createbulksendtestrequest/\n[BulkSendOverview]: /docs/esign-rest-api/reference/bulkenvelopes/bulksend/\n\n",
        operationId: 'BulkSendV2Send_PostBulkSendRequest',
      },
    },
  )
  .post(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId/test',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.BulkSendV2Test_PostBulkSendTestRequestParams,
      body: 'BulkSendRequest',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['BulkSend'],
        summary: 'Creates a bulk send test.',
        description:
          "This method tests a bulk send list for compatibility with the envelope or template that you want to send. For example, a template that has three roles is not compatible with a bulk send list that has only two recipients. For this reason, you might want to test compatibility first.\n\nA successful test result returns `true` for the `canBeSent` property. An unsuccessful test returns a JSON response that contains information about the errors that occurred.\n\nIf the test is successful, you can then send the envelope or template by using the [BulkSend::createBulkSendRequest][BulkSendRequest] method.\n\n## Envelope Compatibility Checks\n\nThis section describes the envelope compatibility checks that the system performs.\n\n**Top-Level Issues**\n\n- Envelopes must be in a sendable state.\n- The bulk send list must contain at least one copy (instance of an envelope), and no more than the maximum number of copies allowed for the account.\n- The envelope must not be null and must be visible to the current user.\n- The account cannot have more queued envelopes than the maximum number configured for the account.\n- The bulk send list must exist.\n\n**Recipients**\n\n- The envelope must have recipients.\n- If you are using an envelope, all of the recipients defined in the bulk send list must have corresponding recipient IDs in the envelope definition. If you are using a template, you must either match the recipient IDs or role IDs.\n- The envelope cannot contain a bulk recipient (an artifact of the legacy version of DocuSign's bulk send\n  functionality).\n\n**Recipient Tabs**\n\n- Every `recipient ID, tab label` pair in the bulk send list must correspond to a tab in the envelope.\n\n**Custom Fields**\n\n- Each envelope-level custom field in the bulk send list must correspond to the name of a `customField` in the\n  envelope definition. You do not have to match the recipient-level custom fields.\n\n[BulkSendRequest]:  /docs/esign-rest-api/reference/bulkenvelopes/bulksend/createbulksendrequest/\n\n\n",
        operationId: 'BulkSendV2Test_PostBulkSendTestRequest',
      },
    },
  )
  .delete('/v2.1/accounts/:accountId/captive_recipients/:recipientPart', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.CaptiveRecipients_DeleteCaptiveRecipientsPartParams,
    body: 'CaptiveRecipientInformation',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Deletes the signature for one or more captive recipient records.',
      description:
        'This method deletes the signature for one or more captive recipient records. It is primarily used for testing. This functionality provides a way to reset the signature associated with a client user ID so that a new signature can be created the next time the client user ID is used.',
      operationId: 'CaptiveRecipients_DeleteCaptiveRecipientsPart',
    },
  })
  .post('/v2.1/accounts/:accountId/chunked_uploads', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.ChunkedUploads_PostChunkedUploadsParams,
    body: 'ChunkedUploadRequest',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ChunkedUploads'],
      summary: 'Initiate a new chunked upload.',
      description: 'This method initiates a new chunked upload with the first part of the content.',
      operationId: 'ChunkedUploads_PostChunkedUploads',
    },
  })
  .get('/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.ChunkedUploads_GetChunkedUploadParams,
    query: V21Model.ChunkedUploads_GetChunkedUploadQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ChunkedUploads'],
      summary: 'Retrieves metadata about a chunked upload.',
      description:
        'Returns the details (but not the content) about a chunked upload.\n\n**Note:** You cannot obtain details about a chunked upload that has expired, been deleted, or consumed by other actions.',
      operationId: 'ChunkedUploads_GetChunkedUpload',
    },
  })
  .put('/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.ChunkedUploads_PutChunkedUploadsParams,
    query: V21Model.ChunkedUploads_PutChunkedUploadsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ChunkedUploads'],
      summary: 'Commit a chunked upload.',
      description:
        'This method checks the integrity of a chunked upload and then commits it. When this request is successful, the chunked upload is then ready to be referenced in other API calls.\n\nIf the request is unsuccessful, ensure that you have uploaded all of the parts by using the Update method.\n\n**Note:** After you commit a chunked upload, it no longer accepts additional parts.',
      operationId: 'ChunkedUploads_PutChunkedUploads',
    },
  })
  .delete('/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.ChunkedUploads_DeleteChunkedUploadParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ChunkedUploads'],
      summary: 'Deletes a chunked upload.',
      description:
        'Deletes a chunked upload that has been committed but not yet consumed.\n\nThis method cannot be used to delete the following types of chunked uploads, which the system deletes automatically:\n\n\n- Chunked uploads that have been consumed by use in another API call.\n- Expired chunked uploads.\n\n**Note:** If you are aware of a chunked upload that can be discarded, the best practice is to explicitly delete it. If you wait for the system to automatically delete it after it expires, the chunked upload will continue to count against your quota.',
      operationId: 'ChunkedUploads_DeleteChunkedUpload',
    },
  })
  .put(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId/:chunkedUploadPartSeq',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.ChunkedUploads_PutChunkedUploadPartParams,
      body: 'ChunkedUploadRequest',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['ChunkedUploads'],
        summary: 'Add a chunk to an existing chunked upload.',
        description:
          'Adds a chunk or part to an existing chunked upload. After you use the Create method to initiate a new chunked upload and upload the first part, \nuse this method to upload subsequent parts.\n\nFor simplicity, DocuSign recommends that you upload the parts in their sequential order ( 1,2, 3, 4, etc.). The Create method adds the first part and assigns it the `sequence` value `0`. As a result, DocuSign recommends that you start with a `sequence` value of `1` when you use this method, and continue uploading parts contiguously until you have uploaded the entirety of the original content to DocuSign.\n\nExample:\n\n\n```\nPUT /v2.1/accounts/{accountId}/chunked_uploads/{chunkedUploadId}/1\nPUT /v2.1/accounts/{accountId}/chunked_uploads/{chunkedUploadId}/2\nPUT /v2.1/accounts/{accountId}/chunked_uploads/{chunkedUploadId}/3\n```\n\n**Note:** You cannot replace a part that DocuSign has already received, or add parts to a chunked upload that is already successfully committed.',
        operationId: 'ChunkedUploads_PutChunkedUploadPart',
      },
    },
  )
  .get('/v2.1/accounts/:accountId/connect', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.Connect_GetConnectConfigsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ConnectConfigurations'],
      summary: 'Get Connect configuration information.',
      description:
        'Retrieves all the DocuSign Custom Connect definitions for the specified account.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.',
      operationId: 'Connect_GetConnectConfigs',
    },
  })
  .put('/v2.1/accounts/:accountId/connect', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Connect_PutConnectConfigurationParams,
    body: 'ConnectCustomConfiguration',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ConnectConfigurations'],
      summary: 'Updates a specified Connect configuration.',
      description:
        'Updates the specified DocuSign Connect configuration in your account. To enable the configuration, set the `allowEnvelopePublish` property to **true.**\n\nAfter any updates, test your configuration to make sure it works as expected.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.',
      operationId: 'Connect_PutConnectConfiguration',
    },
  })
  .post('/v2.1/accounts/:accountId/connect', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Connect_PostConnectConfigurationParams,
    body: 'ConnectCustomConfiguration',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ConnectConfigurations'],
      summary: 'Creates a Connect configuration.',
      description:
        'Creates a custom Connect configuration for the specified account.\n\nConnect is a webhook service that provides updates when certain events occur in your eSignature workflows. You can use this endpoint to create:\n* Account-level Connect configurations to listen for events related to any envelopes sent by one or more account users\n* Recipient Connect configurations that are triggered when one or more of your account users receive an envelope\n\nTo set an account-level configuration, set `configurationType` to **custom.**\nTo set a Recipient Connect configuration, set `configurationType` to **customrecipient.**\n\nIf you want to listen for events on only one envelope, use the [eventNotification](/docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition_eventnotification) object instead.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.\n\n## Data models\n\nThere are four possible data models for your Connect configuration. Consider:\n* Do you want the data in JSON or XML?\n* Do you want events sent individually (SIM) or in aggregate?\n\nDocuSign recommends using the [JSON SIM event model](/platform/webhooks/connect/improved-json-sim-event-model/).\n\n<ds-column>\n\n<ds-step open="false" hideIcon="true">\n<h3>JSON SIM (Recommended)</h3>\n<div>\n\nSet `deliveryMode` to **SIM** and `eventData.version` to **restv2.1.** Use the `events` property to set the event statuses that will trigger your configuration.\n\nThe following sample request shows how to create an envelope-level configuration using JSON SIM:\n```\n{\n  "configurationType": "custom",\n  "urlToPublishTo": "YOUR-WEBHOOK-URL",\n  "allUsers": "true",\n  "name": "jsonSimTest",\n  "deliveryMode": "SIM",\n  "allowEnvelopePublish": "true",\n  "enableLog": "true",\n  "eventData": {\n      "version": "restv2.1"\n  },\n  "events": [\n      "envelope-sent",\n      "envelope-delivered",\n      "envelope-completed"\n  ]\n}\n```\n\nThe following sample request shows how to create a Recipient Connect configuration using JSON SIM:\n```\n{\n  "configurationType": "customrecipient",\n  "urlToPublishTo": "YOUR-WEBHOOK-URL",\n  "allUsers": "true",\n  "name": "jsonSimTest",\n  "deliveryMode": "SIM",\n  "allowEnvelopePublish": "true",\n  "enableLog": "true",\n  "eventData": {\n      "version": "restv2.1"\n  },\n  "events": [\n      "recipient-sent",\n      "recipient-completed"\n  ]\n}\n```\n\n</div></ds-step>\n\n<ds-step open="false" hideIcon="true">\n<h3>JSON Aggregate</h3>\n<div>\n\nSet `deliveryMode` to **aggregate** and `eventData.version` to **restv2.1.** Use the `envelopeEvents` or `recipientEvents` property to set the event statuses that will trigger your configuration.\n\n</div></ds-step>\n\n<ds-step open="false" hideIcon="true">\n<h3>XML Aggregate</h3>\n<div>\n\nSet `deliveryMode` to **aggregate.** Use the `envelopeEvents` or `recipientEvents` property to set the event statuses that will trigger your configuration.\n\n</div></ds-step>\n\n<ds-step open="false" hideIcon="true">\n<h3>XML SIM (Legacy apps only)</h3>\n<div>\n\n**Note:** This model [will be deprecated](https://www.docusign.com/blog/developers/docusign-connect-xml-sim-messaging-format-deprecated). \n\nSet `deliveryMode` to **SIM.** Use the `envelopeEvents` or `recipientEvents` property to set the event statuses that will trigger your configuration.\n\n</div></ds-step>\n</ds-column>\n\n## Troubleshooting\n\nIf your configuration is not working, check the following.\n\n* Connect must be enabled for your account to use this function.\n* If you are using `envelopeEvents` or `recipientEvents`, make sure that the event values are sentence case, not lowercase.\n* Make sure you have either set `allUsers` to **true** or set `userIds` to a non-empty array of IDs.\n* By default, this endpoint creates a disabled configuration. To enable the configuration immediately, set the body parameter `allowEnvelopePublish` to **true.** You can also enable the configuration in the UI.\n* To check if events are being emitted, set `enableLog` to **true** to view event logs in the Connect console.\n\n## Related topics\n\n* For more information about Connect, see the [DocuSign Connect guide](/platform/webhooks/connect/).\n* Use the MyAPICalls sample app to see an [example of this endpoint](https://myapicalls.sampleapps.docusign.com/scenario/6) using the JSON SIM model.',
      operationId: 'Connect_PostConnectConfiguration',
    },
  })
  .post(
    '/v2.1/accounts/:accountId/connect/envelopes/publish/historical',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.HistoricalEnvelopePublish_PostHistoricalEnvelopePublishTransactionParams,
      body: 'ConnectHistoricalEnvelopeRepublish',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopePublish'],
        summary: 'Submits a batch of historical envelopes for republish to a webhook.',
        description:
          'This endpoint submits a batch of existing envelopes to a webhook of your choice. Set the webhook address with the `urlToPublishTo` request body parameter.\n\nThis endpoint does not call an existing Connect configuration or create a new Connect listener to monitor new activity. It simply uses an ad hoc configuration to submit existing envelopes. You must include all the configuration data in the request body.\n\nThe envelope data will always be transmitted in JSON format. XML, Salesforce, and eOriginal configuration types are not supported.\n\nYour request should match the following format:\n\n```\n{\n    "envelopes": ["4280f274-xxxx-xxxx-xxxx-b218b7eeda08", "8373a938-xxxx-xxxx-xxxx-e992a2abae01"],\n    "config": {\n        "configurationType":"custom",\n        "name": "Test",\n        "urlToPublishTo":"YOUR-WEBHOOK-URL",\n        "allowEnvelopePublish": "true",\n        "enableLog": "true",\n        "requiresAcknowledgement": "true",\n        "IncludeHMAC": "true",\n        "SignMessageWithX509Cert": "true",\n        "deliveryMode": "SIM",\n        "eventData": {\n            "version": "restv2.1",\n            "format": "json",\n            "includedata": ["tabs","payment_tabs","custom_fields","powerform","recipients","folde rs","extensions","attachments", "prefill_tabs", "documents"]\n        }\n    }\n}\n```\n\nIf the request succeeds, it returns a 201 (Created) HTTP response code and the response body property `processingStatus` will be set to `processing`. You can then view the status of each historical republish request in the [Bulk Actions Log](https://support.docusign.com/s/document-item?language=en_US&bundleId=pik1583277475390&topicId=nvf1648497452396.html&_LANG=enus).',
        operationId: 'HistoricalEnvelopePublish_PostHistoricalEnvelopePublishTransaction',
      },
    },
  )
  .put('/v2.1/accounts/:accountId/connect/envelopes/retry_queue', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.ConnectPublish_PutConnectRetryParams,
    body: 'ConnectFailureFilter',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ConnectEvents'],
      summary: 'Republishes Connect information for multiple envelopes.',
      description:
        'Republishes Connect information for the  specified set of envelopes. The primary use is to republish Connect post failures by including envelope IDs for the envelopes that failed to post in the request. The list of envelope IDs that failed to post correctly can be retrieved by calling to [Connect::listEventLogs](/docs/esign-rest-api/reference/connect/connectevents/list/) retrieve the failure log.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.',
      operationId: 'ConnectPublish_PutConnectRetry',
    },
  })
  .put('/v2.1/accounts/:accountId/connect/envelopes/:envelopeId/retry_queue', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.ConnectPublish_PutConnectRetryByEnvelopeParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ConnectEvents'],
      summary: 'Republishes Connect information for the specified envelope.',
      description:
        'Republishes Connect information for the specified envelope.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.',
      operationId: 'ConnectPublish_PutConnectRetryByEnvelope',
    },
  })
  .get('/v2.1/accounts/:accountId/connect/failures', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.ConnectFailures_GetConnectLogsParams,
    query: V21Model.ConnectFailures_GetConnectLogsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ConnectEvents'],
      summary: 'Gets the Connect failure log information.',
      description:
        'Retrieves the Connect failure log information. You can use this log to determine which envelopes failed to post, in order to create a republish request.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.',
      operationId: 'ConnectFailures_GetConnectLogs',
    },
  })
  .delete('/v2.1/accounts/:accountId/connect/failures/:failureId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.ConnectFailures_DeleteConnectFailureLogParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ConnectEvents'],
      summary: 'Deletes a Connect failure log entry.',
      description:
        'Deletes the Connect failure log information for the specified entry.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.',
      operationId: 'ConnectFailures_DeleteConnectFailureLog',
    },
  })
  .get('/v2.1/accounts/:accountId/connect/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.ConnectLog_GetConnectLogsParams,
    query: V21Model.ConnectLog_GetConnectLogsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ConnectEvents'],
      summary: 'Gets the Connect log.',
      description:
        'Retrieves a list of the 100 most recent connect log entries for your account.\n\nThe `enableLog` setting in the Connect configuration must be set to **true** to enable logging.\nIf logging is not enabled, then no log entries are recorded.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.',
      operationId: 'ConnectLog_GetConnectLogs',
    },
  })
  .delete('/v2.1/accounts/:accountId/connect/logs', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.ConnectLog_DeleteConnectLogsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ConnectEvents'],
      summary: 'Deletes a list of Connect log entries.',
      description:
        'Deletes a list of Connect log entries for your account.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.',
      operationId: 'ConnectLog_DeleteConnectLogs',
    },
  })
  .get('/v2.1/accounts/:accountId/connect/logs/:logId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.ConnectLog_GetConnectLogParams,
    query: V21Model.ConnectLog_GetConnectLogQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ConnectEvents'],
      summary: 'Gets a Connect log entry.',
      description:
        'Retrieves the specified Connect log entry for your account.\n\nThe `enableLog` setting in the Connect configuration must be set to **true** to enable logging.\nIf logging is not enabled, then no log entries are recorded.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.',
      operationId: 'ConnectLog_GetConnectLog',
    },
  })
  .delete('/v2.1/accounts/:accountId/connect/logs/:logId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.ConnectLog_DeleteConnectLogParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ConnectEvents'],
      summary: 'Deletes a specified Connect log entry.',
      description:
        'Deletes a specified entry from the Connect Log.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.',
      operationId: 'ConnectLog_DeleteConnectLog',
    },
  })
  .get('/v2.1/accounts/:accountId/connect/oauth', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.ConnectOAuthConfig_GetConnectOAuthConfigParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ConnectConfigurations'],
      summary: 'Retrieves the Connect OAuth information for the account.',
      description:
        'Gets the Connect OAuth configuration for the specified account.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.\n\n## Related topics:\n- [OAuth for DocuSign Connect](/platform/webhooks/connect/validation-and-security/oauth-connect/)\n',
      operationId: 'ConnectOAuthConfig_GetConnectOAuthConfig',
    },
  })
  .put('/v2.1/accounts/:accountId/connect/oauth', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.ConnectOAuthConfig_PutConnectOAuthConfigParams,
    body: 'ConnectOAuthConfig',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ConnectConfigurations'],
      summary: 'Updates the existing Connect OAuth configuration for the account.\n',
      operationId: 'ConnectOAuthConfig_PutConnectOAuthConfig',
    },
  })
  .post('/v2.1/accounts/:accountId/connect/oauth', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.ConnectOAuthConfig_PostConnectOAuthConfigParams,
    body: 'ConnectOAuthConfig',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ConnectConfigurations'],
      summary: 'Set up Connect OAuth for the specified account.',
      description:
        "Sets up Connect OAuth for the specified account using an authorization server of your choice. To use this endpoint, get the client ID and client secret from your authorization server.\n\nWhen you call this endpoint, DocuSign requests an access token from your authorization server. DocuSign will use that token in the Authorization HTTP header of your account's Connect messages. Finally, your listener will be responsible for validating the token by calling the authorization server.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.\n\n## Related topics:\n- [OAuth for DocuSign Connect](/platform/webhooks/connect/validation-and-security/oauth-connect/)\n",
      operationId: 'ConnectOAuthConfig_PostConnectOAuthConfig',
    },
  })
  .delete('/v2.1/accounts/:accountId/connect/oauth', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.ConnectOAuthConfig_DeleteConnectOAuthConfigParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ConnectConfigurations'],
      summary: 'Delete the Connect OAuth configuration.',
      description:
        'Deletes the Connect OAuth configuration for the specified account.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.\n\n## Related topics:\n- [OAuth for DocuSign Connect](/platform/webhooks/connect/validation-and-security/oauth-connect/)\n',
      operationId: 'ConnectOAuthConfig_DeleteConnectOAuthConfig',
    },
  })
  .get('/v2.1/accounts/:accountId/connect/:connectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.Connect_GetConnectConfigParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ConnectConfigurations'],
      summary: 'Gets the details about a Connect configuration.',
      description:
        'Retrieves the information for the specified DocuSign Connect configuration.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.\n',
      operationId: 'Connect_GetConnectConfig',
    },
  })
  .delete('/v2.1/accounts/:accountId/connect/:connectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.Connect_DeleteConnectConfigParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ConnectConfigurations'],
      summary: 'Deletes the specified Connect configuration.',
      description:
        'Deletes the specified DocuSign Connect configuration.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.\n\n\n',
      operationId: 'Connect_DeleteConnectConfig',
    },
  })
  .get('/v2.1/accounts/:accountId/connect/:connectId/all/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Connect_GetConnectAllUsersParams,
    query: V21Model.Connect_GetConnectAllUsersQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ConnectConfigurations'],
      summary: 'Returns all users from the configured Connect service.',
      description:
        'Returns all users from the configured Connect service.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.',
      operationId: 'Connect_GetConnectAllUsers',
    },
  })
  .get('/v2.1/accounts/:accountId/connect/:connectId/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Connect_GetConnectUsersParams,
    query: V21Model.Connect_GetConnectUsersQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ConnectConfigurations'],
      summary: 'Returns users from the configured Connect service.',
      description:
        'Returns users from the configured Connect service.\n\n**Note:** To use this function, you must be an account administrator and Connect must be enabled on your account.',
      operationId: 'Connect_GetConnectUsers',
    },
  })
  .get('/v2.1/accounts/:accountId/consumer_disclosure', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.ConsumerDisclosure_GetConsumerDisclosureParams,
    query: V21Model.ConsumerDisclosure_GetConsumerDisclosureQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountConsumerDisclosures'],
      summary: 'Gets the default Electronic Record and Signature Disclosure for an account.',
      description:
        'Retrieves the default, HTML-formatted Electronic Record and Signature Disclosure (ERSD) associated with the account. \n\nThis is the default ERSD disclosure that DocuSign provides for the convenience of U.S.-based customers only. This default disclosure is only valid for transactions between U.S.-based parties.\n\nTo set the language of the disclosure that you want to retrieve, use the optional `langCode` query parameter.',
      operationId: 'ConsumerDisclosure_GetConsumerDisclosure',
    },
  })
  .get('/v2.1/accounts/:accountId/consumer_disclosure/:langCode', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.ConsumerDisclosure_GetConsumerDisclosureLangCodeParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountConsumerDisclosures'],
      summary: 'Gets the Electronic Record and Signature Disclosure for an account.',
      description:
        'Retrieves the HTML-formatted Electronic Record and Signature Disclosure (ERSD) associated with the account. \n\nTo set the language of the disclosure that you want to retrieve, use the optional `langCode` query parameter.\n\n**Note:** The text of the default disclosure is always in English, but if you are using a custom disclosure and have created versions of it in different signer languages, you can use the `langCode` parameter to specify the signer language version that you want to retrieve.  ',
      operationId: 'ConsumerDisclosure_GetConsumerDisclosureLangCode',
    },
  })
  .put('/v2.1/accounts/:accountId/consumer_disclosure/:langCode', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.ConsumerDisclosure_PutConsumerDisclosureParams,
    query: V21Model.ConsumerDisclosure_PutConsumerDisclosureQuery,
    body: 'ConsumerDisclosure',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountConsumerDisclosures'],
      summary: 'Updates the Electronic Record and Signature Disclosure for an account.',
      description:
        'Account administrators can use this method to perform the following tasks:\n\n- Customize values in the default disclosure.\n- Switch to a custom disclosure that uses your own text and HTML formatting.\n- Change values in your existing consumer disclosure. \n\nTo specify the signer language version of the disclosure that you are updating, use the optional `langCode` query parameter.\n\n**Note:** Only account administrators can use this method. Each time you change the disclosure content, all unsigned recipients of outstanding documents will be required to accept a new version. \n\n## Updating the default disclosure\n\nWhen you update the default disclosure, you can edit all properties except for the following ones:\n\n- `accountEsignId`: This property is read-only.\n- `custom`: The default value is **false.** Editing this property causes the default disclosure to switch to a custom disclosure.\n- `esignAgreement`: This property is read-only.\n- `esignText`: You cannot edit this property when `custom` is set to **false.** The API returns a 200 OK HTTP response, but does not update the `esignText`.\n- Metadata properties: These properties are read-only.\n\n**Note:** The text of the default disclosure is always in English.\n\n## Switching to a custom disclosure\n\nTo switch to a custom disclosure, set the `custom` property to **true** and customize the value for the `eSignText` property. \n\nYou can also edit all of the other properties except for the following ones:\n\n- `accountEsignId`: This property is read-only.\n- `esignAgreement`: This property is read-only.\n- Metadata properties: These properties are read-only.\n\n**Note:** When you use a custom disclosure, you can create versions of it in different signer languages and se the `langCode` parameter to specify the signer language version that you are updating.\n\n**Important:**  When you switch from a default to a custom disclosure, note the following information:\n\n- You will not be able to return to using the default disclosure.\n- Only the disclosure for the currently selected signer language is saved. DocuSign will not automatically translate your custom disclosure. You must create a disclosure for each language that your signers use.\n\n## Updating a custom disclosure\n\nWhen you update a custom disclosure, you can update all of the properties except for the following ones:\n\n- `accountEsignId`: This property is read-only. \n- `esignAgreement`: This property is read-only.\n- Metadata properties: These properties are read-only.\n\n**Important:** Only the disclosure for the currently selected signer language is saved. DocuSign will not automatically translate your custom disclosure. You must create a disclosure for each language that your signers use.\n\n',
      operationId: 'ConsumerDisclosure_PutConsumerDisclosure',
    },
  })
  .put('/v2.1/accounts/:accountId/contacts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Contacts_PutContactsParams,
    body: 'ContactModRequest',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Contacts'],
      summary: 'Updates one or more contacts.',
      description: 'This method updates one or more contacts associated with an account.',
      operationId: 'Contacts_PutContacts',
    },
  })
  .post('/v2.1/accounts/:accountId/contacts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Contacts_PostContactsParams,
    body: 'ContactModRequest',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Contacts'],
      summary: 'Add contacts to a contacts list.',
      description: 'This method adds multiple contacts into a contacts list.',
      operationId: 'Contacts_PostContacts',
    },
  })
  .delete('/v2.1/accounts/:accountId/contacts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Contacts_DeleteContactsParams,
    body: 'ContactModRequest',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Contacts'],
      summary: 'Deletes multiple contacts from an account.',
      description: 'This method deletes multiple contacts associated with an account.',
      operationId: 'Contacts_DeleteContacts',
    },
  })
  .get('/v2.1/accounts/:accountId/contacts/:contactId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Contacts_GetContactByIdParams,
    query: V21Model.Contacts_GetContactByIdQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Contacts'],
      summary: 'Gets one or more contacts.',
      description:
        "This method returns one or more contacts\nassociated with a DocuSign account. You can also\nretrieve contacts from connected [cloud storage][CloudStorage] providers by using the\n`cloud_provider` query parameter. By default,\ncontacts are retrieved from the DocuSign account's\ndefault address book.\n\nTo return a specific contact, use the `contactId`\nquery parameter. To return all contacts associated\nwith an account, omit this parameter.\n\n[CloudStorage]: /docs/esign-rest-api/reference/cloudstorage/",
      operationId: 'Contacts_GetContactById',
    },
  })
  .delete('/v2.1/accounts/:accountId/contacts/:contactId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.Contacts_DeleteContactWithIdParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Contacts'],
      summary: 'Deletes a contact.',
      description: 'This method deletes a contact associated with an account.',
      operationId: 'Contacts_DeleteContactWithId',
    },
  })
  .get('/v2.1/accounts/:accountId/custom_fields', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.AccountCustomFields_GetAccountCustomFieldsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountCustomFields'],
      summary: 'Gets a list of custom fields.',
      description:
        'This method returns a list of the envelope and document custom fields associated with an account.',
      operationId: 'AccountCustomFields_GetAccountCustomFields',
    },
  })
  .post('/v2.1/accounts/:accountId/custom_fields', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.AccountCustomFields_PostAccountCustomFieldsParams,
    query: V21Model.AccountCustomFields_PostAccountCustomFieldsQuery,
    body: 'CustomField',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountCustomFields'],
      summary: 'Creates an account custom field.',
      description:
        'This method creates a custom field and makes it available for all new envelopes associated with an account.',
      operationId: 'AccountCustomFields_PostAccountCustomFields',
    },
  })
  .put('/v2.1/accounts/:accountId/custom_fields/:customFieldId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.AccountCustomFields_PutAccountCustomFieldsParams,
    query: V21Model.AccountCustomFields_PutAccountCustomFieldsQuery,
    body: 'CustomField',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountCustomFields'],
      summary: 'Updates an account custom field.',
      description: 'This method updates an existing account custom field.',
      operationId: 'AccountCustomFields_PutAccountCustomFields',
    },
  })
  .delete('/v2.1/accounts/:accountId/custom_fields/:customFieldId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.AccountCustomFields_DeleteAccountCustomFieldsParams,
    query: V21Model.AccountCustomFields_DeleteAccountCustomFieldsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountCustomFields'],
      summary: 'Deletes an account custom field.',
      description: 'This method deletes an existing account custom field.',
      operationId: 'AccountCustomFields_DeleteAccountCustomFields',
    },
  })
  .get('/v2.1/accounts/:accountId/envelopes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Envelopes_GetEnvelopesParams,
    query: V21Model.Envelopes_GetEnvelopesQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Envelopes'],
      summary: 'Search for specific sets of envelopes by using search filters.',
      description:
        'This method lets you\n[search for envelopes](/docs/esign-rest-api/esign101/concepts/envelopes/)\nin your accounts.\nA large set of filters let you narrow the scope of your search\nby date,\nby envelope ID,\nor by status codes.\nYour request must include one or more of the following parameters:\n\n* `from_date`\n* `envelope_ids`\n* `transaction_ids`\n\n\nTo avoid unnecessary database queries, the DocuSign\nsignature platform first checks requests to ensure that the\nfilter set supplied does not result in a zero-size response\nbefore querying the database.\n\nFor example, for a request with a `from_to_status` of\n`delivered` and a current `status` of `created,sent`,\nDocuSign will always return an empty list.\nThis is because the request translates to: find the\nenvelopes that were delivered between the `from_date` and\n`to_date` dates that have a current status of `created` or\n`sent`. Since an envelope that has been delivered can\nnever have a status of `created` or `sent`, a zero-size\nresponse would be generated.\nIn this case, DocuSign does not query the database\nand returns an empty list immediately.\n\nGetting envelope status using `transaction_ids` is useful\nfor offline signing situations where it can be used\ndetermine if an envelope was created or not. It can be used\nfor the cases where a network connection was lost, before\nthe envelope status could be returned.\n\n\nThe following table shows the valid current envelope\nstatuses (`status` parameter) for the different status\nqualifiers (`from_to_status` parameter) in the request. If\nthe status and status qualifiers in the API request do not\ncontain any of the values shown in the Valid Current\nStatuses column, then an empty list is returned.\n\nClient applications should check that the statuses (`status`\nparameter) they are requesting make sense for a given\n`from_to_status` parameter value.\n\n| Status Qualifier<br>(`from_to_status`) | Effective Status Qualifier | Valid Current Statuses                                                      |\n| :------------------------------------- | :------------------------- | :-------------------------------------------------------------------------- |\n| any (changed)                          | StatusChanged              | any, created, sent, delivered, signed, completed, declined, voided, deleted |\n| created                                | Created                    | any, created, sent, delivered, signed, completed, declined, voided, deleted |\n| sent                                   | Sent                       | any, sent, delivered, signed, completed, declined, voided, deleted          |\n| delivered                              | StatusChanged              | any, delivered, signed, completed, declined, voided, deleted                |\n| signed                                 | StatusChanged              | any, signed, completed, declined, voided, deleted                           |\n| completed                              | Completed                  | any, completed, declined, voided, deleted                                   |\n| declined                               | StatusChanged              | any, declined, voided, deleted                                              |\n| timedout<br>always return zero results | StatusChanged              | any, voided, deleted                                                        |\n| voided                                 | Voided                     | any, voided, deleted                                                        |\n| deleted                                | StatusChanged              | any, deleted                                                                |\n\n## Extraneous results\n\nIn some cases, a request for a specific envelope status will\ninclude envelopes with additional statuses. For example, in\na request with a `from_date` of 2017-01-01, a `to_date` of\n2017-01-07 and the status qualifier (`from_to_status`) set\nto `delivered`, the response set might contain envelopes\nthat were created during that time period, but not delivered\nduring the time period. As a workaround, check the envelope\nstatus values in the result set as needed.\n\n\n### Related topics\n\n- [Searching for envelopes](/docs/esign-rest-api/esign101/concepts/envelopes/search/)\n- [How to list envelope status changes](/docs/esign-rest-api/how-to/list-envelope-status-changes/)\n',
      operationId: 'Envelopes_GetEnvelopes',
    },
  })
  .post('/v2.1/accounts/:accountId/envelopes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Envelopes_PostEnvelopesParams,
    query: V21Model.Envelopes_PostEnvelopesQuery,
    body: 'EnvelopeDefinition',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Envelopes'],
      summary: 'Creates an envelope.',
      description:
        "Creates and sends an envelope or creates a draft envelope.\nEnvelopes are fundamental resources in the DocuSign platform.\n\n\nWith this method you can:\n\n* Create and send an envelope\n  with [documents][], [recipients][], and [tabs][].\n* [Create and send an envelope from a template](/docs/esign-rest-api/esign101/concepts/templates/).\n* [Create and send an envelope from\n  a combination of documents and templates](/docs/esign-rest-api/esign101/concepts/templates/composite/).\n* Create a draft envelope.\n\n\nWhen you use this method\nto create and send an envelope\nin a single request,\nthe following parameters in the request body (an [`envelopeDefinition`][envelopeDefinition] object) are required:\n\n| Parameter      | Description |\n| :--------      | :---------- |\n| `status`       | Set to `sent` to send the envelope to recipients.<br>Set to `created` (or don't set at all) to save the envelope as a draft. |\n| `emailSubject` | The subject of the email used to send the envelope. |\n| `documents`    | The [documents][] to be signed. |\n| `recipients`   | The email addresses of the envelope [recipients][]. |\n\n\nWhen you create an envelope by using a\n[composite template](/docs/esign-rest-api/esign101/concepts/templates/composite/),\nyou should specify the envelope custom fields in the inline template.\nAny custom fields that you specify at the root level are ignored.\n\nIf the envelope has a workflow definition\nand the `workflowStatus` is `paused`,\nthe envelope will not be sent immediately,\neven if the envelope's `status` is `sent`.\n\n\n### Related topics\n\n[Envelope][envelopes] and [template][templates]\nobjects along with [documents][documents],\n[recipients][recipients], and [tabs][tabs]\nare the five object models at the core of the eSignature API.\nThe [eSignature concepts guide](/docs/esign-rest-api/esign101/concepts/)\ndescribes how the five object models work together.\n\nThe following how-to articles contain\npractical examples that show you how to\nto\nconfigure this method's\n[`envelopeDefinition`][envelopeDefinition] request body\nto perform common tasks.\n\nRequesting signatures\n\n- [How to request a signature by email](/docs/esign-rest-api/how-to/request-signature-email-remote/)\n- [How to request a signature by email using a template](/docs/esign-rest-api/how-to/request-signature-template-remote/)\n- [How to request a signature by SMS delivery](/docs/esign-rest-api/how-to/request-signature-sms/)\n- [How to request a signature using a composite template](/docs/esign-rest-api/how-to/request-signature-composite-template-embedded/)\n\nRequiring authentication\n\n- [How to require access code authentication for a recipient](/docs/esign-rest-api/how-to/require-access-code-recipient/)\n- [How to require SMS authentication for a recipient](/docs/esign-rest-api/how-to/sms-auth/)\n- [How to require phone authentication for a recipient](/docs/esign-rest-api/how-to/phone-auth/)\n- [How to require knowledge-based authentication (KBA) for a recipient](/docs/esign-rest-api/how-to/knowledge-based-authentication/)\n- [How to require ID verification (IDV) for a recipient](/docs/esign-rest-api/how-to/id-verification/)\n\nSending envelopes\n\n- [How to send an envelope via your app](/docs/esign-rest-api/how-to/embedded-sending/)\n- [How to bulk send envelopes](/docs/esign-rest-api/how-to/bulk-send-envelopes/)\n- [How to send a request for payment](/docs/esign-rest-api/how-to/request-a-payment/)\n\nSetting tab values\n\n- [How to set envelope tab values](/docs/esign-rest-api/how-to/set-envelope-tab-values/)\n- [How to set tab values in a template](/docs/esign-rest-api/how-to/set-template-tab-values/)\n\nApplying brands\n\n- [How to apply a brand to an envelope](/docs/esign-rest-api/how-to/apply-brand-to-envelope/)\n- [How to apply a brand and template to an envelope](/docs/esign-rest-api/how-to/apply-brand-and-template-to-envelope/)\n\nDocuments, conditional recipients, pausing a workflow\n\n- [How to attach documents via binary transfer](/docs/esign-rest-api/how-to/send-binary/)\n- [How to use conditional recipients](/docs/esign-rest-api/how-to/use-conditional-recipients/)\n- [How to pause a signature workflow](/docs/esign-rest-api/how-to/pause-workflow/)\n\n\n\n\n\n[addingdocs]:           /docs/esign-rest-api/esign101/concepts/envelopes/\n[attachments]:          /docs/esign-rest-api/esign101/concepts/documents/attachments/\n[authcopies]:           /docs/esign-rest-api/esign101/concepts/documents/authoritative-copies/\n[conoverview]:          /docs/esign-rest-api/esign101/concepts/overview/\n[deleting]:             /docs/esign-rest-api/esign101/concepts/envelopes/\n[documents]:            /docs/esign-rest-api/esign101/concepts/documents/\n[envelopeDefinition]:   /docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition\n[envelopes]:            /docs/esign-rest-api/esign101/concepts/envelopes/\n[locking]:              /docs/esign-rest-api/esign101/concepts/envelopes/lock/\n[payments]:             /docs/esign-rest-api/esign101/concepts/tabs/payment/\n[purging]:              /docs/esign-rest-api/esign101/concepts/documents/purging/\n[recipients]:           /docs/esign-rest-api/esign101/concepts/recipients/\n[recipstatus]:          /docs/esign-rest-api/esign101/concepts/recipients/#recipient-status\n[reciptypes]:           /docs/esign-rest-api/esign101/concepts/recipients/#recipient-types\n[supdocs]:              /docs/esign-rest-api/esign101/concepts/documents/supplemental/\n[tabanchor]:            /docs/esign-rest-api/esign101/concepts/tabs/auto-place/\n[tabcustom]:            /docs/esign-rest-api/esign101/concepts/tabs/custom-tabs/\n[tabs]:                 /docs/esign-rest-api/esign101/concepts/tabs/\n[tabtypes]:             /docs/esign-rest-api/esign101/concepts/tabs/\n[templates]:            /docs/esign-rest-api/esign101/concepts/templates/\n[tracking]:             /docs/esign-rest-api/esign101/concepts/envelopes/\n\n",
      operationId: 'Envelopes_PostEnvelopes',
    },
  })
  .put('/v2.1/accounts/:accountId/envelopes/status', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Envelopes_PutStatusParams,
    query: V21Model.Envelopes_PutStatusQuery,
    body: 'EnvelopeIdsRequest',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Envelopes'],
      summary: 'Gets envelope statuses for a set of envelopes.',
      description:
        'Retrieves envelope statuses for a set of envelopes.\n\nYou must specify exactly one of the following query parameters:\n\n| Parameter         | Description                                                                      |\n| :---------------- | :------------------------------------------------------------------------------- |\n| `from_date`       | a valid UTC DateTime:  `2016-01-01`                                              |\n| `envelope_ids`    | A comma-separated list of envelope IDs<br>or the special value `request_body`    |\n| `transaction_ids` | A comma-separated list of transaction IDs<br>or the special value `request_body` |\n\nWhen you use the special value `request_body`, the request body looks like this:\n\n```\n{\n  "envelopeIds": [\n    "44c5ad6c-xxxx-xxxx-xxxx-ebda5e2dfe15",\n    "8e26040d-xxxx-xxxx-xxxx-1e29b924d237",\n    "c8b40a2d-xxxx-xxxx-xxxx-4fe56fe10f95"\n  ]\n}\n```\n\n**Note:** Omitting the request body altogether causes the endpoint to return an error.\nThe request body must be at least `{}`.\n',
      operationId: 'Envelopes_PutStatus',
    },
  })
  .get('/v2.1/accounts/:accountId/envelopes/transfer_rules', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.EnvelopeTransferRules_GetEnvelopeTransferRulesParams,
    query: V21Model.EnvelopeTransferRules_GetEnvelopeTransferRulesQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeTransferRules'],
      summary: 'Gets envelope transfer rules.',
      description:
        'This method retrieves a list of envelope transfer rules associated with an account.\n\n**Note:** Only Administrators can create and use envelope transfer rules. In addition, to use envelope transfer rules, the **Transfer Custody** feature must be enabled for your account.',
      operationId: 'EnvelopeTransferRules_GetEnvelopeTransferRules',
    },
  })
  .put('/v2.1/accounts/:accountId/envelopes/transfer_rules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.EnvelopeTransferRules_PutEnvelopeTransferRulesParams,
    body: 'EnvelopeTransferRuleInformation',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeTransferRules'],
      summary: 'Changes the status of multiple envelope transfer rules.',
      description:
        'This method changes the status for one or more envelope transfer rules based on the `envelopeTransferRuleId`s in the request body. You use this method to change whether or not the rules are enabled.\n\n**Note:** You cannot change any other information about the envelope transfer rule. Only Administrators can update envelope transfer rules. In addition, to use envelope transfer rules, the **Transfer Custody** feature must be enabled for your account.',
      operationId: 'EnvelopeTransferRules_PutEnvelopeTransferRules',
    },
  })
  .post('/v2.1/accounts/:accountId/envelopes/transfer_rules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.EnvelopeTransferRules_PostEnvelopeTransferRulesParams,
    body: 'EnvelopeTransferRuleRequest',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeTransferRules'],
      summary: 'Creates an envelope transfer rule.',
      description:
        'This method creates an envelope transfer rule.\n\nWhen you create an envelope transfer rule, you specify the following properties: \n\n- `eventType`\n- `fromGroups`\n- `toUser`\n- `toFolder`\n- `carbonCopyOriginalOwner`\n- `enabled`\n\n**Note:** Only Administrators can create envelope transfer rules. In addition, to use envelope transfer rules, the **Transfer Custody** feature must be enabled for your account.',
      operationId: 'EnvelopeTransferRules_PostEnvelopeTransferRules',
    },
  })
  .put(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules/:envelopeTransferRuleId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.EnvelopeTransferRules_PutEnvelopeTransferRuleParams,
      body: 'EnvelopeTransferRule',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeTransferRules'],
        summary: 'Changes the status of an envelope transfer rule.',
        description:
          'This method changes the status of an envelope transfer rule. You use this method to change whether or not the rule is enabled.\n\nYou must include the `envelopeTransferRuleId` both as a query parameter, and in the request body.\n\n**Note:** You cannot change any other information about the envelope transfer rule. Only Administrators can update an envelope transfer rule. In addition, to use envelope transfer rules, the **Transfer Custody** feature must be enabled for your account.',
        operationId: 'EnvelopeTransferRules_PutEnvelopeTransferRule',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules/:envelopeTransferRuleId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.EnvelopeTransferRules_DeleteEnvelopeTransferRulesParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeTransferRules'],
        summary: 'Deletes an envelope transfer rule.',
        description:
          'This method deletes an envelope transfer rule.\n\n**Note:** Only Administrators can delete envelope transfer rules. In addition, to use envelope transfer rules, the **Transfer Custody** feature must be enabled for your account.',
        operationId: 'EnvelopeTransferRules_DeleteEnvelopeTransferRules',
      },
    },
  )
  .get('/v2.1/accounts/:accountId/envelopes/:envelopeId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Envelopes_GetEnvelopeParams,
    query: V21Model.Envelopes_GetEnvelopeQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Envelopes'],
      summary: 'Gets the status of a single envelope.',
      description:
        'Retrieves the overall status for the specified envelope.\nTo get the status of a list of envelopes, use\n[Envelope: listStatusChanges ](/docs/esign-rest-api/reference/envelopes/envelopes/liststatuschanges/).\n\n### Related topics\n\n- [How to get envelope information](/docs/esign-rest-api/how-to/get-envelope-information/)\n',
      operationId: 'Envelopes_GetEnvelope',
    },
  })
  .put('/v2.1/accounts/:accountId/envelopes/:envelopeId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Envelopes_PutEnvelopeParams,
    query: V21Model.Envelopes_PutEnvelopeQuery,
    body: 'Envelope',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Envelopes'],
      summary: 'Send, void, or modify a draft envelope. Purge documents from a completed envelope.',
      description:
        'This method enables you to make changes to an envelope.\nYou can use it to:\n\n* [Send a draft envelope](#sending-a-draft-envelope)\n* [Void an in-process envelope](#voiding-an-in-process-envelope)\n* [Modify a draft envelope](#modifying-envelope-email-information)\n* [Purge documents and envelope metadata from the DocuSign platform](#purging-documents-from-docusign)\n\nAlthough the request body for this method\nis a complete envelope definition,\nyou only need to provide\nthe properties that\nyou\'re updating.\n\n## Sending a draft envelope\n\nTo send a draft envelope, include the following code in the request body:\n\n```json\n{\n  "status": "sent"\n}\n```\n\nYou can attach a workflow before sending the envelope:\n\n```json\n{\n  "status": "sent",\n  "workflow": {\n    "workflowSteps": [\n      {\n        "action": "pause_before",\n        "description": "pause_before routing order 2",\n        "itemId": 2,\n        "triggerOnItem": "routing_order"\n      }\n    ]\n  }\n}\n```\n\n## Working with workflows\n\nTo unpause a workflow, the request body should include this:\n\n```json\n{\n  "workflow": {\n    "workflowStatus": "in_progress"\n  }\n}\n```\n\n## Voiding an in-process envelope\n\nTo void an in-process envelope, include the following code in the request body:\n\n```json\n{\n  "status": "voided",\n  "voidedReason": "The reason for voiding the envelope"\n}\n```\n\n## Modifying envelope email information\n\nTo change the email subject and message of a draft envelope,\ninclude the following code in the request body:\n\n```json\n{\n  "emailSubject": "new email subject",\n  "emailBlurb": "new email message"\n}\n```\n\n## Purging documents from docusign\n\nTo place only the documents\nin the purge queue,\nleaving any\ncorresponding attachments\nand tabs in the DocuSign platform,\nset the `purgeState` property\nto `documents_queued`.\n\n```json\n{\n  "envelopeId": "222e6847-xxxx-xxxx-xxxx-72a3c9c16fca",\n  "purgeState": "documents_queued"\n}\n```\n\nTo place documents,\nattachments,\nand tabs\nin the purge queue,\nset the `purgeState` property\nto `documents_and_metadata_queued`.\n\n```json\n{\n  "envelopeId": "222e6847-xxxx-xxxx-xxxx-72a3c9c16fca",\n  "purgeState": "documents_and_metadata_queued"\n}\n```\n\nTo place documents,\nattachments,\nand tabs\nin the purge queue\nand to redact personal information,\nset the `purgeState` property\nto `documents_and_metadata_and_redact_queued`.\n\n```json\n{\n  "envelopeId": "222e6847-xxxx-xxxx-xxxx-72a3c9c16fca",\n  "purgeState": "documents_and_metadata_and_redact_queued"\n}\n```\n\nYou can purge documents\nonly from completed envelopes\nthat are not marked as the authoritative copy.\nThe user requesting the purge\nmust have permission to purge documents\nand\nmust be the sender or be acting on behalf of the sender.\n\nWhen the purge request is initiated\nthe items to be purged\nare placed in the purge queue\nfor deletion in 14 days.\nThe sender\nand\nall recipients with DocuSign accounts\nassociated with the envelope\nget an email notification\nthe documents will be deleted in 14 days.\nThe notification contains a link\nto the documents.\nA second email notification\nis sent 7 days later.\nAt the end of the 14-day period\nthe documents are deleted from the system.\nRecipients without DocuSign accounts\ndo not receive email notifications.\n\nIf your account has a Document Retention policy,\nenvelope documents\nare automatically placed\nin the purge queue,\nand notification emails are sent\nat the end of the retention period.\nSetting a Document Retention policy is the same as setting a\nschedule for purging documents.\n\n## Removing documents from the purge queue\n\nTo remove documents from the purge queue, include the following code in the request body:\n\n```json\n{\n  "envelopeId": "222e6847-xxxx-xxxx-xxxx-72a3c9c16fca",\n  "purgeState": "documents_dequeued"\n}\n```\n\n### Related topics\n\n- [Void an envelope](https://www.docusign.com/blog/dsdev-common-api-tasks-void-an-envelope) ([Common API Tasks](https://www.docusign.com/blog/tags/common-api-tasks))\n- [Purging documents (eSignature Concepts)](/docs/esign-rest-api/esign101/concepts/documents/purging/)\n- [Purging documents in an envelope (blog post)](https://www.docusign.com/blog/developers/purging-documents-envelope)\n- [How to unpause a signature workflow](/docs/esign-rest-api/how-to/unpause-workflow/)\n',
      operationId: 'Envelopes_PutEnvelope',
    },
  })
  .get('/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.Attachments_GetAttachmentsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeAttachments'],
      summary: 'Returns a list of attachments associated with a specified envelope',
      description: 'Returns a list of attachments associated with a specified envelope.',
      operationId: 'Attachments_GetAttachments',
    },
  })
  .put('/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Attachments_PutAttachmentsParams,
    body: 'EnvelopeAttachmentsRequest',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeAttachments'],
      summary: 'Adds one or more attachments to a draft or in-process envelope.',
      description:
        'Adds one or more attachments to a draft or in-process envelope.\n\nEnvelope attachments are files that an application can include in an envelope. They are not converted to PDF. Envelope attachments are available only through the API. There is no user interface in the DocuSign web application for them.\n\nFor a list of supported file formats, see [Supported File Formats](https://support.docusign.com/guides/ndse-user-guide-supported-file-formats).',
      operationId: 'Attachments_PutAttachments',
    },
  })
  .delete('/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Attachments_DeleteAttachmentsParams,
    body: 'EnvelopeAttachmentsRequest',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeAttachments'],
      summary: 'Deletes one or more attachments from a draft envelope.',
      description: 'Deletes one or more attachments from a draft envelope.',
      operationId: 'Attachments_DeleteAttachments',
    },
  })
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments/:attachmentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Attachments_GetAttachmentParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeAttachments'],
        summary: 'Retrieves an attachment from an envelope.',
        description: 'Retrieves an attachment from an envelope.',
        operationId: 'Attachments_GetAttachment',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments/:attachmentId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Attachments_PutAttachmentParams,
      body: 'Attachment',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeAttachments'],
        summary: 'Adds an attachment to a draft or in-process envelope.',
        description: 'Adds an attachment to a draft or in-process envelope.',
        operationId: 'Attachments_PutAttachment',
      },
    },
  )
  .get('/v2.1/accounts/:accountId/envelopes/:envelopeId/audit_events', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.AuditEvents_GetAuditEventsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Envelopes'],
      summary: 'Gets the envelope audit events for an envelope.',
      description: 'Gets the envelope audit events for the specified envelope.',
      operationId: 'AuditEvents_GetAuditEvents',
    },
  })
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/comments/transcript',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Comments_GetCommentsTranscriptParams,
      query: V21Model.Comments_GetCommentsTranscriptQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['Comments'],
        summary: 'Gets a PDF transcript of all of the comments in an envelope.',
        description:
          'Retrieves a PDF file containing all of the comments that senders and recipients have added to the documents in an envelope.\n\nThe response body of this method is the PDF file as a byte\nstream.\n\n\n**Note:** Comments are disabled by default. To use the comments feature, an account administrator must enable comments on the account (in the `accountSettingsInformation` object, set the `enableSigningExtensionComments` property to **true**). ',
        operationId: 'Comments_GetCommentsTranscript',
      },
    },
  )
  .get('/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.CustomFields_GetCustomFieldsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeCustomFields'],
      summary: 'Gets the custom field information for the specified envelope.',
      description:
        'Retrieves the custom field information for the specified envelope. You can use these fields in the envelopes for your account to record information about the envelope, help search for envelopes, and track information. The envelope custom fields are shown in the Envelope Settings section when a user is creating an envelope in the DocuSign member console. The envelope custom fields are not seen by the envelope recipients.\n\nThere are two types of envelope custom fields, text, and list. A text custom field lets the sender enter the value for the field. With a list custom field, the sender selects the value of the field from a pre-made list.\n\n\n### Related topics\n\n- [How to get envelope custom tab values](/docs/esign-rest-api/how-to/get-envelope-custom-tab-values/)\n',
      operationId: 'CustomFields_GetCustomFields',
    },
  })
  .put('/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.CustomFields_PutCustomFieldsParams,
    body: 'EnvelopeCustomFields',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeCustomFields'],
      summary: 'Updates envelope custom fields in an envelope.',
      description:
        'Updates the envelope custom fields in draft and in-process envelopes.\n\nEach custom field used in an envelope must have a unique name.\n',
      operationId: 'CustomFields_PutCustomFields',
    },
  })
  .post('/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.CustomFields_PostCustomFieldsParams,
    body: 'EnvelopeCustomFields',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeCustomFields'],
      summary: 'Creates envelope custom fields for an envelope.',
      description:
        'Updates the envelope custom fields for draft and in-process envelopes.\n\n### Related topics\n\n- [How to bulk send envelopes](/docs/esign-rest-api/how-to/bulk-send-envelopes/)\n',
      operationId: 'CustomFields_PostCustomFields',
    },
  })
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.CustomFields_DeleteCustomFieldsParams,
      body: 'EnvelopeCustomFields',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeCustomFields'],
        summary: 'Deletes envelope custom fields for draft and in-process envelopes.',
        description: 'Deletes envelope custom fields for draft and in-process envelopes.',
        operationId: 'CustomFields_DeleteCustomFields',
      },
    },
  )
  .get('/v2.1/accounts/:accountId/envelopes/:envelopeId/documents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Documents_GetDocumentsParams,
    query: V21Model.Documents_GetDocumentsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeDocuments'],
      summary: 'Gets a list of documents in an envelope.',
      description:
        'Retrieves a list of documents associated with the specified envelope.\n\n### Related topics\n\n- [How to list envelope documents](/docs/esign-rest-api/how-to/list-envelope-documents/)\n',
      operationId: 'Documents_GetDocuments',
    },
  })
  .put('/v2.1/accounts/:accountId/envelopes/:envelopeId/documents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Documents_PutDocumentsParams,
    body: 'EnvelopeDefinition',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeDocuments'],
      summary: 'Adds one or more documents to an existing envelope.',
      description:
        'Adds one or more documents to an existing envelope.\nThe tabs of the original document will be applied to the new document.\n\n\n**Note:** When adding or modifying documents for an in-process envelope,\nDocuSign recommends\n[locking the envelope](/docs/esign-rest-api/reference/envelopes/envelopelocks/create/)\nprior to making any changes.\n\nIf the file name of a document contains Unicode characters, you need to include a `Content-Disposition` header. Example:\n\n\n**Header:** `Content-Disposition`\n\n\n**Value:** `file; filename=\\"name\\";fileExtension=ext;documentId=1`',
      operationId: 'Documents_PutDocuments',
    },
  })
  .delete('/v2.1/accounts/:accountId/envelopes/:envelopeId/documents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Documents_DeleteDocumentsParams,
    body: 'EnvelopeDefinition',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeDocuments'],
      summary: 'Deletes documents from a draft envelope.',
      description:
        'Deletes one or more documents from an existing envelope that has not yet been completed.\n\nTo delete a document, use only the relevant parts of the [`envelopeDefinition`](#envelopeDefinition).\nFor example, this request body specifies that you want to delete the document whose `documentId` is "1".\n\n\n```text\n{\n  "documents": [\n    {\n      "documentId": "1"\n    }\n  ]\n}\n```\n\nThe envelope status must be one of:\n\n- `created`\n- `sent`\n- `delivered`\n\n\n',
      operationId: 'Documents_DeleteDocuments',
    },
  })
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Documents_GetDocumentParams,
      query: V21Model.Documents_GetDocumentQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeDocuments'],
        summary: 'Retrieves a single document or all documents from an envelope.',
        description:
          'Retrieves a single document or all documents from an envelope.\n\nTo retrieve a single document, provide the ID of the document in the `documentId` path parameter.\nAlternatively, by setting the `documentId` parameter to special keyword values,\nyou can retrieve all the documents (as a combined PDF, portfolio PDF, or ZIP archive)\nor just the certificate of completion. See the `documentId` description for how to retrieve each format.\n\n\nThe response body of this method\nis a file. If you request multiple documents,\nthe result is a ZIP archive\nthat contains all of the documents.\n\nIn all other cases, the response is a PDF\nfile or PDF portfolio.\n\n\nYou can get the file name and document ID from the response\'s `Content-Disposition` header:\n\n```\nContent-Disposition: file; filename="NDA.pdf"; documentid="1\n```\n\nBy default, the response is the PDF file\nas a byte stream.\nFor example a request/response in `curl` looks like this:\n\n```\n$ curl --request GET \'https://demo.docusign.net/restapi/v2/accounts/0cdb3ff3-xxxx-xxxx-xxxx-e43af011006d/envelopes/ea4cc25b-xxxx-xxxx-xxxx-a67a0a2a4f6c/documents/1/\' \\\n       --header \'Authorization: Bearer eyJ...bqg\'\n\n\nHTTP/1.1 200 OK\nContent-Length: 167539\nContent-Type: application/pdf\n. . .\nContent-Disposition: file; filename="Lorem_Ipsum.pdf"; documentid="1"\nDate: Tue, 23 Aug 2022 01:13:15 GMT\n\n%PDF-1.4\n%˚¸˝˛\n6 0 obj\n<</Length 14>>stream\n. . .\n```\n\nBy using the `Content-Transfer-Encoding`\nheader in the request, you can obtain the PDF file\nencoded in base64. The same `curl` request with\nthe base64 header would look like this:\n\n```\n$ curl --request GET \'https://demo.docusign.net/restapi/v2/accounts/0cdb3ff3-xxxx-xxxx-xxxx-e43af011006d/envelopes/ea4cc25b-xxxx-xxxx-xxxx-a67a0a2a4f6c/documents/1/\' \\\n       --header \'Authorization: Bearer eyJ...bqg\' \\\n       --header \'Content-Transfer-Encoding: base64\'\n\n\nHTTP/1.1 200 OK\nContent-Length: 223384\nContent-Type: application/pdf\n. . .\nContent-Disposition: file; filename="Lorem_Ipsum.pdf"; documentid="1"\nContent-Transfer-Encoding: base64\nDate: Tue, 23 Aug 2022 01:12:30 GMT\n\nJVBERi0xLjQKJfv8/f4KNiAwIG9iago8PC9MZW. . .==\n```\n\n\n(In an actual `curl` request you would use the `--output` switch to\nsave the byte stream into a file.)\n\n### Related topics\n\n- [How to download envelope documents](/docs/esign-rest-api/how-to/download-envelope-documents/)\n',
        operationId: 'Documents_GetDocument',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Documents_PutDocumentParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeDocuments'],
        summary: 'Adds or replaces a document in an existing envelope.',
        description:
          "Adds or replaces a document in an existing draft or in-process envelope.\nAn in-process envelope is one that has been sent but not yet completed or voided.\n\n\n**Note:** When adding or modifying documents for an in-process envelope,\nDocuSign recommends\n[locking the envelope](/docs/esign-rest-api/reference/envelopes/envelopelocks/create/)\nprior to making any changes.\n\nTo add a new document, set the `documentId` path parameter to a new document ID.\n\nTo replace a document, set the `documentId` path parameter to the document ID of the existing document.\nThe tabs of the original document will be applied to the new document.\nFor example, a request in cURL looks like this:\n\n```\n$ curl --location --request PUT 'https://demo.docusign.net/restapi/v2.1/accounts/0cdb3ff3-xxxx-xxxx-xxxx-e43af011006d/envelopes/ea4cc25b-xxxx-xxxx-xxxx-a67a0a2a4f6c/documents/1' \\\n    --header 'Authorization: Bearer eyJ...bqg' \\\n    --header 'Content-Disposition: filename=\"newDocument\"' \\\n    --header 'Content-Type: application/pdf' \\\n    --data-binary '@/location/of/document.pdf'\n```\n",
        operationId: 'Documents_PutDocument',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.DocumentFields_GetDocumentFieldsParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeDocumentFields'],
        summary: 'Gets the custom document fields from an  existing envelope document.',
        description:
          'Retrieves the custom document field information from an existing envelope document.',
        operationId: 'DocumentFields_GetDocumentFields',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.DocumentFields_PutDocumentFieldsParams,
      body: 'EnvelopeDocumentFields',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeDocumentFields'],
        summary: 'Updates existing custom document fields in an existing envelope document.',
        description: 'Updates existing custom document fields in an existing envelope document.',
        operationId: 'DocumentFields_PutDocumentFields',
      },
    },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.DocumentFields_PostDocumentFieldsParams,
      body: 'EnvelopeDocumentFields',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeDocumentFields'],
        summary: 'Creates custom document fields in an existing envelope document.',
        description: 'Creates custom document fields in an existing envelope document.',
        operationId: 'DocumentFields_PostDocumentFields',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.DocumentFields_DeleteDocumentFieldsParams,
      body: 'EnvelopeDocumentFields',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeDocumentFields'],
        summary: 'Deletes custom document fields from an existing envelope document.',
        description: 'Deletes custom document fields from an existing envelope document.',
        operationId: 'DocumentFields_DeleteDocumentFields',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/html_definitions',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.ResponsiveHtml_GetEnvelopeDocumentHtmlDefinitionsParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeDocumentHtmlDefinitions'],
        summary:
          'Retrieves the HTML definition used to generate a dynamically sized responsive document.',
        description:
          'Retrieves the HTML definition used to generate a dynamically sized responsive document.\n\nIf the document was not created as a signable HTML document, this endpoint will return a 200-OK response and an empty JSON body. \n\n**Note:** The `documentId` query parameter is a GUID value, not an integer document ID. If an invalid document ID is provided, this endpoint will return a 200-OK response and an empty JSON body.\n\n### Related topics\n\n- [Responsive signing](/docs/esign-rest-api/esign101/concepts/responsive/)',
        operationId: 'ResponsiveHtml_GetEnvelopeDocumentHtmlDefinitions',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Pages_GetPageImagesParams,
      query: V21Model.Pages_GetPageImagesQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['Envelopes'],
        summary: 'Returns document page images based on input.',
        description:
          'Returns images of the pages in a document for display based on the parameters that you specify.',
        operationId: 'Pages_GetPageImages',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Pages_DeletePageParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['Envelopes'],
        summary: 'Deletes a page from a document in an envelope.',
        description: 'Deletes a page from a document in an envelope based on the page number.',
        operationId: 'Pages_DeletePage',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/page_image',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Pages_GetPageImageParams,
      query: V21Model.Pages_GetPageImageQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['Envelopes'],
        summary: 'Gets a page image from an envelope for display.',
        description: 'Returns an image of a page in a document for display.',
        operationId: 'Pages_GetPageImage',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/page_image',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Pages_PutPageImageParams,
      body: 'PageRequest',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['Envelopes'],
        summary: 'Rotates page image from an envelope for display.',
        description:
          'Rotates page image from an envelope for display. The page image can be rotated to the left or right.',
        operationId: 'Pages_PutPageImage',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/tabs',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Tabs_GetPageTabsParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeDocumentTabs'],
        summary: 'Returns tabs on the specified page.',
        description:
          'Returns the tabs from the page specified by `pageNumber` of the document specified by `documentId` in the\nenvelope specified by `envelopeId`.\n',
        operationId: 'Tabs_GetPageTabs',
      },
    },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/responsive_html_preview',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.ResponsiveHtml_PostDocumentResponsiveHtmlPreviewParams,
      body: 'DocumentHtmlDefinition',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['DocumentResponsiveHtmlPreview'],
        summary: 'Creates a preview of the responsive version of a document.',
        description:
          'Creates a preview of the\n[responsive](/docs/esign-rest-api/esign101/concepts/responsive/)\nHTML version of a specific document.\nThis method enables you to preview a PDF document\nconversion to responsive HTML across device types prior to sending.\n\nThe request body is a `documentHtmlDefinition` object, which holds the responsive signing parameters that define how to generate the HTML version of the signing document.',
        operationId: 'ResponsiveHtml_PostDocumentResponsiveHtmlPreview',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Tabs_GetDocumentTabsParams,
      query: V21Model.Tabs_GetDocumentTabsQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeDocumentTabs'],
        summary: 'Returns the tabs on a document.',
        description:
          'Returns the tabs on the document specified by `documentId` in the\nenvelope specified by `envelopeId`.\n',
        operationId: 'Tabs_GetDocumentTabs',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Tabs_PutDocumentTabsParams,
      body: 'Tabs',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeDocumentTabs'],
        summary: 'Updates the tabs for document.',
        description:
          'Updates tabs in the document specified by `documentId` in the\nenvelope specified by `envelopeId`.\n',
        operationId: 'Tabs_PutDocumentTabs',
      },
    },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Tabs_PostDocumentTabsParams,
      body: 'Tabs',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeDocumentTabs'],
        summary: 'Adds tabs to a document in an envelope.',
        description:
          'Adds tabs to the document specified by `documentId` in the\nenvelope specified by `envelopeId`.\n\nIn the request body, you only need to specify the tabs that your\nare adding. For example, to add a text\n[prefill tab](/docs/esign-rest-api/reference/envelopes/envelopedocumenttabs/create/#definition__tabs_prefilltabs),\nyour request body might look like this:\n\n```\n{\n  "prefillTabs": {\n    "textTabs": [\n      {\n        "value": "a prefill text tab",\n        "pageNumber": "1",\n        "documentId": "1",\n        "xPosition": 316,\n        "yPosition": 97\n      }\n    ]\n  }\n}\n```\n',
        operationId: 'Tabs_PostDocumentTabs',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Tabs_DeleteDocumentTabsParams,
      body: 'Tabs',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeDocumentTabs'],
        summary: 'Deletes tabs from a document in an envelope.',
        description:
          'Deletes tabs from the document specified by `documentId` in the\nenvelope specified by `envelopeId`.\n',
        operationId: 'Tabs_DeleteDocumentTabs',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Templates_GetDocumentTemplatesParams,
      query: V21Model.Templates_GetDocumentTemplatesQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeTemplates'],
        summary: 'Gets the templates associated with a document in an existing envelope.',
        description:
          'Retrieves the templates associated with a document in the specified envelope.',
        operationId: 'Templates_GetDocumentTemplates',
      },
    },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Templates_PostDocumentTemplatesParams,
      query: V21Model.Templates_PostDocumentTemplatesQuery,
      body: 'DocumentTemplateList',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeTemplates'],
        summary: 'Adds templates to a document in an  envelope.',
        description: 'Adds templates to a document in the specified envelope.',
        operationId: 'Templates_PostDocumentTemplates',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates/:templateId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Templates_DeleteDocumentTemplatesParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeTemplates'],
        summary: 'Deletes a template from a document in an existing envelope.',
        description: 'Deletes the specified template from a document in an existing envelope.',
        operationId: 'Templates_DeleteDocumentTemplates',
      },
    },
  )
  .get('/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.EmailSettings_GetEmailSettingsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeEmailSettings'],
      summary: 'Gets the email setting overrides for an envelope.',
      description: 'Retrieves the email override settings for the specified envelope.',
      operationId: 'EmailSettings_GetEmailSettings',
    },
  })
  .put('/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.EmailSettings_PutEmailSettingsParams,
    body: 'EmailSettings',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeEmailSettings'],
      summary: 'Updates the email setting overrides for an envelope.',
      description:
        'Updates the existing email override settings for the specified envelope. Note that modifying email settings will only affect email communications that occur after the modification was made.\n\nThis can also be used to delete an individual email override setting by using an empty string for the value to be deleted.',
      operationId: 'EmailSettings_PutEmailSettings',
    },
  })
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.EmailSettings_PostEmailSettingsParams,
      body: 'EmailSettings',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeEmailSettings'],
        summary: 'Adds email setting overrides to an envelope.',
        description:
          'Adds email override settings, changing the email address to reply to an email address, name, or the BCC for email archive information, for the envelope. Note that adding email settings will only affect email communications that occur after the addition was made.\n\nThe BCC Email address feature is designed to provide a copy of all email communications for external archiving purposes.\nTo send a copy of the envelope to a recipient who does not need to sign, use a Carbon Copy or Certified Delivery recipient type.\n\n**Note:** DocuSign recommends that envelopes sent using the BCC for Email Archive feature, including the BCC Email Override option, include additional signer authentication options. ',
        operationId: 'EmailSettings_PostEmailSettings',
      },
    },
  )
  .delete('/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.EmailSettings_DeleteEmailSettingsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeEmailSettings'],
      summary: 'Deletes the email setting overrides for an envelope.',
      description:
        'Deletes all existing email override settings for the envelope. If you want to delete an individual email override setting, use the PUT and set the value to an empty string. Note that deleting email settings will only affect email communications that occur after the deletion and the normal account email settings are used for future email communications.',
      operationId: 'EmailSettings_DeleteEmailSettings',
    },
  })
  .get('/v2.1/accounts/:accountId/envelopes/:envelopeId/form_data', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.FormData_GetFormDataParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeFormData'],
      summary: 'Returns envelope tab data for an existing envelope.',
      description:
        'This method downloads the envelope and tab data (also called form data) from any in-process, completed, or canceled envelope that you sent or that is shared with you. Recipients who are also full administrators on an account can view form data for any envelopes that another user on the account has sent to them.\n\n**Note:** To use this feature, the Sending Setting "Allow sender to download form data" must be enabled for the account.\n\n### Related topics\n\n- [How to get envelope tab values](/docs/esign-rest-api/how-to/get-envelope-tab-values/)\n',
      operationId: 'FormData_GetFormData',
    },
  })
  .get('/v2.1/accounts/:accountId/envelopes/:envelopeId/html_definitions', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.ResponsiveHtml_GetEnvelopeHtmlDefinitionsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeHtmlDefinitions'],
      summary:
        'Gets the Original HTML Definition used to generate the Responsive HTML for the envelope.',
      operationId: 'ResponsiveHtml_GetEnvelopeHtmlDefinitions',
    },
  })
  .get('/v2.1/accounts/:accountId/envelopes/:envelopeId/lock', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.Lock_GetEnvelopeLockParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeLocks'],
      summary: 'Gets envelope lock information.',
      description:
        'Retrieves general information about an envelope lock.\n\nThe user requesting the information must be the same user\nwho locked the envelope.\n\nYou can use this method to recover the lock information,\nincluding the `lockToken`,\nfor a locked envelope.\nThe `X-DocuSign-Edit` header is included in the response.\n\nSee [EnvelopeLocks: create](/docs/esign-rest-api/reference/envelopes/envelopelocks/create/)\nfor a description of the `X-DocuSign-Edit` header.\n\n### Related topics\n\n- [Common API Tasks: Locking and unlocking envelopes](https://www.docusign.com/blog/dsdev-common-api-tasks-locking-and-unlocking-envelopes)\n\n',
      operationId: 'Lock_GetEnvelopeLock',
    },
  })
  .put('/v2.1/accounts/:accountId/envelopes/:envelopeId/lock', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Lock_PutEnvelopeLockParams,
    body: 'LockRequest',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeLocks'],
      summary: 'Updates an envelope lock.',
      description:
        'Updates the lock information for a locked envelope.\n\nYou must include the `X-DocuSign-Edit` header\nas described in\n[EnvelopeLocks: create](/docs/esign-rest-api/reference/envelopes/envelopelocks/create/).\n\n\nUse this method to change the duration\nof the lock (`lockDurationInSeconds`)\nor the `lockedByApp` string.\n\nThe request body is a full `lockRequest` object,\nbut you only need to specify the\nproperties that you are updating. For example:\n\n```\n{\n  "lockDurationInSeconds": "3600",\n  "lockedByApp": "My Application"\n}\n```\n\n',
      operationId: 'Lock_PutEnvelopeLock',
    },
  })
  .post('/v2.1/accounts/:accountId/envelopes/:envelopeId/lock', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Lock_PostEnvelopeLockParams,
    body: 'LockRequest',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeLocks'],
      summary: 'Locks an envelope.',
      description:
        'This method locks the specified envelope and sets the time until\nthe lock expires to prevent other users or recipients from\nchanging the envelope.\n\nThe response to this request includes a `lockToken` parameter\nthat you must use in the `X-DocuSign-Edit` header for\nevery PUT method (typically a method that updates an envelope)\nwhile the envelope is locked.\n\n\nIf you do not provide the `lockToken` when accessing\na locked envelope, you will get the following\nerror:\n\n```\n{\n   "errorCode": "EDIT_LOCK_NOT_LOCK_OWNER",\n   "message": "The user is not the owner of the lock. The template is locked by another user or in another application"\n}\n```\n\n\n### The X-DocuSign-Edit header\n\nThe `X-DocuSign-Edit` header looks like this\nand can be specified in either JSON or XML.\n\n**JSON**\n```\n{\n  "LockToken": "token-from-response",\n  "LockDurationInSeconds": "600"\n}\n```\n\n**XML**\n```\n<DocuSignEdit>\n  <LockToken>token-from-response</LockToken>\n  <LockDurationInSeconds>600</LockDurationInSeconds>\n</DocuSignEdit>\n```\n\nIn the actual HTTP header, you would remove the linebreaks:\n\n```\nX-DocuSign-Edit: {"LockToken": "token-from-response", "LockDurationInSeconds": "600" }\n    or\nX-DocuSign-Edit:<DocuSignEdit><LockToken>token-from-response</LockToken><LockDurationInSeconds>600</LockDurationInSeconds></DocuSignEdit>\n```\n\n\n### Related topics\n\n- [Common API Tasks: Locking and unlocking envelopes](https://www.docusign.com/blog/dsdev-common-api-tasks-locking-and-unlocking-envelopes)\n\n',
      operationId: 'Lock_PostEnvelopeLock',
    },
  })
  .delete('/v2.1/accounts/:accountId/envelopes/:envelopeId/lock', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.Lock_DeleteEnvelopeLockParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeLocks'],
      summary: 'Deletes an envelope lock.',
      description:
        'Deletes the lock from the specified envelope.\nThe user deleting the lock must be the same user\nwho locked the envelope.\n\nYou must include the `X-DocuSign-Edit` header\nas described in\n[EnvelopeLocks: create](/docs/esign-rest-api/reference/envelopes/envelopelocks/create/).\n\nThis method takes an optional query parameter\nthat lets you specify whether\nchanges made while the envelope was locked\nare kept or discarded.\n\n\n| Query Parameter | Description                                                                                                                                                                         |\n| :-------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| `save_changes`  | When **true** (the default), any changes made while the lock was active are saved. When **false,** any changes made while the envelope was locked are discarded. |\n\n### Related topics\n\n- [Common API Tasks: Locking and unlocking envelopes](https://www.docusign.com/blog/dsdev-common-api-tasks-locking-and-unlocking-envelopes)\n\n',
      operationId: 'Lock_DeleteEnvelopeLock',
    },
  })
  .get('/v2.1/accounts/:accountId/envelopes/:envelopeId/notification', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.Notification_GetEnvelopesEnvelopeIdNotificationParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Envelopes'],
      summary: 'Gets envelope notification information.',
      description:
        'Retrieves the envelope notification, reminders and expirations, information for an existing envelope.',
      operationId: 'Notification_GetEnvelopesEnvelopeIdNotification',
    },
  })
  .put('/v2.1/accounts/:accountId/envelopes/:envelopeId/notification', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Notification_PutEnvelopesEnvelopeIdNotificationParams,
    body: 'EnvelopeNotificationRequest',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Envelopes'],
      summary: 'Sets envelope notifications for an existing envelope.',
      description:
        'This method sets the notifications (reminders and expirations) for an existing envelope. The request body sends a structure containing reminders and expirations settings. It also specifies whether to use the settings specified in the request, or the account default notification settings for the envelope.\n\nNote that this request only specifies when notifications are sent; it does not initiate sending of email messages.',
      operationId: 'Notification_PutEnvelopesEnvelopeIdNotification',
    },
  })
  .get('/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Recipients_GetRecipientsParams,
    query: V21Model.Recipients_GetRecipientsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeRecipients'],
      summary: 'Gets the status of recipients for an envelope.',
      description:
        'Retrieves the status of all recipients in a single envelope and identifies the current recipient in the routing list. This method can also be used to retrieve the tab values.\n\nThe `currentRoutingOrder` property of the response contains the `routingOrder` value of the current recipient indicating that the envelope has been sent to the recipient, but the recipient has not completed their actions.\n\n### Related topics\n\n- [How to list envelope recipients](/docs/esign-rest-api/how-to/get-envelope-recipients/)\n',
      operationId: 'Recipients_GetRecipients',
    },
  })
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_PutRecipientsParams,
      query: V21Model.Recipients_PutRecipientsQuery,
      body: 'EnvelopeRecipients',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeRecipients'],
        summary:
          'Updates recipients in a draft envelope or corrects recipient information for an in-process envelope.',
        description:
          'Updates the recipients of a draft envelope or corrects recipient information for an in-process envelope.\n\nIf you send information for a recipient that does not already\nexist in a draft envelope, the recipient is added to the envelope\n(similar to the [EnvelopeRecipients: Create][EnvelopeRecipients-create] method).\n\nYou can also use this method to resend an envelope to a recipient\nby using the `resend_envelope` option.\n\n**Updating Sent Envelopes**\n\nAfter an envelope has been sent, you can edit only the following properties:\n\n- `accessCode`\n- `agentCanEditName`\n- `agentCanEditEmail`\n- `customFields`\n- `deliveryMethod`\n- `documentVisibility`\n- `email` (If you provide an email address in this method, it will be treated as a new email address, even if it is exactly the same as the current address. Do not provide an email address if you do not want a correction email sent.)\n- `emailNotification`\n- `idCheckConfigurationName`\n- `identityVerification`\n- `name`\n- `note`\n- `phoneAuthentication`\n- `recipientType` (For this to work, you must also change the recipient object to match the recipient type.)\n- `requireIdLookup`\n- `routingOrder`\n- `routingOrder`\n- `signingGroupId` (You can change this ID to switch to a different signing group and its corresponding set of recipients.)\n- `smsAuthentication`\n- `suppressEmails`\n- `userName`\n\nIf the recipient has signed,\nbut the envelope is still active,\nthe method will return success,\nbut the `recipientUpdateResults` property\nin the response will include an error\nthat the recipient could not be updated:\n\n```\n{\n  "recipientUpdateResults": [\n    {\n      "recipientId": "999",\n      "errorDetails": {\n        "errorCode": "RECIPIENT_UPDATE_FAILED",\n        "message": "The recipient could not be updated.  Recipient not in state that allows correction."\n      }\n    }\n  ]\n}\n```\n\nIf the envelope is completed,\nand you try to change a recipient\'s address,\nthe method will fail with this error:\n\n```\n{\n  "errorCode": "ENVELOPE_INVALID_STATUS",\n  "message": "Invalid envelope status. Envelope status is not one of: Created, Sent, Delivered, Correct."\n}\n```\n\n**Note:** This method works on recipients only.\nTo add recipient tabs,\nuse methods from the [EnvelopeRecipientTabs][recipientTabs] resource.\nFor example, this request body will add a recipient (`astanton@example.com`)\nbut **NOT** the Sign Here recipient tab.\n\n```json\n{\n  "signers": [\n    {\n      "email": "astanton@example.com",\n      "name": "Anne Stanton",\n      "recipientId": "1",\n// THIS WILL NOT WORK\n      "tabs": {\n        "signHereTabs": [\n          {\n            "anchorString": "below",\n            "tooltip": "please sign here3"\n          },\n          . . .\n        ]\n      }\n    }\n  ]\n}\n```\n\n\n[EnvelopeRecipients-create]: /docs/esign-rest-api/reference/envelopes/enveloperecipients/create/\n[recipientTabs]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n\n',
        operationId: 'Recipients_PutRecipients',
      },
    },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_PostRecipientsParams,
      query: V21Model.Recipients_PostRecipientsQuery,
      body: 'EnvelopeRecipients',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeRecipients'],
        summary: 'Adds one or more recipients to an envelope.',
        description:
          'Adds one or more recipients to an envelope.\n\nFor an in-process envelope,\none that has been sent and has not been completed or voided,\nan email is sent to a new recipient\nwhen they are reached in the routing order.\nIf the new recipient\'s routing order\nis before or the same as the envelope\'s\nnext recipient,\nan email is only sent if the optional\n`resend_envelope` query string is set to **true.**\n\n\n**Note:** This method works on recipients only.\nTo add recipient tabs,\nuse methods from the [EnvelopeRecipientTabs][recipientTabs] resource.\nFor example, this request body will add a recipient (`astanton@example.com`)\nbut **NOT** the Sign Here recipient tab.\n\n```json\n{\n  "signers": [\n    {\n      "email": "astanton@example.com",\n      "name": "Anne Stanton",\n      "recipientId": "1",\n      "tabs": {           // These tabs will NOT be added\n        "signHereTabs": [ // with this method. See note above.\n          {\n            "anchorString": "below",\n            "tooltip": "please sign here"\n          },\n          . . .\n        ]\n      }\n    }\n  ]\n}\n```\n\n[recipientTabs]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n\n\n### Related topics\n\n- [How to bulk send envelopes](/docs/esign-rest-api/how-to/bulk-send-envelopes/)\n\n\n\n',
        operationId: 'Recipients_PostRecipients',
      },
    },
  )
  .delete('/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Recipients_DeleteRecipientsParams,
    body: 'EnvelopeRecipients',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeRecipients'],
      summary: 'Deletes recipients from an envelope.',
      description:
        'Deletes one or more recipients from a draft or sent envelope. List the recipients that you want to delete in the body of the request. This method uses the `recipientId` as the key for deleting recipients.\n\nIf the envelope is `In Process`, meaning that it has been sent and has not been completed or voided, recipients that have completed their actions cannot be deleted.',
      operationId: 'Recipients_DeleteRecipients',
    },
  })
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/document_visibility',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_PutRecipientsDocumentVisibilityParams,
      body: 'DocumentVisibilityList',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeDocumentVisibility'],
        summary: 'Updates document visibility for recipients',
        description:
          'This method updates document visibility for one or more recipients based on the `recipientId` and `visible` values that you include in the request body.\n\n**Note:** A document cannot be hidden from a recipient if the recipient has tabs assigned to them on the document. Carbon Copy, Certified Delivery (Needs to Sign), Editor, and Agent recipients can always see all documents.',
        operationId: 'Recipients_PutRecipientsDocumentVisibility',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_DeleteRecipientParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeRecipients'],
        summary: 'Deletes a recipient from an envelope.',
        description:
          'Deletes a recipient from a `draft` or `sent` envelope.\n\nIf the envelope is "In Process" (has been sent and is not completed or voided), recipients that have completed their actions cannot be deleted.',
        operationId: 'Recipients_DeleteRecipient',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/consumer_disclosure',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.ConsumerDisclosure_GetConsumerDisclosureEnvelopeIdRecipientIdParams,
      query: V21Model.ConsumerDisclosure_GetConsumerDisclosureEnvelopeIdRecipientIdQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeConsumerDisclosures'],
        summary: 'Gets the default Electronic Record and Signature Disclosure for an envelope.',
        description:
          'Retrieves the default, HTML-formatted Electronic Record and Signature Disclosure (ERSD) for the envelope that you specify. \n\nThis is the default ERSD disclosure that DocuSign provides for the convenience of U.S.-based customers only. This default disclosure is only valid for transactions between U.S.-based parties.\n\nTo set the language of the disclosure that you want to retrieve, use the optional `langCode` query parameter.',
        operationId: 'ConsumerDisclosure_GetConsumerDisclosureEnvelopeIdRecipientId',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/consumer_disclosure/:langCode',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.ConsumerDisclosure_GetConsumerDisclosureEnvelopeIdRecipientIdLangCodeParams,
      query: V21Model.ConsumerDisclosure_GetConsumerDisclosureEnvelopeIdRecipientIdLangCodeQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeConsumerDisclosures'],
        summary:
          'Gets the Electronic Record and Signature Disclosure for a specific envelope recipient.',
        description:
          "Retrieves the HTML-formatted Electronic Record and Signature Disclosure (ERSD) for the envelope recipient that you specify. This disclosure might differ from the account-level disclosure, based on the signing brand applied to the envelope and the recipient's language settings.\n\nTo set the language of the disclosure that you want to retrieve, specify the `langCode` as either a path or query parameter.",
        operationId: 'ConsumerDisclosure_GetConsumerDisclosureEnvelopeIdRecipientIdLangCode',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/document_visibility',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_GetRecipientDocumentVisibilityParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeDocumentVisibility'],
        summary: 'Returns document visibility for a recipient',
        description: 'This method returns information about document visibility for a recipient.',
        operationId: 'Recipients_GetRecipientDocumentVisibility',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/document_visibility',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_PutRecipientDocumentVisibilityParams,
      body: 'DocumentVisibilityList',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeDocumentVisibility'],
        summary: 'Updates document visibility for a recipient',
        description:
          'This method updates document visibility for a recipient.\n\n**Note:** A document cannot be hidden from a recipient if the recipient has tabs assigned to them on the document. Carbon Copy, Certified Delivery (Needs to Sign), Editor, and Agent recipients can always see all documents.',
        operationId: 'Recipients_PutRecipientDocumentVisibility',
      },
    },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/identity_proof_token',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_PostRecipientProofFileResourceTokenParams,
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeRecipients'],
        summary: 'Creates a resource token for a sender to request ID Evidence data. ',
        description:
          'Creates a resource token for a sender. This token allows a sender to return identification data for a recipient using the [ID Evidence API](/docs/idevidence-api/).',
        operationId: 'Recipients_PostRecipientProofFileResourceToken',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/initials_image',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_GetRecipientInitialsImageParams,
      query: V21Model.Recipients_GetRecipientInitialsImageQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['Envelopes'],
        summary: 'Gets the initials image for a user.',
        description:
          'Retrieves the initials image for the specified user. The image is returned in the same format as it was uploaded. In the request you can specify if the chrome (the added line and identifier around the initial image) is returned with the image.\n\nThe userId specified in the endpoint must match the authenticated user\'s user ID and the user must be a member of the account.\n\nThe `signatureIdOrName` parameter accepts signature ID or signature name. DocuSign recommends you use signature ID (`signatureId`), since some names contain characters that do not properly URL encode. If you use the user name, it is likely that the name includes spaces and you might need to URL encode the name before using it in the endpoint.\n\nFor example: "Bob Smith" to "Bob%20Smith"\n\nOlder envelopes might only contain chromed images. If getting the non-chromed image fails, try getting the chromed image.',
        operationId: 'Recipients_GetRecipientInitialsImage',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/initials_image',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_PutRecipientInitialsImageParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['Envelopes'],
        summary: 'Sets the initials image for an accountless signer.',
        description:
          'Updates the initials image for a signer that does not have a DocuSign account. The supported image formats for this file are: gif, png, jpeg, and bmp. The file size must be less than 200K.\n\nFor the Authentication/Authorization for this call, the credentials must match the sender of the envelope, the recipient must be an accountless signer or in person signer. The account must have the `CanSendEnvelope` property set to **true** and the `ExpressSendOnly` property in `SendingUser` structure must be set to **false.**',
        operationId: 'Recipients_PutRecipientInitialsImage',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_GetRecipientSignatureParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['Envelopes'],
        summary: 'Gets signature information for a signer or sign-in-person recipient.',
        description: 'Retrieves signature information for a signer or sign-in-person recipient.',
        operationId: 'Recipients_GetRecipientSignature',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature_image',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_GetRecipientSignatureImageParams,
      query: V21Model.Recipients_GetRecipientSignatureImageQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['Envelopes'],
        summary: 'Retrieve signature image information for a signer/sign-in-person recipient.',
        description:
          'Retrieves the specified user signature image. The image is returned in the same format as uploaded. In the request you can specify if the chrome (the added line and identifier around the initial image) is returned with the image.\n\nThe userId specified in the endpoint must match the authenticated user\'s user ID and the user must be a member of the account.\n\nThe `signatureIdOrName` parameter accepts signature ID or signature name. DocuSign recommends you use signature ID (`signatureId`), since some names contain characters that don\'t properly URL encode. If you use the user name, it is likely that the name includes spaces and you might need to URL encode the name before using it in the endpoint. \n\nFor example: "Bob Smith" to "Bob%20Smith"\n\nOlder envelopes might only have chromed images. If getting the non-chromed image fails, try getting the chromed image.',
        operationId: 'Recipients_GetRecipientSignatureImage',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature_image',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_PutRecipientSignatureImageParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['Envelopes'],
        summary: 'Sets the signature image for an accountless signer.',
        description:
          'Updates the signature image for an accountless signer. The supported image formats for this file are: gif, png, jpeg, and bmp. The file size must be less than 200K.\n\nFor the Authentication/Authorization for this call, the credentials must match the sender of the envelope, the recipient must be an accountless signer or in person signer. The account must have the `CanSendEnvelope` property set to **true** and the `ExpressSendOnly` property in `SendingUser` structure must be set to **false.**',
        operationId: 'Recipients_PutRecipientSignatureImage',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_GetRecipientTabsParams,
      query: V21Model.Recipients_GetRecipientTabsQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeRecipientTabs'],
        summary:
          'Gets the tabs information for a signer or sign-in-person recipient in an envelope.',
        description:
          'Retrieves information about the tabs associated\nwith a recipient. You can make a single API call\nto get all the tab values and information from a\ngiven, completed envelope in addition to draft\nones.  Tab values can be retrieved by using the\n[EnvelopeRecipients:list method](/docs/esign-rest-api/reference/envelopes/enveloperecipients/list/)\nwith query parameter `include_tabs` set to **true.**',
        operationId: 'Recipients_GetRecipientTabs',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_PutRecipientTabsParams,
      body: 'EnvelopeRecipientTabs',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeRecipientTabs'],
        summary: 'Updates the tabs for a recipient.\n\n',
        description:
          'Updates one or more tabs for a recipient in a draft envelope.\nA draft envelope is one that is not yet complete.\n\n**Note:** It is an error to update a tab that has the\n`templateLocked` property set to true.\nThis property corresponds to the **Restrict changes** option in the web app.\n\n',
        operationId: 'Recipients_PutRecipientTabs',
      },
    },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_PostRecipientTabsParams,
      body: 'EnvelopeRecipientTabs',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeRecipientTabs'],
        summary: 'Adds tabs for a recipient.',
        description: 'Adds one or more tabs for a recipient.',
        operationId: 'Recipients_PostRecipientTabs',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_DeleteRecipientTabsParams,
      body: 'EnvelopeRecipientTabs',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeRecipientTabs'],
        summary:
          'Deletes the tabs associated with a recipient.\n\n**Note:** It is an error to delete a tab that has the\n`templateLocked` property set to true.\nThis property corresponds to the **Restrict changes** option in the web app.\n\n',
        description: 'Deletes one or more tabs associated with a recipient in a draft envelope.',
        operationId: 'Recipients_DeleteRecipientTabs',
      },
    },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/views/identity_manual_review',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Views_PostRecipientManualReviewViewParams,
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeRecipients'],
        summary: 'Create the link to the page for manually reviewing IDs.',
        description:
          'This method returns the URL of the page that allows a sender to [manually review](https://support.docusign.com/en/guides/ndse-user-guide-send-documents-with-id-verification) the ID of a recipient. ',
        operationId: 'Views_PostRecipientManualReviewView',
      },
    },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/responsive_html_preview',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.ResponsiveHtml_PostResponsiveHtmlPreviewParams,
      body: 'DocumentHtmlDefinition',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['ResponsiveHtmlPreview'],
        summary:
          'Creates a preview of the responsive versions of all of the documents in an envelope.',
        description:
          'Creates a preview of the\n[responsive](/docs/esign-rest-api/esign101/concepts/responsive/),\nHTML versions of all of the documents in an\nenvelope. This method enables you to preview the\nPDF document conversions to responsive HTML across\ndevice types prior to sending.\n\nThe request body is a `documentHtmlDefinition`\nobject, which holds the responsive signing\nparameters that define how to generate the HTML\nversion of the documents.\n',
        operationId: 'ResponsiveHtml_PostResponsiveHtmlPreview',
      },
    },
  )
  .get('/v2.1/accounts/:accountId/envelopes/:envelopeId/tabs_blob', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.TabsBlob_GetTabsBlobParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['TabsBlob'],
      summary: 'Reserved for DocuSign.',
      description: 'This endpoint has been deprecated.',
      operationId: 'TabsBlob_GetTabsBlob',
    },
  })
  .put('/v2.1/accounts/:accountId/envelopes/:envelopeId/tabs_blob', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.TabsBlob_PutTabsBlobParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['TabsBlob'],
      summary: 'Reserved for DocuSign.',
      description: 'This endpoint has been deprecated.',
      operationId: 'TabsBlob_PutTabsBlob',
    },
  })
  .get('/v2.1/accounts/:accountId/envelopes/:envelopeId/templates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Templates_GetEnvelopeTemplatesParams,
    query: V21Model.Templates_GetEnvelopeTemplatesQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeTemplates'],
      summary: 'Get List of Templates used in an Envelope',
      description:
        'This returns a list of the server-side templates, their name and ID, used in an envelope.\n',
      operationId: 'Templates_GetEnvelopeTemplates',
    },
  })
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/templates',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Templates_PostEnvelopeTemplatesParams,
      query: V21Model.Templates_PostEnvelopeTemplatesQuery,
      body: 'DocumentTemplateList',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeTemplates'],
        summary: 'Adds templates to an envelope.',
        description: 'Adds templates to the specified envelope.',
        operationId: 'Templates_PostEnvelopeTemplates',
      },
    },
  )
  .post('/v2.1/accounts/:accountId/envelopes/:envelopeId/views/correct', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Views_PostEnvelopeCorrectViewParams,
    body: 'CorrectViewRequest',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeViews'],
      summary: 'Returns a URL to the envelope correction UI.',
      description:
        'Returns a URL that allows you to embed the envelope correction view of the DocuSign UI. To customize the appearance of the correction view, you can add special query parameters to the returned URL when you use it in your application.\n\nYou can revoke this URL by calling the [deleteEnvelopeCorrectView](/docs/esign-rest-api/reference/envelopes/envelopeviews/deleteenvelopecorrectview/) endpoint.\n\n## Best practices\n\nThe returned URL expires after 10 minutes and can only be used once. Therefore, request the URL immediately before you redirect your user to it.\n\nDue to screen space issues, do not use an `<iframe>` for embedded operations on mobile devices. For iOS devices, DocuSign recommends using a WebView.\n\n## Customizing the correction view\n\nTo customize the appearance of the correction view, you can add query parameters **to the URL that is returned by this endpoint and used in your application.** Do not add these query parameters to the URL of the endpoint itself.\n\nFor example, adding the following query parameters to the URL returned by this method causes the sending view to:\n\n- start in the tagging screen\n- hide the Edit Pages command\n- hide all of the options under the Actions dropdown except Save, Close, and Discard\n\n```\nhttps://demo.docusign.net/Member/StartInSession.aspx?StartConsole=1&t=dd3b7c4c-xxxx-xxxx-xxxx-50cd195a3401&DocuEnvelope=f37489d3-xxxx-xxxx-xxxx-4de057063d0e&\\\n        advcorrect=1&\\\n        showEditPages=false&\\\n        showHeaderActions=false\n```\n\n\nThe default value reflects what happens\nif you omit the customization query parameter.\nYou can use the interactive\n[Embedded Sending Demo tool](https://dsdemos.esigndemos.com/embeddedsending/v3/embeddedsending.aspx)\nto see the effect of using different query parameters.\n\n\n\n| Query Parameter             | Default Value                                                                                                    | Alternate Value                                                                                                                                                                                                                                   |\n| :-------------------------- | :--------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |\n| sendButtonAction            | `send`<br><br>The Send button operates normally.                                                                 | `redirect`<br><br>The text of the button changes to Continue. Clicking it redirects to the `returnUrl` in the request object. If you intend to modify the envelope after redirection, see [this note](#modifying-the-envelope-after-redirection). |\n| backButtonAction            | `previousPage`<br><br>The back arrow and back button operate normally.                                           | `redirect`<br><br>Clicking the back arrow and back button redirects to the `returnUrl` in the request object. If you intend to modify the envelope after redirection, see [this note](#modifying-the-envelope-after-redirection).                 |\n| showBackButton              | `true` <br><br> Shows the back arrow and the back button.                                                        | `false`<br><br>Hides the back arrow and the back button.                                                                                                                                                                                          |\n| showEditRecipients          | `true` <br><br> Shows the Edit Recipients command in the action menu and in the Conditional Recipients settings. | `false`<br><br>Hides the Edit Recipients command.                                                                                                                                                                                                 |\n| showEditDocuments           | `true` <br><br> Shows the Edit Documents command in the action menu and removes the Documents Gear icon.         | `false`<br><br>Hides the Edit Documents command.                                                                                                                                                                                                  |\n| showEditDocumentVisibility  | `true` <br><br> Shows the Documents Gear icon where the sender can edit document visibility.                     | `false`<br><br>Hides the Documents Gear icon.                                                                                                                                                                                                     |\n| showEditPages               | `true` <br><br> Shows the Edit Pages command under the document thumbnail.                                       | `false`<br><br>Hides the Edit Pages command.                                                                                                                                                                                                      |\n| showMatchingTemplatesPrompt | `true` <br><br> Shows the matching template prompt.                                                              | `false`<br><br>Hides the matching template prompt.                                                                                                                                                                                                |\n| showHeaderActions           | `true` <br><br> Shows all options under the Actions dropdown.                                                    | `false`<br><br>Hides all options under the Actions dropdown except Save, Close, and Discard.                                                                                                                                                      |\n| showDiscardAction           | `true` <br><br> Shows the Discard command under the Actions dropdown.                                            | `false`<br><br>Hides the Discard command.                                                                                                                                                                                                         |\n| advcorrect                  | `1`    <br><br> Starts the signer in the tagging screen.                                                         | `0`<br><br>Starts the signer in the prepare screen.                                                                                                                                                                                               |\n| tabPaletteType              | `standard` <br><br> Displays the standard tab palette.                                                           | `custom`<br>`merge`<br>`notary`<br>`seals`<br>`smartcontracts`<br>`annotations`<br>`smartSections`<br><br>Displays the specified tab palette before the standard palette.                                                                         |\n\n\n##  Modifying the envelope after redirection\n\nIf you use `sendButtonAction=redirect` or `backButtonAction=redirect`, and you intend to modify the envelope after redirection, you will need to lock the envelope and add an extra query parameter:\n\n1.  [Create a lock token][createLock] for the envelope.\n2.  Add the new lock token to the URL with the `lockToken` query parameter.<br>\n    `...&sendButtonAction=redirect&lockToken=MDgxZxabUVBiMWUzZWYz`<br>\n    **Note:** The `lockToken` query parameter is case-sensitive.\n\n\nAfter clicking Continue,\nyour user is redirected back to your integration.\nYou can then [delete the lock token][deleteLock].\n\n[createLock]: /docs/esign-rest-api/reference/envelopes/envelopelocks/create/\n[deleteLock]: /docs/esign-rest-api/reference/envelopes/envelopelocks/delete/\n\n\n## Information security notice\n\nThis method provides full access to the sending account. When you\nuse this view, the current user has full access to the account.\nIf the account has administrative privileges, then this method\nalso provides administrator access.\n\nIf your use case needs to enable a sender to update a draft\nenvelope before it is sent or make other changes, take one of the\nfollowing steps:\n\n- Configure each sender to have their own individual user account\n  to use this API method.\n- Enhance your API integration so that this method is not needed.\n  Your integration can create the tabs, recipients,\n  and other envelope settings as needed.\n\n\n### Related topics\n\n- [Embedded signing and sending](/docs/esign-rest-api/esign101/concepts/embedding/)\n- [How to send an envelope via your app](/docs/esign-rest-api/how-to/embedded-sending/)\n- [How to embed the DocuSign UI in your app](/docs/esign-rest-api/how-to/embed-ui/)\n- [Introducing customizable embedded sending](https://www.docusign.com/blog/developers/introducing-customizable-embedded-sending)\n',
      operationId: 'Views_PostEnvelopeCorrectView',
    },
  })
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/correct',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Views_DeleteEnvelopeCorrectViewParams,
      body: 'CorrectViewRequest',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeViews'],
        summary: 'Revokes the correction view URL to the Envelope UI.',
        description: 'Revokes the correction view URL to the Envelope UI.',
        operationId: 'Views_DeleteEnvelopeCorrectView',
      },
    },
  )
  .post('/v2.1/accounts/:accountId/envelopes/:envelopeId/views/edit', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Views_PostEnvelopeEditViewParams,
    body: 'ReturnUrlRequest',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeViews'],
      summary: 'Returns a URL to the edit view UI.',
      description:
        'Returns a URL that enables you to embed the edit view of the DocuSign UI in your applications. This is a one-time use login token that allows the user to be placed into the DocuSign editing view.  Upon sending completion, the user is returned to the return URL provided by the API application.\n\nSee [Embedded signing and sending](/docs/esign-rest-api/esign101/concepts/embedding/)\nto learn more about embedding.\n\nDue to screen space issues,\ndo not use an `<iframe>` for embedded operations on mobile devices.\nFor iOS devices, DocuSign recommends using a WebView.\n\n### Revoking the URL\n\nYou can revoke this URL by making\na DELETE HTTP request to the URL\nwith no request body.\n\n## Information security notice\n\nThis method provides full access to the sending account. When you\nuse this view, the current user has full access to the account.\nIf the account has administrative privileges, then this method\nalso provides administrator access.\n\nIf your use case needs to enable a sender to update a draft envelope before it is sent or make other changes, take one of the following steps:\n\n- Configure each sender to have their own individual user account to use this API method.</li>\n- Enhance your API integration so that this method is not needed. Your integration can create the tabs, recipients, and other envelope settings as needed.</li>\n\n### Related topics\n\n- [Embedded signing and sending](/docs/esign-rest-api/esign101/concepts/embedding/)\n- [How to send an envelope via your app](/docs/esign-rest-api/how-to/embedded-sending/)\n- [How to embed the DocuSign UI in your app](/docs/esign-rest-api/how-to/embed-ui/)\n',
      operationId: 'Views_PostEnvelopeEditView',
    },
  })
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/recipient',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Views_PostEnvelopeRecipientViewParams,
      body: 'RecipientViewRequest',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeViews'],
        summary: 'Returns a URL to the recipient view UI.',
        description:
          "Returns a URL that enables you to\n[embed the recipient view](/docs/esign-rest-api/esign101/concepts/embedding/)\nof the\nDocuSign UI in your applications. If the recipient is a signer,\nthen the view will provide the signing ceremony.\n\nThis method is only used with envelopes in the `sent` status.\n\nDue to screen space issues,\ndo not use an `<iframe>` for embedded operations on mobile devices.\nFor iOS devices, DocuSign recommends using a WebView.\n\n### Revoking the URL\n\nYou can revoke this URL by making\na DELETE HTTP request to the URL\nwith no request body.\n\n\n## Authentication\n\nYour application is responsible for authenticating the identity\nof the recipient or signer when you use this method. Use the\nfollowing parameters to record how the recipient\nwas authenticated.\n\n- `assertionId`\n- `authenticationInstant`\n- `authenticationMethod`\n- `clientUserId`\n- `securityDomain`\n\nAt a minimum, `authenticationMethod` and `clientUserId` are\nrequired. The information that you provide is included in the\nenvelope's certificate of completion.\n\n## Redirects\nAfter the signer completes or ends the signing ceremony, DocuSign\nredirects the user's browser back to your app via the\n`returnUrl` that you supply.\n\n**Note:** The user may be redirected through various DocuSign\nsubdomains, depending on the region of the account sending the\nenvelope. Please consult the **Allowlists for DocuSign eSignature service**\nsection in [Security for DocuSign eSignature](https://www.docusign.com/trust/security/esignature)\nwhen setting up your allowlists.\n\n### The event status parameter\nDocuSign appends an `event` query parameter to the `returnUrl` with the\noutcome of the signing ceremony. Your app can use this event\nparameter to determine the next step for the envelope.\nDo not fetch the envelope status by using\n[Envelopes: get](/docs/esign-rest-api/reference/envelopes/envelopes/get/)\nor a similar method because doing so could break\nthe DocuSign rule against polling.\n\n**Note:** Because a user can cancel redirection, close their\nbrowser after signing, or spoof the landing URL, the\n`returnUrl` should not be the single source of truth for envelope\nstatus for your integration.\n\n## The URL is time-limited\n\nThe URL returned in this method's response is valid for one use,\nand you must use or display it within a couple of minutes after\nit is generated. After the recipient is redirected to the\nrecipient view, they must interact with the DocuSign system\nperiodically or their session will time out.\n\nBecause the URL is time-limited, it should not be stored or sent\nthrough email. After you receive it, immediately redirect the\nuser's browser to the URL.\n\nIf you want to invite someone to an embedded signing session via\nemail, the email invitation's URL must be to your application.\nWhen invoked, your app should request a `recipientView` URL from\nDocuSign and then redirect the signer to that URL.\n\n## Maintaining State\nAfter the recipient completes the recipient view (or signing\nceremony), they are redirected to your application. Your\napplication can recover state information about the transaction\nby storing information in a cookie, or by including query\nparameters in the `returnUrl` field. For example.\n`https://myapp.example.com/docusign_return?myState=12345` When the\nuser is redirected to your app, the `event` query parameter will\nbe appended. In this example, prevent spoofing by not using a\nguessable value as the state value.\n\n\n## How to specify the default language\n\nThe language for the recipient view\nfollows this order or precedence:\n\n- The language specified by the sender for the recipient.\n- The `locale` parameter appended to the URL.\n- The account language if the signer has a DocuSign account.\n- The language used in a previous signing if the signer is return signer.\n- The browser language.\n\nYou can append the `locale`\nquery parameter\nto the URL returned by this method\nto specify a language.\nFor example, to set the default language\nto Canadian French, you would set\nit like this:\n\n```\n...?locale=fr_CA\n```\n\n## Sending to a remote signer\n\nYou can request a signing session for a remote recipient\nwho has a DocuSign account.\n\nAuthenticate the request using the recipient's\ncredentials, and do not specify a  `clientUserId`.\nThis differs from the typical behavior where the\nrequest is authenticated using the sender's credentials,\nand the recipient has a `clientUserId` defined.\n\n\n\n\n### Related topics\n\n- [How to request a signature by email](/docs/esign-rest-api/how-to/request-signature-email-remote/)\n- [How to request a signature through your app](/docs/esign-rest-api/how-to/request-signature-in-app-embedded/)\n- [How to request a signature using a composite template](/docs/esign-rest-api/how-to/request-signature-composite-template-embedded/)\n- [How to send an envelope via your app](/docs/esign-rest-api/how-to/embedded-sending/)\n- [How to set envelope tab values](/docs/esign-rest-api/how-to/set-envelope-tab-values/)\n- [How to set tab values in a template](/docs/esign-rest-api/how-to/set-template-tab-values/)\n\n",
        operationId: 'Views_PostEnvelopeRecipientView',
      },
    },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/recipient_preview',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Views_PostEnvelopeRecipientPreviewParams,
      body: 'RecipientPreviewRequest',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeRecipients'],
        summary: 'Creates an envelope recipient preview.',
        description:
          "Returns a URL to preview the recipients' view of a draft envelope or template. You can embed this view in your application to enable the sender to preview the recipients' experience.\n\nFor more information, see [Preview and Send](https://support.docusign.com/en/guides/ndse-user-guide-send-your-documents).",
        operationId: 'Views_PostEnvelopeRecipientPreview',
      },
    },
  )
  .post('/v2.1/accounts/:accountId/envelopes/:envelopeId/views/sender', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Views_PostEnvelopeSenderViewParams,
    body: 'ReturnUrlRequest',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeViews'],
      summary: 'Returns a URL to the sender view UI.',
      description:
        "Returns a URL that enables you to embed the sender view\nof the DocuSign UI in your applications.\n\nSee [Embedded signing and sending](/docs/esign-rest-api/esign101/concepts/embedding/)\nto learn more about embedding.\n\nThe returned URL can only be redirected to immediately after it\nis generated. It can only be used once. Therefore, request the\nURL immediately before you redirect your user to it.\n\nDue to screen space issues,\ndo not use an `<iframe>` for embedded operations on mobile devices.\nFor iOS devices, DocuSign recommends using a WebView.\n\nAfter the user has completed the sending view, the browser is\nredirected to the `returnUrl` supplied.\n\nBy default, if the envelope already contains one or more\ndocuments, DocuSign will initially show the document tagging view\nwhen you redirect to the URL.\n\nTo start with the envelope's recipients and documents view\ninstead, examine the URL in the method's response. Then change\nthe query parameter from `send=1` to `send=0` to start with the\nrecipients/documents view.\n\n### Revoking the URL\n\nYou can revoke this URL by making\na DELETE HTTP request to the URL\nwith no request body.\n\n\n\n## Customizing the sending view\n\nYou can add query parameters\nto customize the appearance of the sending view.\nFor example, adding the following query parameters\nto the URL returned by this method\ncauses the sending view to:\n\n- start in the tagging screen\n- hide the Edit Pages command\n- hide all of the options under the Actions dropdown except Save, Close, and Discard\n\n```\nhttps://demo.docusign.net/Member/StartInSession.aspx?StartConsole=1&t=dd3b7c4c-xxxx-xxxx-xxxx-50cd195a3401&DocuEnvelope=f37489d3-xxxx-xxxx-xxxx-4de057063d0e&\\\n        send=1&\\\n        showEditPages=false&\\\n        showHeaderActions=false\n```\n\n\nThe default value reflects what happens\nif you omit the customization query parameter.\nYou can use the interactive\n[Embedded Sending Demo tool](https://dsdemos.esigndemos.com/embeddedsending/v3/embeddedsending.aspx)\nto see the effect of using different query parameters.\n\n| Query Parameter             | Default Value                                                                                                    | Alternate Value                                                                                                                                                                                                                                   |\n| :-------------------------- | :--------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |\n| sendButtonAction            | `send`<br><br>The Send button operates normally.                                                                 | `redirect`<br><br>The text of the button changes to Continue. Clicking it redirects to the `returnUrl` in the request object. If you intend to modify the envelope after redirection, see [this note](#modifying-the-envelope-after-redirection). |\n| backButtonAction            | `previousPage`<br><br>The back arrow and back button operate normally.                                           | `redirect`<br><br>Clicking the back arrow and back button redirects to the `returnUrl` in the request object. If you intend to modify the envelope after redirection, see [this note](#modifying-the-envelope-after-redirection).                 |\n| showBackButton              | `true` <br><br> Shows the back arrow and the back button.                                                        | `false`<br><br>Hides the back arrow and the back button.                                                                                                                                                                                          |\n| showEditRecipients          | `true` <br><br> Shows the Edit Recipients command in the action menu and in the Conditional Recipients settings. | `false`<br><br>Hides the Edit Recipients command.                                                                                                                                                                                                 |\n| showEditDocuments           | `true` <br><br> Shows the Edit Documents command in the action menu and removes the Documents Gear icon.         | `false`<br><br>Hides the Edit Documents command.                                                                                                                                                                                                  |\n| showEditDocumentVisibility  | `true` <br><br> Shows the Documents Gear icon where the sender can edit document visibility.                     | `false`<br><br>Hides the Documents Gear icon.                                                                                                                                                                                                     |\n| showEditPages               | `true` <br><br> Shows the Edit Pages command under the document thumbnail.                                       | `false`<br><br>Hides the Edit Pages command.                                                                                                                                                                                                      |\n| showMatchingTemplatesPrompt | `true` <br><br> Shows the matching template prompt.                                                              | `false`<br><br>Hides the matching template prompt.                                                                                                                                                                                                |\n| showHeaderActions           | `true` <br><br> Shows all options under the Actions dropdown.                                                    | `false`<br><br>Hides all options under the Actions dropdown except Save, Close, and Discard.                                                                                                                                                      |\n| showDiscardAction           | `true` <br><br> Shows the Discard command under the Actions dropdown.                                            | `false`<br><br>Hides the Discard command.                                                                                                                                                                                                         |\n| send                        | `1`    <br><br> Starts the signer in the tagging screen.                                                         | `0`<br><br>Starts the signer in the prepare screen.                                                                                                                                                                                               |\n| tabPaletteType              | `standard` <br><br> Displays the standard tab palette.                                                           | `custom`<br>`merge`<br>`notary`<br>`seals`<br>`smartcontracts`<br>`annotations`<br>`smartSections`<br><br>Displays the specified tab palette before the standard palette.                                                                         |\n\n##  Modifying the envelope after redirection\n\nIf you use `sendButtonAction=redirect`\nor\n`backButtonAction=redirect`,\nand\nyou intend to modify the envelope after redirection,\nyou will need to lock the envelope\nand\nadd an extra query parameter:\n\n1.  [Create a lock token][createLock] for the envelope.\n2.  Add the new lock token to the URL with the `lockToken` query parameter.<br>\n    `...&sendButtonAction=redirect&lockToken=MDgxZxabUVBiMWUzZWYz`<br>\n    **Note:** The `lockToken` query parameter is case-sensitive.\n\n\nAfter clicking Continue,\nyour user is redirected back to your integration.\nYou can then [delete the lock token][deleteLock].\n\n[createLock]: /docs/esign-rest-api/reference/envelopes/envelopelocks/create/\n[deleteLock]: /docs/esign-rest-api/reference/envelopes/envelopelocks/delete/\n\n\n## Information security notice\n\nThis method provides full access to the sending account. When you\nuse this view, the current user has full access to the account.\nIf the account has administrative privileges, then this method\nalso provides administrator access.\n\nIf your use case needs to enable a sender to update a draft\nenvelope before it is sent or make other changes, take one of the\nfollowing steps:\n\n- Configure each sender to have their own individual user account\n  to use this API method.\n- Enhance your API integration so that this method is not needed.\n  Your integration can create the tabs, recipients,\n  and other envelope settings as needed.\n\n\n### Related topics\n\n- [Embedded signing and sending](/docs/esign-rest-api/esign101/concepts/embedding/)\n- [How to send an envelope via your app](/docs/esign-rest-api/how-to/embedded-sending/)\n- [How to embed the DocuSign UI in your app](/docs/esign-rest-api/how-to/embed-ui/)\n- [Introducing customizable embedded sending](https://www.docusign.com/blog/developers/introducing-customizable-embedded-sending)\n",
      operationId: 'Views_PostEnvelopeSenderView',
    },
  })
  .post('/v2.1/accounts/:accountId/envelopes/:envelopeId/views/shared', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Views_PostEnvelopeRecipientSharedViewParams,
    body: 'RecipientViewRequest',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeViews'],
      summary: 'Returns a URL to the shared recipient view UI for an envelope.',
      description:
        'Returns a URL that enables you to embed the DocuSign UI recipient view of a [shared envelope](https://support.docusign.com/en/guides/ndse-admin-guide-share-envelopes) in your applications. This is the view that a user sees of an envelope that a recipient on the same account has shared with them.\n\nDue to screen space issues,\ndo not use an `<iframe>` for embedded operations on mobile devices.\nFor iOS devices, DocuSign recommends using a WebView.\n\n### Revoking the URL\n\nYou can revoke this URL by making\na DELETE HTTP request to the URL\nwith no request body.\n\n### Related topics\n\n- [Embedded signing and sending](/docs/esign-rest-api/esign101/concepts/embedding/)\n- [How to send an envelope via your app](/docs/esign-rest-api/how-to/embedded-sending/)\n- [How to embed the DocuSign UI in your app](/docs/esign-rest-api/how-to/embed-ui/)\n',
      operationId: 'Views_PostEnvelopeRecipientSharedView',
    },
  })
  .get('/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.EnvelopeWorkflowDefinitionV2_GetEnvelopeWorkflowDefinitionParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeWorkflowDefinition'],
      summary: 'Returns the workflow definition for an envelope.',
      description:
        'Returns the workflow definition for the envelope specified by `envelopeId`. If the envelope does not have a workflow object, this method returns a 404.\n',
      operationId: 'EnvelopeWorkflowDefinitionV2_GetEnvelopeWorkflowDefinition',
    },
  })
  .put('/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.EnvelopeWorkflowDefinitionV2_PutEnvelopeWorkflowDefinitionParams,
    body: 'Workflow',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeWorkflowDefinition'],
      summary: 'Updates the workflow definition for an envelope.',
      description:
        "Updates the specified envelope's workflow.\n\nYou can use this endpoint to add scheduled sending to a draft envelope. You can also update the scheduled sending for a sent envelope if the scheduled sending countdown is in progress. In that case, the envelope will be reset to a draft state.\n\nYou can also add delayed routing to a draft envelope or a sent envelope that has not started workflow processing.",
      operationId: 'EnvelopeWorkflowDefinitionV2_PutEnvelopeWorkflowDefinition',
    },
  })
  .delete('/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.EnvelopeWorkflowDefinitionV2_DeleteEnvelopeWorkflowDefinitionParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeWorkflowDefinition'],
      summary: 'Delete the workflow definition for an envelope.',
      description:
        "Deletes the specified envelope's workflow definition if it has one.\n\n**Note:** If the envelope was scheduled to be sent, this endpoint will cancel the scheduled send and the envelope status will be reset to \n`created`. To resend the envelope, call the update the status to `sent` with the [Envelopes::Update](/docs/esign-rest-api/reference/envelopes/envelopes/update/) method.\n",
      operationId: 'EnvelopeWorkflowDefinitionV2_DeleteEnvelopeWorkflowDefinition',
    },
  })
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.EnvelopeWorkflowScheduledSending_GetEnvelopeScheduledSendingDefinitionParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeWorkflowDefinition'],
        summary: "Returns the scheduled sending rules for an envelope's workflow definition.",
        description:
          'Given a template and a workflow step, returns the scheduled sending rules for that workflow step.\n\n**Note:** If the workflow step does not have a scheduled sending object, this method returns a 404.',
        operationId: 'EnvelopeWorkflowScheduledSending_GetEnvelopeScheduledSendingDefinition',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.EnvelopeWorkflowScheduledSending_PutEnvelopeScheduledSendingDefinitionParams,
      body: 'ScheduledSending',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeWorkflowDefinition'],
        summary: "Updates the scheduled sending rules for an envelope's workflow.",
        description:
          "Updates the scheduled sending rules for an envelope's workflow. The envelope must have an existing workflow object.",
        operationId: 'EnvelopeWorkflowScheduledSending_PutEnvelopeScheduledSendingDefinition',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        V21Model.EnvelopeWorkflowScheduledSending_DeleteEnvelopeScheduledSendingDefinitionParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeWorkflowDefinition'],
        summary: "Deletes the scheduled sending rules for the envelope's workflow.",
        description:
          "Deletes the scheduled sending rules for an envelope's workflow. You cannot call this endpoint once the scheduled sending countdown has begun.",
        operationId: 'EnvelopeWorkflowScheduledSending_DeleteEnvelopeScheduledSendingDefinition',
      },
    },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.EnvelopeWorkflowStep_PostEnvelopeWorkflowStepDefinitionParams,
      body: 'WorkflowStep',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeWorkflowDefinition'],
        summary: "Adds a new step to an envelope's workflow.",
        description: "Adds a new step to an envelope's workflow.",
        operationId: 'EnvelopeWorkflowStep_PostEnvelopeWorkflowStepDefinition',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.EnvelopeWorkflowStep_GetEnvelopeWorkflowStepDefinitionParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeWorkflowDefinition'],
        summary: 'Returns a specified workflow step for a specified template.',
        description:
          'Returns a workflow step specified by `workflowStepId` for an envelope specified by `envelopeId`.',
        operationId: 'EnvelopeWorkflowStep_GetEnvelopeWorkflowStepDefinition',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.EnvelopeWorkflowStep_PutEnvelopeWorkflowStepDefinitionParams,
      body: 'WorkflowStep',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeWorkflowDefinition'],
        summary: 'Updates the specified workflow step for an envelope.',
        description:
          'Updates the workflow step specified by `workflowStepId` for an envelope.\n\nYou can use this endpoint to add or update delayed routing for a draft envelope. You can add or update delayed routing for a sent envelope as long as the previous workflow step has not been completed.',
        operationId: 'EnvelopeWorkflowStep_PutEnvelopeWorkflowStepDefinition',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.EnvelopeWorkflowStep_DeleteEnvelopeWorkflowStepDefinitionParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeWorkflowDefinition'],
        summary: "Deletes a workflow step from an envelope's workflow definition.",
        description:
          'Deletes the workflow step specified by `workflowStepId` from an envelope specified by `envelopeId`.',
        operationId: 'EnvelopeWorkflowStep_DeleteEnvelopeWorkflowStepDefinition',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.EnvelopeWorkflowDelayedRouting_GetEnvelopeDelayedRoutingDefinitionParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeWorkflowDefinition'],
        summary: "Returns the delayed routing rules for an envelope's workflow step definition.",
        description:
          'Given an envelope and a workflow step, returns the delayed routing rules for that workflow step.\n\n**Note:** If the workflow step does not have a delayed routing object, this method returns a 404.',
        operationId: 'EnvelopeWorkflowDelayedRouting_GetEnvelopeDelayedRoutingDefinition',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.EnvelopeWorkflowDelayedRouting_PutEnvelopeDelayedRoutingDefinitionParams,
      body: 'DelayedRouting',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeWorkflowDefinition'],
        summary: "Updates the delayed routing rules for an envelope's workflow step definition.",
        description:
          "Updates the delayed routing rules for an envelope's workflow step definition.\n\nYou can use this endpoint to add delayed routing to a draft envelope or a sent envelope (as long as the previous workflow step has not yet been completed). You can also update the delayed routing rule for an envelope, as long as the delay is not yet complete. If you update the delayed routing rule while the delay is already in progress, the countdown will reset.",
        operationId: 'EnvelopeWorkflowDelayedRouting_PutEnvelopeDelayedRoutingDefinition',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.EnvelopeWorkflowDelayedRouting_DeleteEnvelopeDelayedRoutingDefinitionParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeWorkflowDefinition'],
        summary: 'Deletes the delayed routing rules for the specified envelope workflow step.',
        description:
          "Delete the delayed routing object for an envelope's workflow step. You cannot call this endpoint once the delay is in progress. As a workaround, you can update the delay or send time to one minute in the future using the [updateEnvelopeDelayedRoutingDefinition](/docs/esign-rest-api/reference/envelopes/envelopeworkflowdefinition/updateEnvelopeDelayedRoutingDefinition/) endpoint. \n\n**Note:** After deleting the delayed routing object, the workflow step still contains the `pause_before` action. Once the workflow step is reached, you will need to [unpause the envelope](/docs/esign-rest-api/how-to/unpause-workflow/). If you want to delete the step entirely, use [deleteEnvelopeWorkflowStepDefinition](/docs/esign-rest-api/reference/envelopes/envelopeworkflowdefinition/deleteenvelopeworkflowstepdefinition/) instead.\n",
        operationId: 'EnvelopeWorkflowDelayedRouting_DeleteEnvelopeDelayedRoutingDefinition',
      },
    },
  )
  .get('/v2.1/accounts/:accountId/favorite_templates', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.FavoriteTemplates_GetFavoriteTemplatesParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['FavoriteTemplates'],
      summary: 'Retrieves the list of favorite templates for the account.',
      description: 'Retrieves the list of favorite templates for the account.',
      operationId: 'FavoriteTemplates_GetFavoriteTemplates',
    },
  })
  .put('/v2.1/accounts/:accountId/favorite_templates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.FavoriteTemplates_PutFavoriteTemplateParams,
    body: 'FavoriteTemplatesInfo',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['FavoriteTemplates'],
      summary: 'Set one or more templates as account favorites.',
      description:
        'Set one or more templates as account favorites.\n\nYour request should include each template as a separate `favoriteTemplatesContentItem` JSON object, like this:\n```\n{\n    "favoriteTemplates": [\n        {\n            "templateId": "6bc0584f-xxxx-xxxx-xxxx-35ab28cc44e1"\n        },\n        {\n            "templateId": "8ae9b3452-xxxx-xxxx-xxx-ac0de23fa57f"\n        }\n    ]\n}\n```\n',
      operationId: 'FavoriteTemplates_PutFavoriteTemplate',
    },
  })
  .delete('/v2.1/accounts/:accountId/favorite_templates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.FavoriteTemplates_UnFavoriteTemplateParams,
    body: 'FavoriteTemplatesInfo',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['FavoriteTemplates'],
      summary: 'Remove one or more templates from the account favorites.',
      description:
        'Remove one or more templates from the account favorites. \n\nYour request should include each template to remove as a separate `favoriteTemplatesContentItem` JSON object, like this:\n```\n{\n    "favoriteTemplates": [\n        {\n            "templateId": "6bc0584f-xxxx-xxxx-xxxx-35ab28cc44e1"\n        },\n        {\n            "templateId": "8ae9b3452-xxxx-xxxx-xxx-ac0de23fa57f"\n        }\n    ]\n}\n```\n\nThe response includes the IDs of the templates that were successfully removed from your favorites. To get the account\'s remaining favorite templates, use the [getFavoriteTemplates](/docs/esign-rest-api/reference/accounts/favoritetemplates/getfavoritetemplates/) endpoint.',
      operationId: 'FavoriteTemplates_UnFavoriteTemplate',
    },
  })
  .get('/v2.1/accounts/:accountId/folders', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Folders_GetFoldersParams,
    query: V21Model.Folders_GetFoldersQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Gets a list of the folders for the account.',
      description:
        'Retrieves a list of the folders for the account.\n\nUse the `include` query parameter to specify the kinds of folders to return.\n\nBy default, only the first level of subfolders is shown.\nSet the `sub_folder_depth` query parameter to `-1` to return the entire folder hierarchy.\n\n\n<ds-column>\n\n<ds-step open="false" hideIcon="true">\n\nDefault returns only top-level folders.\n\n<div>\n\n`GET \'https://demo.docusign.net/restapi/v2.1/accounts/624e3e00-xxxx-xxxx-xxxx-43918c520dab/folders\'`\n\n\n```json\n{\n  "resultSetSize": "5",\n  "startPosition": "0",\n  "endPosition": "4",\n  "totalSetSize": "5",\n  "folders": [\n    {\n      "name": "Draft",\n      "type": "draft",\n      "itemCount": "1",\n      "subFolderCount": "0",\n      "hasSubFolders": "false"\n    },\n    {\n      "name": "Inbox",\n      "type": "inbox",\n      "itemCount": "0",\n      "subFolderCount": "1",\n      "hasSubFolders": "true",\n      "folders": [\n        {\n          "name": "Project Fair",\n          "type": "normal",\n          "hasSubFolders": "false",\n          "parentFolderId": "3ed02ee3-xxxx-xxxx-xxxx-e6795f96a840",\n          "parentFolderUri": "/folders/3ed02ee3-xxxx-xxxx-xxxx-e6795f96a840"\n        }\n      ]\n    },\n    {\n      "name": "Deleted Items",\n      "type": "recyclebin",\n      "itemCount": "0",\n      "subFolderCount": "0",\n      "hasSubFolders": "false"\n    },\n    {\n      "name": "Sent Items",\n      "type": "sentitems",\n      "itemCount": "3",\n      "subFolderCount": "0",\n      "hasSubFolders": "false"\n    }\n  ]\n}\n\n```\n\n</div></ds-step>\n\n\n<ds-step open="false" hideIcon="true">\n\nSetting `sub_folder_depth` to `-1` returns the entire folder hierarchy.\n\n\n<div>\n\n`GET \'https://demo.docusign.net/restapi/v2.1/accounts/624e3e00-xxxx-xxxx-xxxx-43918c520dab/folders?sub_folder_depth=-1\'`\n\nOne envelope has been moved from the `Inbox` folder to the\n`Project Fair/Phase 1` folder, and the endpoint is invoked\nwith `sub_folder_depth=-1`.\n\n\n```json\n{\n  "resultSetSize": "5",\n  "startPosition": "0",\n  "endPosition": "4",\n  "totalSetSize": "4",\n  "folders": [\n    {\n      "name": "Draft",\n      "type": "draft",\n      "itemCount": "1",\n      "hasSubFolders": "false"\n    },\n    {\n      "name": "Inbox",\n      "type": "inbox",\n      "itemCount": "0",\n      "hasSubFolders": "true",\n      "folders": [\n        {\n          "name": "Project Fair",\n          "type": "normal",\n          "itemCount": "0",\n          "hasSubFolders": "true",\n          "parentFolderId": "3ed02ee3-xxxx-xxxx-xxxx-e6795f96a840",\n          "parentFolderUri": "/folders/3ed02ee3-xxxx-xxxx-xxxx-e6795f96a840",\n          "folders": [\n            {\n              "name": "NDAs",\n              "type": "normal",\n              "itemCount": "0",\n              "hasSubFolders": "false",\n              "parentFolderId": "12882f2f-xxxx-xxxx-xxxx-e04a714f8e2d",\n              "parentFolderUri": "/folders/12882f2f-xxxx-xxxx-xxxx-e04a714f8e2d"\n            },\n            {\n              "name": "Phase 1",\n              "type": "normal",\n              "itemCount": "1",\n              "hasSubFolders": "false",\n              "parentFolderId": "12882f2f-xxxx-xxxx-xxxx-e04a714f8e2d",\n              "parentFolderUri": "/folders/12882f2f-xxxx-xxxx-xxxx-e04a714f8e2d"\n            }\n          ]\n        }\n      ]\n    },\n    {\n      "name": "Deleted Items",\n      "type": "recyclebin",\n      "itemCount": "0",\n      "hasSubFolders": "false"\n    },\n    {\n      "name": "Sent Items",\n      "type": "sentitems",\n      "itemCount": "1",\n      "hasSubFolders": "false"\n    }\n  ]\n}\n```\n\n</div></ds-step>\n</ds-column>\n\n\n### Related topics\n\n- [Searching for envelopes](/docs/esign-rest-api/esign101/concepts/envelopes/search/)\n- [Sharing templates](/docs/esign-rest-api/esign101/concepts/templates/sharing/)\n',
      operationId: 'Folders_GetFolders',
    },
  })
  .get('/v2.1/accounts/:accountId/folders/:folderId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Folders_GetFolderItemsParams,
    query: V21Model.Folders_GetFolderItemsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Gets information about the specified folder.',
      description:
        'Gets information about the specified folder. To include a list of the items in the folder, set the `include_items` query parameter to **true.**\n\n### Related topics\n\n- [Searching for envelopes](/docs/esign-rest-api/esign101/concepts/envelopes/search/)\n- [Sharing templates](/docs/esign-rest-api/esign101/concepts/templates/sharing/)\n',
      operationId: 'Folders_GetFolderItems',
    },
  })
  .put('/v2.1/accounts/:accountId/folders/:folderId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Folders_PutFolderByIdParams,
    body: 'FoldersRequest',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Moves an envelope from its current folder to the specified folder.',
      description:
        'Moves an envelope from its current folder to the specified folder.\n\nYou can use this method to delete envelopes by specifying `recyclebin` in the `folderId` parameter.\nPlacing an in-process envelope (envelope status of `sent` or `delivered`) in the recycle bin voids the envelope.\n\nYou can also use this method\nto delete templates\nby specifying a template ID\ninstead of an envelope ID in the `envelopeIds` property\nand specifying `recyclebin` in the `folderId` parameter.\n\n### Related topics\n\n- [Searching for envelopes](/docs/esign-rest-api/esign101/concepts/envelopes/search/)\n- [Sharing templates](/docs/esign-rest-api/esign101/concepts/templates/sharing/)\n',
      operationId: 'Folders_PutFolderById',
    },
  })
  .get('/v2.1/accounts/:accountId/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Groups_GetGroupsParams,
    query: V21Model.Groups_GetGroupsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Gets information about groups associated with the account.',
      description:
        "Retrieves information about groups associated with the account.\n\n**Note:** To retrieve a group's users, use this endpoint to get the group ID and then call the [listGroupUsers](/docs/esign-rest-api/reference/usergroups/groupusers/list/) endpoint.\n\n ### Related topics\n\n- [How to set a permission profile](/docs/esign-rest-api/how-to/permission-profile-setting/)",
      operationId: 'Groups_GetGroups',
    },
  })
  .put('/v2.1/accounts/:accountId/groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Groups_PutGroupsParams,
    body: 'GroupInformation',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Updates the group information for a group.',
      description:
        'Updates the group name and modifies, or sets, the permission profile for the group.\n\n### Related topics\n\n- [How-To Set Up a Permission Profile](/docs/esign-rest-api/how-to/permission-profile-setting/)',
      operationId: 'Groups_PutGroups',
    },
  })
  .post('/v2.1/accounts/:accountId/groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Groups_PostGroupsParams,
    body: 'GroupInformation',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Creates one or more groups for the account.',
      description:
        'Creates one or more groups for the account.\n\nGroups can be used to help manage users by associating users with a group. You can associate a group with a Permission Profile, which sets the user permissions for users in that group without having to set the `userSettings` property for each user. You are not required to set Permission Profiles for a group, but it makes it easier to manage user permissions for a large number of users. You can also use groups with template sharing to limit user access to templates.',
      operationId: 'Groups_PostGroups',
    },
  })
  .delete('/v2.1/accounts/:accountId/groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Groups_DeleteGroupsParams,
    body: 'GroupInformation',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Deletes an existing user group.',
      description:
        'Deletes an existing user group.\n\nWhen you delete a group, you include only the `groupId` in the request body.\n\nExample:\n\n```\n{\n  "groups": [\n    {\n      "groupId": "12345"\n    }\n}\n```\n',
      operationId: 'Groups_DeleteGroups',
    },
  })
  .get('/v2.1/accounts/:accountId/groups/:groupId/brands', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.Brands_GetGroupBrandsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['GroupBrands'],
      summary: 'Gets the brand information for a group.',
      description: 'This method returns information about the brands associated with a group.',
      operationId: 'Brands_GetGroupBrands',
    },
  })
  .put('/v2.1/accounts/:accountId/groups/:groupId/brands', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Brands_PutGroupBrandsParams,
    body: 'BrandsRequest',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['GroupBrands'],
      summary: 'Adds an existing brand to a group.',
      description:
        'This method adds one or more existing brands to a group based on the `groupId`.',
      operationId: 'Brands_PutGroupBrands',
    },
  })
  .delete('/v2.1/accounts/:accountId/groups/:groupId/brands', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Brands_DeleteGroupBrandsParams,
    body: 'BrandsRequest',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['GroupBrands'],
      summary: 'Deletes brand information from a group.',
      description: 'This method deletes one or more brands from a group.',
      operationId: 'Brands_DeleteGroupBrands',
    },
  })
  .get('/v2.1/accounts/:accountId/groups/:groupId/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Groups_GetGroupUsersParams,
    query: V21Model.Groups_GetGroupUsersQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['GroupUsers'],
      summary: 'Gets a list of users in a group.',
      description: 'Retrieves a list of users in a group.',
      operationId: 'Groups_GetGroupUsers',
    },
  })
  .put('/v2.1/accounts/:accountId/groups/:groupId/users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Groups_PutGroupUsersParams,
    body: 'UserInfoList',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['GroupUsers'],
      summary: 'Adds one or more users to an existing group.',
      description: 'Adds one or more existing DocuSign users to an existing group.',
      operationId: 'Groups_PutGroupUsers',
    },
  })
  .delete('/v2.1/accounts/:accountId/groups/:groupId/users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Groups_DeleteGroupUsersParams,
    body: 'UserInfoList',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['GroupUsers'],
      summary: 'Deletes one or more users from a group',
      description:
        'Deletes one or more users from a group. This request takes a `userInfoList` that contains the users that you want to delete.\n',
      operationId: 'Groups_DeleteGroupUsers',
    },
  })
  .get('/v2.1/accounts/:accountId/identity_verification', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.AccountIdentityVerification_GetAccountIdentityVerificationParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['IdentityVerifications'],
      summary: 'Retrieves the Identity Verification workflows available to an account.',
      description:
        'This method returns a list of Identity Verification workflows that are available to an account.\n\n**Note:** To use this method, you must either be an account administrator or a sender.\n\n### Related topics\n\n- [How to require ID Verification (IDV) for a recipient](/docs/esign-rest-api/how-to/id-verification/)\n\n',
      operationId: 'AccountIdentityVerification_GetAccountIdentityVerification',
    },
  })
  .get('/v2.1/accounts/:accountId/payment_gateway_accounts', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.PaymentGatewayAccounts_GetAllPaymentGatewayAccountsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['PaymentGatewayAccounts'],
      summary: 'List payment gateway accounts',
      description:
        'This method returns a list of payment gateway accounts and basic information about them.',
      operationId: 'PaymentGatewayAccounts_GetAllPaymentGatewayAccounts',
    },
  })
  .get('/v2.1/accounts/:accountId/permission_profiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.PermissionProfiles_GetPermissionProfilesParams,
    query: V21Model.PermissionProfiles_GetPermissionProfilesQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountPermissionProfiles'],
      summary: 'Gets a list of permission profiles.',
      description:
        'This method returns a list of permission profiles that are associated with an account.\n\nExample:\n\n```json\n{\n  "permissionProfiles": [\n    {\n      "permissionProfileId": "1665536",\n      "permissionProfileName": "Account Administrator",\n      "modifiedDateTime": "2018-03-26T03:54:40.4470000Z",\n      "modifiedByUsername": ""\n    },\n    {\n      "permissionProfileId": "1665537",\n      "permissionProfileName": "DocuSign Sender",\n      "modifiedDateTime": "2018-03-26T03:54:40.4470000Z",\n      "modifiedByUsername": ""\n    },\n    {\n      "permissionProfileId": "1665538",\n      "permissionProfileName": "DocuSign Viewer",\n      "modifiedDateTime": "2016-06-02T01:53:15.6830000Z",\n      "modifiedByUsername": ""\n    },\n    {\n      "permissionProfileId": "10325926",\n      "permissionProfileName": "DS Manage Company Member Accounts",\n      "modifiedDateTime": "2020-05-15T00:28:36.8230000Z",\n      "modifiedByUsername": "Nat Irving"\n    }\n  ]\n}\n```',
      operationId: 'PermissionProfiles_GetPermissionProfiles',
    },
  })
  .post('/v2.1/accounts/:accountId/permission_profiles', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.PermissionProfiles_PostPermissionProfilesParams,
    query: V21Model.PermissionProfiles_PostPermissionProfilesQuery,
    body: 'PermissionProfile',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountPermissionProfiles'],
      summary: 'Creates a new permission profile for an account.',
      description:
        'This method creates a new permission profile for an account.\n\n### Related topics\n\n- [How to create a permission profile](/docs/esign-rest-api/how-to/permission-profile-creating/)\n',
      operationId: 'PermissionProfiles_PostPermissionProfiles',
    },
  })
  .get(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.PermissionProfiles_GetPermissionProfileParams,
      query: V21Model.PermissionProfiles_GetPermissionProfileQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['AccountPermissionProfiles'],
        summary: 'Returns a permission profile for an account.',
        description:
          'This method returns information about a specific permission profile that is associated with an account.\n\n### Related topics\n\n- [How to set a permission profile](/docs/esign-rest-api/how-to/permission-profile-setting/)\n',
        operationId: 'PermissionProfiles_GetPermissionProfile',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.PermissionProfiles_PutPermissionProfilesParams,
      query: V21Model.PermissionProfiles_PutPermissionProfilesQuery,
      body: 'PermissionProfile',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['AccountPermissionProfiles'],
        summary: 'Updates a permission profile.',
        description:
          'This method updates an account permission profile.\n\n### Related topics\n\n- [How to update individual permission settings](/docs/esign-rest-api/how-to/permission-profile-updating/)\n',
        operationId: 'PermissionProfiles_PutPermissionProfiles',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.PermissionProfiles_DeletePermissionProfilesParams,
      query: V21Model.PermissionProfiles_DeletePermissionProfilesQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['AccountPermissionProfiles'],
        summary: 'Deletes a permission profile from an account.',
        description:
          'This method deletes a permission profile from an account.\n\nTo delete a permission profile, it must not have any users associated with it. When you use this method to delete a permission profile, you can reassign the users associated with it to a new permission profile at the same time by using the `move_users_to` query parameter.\n\n\n### Related topics\n\n- [How to delete a permission profile](/docs/esign-rest-api/how-to/permission-profile-deleting/)',
        operationId: 'PermissionProfiles_DeletePermissionProfiles',
      },
    },
  )
  .get('/v2.1/accounts/:accountId/powerforms', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.PowerForms_GetPowerFormsListParams,
    query: V21Model.PowerForms_GetPowerFormsListQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['PowerForms'],
      summary: 'Returns a list of PowerForms.',
      description: 'This method returns a list of PowerForms that are available to the user.',
      operationId: 'PowerForms_GetPowerFormsList',
    },
  })
  .post('/v2.1/accounts/:accountId/powerforms', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.PowerForms_PostPowerFormParams,
    body: 'PowerForm',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['PowerForms'],
      summary: 'Creates a new PowerForm',
      description:
        "This method creates a new PowerForm.\n\nYou create a PowerForm from an existing DocuSign [template](/docs/esign-rest-api/reference/templates/templates/create/), based on the `templateId` in the request body.\n\n PowerForms that you create from a template are referred to as *web PowerForms*.\n\n**Note:** The DocuSign Admin console also supports creating a PowerForm by uploading a PDF file that has active form fields (referred to as a *PDF PowerForm*). However, PDF PowerForms are deprecated and are not supported in the API.\n\n**Note:** A PowerForm can have only one sender. (Because PowerForms are not necessarily sent by email, this user is also referred to as the PowerForm *initiator*.) If you need to associate multiple senders with a PowerForm, create multiple copies of the PowerForm by using the same template (one copy for each sender). By default, the sender is the PowerForm Administrator who creates the PowerForm.\n\n\n### Signing modes\n\nYou can use one of the following signing modes for a PowerForm:\n\n**`email`**\n\nThis mode verifies the recipient's identity by using email authentication before the recipient can sign a document. The recipient enters their email address on the landing page and then clicks **Begin Signing** to begin the signing process. The system then sends an email message with a validation code to the recipient. If the recipient does not provide a valid email address, they do not receive the email message containing the access code and are not able to open and sign the document.\n\nAlternatively, you can make the process easier for signers by using email authentication only and omitting the access code. To do this, you append the `activateonly` flag to the PowerForm URL and set it to true by passing in the value `1`.  When the flag is active, the first recipient receives an email with a link that initiates the signing session without having to enter access code.\n\nExample: `activateonly=1`\n\n**`direct`**\n\nThis mode does not require any verification. After a recipient enters their email address on the landing page and clicks **Begin Signing,** a new browser tab opens and the recipient can immediately begin the signing process.\n\nBecause the `direct` signing mode does not verify the recipient's identity by using email authentication, we strongly recommend that you use this mode only when the PowerForm is accessible behind a secure portal where the recipient's identity is already authenticated, or where another form of authentication is specified for the recipient in the DocuSign template (for example, an access code, phone authentication, or ID check).\n\n**Note:** In the account settings, `enablePowerFormDirect` must be **true** to use `direct` as the `signingMode`.\n\n### Redirect URLs\n\nYou can control the URL to which signers are redirected after signing your PowerForm. However, the URL is specified elsewhere, outside of the PowerForm creation process. For details, see [How do I specify a URL to redirect to when a PowerForm is completed?](https://support.docusign.com/en/articles/How-do-I-specify-a-URL-to-redirect-to-when-a-Powerform-is-completed).\n\n### More information\n\nFor more information about creating PowerForms, see [Create a PowerForm](https://support.docusign.com/en/guides/ndse-user-guide-create-a-powerform).\n\n",
      operationId: 'PowerForms_PostPowerForm',
    },
  })
  .delete('/v2.1/accounts/:accountId/powerforms', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.PowerForms_DeletePowerFormsListParams,
    body: 'PowerFormsRequest',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['PowerForms'],
      summary: 'Deletes one or more PowerForms.',
      description:
        'This method deletes one or more PowerForms. The request body takes an array of PowerForm objects that are deleted based on the `powerFormId`.',
      operationId: 'PowerForms_DeletePowerFormsList',
    },
  })
  .get('/v2.1/accounts/:accountId/powerforms/senders', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.PowerForms_GetPowerFormsSendersParams,
    query: V21Model.PowerForms_GetPowerFormsSendersQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['PowerForms'],
      summary: 'Gets PowerForm senders.',
      description: 'This method returns a list of users who have sent PowerForms.',
      operationId: 'PowerForms_GetPowerFormsSenders',
    },
  })
  .get('/v2.1/accounts/:accountId/powerforms/:powerFormId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.PowerForms_GetPowerFormParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['PowerForms'],
      summary: 'Returns a single PowerForm.',
      description: 'This method returns detailed information about a specific PowerForm.',
      operationId: 'PowerForms_GetPowerForm',
    },
  })
  .put('/v2.1/accounts/:accountId/powerforms/:powerFormId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.PowerForms_PutPowerFormParams,
    body: 'PowerForm',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['PowerForms'],
      summary: 'Updates an existing PowerForm.',
      description: 'This method updates an existing PowerForm.',
      operationId: 'PowerForms_PutPowerForm',
    },
  })
  .delete('/v2.1/accounts/:accountId/powerforms/:powerFormId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.PowerForms_DeletePowerFormParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['PowerForms'],
      summary: 'Deletes a PowerForm.',
      description: 'This method deletes a PowerForm.',
      operationId: 'PowerForms_DeletePowerForm',
    },
  })
  .get('/v2.1/accounts/:accountId/powerforms/:powerFormId/form_data', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.PowerForms_GetPowerFormFormDataParams,
    query: V21Model.PowerForms_GetPowerFormFormDataQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['PowerFormData'],
      summary: 'Returns the data that users entered in a PowerForm.',
      description:
        'This method enables Powerform Administrators or the sender of a PowerForm to download the data that recipients have entered into a PowerForm.\n\nYou specify the format in which you want to retrieve the data in the `Accept` header. This header accepts the following values:\n\n\n- `application/json`: JSON format\n- `application/xml`: XML format\n- `text/csv`: Comma-separated value (CSV) format\n\n**Note:** Only PowerForm Administrators or the PowerForm Sender can download the data associated with a PowerForm.',
      operationId: 'PowerForms_GetPowerFormFormData',
    },
  })
  .get('/v2.1/accounts/:accountId/recipient_names', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.RecipientNames_GetRecipientNamesParams,
    query: V21Model.RecipientNames_GetRecipientNamesQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Gets the recipient names associated with an email address.',
      description:
        "Retrieves a list of all of the names associated with the email address that you pass in. This list can include variants of a single recipient's name that are used for signing, as well as the names of multiple different recipients.",
      operationId: 'RecipientNames_GetRecipientNames',
    },
  })
  .get('/v2.1/accounts/:accountId/seals', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.AccountSignatureProviders_GetSealProvidersParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountSealProviders'],
      summary: 'Returns available seals for specified account.',
      operationId: 'AccountSignatureProviders_GetSealProviders',
    },
  })
  .get('/v2.1/accounts/:accountId/search_folders/:searchFolderId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.SearchFolders_GetSearchFolderContentsParams,
    query: V21Model.SearchFolders_GetSearchFolderContentsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Gets a list of envelopes in folders matching the specified criteria.',
      description:
        '**This method is deprecated in API v2.1.**\n\nUse  [Envelopes::listStatusChanges](/docs/esign-rest-api/reference/envelopes/envelopes/liststatuschanges/) instead.\n\nRetrieves a list of items that match the criteria specified in the query.\n\nIf the user ID of the user making the call is the same as the user ID for any returned recipient, then the userId property is added to the returned information for those recipients.',
      operationId: 'SearchFolders_GetSearchFolderContents',
    },
  })
  .get('/v2.1/accounts/:accountId/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.Settings_GetSettingsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Gets account settings information.',
      description: 'Retrieves the account settings information for the specified account.',
      operationId: 'Settings_GetSettings',
    },
  })
  .put('/v2.1/accounts/:accountId/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Settings_PutSettingsParams,
    body: 'AccountSettingsInformation',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Updates the account settings for an account.',
      description:
        'Updates the account settings for the specified account.\n\nAlthough the request body for this method\nis a complete\n`accountSettingsInformation` object,\nyou only need to provide\nthe properties that\nyou are updating.',
      operationId: 'Settings_PutSettings',
    },
  })
  .get('/v2.1/accounts/:accountId/settings/bcc_email_archives', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.BCCEmailArchive_GetBCCEmailArchiveListParams,
    query: V21Model.BCCEmailArchive_GetBCCEmailArchiveListQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['BCCEmailArchive'],
      summary: 'Gets the BCC email archive configurations for an account.',
      description:
        'This method retrieves all of the BCC email archive configurations associated with an account.',
      operationId: 'BCCEmailArchive_GetBCCEmailArchiveList',
    },
  })
  .post('/v2.1/accounts/:accountId/settings/bcc_email_archives', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.BCCEmailArchive_PostBCCEmailArchiveParams,
    body: 'BccEmailArchive',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['BCCEmailArchive'],
      summary: 'Creates a BCC email archive configuration.',
      description:
        'This method creates a BCC email archive configuration for an account (adds a BCC email address to the account for archiving the emails that DocuSign generates).\n\nThe only property that you must set in the request body is the BCC email address that you want to use.\n\n**Note:** An account can have up to five active and pending email archive addresses combined, but you must use this method to add them to the account one at a time. Each email address is considered a separate BCC email archive configuration.\n',
      operationId: 'BCCEmailArchive_PostBCCEmailArchive',
    },
  })
  .get(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives/:bccEmailArchiveId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.BCCEmailArchive_GetBCCEmailArchiveHistoryListParams,
      query: V21Model.BCCEmailArchive_GetBCCEmailArchiveHistoryListQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['BCCEmailArchive'],
        summary: 'Gets a BCC email archive configuration and its history.',
        description:
          'This method returns a specific BCC email archive configuration for an account, as well as the history of changes to the email address.',
        operationId: 'BCCEmailArchive_GetBCCEmailArchiveHistoryList',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives/:bccEmailArchiveId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.BCCEmailArchive_DeleteBCCEmailArchiveParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['BCCEmailArchive'],
        summary: 'Deletes a BCC email archive configuration.',
        description:
          'This method deletes a BCC email archive configuration from an account.\n\nWhen you use this method, the status of the BCC email archive configuration switches to `closed` and the BCC email address is no longer used to archive DocuSign-generated email messages.\n',
        operationId: 'BCCEmailArchive_DeleteBCCEmailArchive',
      },
    },
  )
  .get('/v2.1/accounts/:accountId/settings/enote_configuration', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.ENoteConfiguration_GetENoteConfigurationParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ENoteConfigurations'],
      summary: 'Returns the configuration information for the eNote eOriginal integration.',
      operationId: 'ENoteConfiguration_GetENoteConfiguration',
    },
  })
  .put('/v2.1/accounts/:accountId/settings/enote_configuration', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.ENoteConfiguration_PutENoteConfigurationParams,
    body: 'ENoteConfiguration',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ENoteConfigurations'],
      summary: 'Updates configuration information for the eNote eOriginal integration.',
      operationId: 'ENoteConfiguration_PutENoteConfiguration',
    },
  })
  .delete('/v2.1/accounts/:accountId/settings/enote_configuration', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.ENoteConfiguration_DeleteENoteConfigurationParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['ENoteConfigurations'],
      summary: 'Deletes configuration information for the eNote eOriginal integration.',
      operationId: 'ENoteConfiguration_DeleteENoteConfiguration',
    },
  })
  .get('/v2.1/accounts/:accountId/settings/envelope_purge_configuration', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.EnvelopePurgeConfiguration_GetEnvelopePurgeConfigurationParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Gets the envelope purge configuration for an account.',
      description:
        'An envelope purge configuration enables account administrators to permanently remove documents and their field data from completed and voided envelopes after a specified retention period (`retentionDays`). This method retrieves the current envelope purge configuration for your account.\n\n**Note:** To use this method, you must be an account administrator.',
      operationId: 'EnvelopePurgeConfiguration_GetEnvelopePurgeConfiguration',
    },
  })
  .put(
    '/v2.1/accounts/:accountId/settings/envelope_purge_configuration',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.EnvelopePurgeConfiguration_PutEnvelopePurgeConfigurationParams,
      body: 'EnvelopePurgeConfiguration',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['Accounts'],
        summary: 'Sets the envelope purge configuration for an account.',
        description:
          'An envelope purge configuration enables account administrators to permanently remove documents and their field data from completed and voided envelopes after a specified retention period (`retentionDays`). This method sets the envelope purge configuration for your account.\n\n**Note:** To use this method, you must be an account administrator.\n\nFor more information, see [Purge Envelopes](https://support.docusign.com/en/guides/ndse-user-guide-purge-envelopes).',
        operationId: 'EnvelopePurgeConfiguration_PutEnvelopePurgeConfiguration',
      },
    },
  )
  .get('/v2.1/accounts/:accountId/settings/notification_defaults', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.NotificationDefaults_GetNotificationDefaultsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Gets envelope notification defaults.',
      description:
        'This method returns the default settings for the email notifications that signers and senders receive about envelopes.',
      operationId: 'NotificationDefaults_GetNotificationDefaults',
    },
  })
  .put('/v2.1/accounts/:accountId/settings/notification_defaults', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.NotificationDefaults_PutNotificationDefaultsParams,
    body: 'NotificationDefaults2',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Updates envelope notification default settings.',
      description:
        'This method changes the default settings for the email notifications that signers and senders receive about envelopes.',
      operationId: 'NotificationDefaults_PutNotificationDefaults',
    },
  })
  .get('/v2.1/accounts/:accountId/settings/password_rules', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.AccountPasswordRules_GetAccountPasswordRulesParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountPasswordRules'],
      summary: 'Gets the password rules for an account.',
      description: 'This method retrieves the password rules for an account.',
      operationId: 'AccountPasswordRules_GetAccountPasswordRules',
    },
  })
  .put('/v2.1/accounts/:accountId/settings/password_rules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.AccountPasswordRules_PutAccountPasswordRulesParams,
    body: 'AccountPasswordRules2',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountPasswordRules'],
      summary: 'Updates the password rules for an account.',
      description:
        'This method updates the password rules for an account.\n\n**Note:** To update the password rules for an account, you must be an account administrator.',
      operationId: 'AccountPasswordRules_PutAccountPasswordRules',
    },
  })
  .get('/v2.1/accounts/:accountId/settings/tabs', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.TabSettings_GetTabSettingsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountTabSettings'],
      summary: 'Returns tab settings list for specified account',
      description:
        'This method returns information about the tab types and tab functionality that is currently enabled for an account.',
      operationId: 'TabSettings_GetTabSettings',
    },
  })
  .put('/v2.1/accounts/:accountId/settings/tabs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.TabSettings_PutSettingsParams,
    body: 'TabAccountSettings',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountTabSettings'],
      summary: 'Modifies tab settings for specified account',
      description:
        'This method modifies the tab types and tab functionality that is enabled for an account.',
      operationId: 'TabSettings_PutSettings',
    },
  })
  .get('/v2.1/accounts/:accountId/shared_access', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.SharedAccess_GetSharedAccessParams,
    query: V21Model.SharedAccess_GetSharedAccessQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Reserved: Gets the shared item status for one or more users.',
      description:
        'Retrieves shared item status for one or more users and types of items.\n\nUsers with account administration privileges can retrieve shared access information for all account users. Users without account administrator privileges can only retrieve shared access information for themselves, and the returned information is limited to retrieving the status of the members of the account that are sharing their folders to the user. This is equivalent to setting the `shared` parameter to `shared_from`.',
      operationId: 'SharedAccess_GetSharedAccess',
    },
  })
  .put('/v2.1/accounts/:accountId/shared_access', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.SharedAccess_PutSharedAccessParams,
    query: V21Model.SharedAccess_PutSharedAccessQuery,
    body: 'AccountSharedAccess',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Reserved: Sets the shared access information for users.',
      description:
        'This sets the shared access status for one or more users or templates.\n\nWhen setting user shared access, only users with account administration privileges can set shared access status for envelopes.\n\nWhen setting template shared access, only users who own a template and have sharing permission or with account administration privileges can set shared access for templates.\n\nChanges to the shared items status are not additive. The change always replaces the current status.\n\nTo change template shared access, add the query parameter `item_type` = `templates` to the request. When this is set, the user and envelopes properties are not required.\n\n**Note:** This functionality is a newer version of the [Update Group Share](/docs/esign-rest-api/reference/templates/templates/updategroupshare/) functionality.\n\n',
      operationId: 'SharedAccess_PutSharedAccess',
    },
  })
  .get('/v2.1/accounts/:accountId/signatureProviders', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.AccountSignatureProviders_GetSignatureProvidersParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountSignatureProviders'],
      summary: 'Gets the available signature providers for an account.',
      description: 'Returns a list of signature providers that the specified account can use.',
      operationId: 'AccountSignatureProviders_GetSignatureProviders',
    },
  })
  .get('/v2.1/accounts/:accountId/signatures', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.AccountSignatures_GetAccountSignaturesParams,
    query: V21Model.AccountSignatures_GetAccountSignaturesQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountSignatures'],
      summary: 'Returns a list of stamps available in the account.',
      description: 'Returns a list of stamps available in the account.',
      operationId: 'AccountSignatures_GetAccountSignatures',
    },
  })
  .put('/v2.1/accounts/:accountId/signatures', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.AccountSignatures_PutAccountSignatureParams,
    body: 'AccountSignaturesInformation',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountSignatures'],
      summary: 'Updates an account stamp.',
      description:
        'Adds or updates one or more account stamps. This request may include images in multi-part format.',
      operationId: 'AccountSignatures_PutAccountSignature',
    },
  })
  .post('/v2.1/accounts/:accountId/signatures', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.AccountSignatures_PostAccountSignaturesParams,
    query: V21Model.AccountSignatures_PostAccountSignaturesQuery,
    body: 'AccountSignaturesInformation',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountSignatures'],
      summary: 'Adds or updates one or more account stamps.',
      description: 'Adds or updates one or more account stamps.\n',
      operationId: 'AccountSignatures_PostAccountSignatures',
    },
  })
  .get('/v2.1/accounts/:accountId/signatures/:signatureId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.AccountSignatures_GetAccountSignatureParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountSignatures'],
      summary: 'Returns information about the specified stamp.',
      description: 'Returns information about the specified stamp.',
      operationId: 'AccountSignatures_GetAccountSignature',
    },
  })
  .put('/v2.1/accounts/:accountId/signatures/:signatureId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.AccountSignatures_PutAccountSignatureByIdParams,
    query: V21Model.AccountSignatures_PutAccountSignatureByIdQuery,
    body: 'AccountSignatureDefinition',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountSignatures'],
      summary: 'Updates an account stamp by ID.',
      description: 'Updates an account stamp specified by the `signatureId` query parameter.',
      operationId: 'AccountSignatures_PutAccountSignatureById',
    },
  })
  .delete('/v2.1/accounts/:accountId/signatures/:signatureId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.AccountSignatures_DeleteAccountSignatureParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountSignatures'],
      summary: 'Deletes an account stamp.',
      description: 'Deletes a stamp specified by `signatureId`.\n',
      operationId: 'AccountSignatures_DeleteAccountSignature',
    },
  })
  .get('/v2.1/accounts/:accountId/signatures/:signatureId/:imageType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.AccountSignatures_GetAccountSignatureImageParams,
    query: V21Model.AccountSignatures_GetAccountSignatureImageQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountSignatures'],
      summary: 'Returns the image for an account stamp.',
      description: 'Returns the image for an account stamp.',
      operationId: 'AccountSignatures_GetAccountSignatureImage',
    },
  })
  .put('/v2.1/accounts/:accountId/signatures/:signatureId/:imageType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.AccountSignatures_PutAccountSignatureImageParams,
    query: V21Model.AccountSignatures_PutAccountSignatureImageQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountSignatures'],
      summary: 'Sets a signature image, initials, or stamp.',
      description: 'Sets a signature image, initials, or stamp.',
      operationId: 'AccountSignatures_PutAccountSignatureImage',
    },
  })
  .delete('/v2.1/accounts/:accountId/signatures/:signatureId/:imageType', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.AccountSignatures_DeleteAccountSignatureImageParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountSignatures'],
      summary: 'Deletes the image for a stamp.',
      description: 'Deletes the image for a stamp specified by `signatureId`.',
      operationId: 'AccountSignatures_DeleteAccountSignatureImage',
    },
  })
  .get('/v2.1/accounts/:accountId/signing_groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.SigningGroups_GetSigningGroupsParams,
    query: V21Model.SigningGroups_GetSigningGroupsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['SigningGroups'],
      summary: 'Gets a list of the Signing Groups in an account.',
      description: 'Retrieves a list of all signing groups in the specified account.',
      operationId: 'SigningGroups_GetSigningGroups',
    },
  })
  .put('/v2.1/accounts/:accountId/signing_groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.SigningGroups_PutSigningGroupsParams,
    body: 'SigningGroupInformation',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['SigningGroups'],
      summary: 'Updates signing group names.',
      description: 'Updates the name of one or more existing signing groups. ',
      operationId: 'SigningGroups_PutSigningGroups',
    },
  })
  .post('/v2.1/accounts/:accountId/signing_groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.SigningGroups_PostSigningGroupsParams,
    body: 'SigningGroupInformation',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['SigningGroups'],
      summary: 'Creates a signing group. ',
      description:
        'Creates one or more signing groups. \n\nMultiple signing groups can be created in one call. Only users with account administrator privileges can create signing groups. \n\nAn account can have a maximum of 50 signing groups. Each signing group can have a maximum of 50 group members.\n \nSigning groups can be used by any account user.',
      operationId: 'SigningGroups_PostSigningGroups',
    },
  })
  .delete('/v2.1/accounts/:accountId/signing_groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.SigningGroups_DeleteSigningGroupsParams,
    body: 'SigningGroupInformation',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['SigningGroups'],
      summary: 'Deletes one or more signing groups.',
      description: 'Deletes one or more signing groups in the specified account.',
      operationId: 'SigningGroups_DeleteSigningGroups',
    },
  })
  .get('/v2.1/accounts/:accountId/signing_groups/:signingGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.SigningGroups_GetSigningGroupParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['SigningGroups'],
      summary: 'Gets information about a signing group. ',
      description:
        'Retrieves information, including group member information, for the specified signing group. ',
      operationId: 'SigningGroups_GetSigningGroup',
    },
  })
  .put('/v2.1/accounts/:accountId/signing_groups/:signingGroupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.SigningGroups_PutSigningGroupParams,
    body: 'SigningGroup',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['SigningGroups'],
      summary: 'Updates a signing group. ',
      description:
        'Updates signing group name and member information. You can also add new members to the signing group. A signing group can have a maximum of 50 members. ',
      operationId: 'SigningGroups_PutSigningGroup',
    },
  })
  .get('/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.SigningGroups_GetSigningGroupUsersParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['SigningGroupUsers'],
      summary: 'Gets a list of members in a Signing Group.',
      description: 'Retrieves the list of members in the specified Signing Group.',
      operationId: 'SigningGroups_GetSigningGroupUsers',
    },
  })
  .put('/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.SigningGroups_PutSigningGroupUsersParams,
    body: 'SigningGroupUsers2',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['SigningGroupUsers'],
      summary: 'Adds members to a signing group. ',
      description:
        'Adds one or more new members to a signing group. A signing group can have a maximum of 50 members. ',
      operationId: 'SigningGroups_PutSigningGroupUsers',
    },
  })
  .delete(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.SigningGroups_DeleteSigningGroupUsersParams,
      body: 'SigningGroupUsers2',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['SigningGroupUsers'],
        summary: 'Deletes  one or more members from a signing group.',
        description: 'Deletes  one or more members from the specified signing group. ',
        operationId: 'SigningGroups_DeleteSigningGroupUsers',
      },
    },
  )
  .get('/v2.1/accounts/:accountId/supported_languages', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.SupportedLanguages_GetSupportedLanguagesParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Gets the supported languages for envelope recipients.',
      description:
        "Retrieves a list of supported languages that you can set for an individual recipient when creating an envelope, as well as their simple type enumeration values. These are the languages that you can set for the standard email format and signing view for each recipient.\n\nFor example, in the recipient's email notification, this setting affects elements such as the standard introductory text describing the request to sign. It also determines the language used for buttons and tabs in both the email notification and the signing experience.\n\n**Note:** Setting a language for a recipient affects only the DocuSign standard text. Any custom text that you enter for the `emailBody` and `emailSubject` of the notification is not translated, and appears exactly as you enter it.\n\nFor more information, see [Set Recipient Language and Specify Custom Email Messages](https://support.docusign.com/en/guides/ndse-user-guide-recipient-language).",
      operationId: 'SupportedLanguages_GetSupportedLanguages',
    },
  })
  .get('/v2.1/accounts/:accountId/tab_definitions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Tabs_GetTabDefinitionsParams,
    query: V21Model.Tabs_GetTabDefinitionsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['CustomTabs'],
      summary: 'Gets a list of all account tabs.',
      description: 'Retrieves a list of all tabs associated with the account.',
      operationId: 'Tabs_GetTabDefinitions',
    },
  })
  .post('/v2.1/accounts/:accountId/tab_definitions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Tabs_PostTabDefinitionsParams,
    body: 'TabMetadata',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['CustomTabs'],
      summary: 'Creates a custom tab.',
      description:
        'Creates a tab with pre-defined properties, such as a text tab with a certain font type and validation pattern. Users can access the custom tabs when sending documents through the DocuSign web application.\n\nCustom tabs can be created for approve, checkbox, company, date, date signed, decline, email, email address, envelope ID, first name, formula, full name, initial here, last name, list, note, number, radio, sign here, signer attachment, SSN, text, title, and zip tabs.',
      operationId: 'Tabs_PostTabDefinitions',
    },
  })
  .get('/v2.1/accounts/:accountId/tab_definitions/:customTabId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.Tab_GetCustomTabParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['CustomTabs'],
      summary: 'Gets custom tab information.',
      description: 'Retrieves information about the requested custom tab on the specified account.',
      operationId: 'Tab_GetCustomTab',
    },
  })
  .put('/v2.1/accounts/:accountId/tab_definitions/:customTabId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Tab_PutCustomTabParams,
    body: 'TabMetadata',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['CustomTabs'],
      summary: 'Updates custom tab information.\n\n',
      description: 'Updates the information in a custom tab for the specified account.',
      operationId: 'Tab_PutCustomTab',
    },
  })
  .delete('/v2.1/accounts/:accountId/tab_definitions/:customTabId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.Tab_DeleteCustomTabParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['CustomTabs'],
      summary: 'Deletes custom tab information.',
      description: 'Deletes the custom from the specified account.',
      operationId: 'Tab_DeleteCustomTab',
    },
  })
  .get('/v2.1/accounts/:accountId/templates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Templates_GetTemplatesParams,
    query: V21Model.Templates_GetTemplatesQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Templates'],
      summary: 'Gets the list of templates.',
      description:
        'Retrieves the list of templates for the specified account. The request can be limited to a specific folder.\n\n### Related topics\n\n- [How to create a template](/docs/esign-rest-api/how-to/create-template/)\n',
      operationId: 'Templates_GetTemplates',
    },
  })
  .post('/v2.1/accounts/:accountId/templates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Templates_PostTemplatesParams,
    body: 'EnvelopeTemplate',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Templates'],
      summary: 'Creates one or more templates.',
      description:
        'Creates one or more template definitions, using a multipart\nrequest for each template.\n\n[Templates](/docs/esign-rest-api/esign101/concepts/templates/)\nhelp streamline the sending process when you frequently\nsend the same or similar documents, or send different documents\nto the same group of people.\n\nWhen you create a template, you define placeholder roles. Rather\nthan specifying a person, you specify a role that regularly\nparticipates in a transaction that uses the template. Then, when\nyou create or send an envelope based on the template, you assign\nactual recipients to the template roles. The recipients\nautomatically inherit all of the workflow that is defined for\nthat role in the template, such as the tabs and routing\ninformation.\n\n## Template Email Subject Merge Fields\n\nPlaceholder roles have associated merge fields that personalize\nthe email notification that DocuSign sends. For example, the\ntemplate automatically personalizes the email message by adding\nplaceholders for the recipient\'s name and email address within\nthe email subject line, based on the recipient\'s role. When the\nsender adds the name and email information for the recipient and\nsends the envelope, the recipient information is automatically\nmerged into the appropriate fields in the email subject line.\n\nBoth the sender and the recipients will see the information in\nthe email subject line for any emails associated with the\ntemplate. This provides an easy way for senders to organize their\nenvelope emails without having to open an envelope to find out\nwho the recipient is.\n\n\n\nUse the following placeholders\nto insert a recipient\'s name or\nemail address in the subject line\n\nTo insert a recipient\'s name into the subject line,\nuse the `[[<roleName>_UserName]]` placholder\nin the  `emailSubject` property when you create the\ntemplate:\n\nTo include a recipient\'s name\nor email address in the subject line,\nuse the following placeholders\nin the `emailSubject` property:\n\n- `[[<roleName>_UserName]]`\n- `[[<roleName>_Email]]`\n\n\nFor example, if the role name is `Signer 1`,\nyou might set `emailSubject` to one of these strings:\n\n- `"[[Signer 1_UserName]], Please sign this NDA"`\n- `"[[Signer 1_Email]], Please sign this NDA"`\n\n\n**Note:** The maximum length of the\nsubject line is 100 characters,\nincluding any merged text.\n\n\n## Creating multiple templates\n\nTo create multiple templates, you provide a zip file of JSON\nfiles. You can also use the Templates::ListTemplates method with\nthe `is_download` query parameter to download a zip file\ncontaining your existing templates and use that as a guide. The\nAPI supports both .zip and .gzip file formats as input.\n\nYou also need to set the\n`Content-Length`,\n`Content-Type`,\nand\n`Content-Disposition`\nheaders:\n\n\n```\nContent-Length: 71068\nContent-Type: application/zip\nContent-Disposition: file; filename="DocuSignTemplates_Nov_25_2019_20_40_21.zip"; fileExtension=.zip\n```\n\n### Related topics\n\n- [How to create a template](/docs/esign-rest-api/how-to/create-template/)\n',
      operationId: 'Templates_PostTemplates',
    },
  })
  .get('/v2.1/accounts/:accountId/templates/:templateId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Templates_GetTemplateParams,
    query: V21Model.Templates_GetTemplateQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Templates'],
      summary: 'Gets a specific template associated with a specified account.',
      description: 'Retrieves the definition of the specified template.',
      operationId: 'Templates_GetTemplate',
    },
  })
  .put('/v2.1/accounts/:accountId/templates/:templateId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Templates_PutTemplateParams,
    body: 'EnvelopeTemplate',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Templates'],
      summary: 'Updates an existing template.',
      description: 'Updates an existing template.',
      operationId: 'Templates_PutTemplate',
    },
  })
  .get('/v2.1/accounts/:accountId/templates/:templateId/custom_fields', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.CustomFields_GetTemplateCustomFieldsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['TemplateCustomFields'],
      summary: 'Gets the custom document fields from a template.',
      description: 'Retrieves the custom document field information from an existing template.',
      operationId: 'CustomFields_GetTemplateCustomFields',
    },
  })
  .put('/v2.1/accounts/:accountId/templates/:templateId/custom_fields', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.CustomFields_PutTemplateCustomFieldsParams,
    body: 'TemplateCustomFields2',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['TemplateCustomFields'],
      summary: 'Updates envelope custom fields in a template.',
      description:
        'Updates the custom fields in a template.\n\nEach custom field used in a template must have a unique name.',
      operationId: 'CustomFields_PutTemplateCustomFields',
    },
  })
  .post('/v2.1/accounts/:accountId/templates/:templateId/custom_fields', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.CustomFields_PostTemplateCustomFieldsParams,
    body: 'TemplateCustomFields2',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['TemplateCustomFields'],
      summary: 'Creates custom document fields in an existing template document.',
      description: 'Creates custom document fields in an existing template document.',
      operationId: 'CustomFields_PostTemplateCustomFields',
    },
  })
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.CustomFields_DeleteTemplateCustomFieldsParams,
      body: 'TemplateCustomFields2',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateCustomFields'],
        summary: 'Deletes envelope custom fields in a template.',
        description: 'Deletes envelope custom fields in a template.',
        operationId: 'CustomFields_DeleteTemplateCustomFields',
      },
    },
  )
  .get('/v2.1/accounts/:accountId/templates/:templateId/documents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Documents_GetTemplateDocumentsParams,
    query: V21Model.Documents_GetTemplateDocumentsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['TemplateDocuments'],
      summary: 'Gets a list of documents associated with a template.',
      description: 'Retrieves a list of documents associated with the specified template.',
      operationId: 'Documents_GetTemplateDocuments',
    },
  })
  .put('/v2.1/accounts/:accountId/templates/:templateId/documents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Documents_PutTemplateDocumentsParams,
    body: 'EnvelopeDefinition',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['TemplateDocuments'],
      summary: 'Adds documents to a template document.',
      description: 'Adds one or more documents to an existing template document.',
      operationId: 'Documents_PutTemplateDocuments',
    },
  })
  .delete('/v2.1/accounts/:accountId/templates/:templateId/documents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Documents_DeleteTemplateDocumentsParams,
    body: 'EnvelopeDefinition',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['TemplateDocuments'],
      summary: 'Deletes documents from a template.',
      description:
        'This method deletes one or more documents from an existing template.\n\nTo delete a document, use only the relevant parts of the [`envelopeDefinition`](#envelopeDefinition).\nFor example, this request body specifies that you want to delete the document whose `documentId` is "1".\n\n\n```text\n{\n  "documents": [\n    {\n      "documentId": "1"\n    }\n  ]\n}\n```',
      operationId: 'Documents_DeleteTemplateDocuments',
    },
  })
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Documents_GetTemplateDocumentParams,
      query: V21Model.Documents_GetTemplateDocumentQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateDocuments'],
        summary: 'Gets PDF documents from a template.',
        description:
          'This method retrieves one or more PDF documents from the template that you specify.\n\nYou can specify the ID of the document to retrieve, or pass in the value `combined` to retrieve all documents in the template as a single PDF file.',
        operationId: 'Documents_GetTemplateDocument',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Documents_PutTemplateDocumentParams,
      query: V21Model.Documents_PutTemplateDocumentQuery,
      body: 'EnvelopeDefinition',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateDocuments'],
        summary: 'Updates a template document.',
        description: 'This methods updates an existing template document.',
        operationId: 'Documents_PutTemplateDocument',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.DocumentFields_GetTemplateDocumentFieldsParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateDocumentFields'],
        summary: 'Gets the custom document fields for a an existing template document.',
        description:
          'This method retrieves the custom document fields for an existing template document.',
        operationId: 'DocumentFields_GetTemplateDocumentFields',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.DocumentFields_PutTemplateDocumentFieldsParams,
      body: 'DocumentFieldsInformation',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateDocumentFields'],
        summary: 'Updates existing custom document fields in an existing template document.',
        description: 'Updates existing custom document fields in an existing template document.',
        operationId: 'DocumentFields_PutTemplateDocumentFields',
      },
    },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.DocumentFields_PostTemplateDocumentFieldsParams,
      body: 'DocumentFieldsInformation',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateDocumentFields'],
        summary: 'Creates custom document fields in an existing template document.',
        description: 'Creates custom document fields in an existing template document.',
        operationId: 'DocumentFields_PostTemplateDocumentFields',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.DocumentFields_DeleteTemplateDocumentFieldsParams,
      body: 'DocumentFieldsInformation',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateDocumentFields'],
        summary: 'Deletes custom document fields from an existing template document.',
        description: 'Deletes custom document fields from an existing template document.',
        operationId: 'DocumentFields_DeleteTemplateDocumentFields',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/html_definitions',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.ResponsiveHtml_GetTemplateDocumentHtmlDefinitionsParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateDocumentHtmlDefinitions'],
        summary:
          'Gets the Original HTML Definition used to generate the Responsive HTML for a given document in a template.',
        operationId: 'ResponsiveHtml_GetTemplateDocumentHtmlDefinitions',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Pages_GetTemplatePageImagesParams,
      query: V21Model.Pages_GetTemplatePageImagesQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['Templates'],
        summary: 'Returns document page images based on input.',
        description:
          'Returns images of the pages in a template document for display based on the parameters that you specify.',
        operationId: 'Pages_GetTemplatePageImages',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Pages_DeleteTemplatePageParams,
      body: 'PageRequest',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['Templates'],
        summary: 'Deletes a page from a document in an template.',
        description: 'Deletes a page from a document in a template based on the page number.',
        operationId: 'Pages_DeleteTemplatePage',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/page_image',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Pages_GetTemplatePageImageParams,
      query: V21Model.Pages_GetTemplatePageImageQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['Templates'],
        summary: 'Gets a page image from a template for display.',
        description: 'Retrieves a page image for display from the specified template.',
        operationId: 'Pages_GetTemplatePageImage',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/page_image',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Pages_PutTemplatePageImageParams,
      body: 'PageRequest',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['Templates'],
        summary: 'Rotates page image from a template for display.',
        description:
          'Rotates page image from a template for display. The page image can be rotated to the left or right.',
        operationId: 'Pages_PutTemplatePageImage',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/tabs',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Tabs_GetTemplatePageTabsParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateDocumentTabs'],
        summary: 'Returns tabs on the specified page.',
        description:
          'Returns the tabs from the page specified by `pageNumber` of the document specified by `documentId` in the\ntemplate specified by `templateId`.\n',
        operationId: 'Tabs_GetTemplatePageTabs',
      },
    },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/responsive_html_preview',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.ResponsiveHtml_PostTemplateDocumentResponsiveHtmlPreviewParams,
      body: 'DocumentHtmlDefinition',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateDocumentResponsiveHtmlPreview'],
        summary: 'Creates a preview of the responsive version of a template document.',
        description:
          'Creates a preview of the\n[responsive](/docs/esign-rest-api/esign101/concepts/responsive/),\nHTML version of a specific template document. This\nmethod enables you to preview a PDF document\nconversion to responsive HTML across device types\nprior to sending.\n\nThe request body is a `documentHtmlDefinition`\nobject, which holds the responsive signing\nparameters that define how to generate the HTML\nversion of the signing document.',
        operationId: 'ResponsiveHtml_PostTemplateDocumentResponsiveHtmlPreview',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Tabs_GetTemplateDocumentTabsParams,
      query: V21Model.Tabs_GetTemplateDocumentTabsQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateDocumentTabs'],
        summary: 'Returns tabs on a template.',
        description:
          'Returns the tabs on the document specified by `documentId` in the\ntemplate specified by `templateId`.\n\n',
        operationId: 'Tabs_GetTemplateDocumentTabs',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Tabs_PutTemplateDocumentTabsParams,
      body: 'TemplateTabs',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateDocumentTabs'],
        summary: 'Updates the tabs for a template.',
        description:
          'Updates tabs in the document specified by `documentId` in the\ntemplate specified by `templateId`.\n',
        operationId: 'Tabs_PutTemplateDocumentTabs',
      },
    },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Tabs_PostTemplateDocumentTabsParams,
      body: 'TemplateTabs',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateDocumentTabs'],
        summary: 'Adds tabs to a document in a template.',
        description:
          'Adds tabs to the document specified by `documentId` in the\ntemplate specified by `templateId`.\n\nIn the request body, you only need to specify the tabs that your\nare adding. For example, to add a text\n[prefill tab](/docs/esign-rest-api/reference/templates/templatedocumenttabs/create/#definition__templatetabs_prefilltabs),\nyour request body might look like this:\n\n```\n{\n  "prefillTabs": {\n    "textTabs": [\n      {\n        "value": "a prefill text tab",\n        "pageNumber": "1",\n        "documentId": "1",\n        "xPosition": 316,\n        "yPosition": 97\n      }\n    ]\n  }\n}\n```\n',
        operationId: 'Tabs_PostTemplateDocumentTabs',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Tabs_DeleteTemplateDocumentTabsParams,
      body: 'TemplateTabs',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateDocumentTabs'],
        summary: 'Deletes tabs from a template.',
        description:
          'Deletes tabs from the document specified by `documentId` in the\ntemplate specified by `templateId`.\n',
        operationId: 'Tabs_DeleteTemplateDocumentTabs',
      },
    },
  )
  .get('/v2.1/accounts/:accountId/templates/:templateId/html_definitions', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.ResponsiveHtml_GetTemplateHtmlDefinitionsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['TemplateHtmlDefinitions'],
      summary:
        'Gets the Original HTML Definition used to generate the Responsive HTML for the template.',
      operationId: 'ResponsiveHtml_GetTemplateHtmlDefinitions',
    },
  })
  .get('/v2.1/accounts/:accountId/templates/:templateId/lock', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.Lock_GetTemplateLockParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['TemplateLocks'],
      summary: 'Gets template lock information.',
      description:
        'Retrieves general information about a template lock.\n\nThe user requesting the information must be the same user\nwho locked the template.\n\nYou can use this method to recover the lock information,\nincluding the `lockToken`,\nfor a locked template.\nThe `X-DocuSign-Edit` header is included in the response.\n\nSee\n[TemplateLocks: create](/docs/esign-rest-api/reference/templates/templatelocks/create/)\nfor a description of the `X-DocuSign-Edit` header.\n\n### Related topics\n\n- [Common API Tasks: Locking and unlocking envelopes](https://www.docusign.com/blog/dsdev-common-api-tasks-locking-and-unlocking-envelopes)\n\n',
      operationId: 'Lock_GetTemplateLock',
    },
  })
  .put('/v2.1/accounts/:accountId/templates/:templateId/lock', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Lock_PutTemplateLockParams,
    body: 'LockRequest',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['TemplateLocks'],
      summary: 'Updates a template lock.',
      description:
        'Updates the lock information for a locked template.\n\nYou must include the `X-DocuSign-Edit` header\nas described in\n[TemplateLocks: create](/docs/esign-rest-api/reference/templates/templatelocks/create/).\n\n\nUse this method to change the duration\nof the lock (`lockDurationInSeconds`)\nor the `lockedByApp` string.\n\nThe request body is a full `lockRequest` object,\nbut you only need to specify the\nproperties that you are updating. For example:\n\n```\n{\n  "lockDurationInSeconds": "3600",\n  "lockedByApp": "My Application"\n}\n```\n\n',
      operationId: 'Lock_PutTemplateLock',
    },
  })
  .post('/v2.1/accounts/:accountId/templates/:templateId/lock', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Lock_PostTemplateLockParams,
    body: 'LockRequest',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['TemplateLocks'],
      summary: 'Locks a template.',
      description:
        'This method locks the specified template and sets the time until\nthe lock expires to prevent other users or recipients from\nchanging the template.\n\nThe response to this request includes a `lockToken` parameter\nthat you must use in the `X-DocuSign-Edit` header for\nevery PUT method (typically a method that updates a template)\nwhile the template is locked.\n\n\nIf you do not provide the `lockToken` when accessing\na locked template, you will get the following\nerror:\n\n```\n{\n   "errorCode": "EDIT_LOCK_NOT_LOCK_OWNER",\n   "message": "The user is not the owner of the lock. The template is locked by another user or in another application"\n}\n```\n\n\n### The X-DocuSign-Edit header\n\nThe `X-DocuSign-Edit` header looks like this\nand can be specified in either JSON or XML.\n\n**JSON**\n```\n{\n  "LockToken": "token-from-response",\n  "LockDurationInSeconds": "600"\n}\n```\n\n**XML**\n```\n<DocuSignEdit>\n  <LockToken>token-from-response</LockToken>\n  <LockDurationInSeconds>600</LockDurationInSeconds>\n</DocuSignEdit>\n```\n\nIn the actual HTTP header, you would remove the linebreaks:\n\n```\nX-DocuSign-Edit: {"LockToken": "token-from-response", "LockDurationInSeconds": "600" }\n    or\nX-DocuSign-Edit:<DocuSignEdit><LockToken>token-from-response</LockToken><LockDurationInSeconds>600</LockDurationInSeconds></DocuSignEdit>\n```\n\n\n### Related topics\n\n- [Common API Tasks: Locking and unlocking envelopes](https://www.docusign.com/blog/dsdev-common-api-tasks-locking-and-unlocking-envelopes)\n\n',
      operationId: 'Lock_PostTemplateLock',
    },
  })
  .delete('/v2.1/accounts/:accountId/templates/:templateId/lock', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Lock_DeleteTemplateLockParams,
    body: 'LockRequest',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['TemplateLocks'],
      summary: 'Deletes a template lock.',
      description:
        'Deletes the lock from the specified template.\nThe user deleting the lock must be the same user\nwho locked the template.\n\nYou must include the `X-DocuSign-Edit` header\nas described in\n[TemplateLocks: create](/docs/esign-rest-api/reference/templates/templatelocks/create/).\n\nThis method takes an optional query parameter\nthat lets you specify whether\nchanges made while the template was locked\nare kept or discarded.\n\n\n| Query Parameter | Description                                                                                                                                                                         |\n| :-------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| `save_changes`  | When **true** (the default), any changes made while the lock was active are saved. When **false,** any changes made while the template was locked are discarded. |\n\n\n### Related topics\n\n- [Common API Tasks: Locking and unlocking envelopes](https://www.docusign.com/blog/dsdev-common-api-tasks-locking-and-unlocking-envelopes)\n\n',
      operationId: 'Lock_DeleteTemplateLock',
    },
  })
  .get('/v2.1/accounts/:accountId/templates/:templateId/notification', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.Notification_GetTemplatesTemplateIdNotificationParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Templates'],
      summary: 'Gets template notification information.',
      description:
        'Retrieves the envelope notification, reminders and expirations, information for an existing template.',
      operationId: 'Notification_GetTemplatesTemplateIdNotification',
    },
  })
  .put('/v2.1/accounts/:accountId/templates/:templateId/notification', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Notification_PutTemplatesTemplateIdNotificationParams,
    body: 'TemplateNotificationRequest',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Templates'],
      summary: 'Updates the notification  structure for an existing template.',
      description:
        'Updates the notification structure for an existing template. Use this endpoint to set reminder and expiration notifications.',
      operationId: 'Notification_PutTemplatesTemplateIdNotification',
    },
  })
  .get('/v2.1/accounts/:accountId/templates/:templateId/recipients', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Recipients_GetTemplateRecipientsParams,
    query: V21Model.Recipients_GetTemplateRecipientsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['TemplateRecipients'],
      summary: 'Gets recipient information from a template.',
      description: 'Retrieves the information for all recipients in the specified template.',
      operationId: 'Recipients_GetTemplateRecipients',
    },
  })
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_PutTemplateRecipientsParams,
      query: V21Model.Recipients_PutTemplateRecipientsQuery,
      body: 'TemplateRecipients2',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateRecipients'],
        summary: 'Updates recipients in a template.',
        description:
          'Updates recipients in a template. \n\nYou can edit the following properties: `email`, `userName`, `routingOrder`, `faxNumber`, `deliveryMethod`, `accessCode`, and `requireIdLookup`.',
        operationId: 'Recipients_PutTemplateRecipients',
      },
    },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_PostTemplateRecipientsParams,
      query: V21Model.Recipients_PostTemplateRecipientsQuery,
      body: 'TemplateRecipients2',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateRecipients'],
        summary: 'Adds tabs for a recipient.',
        description: 'Adds one or more recipients to a template.',
        operationId: 'Recipients_PostTemplateRecipients',
      },
    },
  )
  .delete('/v2.1/accounts/:accountId/templates/:templateId/recipients', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Recipients_DeleteTemplateRecipientsParams,
    body: 'TemplateRecipients2',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['TemplateRecipients'],
      summary: 'Deletes recipients from a template.',
      description:
        'Deletes one or more recipients from a template. Recipients to be deleted are listed in the request, with the `recipientId` being used as the key for deleting recipients.',
      operationId: 'Recipients_DeleteTemplateRecipients',
    },
  })
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/document_visibility',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_PutTemplateRecipientsDocumentVisibilityParams,
      body: 'TemplateDocumentVisibilityList',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateDocumentVisibility'],
        summary: 'Updates document visibility for template recipients',
        description:
          'This method updates document visibility for one or more template recipients based on the `recipientId` and `visible` values that you include in the request body.\n\n\n**Note:** A document cannot be hidden from a recipient if the recipient has tabs assigned to them on the document. Carbon Copy, Certified Delivery (Needs to Sign), Editor, and Agent recipients can always see all documents.',
        operationId: 'Recipients_PutTemplateRecipientsDocumentVisibility',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_DeleteTemplateRecipientParams,
      body: 'TemplateRecipients2',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateRecipients'],
        summary: 'Deletes the specified recipient file from a template.',
        description: 'Deletes the specified recipient file from the specified template.',
        operationId: 'Recipients_DeleteTemplateRecipient',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/bulk_recipients',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_DeleteTemplateBulkRecipientsFileParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateBulkRecipients'],
        summary: 'Deletes the bulk recipient list on a template.',
        description: 'Deletes the bulk recipient list on a template.',
        operationId: 'Recipients_DeleteTemplateBulkRecipientsFile',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/document_visibility',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_GetTemplateRecipientDocumentVisibilityParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateDocumentVisibility'],
        summary: 'Returns document visibility for a template recipient',
        description:
          'This method returns information about document visibility for a template recipient.',
        operationId: 'Recipients_GetTemplateRecipientDocumentVisibility',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/document_visibility',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_PutTemplateRecipientDocumentVisibilityParams,
      body: 'TemplateDocumentVisibilityList',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateDocumentVisibility'],
        summary: 'Updates document visibility for a template recipient',
        description:
          'This method updates the document visibility for a template recipient.\n\n**Note:** A document cannot be hidden from a recipient if the recipient has tabs assigned to them on the document. Carbon Copy, Certified Delivery (Needs to Sign), Editor, and Agent recipients can always see all documents.',
        operationId: 'Recipients_PutTemplateRecipientDocumentVisibility',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_GetTemplateRecipientTabsParams,
      query: V21Model.Recipients_GetTemplateRecipientTabsQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateRecipientTabs'],
        summary:
          'Gets the tabs information for a signer or sign-in-person recipient in a template.',
        description:
          'Gets the tabs information for a signer or sign-in-person recipient in a template.',
        operationId: 'Recipients_GetTemplateRecipientTabs',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_PutTemplateRecipientTabsParams,
      body: 'TemplateTabs',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateRecipientTabs'],
        summary: 'Updates the tabs for a recipient.',
        description: 'Updates one or more tabs for a recipient in a template.',
        operationId: 'Recipients_PutTemplateRecipientTabs',
      },
    },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_PostTemplateRecipientTabsParams,
      body: 'TemplateTabs',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateRecipientTabs'],
        summary: 'Adds tabs for a recipient.',
        description: 'Adds one or more tabs for a recipient.',
        operationId: 'Recipients_PostTemplateRecipientTabs',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Recipients_DeleteTemplateRecipientTabsParams,
      body: 'TemplateTabs',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateRecipientTabs'],
        summary: 'Deletes the tabs associated with a recipient in a template.',
        description: 'Deletes one or more tabs associated with a recipient in a template.',
        operationId: 'Recipients_DeleteTemplateRecipientTabs',
      },
    },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/responsive_html_preview',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.ResponsiveHtml_PostTemplateResponsiveHtmlPreviewParams,
      body: 'DocumentHtmlDefinition',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateResponsiveHtmlPreview'],
        summary:
          'Creates a preview of the responsive versions of all of the documents associated with a template.',
        description:
          'Creates a preview of the\n[responsive](/docs/esign-rest-api/esign101/concepts/responsive/),\nHTML versions of all of the documents associated\nwith a template. This method enables you to\npreview the PDF document conversions to responsive\nHTML across device types prior to sending.\n\nThe request body is a `documentHtmlDefinition`\nobject, which holds the responsive signing\nparameters that define how to generate the HTML\nversion of the documents.',
        operationId: 'ResponsiveHtml_PostTemplateResponsiveHtmlPreview',
      },
    },
  )
  .post('/v2.1/accounts/:accountId/templates/:templateId/views/edit', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Views_PostTemplateEditViewParams,
    body: 'ReturnUrlRequest',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['TemplateViews'],
      summary: 'Gets a URL for a template edit view.',
      description:
        'This method returns a URL for starting an edit view of a template that uses the DocuSign Template UI. The URL can only be used once.\n\nTo prevent the user from accessing the sending account, set the `returnUrl` value in the request body.\n\n## Information security notice\n\nIf the `returnUrl` value is not set, this method provides full access to the sending account. If the account has administrative privileges, then this method also provides administrator access.',
      operationId: 'Views_PostTemplateEditView',
    },
  })
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/views/recipient_preview',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Views_PostTemplateRecipientPreviewParams,
      body: 'RecipientPreviewRequest',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['TemplateRecipients'],
        summary: 'Creates a template recipient preview.',
        description:
          "This method returns a URL for a template recipient preview  in the DocuSign UI that you can embed in your application. You use this method to enable the sender to preview the recipients' experience.\n\nFor more information, see [Preview and Send](https://support.docusign.com/en/guides/ndse-user-guide-send-your-documents).",
        operationId: 'Views_PostTemplateRecipientPreview',
      },
    },
  )
  .get('/v2.1/accounts/:accountId/templates/:templateId/workflow', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.TemplateWorkflowDefinition_GetTemplateWorkflowDefinitionParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeWorkflowDefinition'],
      summary: 'Returns the workflow definition for a template.',
      description:
        'Returns the workflow definition for the template specified by `templateId`. If the template does not have a workflow object, this method returns a 404.\n',
      operationId: 'TemplateWorkflowDefinition_GetTemplateWorkflowDefinition',
    },
  })
  .put('/v2.1/accounts/:accountId/templates/:templateId/workflow', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.TemplateWorkflowDefinition_PutTemplateWorkflowDefinitionParams,
    body: 'Workflow',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeWorkflowDefinition'],
      summary: 'Updates the workflow definition for a template.',
      description: "Updates the specified template's workflow definition.",
      operationId: 'TemplateWorkflowDefinition_PutTemplateWorkflowDefinition',
    },
  })
  .delete('/v2.1/accounts/:accountId/templates/:templateId/workflow', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.TemplateWorkflowDefinition_DeleteTemplateWorkflowDefinitionParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeWorkflowDefinition'],
      summary: 'Delete the workflow definition for a template.',
      description:
        "Deletes the specified template's workflow definition if it has one.\n\n**Note:** If the specified template does not have a workflow definition, this endpoint returns a 200 response.",
      operationId: 'TemplateWorkflowDefinition_DeleteTemplateWorkflowDefinition',
    },
  })
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.TemplateWorkflowScheduledSending_GetTemplateScheduledSendingDefinitionParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeWorkflowDefinition'],
        summary: "Returns the scheduled sending rules for a template's workflow definition.",
        description:
          "Given a template specified by `templateId`, returns the scheduled sending rules for that template's workflow object.\n\n**Note:** If the template's workflow does not have a scheduled sending object, this method returns a 404.",
        operationId: 'TemplateWorkflowScheduledSending_GetTemplateScheduledSendingDefinition',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.TemplateWorkflowScheduledSending_PutTemplateScheduledSendingDefinitionParams,
      body: 'ScheduledSending',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeWorkflowDefinition'],
        summary: "Updates the scheduled sending rules for a template's workflow definition.",
        operationId: 'TemplateWorkflowScheduledSending_PutTemplateScheduledSendingDefinition',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        V21Model.TemplateWorkflowScheduledSending_DeleteTemplateScheduledSendingDefinitionParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeWorkflowDefinition'],
        summary: "Deletes the scheduled sending rules for the template's workflow.",
        description: "Deletes the scheduled sending rules for the template's workflow.",
        operationId: 'TemplateWorkflowScheduledSending_DeleteTemplateScheduledSendingDefinition',
      },
    },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.TemplateWorkflowStep_PostTemplateWorkflowStepDefinitionParams,
      body: 'WorkflowStep',
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeWorkflowDefinition'],
        summary: "Adds a new step to a template's workflow.",
        description: "Adds a new step to a template's workflow.",
        operationId: 'TemplateWorkflowStep_PostTemplateWorkflowStepDefinition',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.TemplateWorkflowStep_GetTemplateWorkflowStepDefinitionParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeWorkflowDefinition'],
        summary: 'Returns a specified workflow step for a specified envelope.',
        description:
          'Returns a workflow step specified by `workflowStepId` for a template specified by `templateId`.',
        operationId: 'TemplateWorkflowStep_GetTemplateWorkflowStepDefinition',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.TemplateWorkflowStep_PutTemplateWorkflowStepDefinitionParams,
      body: 'WorkflowStep',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeWorkflowDefinition'],
        summary: 'Updates a specified workflow step for a template.',
        description: 'Updates a specified workflow step for a template.',
        operationId: 'TemplateWorkflowStep_PutTemplateWorkflowStepDefinition',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.TemplateWorkflowStep_DeleteTemplateWorkflowStepDefinitionParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeWorkflowDefinition'],
        summary: "Deletes a workflow step from an template's workflow definition.",
        description: "Deletes a workflow step from an template's workflow definition.",
        operationId: 'TemplateWorkflowStep_DeleteTemplateWorkflowStepDefinition',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.TemplateWorkflowDelayedRouting_GetTemplateDelayedRoutingDefinitionParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeWorkflowDefinition'],
        summary: "Returns the delayed routing rules for a template's workflow step definition.",
        description:
          'Given a template and a workflow step, returns the delayed routing rules for that workflow step.\n\n**Note:** If the workflow step does not have a delayed routing object, this method returns a 404.',
        operationId: 'TemplateWorkflowDelayedRouting_GetTemplateDelayedRoutingDefinition',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.TemplateWorkflowDelayedRouting_PutTemplateDelayedRoutingDefinitionParams,
      body: 'DelayedRouting',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeWorkflowDefinition'],
        summary: "Updates the delayed routing rules for a template's workflow step.",
        description: "Updates the scheduled sending rules for a template's workflow.",
        operationId: 'TemplateWorkflowDelayedRouting_PutTemplateDelayedRoutingDefinition',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.TemplateWorkflowDelayedRouting_DeleteTemplateDelayedRoutingDefinitionParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['EnvelopeWorkflowDefinition'],
        summary: 'Deletes the delayed routing rules for the specified template workflow step.',
        description: 'Deletes the delayed routing rules for the specified template workflow step.',
        operationId: 'TemplateWorkflowDelayedRouting_DeleteTemplateDelayedRoutingDefinition',
      },
    },
  )
  .put('/v2.1/accounts/:accountId/templates/:templateId/:templatePart', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Templates_PutTemplatePartParams,
    body: 'GroupInformation',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Templates'],
      summary: 'Shares a template with a group.',
      description:
        'Shares a template with the specified members group.\n\n**Note:** For a newer version of this functionality, see [Accounts: Update Shared Access](/docs/esign-rest-api/reference/accounts/accounts/updatesharedaccess/).',
      operationId: 'Templates_PutTemplatePart',
    },
  })
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/:templatePart',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.Templates_DeleteTemplatePartParams,
      body: 'GroupInformation',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['Templates'],
        summary: "Removes a member group's sharing permissions for a template.",
        description: "Removes a member group's sharing permissions for a specified template.",
        operationId: 'Templates_DeleteTemplatePart',
      },
    },
  )
  .get('/v2.1/accounts/:accountId/unsupported_file_types', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.UnsupportedFileTypes_GetUnsupportedFileTypesParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Gets a list of unsupported file types.',
      description:
        'Retrieves a list of file types (mime-types and file-extensions) that are not supported for upload through the DocuSign system.',
      operationId: 'UnsupportedFileTypes_GetUnsupportedFileTypes',
    },
  })
  .get('/v2.1/accounts/:accountId/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.Users_GetUsersParams,
    query: V21Model.Users_GetUsersQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Retrieves the list of users for the specified account.',
      description:
        'Retrieves the list of users for the specified account.\n\nThe response returns the list of users for the account, with information about the result set. If the `additional_info` query is added to the endpoint and set to **true,** full user information is returned for each user.',
      operationId: 'Users_GetUsers',
    },
  })
  .put('/v2.1/accounts/:accountId/users', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Users_PutUsersParams,
    query: V21Model.Users_PutUsersQuery,
    body: 'UserInformationList',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Changes one or more users in the specified account.',
      description: 'This method updates the information about one or more account users.',
      operationId: 'Users_PutUsers',
    },
  })
  .post('/v2.1/accounts/:accountId/users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Users_PostUsersParams,
    body: 'NewUsersDefinition',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Adds new users to the specified account.',
      description:
        'Adds new users to an account. \n\nThe body of this request is an array of `newUsers` objects. For each new user, you must provide at least the `userName` and `email` properties. The maximum number of users you can create in one request is 500 users. \n\nThe `userSettings` property specifies the actions users can perform. In the example below, Tal Mason will be able to send envelopes, and the activation email will be in French because the `locale` is set to `fr`.\n\n\n```\nPOST /restapi/v2.1/accounts/{accountId}/users\nContent-Type: application/json\n```\n```\n{\n  "newUsers": [\n    {\n      "userName": "Claire Horace",\n      "email": "claire@example.com"\n    },\n    {\n      "userName": "Tal Mason",\n      "email": "talmason@example.com",\n      "company": "TeleSel",\n      "userSettings": {\n        "locale": "fr",\n        "canSendEnvelope": true\n      }\n    }\n  ]\n}\n```\n\nA successful response is a `newUsers` array with information about the newly created users. If there was a problem in creating a user, that user entry will contain an `errorDetails` property that describes what went wrong.\n\n```json\n{\n  "newUsers": [\n    {\n      "userId": "18f3be12-xxxx-xxxx-xxxx-883d8f9b8ade",\n      "uri": "/users/18f3be12-xxxx-xxxx-xxxx-883d8f9b8ade",\n      "email": "claire@example.com",\n      "userName": "Claire Horace",\n      "createdDateTime": "0001-01-01T08:00:00.0000000Z",\n      "errorDetails": {\n        "errorCode": "USER_ALREADY_EXISTS_IN_ACCOUNT",\n        "message": "Username and email combination already exists for this account."\n      }\n    },\n    {\n      "userId": "be9899a3-xxxx-xxxx-xxxx-2c8dd7156e33",\n      "uri": "/users/be9899a3-xxxx-xxxx-xxxx-2c8dd7156e33",\n      "email": "talmason@example.com",\n      "userName": "Tal Mason",\n      "userStatus": "ActivationSent",\n      "createdDateTime": "2020-05-26T23:25:30.7330000Z"\n    }\n  ]\n}\n```\n',
      operationId: 'Users_PostUsers',
    },
  })
  .delete('/v2.1/accounts/:accountId/users', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Users_DeleteUsersParams,
    query: V21Model.Users_DeleteUsersQuery,
    body: 'UserInfoList',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Closes one or more users in the account.',
      description:
        'Closes one or more users in the account,\npreventing them from accessing account features.\nUsers are not permanently deleted.\n\nThe request body requires only\nthe IDs of the users to close:\n\n```json\n{\n    "users": [\n        { "userId": "6b67a1ee-xxxx-xxxx-xxxx-385763624163" },\n        { "userId": "b6c74c52-xxxx-xxxx-xxxx-457a81d88926" },\n        { "userId": "464f7988-xxxx-xxxx-xxxx-781ee556ab7a" }\n    ]\n}\n```\n\nYou can use [`Users:update`](/docs/esign-rest-api/reference/users/users/update/)\nto re-open a closed user.\n\n',
      operationId: 'Users_DeleteUsers',
    },
  })
  .get('/v2.1/accounts/:accountId/users/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.User_GetUserParams,
    query: V21Model.User_GetUserQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Gets the user information for a specified user.',
      description:
        'Retrieves the user information for the specified user.  For example:\n\n```json\n{\n  "userName": "Tania Morales",\n  "userId": "6b67a1ee-xxxx-xxxx-xxxx-385763624163",\n  "userType": "CompanyUser",\n  "isAdmin": "False",\n  "isNAREnabled": "false",\n  "userStatus": "Active",\n  "uri": "/users/6b67a1ee-xxxx-xxxx-xxxx-385763624163",\n  "email": "examplename42@orobia.net",\n  "createdDateTime": "2019-04-01T22:11:56.4570000Z",\n  "userAddedToAccountDateTime": "0001-01-01T08:00:00.0000000Z",\n  "firstName": "Tania",\n  "lastName": "Morales",\n  "jobTitle": "",\n  "company": "Company",\n  "permissionProfileId": "12345678",\n  "permissionProfileName": "DocuSign Viewer",\n  "userSettings": {. . .},\n  "sendActivationOnInvalidLogin": "false",\n  "enableConnectForUser": "false",\n  "groupList": [. . .],\n  "workAddress": {. . .},\n  "homeAddress": {. . .},\n  "signatureImageUri": "/users/6b67a1ee-xxxx-xxxx-xxxx-385763624163/signatures/0304c47b-xxxx-xxxx-xxxx-c9673963bb50/signature_image",\n  "initialsImageUri": "/users/6b67a1ee-xxxx-xxxx-xxxx-385763624163/signatures/0304c47b-xxxx-xxxx-xxxx-c9673963bb50/initials_image",\n  "defaultAccountId": "f636f297-xxxx-xxxx-xxxx-8e7a14715950"\n}\n```\n\n',
      operationId: 'User_GetUser',
    },
  })
  .put('/v2.1/accounts/:accountId/users/:userId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.User_PutUserParams,
    query: V21Model.User_PutUserQuery,
    body: 'UserInformation',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Updates user information for the specified user.',
      description:
        'To update user information for a specific user, submit a [Users](#Users) object with updated field values in the request body of this operation.',
      operationId: 'User_PutUser',
    },
  })
  .get('/v2.1/accounts/:accountId/users/:userId/cloud_storage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.CloudStorage_GetCloudStorageProvidersParams,
    query: V21Model.CloudStorage_GetCloudStorageProvidersQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['CloudStorageProviders'],
      summary: 'Get the Cloud Storage Provider configuration for the specified user.',
      description:
        'Retrieves the list of cloud storage providers enabled for the account and the configuration information for the user.\n',
      operationId: 'CloudStorage_GetCloudStorageProviders',
    },
  })
  .post('/v2.1/accounts/:accountId/users/:userId/cloud_storage', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.CloudStorage_PostCloudStorageParams,
    body: 'CloudStorageProviders2',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['CloudStorageProviders'],
      summary:
        'Configures the redirect URL information  for one or more cloud storage providers for the specified user.',
      description:
        'Configures the redirect URL information  for one or more cloud storage providers for the specified user. The redirect URL is added to the authentication URL to complete the return route.',
      operationId: 'CloudStorage_PostCloudStorage',
    },
  })
  .delete('/v2.1/accounts/:accountId/users/:userId/cloud_storage', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.CloudStorage_DeleteCloudStorageProvidersParams,
    body: 'CloudStorageProviders2',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['CloudStorageProviders'],
      summary:
        'Deletes the user authentication information for one or more cloud storage providers.',
      description:
        'Deletes the user authentication information for one or more cloud storage providers. The next time the user tries to access the cloud storage provider, they must pass normal authentication.',
      operationId: 'CloudStorage_DeleteCloudStorageProviders',
    },
  })
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.CloudStorage_GetCloudStorageParams,
      query: V21Model.CloudStorage_GetCloudStorageQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['CloudStorageProviders'],
        summary: 'Gets the specified Cloud Storage Provider configuration for the User.',
        description:
          'Retrieves the list of cloud storage providers enabled for the account and the configuration information for the user.',
        operationId: 'CloudStorage_GetCloudStorage',
      },
    },
  )
  .delete('/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.CloudStorage_DeleteCloudStorageParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['CloudStorageProviders'],
      summary:
        'Deletes the user authentication information for the specified cloud storage provider.',
      description:
        'Deletes the user authentication information for the specified cloud storage provider. The next time the user tries to access the cloud storage provider, they must pass normal authentication for this cloud storage provider.',
      operationId: 'CloudStorage_DeleteCloudStorage',
    },
  })
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId/folders',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.CloudStorageFolder_GetCloudStorageFolderAllParams,
      query: V21Model.CloudStorageFolder_GetCloudStorageFolderAllQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['CloudStorage'],
        summary:
          'Retrieves a list of all the items in a specified folder from the specified cloud storage provider.',
        description:
          'Retrieves a list of all the items in a specified folder from the specified cloud storage provider. ',
        operationId: 'CloudStorageFolder_GetCloudStorageFolderAll',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId/folders/:folderId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.CloudStorageFolder_GetCloudStorageFolderParams,
      query: V21Model.CloudStorageFolder_GetCloudStorageFolderQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['CloudStorage'],
        summary: 'Gets a list of items from a cloud storage provider.',
        description:
          "Retrieves a list of the user's items from the specified cloud storage provider. \n\nTo limit the scope of the items returned, provide a comma-separated list of folder IDs in the request.",
        operationId: 'CloudStorageFolder_GetCloudStorageFolder',
      },
    },
  )
  .get('/v2.1/accounts/:accountId/users/:userId/custom_settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.UserCustomSettings_GetCustomSettingsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['UserCustomSettings'],
      summary: 'Retrieves the custom user settings for a specified user.',
      description:
        'Retrieves a list of custom user settings for a single user.\n\nCustom settings provide a flexible way to store and retrieve\ncustom user information that can be used in your own system.\n\n**Note:** Custom user settings are not the same as user account\nsettings.\n\n\nIf the custom user settings you want to retrieve are grouped, you\nmust include the `X-DocuSign-User-Settings-Key` header\nin the request:\n\n`X-DocuSign-User-Settings-Key:group_name`\n\nWhere the `group_name` is your designated name for the group of\ncustomer user settings.\n\nIf the `X-DocuSign-User-Settings-Key` header is not included, only the custom\nuser settings that were added without a group are retrieved.',
      operationId: 'UserCustomSettings_GetCustomSettings',
    },
  })
  .put('/v2.1/accounts/:accountId/users/:userId/custom_settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.UserCustomSettings_PutCustomSettingsParams,
    body: 'CustomSettingsInformation',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['UserCustomSettings'],
      summary: 'Adds or updates custom user settings for the specified user.',
      description:
        'Adds or updates custom user settings for the specified user.\n\n**Note:** Custom user settings are not the same as user account\nsettings.\n\nCustom settings provide a flexible way to store and retrieve\ncustom user information that you can use in your own system.\n\n**Important:** There is a limit on the size for all the custom\nuser settings for a single user. The limit is 4,000 characters,\nwhich includes the XML and JSON structure for the settings.\n\nYou can group custom user settings when adding them. Grouping\nallows you to retrieve settings that are in a specific group,\ninstead of retrieving all the user custom settings.\n\nTo group custom user settings, include the\n`X-DocuSign-User-Settings-Key` header in the request:\n\n`X-DocuSign-User-Settings-Key:group_name`\n\nWhere the `group_name` is your designated name for the group of\ncustomer user settings.\n\nWhen getting or deleting grouped custom user settings, you must\ninclude the `X-DocuSign-User-Settings-Key` header information.\n\nGrouping custom user settings is not required and if the `X-DocuSign-User-Settings-Key`\nheader information is not included, the custom user settings are\nadded normally and can be retrieved or deleted without including\nthe `X-DocuSign-User-Settings-Key` header.\n',
      operationId: 'UserCustomSettings_PutCustomSettings',
    },
  })
  .delete('/v2.1/accounts/:accountId/users/:userId/custom_settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.UserCustomSettings_DeleteCustomSettingsParams,
    body: 'CustomSettingsInformation',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['UserCustomSettings'],
      summary: 'Deletes custom user settings for a specified user.',
      description:
        'Deletes the specified custom user settings for a single user.\n\nIf the custom user settings you want to delete are grouped, you\nmust include the `X-DocuSign-User-Settings-Key` header\nin the request:\n\n`X-DocuSign-User-Settings-Key:group_name`\n\nWhere the `group_name` is your designated name for the group of\ncustomer user settings.\n\nIf the `X-DocuSign-User-Settings-Key` header is not included,\nonly the custom user settings that were added without\na group are deleted.',
      operationId: 'UserCustomSettings_DeleteCustomSettings',
    },
  })
  .get('/v2.1/accounts/:accountId/users/:userId/profile', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.UserProfile_GetProfileParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['UserProfiles'],
      summary: 'Retrieves the user profile for a specified user.',
      description:
        "Retrieves the user profile information, the privacy settings and personal information (address, phone number, etc.) for the specified user.\n\nThe userId parameter specified in the endpoint must match the authenticated user's user ID and the user must be a member of the specified account.",
      operationId: 'UserProfile_GetProfile',
    },
  })
  .put('/v2.1/accounts/:accountId/users/:userId/profile', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.UserProfile_PutProfileParams,
    body: 'UserProfile',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['UserProfiles'],
      summary: 'Updates the user profile information for the specified user.',
      description:
        "Updates the user's detail information, profile information, privacy settings, and personal information in the user ID card.\n\nYou can also change a user's name by changing the information in the `userDetails` property. When changing a user's name, you can either change the information in the `userName` property OR change the information in `firstName`, `middleName`, `lastName, suffixName`, and `title` properties. Changes to `firstName`, `middleName`, `lastName`, `suffixName`, and `title` properties take precedence over changes to the `userName` property.",
      operationId: 'UserProfile_PutProfile',
    },
  })
  .get('/v2.1/accounts/:accountId/users/:userId/profile/image', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.UserProfileImage_GetUserProfileImageParams,
    query: V21Model.UserProfileImage_GetUserProfileImageQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Retrieves the user profile image for the specified user.',
      description:
        "Retrieves the user profile picture for the specified user.\n\nThe `userId` path parameter must match the authenticated user's user ID,\nand the user must be a member of the specified account.\n\n| Return value      | Meaning                                                                        |\n| :---------------- | :----------------------------------------------------------------------------- |\n| `200 OK`          | The response contains the profile image in the same format as it was uploaded. |\n| `404 Not found`   | The user does not have a profile image.                                        |\n| `400 Bad request` | There was an error in the request. The response has more information.          |\n",
      operationId: 'UserProfileImage_GetUserProfileImage',
    },
  })
  .put('/v2.1/accounts/:accountId/users/:userId/profile/image', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.UserProfileImage_PutUserProfileImageParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Updates the user profile image for a specified user.',
      description:
        'Updates the user profile image by uploading an image to the user profile.\n\nThe supported image formats are: gif, png, jpeg, and bmp. The file must be less than 200K. For best viewing results, DocuSign recommends that the image is no more than 79 pixels wide and high.',
      operationId: 'UserProfileImage_PutUserProfileImage',
    },
  })
  .delete('/v2.1/accounts/:accountId/users/:userId/profile/image', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.UserProfileImage_DeleteUserProfileImageParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Deletes the user profile image for the specified user.',
      description:
        "Deletes the user profile image from the  specified user's profile.\n\nThe userId parameter specified in the endpoint must match the authenticated user's user ID and the user must be a member of the specified account.",
      operationId: 'UserProfileImage_DeleteUserProfileImage',
    },
  })
  .get('/v2.1/accounts/:accountId/users/:userId/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.UserSettings_GetUserSettingsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Gets the user account settings for a specified user.',
      description:
        'Retrieves a list of the account settings and email\nnotification information for the specified user.\n\nThe response returns the account setting\nname/value information and the email notification\nsettings for the specified user. For more\ninformation, see\n[Users:create](/docs/esign-rest-api/reference/users/users/create/).\n\n\n',
      operationId: 'UserSettings_GetUserSettings',
    },
  })
  .put('/v2.1/accounts/:accountId/users/:userId/settings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.UserSettings_PutUserSettingsParams,
    query: V21Model.UserSettings_PutUserSettingsQuery,
    body: 'UserSettingsInformation',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Updates the user account settings for a specified user.',
      description:
        'Updates the account settings list and email notification types for the specified user.',
      operationId: 'UserSettings_PutUserSettings',
    },
  })
  .get('/v2.1/accounts/:accountId/users/:userId/signatures', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V21Model.UserSignatures_GetUserSignaturesParams,
    query: V21Model.UserSignatures_GetUserSignaturesQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['UserSignatures'],
      summary: 'Retrieves a list of signature definitions for a user.',
      description:
        'This method retrieves the signature definitions for the user that you specify.\n\nThe `userId` parameter specified in the endpoint must match the authenticated user\'s user ID, and the user must be a member of the account.\n\nThe `signatureId` parameter accepts a signature ID or a signature name. DocuSign recommends you use signature ID (`signatureId`), since some names contain characters that do not properly encode into a URL. If you use the user name, it is likely that the name includes spaces. In that case, URL encode the name before using it in the endpoint. \n\nFor example, encode "Bob Smith" as "Bob%20Smith".',
      operationId: 'UserSignatures_GetUserSignatures',
    },
  })
  .put('/v2.1/accounts/:accountId/users/:userId/signatures', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.UserSignatures_PutUserSignatureParams,
    body: 'UserSignaturesInformation',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['UserSignatures'],
      summary: 'Adds/updates a user signature.',
      operationId: 'UserSignatures_PutUserSignature',
    },
  })
  .post('/v2.1/accounts/:accountId/users/:userId/signatures', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.UserSignatures_PostUserSignaturesParams,
    body: 'UserSignaturesInformation',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['UserSignatures'],
      summary: 'Adds user Signature and initials images to a Signature.',
      description:
        'Adds a user signature image and/or user initials image to the specified user. \n\nThe userId property specified in the endpoint must match the authenticated user\'s `userId` and the user must be a member of the account.\n\nThe rules and processes associated with this are:\n\n* If `Content-Type` is set to `application/json`, then the default behavior for creating a default signature image, based on the name and a DocuSign font, is used.\n* If `Content-Type` is set to `multipart/form-data`, then the request must contain a first part with the user signature information, followed by parts that contain the images.\n\nFor each Image part, the Content-Disposition header has a "filename" value that is used to map to the `signatureName` and/or `signatureInitials` properties in the JSON to the image. \n\nFor example: \n`Content-Disposition: file; filename="Ron Test20121127083900"`\n\nIf no matching image (by filename value) is found, then the image is not set. One, both, or neither of the signature and initials images can be set with this call.\n\nThe Content-Transfer-Encoding: base64 header, set in the header for the part containing the image, can be set to indicate that the images are formatted as base64 instead of as binary.\n\nIf successful, 200-OK is returned, and a JSON structure containing the signature information is provided, note that the signatureId can change with each API POST, PUT, or DELETE since the changes to the signature structure cause the current signature to be closed, and a new signature record to be created.',
      operationId: 'UserSignatures_PostUserSignatures',
    },
  })
  .get('/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.UserSignatures_GetUserSignatureParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['UserSignatures'],
      summary: 'Gets the user signature information for the specified user.',
      description:
        'Retrieves the structure of a single signature with a known signature name.\n\nThe userId specified in the endpoint must match the authenticated user\'s user ID and the user must be a member of the account.\n\nThe `signatureId` parameter accepts a signature ID or a signature name. DocuSign recommends you use signature ID (`signatureId`), since some names contain characters that do not properly encode into a URL. If you use the user name, it is likely that the name includes spaces. In that case, URL encode the name before using it in the endpoint. \n\nFor example encode "Bob Smith" as "Bob%20Smith".',
      operationId: 'UserSignatures_GetUserSignature',
    },
  })
  .put(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.UserSignatures_PutUserSignatureByIdParams,
      query: V21Model.UserSignatures_PutUserSignatureByIdQuery,
      body: 'UserSignatureDefinition',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['UserSignatures'],
        summary: 'Updates the user signature for a specified user.',
        description:
          'Creates, or updates, the signature font and initials for the specified user. When creating a signature, you use this resource to create the signature name and then add the signature and initials images into the signature.\n\n**Note:** This will also create a default signature for the user when one does not exist.\n\nThe userId property specified in the endpoint must match the authenticated user\'s user ID and the user must be a member of the account.\n\nThe `signatureId` parameter accepts a signature ID. DocuSign recommends you use signature ID (`signatureId`), since some names contain characters that do not properly encode into a URL. If you use the user name, it is likely that the name includes spaces. In that case, URL encode the name before using it in the endpoint.\n\nFor example encode "Bob Smith" as "Bob%20Smith".',
        operationId: 'UserSignatures_PutUserSignatureById',
      },
    },
  )
  .delete('/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.UserSignatures_DeleteUserSignatureParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['UserSignatures'],
      summary: 'Removes removes signature information for the specified user.',
      description:
        'Removes the signature information for the user.\n\nThe userId parameter specified in the endpoint must match the authenticated user\'s user ID and the user must be a member of the account.\n\nThe `signatureId` accepts a signature ID or a signature name. DocuSign recommends you use signature ID (`signatureId`), since some names contain characters that do not properly encode into a URL. If you use the user name, it is likely that the name includes spaces. In that case, URL encode the name before using it in the endpoint. \n\nFor example encode "Bob Smith" as "Bob%20Smith".',
      operationId: 'UserSignatures_DeleteUserSignature',
    },
  })
  .get(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.UserSignatures_GetUserSignatureImageParams,
      query: V21Model.UserSignatures_GetUserSignatureImageQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['UserSignatures'],
        summary:
          'Retrieves the user initials image or the  user signature image for the specified user.',
        description:
          'Retrieves the specified initials image or signature image for the specified user. The image is returned in the same format in which it was uploaded. In the request you can specify if the chrome (the added line and identifier around the initial image) is returned with the image.\n\nThe userId property specified in the endpoint must match the authenticated user\'s user ID and the user must be a member of the account.\n\nThe `signatureId` parameter accepts a signature ID or a signature name. DocuSign recommends you use signature ID (`signatureId`), since some names contain characters that do not properly encode into a URL. If you use the user name, it is likely that the name includes spaces. In that case, URL encode the name before using it in the endpoint.\n\nFor example encode "Bob Smith" as "Bob%20Smith".\n\n**Note:** Older envelopes might only have chromed images. If getting the non-chromed image fails, try getting the chromed image.',
        operationId: 'UserSignatures_GetUserSignatureImage',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.UserSignatures_PutUserSignatureImageParams,
      query: V21Model.UserSignatures_PutUserSignatureImageQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['UserSignatures'],
        summary: 'Updates the user signature image or user initials image for the specified user.',
        description:
          'Updates the user signature image or user initials image for the specified user. The supported image formats for this file are: gif, png, jpeg, and bmp. The file must be less than 200K.\n\nThe userId property specified in the endpoint must match the authenticated user\'s user ID and the user must be a member of the account.\n\nThe `signatureId` parameter accepts a signature ID or a signature name. DocuSign recommends you use signature ID (`signatureId`), since some names contain characters that do not properly encode into a URL. If you use the user name, it is likely that the name includes spaces. In that case, URL encode the name before using it in the endpoint. \n\nFor example encode "Bob Smith" as "Bob%20Smith".\n',
        operationId: 'UserSignatures_PutUserSignatureImage',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.UserSignatures_DeleteUserSignatureImageParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['UserSignatures'],
        summary:
          'Deletes the user initials image or the  user signature image for the specified user.',
        description:
          'Deletes the specified initials image or signature image for the specified user.\n\nThe function deletes one or the other of the image types, to delete both the initials image and signature image you must call the endpoint twice.\n\nThe userId parameter specified in the endpoint must match the authenticated user\'s user ID and the user must be a member of the account.\n\nThe `signatureId` parameter accepts a signature ID or a signature name. DocuSign recommends you use signature ID (`signatureId`), since some names contain characters that do not properly encode into a URL. If you use the user name, it is likely that the name includes spaces. In that case, URL encode the name before using it in the endpoint. \n\nFor example encode "Bob Smith" as "Bob%20Smith".',
        operationId: 'UserSignatures_DeleteUserSignatureImage',
      },
    },
  )
  .post('/v2.1/accounts/:accountId/views/console', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Views_PostAccountConsoleViewParams,
    body: 'ConsoleViewRequest',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['EnvelopeViews'],
      summary: 'Returns a URL to the DocuSign UI.',
      description:
        'Returns a URL that enables you to embed the DocuSign UI in your applications. To view a specific envelope, set the `envelopeId` property in the request body.\n\n### Revoking the URL\n\nYou can revoke this URL by making a HTTP DELETE request to the URL with no request body.\n\n## Information security notice\n\nThis method provides full access to the sending account.\n\n### Related topics\n\n- [How to embed the DocuSign UI in your app](/docs/esign-rest-api/how-to/embed-ui/)\n',
      operationId: 'Views_PostAccountConsoleView',
    },
  })
  .get('/v2.1/accounts/:accountId/watermark', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.Watermark_GetWatermarkParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountWatermarks'],
      summary: 'Get watermark information.',
      description: 'Enables you to preview a watermark specified by the request.',
      operationId: 'Watermark_GetWatermark',
    },
  })
  .put('/v2.1/accounts/:accountId/watermark', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Watermark_PutWatermarkParams,
    body: 'Watermark',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountWatermarks'],
      summary: 'Update watermark information.',
      description: 'Returns information about the watermark for the account.',
      operationId: 'Watermark_PutWatermark',
    },
  })
  .put('/v2.1/accounts/:accountId/watermark/preview', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.WatermarkPreview_PutWatermarkPreviewParams,
    body: 'Watermark',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountWatermarks'],
      summary: 'Get watermark preview.',
      description:
        'Update the watermark for the account.\n\n**Note:** Many of the request fields must be set to specific values. If you use an invalid value for one of these fields, the endpoint may return 200 OK but set the field to a default value. See the request body for more information.',
      operationId: 'WatermarkPreview_PutWatermarkPreview',
    },
  })
  .get('/v2.1/accounts/:accountId/workspaces', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.Workspace_GetWorkspacesParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Workspaces'],
      summary: 'List Workspaces',
      description: 'Gets information about the Workspaces that have been created.',
      operationId: 'Workspace_GetWorkspaces',
    },
  })
  .post('/v2.1/accounts/:accountId/workspaces', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Workspace_PostWorkspaceParams,
    body: 'Workspace',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Workspaces'],
      summary: 'Create a Workspace',
      description: 'This method creates a new workspace.',
      operationId: 'Workspace_PostWorkspace',
    },
  })
  .get('/v2.1/accounts/:accountId/workspaces/:workspaceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.Workspace_GetWorkspaceParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Workspaces'],
      summary: 'Get Workspace',
      description: 'Retrieves properties about a workspace given a unique workspaceId. ',
      operationId: 'Workspace_GetWorkspace',
    },
  })
  .put('/v2.1/accounts/:accountId/workspaces/:workspaceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.Workspace_PutWorkspaceParams,
    body: 'Workspace',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Workspaces'],
      summary: 'Update Workspace',
      description: 'Updates information about a specific workspace.',
      operationId: 'Workspace_PutWorkspace',
    },
  })
  .delete('/v2.1/accounts/:accountId/workspaces/:workspaceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.Workspace_DeleteWorkspaceParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Workspaces'],
      summary: 'Delete Workspace',
      description: 'Deletes an existing workspace (logically).',
      operationId: 'Workspace_DeleteWorkspace',
    },
  })
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.WorkspaceFolder_GetWorkspaceFolderParams,
      query: V21Model.WorkspaceFolder_GetWorkspaceFolderQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['WorkspaceItems'],
        summary: 'List workspace folder contents',
        description:
          'This method returns the contents of a workspace folder, which can include sub-folders and files.',
        operationId: 'WorkspaceFolder_GetWorkspaceFolder',
      },
    },
  )
  .delete(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V21Model.WorkspaceFolder_DeleteWorkspaceItemsParams,
      body: 'WorkspaceItemList',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['WorkspaceItems'],
        summary: 'Deletes files or sub-folders from a workspace.',
        description:
          'This method deletes one or more files or sub-folders from a workspace folder or root.\n\nNote: To delete items from a workspace, the `status` of the workspace must be `active`.',
        operationId: 'WorkspaceFolder_DeleteWorkspaceItems',
      },
    },
  )
  .post(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.WorkspaceFile_PostWorkspaceFilesParams,
      response: { 201: t.Void(), 400: t.Void() },
      detail: {
        tags: ['WorkspaceItems'],
        summary: 'Creates a workspace file.',
        description: 'This method adds a file to a workspace.',
        operationId: 'WorkspaceFile_PostWorkspaceFiles',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.WorkspaceFile_GetWorkspaceFileParams,
      query: V21Model.WorkspaceFile_GetWorkspaceFileQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['WorkspaceItems'],
        summary: 'Gets a workspace file',
        description: 'This method returns a binary version of a file in a workspace.',
        operationId: 'WorkspaceFile_GetWorkspaceFile',
      },
    },
  )
  .put(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V21Model.WorkspaceFile_PutWorkspaceFileParams,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['WorkspaceItems'],
        summary: 'Update workspace file or folder metadata',
        description:
          'This method updates the metadata for one or more specific files or folders in a workspace.',
        operationId: 'WorkspaceFile_PutWorkspaceFile',
      },
    },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId/pages',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V21Model.WorkspaceFilePages_GetWorkspaceFilePagesParams,
      query: V21Model.WorkspaceFilePages_GetWorkspaceFilePagesQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['WorkspaceItems'],
        summary: 'List File Pages',
        description: 'This method returns a workspace file as rasterized pages.',
        operationId: 'WorkspaceFilePages_GetWorkspaceFilePages',
      },
    },
  )
  .get('/v2.1/billing_plans', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['BillingPlans'],
      summary: 'Gets a list of available billing plans.',
      description: 'Retrieves a list of the billing plans associated with a distributor.',
      operationId: 'BillingPlans_GetBillingPlans',
    },
  })
  .get('/v2.1/billing_plans/:billingPlanId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.BillingPlans_GetBillingPlanParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['BillingPlans'],
      summary: 'Gets billing plan details.',
      description: 'Retrieves the billing plan details for the specified billing plan ID.',
      operationId: 'BillingPlans_GetBillingPlan',
    },
  })
  .get('/v2.1/current_user/notary', ({ query }) => { throw new Error('Not implemented') }, {
    query: V21Model.Notary_GetNotaryQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Notary'],
      summary: 'Gets settings for a  notary user.',
      description: 'Gets settings for a notary user.\nThe current user must be a notary.',
      operationId: 'Notary_GetNotary',
    },
  })
  .put('/v2.1/current_user/notary', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Notary2',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Notary'],
      summary: 'Updates notary information for the current user.',
      description: 'Updates notary information for the current user.',
      operationId: 'Notary_PutNotary',
    },
  })
  .post('/v2.1/current_user/notary', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Notary2',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Notary'],
      summary: 'Registers the current user as a notary.',
      description: 'Registers the current user as a notary.',
      operationId: 'Notary_PostNotary',
    },
  })
  .get('/v2.1/current_user/notary/journals', ({ query }) => { throw new Error('Not implemented') }, {
    query: V21Model.NotaryJournals_GetNotaryJournalsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['NotaryJournals'],
      summary: 'Gets notary jurisdictions for a user.',
      operationId: 'NotaryJournals_GetNotaryJournals',
    },
  })
  .get('/v2.1/current_user/notary/jurisdictions', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['NotaryJurisdiction'],
      summary: 'Returns a list of jurisdictions that the notary is registered in.',
      description:
        'Returns a list of jurisdictions that the notary is registered in.\nThe current user must be a notary.',
      operationId: 'NotaryJurisdictions_GetNotaryJurisdictions',
    },
  })
  .post('/v2.1/current_user/notary/jurisdictions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotaryJurisdiction2',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['NotaryJurisdiction'],
      summary: 'Creates a jurisdiction object.',
      description: 'Creates a jurisdiction object.',
      operationId: 'NotaryJurisdictions_PostNotaryJurisdictions',
    },
  })
  .get('/v2.1/current_user/notary/jurisdictions/:jurisdictionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.NotaryJurisdictions_GetNotaryJurisdictionParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['NotaryJurisdiction'],
      summary: 'Gets a jurisdiction object for the current user. The user must be a notary.',
      description:
        'Gets a jurisdiction object for the current user.  The following restrictions apply:\n\n- The current user must be a notary.\n- The `jurisdictionId` must be a jurisdiction that the notary is registered for.\n',
      operationId: 'NotaryJurisdictions_GetNotaryJurisdiction',
    },
  })
  .put('/v2.1/current_user/notary/jurisdictions/:jurisdictionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V21Model.NotaryJurisdictions_PutNotaryJurisdictionParams,
    body: 'NotaryJurisdiction2',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['NotaryJurisdiction'],
      summary: 'Updates the jurisdiction information about a notary.',
      description:
        'Updates the jurisdiction information about a notary.\n\nThe following restrictions apply:\n\n- The current user must be a notary.\n- The `jurisdictionId` path parameter must be a jurisdiction that the notary is registered for.\n- The `jurisdictionId` path parameter must match the request body\'s `jurisdiction.jurisdictionId`.\n\nThe request body must have a full `jurisdiction` object for the jurisdiction property.\nThe best way to do this is to use `getNotaryJurisdiction` to obtain the current values and update the properties you want to change.\n\nFor example, assume `getNotaryJurisdiction` returns this:\n\n```\n{\n    "jurisdiction": {\n        "jurisdictionId": "15",\n        "name": "Iowa",\n        "county": "",\n        "enabled": "true",\n        "countyInSeal": "false",\n        "commissionIdInSeal": "true",\n        "stateNameInSeal": "true",\n        "notaryPublicInSeal": "true",\n        "allowSystemCreatedSeal": "true",\n        "allowUserUploadedSeal": "false"\n    },\n    "commissionId": "123456",\n    "commissionExpiration": "2020-08-31T07:00:00.0000000Z",\n    "registeredName": "Bob Notary",\n    "county": "Adams",\n    "sealType": "system_created"\n}\n```\n\nIf you want to change the name of the notary from "Bob Notary" to "Robert Notary", your request body would be:\n\n```\n{\n    "jurisdiction": {\n        "jurisdictionId": "15",\n        "name": "Iowa",\n        "county": "",\n        "enabled": "true",\n        "countyInSeal": "false",\n        "commissionIdInSeal": "true",\n        "stateNameInSeal": "true",\n        "notaryPublicInSeal": "true",\n        "allowSystemCreatedSeal": "true",\n        "allowUserUploadedSeal": "false"\n    },\n    "commissionId": "123456",\n    "commissionExpiration": "2020-08-31T07:00:00.0000000Z",\n    "registeredName": "Robert Notary",\n    "county": "Adams",\n    "sealType": "system_created"\n}\n```\n',
      operationId: 'NotaryJurisdictions_PutNotaryJurisdiction',
    },
  })
  .delete('/v2.1/current_user/notary/jurisdictions/:jurisdictionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.NotaryJurisdictions_DeleteNotaryJurisdictionParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['NotaryJurisdiction'],
      summary: 'Deletes the specified jurisdiction.',
      description: 'Deletes the specified jurisdiction.',
      operationId: 'NotaryJurisdictions_DeleteNotaryJurisdiction',
    },
  })
  .get('/v2.1/current_user/password_rules', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['AccountPasswordRules'],
      summary: 'Gets membership account password rules.',
      operationId: 'PasswordRules_GetPasswordRules',
    },
  })
  .get('/v2.1/diagnostics/request_logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V21Model.APIRequestLog_GetRequestLogsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['RequestLogs'],
      summary: 'Gets the API request logging log files.',
      description:
        'Retrieves a list of log entries as a JSON or XML object or as a zip file containing the entries.\n\nIf the Accept header is set to `application/zip`, the response is a zip file containing individual text files, each representing an API request.\n\nIf the Accept header is set to `application/json` or `application/xml`, the response returns list of log entries in either JSON or XML. An example JSON response body is shown below. ',
      operationId: 'APIRequestLog_GetRequestLogs',
    },
  })
  .delete('/v2.1/diagnostics/request_logs', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['RequestLogs'],
      summary: 'Deletes the request log files.',
      description: 'Deletes the request log files.',
      operationId: 'APIRequestLog_DeleteRequestLogs',
    },
  })
  .get('/v2.1/diagnostics/request_logs/:requestLogId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V21Model.APIRequestLog_GetRequestLogParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['RequestLogs'],
      summary: 'Gets a request logging log file.',
      description:
        'Retrieves information for a single log entry.\n\n**Request**\nThe `requestLogId` property can be retrieved by getting the list of log entries. The Content-Transfer-Encoding header can be set to base64 to retrieve the API request/response as base 64 string. Otherwise the bytes of the request/response are returned.\n\n**Response**\nIf the Content-Transfer-Encoding header was set to base64, the log is returned as a base64 string.',
      operationId: 'APIRequestLog_GetRequestLog',
    },
  })
  .get('/v2.1/diagnostics/settings', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['RequestLogs'],
      summary: 'Gets the API request logging settings.',
      description:
        'Retrieves the current API request logging setting for the user and remaining log entries.\n\n**Response**\nThe response includes the current API request logging setting for the user, along with the maximum log entries and remaining log entries.',
      operationId: 'APIRequestLog_GetRequestLogSettings',
    },
  })
  .put('/v2.1/diagnostics/settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DiagnosticsSettingsInformation',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['RequestLogs'],
      summary: 'Enables or disables API request logging for troubleshooting.',
      description:
        'Enables or disables API request logging for troubleshooting.\n\nWhen enabled (`apiRequestLogging` is **true**),\nREST API requests and responses for the user are added to a log.\nA log can have up to 50 requests/responses\nand the current number of log entries can be determined\nby getting the settings.\nLogging is automatically disabled when the log limit of 50 is reached.\n\nYou can call\n[Diagnostics: getRequestLog](/docs/esign-rest-api/reference/diagnostics/requestlogs/get/)\nor\n[Diagnostics: listRequestLogs](/docs/esign-rest-api/reference/diagnostics/requestlogs/list/)\nto download the log files (individually or as a zip file).\nCall [Diagnostics: deleteRequestLogs](/docs/esign-rest-api/reference/diagnostics/requestlogs/delete/)\nto clear the log by deleting current entries.\n\nPrivate information, such as passwords and integration key information,\nwhich is normally located in the call header is omitted from the request/response log.\n\nAPI request logging only captures requests from the authenticated user.\nAny call that does not authenticate the user and resolve a userId is not logged.\n',
      operationId: 'APIRequestLog_PutRequestLogSettings',
    },
  })
