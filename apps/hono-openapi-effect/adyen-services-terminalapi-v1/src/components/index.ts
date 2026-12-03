import { Effect, Schema } from 'effect'

export const TokenRequestedTypeSchema = Schema.Literals(['Transaction', 'Customer'])
  .annotate({
    description:
      'Type of token replacing the PAN of a payment card to identify the payment mean of the customer. It allows, for a merchant, to use a token for a transaction only or for a longer period.\nPossible values:\n* **Transaction**\n* **Customer**',
  })
  .annotate({ identifier: 'TokenRequestedType' })

export type TokenRequestedType = Schema.Schema.Type<typeof TokenRequestedTypeSchema>

export const CustomerOrderReqSchema = Schema.Array(Schema.Literals(['Open', 'Closed', 'Both']))
  .annotate({
    description:
      'List of customer order open, closed or both to be sent in the response messages.\nPossible values:\n* **Both**\n* **Closed**\n* **Open**',
  })
  .annotate({ identifier: 'CustomerOrderReq' })

export type CustomerOrderReq = Schema.Schema.Type<typeof CustomerOrderReqSchema>

export const TrackFormatSchema = Schema.Literals([
  'ISO',
  'JIS-I',
  'JIS-II',
  'AAMVA',
  'CMC-7',
  'E-13B',
])
  .annotate({
    description:
      'Magnetic track or magnetic ink characters line.\nPossible values:\n* **ISO**\n* **JIS-I**\n* **JIS-II**\n* **AAMVA**\n* **CMC-7**\n* **E-13B**',
  })
  .annotate({ identifier: 'TrackFormat' })

export type TrackFormat = Schema.Schema.Type<typeof TrackFormatSchema>

export const EntryModeSchema = Schema.Array(
  Schema.Literals([
    'RFID',
    'Keyed',
    'Manual',
    'File',
    'Scanned',
    'MagStripe',
    'ICC',
    'SynchronousICC',
    'Tapped',
    'Contactless',
    'Mobile',
  ]),
).annotate({ identifier: 'EntryMode' })

export type EntryMode = Schema.Schema.Type<typeof EntryModeSchema>

export const ResultSchema = Schema.Literals(['Success', 'Failure', 'Partial'])
  .annotate({ description: '\nPossible values:\n* **Success**\n* **Failure**\n* **Partial**' })
  .annotate({ identifier: 'Result' })

export type Result = Schema.Schema.Type<typeof ResultSchema>

export const ErrorConditionSchema = Schema.Literals([
  'Aborted',
  'Busy',
  'Cancel',
  'DeviceOut',
  'InsertedCard',
  'InProgress',
  'LoggedOut',
  'MessageFormat',
  'NotAllowed',
  'NotFound',
  'PaymentRestriction',
  'Refusal',
  'UnavailableDevice',
  'UnavailableService',
  'InvalidCard',
  'UnreachableHost',
  'WrongPIN',
])
  .annotate({
    description:
      '\nPossible values:\n* **Aborted**\n* **Busy**\n* **Cancel**\n* **DeviceOut**\n* **InsertedCard**\n* **InProgress**\n* **LoggedOut**\n* **MessageFormat**\n* **NotAllowed**\n* **NotFound**\n* **PaymentRestriction**\n* **Refusal**\n* **UnavailableDevice**\n* **UnavailableService**\n* **InvalidCard**\n* **UnreachableHost**\n* **WrongPIN**',
  })
  .annotate({ identifier: 'ErrorCondition' })

export type ErrorCondition = Schema.Schema.Type<typeof ErrorConditionSchema>

export const GlobalStatusSchema = Schema.Literals(['OK', 'Busy', 'Maintenance', 'Unreachable'])
  .annotate({
    description: '\nPossible values:\n* **OK**\n* **Busy**\n* **Maintenance**\n* **Unreachable**',
  })
  .annotate({ identifier: 'GlobalStatus' })

export type GlobalStatus = Schema.Schema.Type<typeof GlobalStatusSchema>

export const PrinterStatusSchema = Schema.Literals([
  'OK',
  'PaperLow',
  'NoPaper',
  'PaperJam',
  'OutOfOrder',
])
  .annotate({
    description:
      'Indicates if the printer is working and usable.\nPossible values:\n* **OK**\n* **PaperLow**\n* **NoPaper**\n* **PaperJam**\n* **OutOfOrder**',
  })
  .annotate({ identifier: 'PrinterStatus' })

export type PrinterStatus = Schema.Schema.Type<typeof PrinterStatusSchema>

export const DeviceSchema = Schema.Literals([
  'CashierDisplay',
  'CustomerDisplay',
  'CashierInput',
  'CustomerInput',
])
  .annotate({
    description:
      '\nPossible values:\n* **CashierDisplay**\n* **CustomerDisplay**\n* **CashierInput**\n* **CustomerInput**',
  })
  .annotate({ identifier: 'Device' })

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const InfoQualifySchema = Schema.Literals([
  'Status',
  'Error',
  'Display',
  'Sound',
  'Input',
  'POIReplication',
  'CustomerAssistance',
  'Receipt',
  'Document',
  'Voucher',
])
  .annotate({
    description:
      '\nPossible values:\n* **Status**\n* **Error**\n* **Display**\n* **Sound**\n* **Input**\n* **POIReplication**\n* **CustomerAssistance**\n* **Receipt**\n* **Document**\n* **Voucher**',
  })
  .annotate({ identifier: 'InfoQualify' })

export type InfoQualify = Schema.Schema.Type<typeof InfoQualifySchema>

export const OutputFormatSchema = Schema.Literals(['MessageRef', 'Text', 'XHTML', 'BarCode'])
  .annotate({
    description:
      'Format of the content to display or print. Display or print device function.\nPossible values:\n* **MessageRef**\n* **Text**\n* **XHTML**\n* **BarCode**',
  })
  .annotate({ identifier: 'OutputFormat' })

export type OutputFormat = Schema.Schema.Type<typeof OutputFormatSchema>

export const CharacterWidthSchema = Schema.Literals(['SingleWidth', 'DoubleWidth'])
  .annotate({ description: '\nPossible values:\n* **SingleWidth**\n* **DoubleWidth**' })
  .annotate({ identifier: 'CharacterWidth' })

export type CharacterWidth = Schema.Schema.Type<typeof CharacterWidthSchema>

export const CharacterHeightSchema = Schema.Literals(['SingleHeight', 'DoubleHeight', 'HalfHeight'])
  .annotate({
    description: '\nPossible values:\n* **SingleHeight**\n* **DoubleHeight**\n* **HalfHeight**',
  })
  .annotate({ identifier: 'CharacterHeight' })

export type CharacterHeight = Schema.Schema.Type<typeof CharacterHeightSchema>

export const CharacterStyleSchema = Schema.Literals(['Normal', 'Bold', 'Italic', 'Underline'])
  .annotate({
    description: '\nPossible values:\n* **Normal**\n* **Bold**\n* **Italic**\n* **Underline**',
  })
  .annotate({ identifier: 'CharacterStyle' })

export type CharacterStyle = Schema.Schema.Type<typeof CharacterStyleSchema>

export const AlignmentSchema = Schema.Literals(['Left', 'Right', 'Centred', 'Justified'])
  .annotate({
    description: '\nPossible values:\n* **Left**\n* **Right**\n* **Centred**\n* **Justified**',
  })
  .annotate({ identifier: 'Alignment' })

export type Alignment = Schema.Schema.Type<typeof AlignmentSchema>

export const MenuEntryTagSchema = Schema.Literals([
  'Selectable',
  'NonSelectable',
  'SubMenu',
  'NonSelectableSubMenu',
])
  .annotate({
    description:
      'Characteristics related to the selection of a menu entry.\nPossible values:\n* **Selectable**\n* **NonSelectable**\n* **SubMenu**\n* **NonSelectableSubMenu**',
  })
  .annotate({ identifier: 'MenuEntryTag' })

export type MenuEntryTag = Schema.Schema.Type<typeof MenuEntryTagSchema>

export const TransactionActionSchema = Schema.Literals(['StartTransaction', 'AbortTransaction'])
  .annotate({
    description:
      'Action to realise on a transaction. In an `EnableService` request message:\n  - Starts a transaction by a swipe-ahead mechanism, with the services which are enabled.\n  - Aborts a swipe-ahead transaction or started by a `CardAcquisition`, and not followed by a service request from the Sale System to complete the transaction.\nPossible values:\n* **StartTransaction**\n* **AbortTransaction**',
  })
  .annotate({ identifier: 'TransactionAction' })

export type TransactionAction = Schema.Schema.Type<typeof TransactionActionSchema>

export const ServicesEnabledSchema = Schema.Array(
  Schema.Literals(['CardAcquisition', 'Payment', 'Loyalty']),
)
  .annotate({
    description:
      'Services which are enabled before the start-up of a transaction.\nMandatory if `TransactionAction` is `StartTransaction`, absent if not.\nPossible values:\n* **CardAcquisition**\n* **Loyalty**\n* **Payment**',
  })
  .annotate({ identifier: 'ServicesEnabled' })

export type ServicesEnabled = Schema.Schema.Type<typeof ServicesEnabledSchema>

export const PaymentTypeSchema = Schema.Literals([
  'Normal',
  'Refund',
  'OneTimeReservation',
  'FirstReservation',
  'UpdateReservation',
  'Completion',
  'CashAdvance',
  'CashDeposit',
  'Recurring',
  'Instalment',
  'IssuerInstalment',
  'PaidOut',
])
  .annotate({
    description:
      '\nPossible values:\n* **Normal**\n* **Refund**\n* **OneTimeReservation**\n* **FirstReservation**\n* **UpdateReservation**\n* **Completion**\n* **CashAdvance**\n* **CashDeposit**\n* **Recurring**\n* **Instalment**\n* **IssuerInstalment**\n* **PaidOut**',
  })
  .annotate({ identifier: 'PaymentType' })

export type PaymentType = Schema.Schema.Type<typeof PaymentTypeSchema>

export const PaymentInstrumentTypeSchema = Schema.Literals([
  'Card',
  'Check',
  'Mobile',
  'StoredValue',
  'Cash',
])
  .annotate({
    description:
      '\nPossible values:\n* **Card**\n* **Check**\n* **Mobile**\n* **StoredValue**\n* **Cash**',
  })
  .annotate({ identifier: 'PaymentInstrumentType' })

export type PaymentInstrumentType = Schema.Schema.Type<typeof PaymentInstrumentTypeSchema>

export const TypeCodeSchema = Schema.Literals(['Personal', 'Company'])
  .annotate({ description: '\nPossible values:\n* **Personal**\n* **Company**' })
  .annotate({ identifier: 'TypeCode' })

export type TypeCode = Schema.Schema.Type<typeof TypeCodeSchema>

export const StoredValueAccountTypeSchema = Schema.Literals(['GiftCard', 'PhoneCard', 'Other'])
  .annotate({ description: '\nPossible values:\n* **GiftCard**\n* **PhoneCard**\n* **Other**' })
  .annotate({ identifier: 'StoredValueAccountType' })

export type StoredValueAccountType = Schema.Schema.Type<typeof StoredValueAccountTypeSchema>

export const IdentificationTypeSchema = Schema.Literals([
  'PAN',
  'ISOTrack2',
  'BarCode',
  'AccountNumber',
  'PhoneNumber',
])
  .annotate({
    description:
      '\nPossible values:\n* **PAN**\n* **ISOTrack2**\n* **BarCode**\n* **AccountNumber**\n* **PhoneNumber**',
  })
  .annotate({ identifier: 'IdentificationType' })

export type IdentificationType = Schema.Schema.Type<typeof IdentificationTypeSchema>

export const IdentificationSupportSchema = Schema.Literals([
  'NoCard',
  'LoyaltyCard',
  'HybridCard',
  'LinkedCard',
])
  .annotate({
    description:
      'Support of the loyalty account identification. Allows knowing where and how you have found the loyalty account identification.\nPossible values:\n* **NoCard**\n* **LoyaltyCard**\n* **HybridCard**\n* **LinkedCard**',
  })
  .annotate({ identifier: 'IdentificationSupport' })

export type IdentificationSupport = Schema.Schema.Type<typeof IdentificationSupportSchema>

export const InstalmentTypeSchema = Schema.Literals([
  'DeferredInstalments',
  'EqualInstalments',
  'InequalInstalments',
])
  .annotate({
    description:
      'Type of instalment transaction. For requesting an instalment payment transaction.\nPossible values:\n* **DeferredInstalments**\n* **EqualInstalments**\n* **InequalInstalments**',
  })
  .annotate({ identifier: 'InstalmentType' })

export type InstalmentType = Schema.Schema.Type<typeof InstalmentTypeSchema>

export const PeriodUnitSchema = Schema.Literals(['Daily', 'Weekly', 'Monthly', 'Annual'])
  .annotate({
    description:
      'Type of instalment transaction.\nPossible values:\n* **Daily**\n* **Weekly**\n* **Monthly**\n* **Annual**',
  })
  .annotate({ identifier: 'PeriodUnit' })

export type PeriodUnit = Schema.Schema.Type<typeof PeriodUnitSchema>

export const LoyaltyHandlingSchema = Schema.Literals([
  'Forbidden',
  'Processed',
  'Allowed',
  'Proposed',
  'Required',
])
  .annotate({
    description:
      '\nPossible values:\n* **Forbidden**\n* **Processed**\n* **Allowed**\n* **Proposed**\n* **Required**',
  })
  .annotate({ identifier: 'LoyaltyHandling' })

export type LoyaltyHandling = Schema.Schema.Type<typeof LoyaltyHandlingSchema>

export const ForceEntryModeSchema = Schema.Array(
  Schema.Literals([
    'RFID',
    'Keyed',
    'Manual',
    'File',
    'Scanned',
    'MagStripe',
    'ICC',
    'SynchronousICC',
    'Tapped',
    'Contactless',
    'CheckReader',
  ]),
).annotate({ identifier: 'ForceEntryMode' })

export type ForceEntryMode = Schema.Schema.Type<typeof ForceEntryModeSchema>

export const DocumentQualifierSchema = Schema.Literals([
  'SaleReceipt',
  'CashierReceipt',
  'CustomerReceipt',
  'Document',
  'Voucher',
  'Journal',
])
  .annotate({
    description:
      '\nPossible values:\n* **SaleReceipt**\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Voucher**\n* **Journal**',
  })
  .annotate({ identifier: 'DocumentQualifier' })

export type DocumentQualifier = Schema.Schema.Type<typeof DocumentQualifierSchema>

export const AuthenticationMethodSchema = Schema.Array(
  Schema.Literals([
    'Bypass',
    'ManualVerification',
    'MerchantAuthentication',
    'OfflinePIN',
    'OnlinePIN',
    'PaperSignature',
    'SecuredChannel',
    'SecureCertificate',
    'SecureNoCertificate',
    'SignatureCapture',
    'UnknownMethod',
  ]),
)
  .annotate({
    description:
      'Method for customer authentication. Allows the Sale System informed about customer authentication for the payment transaction.\nPossible values:\n* **Bypass**\n* **ManualVerification**\n* **MerchantAuthentication**\n* **OfflinePIN**\n* **OnlinePIN**\n* **PaperSignature**\n* **SecureCertificate**\n* **SecureNoCertificate**\n* **SecuredChannel**\n* **SignatureCapture**\n* **UnknownMethod**',
  })
  .annotate({ identifier: 'AuthenticationMethod' })

export type AuthenticationMethod = Schema.Schema.Type<typeof AuthenticationMethodSchema>

export const StoredValueTransactionTypeSchema = Schema.Literals([
  'Reserve',
  'Activate',
  'Load',
  'Unload',
  'Reverse',
  'Duplicate',
])
  .annotate({
    description:
      '\nPossible values:\n* **Reserve**\n* **Activate**\n* **Load**\n* **Unload**\n* **Reverse**\n* **Duplicate**',
  })
  .annotate({ identifier: 'StoredValueTransactionType' })

export type StoredValueTransactionType = Schema.Schema.Type<typeof StoredValueTransactionTypeSchema>

export const ReversalReasonSchema = Schema.Literals([
  'CustCancel',
  'MerchantCancel',
  'Malfunction',
  'Unable2Compl',
])
  .annotate({
    description:
      'Reason of the payment or loyalty reversal.\nPossible values:\n* **CustCancel**\n* **MerchantCancel**\n* **Malfunction**\n* **Unable2Compl**',
  })
  .annotate({ identifier: 'ReversalReason' })

export type ReversalReason = Schema.Schema.Type<typeof ReversalReasonSchema>

export const ReconciliationTypeSchema = Schema.Literals([
  'SaleReconciliation',
  'AcquirerSynchronisation',
  'AcquirerReconciliation',
  'PreviousReconciliation',
])
  .annotate({
    description:
      '\nPossible values:\n* **SaleReconciliation**\n* **AcquirerSynchronisation**\n* **AcquirerReconciliation**\n* **PreviousReconciliation**',
  })
  .annotate({ identifier: 'ReconciliationType' })

export type ReconciliationType = Schema.Schema.Type<typeof ReconciliationTypeSchema>

export const TransactionTypeSchema = Schema.Literals([
  'Debit',
  'Credit',
  'ReverseDebit',
  'ReverseCredit',
  'OneTimeReservation',
  'CompletedDeffered',
  'FirstReservation',
  'UpdateReservation',
  'CompletedReservation',
  'CashAdvance',
  'IssuerInstalment',
  'Declined',
  'Failed',
  'Award',
  'ReverseAward',
  'Redemption',
  'ReverseRedemption',
  'Rebate',
  'ReverseRebate',
])
  .annotate({
    description:
      '\nPossible values:\n* **Debit**\n* **Credit**\n* **ReverseDebit**\n* **ReverseCredit**\n* **OneTimeReservation**\n* **CompletedDeffered**\n* **FirstReservation**\n* **UpdateReservation**\n* **CompletedReservation**\n* **CashAdvance**\n* **IssuerInstalment**\n* **Declined**\n* **Failed**\n* **Award**\n* **ReverseAward**\n* **Redemption**\n* **ReverseRedemption**\n* **Rebate**\n* **ReverseRebate**',
  })
  .annotate({ identifier: 'TransactionType' })

export type TransactionType = Schema.Schema.Type<typeof TransactionTypeSchema>

export const TotalDetailsSchema = Schema.Array(
  Schema.Literals(['POIID', 'SaleID', 'OperatorID', 'ShiftNumber', 'TotalsGroupID']),
)
  .annotate({
    description:
      'Indicates the hierarchical structure of the reconciliation result of the Sale to POI reconciliation.\nRequired to present totals per value of element included in this cluster (POI Terminal, Sale Terminal, Cashier, Shift, TotalsGroupID).\nPossible values:\n* **OperatorID**\n* **POIID**\n* **SaleID**\n* **ShiftNumber**\n* **TotalsGroupID**',
  })
  .annotate({ identifier: 'TotalDetails' })

export type TotalDetails = Schema.Schema.Type<typeof TotalDetailsSchema>

export const AccountTypeSchema = Schema.Literals([
  'Default',
  'Savings',
  'Checking',
  'CreditCard',
  'Universal',
  'Investment',
  'CardTotals',
  'EpurseCard',
])
  .annotate({
    description:
      'Type of cardholder account used for the transaction. Allows a cardholder to select the type of account used for the transaction.\nPossible values:\n* **Default**\n* **Savings**\n* **Checking**\n* **CreditCard**\n* **Universal**\n* **Investment**\n* **CardTotals**\n* **EpurseCard**',
  })
  .annotate({ identifier: 'AccountType' })

export type AccountType = Schema.Schema.Type<typeof AccountTypeSchema>

export const MessageCategorySchema = Schema.Literals([
  'Abort',
  'Admin',
  'BalanceInquiry',
  'CardAcquisition',
  'Diagnosis',
  'Display',
  'EnableService',
  'Event',
  'GetTotals',
  'Input',
  'InputUpdate',
  'Login',
  'Logout',
  'Loyalty',
  'Payment',
  'Print',
  'Reconciliation',
  'Reversal',
  'StoredValue',
  'TransactionStatus',
  'None',
])
  .annotate({
    description:
      '\nPossible values:\n* **Abort**\n* **Admin**\n* **BalanceInquiry**\n* **CardAcquisition**\n* **Diagnosis**\n* **Display**\n* **EnableService**\n* **Event**\n* **GetTotals**\n* **Input**\n* **InputUpdate**\n* **Login**\n* **Logout**\n* **Loyalty**\n* **Payment**\n* **Print**\n* **Reconciliation**\n* **Reversal**\n* **StoredValue**\n* **TransactionStatus**\n* **None**',
  })
  .annotate({ identifier: 'MessageCategory' })

export type MessageCategory = Schema.Schema.Type<typeof MessageCategorySchema>

export const MessageTypeSchema = Schema.Literals(['Request', 'Response', 'Notification'])
  .annotate({
    description: '\nPossible values:\n* **Request**\n* **Response**\n* **Notification**',
  })
  .annotate({ identifier: 'MessageType' })

export type MessageType = Schema.Schema.Type<typeof MessageTypeSchema>

export const MessageClassSchema = Schema.Literals(['Service', 'Device', 'Event'])
  .annotate({ description: '\nPossible values:\n* **Service**\n* **Device**\n* **Event**' })
  .annotate({ identifier: 'MessageClass' })

export type MessageClass = Schema.Schema.Type<typeof MessageClassSchema>

export const EventToNotifySchema = Schema.Literals([
  'BeginMaintenance',
  'EndMaintenance',
  'Shutdown',
  'Initialised',
  'OutOfOrder',
  'Completed',
  'Abort',
  'SaleWakeUp',
  'SaleAdmin',
  'CustomerLanguage',
  'KeyPressed',
  'SecurityAlarm',
  'StopAssistance',
  'CardInserted',
  'CardRemoved',
  'Reject',
  'UseAnotherCardForPreauth',
  'ScanBarcodeResult',
])
  .annotate({
    description:
      'Event the POI notifies to the Sale System.\nPossible values:\n* **BeginMaintenance**\n* **EndMaintenance**\n* **Shutdown**\n* **Initialised**\n* **OutOfOrder**\n* **Completed**\n* **Abort**\n* **SaleWakeUp**\n* **SaleAdmin**\n* **CustomerLanguage**\n* **KeyPressed**\n* **SecurityAlarm**\n* **StopAssistance**\n* **CardInserted**\n* **CardRemoved**\n* **Reject**\n* **UseAnotherCardForPreauth**\n* **ScanBarcodeResult**',
  })
  .annotate({ identifier: 'EventToNotify' })

export type EventToNotify = Schema.Schema.Type<typeof EventToNotifySchema>

export const InputCommandSchema = Schema.Literals([
  'GetAnyKey',
  'GetConfirmation',
  'SiteManager',
  'TextString',
  'DigitString',
  'DecimalString',
  'GetFunctionKey',
  'GetMenuEntry',
  'Password',
])
  .annotate({
    description:
      '\nPossible values:\n* **GetAnyKey**\n* **GetConfirmation**\n* **SiteManager**\n* **TextString**\n* **DigitString**\n* **DecimalString**\n* **GetFunctionKey**\n* **GetMenuEntry**\n* **Password**',
  })
  .annotate({ identifier: 'InputCommand' })

export type InputCommand = Schema.Schema.Type<typeof InputCommandSchema>

export const ResponseModeSchema = Schema.Literals([
  'NotRequired',
  'Immediate',
  'PrintEnd',
  'SoundEnd',
])
  .annotate({
    description:
      '\nPossible values:\n* **NotRequired**\n* **Immediate**\n* **PrintEnd**\n* **SoundEnd**',
  })
  .annotate({ identifier: 'ResponseMode' })

export type ResponseMode = Schema.Schema.Type<typeof ResponseModeSchema>

export const SaleToIssuerDataSchema = Schema.Struct({
  StatementReference: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Label to print on the bank statement.',
    }),
  ),
})
  .annotate({
    description:
      'Sale information intended for the Issuer.\nThe POI System receives this information and sends it to the Acquirer for the Issuer without any change.',
  })
  .annotate({ identifier: 'SaleToIssuerData' })

export type SaleToIssuerData = Schema.Schema.Type<typeof SaleToIssuerDataSchema>

export const TrackDataSchema = Schema.Struct({
  TrackNumb: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(3),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({ description: 'Card track number.' }),
  TrackFormat: Schema.optionalKey(
    TrackFormatSchema.annotate({
      description:
        'Card track format.\nPossible values:\n* **AAMVA**\n* **CMC-7**\n* **E-13B**\n* **ISO**\n* **JIS-I**\n* **JIS-II**',
    }),
  ),
  TrackValue: Schema.String.check(Schema.isPattern(/^.{1,104}$/)).annotate({
    description: 'Card track content.',
  }),
})
  .annotate({
    description:
      'Magnetic track or magnetic ink characters line.\nISO 7813 - ISO 4909.\nGeneric data structure for a card track, used when the magstripe card reader is located on the Sale Terminal, or for magstripe Card Reader device request. The data structure is also used to store the line at the bottom of a bank check.',
  })
  .annotate({ identifier: 'TrackData' })

export type TrackData = Schema.Schema.Type<typeof TrackDataSchema>

export const SensitiveCardDataSchema = Schema.Struct({
  PAN: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description: 'Primary Account Number.',
    }),
  ),
  CardSeqNumb: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description: 'Card Sequence Number.\nIf EntryMode is File, Keyed, or Manual.',
    }),
  ),
  ExpiryDate: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description: 'Date after which the card cannot be used.\nIf EntryMode is File.',
    }),
  ),
  TrackData: Schema.optionalKey(
    Schema.Array(TrackDataSchema).annotate({
      description:
        'Magnetic track or magnetic ink characters line.\nIf EntryMode is MagStripe or RFID .',
    }),
  ),
})
  .annotate({
    description:
      'This data structure could be CMS protected (EnvelopedData). In this case the data structure SensitiveCardData is replaced by the data structure ProtectedCardData of type ContentInformationType.\nWhen this data is protected, the exact content is unknown by the Sale System, and might include\nall the information which are required by an external backup POI Server to make a batch payment\ntransaction in case of problem with the POI System.\nSensitive information related to the payment card, entered or read\nby the Sale System.',
  })
  .annotate({ identifier: 'SensitiveCardData' })

export type SensitiveCardData = Schema.Schema.Type<typeof SensitiveCardDataSchema>

export const PaymentTokenSchema = Schema.Struct({
  TokenRequestedType: TokenRequestedTypeSchema.annotate({
    description:
      'Type of token replacing the PAN of a payment card to identify the payment\n mean of the customer. It allows, for a merchant, to use a token for a transaction\n only or for a longer period.\nPossible values:\n* **Customer**\n* **Transaction**',
  }),
  TokenValue: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description:
      'Payment token replacing the PAN of the payment card to identify the payment\n mean of the customer.',
  }),
  ExpiryDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiry date and time. Limits the validity of a payment token.' }),
  ),
})
  .annotate({
    description:
      'Surrogate of the PAN (Primary Account Number) of the payment card to\n identify the payment mean of the customer. It allows, for a merchant, to identify\n the customer.',
  })
  .annotate({ identifier: 'PaymentToken' })

export type PaymentToken = Schema.Schema.Type<typeof PaymentTokenSchema>

export const CardDataSchema = Schema.Struct({
  PaymentBrand: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Type of payment card.\nIf card PAN is readable.\nIndicates the card used to pay in the PaymentResponse. Sent in the CardAcquisitionResponse, to leave the Cashier to choose between several applications in a smartcard, or several brand in a co-branded card. In this case, the CardAcquisitionRequest.ForceCustomerSelectionFlag must contain the value False. Brands are part of the POI and Sale Systems configurations.',
    }),
  ),
  MaskedPan: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Masked Primary Account Number\nPart of the PAN is replaced by a string of * characters, to identify a customer account or relationship. Presence of this data element, which replace the PAN when SensitiveCardData is protected and replaced by ProtectedCardData. Alternatively the MaskedPAN can be used as a token to identify a customer.',
    }),
  ),
  PaymentAccountRef: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Reference of the PAN, which identifies the PAN or the card uniquely, named also PAR (Payment Account Reference). This reference may be defined by the card issuer or by a token service provider under the control of the card issuer, and cannot be used for a payment transaction.',
    }),
  ),
  EntryMode: Schema.optionalKey(
    EntryModeSchema.annotate({
      description:
        'Entry mode of the payment instrument information. In the Payment, Loyalty or StoredValue Request messages, it informs the POI System the entry mode of the payment instrument information when read by the Sale Terminal. In the Payment, Loyalty or StoredValue Response messages, it informs the Sale System the entry mode of the payment instrument.\nPossible values:\n* **Contactless**\n* **File**\n* **ICC**\n* **Keyed**\n* **MagStripe**\n* **Manual**\n* **Mobile**\n* **RFID**\n* **Scanned**\n* **SynchronousICC**\n* **Tapped**',
    }),
  ),
  CardCountryCode: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description: 'Country Code attached to the card (3 numerics).\nIf available in the card.',
    }),
  ),
  ProtectedCardData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Sensitive information related to the payment card, protected by CMS.\nSensitiveCardData protected by CMS EnvelopedData.',
    }),
  ),
  SensitiveCardData: Schema.optionalKey(
    SensitiveCardDataSchema.annotate({
      description:
        'Sensitive information related to the payment card, entered or read by the Sale System.\nIf structure non empty and unprotected.',
    }),
  ),
  PaymentToken: Schema.optionalKey(
    PaymentTokenSchema.annotate({
      description:
        'Surrogate of the PAN (Primary Account Number) of the payment card to identify the payment mean of the customer. It allows, for a merchant, to identify the customer.\nRestriction of product payable by a card.',
    }),
  ),
})
  .annotate({
    description:
      'Information related to the payment card used for the transaction.\nAllows acquisition of the card data by the Sale System before the Payment, CardAcquisition, or BalanceInquiry request to the POI. It can also be sent in the CardAcquisition response, to be processed by the Sale System.',
  })
  .annotate({ identifier: 'CardData' })

export type CardData = Schema.Schema.Type<typeof CardDataSchema>

export const TransactionIDTypeSchema = Schema.Struct({
  TransactionID: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description:
      'Unique identification of a transaction to identify the transaction on\nthe Sale System (e.g. ticket number), or the POI System.',
  }),
  TimeStamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'Date and time of a transaction for the Sale System, the POI System or the Acquirer.\n Ensures the uniqueness of a transaction and indicates the time when the event\n occurs in the EventNotification message.',
  }),
})
  .annotate({
    description: 'Identification of a transaction for the Sale System or the POI System.',
  })
  .annotate({ identifier: 'TransactionIDType' })

export type TransactionIDType = Schema.Schema.Type<typeof TransactionIDTypeSchema>

export const SaleTerminalDataSchema = Schema.Struct({
  TotalsGroupID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.{1,16}$/)).annotate({
      description:
        'Identification of a group of transactions on a POI Terminal, having the same Sale features.\nCould be used to group POI for reconciliation or other purpose defined by the Sale System. The default value is assigned by the Login Request.',
    }),
  ),
})
  .annotate({
    description:
      'Information related to the software and hardware features of the Sale Terminal.\nSent in the Login Request if a Sale Terminal is involved in the login. In other messages, sent when a logical device is out of order (SaleCapabilities) or when other data have changed or were missing in the Login.',
  })
  .annotate({ identifier: 'SaleTerminalData' })

export type SaleTerminalData = Schema.Schema.Type<typeof SaleTerminalDataSchema>

export const SaleDataSchema = Schema.Struct({
  OperatorID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Identification of the Cashier or Operator.',
    }),
  ),
  OperatorLanguage: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}$/)).annotate({
      description: 'Language of the Cashier or Operator.\nIf different from the Login.',
    }),
  ),
  ShiftNumber: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Shift number.\nIf different from the Login, see Login SaleData.',
    }),
  ),
  SaleTransactionID: TransactionIDTypeSchema.annotate({
    description: 'Identification of a Sale transaction.',
  }),
  SaleReferenceID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Identification of a Sale global transaction for a sequence of related POI transactions.\nIf payment reservation.',
    }),
  ),
  SaleTerminalData: Schema.optionalKey(
    SaleTerminalDataSchema.annotate({
      description:
        'Information related to the software and hardware features of the Sale Terminal.\nIf content is not empty.',
    }),
  ),
  TokenRequestedType: Schema.optionalKey(
    TokenRequestedTypeSchema.annotate({
      description:
        'Type of token replacing the PAN of a payment card to identify the payment\n mean of the customer. It allows, for a merchant, to use a token for a transaction\n only or for a longer period.\nPossible values:\n* **Customer**\n* **Transaction**',
    }),
  ),
  CustomerOrderID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Additional and optional identification of a customer order.',
    }),
  ),
  CustomerOrderReq: Schema.optionalKey(
    CustomerOrderReqSchema.annotate({
      description:
        'List of customer order open, closed or both to be sent in the response messages.\nPossible values:\n* **Both**\n* **Closed**\n* **Open**',
    }),
  ),
  SaleToPOIData: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Sale information intended for the POI.\nStored with the transaction.',
    }),
  ),
  SaleToAcquirerData: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Sale information intended for the Acquirer.\nSend to the Acquirer if present.',
    }),
  ),
  SaleToIssuerData: Schema.optionalKey(
    SaleToIssuerDataSchema.annotate({
      description: 'Sale information intended for the Issuer.\nSend to the Acquirer if present.',
    }),
  ),
})
  .annotate({
    description:
      'Data associated with the Sale System, with a particular value during the processing of the payment by the POI, including the cards acquisition.',
  })
  .annotate({ identifier: 'SaleData' })

export type SaleData = Schema.Schema.Type<typeof SaleDataSchema>

export const POIDataSchema = Schema.Struct({
  POITransactionID: TransactionIDTypeSchema.annotate({
    description: 'Unique identification of a POI transaction for a POI.',
  }),
  POIReconciliationID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description:
        'Identification of the reconciliation period between Sale and POI.\nIf Result is Success.',
    }),
  ),
})
  .annotate({
    description:
      'Data related to the POI System.\nIn the Message Response, identification of the POI transaction.',
  })
  .annotate({ identifier: 'POIData' })

export type POIData = Schema.Schema.Type<typeof POIDataSchema>

export const SaleSoftwareSchema = Schema.Struct({
  ManufacturerID: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description: 'Identification of the Manufacturer.',
  }),
  ApplicationName: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description: 'Name of the software product.',
  }),
  SoftwareVersion: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description: 'Version of the software product.',
  }),
  CertificationCode: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description: 'Certification code of the software which manages the Sale to POI protocol.',
  }),
})
  .annotate({
    description:
      'Information related to the software of the Sale System which manages the NEXO Sale to POI protocol.',
  })
  .annotate({ identifier: 'SaleSoftware' })

export type SaleSoftware = Schema.Schema.Type<typeof SaleSoftwareSchema>

export const POIStatusSchema = Schema.Struct({
  GlobalStatus: GlobalStatusSchema.annotate({
    description:
      'Global status of a POI Server or POI Terminal.\nPossible values:\n* **Busy**\n* **Maintenance**\n* **OK**\n* **Unreachable**',
  }),
  SecurityOKFlag: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the security module of the POI is working and usable.\nIf security module present.',
    }),
  ),
  PEDOKFlag: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the PED is working and usable.\nIf PED present.',
    }),
  ),
  CardReaderOKFlag: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the card readers are working and usable.\nIf card reader device present.',
    }),
  ),
  PrinterStatus: Schema.optionalKey(
    PrinterStatusSchema.annotate({
      description:
        'Possible values:\n* **NoPaper**\n* **OK**\n* **OutOfOrder**\n* **PaperJam**\n* **PaperLow**',
    }),
  ),
  CommunicationOKFlag: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the communication infrastructure is working and usable.\nIf communication infrastructure present.',
    }),
  ),
  FraudPreventionFlag: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates a suspicion of fraud by the POI System.\nCould be set to True by the POI system to notify to the Sale system and the Cashier that a suspicion of fraud had been detected on the POI as an unexpected reboot of the POI.',
    }),
  ),
})
  .annotate({
    description:
      'Indicate the availability of the POI Terminal components. The data element is absent if the component is not part of the POI Terminal.\nState of a POI Terminal.',
  })
  .annotate({ identifier: 'POIStatus' })

export type POIStatus = Schema.Schema.Type<typeof POIStatusSchema>

export const ResponseSchema = Schema.Struct({
  Result: ResultSchema.annotate({
    description:
      'Result of the processing of the message.\nPossible values:\n* **Failure**\n* **Partial**\n* **Success**',
  }),
  ErrorCondition: Schema.optionalKey(
    ErrorConditionSchema.annotate({
      description:
        'Condition that has produced an error on the processing of a message request.\nReturned if Result is not Success.\nPossible values:\n* **Aborted**\n* **Busy**\n* **Cancel**\n* **DeviceOut**\n* **InProgress**\n* **InsertedCard**\n* **InvalidCard**\n* **LoggedOut**\n* **MessageFormat**\n* **NotAllowed**\n* **NotFound**\n* **PaymentRestriction**\n* **Refusal**\n* **UnavailableDevice**\n* **UnavailableService**\n* **UnreachableHost**\n* **WrongPIN**',
    }),
  ),
  AdditionalResponse: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Additional information related to processing status of a message request.\nIf present, the POI logs it for further examination.',
    }),
  ),
})
  .annotate({
    description:
      'Result of a message request processing.\nIf Result is Success, `ErrorCondition` is absent or not used in the processing of the message. In the other cases, the `ErrorCondition` has to be present and can refine the processing of the message response. `AdditionalResponse` gives more information about the success or the failure of the message request processing, for logging without real time involvements.',
  })
  .annotate({ identifier: 'Response' })

export type Response = Schema.Schema.Type<typeof ResponseSchema>

export const POISoftwareSchema = Schema.Struct({
  ManufacturerID: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description:
      'Identification of the Manufacturer. Sent in the Login Request (Response) to identify the Sale System (POI System) manufacturer during the session.',
  }),
  ApplicationName: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description:
      'Name of the software product. Sent in the Login Request (Response) to identify the Sale System (POI System) product name during the session.',
  }),
  SoftwareVersion: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description:
      'Version of the software product. Sent in the Login Request (Response) to identify the version of the Sale System (POI System) product software during the session.',
  }),
  CertificationCode: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description:
      'Certification code of the software which manages the Sale to POI protocol. Sent in the Login Request (Response) to get the certification code of the Sale System (POI System) product software. This code can be a software checksum or any number associated with the software.',
  }),
})
  .annotate({
    description:
      'Information related to the software of the POI System which manages the Sale to POI protocol. In a session allows identifying the product features of a POI System.',
  })
  .annotate({ identifier: 'POISoftware' })

export type POISoftware = Schema.Schema.Type<typeof POISoftwareSchema>

export const POISystemDataSchema = Schema.Struct({
  DateTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'Date and Time. In the response, the POI System gives its date and time to the Sale System.',
  }),
  POISoftware: POISoftwareSchema,
  POIStatus: Schema.optionalKey(POIStatusSchema),
}).annotate({ identifier: 'POISystemData' })

export type POISystemData = Schema.Schema.Type<typeof POISystemDataSchema>

export const OutputTextSchema = Schema.Struct({
  Text: Schema.String.annotate({
    description: 'Content of text message to display, print or play.',
  }),
  CharacterSet: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Character height of the text string to display or print. Absence of this data element means the characters have normal height.',
    }),
  ),
  StartRow: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(500),
    ).annotate({ description: 'Row where the text string has to be displayed or printed.' }),
  ),
  StartColumn: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(500),
    ).annotate({ description: 'Column where the text string has to be displayed or printed.' }),
  ),
  CharacterWidth: Schema.optionalKey(
    CharacterWidthSchema.annotate({
      description:
        'Character width of the text string to display or print. Absence of this data element means the characters have normal width.\nPossible values:\n* **DoubleWidth**\n* **SingleWidth**',
    }),
  ),
  CharacterHeight: Schema.optionalKey(
    CharacterHeightSchema.annotate({
      description:
        'Character height of the text string to display or print. Absence of this data element means the characters have normal height.\nPossible values:\n* **DoubleHeight**\n* **HalfHeight**\n* **SingleHeight**',
    }),
  ),
  CharacterStyle: Schema.optionalKey(
    CharacterStyleSchema.annotate({
      description:
        'Typographic style of the sequence of characters to display or print. Absence of this data element means the characters have normal style.\nPossible values:\n* **Bold**\n* **Italic**\n* **Normal**\n* **Underline**',
    }),
  ),
  Alignment: Schema.optionalKey(
    AlignmentSchema.annotate({
      description:
        'Alignment of the text string on the display line or print line. Absence of this data element means the characters have normal alignment.\nPossible values:\n* **Centred**\n* **Justified**\n* **Left**\n* **Right**',
    }),
  ),
  EndOfLineFlag: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Indicates if the text is at the end of a line. Allows the display or the print of a new line and a carry-over return characters after the formatted text.',
  }),
})
  .annotate({
    description:
      'Content of text message to display or print.\nIt conveys information related to the content of the text message and its format. All the data elements related to the format of the text to display or print are parameters valid for the whole text content.',
  })
  .annotate({ identifier: 'OutputText' })

export type OutputText = Schema.Schema.Type<typeof OutputTextSchema>

export const PredefinedContentSchema = Schema.Struct({
  ReferenceID: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description: 'Identification of a predefined message to display or print.',
  }),
  Language: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}$/)).annotate({
      description: 'Identification of a language.',
    }),
  ),
})
  .annotate({
    description:
      'Reference of a predefined message to display or print.\nIt conveys information related to the predefined message.',
  })
  .annotate({ identifier: 'PredefinedContent' })

export type PredefinedContent = Schema.Schema.Type<typeof PredefinedContentSchema>

export const OutputBarcodeSchema = Schema.Struct({
  BarcodeValue: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description: 'Value with a Barcode coding. The barcode value to display or print.',
  }),
}).annotate({ identifier: 'OutputBarcode' })

export type OutputBarcode = Schema.Schema.Type<typeof OutputBarcodeSchema>

export const OutputContentSchema = Schema.Struct({
  OutputFormat: OutputFormatSchema.annotate({
    description:
      'Format of the content to display or print.\nPossible values:\n* **BarCode**\n* **MessageRef**\n* **Text**\n* **XHTML**',
  }),
  PredefinedContent: Schema.optionalKey(
    PredefinedContentSchema.annotate({
      description:
        'Reference of a predefined message to display or print.\nMandatory, if `OutputFormat` is MessageRef, not allowed otherwise.',
    }),
  ),
  OutputText: Schema.optionalKey(
    Schema.Array(OutputTextSchema).annotate({
      description:
        'Content of text message to display or print.\nMandatory, if `OutputFormat` is Text, not allowed otherwise. One instance of `OutputText` per shared format.',
    }),
  ),
  OutputXHTML: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.{0,262144}$/)).annotate({
      description:
        'XHTML document body containing the message to display or print.\nMandatory if `OutputFormat` is XHTML, not allowed otherwise.',
    }),
  ),
  OutputBarcode: Schema.optionalKey(
    OutputBarcodeSchema.annotate({
      description:
        'Barcode content to display or print.\nMandatory if `OutputFormat` is Barcode, not allowed otherwise.',
    }),
  ),
})
  .annotate({
    description:
      'Content to display or print.\nThis is a sequence of elements if they have different formats.',
  })
  .annotate({ identifier: 'OutputContent' })

export type OutputContent = Schema.Schema.Type<typeof OutputContentSchema>

export const MenuEntrySchema = Schema.Struct({
  MenuEntryTag: Schema.optionalKey(
    MenuEntryTagSchema.annotate({
      description:
        'Characteristics related to the selection of a menu entry.\nPossible values:\n* **NonSelectable**\n* **NonSelectableSubMenu**\n* **Selectable**\n* **SubMenu**',
    }),
  ),
  DefaultSelectedFlag: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Selection of a menu entry to be displayed. In Input request message, it allows selection of one or several menu entries before any user action.',
  }),
  OutputFormat: OutputFormatSchema.annotate({
    description: 'Possible values:\n* **BarCode**\n* **MessageRef**\n* **Text**\n* **XHTML**',
  }),
  PredefinedContent: Schema.optionalKey(PredefinedContentSchema),
  OutputText: Schema.optionalKey(
    Schema.Array(OutputTextSchema).annotate({
      description:
        'Content of text message to display or print. It conveys Information related to the content of the text message and its format. All the data elements related to the format of the text to display or print are parameters valid for the whole Text content.',
    }),
  ),
  OutputXHTML: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'XHTML document body containing the message to display or print.',
    }),
  ),
})
  .annotate({
    description:
      'An entry of the menu to present to the Cashier.\nIt conveys message text and parameters of the menu entry. This output data could be only provided for an input command, in order to choose an entry of the menu.',
  })
  .annotate({ identifier: 'MenuEntry' })

export type MenuEntry = Schema.Schema.Type<typeof MenuEntrySchema>

export const DisplayOutputSchema = Schema.Struct({
  ResponseRequiredFlag: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ description: 'Indicates if the message response is required.' }),
  MinimumDisplayTime: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(999),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Number of seconds the message has to be displayed.' }),
  Device: DeviceSchema.annotate({
    description:
      'Logical device located on a Sale Terminal or a POI Terminal, in terms of class of information to output (display, print, or store), or input (keyboard) for the Cashier or the Customer.\nPossible values:\n* **CashierDisplay**\n* **CashierInput**\n* **CustomerDisplay**\n* **CustomerInput**',
  }),
  InfoQualify: InfoQualifySchema.annotate({
    description:
      'Qualification of the information to sent to an output logical device, to display or print to the Cashier or the Customer. Allows the manager of the device, Sale or POI Terminal, to send the information to a particular physical device or to present the information accordingly.\nPossible values:\n* **CustomerAssistance**\n* **Display**\n* **Document**\n* **Error**\n* **Input**\n* **POIReplication**\n* **Receipt**\n* **Sound**\n* **Status**\n* **Voucher**',
  }),
  OutputContent: OutputContentSchema.annotate({ description: 'Content to display or print.' }),
  MenuEntry: Schema.optionalKey(
    Schema.Array(MenuEntrySchema).annotate({
      description:
        'An entry of the menu to present to the Cashier. It conveys the message text and parameters of the menu entry. This output data could be only provided for an input command, in order to choose an entryof the menu.',
    }),
  ),
  OutputSignature: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Vendor-specific signature of the text message to display or print.\nIf protection has to be provided to the vendor on the text to display or print.',
    }),
  ),
})
  .annotate({
    description:
      'Information to display and how to process it.\nContains a complete display operation for a Display or an Input Device type. For the Input Devices, Diagnosis and `EnableService`, `ResponseRequiredFlag`, and `MinimumDisplayTime` shall be absent.',
  })
  .annotate({ identifier: 'DisplayOutput' })

export type DisplayOutput = Schema.Schema.Type<typeof DisplayOutputSchema>

export const LoyaltyAccountIDSchema = Schema.Struct({
  EntryMode: EntryModeSchema.annotate({
    description:
      'Entry mode of the payment instrument information. In the Payment, Loyalty or StoredValue Request messages, it informs the POI System the entry mode of the payment instrument information when read by the Sale Terminal. In the Payment, Loyalty or StoredValue Response messages, it informs the Sale System the entry mode of the payment instrument.\nPossible values:\n* **Contactless**\n* **File**\n* **ICC**\n* **Keyed**\n* **MagStripe**\n* **Manual**\n* **Mobile**\n* **RFID**\n* **Scanned**\n* **SynchronousICC**\n* **Tapped**',
  }),
  IdentificationType: IdentificationTypeSchema.annotate({
    description:
      'Type of account identification. In a request message, it informs the POI System the type of the account or card identification, when provided by the Sale Terminal. (e.g. because the card information is a barcode read by the Cashier on a scanner device). In a response message, it informs the Sale System the type of the account or card identification.\nPossible values:\n* **AccountNumber**\n* **BarCode**\n* **ISOTrack2**\n* **PAN**\n* **PhoneNumber**',
  }),
  IdentificationSupport: Schema.optionalKey(
    IdentificationSupportSchema.annotate({
      description:
        'Support of the loyalty account identification. Allows knowing where and how you have found the loyalty account identification.\nPossible values:\n* **HybridCard**\n* **LinkedCard**\n* **LoyaltyCard**\n* **NoCard**',
    }),
  ),
  LoyaltyID: Schema.String.annotate({
    description: 'Loyalty account identification conforming to the IdentificationType.',
  }),
})
  .annotate({
    description:
      'Identification of a Loyalty account.\nIn the Payment Request message, it allows to identify the loyalty account by the Sale Terminal instead of the POI Terminal (e.g. because the account identification is a bar-code read by the Cashier on a scanner device).',
  })
  .annotate({ identifier: 'LoyaltyAccountID' })

export type LoyaltyAccountID = Schema.Schema.Type<typeof LoyaltyAccountIDSchema>

export const LoyaltyDataSchema = Schema.Struct({
  CardAcquisitionReference: Schema.optionalKey(
    TransactionIDTypeSchema.annotate({
      description:
        'Reference to the last CardAcquisition, to use the same card.\nIf the loyalty account ID comes from a previous CardAcquisition.',
    }),
  ),
  LoyaltyAccountID: Schema.optionalKey(
    LoyaltyAccountIDSchema.annotate({
      description:
        'Identification of a Loyalty account.\nIf loyalty identification of the loyalty account is realised by the Sale System.',
    }),
  ),
})
  .annotate({
    description:
      'In the Payment, Loyalty or Balance Inquiry Request message, it allows the Sale Terminal to send the identification of the loyalty account or an awarded amount or an amount to redeem to the loyalty account.\nData related to a Loyalty program or account.',
  })
  .annotate({ identifier: 'LoyaltyData' })

export type LoyaltyData = Schema.Schema.Type<typeof LoyaltyDataSchema>

export const CheckDataSchema = Schema.Struct({
  BankID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Identification of the bank.\nMandatory if TrackData absent.',
    }),
  ),
  AccountNumber: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Identification of the customer account.\nMandatory if TrackData absent.',
    }),
  ),
  CheckNumber: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Identification of the bank check.\nMandatory if TrackData absent.',
    }),
  ),
  TrackData: Schema.optionalKey(
    TrackDataSchema.annotate({
      description:
        'Magnetic track or magnetic ink characters line.\nMandatory if CheckNumber absent.',
    }),
  ),
  CheckCardNumber: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Check guarantee card number.\nIf provided by the customer.',
    }),
  ),
  TypeCode: Schema.optionalKey(
    TypeCodeSchema.annotate({
      description: 'Type of bank check.\nPossible values:\n* **Company**\n* **Personal**',
    }),
  ),
  Country: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
      description: 'Country of the bank check.\nAbsent if country of the Sale system.',
    }),
  ),
})
  .annotate({
    description:
      'Information related to the paper check used for the transaction.\nAllows the check information to be provided by the Sale System before requesting the payment, or stored by the Sale System after processing of the payment.',
  })
  .annotate({ identifier: 'CheckData' })

export type CheckData = Schema.Schema.Type<typeof CheckDataSchema>

export const SensitiveMobileDataSchema = Schema.Struct({
  MSISDN: Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
    description:
      'Mobile Subscriber Integrated Service Digital Network (i.e. mobile phone number of the SIM card). Country, National Destination Code, and Subscriber Number.',
  }),
  IMSI: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description:
        'International Mobile Subscriber Identity. Unique number associated with the mobile phone user, containing the Mobile Country Code (MCC), the Mobile Network Code (MNC), and the Mobile Identification Number (MSIN)',
    }),
  ),
  IMEI: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description:
        'International Mobile Equipment Identity. Unique number associated with the mobile phone device.',
    }),
  ),
}).annotate({ identifier: 'SensitiveMobileData' })

export type SensitiveMobileData = Schema.Schema.Type<typeof SensitiveMobileDataSchema>

export const UTMCoordinatesSchema = Schema.Struct({
  UTMZone: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description:
      'UTM grid zone combination of the longitude zone (1 to 60) and the latitude band (C to X, excluding I and O).',
  }),
  UTMEastward: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description: 'X-coordinate of the Universal Transverse Mercator coordinate system.',
  }),
  UTMNorthward: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description: 'Y-coordinate of the Universal Transverse Mercator coordinate system.',
  }),
}).annotate({ identifier: 'UTMCoordinates' })

export type UTMCoordinates = Schema.Schema.Type<typeof UTMCoordinatesSchema>

export const GeographicCoordinatesSchema = Schema.Struct({
  Latitude: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description: 'Angular distance of a location on the earth south or north of the equator.',
  }),
  Longitude: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description:
      'Angular measurement of the distance of a location on the earth east or west of the Greenwich observatory.',
  }),
}).annotate({ identifier: 'GeographicCoordinates' })

export type GeographicCoordinates = Schema.Schema.Type<typeof GeographicCoordinatesSchema>

export const GeolocationSchema = Schema.Struct({
  GeographicCoordinates: Schema.optionalKey(GeographicCoordinatesSchema),
  UTMCoordinates: Schema.optionalKey(UTMCoordinatesSchema),
}).annotate({ identifier: 'Geolocation' })

export type Geolocation = Schema.Schema.Type<typeof GeolocationSchema>

export const MobileDataSchema = Schema.Struct({
  MobileCountryCode: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description: 'Identifies the country of a mobile phone operator.\nIf data available.',
    }),
  ),
  MobileNetworkCode: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description: 'Identifies the mobile phone operator inside a country.\nIf data available.',
    }),
  ),
  MaskedMSISDN: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description:
        'Masked Mobile Subscriber Integrated Service Digital Network.\nIf data available.',
    }),
  ),
  Geolocation: Schema.optionalKey(
    GeolocationSchema.annotate({
      description:
        'Geographic location specified by geographic or UTM coordinates.\nIf data available.',
    }),
  ),
  ProtectedMobileData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Sensitive information related to the mobile phone, protected by CMS.\nSensitiveMobileData.',
    }),
  ),
  SensitiveMobileData: Schema.optionalKey(
    SensitiveMobileDataSchema.annotate({
      description:
        'Sensitive information related to the mobile phone.\nIf unprotected mobile data.',
    }),
  ),
})
  .annotate({
    description:
      'Mobile phone is used as a payment instrument for the transaction.\nInformation related to the mobile for the payment transaction.',
  })
  .annotate({ identifier: 'MobileData' })

export type MobileData = Schema.Schema.Type<typeof MobileDataSchema>

export const InstalmentSchema = Schema.Struct({
  InstalmentType: Schema.optionalKey(
    InstalmentTypeSchema.annotate({
      description:
        'Type of instalment transaction. For requesting an instalment payment transaction.\nPossible values:\n* **DeferredInstalments**\n* **EqualInstalments**\n* **InequalInstalments**',
    }),
  ),
  SequenceNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Sequence number of the instalment. For an instalment payment transaction, number of the payment, from 1 to TotalNbOfPayments.',
    }),
  ),
  PlanID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Identification of an instalment plan.',
    }),
  ),
  Period: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Period of time with defined unit of time. A period between 2 payment instalments.',
    }),
  ),
  PeriodUnit: Schema.optionalKey(
    PeriodUnitSchema.annotate({
      description:
        'Type of instalment transaction.\nPossible values:\n* **Annual**\n* **Daily**\n* **Monthly**\n* **Weekly**',
    }),
  ),
  FirstPaymentDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'First date of a payment. For instalment, the date of the first payments, if not immediate.',
    }),
  ),
  TotalNbOfPayments: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of payments. For instalment, the number of payments, including the first one.',
    }),
  ),
  CumulativeAmount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({
      description: 'Sum of a collection of amounts. Total amount of the payment instalments.',
    }),
  ),
  FirstAmount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({ description: 'First amount of the payment instalments.' }),
  ),
  Charges: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({
      description: 'Charges related to a transaction. Charge related to the payment instalments.',
    }),
  ),
}).annotate({ identifier: 'Instalment' })

export type Instalment = Schema.Schema.Type<typeof InstalmentSchema>

export const StoredValueAccountIDSchema = Schema.Struct({
  StoredValueAccountType: StoredValueAccountTypeSchema.annotate({
    description:
      'Type of stored value account. Allows the distinction of the stored value instrument to access the stored value account.\nPossible values:\n* **GiftCard**\n* **Other**\n* **PhoneCard**',
  }),
  StoredValueProvider: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Identification of the provider of the stored value account load/reload. When the ProductCode is not sufficient to identify the provider host which delivers the load or reload of the stored value account (for example if it contains the identification of the application.)',
    }),
  ),
  OwnerName: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Name of the owner of a stored value account.',
    }),
  ),
  ExpiryDate: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description:
        'Date after which the card cannot be used. If EMV expiry date is present, it overrides Track2 information. Format is MMYY.',
    }),
  ),
  EntryMode: EntryModeSchema.annotate({
    description:
      'Entry mode of the payment instrument information. In the Payment, Loyalty, or StoredValue Request messages, it informs the POI System the entry mode of the payment instrument information when read by the Sale Terminal. (e.g. because the payment instrument information are a barcode read by the Cashier on a scanner device).\nPossible values:\n* **Contactless**\n* **File**\n* **ICC**\n* **Keyed**\n* **MagStripe**\n* **Manual**\n* **Mobile**\n* **RFID**\n* **Scanned**\n* **SynchronousICC**\n* **Tapped**',
  }),
  IdentificationType: IdentificationTypeSchema.annotate({
    description:
      'Type of account identification. In a request message, it informs the POI System the type of the account or card identification, when provided by the Sale Terminal. (e.g. because the card information is a barcode read by the Cashier on a scanner device). In a response message, it informs the Sale System the type of the account or card identification.\nPossible values:\n* **AccountNumber**\n* **BarCode**\n* **ISOTrack2**\n* **PAN**\n* **PhoneNumber**',
  }),
  StoredValueID: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description:
      'Stored value account identification. The identification of the stored value account conforming to the IdentificationType.',
  }),
})
  .annotate({
    description:
      'Identification of the stored value account or the stored value card and the associated product sold by the Sale System for stored value requests.',
  })
  .annotate({ identifier: 'StoredValueAccountID' })

export type StoredValueAccountID = Schema.Schema.Type<typeof StoredValueAccountIDSchema>

export const PaymentInstrumentDataSchema = Schema.Struct({
  PaymentInstrumentType: PaymentInstrumentTypeSchema.annotate({
    description:
      'Type of payment instrument.\nPossible values:\n* **Card**\n* **Cash**\n* **Check**\n* **Mobile**\n* **StoredValue**',
  }),
  ProtectedCardData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Sensitive information related to the payment card, protected by CMS.\nSensitiveCardData protected by CMS EnvelopedData.',
    }),
  ),
  CardData: Schema.optionalKey(
    CardDataSchema.annotate({
      description:
        'Information related to the payment card used for the transaction.\nIf PaymentInstrumentType is Card.',
    }),
  ),
  CheckData: Schema.optionalKey(
    CheckDataSchema.annotate({
      description:
        'Information related to the paper check used for the transaction.\nIf PaymentInstrumentType is Check.',
    }),
  ),
  MobileData: Schema.optionalKey(
    MobileDataSchema.annotate({
      description:
        'Information related to the mobile for the payment transaction.\nIf PaymentInstrumentType is Mobile.',
    }),
  ),
  StoredValueAccountID: Schema.optionalKey(StoredValueAccountIDSchema),
})
  .annotate({
    description:
      'Data related to the instrument of payment for the transaction.\nSent in the result of the payment transaction. For a card, it could also be sent in the `CardAcquisition` response, to be processed by the Sale System.',
  })
  .annotate({ identifier: 'PaymentInstrumentData' })

export type PaymentInstrumentData = Schema.Schema.Type<typeof PaymentInstrumentDataSchema>

export const OriginalPOITransactionSchema = Schema.Struct({
  SaleID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Identification of a Sale System for the NEXO SaletoPOI protocol.',
    }),
  ),
  POIID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Identification of a payment terminal for the NEXO SaletoPOI protocol.\nIf original transaction is coming from another POI.',
    }),
  ),
  POITransactionID: Schema.optionalKey(
    TransactionIDTypeSchema.annotate({
      description:
        'Unique identification of a POI transaction for a POI.\nAbsent if SaleReferenceID is sufficient to identify the transaction.',
    }),
  ),
  ReuseCardDataFlag: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
    { description: 'Indicates if the card data has to be retrieved from a previous transaction.' },
  ),
  ApprovalCode: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Code assigned to a transaction approval by the Acquirer.\nIf referral.',
    }),
  ),
  AcquirerID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description: 'Identification of the Acquirer.\nRestrict to the Acquirer if present.',
    }),
  ),
  AmountValue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({ description: 'Value of an amount.' }),
  ),
  HostTransactionID: Schema.optionalKey(
    TransactionIDTypeSchema.annotate({
      description:
        'Identification of the transaction by the host in charge of the stored value transaction.\nIf POITransactionID not present.',
    }),
  ),
})
  .annotate({
    description:
      'Identification of a previous POI transaction.\nIn the Payment Request message, it allows using the card of a previous CardAcquisition or Payment request.',
  })
  .annotate({ identifier: 'OriginalPOITransaction' })

export type OriginalPOITransaction = Schema.Schema.Type<typeof OriginalPOITransactionSchema>

export const TransactionConditionsSchema = Schema.Struct({
  AllowedPaymentBrand: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
        description:
          'Payment brands accepted for this transaction.\nCard payment brands allowed by the Sale System for the payment transaction.\nRestrict brand if data sent.',
      }),
    ).annotate({
      description:
        'Payment brands accepted for this transaction.\nCard payment brands allowed by the Sale System for the payment transaction.\nRestrict brand if data sent.',
    }),
  ),
  AcquirerID: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
        description: 'Identification of the Acquirer.\nRestrict to these Acquirer if present.',
      }),
    ).annotate({
      description: 'Identification of the Acquirer.\nRestrict to these Acquirer if present.',
    }),
  ),
  DebitPreferredFlag: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The preferred type of payment is a debit transaction rather than a credit transaction.',
    }),
  ),
  AllowedLoyaltyBrand: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
        description:
          'Loyalty brands or programs allowed by the Sale System for the loyalty transaction.\nRestrict brand if data sent.',
      }),
    ).annotate({
      description:
        'Loyalty brands or programs allowed by the Sale System for the loyalty transaction.\nRestrict brand if data sent.',
    }),
  ),
  LoyaltyHandling: Schema.optionalKey(
    LoyaltyHandlingSchema.annotate({
      description:
        'Type of Loyalty processing requested by the Sale System.\nPossible values:\n* **Allowed**\n* **Forbidden**\n* **Processed**\n* **Proposed**\n* **Required**',
    }),
  ),
  CustomerLanguage: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}$/)).annotate({
      description:
        'The language used on the terminal screen or in text printed by the terminal.\nTypical use case is setting the language on unattended terminals. Format: two-character [ISO 639:2023](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
    }),
  ),
  ForceOnlineFlag: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Indicates if the Cashier requires POI forces online access to the Acquirer.\nGo online if data sent.',
  }),
  ForceEntryMode: Schema.optionalKey(
    ForceEntryModeSchema.annotate({
      description:
        'Payment instrument entry mode requested by the Sale System.\nRestrict entry mode if sent.\nPossible values:\n* **CheckReader**\n* **Contactless**\n* **File**\n* **ICC**\n* **Keyed**\n* **MagStripe**\n* **Manual**\n* **RFID**\n* **Scanned**\n* **SynchronousICC**\n* **Tapped**',
    }),
  ),
  MerchantCategoryCode: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.{3,4}$/)).annotate({
      description:
        'The code which identifies the category of the transaction (MCC).\nThe payment implies a specific MCC.',
    }),
  ),
})
  .annotate({ description: 'Conditions on which the transaction must be processed.' })
  .annotate({ identifier: 'TransactionConditions' })

export type TransactionConditions = Schema.Schema.Type<typeof TransactionConditionsSchema>

export const PaymentDataSchema = Schema.Struct({
  PaymentType: Schema.optionalKey(
    PaymentTypeSchema.annotate({
      description:
        'Type of payment transaction. Elements requested by the Sale System that are related to the payment only.\nPossible values:\n* **CashAdvance**\n* **CashDeposit**\n* **Completion**\n* **FirstReservation**\n* **Instalment**\n* **IssuerInstalment**\n* **Normal**\n* **OneTimeReservation**\n* **PaidOut**\n* **Recurring**\n* **Refund**\n* **UpdateReservation**',
    }),
  ),
  SplitPaymentFlag: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        'Indicates if the payment of the Sale transaction is split. Allows the POI to decline payment means that cannot accept split payment.',
    },
  ),
  RequestedValidityDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'Requested validity date for the reservation. Allows a specific period for the reservation according to the need of the Merchant for the first reservation and the reservation updates as well.',
    }),
  ),
  CardAcquisitionReference: Schema.optionalKey(TransactionIDTypeSchema),
  Instalment: Schema.optionalKey(
    InstalmentSchema.annotate({
      description:
        'Information related an instalment transaction. To request an instalment to the issuer, or to make individual instalments of a payment transaction.',
    }),
  ),
  PaymentInstrumentData: Schema.optionalKey(PaymentInstrumentDataSchema),
}).annotate({ identifier: 'PaymentData' })

export type PaymentData = Schema.Schema.Type<typeof PaymentDataSchema>

export const AmountsReqSchema = Schema.Struct({
  Currency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
    description: 'Currency of a monetary amount.',
  }),
  RequestedAmount: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(99999999.999999),
  ).annotate({ description: 'Amount requested by the Sale for the payment.' }),
  CashBackAmount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({
      description: 'The cash-back part of the amount requested by the Sale for the payment.',
    }),
  ),
  TipAmount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({
      description:
        'Amount paid for a tip. Allow the printing of the tip on the receipt, and to qualify the tip part of the amount.',
    }),
  ),
  PaidAmount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({
      description:
        'Amount already paid in case of split payment. Depending on the context, a split payment is either a split amount, or a split basket (required by some payment means as fleet cards). The PaidAmount is present when the split payment is a split\n     of the amount. Split of the basket involves two Sale Transactions, and does not have to be recognised by\n     the POI.',
    }),
  ),
  MinimumAmountToDeliver: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({
      description:
        'Minimum amount the Sale System is allowed to deliver for this payment. For the OneTimeReservation, when the maximum amount is unknown, the Sale System indicates the minimum amount it allows.',
    }),
  ),
  MaximumCashBackAmount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({
      description:
        'Maximum amount which could be requested for cash-back to the Sale System. Allows the Cashier\n   to limit the amount value of cash-back to deliver to the Customer.',
    }),
  ),
  MinimumSplitAmount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({
      description:
        'Minimum amount of a split, which could be requested by a Customer.Allows the Merchant to limit the number of split requested by the Customer.',
    }),
  ),
})
  .annotate({ description: 'Various amounts related to the payment request from the Sale System.' })
  .annotate({ identifier: 'AmountsReq' })

export type AmountsReq = Schema.Schema.Type<typeof AmountsReqSchema>

export const PaymentTransactionSchema = Schema.Struct({
  AmountsReq: AmountsReqSchema.annotate({
    description: 'Various amounts related to the payment request from the Sale System.',
  }),
  OriginalPOITransaction: Schema.optionalKey(OriginalPOITransactionSchema),
  TransactionConditions: Schema.optionalKey(TransactionConditionsSchema),
}).annotate({ identifier: 'PaymentTransaction' })

export type PaymentTransaction = Schema.Schema.Type<typeof PaymentTransactionSchema>

export const ConvertedAmountSchema = Schema.Struct({
  AmountValue: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(99999999.999999),
  ).annotate({ description: 'Value of an amount.' }),
  Currency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
    description: 'Currency of a monetary amount.',
  }),
}).annotate({ identifier: 'ConvertedAmount' })

export type ConvertedAmount = Schema.Schema.Type<typeof ConvertedAmountSchema>

export const CurrencyConversionSchema = Schema.Struct({
  CustomerApprovedFlag: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Notify if the customer has approved something. Indicates if the customer has accepted a currency conversion.',
  }),
  ConvertedAmount: ConvertedAmountSchema.annotate({
    description: 'Amount after a currency conversion.',
  }),
  Rate: Schema.optionalKey(Schema.Number.annotate({ description: 'Rate of currency conversion.' })),
  Markup: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Markup of a currency conversion amount as a percentage.',
    }),
  ),
  Commission: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({ description: 'Commission for a currency conversion.' }),
  ),
  Declaration: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Declaration to present to the customer or the cashier for validation.\nIf a declaration has to be presented to the customer.',
    }),
  ),
})
  .annotate({
    description:
      'Information related to a currency conversion.\nA currency conversion occurred in the payment, and the merchant needs to know information related to this conversion (e.g. to print on the sale receipt).',
  })
  .annotate({ identifier: 'CurrencyConversion' })

export type CurrencyConversion = Schema.Schema.Type<typeof CurrencyConversionSchema>

export const PointSchema = Schema.Struct({
  X: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]*$/)).annotate({
    description: 'The hexadecimal value of the coordinates of a point on the abscissa.',
  }),
  Y: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]*$/)).annotate({
    description: 'The hexadecimal value of the coordinates of a point on the ordinate.',
  }),
}).annotate({ identifier: 'Point' })

export type Point = Schema.Schema.Type<typeof PointSchema>

export const LoyaltyAccountSchema = Schema.Struct({
  LoyaltyAccountID: LoyaltyAccountIDSchema.annotate({
    description: 'Identification of a Loyalty account.',
  }),
  LoyaltyBrand: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Identification of a Loyalty brand.\nIf a card is analysed.',
    }),
  ),
})
  .annotate({
    description:
      'This data structure conveys the identification of the account and the associated loyalty brand.\nData related to a loyalty account processed in the transaction.',
  })
  .annotate({ identifier: 'LoyaltyAccount' })

export type LoyaltyAccount = Schema.Schema.Type<typeof LoyaltyAccountSchema>

export const LoyaltyAcquirerDataSchema = Schema.Struct({
  LoyaltyAcquirerID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Identification of the loyalty Acquirer.',
    }),
  ),
  ApprovalCode: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Code assigned to a transaction approval by the Acquirer. Could be an identifier of the approved transaction for the Acquirer. This data element is conditional for the Loyalty Acquirers. Used in the PaymentRequest request for a referral.',
    }),
  ),
  LoyaltyTransactionID: Schema.optionalKey(TransactionIDTypeSchema),
  HostReconciliationID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Identifier of a reconciliation period with a payment or loyalty host. Allows the assignment of a transaction to the Acquirer reconciliation (or batch).',
    }),
  ),
}).annotate({ identifier: 'LoyaltyAcquirerData' })

export type LoyaltyAcquirerData = Schema.Schema.Type<typeof LoyaltyAcquirerDataSchema>

export const LoyaltyResultSchema = Schema.Struct({
  LoyaltyAccount: LoyaltyAccountSchema.annotate({
    description: 'Data related to a loyalty account processed in the transaction.',
  }),
  CurrentBalance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({
      description: 'Balance of an account.\nIf known (provided by the card or an external host).',
    }),
  ),
  LoyaltyAcquirerData: Schema.optionalKey(
    LoyaltyAcquirerDataSchema.annotate({
      description:
        'Data related to the loyalty Acquirer during a loyalty transaction.\nIf content not empty.',
    }),
  ),
})
  .annotate({
    description:
      'Data related to the result of a processed loyalty transaction.\nIn the Message Response, the result of each loyalty brand transaction.',
  })
  .annotate({ identifier: 'LoyaltyResult' })

export type LoyaltyResult = Schema.Schema.Type<typeof LoyaltyResultSchema>

export const PaymentReceiptSchema = Schema.Struct({
  DocumentQualifier: DocumentQualifierSchema.annotate({
    description:
      'Qualification of the document to print to the Cashier or the Customer.\nSaleReceipt or CashierReceipt.\nPossible values:\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Journal**\n* **SaleReceipt**\n* **Voucher**',
  }),
  IntegratedPrintFlag: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Type of the print integrated to other prints.' }),
  ),
  RequiredSignatureFlag: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Indicate that the cardholder payment receipt requires a physical signature by the Customer.',
  }),
  OutputContent: OutputContentSchema.annotate({ description: 'Content to display or print.' }),
})
  .annotate({
    description:
      'Customer or Merchant payment receipt.\nIf the payment receipts are printed by the Sale system and the POI or the Sale does not implement the Print exchange (Basic profile).',
  })
  .annotate({ identifier: 'PaymentReceipt' })

export type PaymentReceipt = Schema.Schema.Type<typeof PaymentReceiptSchema>

export const PaymentAcquirerDataSchema = Schema.Struct({
  AcquirerID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description:
        'Identification of the Acquirer.\nIdentification of the Acquirer when the POI System is multi-acquirer.',
    }),
  ),
  MerchantID: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description: 'Identification of the Merchant for the Acquirer.',
  }),
  AcquirerPOIID: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description: 'Identification of the POI for the payment Acquirer.',
  }),
  AcquirerTransactionID: Schema.optionalKey(
    TransactionIDTypeSchema.annotate({
      description:
        'Identification of the Transaction for the Acquirer.\nIf provided by the Acquirer.',
    }),
  ),
  ApprovalCode: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Code assigned to a transaction approval by the Acquirer.\nIf available.',
    }),
  ),
  HostReconciliationID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Identifier of a reconciliation period with a payment or loyalty host. Allows the assignment of a transaction to the Acquirer reconciliation (or batch).',
    }),
  ),
})
  .annotate({ description: 'Data related to the response from the payment Acquirer.' })
  .annotate({ identifier: 'PaymentAcquirerData' })

export type PaymentAcquirerData = Schema.Schema.Type<typeof PaymentAcquirerDataSchema>

export const AreaSizeSchema = Schema.Struct({
  X: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]*$/)).annotate({
    description:
      'Abscissa of a point coordinates. The hexadecimal value in text of the abscissa of the coordinates of a point. Leading zero can be removed (e.g. 3BC, 0, and 1287).',
  }),
  Y: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]*$/)).annotate({
    description:
      'Ordinate of a point coordinates. The hexadecimal value in text of the ordinate of the coordinates of a point. Leading zero can be removed (e.g. 3BC, 0, and 1287).',
  }),
}).annotate({ identifier: 'AreaSize' })

export type AreaSize = Schema.Schema.Type<typeof AreaSizeSchema>

export const CapturedSignatureSchema = Schema.Struct({
  AreaSize: Schema.optionalKey(
    AreaSizeSchema.annotate({
      description:
        'Size of an area. Contain the size of the pad area where the signature is written, given with the maximum abscissa and ordinate values (X and Y). The maximum value is FFFF.',
    }),
  ),
  SignaturePoint: Schema.optionalKey(
    Schema.Array(PointSchema).annotate({
      description:
        'Coordinates of a point where the pen changes direction or lift. Contain the Coordinates of a point of the written signature where the pen changes direction or lift where (X and Y). When the signer lifts the pen, both X and Y have the value FFFF.',
    }),
  ),
}).annotate({ identifier: 'CapturedSignature' })

export type CapturedSignature = Schema.Schema.Type<typeof CapturedSignatureSchema>

export const AmountsRespSchema = Schema.Struct({
  Currency: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
      description: 'Currency of a monetary amount.',
    }),
  ),
  AuthorizedAmount: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(99999999.999999),
  ).annotate({ description: 'Amount requested by the Sale for the payment.' }),
  TotalRebatesAmount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({
      description:
        'Sum of rebates in amount (total amount or line item amount) for all the loyalty programs.',
    }),
  ),
  TotalFeesAmount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({ description: 'Total amount of financial fees.' }),
  ),
  CashBackAmount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({
      description: 'The cash-back part of the amount requested by the Sale for the payment.',
    }),
  ),
  TipAmount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({
      description:
        'Amount paid for a tip. Allow the printing of the tip on the receipt, and to qualify the tip part of the amount.',
    }),
  ),
}).annotate({ identifier: 'AmountsResp' })

export type AmountsResp = Schema.Schema.Type<typeof AmountsRespSchema>

export const PaymentResultSchema = Schema.Struct({
  PaymentType: Schema.optionalKey(
    PaymentTypeSchema.annotate({
      description:
        'Type of payment transaction. Elements requested by the Sale System that are related to the payment only.\nPossible values:\n* **CashAdvance**\n* **CashDeposit**\n* **Completion**\n* **FirstReservation**\n* **Instalment**\n* **IssuerInstalment**\n* **Normal**\n* **OneTimeReservation**\n* **PaidOut**\n* **Recurring**\n* **Refund**\n* **UpdateReservation**',
    }),
  ),
  PaymentInstrumentData: Schema.optionalKey(PaymentInstrumentDataSchema),
  AmountsResp: Schema.optionalKey(
    AmountsRespSchema.annotate({
      description:
        'Various amounts related to the payment response from the POI System. Amounts approved by the POI and the Acquirer for the payment and loyalty transaction, containing:\n  * The authorised amount to be paid.\n  * The amount of the rebates.\n  * The amount of financial fees.\n  * The cash back part of the requested amount for a payment with cash back.\n  * The tip part of the requested amount for a payment with tip.',
    }),
  ),
  Instalment: Schema.optionalKey(
    InstalmentSchema.annotate({
      description:
        'Information related an instalment transaction. To request an instalment to the issuer, or to make individual instalments of a payment transaction.',
    }),
  ),
  CurrencyConversion: Schema.optionalKey(
    Schema.Array(CurrencyConversionSchema).annotate({
      description:
        'Information related to a currency conversion. A currency conversion occurred in the payment, and the merchant needs to know information related to this conversion (e.g. to print on the sale receipt).',
    }),
  ),
  MerchantOverrideFlag: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Indicates that the Merchant forced the result of the payment to successful. Allows the Sale System to be sure that the payment has been forced.',
  }),
  CapturedSignature: Schema.optionalKey(
    CapturedSignatureSchema.annotate({
      description:
        'Numeric value of a handwritten signature. Contains the value of a handwritten signature, e.g. the signature of a cardholder on the merchant payment receipt. Only one format of the signature is allowed:\n  * The size of the pad area where the signature is written, given with the maximum abscissa and ordinate values.\n  * The sequence of coordinates where the pen changes direction or lift.',
    }),
  ),
  ProtectedSignature: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Numeric value of a handwritten signature. Contains the value of a handwritten signature, e.g. the signature of a cardholder on the merchant payment receipt. The format before encryption is the encoded data structure CapturedSignature. The data structure before encryption includes the start and end tags for an XML encoding, the identifier and length bytes for an ASN.1 encoding, and the complete member ProtectedSignature for a JSON encoding.',
    }),
  ),
  CustomerLanguage: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}$/)).annotate({
      description:
        'The language of the customer that was used on the terminal screen or in text printed by the terminal. Format: two-character [ISO 639:2023](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
    }),
  ),
  OnlineFlag: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Indicate that the payment transaction processing has required the approval of a host. Allows the Sale System to know if the payment was online or offline.',
  }),
  AuthenticationMethod: Schema.optionalKey(
    AuthenticationMethodSchema.annotate({
      description:
        'Method for customer authentication. Allows the Sale System informed about customer authentication for the payment transaction.\nPossible values:\n* **Bypass**\n* **ManualVerification**\n* **MerchantAuthentication**\n* **OfflinePIN**\n* **OnlinePIN**\n* **PaperSignature**\n* **SecureCertificate**\n* **SecureNoCertificate**\n* **SecuredChannel**\n* **SignatureCapture**\n* **UnknownMethod**',
    }),
  ),
  ValidityDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'End of the validity period for the reservation, for the first reservation, and the reservation updates as well.',
    }),
  ),
  PaymentAcquirerData: Schema.optionalKey(PaymentAcquirerDataSchema),
}).annotate({ identifier: 'PaymentResult' })

export type PaymentResult = Schema.Schema.Type<typeof PaymentResultSchema>

export const CardAcquisitionTransactionSchema = Schema.Struct({
  AllowedPaymentBrand: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
        description: 'Card payment brands allowed by the Sale System for the payment transaction.',
      }),
    ).annotate({
      description: 'Card payment brands allowed by the Sale System for the payment transaction.',
    }),
  ),
  AllowedLoyaltyBrand: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
        description:
          'Loyalty brands or programs allowed by the Sale System for the loyalty transaction.',
      }),
    ).annotate({
      description:
        'Loyalty brands or programs allowed by the Sale System for the loyalty transaction.',
    }),
  ),
  LoyaltyHandling: Schema.optionalKey(
    LoyaltyHandlingSchema.annotate({
      description:
        'Type of Loyalty processing requested by the Sale System. An way to specify what the POI has to handle concerning the loyalty.\nPossible values:\n* **Allowed**\n* **Forbidden**\n* **Processed**\n* **Proposed**\n* **Required**',
    }),
  ),
  CustomerLanguage: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}$/)).annotate({
      description:
        'The language used on the terminal screen or in text printed by the terminal.\n  Typical use case is setting the language on unattended terminals. Format: two-character [ISO 639:2023](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
    }),
  ),
  ForceEntryMode: Schema.optionalKey(
    ForceEntryModeSchema.annotate({
      description:
        'Payment instrument entry mode requested by the Sale System. Avoid retry on an out of order card reading device, when the sale system knows that some card entry modes on the POI do not work.\nPossible values:\n* **CheckReader**\n* **Contactless**\n* **File**\n* **ICC**\n* **Keyed**\n* **MagStripe**\n* **Manual**\n* **RFID**\n* **Scanned**\n* **SynchronousICC**\n* **Tapped**',
    }),
  ),
  ForceCustomerSelectionFlag: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the Customer realises the selection of the card application.',
    }),
  ),
  TotalAmount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({
      description:
        'Amount of a transaction. In the Card Acquisition Request message, it allows the processing of a contactless card.',
    }),
  ),
  PaymentType: Schema.optionalKey(
    PaymentTypeSchema.annotate({
      description:
        'Type of payment transaction. Elements requested by the Sale System that are related to the payment only.\nPossible values:\n* **CashAdvance**\n* **CashDeposit**\n* **Completion**\n* **FirstReservation**\n* **Instalment**\n* **IssuerInstalment**\n* **Normal**\n* **OneTimeReservation**\n* **PaidOut**\n* **Recurring**\n* **Refund**\n* **UpdateReservation**',
    }),
  ),
  CashBackFlag: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Cash back has been requested with the payment transaction. Allows choice of the Customer language when the POI displays messages or print text to Merchant interface.',
    }),
  ),
}).annotate({ identifier: 'CardAcquisitionTransaction' })

export type CardAcquisitionTransaction = Schema.Schema.Type<typeof CardAcquisitionTransactionSchema>

export const StoredValueDataSchema = Schema.Struct({
  StoredValueProvider: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Identification of the provider of the stored value account load/reload.\nIf more than one provider to manage on the POI, and StoredValueAccountID absent.',
    }),
  ),
  StoredValueTransactionType: StoredValueTransactionTypeSchema.annotate({
    description:
      'Identification of operation to proceed on the stored value account or the stored value card.\nPossible values:\n* **Activate**\n* **Duplicate**\n* **Load**\n* **Reserve**\n* **Reverse**\n* **Unload**',
  }),
  StoredValueAccountID: Schema.optionalKey(
    StoredValueAccountIDSchema.annotate({
      description:
        'Identification of the stored value account or the stored value card.\nIf the identification of the Stored Value account or card has been made by the Sale System before the request.',
    }),
  ),
  OriginalPOITransaction: Schema.optionalKey(
    OriginalPOITransactionSchema.annotate({
      description:
        'Identification of a previous POI transaction.\nIf StoredValueTransactionType is Reverse or Duplicate.',
    }),
  ),
  ProductCode: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description: 'Product code of item purchased with the transaction.',
    }),
  ),
  EanUpc: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description: 'Standard product code of item purchased with the transaction.',
    }),
  ),
  ItemAmount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({ description: 'Total amount of the item line.' }),
  ),
  Currency: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
      description: 'Currency of a monetary amount.',
    }),
  ),
})
  .annotate({
    description:
      'It contains: - the identification of the stored value accounts or the stored value cards, if provided by the Sale System, and - the associated products sold by the Sale System.\nData related to the stored value card.',
  })
  .annotate({ identifier: 'StoredValueData' })

export type StoredValueData = Schema.Schema.Type<typeof StoredValueDataSchema>

export const StoredValueAccountStatusSchema = Schema.Struct({
  StoredValueAccountID: StoredValueAccountIDSchema,
  CurrentBalance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({ description: 'If relevant and known.' }),
  ),
}).annotate({ identifier: 'StoredValueAccountStatus' })

export type StoredValueAccountStatus = Schema.Schema.Type<typeof StoredValueAccountStatusSchema>

export const StoredValueResultSchema = Schema.Struct({
  StoredValueTransactionType: StoredValueTransactionTypeSchema.annotate({
    description:
      'Identification of operation to proceed on the stored value account or the stored value card.\nCopy.\nPossible values:\n* **Activate**\n* **Duplicate**\n* **Load**\n* **Reserve**\n* **Reverse**\n* **Unload**',
  }),
  ProductCode: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description: 'Product code of item purchased with the transaction.\nCopy.',
    }),
  ),
  EanUpc: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description: 'Standard product code of item purchased with the transaction.\nCopy.',
    }),
  ),
  ItemAmount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({ description: 'Total amount of the item line.' }),
  ),
  Currency: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
      description: 'Currency of a monetary amount.\nCopy.',
    }),
  ),
  StoredValueAccountStatus: Schema.optionalKey(
    StoredValueAccountStatusSchema.annotate({
      description: 'Data related to the result of the stored value card transaction.',
    }),
  ),
  HostTransactionID: Schema.optionalKey(
    TransactionIDTypeSchema.annotate({
      description:
        'Identification of the transaction by the host in charge of the stored value transaction.\nIf provided by the Host.',
    }),
  ),
})
  .annotate({
    description:
      'For each stored value card loaded or reloaded, in the StoredValue response message.\nResult of loading/reloading a stored value card.',
  })
  .annotate({ identifier: 'StoredValueResult' })

export type StoredValueResult = Schema.Schema.Type<typeof StoredValueResultSchema>

export const MessageHeaderSchema = Schema.Struct({
  ProtocolVersion: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'If MessageCategory is Login or Diagnosis.',
    }),
  ),
  MessageClass: MessageClassSchema.annotate({
    description:
      'Class of the message.\nPossible values:\n* **Device**\n* **Event**\n* **Service**',
  }),
  MessageCategory: MessageCategorySchema.annotate({
    description:
      'Category of message.\nPossible values:\n* **Abort**\n* **Admin**\n* **BalanceInquiry**\n* **Batch**\n* **CardAcquisition**\n* **CardReaderInit**\n* **CardReaderPowerOff**\n* **Diagnosis**\n* **Display**\n* **EnableService**\n* **Event**\n* **GetTotals**\n* **Input**\n* **InputUpdate**\n* **Login**\n* **Logout**\n* **Loyalty**\n* **None**\n* **PIN**\n* **Payment**\n* **Print**\n* **Reconciliation**\n* **Reversal**\n* **Sound**\n* **StoredValue**\n* **TransactionStatus**\n* **Transmit**',
  }),
  MessageType: MessageTypeSchema.annotate({
    description:
      'Type of message of the Sale to POI protocol.\nPossible values:\n* **Notification**\n* **Request**\n* **Response**',
  }),
  ServiceID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.{1,10}$/)).annotate({
      description:
        'Identification of a message pair, which processes a transaction.\nRequired if Service or Event MessageClass message or if Device MessageClass and request from POI or response from Sale.',
    }),
  ),
  DeviceID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.{1,10}$/)).annotate({
      description: 'Identification of a device message pair.\nIf Device MessageClass.',
    }),
  ),
  SaleID: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description: 'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.',
  }),
  POIID: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description: 'Identification of a POI System or a POI Terminal for the Sale to POI protocol.',
  }),
})
  .annotate({
    description:
      'Message header of the Sale to POI protocol message.\nIt conveys Information related to the Sale to POI protocol management.',
  })
  .annotate({ identifier: 'MessageHeader' })

export type MessageHeader = Schema.Schema.Type<typeof MessageHeaderSchema>

export const MessageReferenceSchema = Schema.Struct({
  MessageCategory: Schema.optionalKey(
    MessageCategorySchema.annotate({
      description:
        'Category of message.\nCardAcquisition, Display, Input, Loyalty, Payment, Print, CardReaderInit, CardReaderPowerOff.\nPossible values:\n* **Abort**\n* **Admin**\n* **BalanceInquiry**\n* **Batch**\n* **CardAcquisition**\n* **CardReaderInit**\n* **CardReaderPowerOff**\n* **Diagnosis**\n* **Display**\n* **EnableService**\n* **Event**\n* **GetTotals**\n* **Input**\n* **InputUpdate**\n* **Login**\n* **Logout**\n* **Loyalty**\n* **None**\n* **PIN**\n* **Payment**\n* **Print**\n* **Reconciliation**\n* **Reversal**\n* **Sound**\n* **StoredValue**\n* **TransactionStatus**\n* **Transmit**',
    }),
  ),
  ServiceID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.{1,10}$/)).annotate({
      description: 'Identification of a message pair, which processes a transaction.',
    }),
  ),
  DeviceID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.{1,10}$/)).annotate({
      description: 'Identification of a device message pair.',
    }),
  ),
  SaleID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.\ndefault MessageHeader.SaleID.',
    }),
  ),
  POIID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Identification of a POI System or a POI Terminal for the Sale to POI protocol.\nDefault `MessageHeader.POIID`.',
    }),
  ),
})
  .annotate({
    description:
      'Identification of a previous POI transaction.\nTo abort a transaction in progress or to request the status of a transaction from which no response has been received. It identifies the message header of the message request to abort or request the status.',
  })
  .annotate({ identifier: 'MessageReference' })

export type MessageReference = Schema.Schema.Type<typeof MessageReferenceSchema>

export const AbortRequestSchema = Schema.Struct({
  MessageReference: MessageReferenceSchema.annotate({
    description: 'Identification of a previous POI transaction.',
  }),
  AbortReason: Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
    description: 'Reason of aborting a transaction.',
  }),
  DisplayOutput: Schema.optionalKey(
    DisplayOutputSchema.annotate({
      description:
        'Information to display and the way to process the display.\nTo display an abort message to the Customer.',
    }),
  ),
})
  .annotate({
    description:
      'Body of the Abort Request message.\nIt conveys Information requested for identification of the message request carrying the transaction to abort. A message to display on the CustomerError Device could be sent by the Sale System (DisplayOutput).',
  })
  .annotate({ identifier: 'AbortRequest' })

export type AbortRequest = Schema.Schema.Type<typeof AbortRequestSchema>

export const PaymentAccountReqSchema = Schema.Struct({
  AccountType: Schema.optionalKey(
    AccountTypeSchema.annotate({
      description:
        'Type of cardholder account used for the transaction. Allows a cardholder to select the type of account used for the transaction.\nPossible values:\n* **CardTotals**\n* **Checking**\n* **CreditCard**\n* **Default**\n* **EpurseCard**\n* **Investment**\n* **Savings**\n* **Universal**',
    }),
  ),
  CardAcquisitionReference: Schema.optionalKey(TransactionIDTypeSchema),
  PaymentInstrumentData: Schema.optionalKey(PaymentInstrumentDataSchema),
}).annotate({ identifier: 'PaymentAccountReq' })

export type PaymentAccountReq = Schema.Schema.Type<typeof PaymentAccountReqSchema>

export const LoyaltyAccountReqSchema = Schema.Struct({
  CardAcquisitionReference: Schema.optionalKey(TransactionIDTypeSchema),
  LoyaltyAccountID: Schema.optionalKey(LoyaltyAccountIDSchema),
}).annotate({ identifier: 'LoyaltyAccountReq' })

export type LoyaltyAccountReq = Schema.Schema.Type<typeof LoyaltyAccountReqSchema>

export const BalanceInquiryRequestSchema = Schema.Struct({
  PaymentAccountReq: Schema.optionalKey(
    PaymentAccountReqSchema.annotate({
      description: 'Data related to the account pointed by the payment card.',
    }),
  ),
  LoyaltyAccountReq: Schema.optionalKey(
    LoyaltyAccountReqSchema.annotate({
      description: 'Data related to a requested Loyalty program or account.',
    }),
  ),
})
  .annotate({
    description:
      'It conveys Information related to the account for which a Balance Inquiry is requested.\nContent of the Balance Inquiry Request message.',
  })
  .annotate({ identifier: 'BalanceInquiryRequest' })

export type BalanceInquiryRequest = Schema.Schema.Type<typeof BalanceInquiryRequestSchema>

export const CardAcquisitionRequestSchema = Schema.Struct({
  SaleData: SaleDataSchema.annotate({ description: 'Data related to the Sale System.' }),
  CardAcquisitionTransaction: CardAcquisitionTransactionSchema.annotate({
    description: 'Data related to the payment and loyalty card acquisition.',
  }),
})
  .annotate({
    description:
      'It conveys Information related to the payment and loyalty cards to read and analyse. This message pair is usually followed by a message pair (e.g. payment or loyalty) which refers to this Card Acquisition message pair.\nContent of the Card Acquisition Request message.',
  })
  .annotate({ identifier: 'CardAcquisitionRequest' })

export type CardAcquisitionRequest = Schema.Schema.Type<typeof CardAcquisitionRequestSchema>

export const AdminRequestSchema = Schema.Struct({
  ServiceIdentification: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Identification of the administrative service to process.',
    }),
  ),
})
  .annotate({ description: 'Empty.\nContent of the Custom Admin Request message.' })
  .annotate({ identifier: 'AdminRequest' })

export type AdminRequest = Schema.Schema.Type<typeof AdminRequestSchema>

export const DiagnosisRequestSchema = Schema.Struct({
  POIID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Identification of a POI System or a POI Terminal for the Sale to POI protocol.\nMessageHeader.POIID.',
    }),
  ),
  HostDiagnosisFlag: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Indicates if Host Diagnosis are required.' }),
  AcquirerID: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
        description:
          'Identification of the Acquirer.\nPresent if requesting the diagnosis of these hosts only.',
      }),
    ).annotate({
      description:
        'Identification of the Acquirer.\nPresent if requesting the diagnosis of these hosts only.',
    }),
  ),
})
  .annotate({
    description:
      'It conveys Information related to the target POI for which the diagnosis is requested.\nContent of the Diagnosis Request message.',
  })
  .annotate({ identifier: 'DiagnosisRequest' })

export type DiagnosisRequest = Schema.Schema.Type<typeof DiagnosisRequestSchema>

export const DisplayRequestSchema = Schema.Struct({
  DisplayOutput: Schema.Array(DisplayOutputSchema).annotate({
    description:
      'Information to display and the way to process the display.\nComplete display content for output devices. At most one DisplayOutput per Device/ InfoQualify pair.',
  }),
})
  .annotate({
    description:
      'It conveys the data to display and the way to process the display. It contains the complete content to display. It might contain an operation (the DisplayOutput element) per Display Device type.\nContent of the Display Request message.',
  })
  .annotate({ identifier: 'DisplayRequest' })

export type DisplayRequest = Schema.Schema.Type<typeof DisplayRequestSchema>

export const EnableServiceRequestSchema = Schema.Struct({
  TransactionAction: TransactionActionSchema.annotate({
    description:
      'Action to realise on a transaction. In an `EnableService` request message:\n  - Starts a transaction by a swipe-ahead mechanism, with the services which are enabled.\n  - Aborts a swipe-ahead transaction or started by a `CardAcquisition`, and not followed by a service request from the Sale System to complete the transaction.\nPossible values:\n* **AbortTransaction**\n* **StartTransaction**',
  }),
  ServicesEnabled: Schema.optionalKey(
    ServicesEnabledSchema.annotate({
      description:
        'Services which are enabled before the start-up of a transaction.\nMandatory if `TransactionAction` is `StartTransaction`, absent if not.\nPossible values:\n* **CardAcquisition**\n* **Loyalty**\n* **Payment**',
    }),
  ),
  DisplayOutput: Schema.optionalKey(
    DisplayOutputSchema.annotate({
      description: 'Information to display and the way to process the display.',
    }),
  ),
})
  .annotate({
    description:
      'It conveys the services that will be enabled for the POI Terminal without the request of the Sale System, and a possible invitation for the Customer to start the services.\nContent of the Enable Service Request message.',
  })
  .annotate({ identifier: 'EnableServiceRequest' })

export type EnableServiceRequest = Schema.Schema.Type<typeof EnableServiceRequestSchema>

export const EventNotificationSchema = Schema.Struct({
  TimeStamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'Date and time of a transaction for the Sale System, the POI System or the Acquirer.',
  }),
  EventToNotify: EventToNotifySchema.annotate({
    description:
      'Event the POI notifies to the Sale System.\nPossible values:\n* **Abort**\n* **BeginMaintenance**\n* **CardInserted**\n* **CardRemoved**\n* **Completed**\n* **CustomerLanguage**\n* **EndMaintenance**\n* **Initialised**\n* **KeyPressed**\n* **OutOfOrder**\n* **Reject**\n* **SaleAdmin**\n* **SaleWakeUp**\n* **ScanBarcodeResult**\n* **SecurityAlarm**\n* **Shutdown**\n* **StopAssistance**\n* **UseAnotherCardForPreauth**',
  }),
  EventDetails: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Information about the event the POI notifies to the Sale System.\nIf present, the Sale logs it for further examination.',
    }),
  ),
  RejectedMessage: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Message request rejected by the receiver.\nMandatory if EventToNotify is Reject, absent in other cases.',
    }),
  ),
  MaintenanceRequiredFlag: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Indicates if the occurred event requires maintenance call or action.',
  }),
  DisplayOutput: Schema.optionalKey(
    Schema.Array(DisplayOutputSchema).annotate({
      description:
        'Information to display and the way to process the display.\nTo display an event message.',
    }),
  ),
})
  .annotate({
    description:
      'Content of the EventNotification message.\nIt conveys Information related to the event, and possible action (maintenance, message to display).',
  })
  .annotate({ identifier: 'EventNotification' })

export type EventNotification = Schema.Schema.Type<typeof EventNotificationSchema>

export const TotalFilterSchema = Schema.Struct({
  POIID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Identification of a POI System or a POI Terminal for the Sale to POI protocol.',
    }),
  ),
  SaleID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.',
    }),
  ),
  OperatorID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Identification of the Cashier or Operator.',
    }),
  ),
  ShiftNumber: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({ description: 'Shift number.' }),
  ),
  TotalsGroupID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.{1,16}$/)).annotate({
      description:
        'Sent if totals in the response have to be computed only for this particular value of TotalsGroupID.',
    }),
  ),
}).annotate({ identifier: 'TotalFilter' })

export type TotalFilter = Schema.Schema.Type<typeof TotalFilterSchema>

export const GetTotalsRequestSchema = Schema.Struct({
  TotalDetails: Schema.optionalKey(
    TotalDetailsSchema.annotate({
      description:
        'Indicates the hierarchical structure of the reconciliation result of the Sale to POI reconciliation.\nRequired to present totals per value of element included in this cluster (POI Terminal, Sale Terminal, Cashier, Shift, TotalsGroupID).\nPossible values:\n* **OperatorID**\n* **POIID**\n* **SaleID**\n* **ShiftNumber**\n* **TotalsGroupID**',
    }),
  ),
  TotalFilter: Schema.optionalKey(
    TotalFilterSchema.annotate({
      description:
        'Filter to compute the totals.\nUsed for the Get Totals, to request totals for a (or a combination of) particular value of the POI Terminal, Sale Terminal, Cashier, Shift, or TotalsGroupID.',
    }),
  ),
})
  .annotate({
    description:
      'It conveys information from the Sale System related to the scope and the format of the totals to be computed by the POI System.\nContent of the Get Totals Request message.',
  })
  .annotate({ identifier: 'GetTotalsRequest' })

export type GetTotalsRequest = Schema.Schema.Type<typeof GetTotalsRequestSchema>

export const InputDataSchema = Schema.Struct({
  Device: DeviceSchema.annotate({
    description:
      'Logical device located on a Sale Terminal or a POI Terminal, regarding the class of information to output (display, print or store), or input (keyboard) for the Cashier or the Customer.\nPossible values:\n* **CashierDisplay**\n* **CashierInput**\n* **CustomerDisplay**\n* **CustomerInput**',
  }),
  InfoQualify: InfoQualifySchema.annotate({
    description:
      'Qualification of the information to send to an output logical device, to display or print to the Cashier or the Customer.\nPossible values:\n* **CustomerAssistance**\n* **Display**\n* **Document**\n* **Error**\n* **Input**\n* **POIReplication**\n* **Receipt**\n* **Sound**\n* **Status**\n* **Voucher**',
  }),
  InputCommand: InputCommandSchema.annotate({
    description:
      'Type of requested input. Can be: **GetConfirmation**, **TextString**, **DigitString**, **DecimalString** or **GetMenuEntry**.\nPossible values:\n* **DecimalString**\n* **DigitString**\n* **GetAnyKey**\n* **GetConfirmation**\n* **GetFunctionKey**\n* **GetMenuEntry**\n* **Password**\n* **SiteManager**\n* **TextString**',
  }),
  NotifyCardInputFlag: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Request Notification of the card entered in the POI card reader.' }),
  MaxInputTime: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum input time in seconds. Limits the time to answer to an Input request message.',
    }),
  ),
  ImmediateResponseFlag: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Indicates whether to request an Immediate response to the message without waiting for the completion of the command.',
  }),
  MinLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Minimum length of an entered string, or minimum number of entries that can be selected in a menu.',
    }),
  ),
  MaxLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum length of an entered string, or maximum number of entries that can be selected in a menu.',
    }),
  ),
  MaxDecimalLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum input length of the decimal part (without decimal point).',
    }),
  ),
  WaitUserValidationFlag: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Indicates that the user must confirm the entered characters, when the maximum allowed length is reached. During the processing of an Input command `TextString`, `DigitString` or `DecimalString` with `MaxLength` or `MaxDecimalLength` present in the request.',
  }),
  DefaultInputString: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Default string value for an input command. On the `TextString`, `DigitString` and `DecimalString` input commands: default string displayed on the input field before entering the string. In `GetConfirmation` input command: **Y** for yes, **N** for no.',
    }),
  ),
  DefaultLayoutString: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^.+$/))),
  StringMask: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'String mask to get information requiring a specific format. For the processing of an Input command `TextString`, `DigitString` or `DecimalString`. Some information as date or plate number required to be entered with a certain format.',
    }),
  ),
  FromRightToLeftFlag: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Indicates if the entered character has to be displayed from the right to the left of the display field.',
  }),
  MaskCharactersFlag: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Indicates to mask the characters entered by the user (i.e. replacing in the display of the input, the entered character by a standard character as *).',
  }),
  BeepKeyFlag: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Indicates, when the user press a key, if a beep has to be generated (value True).',
  }),
  GlobalCorrectionFlag: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Indicates, when the user presses the Correct function key in an input entry, if all the entered characters are removed (value True) or only the last entered character if any (value False).',
  }),
  DisableCancelFlag: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Indicates if the Cancel function key has to be deactivated (value True).',
  }),
  DisableCorrectFlag: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Indicates if the Correct function key has to be deactivated (value True). During the processing of an Input command `GetConfirmation`, `SiteManager`, or `GetMenuEntry`.',
  }),
  DisableValidFlag: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        'Indicates if the Valid function key has to be deactivated (value True). During the processing of an Input command `GetConfirmation`, `SiteManager`, or `GetMenuEntry`.',
    },
  ),
  MenuBackFlag: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'If it has the value True, it indicates that the Back function key (respectively Home function key) may be used to go back to the immediate upper level of the menu. If it has the value False, it indicates that the current menu level has no parent menu.',
  }),
}).annotate({ identifier: 'InputData' })

export type InputData = Schema.Schema.Type<typeof InputDataSchema>

export const InputRequestSchema = Schema.Struct({
  DisplayOutput: Schema.optionalKey(
    DisplayOutputSchema.annotate({
      description: 'Information to display and the way to process the display.',
    }),
  ),
  InputData: InputDataSchema.annotate({
    description:
      'Information related to an Input request. It conveys the target input logical device, the type of input command, and possible minimum and maximum length of the input. In addition, if the requestor might require to receive an Event Notification if a card is inserted in a card reader, with the `NotifyCardInputFlag`.',
  }),
})
  .annotate({
    description:
      'Content of the `InputRequest` message. It conveys the data to display and how to process it. In addition to the display on the Input Device, it might contain an operation (the `DisplayOutput` element) per Display Device type.',
  })
  .annotate({ identifier: 'InputRequest' })

export type InputRequest = Schema.Schema.Type<typeof InputRequestSchema>

export const InputUpdateSchema = Schema.Struct({
  MessageReference: MessageReferenceSchema,
  OutputContent: OutputContentSchema,
  MenuEntry: Schema.optionalKey(Schema.Array(MenuEntrySchema)),
  OutputSignature: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^.+$/))),
  MinLength: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  MaxLength: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  MaxDecimalLength: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})
  .annotate({
    description:
      'Definition: Content of the Input Update message. : It conveys\nupdate of the display of an Input request in progress.',
  })
  .annotate({ identifier: 'InputUpdate' })

export type InputUpdate = Schema.Schema.Type<typeof InputUpdateSchema>

export const LoginRequestSchema = Schema.Struct({
  DateTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'Date and Time. In the Login request message, the Sale System gives its date and time to the POI System. In the Login response, the POI System gives its date and time to the Sale System.',
  }),
  SaleSoftware: SaleSoftwareSchema.annotate({
    description:
      'Information related to the software of the Sale System which manages the Sale to POI protocol.',
  }),
  SaleTerminalData: Schema.optionalKey(
    SaleTerminalDataSchema.annotate({
      description:
        'Information related to the software and hardware feature of the Sale Terminal.\nPresent if the login involve a Sale Terminal.',
    }),
  ),
  TrainingModeFlag: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        'Training mode.\nThis flag indicates to the POI that the entire session will be not used to make real transaction, but is used for test of system or operator training.',
    },
  ),
  OperatorLanguage: Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}$/)).annotate({
    description: 'Language of the Cashier or Operator.\nDefault value for Device type displays.',
  }),
  OperatorID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Identification of the Cashier or Operator.\nFour conditions to send it:\n* The Sale System wants the POI to log it in the transaction log.\n* Because of reconciliation with total on OperatorID.\n* Because the POI needs it.\n* Acquirer or issuer need it.',
    }),
  ),
  ShiftNumber: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Shift number.\nSame as OperatorID.',
    }),
  ),
  TokenRequestedType: Schema.optionalKey(
    TokenRequestedTypeSchema.annotate({
      description:
        'Type of token replacing the PAN of a payment card to identify the payment\n mean of the customer. It allows, for a merchant, to use a token for a transaction\n only or for a longer period.\nPossible values:\n* **Customer**\n* **Transaction**',
    }),
  ),
  CustomerOrderReq: Schema.optionalKey(
    CustomerOrderReqSchema.annotate({
      description:
        'List of customer order open, closed or both to be sent in the response messages.\nPossible values:\n* **Both**\n* **Closed**\n* **Open**',
    }),
  ),
  POISerialNumber: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Serial number of a POI Terminal.\nIf the login involve a POI Terminal and not the first Login to the POI System.',
    }),
  ),
})
  .annotate({
    description:
      'It conveys information related to the session (period between a Login and the following Logout) to process.\nContent of the `LoginRequest` message.',
  })
  .annotate({ identifier: 'LoginRequest' })

export type LoginRequest = Schema.Schema.Type<typeof LoginRequestSchema>

export const LogoutRequestSchema = Schema.Struct({
  MaintenanceAllowed: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Indicates that the POI terminal is able to or has to go to maintenance. Sent in the Logout Request to express that after closing the session, the POI may go to maintenance.',
  }),
})
  .annotate({ description: 'Empty.\nContent of the Logout Request message.' })
  .annotate({ identifier: 'LogoutRequest' })

export type LogoutRequest = Schema.Schema.Type<typeof LogoutRequestSchema>

export const PaymentRequestSchema = Schema.Struct({
  SaleData: SaleDataSchema.annotate({ description: 'Data related to the Sale System.' }),
  PaymentTransaction: PaymentTransactionSchema.annotate({
    description: 'Data related to the payment and loyalty transaction.',
  }),
  PaymentData: Schema.optionalKey(
    PaymentDataSchema.annotate({
      description: 'Data related to the payment transaction.\nIf one data element is present.',
    }),
  ),
  LoyaltyData: Schema.optionalKey(
    Schema.Array(LoyaltyDataSchema).annotate({
      description:
        'Data related to a Loyalty program or account.\nLoyalty cards used with the payment transaction and read by the Sale System.',
    }),
  ),
})
  .annotate({
    description:
      'Request sent to terminal to initiate payment.\nIt conveys Information related to the Payment transaction to process.\nContent of the `PaymentRequest` message.',
  })
  .annotate({ identifier: 'PaymentRequest' })

export type PaymentRequest = Schema.Schema.Type<typeof PaymentRequestSchema>

export const PrintOutputSchema = Schema.Struct({
  DocumentQualifier: DocumentQualifierSchema.annotate({
    description:
      'Qualification of the document to print to the Cashier or the Customer. Allows the manager of the printer, Sale or POI Terminal, to send information to a physical printer or to use the paper type accordingly.\nPossible values:\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Journal**\n* **SaleReceipt**\n* **Voucher**',
  }),
  ResponseMode: ResponseModeSchema.annotate({
    description:
      'Message response awaited by the initiator of the Request. Allows various types and synchronisation of requests for Print or Sound.\nPossible values:\n* **Immediate**\n* **NotRequired**\n* **PrintEnd**\n* **SoundEnd**',
  }),
  IntegratedPrintFlag: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Type of the print integrated in other prints. Allows a separated printing (paper cut if available), or integration with the sale receipt or other print. If the printing is integrated, the response is always immediate, even if the `ResponseMode` is set to `PrintEnd`.',
  }),
  RequiredSignatureFlag: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Indicates that the cardholder payment receipt requires a physical signature by the Customer.',
  }),
  OutputContent: OutputContentSchema.annotate({
    description:
      'Content to display or print. This is a sequence of elements if they have different formats.',
  }),
}).annotate({ identifier: 'PrintOutput' })

export type PrintOutput = Schema.Schema.Type<typeof PrintOutputSchema>

export const PrintRequestSchema = Schema.Struct({
  PrintOutput: PrintOutputSchema.annotate({
    description: 'Information to print and how to process it.',
  }),
})
  .annotate({
    description:
      'Content of the Print Request message.\nIt conveys the complete data to print and how to process the print.',
  })
  .annotate({ identifier: 'PrintRequest' })

export type PrintRequest = Schema.Schema.Type<typeof PrintRequestSchema>

export const CardReaderAPDURequestSchema = Schema.Struct({
  APDUClass: Schema.String.check(Schema.isPattern(/^.{1,1}$/)).annotate({
    description:
      'Class field of the APDU command (CLA). APDU request for Card Reader device request. For specific card like synchronous card, a private value should be used in accordance to ISO 7816- 4 (private range D0-FE).',
  }),
  APDUInstruction: Schema.String.check(Schema.isPattern(/^.{1,1}$/)).annotate({
    description: 'Instruction field of the APDU command (INS).',
  }),
  APDUPar1: Schema.String.check(Schema.isPattern(/^.{1,1}$/)).annotate({
    description: 'Parameter 1 field of the APDU command (P1).',
  }),
  APDUPar2: Schema.String.check(Schema.isPattern(/^.{1,1}$/)).annotate({
    description: 'Parameter 2 field of the APDU command(P2).',
  }),
  APDUData: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Data field of the APDU command (Lc + Data).',
    }),
  ),
  APDUExpectedLength: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.{1,1}$/)).annotate({
      description: 'Expected length of the data field of the APDU response to the command (Le).',
    }),
  ),
})
  .annotate({
    description:
      'It contains the APDU request to send to the chip of the card, and a possible invitation message to display on the CashierInterface or the CustomerInterface.\nContent of the Card Reader APDU Request message.',
  })
  .annotate({ identifier: 'CardReaderAPDURequest' })

export type CardReaderAPDURequest = Schema.Schema.Type<typeof CardReaderAPDURequestSchema>

export const ReconciliationRequestSchema = Schema.Struct({
  ReconciliationType: ReconciliationTypeSchema.annotate({
    description:
      'Type of Reconciliation requested by the Sale to the POI.\nPossible values:\n* **AcquirerReconciliation**\n* **AcquirerSynchronisation**\n* **PreviousReconciliation**\n* **SaleReconciliation**',
  }),
  AcquirerID: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
        description:
          'Identification of the Acquirer.\nCould be present only if ReconciliationType is AcquirerReconciliation or AcquirerSynchronisation.',
      }),
    ).annotate({
      description:
        'Identification of the Acquirer.\nCould be present only if ReconciliationType is AcquirerReconciliation or AcquirerSynchronisation.',
    }),
  ),
  POIReconciliationID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description:
        'Identification of the reconciliation period between Sale and POI.\nAbsent if ReconciliationType is not PreviousReconciliation.',
    }),
  ),
})
  .annotate({
    description:
      'Content of the Reconciliation Request message.\nIt conveys Information related to the Reconciliation requested by the Sale System.',
  })
  .annotate({ identifier: 'ReconciliationRequest' })

export type ReconciliationRequest = Schema.Schema.Type<typeof ReconciliationRequestSchema>

export const ReversalRequestSchema = Schema.Struct({
  SaleData: Schema.optionalKey(SaleDataSchema),
  OriginalPOITransaction: OriginalPOITransactionSchema.annotate({
    description: 'Identification of a previous POI transaction.',
  }),
  ReversedAmount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({
      description:
        'Amount of the payment or loyalty to reverse.\nReversedAmount is implicitly equal to the AuthorizedAmount if absent.',
    }),
  ),
  ReversalReason: ReversalReasonSchema.annotate({
    description:
      'Reason of the payment or loyalty reversal.\nPossible values:\n* **CustCancel**\n* **Malfunction**\n* **MerchantCancel**\n* **Unable2Compl**',
  }),
})
  .annotate({
    description:
      'It conveys Information related to the reversal of a previous payment or a loyalty transaction.\nContent of the Reversal Request message.',
  })
  .annotate({ identifier: 'ReversalRequest' })

export type ReversalRequest = Schema.Schema.Type<typeof ReversalRequestSchema>

export const StoredValueRequestSchema = Schema.Struct({
  SaleData: SaleDataSchema.annotate({ description: 'Data related to the Sale System.' }),
  StoredValueData: Schema.Array(StoredValueDataSchema).annotate({
    description: 'Data related to the stored value card.',
  }),
})
  .annotate({
    description:
      'It conveys Information related to the Stored Value transaction to process.\nContent of the Stored Value Request message.',
  })
  .annotate({ identifier: 'StoredValueRequest' })

export type StoredValueRequest = Schema.Schema.Type<typeof StoredValueRequestSchema>

export const TransactionStatusRequestSchema = Schema.Struct({
  MessageReference: Schema.optionalKey(
    MessageReferenceSchema.annotate({
      description:
        'Identification of a previous POI transaction.\nPresent if it contains any data.',
    }),
  ),
  ReceiptReprintFlag: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Request to reprint the POI receipt(s). Allows reprinting a receipt with a `TransactionStatus` message',
  }),
  DocumentQualifier: Schema.optionalKey(
    Schema.Array(DocumentQualifierSchema).annotate({
      description:
        'Qualification of the document to print to the Cashier or the Customer. Allows the manager of the printer, Sale or POI Terminal, to send the information to a particular physical printer or to use the paper type accordingly.\nPossible values:\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Journal**\n* **SaleReceipt**\n* **Voucher**',
    }),
  ),
})
  .annotate({
    description:
      'Content of the TransactionStatus Request message.\nIt conveys Information requested for status of the last or current Payment, Loyalty or Reversal transaction.',
  })
  .annotate({ identifier: 'TransactionStatusRequest' })

export type TransactionStatusRequest = Schema.Schema.Type<typeof TransactionStatusRequestSchema>

export const SaleToPOIRequestSchema = Schema.Struct({
  MessageHeader: MessageHeaderSchema,
  AbortRequest: Schema.optionalKey(
    AbortRequestSchema.annotate({ description: 'Content of the Abort Request message.' }),
  ),
  BalanceInquiryRequest: Schema.optionalKey(
    BalanceInquiryRequestSchema.annotate({
      description: 'Content of the Balance Inquiry Request message.',
    }),
  ),
  CardAcquisitionRequest: Schema.optionalKey(
    CardAcquisitionRequestSchema.annotate({
      description: 'Content of the Card Acquisition Request message.',
    }),
  ),
  AdminRequest: Schema.optionalKey(
    AdminRequestSchema.annotate({ description: 'Content of the Admin Request message.' }),
  ),
  DiagnosisRequest: Schema.optionalKey(
    DiagnosisRequestSchema.annotate({ description: 'Content of the Diagnosis Request message.' }),
  ),
  DisplayRequest: Schema.optionalKey(
    DisplayRequestSchema.annotate({ description: 'Content of the Display Request message.' }),
  ),
  EnableServiceRequest: Schema.optionalKey(
    EnableServiceRequestSchema.annotate({
      description: 'Content of the Enable Service Request message.',
    }),
  ),
  EventNotification: Schema.optionalKey(
    EventNotificationSchema.annotate({ description: 'Content of the EventNotification message.' }),
  ),
  GetTotalsRequest: Schema.optionalKey(
    GetTotalsRequestSchema.annotate({ description: 'Content of the Get Totals Request message.' }),
  ),
  InputRequest: Schema.optionalKey(
    InputRequestSchema.annotate({ description: 'Content of the Input Request message.' }),
  ),
  InputUpdate: Schema.optionalKey(
    InputUpdateSchema.annotate({ description: 'Content of the Input Update message.' }),
  ),
  LoginRequest: Schema.optionalKey(
    LoginRequestSchema.annotate({ description: 'Content of the Login Request message.' }),
  ),
  LogoutRequest: Schema.optionalKey(
    LogoutRequestSchema.annotate({ description: 'Content of the Logout Request message.' }),
  ),
  PaymentRequest: Schema.optionalKey(
    PaymentRequestSchema.annotate({ description: 'Content of the Payment Request message.' }),
  ),
  PrintRequest: Schema.optionalKey(
    PrintRequestSchema.annotate({ description: 'Content of the Print Request message.' }),
  ),
  CardReaderAPDURequest: Schema.optionalKey(
    CardReaderAPDURequestSchema.annotate({
      description: 'Content of the Card Reader APDU Request message.',
    }),
  ),
  ReconciliationRequest: Schema.optionalKey(
    ReconciliationRequestSchema.annotate({
      description: 'Content of the Reconciliation Request message.',
    }),
  ),
  ReversalRequest: Schema.optionalKey(
    ReversalRequestSchema.annotate({ description: 'Content of the Reversal Request message.' }),
  ),
  StoredValueRequest: Schema.optionalKey(
    StoredValueRequestSchema.annotate({
      description: 'Content of the Stored Value Request message.',
    }),
  ),
  TransactionStatusRequest: Schema.optionalKey(
    TransactionStatusRequestSchema.annotate({
      description: 'Content of the TransactionStatus Request message.',
    }),
  ),
})
  .annotate({
    description:
      'The SaleToPOIRequest message pair is a container for the request message content. It contains a MessageHeader and a message body.',
  })
  .annotate({ identifier: 'SaleToPOIRequest' })

export type SaleToPOIRequest = Schema.Schema.Type<typeof SaleToPOIRequestSchema>

export const TerminalAPIRequestSchema = Schema.Struct({ SaleToPOIRequest: SaleToPOIRequestSchema })
  .annotate({ description: 'The request payload of the Adyen Terminal API.' })
  .annotate({ identifier: 'TerminalAPIRequest' })

export type TerminalAPIRequest = Schema.Schema.Type<typeof TerminalAPIRequestSchema>

export const PaymentAccountStatusSchema = Schema.Struct({
  PaymentInstrumentData: Schema.optionalKey(PaymentInstrumentDataSchema),
  CurrentBalance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({ description: 'Balance of an account after processing of the transaction.' }),
  ),
  Currency: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
      description: 'Currency of a monetary amount.',
    }),
  ),
  PaymentAcquirerData: Schema.optionalKey(PaymentAcquirerDataSchema),
}).annotate({ identifier: 'PaymentAccountStatus' })

export type PaymentAccountStatus = Schema.Schema.Type<typeof PaymentAccountStatusSchema>

export const BalanceInquiryResponseSchema = Schema.Struct({
  Response: ResponseSchema.annotate({ description: 'Result of a message request processing.' }),
  PaymentAccountStatus: Schema.optionalKey(
    PaymentAccountStatusSchema.annotate({
      description:
        'Data related to the result of a Balance Inquiry request.\nIf BalanceInquiryRequest. PaymentAccount present.',
    }),
  ),
  PaymentReceipt: Schema.optionalKey(Schema.Array(PaymentReceiptSchema)),
})
  .annotate({
    description:
      'Content of the Balance Inquiry Response message.\nIt conveys the balance and the identification of the associated payment, loyalty or stored value account.',
  })
  .annotate({ identifier: 'BalanceInquiryResponse' })

export type BalanceInquiryResponse = Schema.Schema.Type<typeof BalanceInquiryResponseSchema>

export const CardAcquisitionResponseSchema = Schema.Struct({
  Response: ResponseSchema.annotate({ description: 'Result of a message request processing.' }),
  SaleData: SaleDataSchema.annotate({ description: 'Data related to the Sale System.' }),
  POIData: POIDataSchema.annotate({ description: 'Data related to the POI System.' }),
  PaymentBrand: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
        description:
          'Type of payment card.\nBrands available for payment by the card and not chosen by the Customer.',
      }),
    ).annotate({
      description:
        'Type of payment card.\nBrands available for payment by the card and not chosen by the Customer.',
    }),
  ),
  PaymentInstrumentData: Schema.optionalKey(
    PaymentInstrumentDataSchema.annotate({
      description:
        'Data related to the instrument of payment for the transaction.\nIf this type of payment card is configured to send information if the CardAcquisition response.',
    }),
  ),
  LoyaltyAccount: Schema.optionalKey(
    Schema.Array(LoyaltyAccountSchema).annotate({
      description: 'Data related to the loyalty System.',
    }),
  ),
})
  .annotate({
    description:
      'It conveys Information related to the payment and loyalty cards read and processed by the POI System and entered by the Customer.\nContent of the Card Acquisition Response message.',
  })
  .annotate({ identifier: 'CardAcquisitionResponse' })

export type CardAcquisitionResponse = Schema.Schema.Type<typeof CardAcquisitionResponseSchema>

export const AdminResponseSchema = Schema.Struct({
  Response: ResponseSchema.annotate({ description: 'Result of a message request processing.' }),
})
  .annotate({
    description:
      'It conveys the result of the Custom Admin.\nContent of the Custom Admin Response message.',
  })
  .annotate({ identifier: 'AdminResponse' })

export type AdminResponse = Schema.Schema.Type<typeof AdminResponseSchema>

export const HostStatusSchema = Schema.Struct({
  AcquirerID: Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
    description: 'Identification of the Acquirer.',
  }),
  IsReachableFlag: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Indicate if a Host is reachable.',
  }),
})
  .annotate({
    description: 'Indicate the reachability of the host by the POI Terminal.\nState of a Host.',
  })
  .annotate({ identifier: 'HostStatus' })

export type HostStatus = Schema.Schema.Type<typeof HostStatusSchema>

export const DiagnosisResponseSchema = Schema.Struct({
  Response: ResponseSchema.annotate({ description: 'Result of a message request processing.' }),
  POIStatus: Schema.optionalKey(
    POIStatusSchema.annotate({
      description: 'State of a POI Terminal.\nIf `Response.Result` is Success.',
    }),
  ),
  HostStatus: Schema.optionalKey(
    Schema.Array(HostStatusSchema).annotate({ description: 'State of a Host.' }),
  ),
})
  .annotate({
    description:
      'It conveys the result of the requested diagnosis and a possible message to display on a logical device.\nContent of the Diagnosis Response message.',
  })
  .annotate({ identifier: 'DiagnosisResponse' })

export type DiagnosisResponse = Schema.Schema.Type<typeof DiagnosisResponseSchema>

export const OutputResultSchema = Schema.Struct({
  Device: DeviceSchema.annotate({
    description:
      'Logical device located on a Sale Terminal or a POI Terminal, in term of class of information to output (display, print or store), or input (keyboard) for the Cashier or the Customer.\nCopy.\nPossible values:\n* **CashierDisplay**\n* **CashierInput**\n* **CustomerDisplay**\n* **CustomerInput**',
  }),
  InfoQualify: InfoQualifySchema.annotate({
    description:
      'Qualification of the information to sent to an output logical device, to display or print to the Cashier or the Customer.\nCopy.\nPossible values:\n* **CustomerAssistance**\n* **Display**\n* **Document**\n* **Error**\n* **Input**\n* **POIReplication**\n* **Receipt**\n* **Sound**\n* **Status**\n* **Voucher**',
  }),
  Response: ResponseSchema.annotate({ description: 'Result of a message request processing.' }),
})
  .annotate({
    description:
      'In the message response, it contains the result of the output, if required in the message request.\nInformation related to the result the output (display, print, input).',
  })
  .annotate({ identifier: 'OutputResult' })

export type OutputResult = Schema.Schema.Type<typeof OutputResultSchema>

export const DisplayResponseSchema = Schema.Struct({
  OutputResult: Schema.Array(OutputResultSchema).annotate({
    description:
      'Information related to the result the output (display, print, input).\nOne per DisplayOutput item of the request, and in the same order.',
  }),
})
  .annotate({
    description:
      'It conveys the result of the display, parallel to the message request, except if response not required and absent.\nContent of the Display Response message.',
  })
  .annotate({ identifier: 'DisplayResponse' })

export type DisplayResponse = Schema.Schema.Type<typeof DisplayResponseSchema>

export const EnableServiceResponseSchema = Schema.Struct({
  Response: ResponseSchema.annotate({ description: 'Result of a message request processing.' }),
})
  .annotate({
    description:
      'It conveys the result of the Enable Service processing.\nContent of the Enable Service Response message.',
  })
  .annotate({ identifier: 'EnableServiceResponse' })

export type EnableServiceResponse = Schema.Schema.Type<typeof EnableServiceResponseSchema>

export const PaymentTotalsSchema = Schema.Struct({
  TransactionType: TransactionTypeSchema.annotate({
    description:
      'Type of transaction for which totals are grouped.\nDebit, Credit, ReverseDebit, ReverseCredit, OneTimeReservation, CompletedDeffered, FirstReservation, UpdateReservation, CompletedReservation, CashAdvance.\nPossible values:\n* **Award**\n* **CashAdvance**\n* **CompletedDeffered**\n* **CompletedReservation**\n* **Credit**\n* **Debit**\n* **Declined**\n* **Failed**\n* **FirstReservation**\n* **IssuerInstalment**\n* **OneTimeReservation**\n* **Rebate**\n* **Redemption**\n* **ReverseAward**\n* **ReverseCredit**\n* **ReverseDebit**\n* **ReverseRebate**\n* **ReverseRedemption**\n* **UpdateReservation**',
  }),
  TransactionCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of processed transaction during the period.',
  }),
  TransactionAmount: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(99999999.999999),
  ).annotate({ description: 'Sum of amount of processed transaction during the period.' }),
})
  .annotate({ description: 'Totals of the payment transaction during the reconciliation period.' })
  .annotate({ identifier: 'PaymentTotals' })

export type PaymentTotals = Schema.Schema.Type<typeof PaymentTotalsSchema>

export const TransactionTotalsSchema = Schema.Struct({
  PaymentInstrumentType: PaymentInstrumentTypeSchema.annotate({
    description:
      'Type of payment instrument.\nPossible values:\n* **Card**\n* **Cash**\n* **Check**\n* **Mobile**\n* **StoredValue**',
  }),
  AcquirerID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description: 'Identification of the Acquirer.',
    }),
  ),
  HostReconciliationID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Identifier of a reconciliation period with a payment or loyalty host.',
    }),
  ),
  CardBrand: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Type of payment or loyalty card.\nIf configured to present totals per card brand, and Response.Result is Success.',
    }),
  ),
  POIID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Identification of a POI System or a POI Terminal for the Sale to POI protocol.\nSent if requested in the message request.',
    }),
  ),
  SaleID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.\nSent if requested in the message request.',
    }),
  ),
  OperatorID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description:
        'Identification of the Cashier or Operator.\nSent if requested in the message request.',
    }),
  ),
  ShiftNumber: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Shift number.\nSent if requested in the message request.',
    }),
  ),
  TotalsGroupID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.{1,16}$/)).annotate({
      description:
        'Identification of a group of transaction on a POI Terminal, having the same Sale features.\nSent if requested in the message request.',
    }),
  ),
  PaymentCurrency: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
      description: 'Currency of a monetary amount.',
    }),
  ),
  PaymentTotals: Schema.optionalKey(
    Schema.Array(PaymentTotalsSchema).annotate({
      description:
        'Totals of the payment transaction during the reconciliation period.\nIf both `TransactionCount` and `TransactionAmount` are not equal to zero.',
    }),
  ),
})
  .annotate({
    description:
      'If Result is Success, contains all the totals, classified as required by the Sale in the message request. At least, transaction totals are provided per Acquirer, Acquirer Settlement, and Card Brand.\nResult of the Sale to POI Reconciliation processing.',
  })
  .annotate({ identifier: 'TransactionTotals' })

export type TransactionTotals = Schema.Schema.Type<typeof TransactionTotalsSchema>

export const GetTotalsResponseSchema = Schema.Struct({
  Response: ResponseSchema.annotate({ description: 'Result of a message request processing.' }),
  POIReconciliationID: Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
    description: 'Identification of the reconciliation period between Sale and POI.',
  }),
  TransactionTotals: Schema.optionalKey(
    Schema.Array(TransactionTotalsSchema).annotate({
      description:
        'Result of the Sale to POI Reconciliation processing.\nIf `Response.Result` is Success.',
    }),
  ),
})
  .annotate({
    description:
      'Content of the Reconciliation Response message.\nIt conveys Information related to the Reconciliation transaction processed by the POI System.',
  })
  .annotate({ identifier: 'GetTotalsResponse' })

export type GetTotalsResponse = Schema.Schema.Type<typeof GetTotalsResponseSchema>

export const InputSchema = Schema.Struct({
  InputCommand: InputCommandSchema.annotate({
    description:
      'Type of requested input. Can be: **GetConfirmation**, **TextString**, **DigitString**, **DecimalString** or **GetMenuEntry**.\nPossible values:\n* **DecimalString**\n* **DigitString**\n* **GetAnyKey**\n* **GetConfirmation**\n* **GetFunctionKey**\n* **GetMenuEntry**\n* **Password**\n* **SiteManager**\n* **TextString**',
  }),
  ConfirmedFlag: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates te response of the user from the `GetConfirmation` input command.',
    }),
  ),
  FunctionKey: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description:
        'The number of the function key which is typed by the Customer on the POI or the Cashier on the Sale Terminal.',
    }),
  ),
  TextInput: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text typed by the Customer on the POI or by the Cashier on the Sale Terminal.',
    }),
  ),
  DigitInput: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description:
        'The digits typed by the Customer on the POI or by the Cashier on the Sale Terminal.',
    }),
  ),
  Password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text password typed by the Customer on the POI or by the Cashier on the Sale Terminal.',
    }),
  ),
  MenuEntryNumber: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The index of the menu item (from 1 to n) which is selected by the Cashier on the Sale Terminal. The value -1 indicates that the immediate upper level of the menu is requested. The value 0 indicates that the root of the menu is requested.',
      }),
    ).annotate({
      description:
        'The index of the menu item (from 1 to n) which is selected by the Cashier on the Sale Terminal. The value -1 indicates that the immediate upper level of the menu is requested. The value 0 indicates that the root of the menu is requested.',
    }),
  ),
}).annotate({ identifier: 'Input' })

export type Input = Schema.Schema.Type<typeof InputSchema>

export const InputResultSchema = Schema.Struct({
  Device: DeviceSchema.annotate({
    description:
      'Logical device located on a Sale Terminal or a POI Terminal, in terms of class of information to output (display, print or store), or input (keyboard) for the Cashier or the Customer.\nPossible values:\n* **CashierDisplay**\n* **CashierInput**\n* **CustomerDisplay**\n* **CustomerInput**',
  }),
  InfoQualify: InfoQualifySchema.annotate({
    description:
      'Qualification of the information to send to an output logical device, to display or print to the Cashier or the Customer.\nPossible values:\n* **CustomerAssistance**\n* **Display**\n* **Document**\n* **Error**\n* **Input**\n* **POIReplication**\n* **Receipt**\n* **Sound**\n* **Status**\n* **Voucher**',
  }),
  Response: ResponseSchema,
  Input: Schema.optionalKey(
    InputSchema.annotate({
      description: 'Data entered by the user, related to the input command.',
    }),
  ),
}).annotate({ identifier: 'InputResult' })

export type InputResult = Schema.Schema.Type<typeof InputResultSchema>

export const InputResponseSchema = Schema.Struct({
  OutputResult: Schema.optionalKey(
    OutputResultSchema.annotate({
      description:
        'Information related to the result the output (display, print, input).\nIf DisplayOutput present in the request.',
    }),
  ),
  InputResult: InputResultSchema.annotate({
    description: 'Contains the result and the content of the input.',
  }),
})
  .annotate({
    description:
      'It conveys the result of the input or the result of the outputs, parallel to the message request, except if response not required and absent.\nContent of the Input Response message.',
  })
  .annotate({ identifier: 'InputResponse' })

export type InputResponse = Schema.Schema.Type<typeof InputResponseSchema>

export const LoginResponseSchema = Schema.Struct({
  Response: ResponseSchema.annotate({ description: 'Result of a message request processing.' }),
  POISystemData: Schema.optionalKey(
    POISystemDataSchema.annotate({
      description:
        'Information related to the POI System.\nReturned if the response result is Success.',
    }),
  ),
  TokenRequestStatus: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If token is managed by the POI, the status of the token request.',
    }),
  ),
})
  .annotate({
    description:
      'It conveys Information related to the Login to process.\nContent of the Login Response message.',
  })
  .annotate({ identifier: 'LoginResponse' })

export type LoginResponse = Schema.Schema.Type<typeof LoginResponseSchema>

export const LogoutResponseSchema = Schema.Struct({
  Response: ResponseSchema.annotate({ description: 'Result of a message request processing.' }),
})
  .annotate({
    description: 'It conveys the result of the Logout.\nContent of the Logout Response message.',
  })
  .annotate({ identifier: 'LogoutResponse' })

export type LogoutResponse = Schema.Schema.Type<typeof LogoutResponseSchema>

export const LoyaltyResponseSchema = Schema.Struct({
  Response: ResponseSchema.annotate({ description: 'Result of a message request processing.' }),
  SaleData: SaleDataSchema.annotate({ description: 'Data related to the Sale System.' }),
  POIData: POIDataSchema.annotate({ description: 'Data related to the POI System.' }),
  LoyaltyResult: Schema.optionalKey(
    Schema.Array(LoyaltyResultSchema).annotate({
      description:
        'Data related to the result of a processed loyalty transaction.\nIf loyalty account identified.',
    }),
  ),
  PaymentReceipt: Schema.optionalKey(Schema.Array(PaymentReceiptSchema)),
})
  .annotate({
    description:
      'It conveys Information related to the Loyalty transaction processed by the POI System.\nContent of the Loyalty Response message.',
  })
  .annotate({ identifier: 'LoyaltyResponse' })

export type LoyaltyResponse = Schema.Schema.Type<typeof LoyaltyResponseSchema>

export const PaymentResponseSchema = Schema.Struct({
  Response: ResponseSchema.annotate({ description: 'Result of a message request processing.' }),
  SaleData: SaleDataSchema.annotate({ description: 'Data related to the Sale System.\nCopy.' }),
  POIData: POIDataSchema.annotate({ description: 'Data related to the POI System.' }),
  PaymentResult: Schema.optionalKey(
    PaymentResultSchema.annotate({
      description:
        'Data related to the result of a processed payment transaction.\nIf one data element is present.',
    }),
  ),
  LoyaltyResult: Schema.optionalKey(
    Schema.Array(LoyaltyResultSchema).annotate({
      description:
        'Data related to the result of a processed loyalty transaction.\nLoyalty cards used with the payment transaction.',
    }),
  ),
  PaymentReceipt: Schema.optionalKey(
    Schema.Array(PaymentReceiptSchema).annotate({
      description:
        'Customer or Merchant payment receipt. If the payment receipts are printed by the Sale system and the POI or the Sale does not implement the Print exchange (Basic profile).',
    }),
  ),
})
  .annotate({
    description:
      'It conveys Information related to the Payment transaction processed by the POI System.\nContent of the Payment Response message.',
  })
  .annotate({ identifier: 'PaymentResponse' })

export type PaymentResponse = Schema.Schema.Type<typeof PaymentResponseSchema>

export const PrintResponseSchema = Schema.Struct({
  DocumentQualifier: DocumentQualifierSchema.annotate({
    description:
      'Qualification of the document to print to the Cashier or the Customer. Allows the manager of the printer, Sale or POI Terminal, to send information to a physical printer or to use the paper type accordingly.\nPossible values:\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Journal**\n* **SaleReceipt**\n* **Voucher**',
  }),
  Response: ResponseSchema.annotate({ description: 'Result of a message request processing.' }),
})
  .annotate({
    description:
      'It conveys the result of the print, parallel to the message request, except if response not required and absent.\nContent of the Print Response message.',
  })
  .annotate({ identifier: 'PrintResponse' })

export type PrintResponse = Schema.Schema.Type<typeof PrintResponseSchema>

export const CardReaderAPDUResponseSchema = Schema.Struct({
  Response: ResponseSchema.annotate({ description: 'Result of a message request processing.' }),
  APDUData: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^.+$/)).annotate({
      description: 'Data field of the APDU command (Lc + Data).',
    }),
  ),
  CardStatusWords: Schema.String.check(Schema.isPattern(/^.{2,2}$/)).annotate({
    description: 'Status of a smartcard response to a command (SW1-SW2).',
  }),
})
  .annotate({
    description:
      'Content of the Card Reader APDU Response message.\nIt contains the result of the requested service, APDU response sent by the chip of the card in response to the APDU request.',
  })
  .annotate({ identifier: 'CardReaderAPDUResponse' })

export type CardReaderAPDUResponse = Schema.Schema.Type<typeof CardReaderAPDUResponseSchema>

export const ReconciliationResponseSchema = Schema.Struct({
  Response: ResponseSchema.annotate({ description: 'Result of a message request processing.' }),
  ReconciliationType: ReconciliationTypeSchema.annotate({
    description:
      'Type of Reconciliation requested by the Sale to the POI.\nPossible values:\n* **AcquirerReconciliation**\n* **AcquirerSynchronisation**\n* **PreviousReconciliation**\n* **SaleReconciliation**',
  }),
  POIReconciliationID: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]*$/)).annotate({
      description:
        'Identification of the reconciliation period between Sale and POI.\nAbsent if ReconciliationType is `AcquirerReconciliation`.',
    }),
  ),
  TransactionTotals: Schema.optionalKey(
    Schema.Array(TransactionTotalsSchema).annotate({
      description:
        'Result of the Sale to POI Reconciliation processing.\nIf `Response.Result` is Success.',
    }),
  ),
})
  .annotate({
    description:
      'It conveys Information related to the Reconciliation transaction processed by the POI System.\nContent of the Reconciliation Response message.',
  })
  .annotate({ identifier: 'ReconciliationResponse' })

export type ReconciliationResponse = Schema.Schema.Type<typeof ReconciliationResponseSchema>

export const ReversalResponseSchema = Schema.Struct({
  Response: ResponseSchema.annotate({ description: 'Result of a message request processing.' }),
  POIData: Schema.optionalKey(
    POIDataSchema.annotate({
      description: 'Data related to the POI System.\nIf Result is Success.',
    }),
  ),
  OriginalPOITransaction: Schema.optionalKey(OriginalPOITransactionSchema),
  ReversedAmount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99999999.999999),
    ).annotate({ description: 'Amount of the payment or loyalty to reverse.\nCopy.' }),
  ),
  PaymentReceipt: Schema.optionalKey(Schema.Array(PaymentReceiptSchema)),
})
  .annotate({
    description:
      'It conveys Information related to the reversal processed by the POI System.\nContent of the Reversal Response message.',
  })
  .annotate({ identifier: 'ReversalResponse' })

export type ReversalResponse = Schema.Schema.Type<typeof ReversalResponseSchema>

export const StoredValueResponseSchema = Schema.Struct({
  Response: ResponseSchema.annotate({ description: 'Result of a message request processing.' }),
  SaleData: SaleDataSchema.annotate({ description: 'Data related to the Sale System.' }),
  POIData: POIDataSchema.annotate({ description: 'Data related to the POI System.' }),
  StoredValueResult: Schema.optionalKey(
    Schema.Array(StoredValueResultSchema).annotate({
      description:
        'Result of loading/reloading a stored value card.\nIf StoredValueResponse.Result is Success or Partial, one entry per StoredValueRequest.StoredValueData loaded or activated.',
    }),
  ),
  PaymentReceipt: Schema.optionalKey(Schema.Array(PaymentReceiptSchema)),
})
  .annotate({
    description:
      'It conveys Information related to the Stored Value transaction processed by the POI System.\nContent of the Stored Value Response message.',
  })
  .annotate({ identifier: 'StoredValueResponse' })

export type StoredValueResponse = Schema.Schema.Type<typeof StoredValueResponseSchema>

export const RepeatedResponseMessageBodySchema = Schema.Struct({
  LoyaltyResponse: Schema.optionalKey(LoyaltyResponseSchema),
  PaymentResponse: Schema.optionalKey(PaymentResponseSchema),
  ReversalResponse: Schema.optionalKey(ReversalResponseSchema),
  StoredValueResponse: Schema.optionalKey(StoredValueResponseSchema),
  CardAcquisitionResponse: Schema.optionalKey(CardAcquisitionResponseSchema),
  CardReaderAPDUResponse: Schema.optionalKey(CardReaderAPDUResponseSchema),
}).annotate({ identifier: 'RepeatedResponseMessageBody' })

export type RepeatedResponseMessageBody = Schema.Schema.Type<
  typeof RepeatedResponseMessageBodySchema
>

export const RepeatedMessageResponseSchema = Schema.Struct({
  MessageHeader: MessageHeaderSchema,
  RepeatedResponseMessageBody: RepeatedResponseMessageBodySchema,
}).annotate({ identifier: 'RepeatedMessageResponse' })

export type RepeatedMessageResponse = Schema.Schema.Type<typeof RepeatedMessageResponseSchema>

export const TransactionStatusResponseSchema = Schema.Struct({
  Response: ResponseSchema.annotate({ description: 'Result of a message request processing.' }),
  MessageReference: Schema.optionalKey(
    MessageReferenceSchema.annotate({
      description:
        'Identification of a previous POI transaction.\nIf `Response.Result` is Success.',
    }),
  ),
  RepeatedMessageResponse: Schema.optionalKey(
    RepeatedMessageResponseSchema.annotate({
      description:
        'Content of the requested Message Response.\nIf Result is Success (process completed).',
    }),
  ),
})
  .annotate({
    description:
      'Content of the TransactionStatus Response message.\nIt conveys Information related to the status of the last or current Payment, Loyalty or Reversal transaction.',
  })
  .annotate({ identifier: 'TransactionStatusResponse' })

export type TransactionStatusResponse = Schema.Schema.Type<typeof TransactionStatusResponseSchema>

export const SaleToPOIResponseSchema = Schema.Struct({
  MessageHeader: MessageHeaderSchema,
  BalanceInquiryResponse: Schema.optionalKey(
    BalanceInquiryResponseSchema.annotate({
      description: 'Content of the Balance Inquiry Response message.',
    }),
  ),
  CardAcquisitionResponse: Schema.optionalKey(
    CardAcquisitionResponseSchema.annotate({
      description: 'Content of the Card Acquisition Response message.',
    }),
  ),
  AdminResponse: Schema.optionalKey(
    AdminResponseSchema.annotate({ description: 'Content of the Admin Response message.' }),
  ),
  DiagnosisResponse: Schema.optionalKey(
    DiagnosisResponseSchema.annotate({ description: 'Content of the Diagnosis Response message.' }),
  ),
  DisplayResponse: Schema.optionalKey(
    DisplayResponseSchema.annotate({ description: 'Content of the Display Response message.' }),
  ),
  EnableServiceResponse: Schema.optionalKey(
    EnableServiceResponseSchema.annotate({
      description: 'Content of the Enable Service Response message.',
    }),
  ),
  GetTotalsResponse: Schema.optionalKey(
    GetTotalsResponseSchema.annotate({
      description: 'Content of the Get Totals Response message.',
    }),
  ),
  InputResponse: Schema.optionalKey(
    InputResponseSchema.annotate({ description: 'Content of the Input Response message.' }),
  ),
  LoginResponse: Schema.optionalKey(
    LoginResponseSchema.annotate({ description: 'Content of the Login Response message.' }),
  ),
  LogoutResponse: Schema.optionalKey(
    LogoutResponseSchema.annotate({ description: 'Content of the Logout Response message.' }),
  ),
  LoyaltyResponse: Schema.optionalKey(
    LoyaltyResponseSchema.annotate({ description: 'Content of the Loyalty Response message.' }),
  ),
  PaymentResponse: Schema.optionalKey(
    PaymentResponseSchema.annotate({ description: 'Content of the Payment Response message.' }),
  ),
  PrintResponse: Schema.optionalKey(
    PrintResponseSchema.annotate({ description: 'Content of the Print Response message.' }),
  ),
  CardReaderAPDUResponse: Schema.optionalKey(
    CardReaderAPDUResponseSchema.annotate({
      description: 'Content of the Card Reader APDU Response message.',
    }),
  ),
  ReconciliationResponse: Schema.optionalKey(
    ReconciliationResponseSchema.annotate({
      description: 'Content of the Reconciliation Response message.',
    }),
  ),
  ReversalResponse: Schema.optionalKey(
    ReversalResponseSchema.annotate({ description: 'Content of the Reversal Response message.' }),
  ),
  StoredValueResponse: Schema.optionalKey(
    StoredValueResponseSchema.annotate({
      description: 'Content of the Stored Value Response message.',
    }),
  ),
  TransactionStatusResponse: Schema.optionalKey(
    TransactionStatusResponseSchema.annotate({
      description: 'Content of the TransactionStatus Response message.',
    }),
  ),
})
  .annotate({
    description:
      'The SaleToPOIResponse message pair is a container for the response message content. It contains a MessageHeader and a message body.',
  })
  .annotate({ identifier: 'SaleToPOIResponse' })

export type SaleToPOIResponse = Schema.Schema.Type<typeof SaleToPOIResponseSchema>

export const TerminalAPIResponseSchema = Schema.Struct({
  SaleToPOIResponse: SaleToPOIResponseSchema,
})
  .annotate({ description: 'The response payload of the Adyen Terminal API.' })
  .annotate({ identifier: 'TerminalAPIResponse' })

export type TerminalAPIResponse = Schema.Schema.Type<typeof TerminalAPIResponseSchema>

export const SecurityTrailerSchema = Schema.Struct({
  AdyenCryptoVersion: Schema.Number.check(Schema.isInt()),
  KeyIdentifier: Schema.String.check(Schema.isPattern(/^.+$/)),
  KeyVersion: Schema.Number.check(Schema.isInt()),
  Nonce: Schema.String.check(Schema.isPattern(/^.+$/)),
  Hmac: Schema.String.check(Schema.isPattern(/^.+$/)),
})
  .annotate({
    description:
      'It contains information related to the security of the message.\nSecurityTrailer as used by Adyen.',
  })
  .annotate({ identifier: 'SecurityTrailer' })

export type SecurityTrailer = Schema.Schema.Type<typeof SecurityTrailerSchema>

export const AbortResponseSchema = Schema.Struct({})
  .annotate({
    description:
      'A successful `AbortRequest` returns a response with a **200 OK** HTTP status code and no body.',
  })
  .annotate({ identifier: 'AbortResponse' })

export type AbortResponse = Schema.Schema.Type<typeof AbortResponseSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
