import * as z from 'zod'

export const TokenRequestedTypeSchema = z
  .enum(['Transaction', 'Customer'])
  .meta({
    description:
      'Type of token replacing the PAN of a payment card to identify the payment mean of the customer. It allows, for a merchant, to use a token for a transaction only or for a longer period.\nPossible values:\n* **Transaction**\n* **Customer**',
  })
  .meta({ ref: 'TokenRequestedType' })

export type TokenRequestedType = z.infer<typeof TokenRequestedTypeSchema>

export const CustomerOrderReqSchema = z
  .array(z.enum(['Open', 'Closed', 'Both']))
  .meta({
    description:
      'List of customer order open, closed or both to be sent in the response messages.\nPossible values:\n* **Both**\n* **Closed**\n* **Open**',
  })
  .meta({ ref: 'CustomerOrderReq' })

export type CustomerOrderReq = z.infer<typeof CustomerOrderReqSchema>

export const TrackFormatSchema = z
  .enum(['ISO', 'JIS-I', 'JIS-II', 'AAMVA', 'CMC-7', 'E-13B'])
  .meta({
    description:
      'Magnetic track or magnetic ink characters line.\nPossible values:\n* **ISO**\n* **JIS-I**\n* **JIS-II**\n* **AAMVA**\n* **CMC-7**\n* **E-13B**',
  })
  .meta({ ref: 'TrackFormat' })

export type TrackFormat = z.infer<typeof TrackFormatSchema>

export const EntryModeSchema = z
  .array(
    z.enum([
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
  )
  .meta({ ref: 'EntryMode' })

export type EntryMode = z.infer<typeof EntryModeSchema>

export const ResultSchema = z
  .enum(['Success', 'Failure', 'Partial'])
  .meta({ description: '\nPossible values:\n* **Success**\n* **Failure**\n* **Partial**' })
  .meta({ ref: 'Result' })

export type Result = z.infer<typeof ResultSchema>

export const ErrorConditionSchema = z
  .enum([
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
  .meta({
    description:
      '\nPossible values:\n* **Aborted**\n* **Busy**\n* **Cancel**\n* **DeviceOut**\n* **InsertedCard**\n* **InProgress**\n* **LoggedOut**\n* **MessageFormat**\n* **NotAllowed**\n* **NotFound**\n* **PaymentRestriction**\n* **Refusal**\n* **UnavailableDevice**\n* **UnavailableService**\n* **InvalidCard**\n* **UnreachableHost**\n* **WrongPIN**',
  })
  .meta({ ref: 'ErrorCondition' })

export type ErrorCondition = z.infer<typeof ErrorConditionSchema>

export const GlobalStatusSchema = z
  .enum(['OK', 'Busy', 'Maintenance', 'Unreachable'])
  .meta({
    description: '\nPossible values:\n* **OK**\n* **Busy**\n* **Maintenance**\n* **Unreachable**',
  })
  .meta({ ref: 'GlobalStatus' })

export type GlobalStatus = z.infer<typeof GlobalStatusSchema>

export const PrinterStatusSchema = z
  .enum(['OK', 'PaperLow', 'NoPaper', 'PaperJam', 'OutOfOrder'])
  .meta({
    description:
      'Indicates if the printer is working and usable.\nPossible values:\n* **OK**\n* **PaperLow**\n* **NoPaper**\n* **PaperJam**\n* **OutOfOrder**',
  })
  .meta({ ref: 'PrinterStatus' })

export type PrinterStatus = z.infer<typeof PrinterStatusSchema>

export const DeviceSchema = z
  .enum(['CashierDisplay', 'CustomerDisplay', 'CashierInput', 'CustomerInput'])
  .meta({
    description:
      '\nPossible values:\n* **CashierDisplay**\n* **CustomerDisplay**\n* **CashierInput**\n* **CustomerInput**',
  })
  .meta({ ref: 'Device' })

export type Device = z.infer<typeof DeviceSchema>

export const InfoQualifySchema = z
  .enum([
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
  .meta({
    description:
      '\nPossible values:\n* **Status**\n* **Error**\n* **Display**\n* **Sound**\n* **Input**\n* **POIReplication**\n* **CustomerAssistance**\n* **Receipt**\n* **Document**\n* **Voucher**',
  })
  .meta({ ref: 'InfoQualify' })

export type InfoQualify = z.infer<typeof InfoQualifySchema>

export const OutputFormatSchema = z
  .enum(['MessageRef', 'Text', 'XHTML', 'BarCode'])
  .meta({
    description:
      'Format of the content to display or print. Display or print device function.\nPossible values:\n* **MessageRef**\n* **Text**\n* **XHTML**\n* **BarCode**',
  })
  .meta({ ref: 'OutputFormat' })

export type OutputFormat = z.infer<typeof OutputFormatSchema>

export const CharacterWidthSchema = z
  .enum(['SingleWidth', 'DoubleWidth'])
  .meta({ description: '\nPossible values:\n* **SingleWidth**\n* **DoubleWidth**' })
  .meta({ ref: 'CharacterWidth' })

export type CharacterWidth = z.infer<typeof CharacterWidthSchema>

export const CharacterHeightSchema = z
  .enum(['SingleHeight', 'DoubleHeight', 'HalfHeight'])
  .meta({
    description: '\nPossible values:\n* **SingleHeight**\n* **DoubleHeight**\n* **HalfHeight**',
  })
  .meta({ ref: 'CharacterHeight' })

export type CharacterHeight = z.infer<typeof CharacterHeightSchema>

export const CharacterStyleSchema = z
  .enum(['Normal', 'Bold', 'Italic', 'Underline'])
  .meta({
    description: '\nPossible values:\n* **Normal**\n* **Bold**\n* **Italic**\n* **Underline**',
  })
  .meta({ ref: 'CharacterStyle' })

export type CharacterStyle = z.infer<typeof CharacterStyleSchema>

export const AlignmentSchema = z
  .enum(['Left', 'Right', 'Centred', 'Justified'])
  .meta({
    description: '\nPossible values:\n* **Left**\n* **Right**\n* **Centred**\n* **Justified**',
  })
  .meta({ ref: 'Alignment' })

export type Alignment = z.infer<typeof AlignmentSchema>

export const MenuEntryTagSchema = z
  .enum(['Selectable', 'NonSelectable', 'SubMenu', 'NonSelectableSubMenu'])
  .meta({
    description:
      'Characteristics related to the selection of a menu entry.\nPossible values:\n* **Selectable**\n* **NonSelectable**\n* **SubMenu**\n* **NonSelectableSubMenu**',
  })
  .meta({ ref: 'MenuEntryTag' })

export type MenuEntryTag = z.infer<typeof MenuEntryTagSchema>

export const TransactionActionSchema = z
  .enum(['StartTransaction', 'AbortTransaction'])
  .meta({
    description:
      'Action to realise on a transaction. In an `EnableService` request message:\n  - Starts a transaction by a swipe-ahead mechanism, with the services which are enabled.\n  - Aborts a swipe-ahead transaction or started by a `CardAcquisition`, and not followed by a service request from the Sale System to complete the transaction.\nPossible values:\n* **StartTransaction**\n* **AbortTransaction**',
  })
  .meta({ ref: 'TransactionAction' })

export type TransactionAction = z.infer<typeof TransactionActionSchema>

export const ServicesEnabledSchema = z
  .array(z.enum(['CardAcquisition', 'Payment', 'Loyalty']))
  .meta({
    description:
      'Services which are enabled before the start-up of a transaction.\nMandatory if `TransactionAction` is `StartTransaction`, absent if not.\nPossible values:\n* **CardAcquisition**\n* **Loyalty**\n* **Payment**',
  })
  .meta({ ref: 'ServicesEnabled' })

export type ServicesEnabled = z.infer<typeof ServicesEnabledSchema>

export const PaymentTypeSchema = z
  .enum([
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
  .meta({
    description:
      '\nPossible values:\n* **Normal**\n* **Refund**\n* **OneTimeReservation**\n* **FirstReservation**\n* **UpdateReservation**\n* **Completion**\n* **CashAdvance**\n* **CashDeposit**\n* **Recurring**\n* **Instalment**\n* **IssuerInstalment**\n* **PaidOut**',
  })
  .meta({ ref: 'PaymentType' })

export type PaymentType = z.infer<typeof PaymentTypeSchema>

export const PaymentInstrumentTypeSchema = z
  .enum(['Card', 'Check', 'Mobile', 'StoredValue', 'Cash'])
  .meta({
    description:
      '\nPossible values:\n* **Card**\n* **Check**\n* **Mobile**\n* **StoredValue**\n* **Cash**',
  })
  .meta({ ref: 'PaymentInstrumentType' })

export type PaymentInstrumentType = z.infer<typeof PaymentInstrumentTypeSchema>

export const TypeCodeSchema = z
  .enum(['Personal', 'Company'])
  .meta({ description: '\nPossible values:\n* **Personal**\n* **Company**' })
  .meta({ ref: 'TypeCode' })

export type TypeCode = z.infer<typeof TypeCodeSchema>

export const StoredValueAccountTypeSchema = z
  .enum(['GiftCard', 'PhoneCard', 'Other'])
  .meta({ description: '\nPossible values:\n* **GiftCard**\n* **PhoneCard**\n* **Other**' })
  .meta({ ref: 'StoredValueAccountType' })

export type StoredValueAccountType = z.infer<typeof StoredValueAccountTypeSchema>

export const IdentificationTypeSchema = z
  .enum(['PAN', 'ISOTrack2', 'BarCode', 'AccountNumber', 'PhoneNumber'])
  .meta({
    description:
      '\nPossible values:\n* **PAN**\n* **ISOTrack2**\n* **BarCode**\n* **AccountNumber**\n* **PhoneNumber**',
  })
  .meta({ ref: 'IdentificationType' })

export type IdentificationType = z.infer<typeof IdentificationTypeSchema>

export const IdentificationSupportSchema = z
  .enum(['NoCard', 'LoyaltyCard', 'HybridCard', 'LinkedCard'])
  .meta({
    description:
      'Support of the loyalty account identification. Allows knowing where and how you have found the loyalty account identification.\nPossible values:\n* **NoCard**\n* **LoyaltyCard**\n* **HybridCard**\n* **LinkedCard**',
  })
  .meta({ ref: 'IdentificationSupport' })

export type IdentificationSupport = z.infer<typeof IdentificationSupportSchema>

export const InstalmentTypeSchema = z
  .enum(['DeferredInstalments', 'EqualInstalments', 'InequalInstalments'])
  .meta({
    description:
      'Type of instalment transaction. For requesting an instalment payment transaction.\nPossible values:\n* **DeferredInstalments**\n* **EqualInstalments**\n* **InequalInstalments**',
  })
  .meta({ ref: 'InstalmentType' })

export type InstalmentType = z.infer<typeof InstalmentTypeSchema>

export const PeriodUnitSchema = z
  .enum(['Daily', 'Weekly', 'Monthly', 'Annual'])
  .meta({
    description:
      'Type of instalment transaction.\nPossible values:\n* **Daily**\n* **Weekly**\n* **Monthly**\n* **Annual**',
  })
  .meta({ ref: 'PeriodUnit' })

export type PeriodUnit = z.infer<typeof PeriodUnitSchema>

export const LoyaltyHandlingSchema = z
  .enum(['Forbidden', 'Processed', 'Allowed', 'Proposed', 'Required'])
  .meta({
    description:
      '\nPossible values:\n* **Forbidden**\n* **Processed**\n* **Allowed**\n* **Proposed**\n* **Required**',
  })
  .meta({ ref: 'LoyaltyHandling' })

export type LoyaltyHandling = z.infer<typeof LoyaltyHandlingSchema>

export const ForceEntryModeSchema = z
  .array(
    z.enum([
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
  )
  .meta({ ref: 'ForceEntryMode' })

export type ForceEntryMode = z.infer<typeof ForceEntryModeSchema>

export const DocumentQualifierSchema = z
  .enum(['SaleReceipt', 'CashierReceipt', 'CustomerReceipt', 'Document', 'Voucher', 'Journal'])
  .meta({
    description:
      '\nPossible values:\n* **SaleReceipt**\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Voucher**\n* **Journal**',
  })
  .meta({ ref: 'DocumentQualifier' })

export type DocumentQualifier = z.infer<typeof DocumentQualifierSchema>

export const AuthenticationMethodSchema = z
  .array(
    z.enum([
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
  .meta({
    description:
      'Method for customer authentication. Allows the Sale System informed about customer authentication for the payment transaction.\nPossible values:\n* **Bypass**\n* **ManualVerification**\n* **MerchantAuthentication**\n* **OfflinePIN**\n* **OnlinePIN**\n* **PaperSignature**\n* **SecureCertificate**\n* **SecureNoCertificate**\n* **SecuredChannel**\n* **SignatureCapture**\n* **UnknownMethod**',
  })
  .meta({ ref: 'AuthenticationMethod' })

export type AuthenticationMethod = z.infer<typeof AuthenticationMethodSchema>

export const StoredValueTransactionTypeSchema = z
  .enum(['Reserve', 'Activate', 'Load', 'Unload', 'Reverse', 'Duplicate'])
  .meta({
    description:
      '\nPossible values:\n* **Reserve**\n* **Activate**\n* **Load**\n* **Unload**\n* **Reverse**\n* **Duplicate**',
  })
  .meta({ ref: 'StoredValueTransactionType' })

export type StoredValueTransactionType = z.infer<typeof StoredValueTransactionTypeSchema>

export const ReversalReasonSchema = z
  .enum(['CustCancel', 'MerchantCancel', 'Malfunction', 'Unable2Compl'])
  .meta({
    description:
      'Reason of the payment or loyalty reversal.\nPossible values:\n* **CustCancel**\n* **MerchantCancel**\n* **Malfunction**\n* **Unable2Compl**',
  })
  .meta({ ref: 'ReversalReason' })

export type ReversalReason = z.infer<typeof ReversalReasonSchema>

export const ReconciliationTypeSchema = z
  .enum([
    'SaleReconciliation',
    'AcquirerSynchronisation',
    'AcquirerReconciliation',
    'PreviousReconciliation',
  ])
  .meta({
    description:
      '\nPossible values:\n* **SaleReconciliation**\n* **AcquirerSynchronisation**\n* **AcquirerReconciliation**\n* **PreviousReconciliation**',
  })
  .meta({ ref: 'ReconciliationType' })

export type ReconciliationType = z.infer<typeof ReconciliationTypeSchema>

export const TransactionTypeSchema = z
  .enum([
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
  .meta({
    description:
      '\nPossible values:\n* **Debit**\n* **Credit**\n* **ReverseDebit**\n* **ReverseCredit**\n* **OneTimeReservation**\n* **CompletedDeffered**\n* **FirstReservation**\n* **UpdateReservation**\n* **CompletedReservation**\n* **CashAdvance**\n* **IssuerInstalment**\n* **Declined**\n* **Failed**\n* **Award**\n* **ReverseAward**\n* **Redemption**\n* **ReverseRedemption**\n* **Rebate**\n* **ReverseRebate**',
  })
  .meta({ ref: 'TransactionType' })

export type TransactionType = z.infer<typeof TransactionTypeSchema>

export const TotalDetailsSchema = z
  .array(z.enum(['POIID', 'SaleID', 'OperatorID', 'ShiftNumber', 'TotalsGroupID']))
  .meta({
    description:
      'Indicates the hierarchical structure of the reconciliation result of the Sale to POI reconciliation.\nRequired to present totals per value of element included in this cluster (POI Terminal, Sale Terminal, Cashier, Shift, TotalsGroupID).\nPossible values:\n* **OperatorID**\n* **POIID**\n* **SaleID**\n* **ShiftNumber**\n* **TotalsGroupID**',
  })
  .meta({ ref: 'TotalDetails' })

export type TotalDetails = z.infer<typeof TotalDetailsSchema>

export const AccountTypeSchema = z
  .enum([
    'Default',
    'Savings',
    'Checking',
    'CreditCard',
    'Universal',
    'Investment',
    'CardTotals',
    'EpurseCard',
  ])
  .meta({
    description:
      'Type of cardholder account used for the transaction. Allows a cardholder to select the type of account used for the transaction.\nPossible values:\n* **Default**\n* **Savings**\n* **Checking**\n* **CreditCard**\n* **Universal**\n* **Investment**\n* **CardTotals**\n* **EpurseCard**',
  })
  .meta({ ref: 'AccountType' })

export type AccountType = z.infer<typeof AccountTypeSchema>

export const MessageCategorySchema = z
  .enum([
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
  .meta({
    description:
      '\nPossible values:\n* **Abort**\n* **Admin**\n* **BalanceInquiry**\n* **CardAcquisition**\n* **Diagnosis**\n* **Display**\n* **EnableService**\n* **Event**\n* **GetTotals**\n* **Input**\n* **InputUpdate**\n* **Login**\n* **Logout**\n* **Loyalty**\n* **Payment**\n* **Print**\n* **Reconciliation**\n* **Reversal**\n* **StoredValue**\n* **TransactionStatus**\n* **None**',
  })
  .meta({ ref: 'MessageCategory' })

export type MessageCategory = z.infer<typeof MessageCategorySchema>

export const MessageTypeSchema = z
  .enum(['Request', 'Response', 'Notification'])
  .meta({ description: '\nPossible values:\n* **Request**\n* **Response**\n* **Notification**' })
  .meta({ ref: 'MessageType' })

export type MessageType = z.infer<typeof MessageTypeSchema>

export const MessageClassSchema = z
  .enum(['Service', 'Device', 'Event'])
  .meta({ description: '\nPossible values:\n* **Service**\n* **Device**\n* **Event**' })
  .meta({ ref: 'MessageClass' })

export type MessageClass = z.infer<typeof MessageClassSchema>

export const EventToNotifySchema = z
  .enum([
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
  .meta({
    description:
      'Event the POI notifies to the Sale System.\nPossible values:\n* **BeginMaintenance**\n* **EndMaintenance**\n* **Shutdown**\n* **Initialised**\n* **OutOfOrder**\n* **Completed**\n* **Abort**\n* **SaleWakeUp**\n* **SaleAdmin**\n* **CustomerLanguage**\n* **KeyPressed**\n* **SecurityAlarm**\n* **StopAssistance**\n* **CardInserted**\n* **CardRemoved**\n* **Reject**\n* **UseAnotherCardForPreauth**\n* **ScanBarcodeResult**',
  })
  .meta({ ref: 'EventToNotify' })

export type EventToNotify = z.infer<typeof EventToNotifySchema>

export const InputCommandSchema = z
  .enum([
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
  .meta({
    description:
      '\nPossible values:\n* **GetAnyKey**\n* **GetConfirmation**\n* **SiteManager**\n* **TextString**\n* **DigitString**\n* **DecimalString**\n* **GetFunctionKey**\n* **GetMenuEntry**\n* **Password**',
  })
  .meta({ ref: 'InputCommand' })

export type InputCommand = z.infer<typeof InputCommandSchema>

export const ResponseModeSchema = z
  .enum(['NotRequired', 'Immediate', 'PrintEnd', 'SoundEnd'])
  .meta({
    description:
      '\nPossible values:\n* **NotRequired**\n* **Immediate**\n* **PrintEnd**\n* **SoundEnd**',
  })
  .meta({ ref: 'ResponseMode' })

export type ResponseMode = z.infer<typeof ResponseModeSchema>

export const SaleToIssuerDataSchema = z
  .object({
    StatementReference: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Label to print on the bank statement.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Sale information intended for the Issuer.\nThe POI System receives this information and sends it to the Acquirer for the Issuer without any change.',
  })
  .meta({ ref: 'SaleToIssuerData' })

export type SaleToIssuerData = z.infer<typeof SaleToIssuerDataSchema>

export const TrackDataSchema = z
  .object({
    TrackNumb: z
      .int()
      .min(1)
      .max(3)
      .default(2)
      .meta({ description: 'Card track number.' })
      .exactOptional(),
    TrackFormat: TrackFormatSchema.meta({
      description:
        'Card track format.\nPossible values:\n* **AAMVA**\n* **CMC-7**\n* **E-13B**\n* **ISO**\n* **JIS-I**\n* **JIS-II**',
    }).exactOptional(),
    TrackValue: z
      .string()
      .regex(/^.{1,104}$/)
      .meta({ description: 'Card track content.' }),
  })
  .meta({
    description:
      'Magnetic track or magnetic ink characters line.\nISO 7813 - ISO 4909.\nGeneric data structure for a card track, used when the magstripe card reader is located on the Sale Terminal, or for magstripe Card Reader device request. The data structure is also used to store the line at the bottom of a bank check.',
  })
  .meta({ ref: 'TrackData' })

export type TrackData = z.infer<typeof TrackDataSchema>

export const SensitiveCardDataSchema = z
  .object({
    PAN: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({ description: 'Primary Account Number.' })
      .exactOptional(),
    CardSeqNumb: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({ description: 'Card Sequence Number.\nIf EntryMode is File, Keyed, or Manual.' })
      .exactOptional(),
    ExpiryDate: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({ description: 'Date after which the card cannot be used.\nIf EntryMode is File.' })
      .exactOptional(),
    TrackData: z
      .array(TrackDataSchema)
      .meta({
        description:
          'Magnetic track or magnetic ink characters line.\nIf EntryMode is MagStripe or RFID .',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This data structure could be CMS protected (EnvelopedData). In this case the data structure SensitiveCardData is replaced by the data structure ProtectedCardData of type ContentInformationType.\nWhen this data is protected, the exact content is unknown by the Sale System, and might include\nall the information which are required by an external backup POI Server to make a batch payment\ntransaction in case of problem with the POI System.\nSensitive information related to the payment card, entered or read\nby the Sale System.',
  })
  .meta({ ref: 'SensitiveCardData' })

export type SensitiveCardData = z.infer<typeof SensitiveCardDataSchema>

export const PaymentTokenSchema = z
  .object({
    TokenRequestedType: TokenRequestedTypeSchema.meta({
      description:
        'Type of token replacing the PAN of a payment card to identify the payment\n mean of the customer. It allows, for a merchant, to use a token for a transaction\n only or for a longer period.\nPossible values:\n* **Customer**\n* **Transaction**',
    }),
    TokenValue: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Payment token replacing the PAN of the payment card to identify the payment\n mean of the customer.',
      }),
    ExpiryDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiry date and time. Limits the validity of a payment token.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Surrogate of the PAN (Primary Account Number) of the payment card to\n identify the payment mean of the customer. It allows, for a merchant, to identify\n the customer.',
  })
  .meta({ ref: 'PaymentToken' })

export type PaymentToken = z.infer<typeof PaymentTokenSchema>

export const CardDataSchema = z
  .object({
    PaymentBrand: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Type of payment card.\nIf card PAN is readable.\nIndicates the card used to pay in the PaymentResponse. Sent in the CardAcquisitionResponse, to leave the Cashier to choose between several applications in a smartcard, or several brand in a co-branded card. In this case, the CardAcquisitionRequest.ForceCustomerSelectionFlag must contain the value False. Brands are part of the POI and Sale Systems configurations.',
      })
      .exactOptional(),
    MaskedPan: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Masked Primary Account Number\nPart of the PAN is replaced by a string of * characters, to identify a customer account or relationship. Presence of this data element, which replace the PAN when SensitiveCardData is protected and replaced by ProtectedCardData. Alternatively the MaskedPAN can be used as a token to identify a customer.',
      })
      .exactOptional(),
    PaymentAccountRef: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Reference of the PAN, which identifies the PAN or the card uniquely, named also PAR (Payment Account Reference). This reference may be defined by the card issuer or by a token service provider under the control of the card issuer, and cannot be used for a payment transaction.',
      })
      .exactOptional(),
    EntryMode: EntryModeSchema.meta({
      description:
        'Entry mode of the payment instrument information. In the Payment, Loyalty or StoredValue Request messages, it informs the POI System the entry mode of the payment instrument information when read by the Sale Terminal. In the Payment, Loyalty or StoredValue Response messages, it informs the Sale System the entry mode of the payment instrument.\nPossible values:\n* **Contactless**\n* **File**\n* **ICC**\n* **Keyed**\n* **MagStripe**\n* **Manual**\n* **Mobile**\n* **RFID**\n* **Scanned**\n* **SynchronousICC**\n* **Tapped**',
    }).exactOptional(),
    CardCountryCode: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({
        description: 'Country Code attached to the card (3 numerics).\nIf available in the card.',
      })
      .exactOptional(),
    ProtectedCardData: z
      .string()
      .meta({
        description:
          'Sensitive information related to the payment card, protected by CMS.\nSensitiveCardData protected by CMS EnvelopedData.',
      })
      .exactOptional(),
    SensitiveCardData: SensitiveCardDataSchema.meta({
      description:
        'Sensitive information related to the payment card, entered or read by the Sale System.\nIf structure non empty and unprotected.',
    }).exactOptional(),
    PaymentToken: PaymentTokenSchema.meta({
      description:
        'Surrogate of the PAN (Primary Account Number) of the payment card to identify the payment mean of the customer. It allows, for a merchant, to identify the customer.\nRestriction of product payable by a card.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Information related to the payment card used for the transaction.\nAllows acquisition of the card data by the Sale System before the Payment, CardAcquisition, or BalanceInquiry request to the POI. It can also be sent in the CardAcquisition response, to be processed by the Sale System.',
  })
  .meta({ ref: 'CardData' })

export type CardData = z.infer<typeof CardDataSchema>

export const TransactionIDTypeSchema = z
  .object({
    TransactionID: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Unique identification of a transaction to identify the transaction on\nthe Sale System (e.g. ticket number), or the POI System.',
      }),
    TimeStamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time of a transaction for the Sale System, the POI System or the Acquirer.\n Ensures the uniqueness of a transaction and indicates the time when the event\n occurs in the EventNotification message.',
      }),
  })
  .meta({ description: 'Identification of a transaction for the Sale System or the POI System.' })
  .meta({ ref: 'TransactionIDType' })

export type TransactionIDType = z.infer<typeof TransactionIDTypeSchema>

export const SaleTerminalDataSchema = z
  .object({
    TotalsGroupID: z
      .string()
      .regex(/^.{1,16}$/)
      .meta({
        description:
          'Identification of a group of transactions on a POI Terminal, having the same Sale features.\nCould be used to group POI for reconciliation or other purpose defined by the Sale System. The default value is assigned by the Login Request.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information related to the software and hardware features of the Sale Terminal.\nSent in the Login Request if a Sale Terminal is involved in the login. In other messages, sent when a logical device is out of order (SaleCapabilities) or when other data have changed or were missing in the Login.',
  })
  .meta({ ref: 'SaleTerminalData' })

export type SaleTerminalData = z.infer<typeof SaleTerminalDataSchema>

export const SaleDataSchema = z
  .object({
    OperatorID: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Identification of the Cashier or Operator.' })
      .exactOptional(),
    OperatorLanguage: z
      .string()
      .regex(/^[A-Za-z]{2,2}$/)
      .meta({ description: 'Language of the Cashier or Operator.\nIf different from the Login.' })
      .exactOptional(),
    ShiftNumber: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Shift number.\nIf different from the Login, see Login SaleData.' })
      .exactOptional(),
    SaleTransactionID: TransactionIDTypeSchema.meta({
      description: 'Identification of a Sale transaction.',
    }),
    SaleReferenceID: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Identification of a Sale global transaction for a sequence of related POI transactions.\nIf payment reservation.',
      })
      .exactOptional(),
    SaleTerminalData: SaleTerminalDataSchema.meta({
      description:
        'Information related to the software and hardware features of the Sale Terminal.\nIf content is not empty.',
    }).exactOptional(),
    TokenRequestedType: TokenRequestedTypeSchema.meta({
      description:
        'Type of token replacing the PAN of a payment card to identify the payment\n mean of the customer. It allows, for a merchant, to use a token for a transaction\n only or for a longer period.\nPossible values:\n* **Customer**\n* **Transaction**',
    }).exactOptional(),
    CustomerOrderID: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Additional and optional identification of a customer order.' })
      .exactOptional(),
    CustomerOrderReq: CustomerOrderReqSchema.meta({
      description:
        'List of customer order open, closed or both to be sent in the response messages.\nPossible values:\n* **Both**\n* **Closed**\n* **Open**',
    }).exactOptional(),
    SaleToPOIData: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Sale information intended for the POI.\nStored with the transaction.' })
      .exactOptional(),
    SaleToAcquirerData: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Sale information intended for the Acquirer.\nSend to the Acquirer if present.',
      })
      .exactOptional(),
    SaleToIssuerData: SaleToIssuerDataSchema.meta({
      description: 'Sale information intended for the Issuer.\nSend to the Acquirer if present.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Data associated with the Sale System, with a particular value during the processing of the payment by the POI, including the cards acquisition.',
  })
  .meta({ ref: 'SaleData' })

export type SaleData = z.infer<typeof SaleDataSchema>

export const POIDataSchema = z
  .object({
    POITransactionID: TransactionIDTypeSchema.meta({
      description: 'Unique identification of a POI transaction for a POI.',
    }),
    POIReconciliationID: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({
        description:
          'Identification of the reconciliation period between Sale and POI.\nIf Result is Success.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Data related to the POI System.\nIn the Message Response, identification of the POI transaction.',
  })
  .meta({ ref: 'POIData' })

export type POIData = z.infer<typeof POIDataSchema>

export const SaleSoftwareSchema = z
  .object({
    ManufacturerID: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Identification of the Manufacturer.' }),
    ApplicationName: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Name of the software product.' }),
    SoftwareVersion: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Version of the software product.' }),
    CertificationCode: z
      .string()
      .regex(/^.+$/)
      .meta({
        description: 'Certification code of the software which manages the Sale to POI protocol.',
      }),
  })
  .meta({
    description:
      'Information related to the software of the Sale System which manages the NEXO Sale to POI protocol.',
  })
  .meta({ ref: 'SaleSoftware' })

export type SaleSoftware = z.infer<typeof SaleSoftwareSchema>

export const POIStatusSchema = z
  .object({
    GlobalStatus: GlobalStatusSchema.meta({
      description:
        'Global status of a POI Server or POI Terminal.\nPossible values:\n* **Busy**\n* **Maintenance**\n* **OK**\n* **Unreachable**',
    }),
    SecurityOKFlag: z
      .boolean()
      .meta({
        description:
          'Indicates if the security module of the POI is working and usable.\nIf security module present.',
      })
      .exactOptional(),
    PEDOKFlag: z
      .boolean()
      .meta({ description: 'Indicates if the PED is working and usable.\nIf PED present.' })
      .exactOptional(),
    CardReaderOKFlag: z
      .boolean()
      .meta({
        description:
          'Indicates if the card readers are working and usable.\nIf card reader device present.',
      })
      .exactOptional(),
    PrinterStatus: PrinterStatusSchema.meta({
      description:
        'Possible values:\n* **NoPaper**\n* **OK**\n* **OutOfOrder**\n* **PaperJam**\n* **PaperLow**',
    }).exactOptional(),
    CommunicationOKFlag: z
      .boolean()
      .meta({
        description:
          'Indicates if the communication infrastructure is working and usable.\nIf communication infrastructure present.',
      })
      .exactOptional(),
    FraudPreventionFlag: z
      .boolean()
      .meta({
        description:
          'Indicates a suspicion of fraud by the POI System.\nCould be set to True by the POI system to notify to the Sale system and the Cashier that a suspicion of fraud had been detected on the POI as an unexpected reboot of the POI.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Indicate the availability of the POI Terminal components. The data element is absent if the component is not part of the POI Terminal.\nState of a POI Terminal.',
  })
  .meta({ ref: 'POIStatus' })

export type POIStatus = z.infer<typeof POIStatusSchema>

export const ResponseSchema = z
  .object({
    Result: ResultSchema.meta({
      description:
        'Result of the processing of the message.\nPossible values:\n* **Failure**\n* **Partial**\n* **Success**',
    }),
    ErrorCondition: ErrorConditionSchema.meta({
      description:
        'Condition that has produced an error on the processing of a message request.\nReturned if Result is not Success.\nPossible values:\n* **Aborted**\n* **Busy**\n* **Cancel**\n* **DeviceOut**\n* **InProgress**\n* **InsertedCard**\n* **InvalidCard**\n* **LoggedOut**\n* **MessageFormat**\n* **NotAllowed**\n* **NotFound**\n* **PaymentRestriction**\n* **Refusal**\n* **UnavailableDevice**\n* **UnavailableService**\n* **UnreachableHost**\n* **WrongPIN**',
    }).exactOptional(),
    AdditionalResponse: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Additional information related to processing status of a message request.\nIf present, the POI logs it for further examination.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Result of a message request processing.\nIf Result is Success, `ErrorCondition` is absent or not used in the processing of the message. In the other cases, the `ErrorCondition` has to be present and can refine the processing of the message response. `AdditionalResponse` gives more information about the success or the failure of the message request processing, for logging without real time involvements.',
  })
  .meta({ ref: 'Response' })

export type Response = z.infer<typeof ResponseSchema>

export const POISoftwareSchema = z
  .object({
    ManufacturerID: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Identification of the Manufacturer. Sent in the Login Request (Response) to identify the Sale System (POI System) manufacturer during the session.',
      }),
    ApplicationName: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Name of the software product. Sent in the Login Request (Response) to identify the Sale System (POI System) product name during the session.',
      }),
    SoftwareVersion: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Version of the software product. Sent in the Login Request (Response) to identify the version of the Sale System (POI System) product software during the session.',
      }),
    CertificationCode: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Certification code of the software which manages the Sale to POI protocol. Sent in the Login Request (Response) to get the certification code of the Sale System (POI System) product software. This code can be a software checksum or any number associated with the software.',
      }),
  })
  .meta({
    description:
      'Information related to the software of the POI System which manages the Sale to POI protocol. In a session allows identifying the product features of a POI System.',
  })
  .meta({ ref: 'POISoftware' })

export type POISoftware = z.infer<typeof POISoftwareSchema>

export const POISystemDataSchema = z
  .object({
    DateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and Time. In the response, the POI System gives its date and time to the Sale System.',
      }),
    POISoftware: POISoftwareSchema,
    POIStatus: POIStatusSchema.exactOptional(),
  })
  .meta({ ref: 'POISystemData' })

export type POISystemData = z.infer<typeof POISystemDataSchema>

export const OutputTextSchema = z
  .object({
    Text: z.string().meta({ description: 'Content of text message to display, print or play.' }),
    CharacterSet: z
      .int()
      .meta({
        description:
          'Character height of the text string to display or print. Absence of this data element means the characters have normal height.',
      })
      .exactOptional(),
    StartRow: z
      .int()
      .min(1)
      .max(500)
      .meta({ description: 'Row where the text string has to be displayed or printed.' })
      .exactOptional(),
    StartColumn: z
      .int()
      .min(1)
      .max(500)
      .meta({ description: 'Column where the text string has to be displayed or printed.' })
      .exactOptional(),
    CharacterWidth: CharacterWidthSchema.meta({
      description:
        'Character width of the text string to display or print. Absence of this data element means the characters have normal width.\nPossible values:\n* **DoubleWidth**\n* **SingleWidth**',
    }).exactOptional(),
    CharacterHeight: CharacterHeightSchema.meta({
      description:
        'Character height of the text string to display or print. Absence of this data element means the characters have normal height.\nPossible values:\n* **DoubleHeight**\n* **HalfHeight**\n* **SingleHeight**',
    }).exactOptional(),
    CharacterStyle: CharacterStyleSchema.meta({
      description:
        'Typographic style of the sequence of characters to display or print. Absence of this data element means the characters have normal style.\nPossible values:\n* **Bold**\n* **Italic**\n* **Normal**\n* **Underline**',
    }).exactOptional(),
    Alignment: AlignmentSchema.meta({
      description:
        'Alignment of the text string on the display line or print line. Absence of this data element means the characters have normal alignment.\nPossible values:\n* **Centred**\n* **Justified**\n* **Left**\n* **Right**',
    }).exactOptional(),
    EndOfLineFlag: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Indicates if the text is at the end of a line. Allows the display or the print of a new line and a carry-over return characters after the formatted text.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Content of text message to display or print.\nIt conveys information related to the content of the text message and its format. All the data elements related to the format of the text to display or print are parameters valid for the whole text content.',
  })
  .meta({ ref: 'OutputText' })

export type OutputText = z.infer<typeof OutputTextSchema>

export const PredefinedContentSchema = z
  .object({
    ReferenceID: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Identification of a predefined message to display or print.' }),
    Language: z
      .string()
      .regex(/^[A-Za-z]{2,2}$/)
      .meta({ description: 'Identification of a language.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Reference of a predefined message to display or print.\nIt conveys information related to the predefined message.',
  })
  .meta({ ref: 'PredefinedContent' })

export type PredefinedContent = z.infer<typeof PredefinedContentSchema>

export const OutputBarcodeSchema = z
  .object({
    BarcodeValue: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Value with a Barcode coding. The barcode value to display or print.' }),
  })
  .meta({ ref: 'OutputBarcode' })

export type OutputBarcode = z.infer<typeof OutputBarcodeSchema>

export const OutputContentSchema = z
  .object({
    OutputFormat: OutputFormatSchema.meta({
      description:
        'Format of the content to display or print.\nPossible values:\n* **BarCode**\n* **MessageRef**\n* **Text**\n* **XHTML**',
    }),
    PredefinedContent: PredefinedContentSchema.meta({
      description:
        'Reference of a predefined message to display or print.\nMandatory, if `OutputFormat` is MessageRef, not allowed otherwise.',
    }).exactOptional(),
    OutputText: z
      .array(OutputTextSchema)
      .meta({
        description:
          'Content of text message to display or print.\nMandatory, if `OutputFormat` is Text, not allowed otherwise. One instance of `OutputText` per shared format.',
      })
      .exactOptional(),
    OutputXHTML: z
      .string()
      .regex(/^.{0,262144}$/)
      .meta({
        description:
          'XHTML document body containing the message to display or print.\nMandatory if `OutputFormat` is XHTML, not allowed otherwise.',
      })
      .exactOptional(),
    OutputBarcode: OutputBarcodeSchema.meta({
      description:
        'Barcode content to display or print.\nMandatory if `OutputFormat` is Barcode, not allowed otherwise.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Content to display or print.\nThis is a sequence of elements if they have different formats.',
  })
  .meta({ ref: 'OutputContent' })

export type OutputContent = z.infer<typeof OutputContentSchema>

export const MenuEntrySchema = z
  .object({
    MenuEntryTag: MenuEntryTagSchema.meta({
      description:
        'Characteristics related to the selection of a menu entry.\nPossible values:\n* **NonSelectable**\n* **NonSelectableSubMenu**\n* **Selectable**\n* **SubMenu**',
    }).exactOptional(),
    DefaultSelectedFlag: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Selection of a menu entry to be displayed. In Input request message, it allows selection of one or several menu entries before any user action.',
      })
      .exactOptional(),
    OutputFormat: OutputFormatSchema.meta({
      description: 'Possible values:\n* **BarCode**\n* **MessageRef**\n* **Text**\n* **XHTML**',
    }),
    PredefinedContent: PredefinedContentSchema.exactOptional(),
    OutputText: z
      .array(OutputTextSchema)
      .meta({
        description:
          'Content of text message to display or print. It conveys Information related to the content of the text message and its format. All the data elements related to the format of the text to display or print are parameters valid for the whole Text content.',
      })
      .exactOptional(),
    OutputXHTML: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'XHTML document body containing the message to display or print.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An entry of the menu to present to the Cashier.\nIt conveys message text and parameters of the menu entry. This output data could be only provided for an input command, in order to choose an entry of the menu.',
  })
  .meta({ ref: 'MenuEntry' })

export type MenuEntry = z.infer<typeof MenuEntrySchema>

export const DisplayOutputSchema = z
  .object({
    ResponseRequiredFlag: z
      .boolean()
      .default(true)
      .meta({ description: 'Indicates if the message response is required.' })
      .exactOptional(),
    MinimumDisplayTime: z
      .int()
      .min(0)
      .max(999)
      .default(0)
      .meta({ description: 'Number of seconds the message has to be displayed.' })
      .exactOptional(),
    Device: DeviceSchema.meta({
      description:
        'Logical device located on a Sale Terminal or a POI Terminal, in terms of class of information to output (display, print, or store), or input (keyboard) for the Cashier or the Customer.\nPossible values:\n* **CashierDisplay**\n* **CashierInput**\n* **CustomerDisplay**\n* **CustomerInput**',
    }),
    InfoQualify: InfoQualifySchema.meta({
      description:
        'Qualification of the information to sent to an output logical device, to display or print to the Cashier or the Customer. Allows the manager of the device, Sale or POI Terminal, to send the information to a particular physical device or to present the information accordingly.\nPossible values:\n* **CustomerAssistance**\n* **Display**\n* **Document**\n* **Error**\n* **Input**\n* **POIReplication**\n* **Receipt**\n* **Sound**\n* **Status**\n* **Voucher**',
    }),
    OutputContent: OutputContentSchema.meta({ description: 'Content to display or print.' }),
    MenuEntry: z
      .array(MenuEntrySchema)
      .meta({
        description:
          'An entry of the menu to present to the Cashier. It conveys the message text and parameters of the menu entry. This output data could be only provided for an input command, in order to choose an entryof the menu.',
      })
      .exactOptional(),
    OutputSignature: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Vendor-specific signature of the text message to display or print.\nIf protection has to be provided to the vendor on the text to display or print.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information to display and how to process it.\nContains a complete display operation for a Display or an Input Device type. For the Input Devices, Diagnosis and `EnableService`, `ResponseRequiredFlag`, and `MinimumDisplayTime` shall be absent.',
  })
  .meta({ ref: 'DisplayOutput' })

export type DisplayOutput = z.infer<typeof DisplayOutputSchema>

export const LoyaltyAccountIDSchema = z
  .object({
    EntryMode: EntryModeSchema.meta({
      description:
        'Entry mode of the payment instrument information. In the Payment, Loyalty or StoredValue Request messages, it informs the POI System the entry mode of the payment instrument information when read by the Sale Terminal. In the Payment, Loyalty or StoredValue Response messages, it informs the Sale System the entry mode of the payment instrument.\nPossible values:\n* **Contactless**\n* **File**\n* **ICC**\n* **Keyed**\n* **MagStripe**\n* **Manual**\n* **Mobile**\n* **RFID**\n* **Scanned**\n* **SynchronousICC**\n* **Tapped**',
    }),
    IdentificationType: IdentificationTypeSchema.meta({
      description:
        'Type of account identification. In a request message, it informs the POI System the type of the account or card identification, when provided by the Sale Terminal. (e.g. because the card information is a barcode read by the Cashier on a scanner device). In a response message, it informs the Sale System the type of the account or card identification.\nPossible values:\n* **AccountNumber**\n* **BarCode**\n* **ISOTrack2**\n* **PAN**\n* **PhoneNumber**',
    }),
    IdentificationSupport: IdentificationSupportSchema.meta({
      description:
        'Support of the loyalty account identification. Allows knowing where and how you have found the loyalty account identification.\nPossible values:\n* **HybridCard**\n* **LinkedCard**\n* **LoyaltyCard**\n* **NoCard**',
    }).exactOptional(),
    LoyaltyID: z
      .string()
      .meta({
        description: 'Loyalty account identification conforming to the IdentificationType.',
      }),
  })
  .meta({
    description:
      'Identification of a Loyalty account.\nIn the Payment Request message, it allows to identify the loyalty account by the Sale Terminal instead of the POI Terminal (e.g. because the account identification is a bar-code read by the Cashier on a scanner device).',
  })
  .meta({ ref: 'LoyaltyAccountID' })

export type LoyaltyAccountID = z.infer<typeof LoyaltyAccountIDSchema>

export const LoyaltyDataSchema = z
  .object({
    CardAcquisitionReference: TransactionIDTypeSchema.meta({
      description:
        'Reference to the last CardAcquisition, to use the same card.\nIf the loyalty account ID comes from a previous CardAcquisition.',
    }).exactOptional(),
    LoyaltyAccountID: LoyaltyAccountIDSchema.meta({
      description:
        'Identification of a Loyalty account.\nIf loyalty identification of the loyalty account is realised by the Sale System.',
    }).exactOptional(),
  })
  .meta({
    description:
      'In the Payment, Loyalty or Balance Inquiry Request message, it allows the Sale Terminal to send the identification of the loyalty account or an awarded amount or an amount to redeem to the loyalty account.\nData related to a Loyalty program or account.',
  })
  .meta({ ref: 'LoyaltyData' })

export type LoyaltyData = z.infer<typeof LoyaltyDataSchema>

export const CheckDataSchema = z
  .object({
    BankID: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Identification of the bank.\nMandatory if TrackData absent.' })
      .exactOptional(),
    AccountNumber: z
      .string()
      .regex(/^.+$/)
      .meta({
        description: 'Identification of the customer account.\nMandatory if TrackData absent.',
      })
      .exactOptional(),
    CheckNumber: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Identification of the bank check.\nMandatory if TrackData absent.' })
      .exactOptional(),
    TrackData: TrackDataSchema.meta({
      description:
        'Magnetic track or magnetic ink characters line.\nMandatory if CheckNumber absent.',
    }).exactOptional(),
    CheckCardNumber: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Check guarantee card number.\nIf provided by the customer.' })
      .exactOptional(),
    TypeCode: TypeCodeSchema.meta({
      description: 'Type of bank check.\nPossible values:\n* **Company**\n* **Personal**',
    }).exactOptional(),
    Country: z
      .string()
      .regex(/^[A-Z]{3,3}$/)
      .meta({ description: 'Country of the bank check.\nAbsent if country of the Sale system.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Information related to the paper check used for the transaction.\nAllows the check information to be provided by the Sale System before requesting the payment, or stored by the Sale System after processing of the payment.',
  })
  .meta({ ref: 'CheckData' })

export type CheckData = z.infer<typeof CheckDataSchema>

export const SensitiveMobileDataSchema = z
  .object({
    MSISDN: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({
        description:
          'Mobile Subscriber Integrated Service Digital Network (i.e. mobile phone number of the SIM card). Country, National Destination Code, and Subscriber Number.',
      }),
    IMSI: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({
        description:
          'International Mobile Subscriber Identity. Unique number associated with the mobile phone user, containing the Mobile Country Code (MCC), the Mobile Network Code (MNC), and the Mobile Identification Number (MSIN)',
      })
      .exactOptional(),
    IMEI: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({
        description:
          'International Mobile Equipment Identity. Unique number associated with the mobile phone device.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SensitiveMobileData' })

export type SensitiveMobileData = z.infer<typeof SensitiveMobileDataSchema>

export const UTMCoordinatesSchema = z
  .object({
    UTMZone: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'UTM grid zone combination of the longitude zone (1 to 60) and the latitude band (C to X, excluding I and O).',
      }),
    UTMEastward: z
      .string()
      .regex(/^.+$/)
      .meta({
        description: 'X-coordinate of the Universal Transverse Mercator coordinate system.',
      }),
    UTMNorthward: z
      .string()
      .regex(/^.+$/)
      .meta({
        description: 'Y-coordinate of the Universal Transverse Mercator coordinate system.',
      }),
  })
  .meta({ ref: 'UTMCoordinates' })

export type UTMCoordinates = z.infer<typeof UTMCoordinatesSchema>

export const GeographicCoordinatesSchema = z
  .object({
    Latitude: z
      .string()
      .regex(/^.+$/)
      .meta({
        description: 'Angular distance of a location on the earth south or north of the equator.',
      }),
    Longitude: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Angular measurement of the distance of a location on the earth east or west of the Greenwich observatory.',
      }),
  })
  .meta({ ref: 'GeographicCoordinates' })

export type GeographicCoordinates = z.infer<typeof GeographicCoordinatesSchema>

export const GeolocationSchema = z
  .object({
    GeographicCoordinates: GeographicCoordinatesSchema.exactOptional(),
    UTMCoordinates: UTMCoordinatesSchema.exactOptional(),
  })
  .meta({ ref: 'Geolocation' })

export type Geolocation = z.infer<typeof GeolocationSchema>

export const MobileDataSchema = z
  .object({
    MobileCountryCode: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({
        description: 'Identifies the country of a mobile phone operator.\nIf data available.',
      })
      .exactOptional(),
    MobileNetworkCode: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({
        description: 'Identifies the mobile phone operator inside a country.\nIf data available.',
      })
      .exactOptional(),
    MaskedMSISDN: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({
        description:
          'Masked Mobile Subscriber Integrated Service Digital Network.\nIf data available.',
      })
      .exactOptional(),
    Geolocation: GeolocationSchema.meta({
      description:
        'Geographic location specified by geographic or UTM coordinates.\nIf data available.',
    }).exactOptional(),
    ProtectedMobileData: z
      .string()
      .meta({
        description:
          'Sensitive information related to the mobile phone, protected by CMS.\nSensitiveMobileData.',
      })
      .exactOptional(),
    SensitiveMobileData: SensitiveMobileDataSchema.meta({
      description:
        'Sensitive information related to the mobile phone.\nIf unprotected mobile data.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Mobile phone is used as a payment instrument for the transaction.\nInformation related to the mobile for the payment transaction.',
  })
  .meta({ ref: 'MobileData' })

export type MobileData = z.infer<typeof MobileDataSchema>

export const InstalmentSchema = z
  .object({
    InstalmentType: InstalmentTypeSchema.meta({
      description:
        'Type of instalment transaction. For requesting an instalment payment transaction.\nPossible values:\n* **DeferredInstalments**\n* **EqualInstalments**\n* **InequalInstalments**',
    }).exactOptional(),
    SequenceNumber: z
      .int()
      .meta({
        description:
          'Sequence number of the instalment. For an instalment payment transaction, number of the payment, from 1 to TotalNbOfPayments.',
      })
      .exactOptional(),
    PlanID: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Identification of an instalment plan.' })
      .exactOptional(),
    Period: z
      .int()
      .meta({
        description:
          'Period of time with defined unit of time. A period between 2 payment instalments.',
      })
      .exactOptional(),
    PeriodUnit: PeriodUnitSchema.meta({
      description:
        'Type of instalment transaction.\nPossible values:\n* **Annual**\n* **Daily**\n* **Monthly**\n* **Weekly**',
    }).exactOptional(),
    FirstPaymentDate: z.iso
      .date()
      .meta({
        description:
          'First date of a payment. For instalment, the date of the first payments, if not immediate.',
      })
      .exactOptional(),
    TotalNbOfPayments: z
      .int()
      .meta({
        description:
          'Total number of payments. For instalment, the number of payments, including the first one.',
      })
      .exactOptional(),
    CumulativeAmount: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({
        description: 'Sum of a collection of amounts. Total amount of the payment instalments.',
      })
      .exactOptional(),
    FirstAmount: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({ description: 'First amount of the payment instalments.' })
      .exactOptional(),
    Charges: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({
        description: 'Charges related to a transaction. Charge related to the payment instalments.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Instalment' })

export type Instalment = z.infer<typeof InstalmentSchema>

export const StoredValueAccountIDSchema = z
  .object({
    StoredValueAccountType: StoredValueAccountTypeSchema.meta({
      description:
        'Type of stored value account. Allows the distinction of the stored value instrument to access the stored value account.\nPossible values:\n* **GiftCard**\n* **Other**\n* **PhoneCard**',
    }),
    StoredValueProvider: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Identification of the provider of the stored value account load/reload. When the ProductCode is not sufficient to identify the provider host which delivers the load or reload of the stored value account (for example if it contains the identification of the application.)',
      })
      .exactOptional(),
    OwnerName: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Name of the owner of a stored value account.' })
      .exactOptional(),
    ExpiryDate: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({
        description:
          'Date after which the card cannot be used. If EMV expiry date is present, it overrides Track2 information. Format is MMYY.',
      })
      .exactOptional(),
    EntryMode: EntryModeSchema.meta({
      description:
        'Entry mode of the payment instrument information. In the Payment, Loyalty, or StoredValue Request messages, it informs the POI System the entry mode of the payment instrument information when read by the Sale Terminal. (e.g. because the payment instrument information are a barcode read by the Cashier on a scanner device).\nPossible values:\n* **Contactless**\n* **File**\n* **ICC**\n* **Keyed**\n* **MagStripe**\n* **Manual**\n* **Mobile**\n* **RFID**\n* **Scanned**\n* **SynchronousICC**\n* **Tapped**',
    }),
    IdentificationType: IdentificationTypeSchema.meta({
      description:
        'Type of account identification. In a request message, it informs the POI System the type of the account or card identification, when provided by the Sale Terminal. (e.g. because the card information is a barcode read by the Cashier on a scanner device). In a response message, it informs the Sale System the type of the account or card identification.\nPossible values:\n* **AccountNumber**\n* **BarCode**\n* **ISOTrack2**\n* **PAN**\n* **PhoneNumber**',
    }),
    StoredValueID: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Stored value account identification. The identification of the stored value account conforming to the IdentificationType.',
      }),
  })
  .meta({
    description:
      'Identification of the stored value account or the stored value card and the associated product sold by the Sale System for stored value requests.',
  })
  .meta({ ref: 'StoredValueAccountID' })

export type StoredValueAccountID = z.infer<typeof StoredValueAccountIDSchema>

export const PaymentInstrumentDataSchema = z
  .object({
    PaymentInstrumentType: PaymentInstrumentTypeSchema.meta({
      description:
        'Type of payment instrument.\nPossible values:\n* **Card**\n* **Cash**\n* **Check**\n* **Mobile**\n* **StoredValue**',
    }),
    ProtectedCardData: z
      .string()
      .meta({
        description:
          'Sensitive information related to the payment card, protected by CMS.\nSensitiveCardData protected by CMS EnvelopedData.',
      })
      .exactOptional(),
    CardData: CardDataSchema.meta({
      description:
        'Information related to the payment card used for the transaction.\nIf PaymentInstrumentType is Card.',
    }).exactOptional(),
    CheckData: CheckDataSchema.meta({
      description:
        'Information related to the paper check used for the transaction.\nIf PaymentInstrumentType is Check.',
    }).exactOptional(),
    MobileData: MobileDataSchema.meta({
      description:
        'Information related to the mobile for the payment transaction.\nIf PaymentInstrumentType is Mobile.',
    }).exactOptional(),
    StoredValueAccountID: StoredValueAccountIDSchema.exactOptional(),
  })
  .meta({
    description:
      'Data related to the instrument of payment for the transaction.\nSent in the result of the payment transaction. For a card, it could also be sent in the `CardAcquisition` response, to be processed by the Sale System.',
  })
  .meta({ ref: 'PaymentInstrumentData' })

export type PaymentInstrumentData = z.infer<typeof PaymentInstrumentDataSchema>

export const OriginalPOITransactionSchema = z
  .object({
    SaleID: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Identification of a Sale System for the NEXO SaletoPOI protocol.' })
      .exactOptional(),
    POIID: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Identification of a payment terminal for the NEXO SaletoPOI protocol.\nIf original transaction is coming from another POI.',
      })
      .exactOptional(),
    POITransactionID: TransactionIDTypeSchema.meta({
      description:
        'Unique identification of a POI transaction for a POI.\nAbsent if SaleReferenceID is sufficient to identify the transaction.',
    }).exactOptional(),
    ReuseCardDataFlag: z
      .boolean()
      .default(true)
      .meta({
        description: 'Indicates if the card data has to be retrieved from a previous transaction.',
      })
      .exactOptional(),
    ApprovalCode: z
      .string()
      .regex(/^.+$/)
      .meta({
        description: 'Code assigned to a transaction approval by the Acquirer.\nIf referral.',
      })
      .exactOptional(),
    AcquirerID: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({
        description: 'Identification of the Acquirer.\nRestrict to the Acquirer if present.',
      })
      .exactOptional(),
    AmountValue: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({ description: 'Value of an amount.' })
      .exactOptional(),
    HostTransactionID: TransactionIDTypeSchema.meta({
      description:
        'Identification of the transaction by the host in charge of the stored value transaction.\nIf POITransactionID not present.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Identification of a previous POI transaction.\nIn the Payment Request message, it allows using the card of a previous CardAcquisition or Payment request.',
  })
  .meta({ ref: 'OriginalPOITransaction' })

export type OriginalPOITransaction = z.infer<typeof OriginalPOITransactionSchema>

export const TransactionConditionsSchema = z
  .object({
    AllowedPaymentBrand: z
      .array(
        z
          .string()
          .regex(/^.+$/)
          .meta({
            description:
              'Payment brands accepted for this transaction.\nCard payment brands allowed by the Sale System for the payment transaction.\nRestrict brand if data sent.',
          }),
      )
      .meta({
        description:
          'Payment brands accepted for this transaction.\nCard payment brands allowed by the Sale System for the payment transaction.\nRestrict brand if data sent.',
      })
      .exactOptional(),
    AcquirerID: z
      .array(
        z
          .string()
          .regex(/^[0-9]*$/)
          .meta({
            description: 'Identification of the Acquirer.\nRestrict to these Acquirer if present.',
          }),
      )
      .meta({
        description: 'Identification of the Acquirer.\nRestrict to these Acquirer if present.',
      })
      .exactOptional(),
    DebitPreferredFlag: z
      .boolean()
      .meta({
        description:
          'The preferred type of payment is a debit transaction rather than a credit transaction.',
      })
      .exactOptional(),
    AllowedLoyaltyBrand: z
      .array(
        z
          .string()
          .regex(/^.+$/)
          .meta({
            description:
              'Loyalty brands or programs allowed by the Sale System for the loyalty transaction.\nRestrict brand if data sent.',
          }),
      )
      .meta({
        description:
          'Loyalty brands or programs allowed by the Sale System for the loyalty transaction.\nRestrict brand if data sent.',
      })
      .exactOptional(),
    LoyaltyHandling: LoyaltyHandlingSchema.meta({
      description:
        'Type of Loyalty processing requested by the Sale System.\nPossible values:\n* **Allowed**\n* **Forbidden**\n* **Processed**\n* **Proposed**\n* **Required**',
    }).exactOptional(),
    CustomerLanguage: z
      .string()
      .regex(/^[A-Za-z]{2,2}$/)
      .meta({
        description:
          'The language used on the terminal screen or in text printed by the terminal.\nTypical use case is setting the language on unattended terminals. Format: two-character [ISO 639:2023](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
      })
      .exactOptional(),
    ForceOnlineFlag: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates if the Cashier requires POI forces online access to the Acquirer.\nGo online if data sent.',
      })
      .exactOptional(),
    ForceEntryMode: ForceEntryModeSchema.meta({
      description:
        'Payment instrument entry mode requested by the Sale System.\nRestrict entry mode if sent.\nPossible values:\n* **CheckReader**\n* **Contactless**\n* **File**\n* **ICC**\n* **Keyed**\n* **MagStripe**\n* **Manual**\n* **RFID**\n* **Scanned**\n* **SynchronousICC**\n* **Tapped**',
    }).exactOptional(),
    MerchantCategoryCode: z
      .string()
      .regex(/^.{3,4}$/)
      .meta({
        description:
          'The code which identifies the category of the transaction (MCC).\nThe payment implies a specific MCC.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Conditions on which the transaction must be processed.' })
  .meta({ ref: 'TransactionConditions' })

export type TransactionConditions = z.infer<typeof TransactionConditionsSchema>

export const PaymentDataSchema = z
  .object({
    PaymentType: PaymentTypeSchema.meta({
      description:
        'Type of payment transaction. Elements requested by the Sale System that are related to the payment only.\nPossible values:\n* **CashAdvance**\n* **CashDeposit**\n* **Completion**\n* **FirstReservation**\n* **Instalment**\n* **IssuerInstalment**\n* **Normal**\n* **OneTimeReservation**\n* **PaidOut**\n* **Recurring**\n* **Refund**\n* **UpdateReservation**',
    }).exactOptional(),
    SplitPaymentFlag: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates if the payment of the Sale transaction is split. Allows the POI to decline payment means that cannot accept split payment.',
      })
      .exactOptional(),
    RequestedValidityDate: z.iso
      .date()
      .meta({
        description:
          'Requested validity date for the reservation. Allows a specific period for the reservation according to the need of the Merchant for the first reservation and the reservation updates as well.',
      })
      .exactOptional(),
    CardAcquisitionReference: TransactionIDTypeSchema.exactOptional(),
    Instalment: InstalmentSchema.meta({
      description:
        'Information related an instalment transaction. To request an instalment to the issuer, or to make individual instalments of a payment transaction.',
    }).exactOptional(),
    PaymentInstrumentData: PaymentInstrumentDataSchema.exactOptional(),
  })
  .meta({ ref: 'PaymentData' })

export type PaymentData = z.infer<typeof PaymentDataSchema>

export const AmountsReqSchema = z
  .object({
    Currency: z
      .string()
      .regex(/^[A-Z]{3,3}$/)
      .meta({ description: 'Currency of a monetary amount.' }),
    RequestedAmount: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({ description: 'Amount requested by the Sale for the payment.' }),
    CashBackAmount: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({
        description: 'The cash-back part of the amount requested by the Sale for the payment.',
      })
      .exactOptional(),
    TipAmount: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({
        description:
          'Amount paid for a tip. Allow the printing of the tip on the receipt, and to qualify the tip part of the amount.',
      })
      .exactOptional(),
    PaidAmount: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({
        description:
          'Amount already paid in case of split payment. Depending on the context, a split payment is either a split amount, or a split basket (required by some payment means as fleet cards). The PaidAmount is present when the split payment is a split\n     of the amount. Split of the basket involves two Sale Transactions, and does not have to be recognised by\n     the POI.',
      })
      .exactOptional(),
    MinimumAmountToDeliver: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({
        description:
          'Minimum amount the Sale System is allowed to deliver for this payment. For the OneTimeReservation, when the maximum amount is unknown, the Sale System indicates the minimum amount it allows.',
      })
      .exactOptional(),
    MaximumCashBackAmount: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({
        description:
          'Maximum amount which could be requested for cash-back to the Sale System. Allows the Cashier\n   to limit the amount value of cash-back to deliver to the Customer.',
      })
      .exactOptional(),
    MinimumSplitAmount: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({
        description:
          'Minimum amount of a split, which could be requested by a Customer.Allows the Merchant to limit the number of split requested by the Customer.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Various amounts related to the payment request from the Sale System.' })
  .meta({ ref: 'AmountsReq' })

export type AmountsReq = z.infer<typeof AmountsReqSchema>

export const PaymentTransactionSchema = z
  .object({
    AmountsReq: AmountsReqSchema.meta({
      description: 'Various amounts related to the payment request from the Sale System.',
    }),
    OriginalPOITransaction: OriginalPOITransactionSchema.exactOptional(),
    TransactionConditions: TransactionConditionsSchema.exactOptional(),
  })
  .meta({ ref: 'PaymentTransaction' })

export type PaymentTransaction = z.infer<typeof PaymentTransactionSchema>

export const ConvertedAmountSchema = z
  .object({
    AmountValue: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({ description: 'Value of an amount.' }),
    Currency: z
      .string()
      .regex(/^[A-Z]{3,3}$/)
      .meta({ description: 'Currency of a monetary amount.' }),
  })
  .meta({ ref: 'ConvertedAmount' })

export type ConvertedAmount = z.infer<typeof ConvertedAmountSchema>

export const CurrencyConversionSchema = z
  .object({
    CustomerApprovedFlag: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Notify if the customer has approved something. Indicates if the customer has accepted a currency conversion.',
      })
      .exactOptional(),
    ConvertedAmount: ConvertedAmountSchema.meta({
      description: 'Amount after a currency conversion.',
    }),
    Rate: z.number().meta({ description: 'Rate of currency conversion.' }).exactOptional(),
    Markup: z
      .number()
      .meta({ description: 'Markup of a currency conversion amount as a percentage.' })
      .exactOptional(),
    Commission: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({ description: 'Commission for a currency conversion.' })
      .exactOptional(),
    Declaration: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Declaration to present to the customer or the cashier for validation.\nIf a declaration has to be presented to the customer.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information related to a currency conversion.\nA currency conversion occurred in the payment, and the merchant needs to know information related to this conversion (e.g. to print on the sale receipt).',
  })
  .meta({ ref: 'CurrencyConversion' })

export type CurrencyConversion = z.infer<typeof CurrencyConversionSchema>

export const PointSchema = z
  .object({
    X: z
      .string()
      .regex(/^[0-9a-fA-F]*$/)
      .meta({
        description: 'The hexadecimal value of the coordinates of a point on the abscissa.',
      }),
    Y: z
      .string()
      .regex(/^[0-9a-fA-F]*$/)
      .meta({
        description: 'The hexadecimal value of the coordinates of a point on the ordinate.',
      }),
  })
  .meta({ ref: 'Point' })

export type Point = z.infer<typeof PointSchema>

export const LoyaltyAccountSchema = z
  .object({
    LoyaltyAccountID: LoyaltyAccountIDSchema.meta({
      description: 'Identification of a Loyalty account.',
    }),
    LoyaltyBrand: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Identification of a Loyalty brand.\nIf a card is analysed.' })
      .exactOptional(),
  })
  .meta({
    description:
      'This data structure conveys the identification of the account and the associated loyalty brand.\nData related to a loyalty account processed in the transaction.',
  })
  .meta({ ref: 'LoyaltyAccount' })

export type LoyaltyAccount = z.infer<typeof LoyaltyAccountSchema>

export const LoyaltyAcquirerDataSchema = z
  .object({
    LoyaltyAcquirerID: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Identification of the loyalty Acquirer.' })
      .exactOptional(),
    ApprovalCode: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Code assigned to a transaction approval by the Acquirer. Could be an identifier of the approved transaction for the Acquirer. This data element is conditional for the Loyalty Acquirers. Used in the PaymentRequest request for a referral.',
      })
      .exactOptional(),
    LoyaltyTransactionID: TransactionIDTypeSchema.exactOptional(),
    HostReconciliationID: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Identifier of a reconciliation period with a payment or loyalty host. Allows the assignment of a transaction to the Acquirer reconciliation (or batch).',
      })
      .exactOptional(),
  })
  .meta({ ref: 'LoyaltyAcquirerData' })

export type LoyaltyAcquirerData = z.infer<typeof LoyaltyAcquirerDataSchema>

export const LoyaltyResultSchema = z
  .object({
    LoyaltyAccount: LoyaltyAccountSchema.meta({
      description: 'Data related to a loyalty account processed in the transaction.',
    }),
    CurrentBalance: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({
        description: 'Balance of an account.\nIf known (provided by the card or an external host).',
      })
      .exactOptional(),
    LoyaltyAcquirerData: LoyaltyAcquirerDataSchema.meta({
      description:
        'Data related to the loyalty Acquirer during a loyalty transaction.\nIf content not empty.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Data related to the result of a processed loyalty transaction.\nIn the Message Response, the result of each loyalty brand transaction.',
  })
  .meta({ ref: 'LoyaltyResult' })

export type LoyaltyResult = z.infer<typeof LoyaltyResultSchema>

export const PaymentReceiptSchema = z
  .object({
    DocumentQualifier: DocumentQualifierSchema.meta({
      description:
        'Qualification of the document to print to the Cashier or the Customer.\nSaleReceipt or CashierReceipt.\nPossible values:\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Journal**\n* **SaleReceipt**\n* **Voucher**',
    }),
    IntegratedPrintFlag: z
      .boolean()
      .meta({ description: 'Type of the print integrated to other prints.' })
      .exactOptional(),
    RequiredSignatureFlag: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicate that the cardholder payment receipt requires a physical signature by the Customer.',
      })
      .exactOptional(),
    OutputContent: OutputContentSchema.meta({ description: 'Content to display or print.' }),
  })
  .meta({
    description:
      'Customer or Merchant payment receipt.\nIf the payment receipts are printed by the Sale system and the POI or the Sale does not implement the Print exchange (Basic profile).',
  })
  .meta({ ref: 'PaymentReceipt' })

export type PaymentReceipt = z.infer<typeof PaymentReceiptSchema>

export const PaymentAcquirerDataSchema = z
  .object({
    AcquirerID: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({
        description:
          'Identification of the Acquirer.\nIdentification of the Acquirer when the POI System is multi-acquirer.',
      })
      .exactOptional(),
    MerchantID: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Identification of the Merchant for the Acquirer.' }),
    AcquirerPOIID: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Identification of the POI for the payment Acquirer.' }),
    AcquirerTransactionID: TransactionIDTypeSchema.meta({
      description:
        'Identification of the Transaction for the Acquirer.\nIf provided by the Acquirer.',
    }).exactOptional(),
    ApprovalCode: z
      .string()
      .regex(/^.+$/)
      .meta({
        description: 'Code assigned to a transaction approval by the Acquirer.\nIf available.',
      })
      .exactOptional(),
    HostReconciliationID: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Identifier of a reconciliation period with a payment or loyalty host. Allows the assignment of a transaction to the Acquirer reconciliation (or batch).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Data related to the response from the payment Acquirer.' })
  .meta({ ref: 'PaymentAcquirerData' })

export type PaymentAcquirerData = z.infer<typeof PaymentAcquirerDataSchema>

export const AreaSizeSchema = z
  .object({
    X: z
      .string()
      .regex(/^[0-9a-fA-F]*$/)
      .meta({
        description:
          'Abscissa of a point coordinates. The hexadecimal value in text of the abscissa of the coordinates of a point. Leading zero can be removed (e.g. 3BC, 0, and 1287).',
      }),
    Y: z
      .string()
      .regex(/^[0-9a-fA-F]*$/)
      .meta({
        description:
          'Ordinate of a point coordinates. The hexadecimal value in text of the ordinate of the coordinates of a point. Leading zero can be removed (e.g. 3BC, 0, and 1287).',
      }),
  })
  .meta({ ref: 'AreaSize' })

export type AreaSize = z.infer<typeof AreaSizeSchema>

export const CapturedSignatureSchema = z
  .object({
    AreaSize: AreaSizeSchema.meta({
      description:
        'Size of an area. Contain the size of the pad area where the signature is written, given with the maximum abscissa and ordinate values (X and Y). The maximum value is FFFF.',
    }).exactOptional(),
    SignaturePoint: z
      .array(PointSchema)
      .meta({
        description:
          'Coordinates of a point where the pen changes direction or lift. Contain the Coordinates of a point of the written signature where the pen changes direction or lift where (X and Y). When the signer lifts the pen, both X and Y have the value FFFF.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CapturedSignature' })

export type CapturedSignature = z.infer<typeof CapturedSignatureSchema>

export const AmountsRespSchema = z
  .object({
    Currency: z
      .string()
      .regex(/^[A-Z]{3,3}$/)
      .meta({ description: 'Currency of a monetary amount.' })
      .exactOptional(),
    AuthorizedAmount: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({ description: 'Amount requested by the Sale for the payment.' }),
    TotalRebatesAmount: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({
        description:
          'Sum of rebates in amount (total amount or line item amount) for all the loyalty programs.',
      })
      .exactOptional(),
    TotalFeesAmount: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({ description: 'Total amount of financial fees.' })
      .exactOptional(),
    CashBackAmount: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({
        description: 'The cash-back part of the amount requested by the Sale for the payment.',
      })
      .exactOptional(),
    TipAmount: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({
        description:
          'Amount paid for a tip. Allow the printing of the tip on the receipt, and to qualify the tip part of the amount.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AmountsResp' })

export type AmountsResp = z.infer<typeof AmountsRespSchema>

export const PaymentResultSchema = z
  .object({
    PaymentType: PaymentTypeSchema.meta({
      description:
        'Type of payment transaction. Elements requested by the Sale System that are related to the payment only.\nPossible values:\n* **CashAdvance**\n* **CashDeposit**\n* **Completion**\n* **FirstReservation**\n* **Instalment**\n* **IssuerInstalment**\n* **Normal**\n* **OneTimeReservation**\n* **PaidOut**\n* **Recurring**\n* **Refund**\n* **UpdateReservation**',
    }).exactOptional(),
    PaymentInstrumentData: PaymentInstrumentDataSchema.exactOptional(),
    AmountsResp: AmountsRespSchema.meta({
      description:
        'Various amounts related to the payment response from the POI System. Amounts approved by the POI and the Acquirer for the payment and loyalty transaction, containing:\n  * The authorised amount to be paid.\n  * The amount of the rebates.\n  * The amount of financial fees.\n  * The cash back part of the requested amount for a payment with cash back.\n  * The tip part of the requested amount for a payment with tip.',
    }).exactOptional(),
    Instalment: InstalmentSchema.meta({
      description:
        'Information related an instalment transaction. To request an instalment to the issuer, or to make individual instalments of a payment transaction.',
    }).exactOptional(),
    CurrencyConversion: z
      .array(CurrencyConversionSchema)
      .meta({
        description:
          'Information related to a currency conversion. A currency conversion occurred in the payment, and the merchant needs to know information related to this conversion (e.g. to print on the sale receipt).',
      })
      .exactOptional(),
    MerchantOverrideFlag: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates that the Merchant forced the result of the payment to successful. Allows the Sale System to be sure that the payment has been forced.',
      })
      .exactOptional(),
    CapturedSignature: CapturedSignatureSchema.meta({
      description:
        'Numeric value of a handwritten signature. Contains the value of a handwritten signature, e.g. the signature of a cardholder on the merchant payment receipt. Only one format of the signature is allowed:\n  * The size of the pad area where the signature is written, given with the maximum abscissa and ordinate values.\n  * The sequence of coordinates where the pen changes direction or lift.',
    }).exactOptional(),
    ProtectedSignature: z
      .string()
      .meta({
        description:
          'Numeric value of a handwritten signature. Contains the value of a handwritten signature, e.g. the signature of a cardholder on the merchant payment receipt. The format before encryption is the encoded data structure CapturedSignature. The data structure before encryption includes the start and end tags for an XML encoding, the identifier and length bytes for an ASN.1 encoding, and the complete member ProtectedSignature for a JSON encoding.',
      })
      .exactOptional(),
    CustomerLanguage: z
      .string()
      .regex(/^[A-Za-z]{2,2}$/)
      .meta({
        description:
          'The language of the customer that was used on the terminal screen or in text printed by the terminal. Format: two-character [ISO 639:2023](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
      })
      .exactOptional(),
    OnlineFlag: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Indicate that the payment transaction processing has required the approval of a host. Allows the Sale System to know if the payment was online or offline.',
      })
      .exactOptional(),
    AuthenticationMethod: AuthenticationMethodSchema.meta({
      description:
        'Method for customer authentication. Allows the Sale System informed about customer authentication for the payment transaction.\nPossible values:\n* **Bypass**\n* **ManualVerification**\n* **MerchantAuthentication**\n* **OfflinePIN**\n* **OnlinePIN**\n* **PaperSignature**\n* **SecureCertificate**\n* **SecureNoCertificate**\n* **SecuredChannel**\n* **SignatureCapture**\n* **UnknownMethod**',
    }).exactOptional(),
    ValidityDate: z.iso
      .date()
      .meta({
        description:
          'End of the validity period for the reservation, for the first reservation, and the reservation updates as well.',
      })
      .exactOptional(),
    PaymentAcquirerData: PaymentAcquirerDataSchema.exactOptional(),
  })
  .meta({ ref: 'PaymentResult' })

export type PaymentResult = z.infer<typeof PaymentResultSchema>

export const CardAcquisitionTransactionSchema = z
  .object({
    AllowedPaymentBrand: z
      .array(
        z
          .string()
          .regex(/^.+$/)
          .meta({
            description:
              'Card payment brands allowed by the Sale System for the payment transaction.',
          }),
      )
      .meta({
        description: 'Card payment brands allowed by the Sale System for the payment transaction.',
      })
      .exactOptional(),
    AllowedLoyaltyBrand: z
      .array(
        z
          .string()
          .regex(/^.+$/)
          .meta({
            description:
              'Loyalty brands or programs allowed by the Sale System for the loyalty transaction.',
          }),
      )
      .meta({
        description:
          'Loyalty brands or programs allowed by the Sale System for the loyalty transaction.',
      })
      .exactOptional(),
    LoyaltyHandling: LoyaltyHandlingSchema.meta({
      description:
        'Type of Loyalty processing requested by the Sale System. An way to specify what the POI has to handle concerning the loyalty.\nPossible values:\n* **Allowed**\n* **Forbidden**\n* **Processed**\n* **Proposed**\n* **Required**',
    }).exactOptional(),
    CustomerLanguage: z
      .string()
      .regex(/^[A-Za-z]{2,2}$/)
      .meta({
        description:
          'The language used on the terminal screen or in text printed by the terminal.\n  Typical use case is setting the language on unattended terminals. Format: two-character [ISO 639:2023](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
      })
      .exactOptional(),
    ForceEntryMode: ForceEntryModeSchema.meta({
      description:
        'Payment instrument entry mode requested by the Sale System. Avoid retry on an out of order card reading device, when the sale system knows that some card entry modes on the POI do not work.\nPossible values:\n* **CheckReader**\n* **Contactless**\n* **File**\n* **ICC**\n* **Keyed**\n* **MagStripe**\n* **Manual**\n* **RFID**\n* **Scanned**\n* **SynchronousICC**\n* **Tapped**',
    }).exactOptional(),
    ForceCustomerSelectionFlag: z
      .boolean()
      .meta({
        description: 'Indicates if the Customer realises the selection of the card application.',
      })
      .exactOptional(),
    TotalAmount: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({
        description:
          'Amount of a transaction. In the Card Acquisition Request message, it allows the processing of a contactless card.',
      })
      .exactOptional(),
    PaymentType: PaymentTypeSchema.meta({
      description:
        'Type of payment transaction. Elements requested by the Sale System that are related to the payment only.\nPossible values:\n* **CashAdvance**\n* **CashDeposit**\n* **Completion**\n* **FirstReservation**\n* **Instalment**\n* **IssuerInstalment**\n* **Normal**\n* **OneTimeReservation**\n* **PaidOut**\n* **Recurring**\n* **Refund**\n* **UpdateReservation**',
    }).exactOptional(),
    CashBackFlag: z
      .boolean()
      .meta({
        description:
          'Cash back has been requested with the payment transaction. Allows choice of the Customer language when the POI displays messages or print text to Merchant interface.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CardAcquisitionTransaction' })

export type CardAcquisitionTransaction = z.infer<typeof CardAcquisitionTransactionSchema>

export const StoredValueDataSchema = z
  .object({
    StoredValueProvider: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Identification of the provider of the stored value account load/reload.\nIf more than one provider to manage on the POI, and StoredValueAccountID absent.',
      })
      .exactOptional(),
    StoredValueTransactionType: StoredValueTransactionTypeSchema.meta({
      description:
        'Identification of operation to proceed on the stored value account or the stored value card.\nPossible values:\n* **Activate**\n* **Duplicate**\n* **Load**\n* **Reserve**\n* **Reverse**\n* **Unload**',
    }),
    StoredValueAccountID: StoredValueAccountIDSchema.meta({
      description:
        'Identification of the stored value account or the stored value card.\nIf the identification of the Stored Value account or card has been made by the Sale System before the request.',
    }).exactOptional(),
    OriginalPOITransaction: OriginalPOITransactionSchema.meta({
      description:
        'Identification of a previous POI transaction.\nIf StoredValueTransactionType is Reverse or Duplicate.',
    }).exactOptional(),
    ProductCode: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({ description: 'Product code of item purchased with the transaction.' })
      .exactOptional(),
    EanUpc: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({ description: 'Standard product code of item purchased with the transaction.' })
      .exactOptional(),
    ItemAmount: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({ description: 'Total amount of the item line.' })
      .exactOptional(),
    Currency: z
      .string()
      .regex(/^[A-Z]{3,3}$/)
      .meta({ description: 'Currency of a monetary amount.' })
      .exactOptional(),
  })
  .meta({
    description:
      'It contains: - the identification of the stored value accounts or the stored value cards, if provided by the Sale System, and - the associated products sold by the Sale System.\nData related to the stored value card.',
  })
  .meta({ ref: 'StoredValueData' })

export type StoredValueData = z.infer<typeof StoredValueDataSchema>

export const StoredValueAccountStatusSchema = z
  .object({
    StoredValueAccountID: StoredValueAccountIDSchema,
    CurrentBalance: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({ description: 'If relevant and known.' })
      .exactOptional(),
  })
  .meta({ ref: 'StoredValueAccountStatus' })

export type StoredValueAccountStatus = z.infer<typeof StoredValueAccountStatusSchema>

export const StoredValueResultSchema = z
  .object({
    StoredValueTransactionType: StoredValueTransactionTypeSchema.meta({
      description:
        'Identification of operation to proceed on the stored value account or the stored value card.\nCopy.\nPossible values:\n* **Activate**\n* **Duplicate**\n* **Load**\n* **Reserve**\n* **Reverse**\n* **Unload**',
    }),
    ProductCode: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({ description: 'Product code of item purchased with the transaction.\nCopy.' })
      .exactOptional(),
    EanUpc: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({ description: 'Standard product code of item purchased with the transaction.\nCopy.' })
      .exactOptional(),
    ItemAmount: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({ description: 'Total amount of the item line.' })
      .exactOptional(),
    Currency: z
      .string()
      .regex(/^[A-Z]{3,3}$/)
      .meta({ description: 'Currency of a monetary amount.\nCopy.' })
      .exactOptional(),
    StoredValueAccountStatus: StoredValueAccountStatusSchema.meta({
      description: 'Data related to the result of the stored value card transaction.',
    }).exactOptional(),
    HostTransactionID: TransactionIDTypeSchema.meta({
      description:
        'Identification of the transaction by the host in charge of the stored value transaction.\nIf provided by the Host.',
    }).exactOptional(),
  })
  .meta({
    description:
      'For each stored value card loaded or reloaded, in the StoredValue response message.\nResult of loading/reloading a stored value card.',
  })
  .meta({ ref: 'StoredValueResult' })

export type StoredValueResult = z.infer<typeof StoredValueResultSchema>

export const MessageHeaderSchema = z
  .object({
    ProtocolVersion: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'If MessageCategory is Login or Diagnosis.' })
      .exactOptional(),
    MessageClass: MessageClassSchema.meta({
      description:
        'Class of the message.\nPossible values:\n* **Device**\n* **Event**\n* **Service**',
    }),
    MessageCategory: MessageCategorySchema.meta({
      description:
        'Category of message.\nPossible values:\n* **Abort**\n* **Admin**\n* **BalanceInquiry**\n* **Batch**\n* **CardAcquisition**\n* **CardReaderInit**\n* **CardReaderPowerOff**\n* **Diagnosis**\n* **Display**\n* **EnableService**\n* **Event**\n* **GetTotals**\n* **Input**\n* **InputUpdate**\n* **Login**\n* **Logout**\n* **Loyalty**\n* **None**\n* **PIN**\n* **Payment**\n* **Print**\n* **Reconciliation**\n* **Reversal**\n* **Sound**\n* **StoredValue**\n* **TransactionStatus**\n* **Transmit**',
    }),
    MessageType: MessageTypeSchema.meta({
      description:
        'Type of message of the Sale to POI protocol.\nPossible values:\n* **Notification**\n* **Request**\n* **Response**',
    }),
    ServiceID: z
      .string()
      .regex(/^.{1,10}$/)
      .meta({
        description:
          'Identification of a message pair, which processes a transaction.\nRequired if Service or Event MessageClass message or if Device MessageClass and request from POI or response from Sale.',
      })
      .exactOptional(),
    DeviceID: z
      .string()
      .regex(/^.{1,10}$/)
      .meta({ description: 'Identification of a device message pair.\nIf Device MessageClass.' })
      .exactOptional(),
    SaleID: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.',
      }),
    POIID: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Identification of a POI System or a POI Terminal for the Sale to POI protocol.',
      }),
  })
  .meta({
    description:
      'Message header of the Sale to POI protocol message.\nIt conveys Information related to the Sale to POI protocol management.',
  })
  .meta({ ref: 'MessageHeader' })

export type MessageHeader = z.infer<typeof MessageHeaderSchema>

export const MessageReferenceSchema = z
  .object({
    MessageCategory: MessageCategorySchema.meta({
      description:
        'Category of message.\nCardAcquisition, Display, Input, Loyalty, Payment, Print, CardReaderInit, CardReaderPowerOff.\nPossible values:\n* **Abort**\n* **Admin**\n* **BalanceInquiry**\n* **Batch**\n* **CardAcquisition**\n* **CardReaderInit**\n* **CardReaderPowerOff**\n* **Diagnosis**\n* **Display**\n* **EnableService**\n* **Event**\n* **GetTotals**\n* **Input**\n* **InputUpdate**\n* **Login**\n* **Logout**\n* **Loyalty**\n* **None**\n* **PIN**\n* **Payment**\n* **Print**\n* **Reconciliation**\n* **Reversal**\n* **Sound**\n* **StoredValue**\n* **TransactionStatus**\n* **Transmit**',
    }).exactOptional(),
    ServiceID: z
      .string()
      .regex(/^.{1,10}$/)
      .meta({ description: 'Identification of a message pair, which processes a transaction.' })
      .exactOptional(),
    DeviceID: z
      .string()
      .regex(/^.{1,10}$/)
      .meta({ description: 'Identification of a device message pair.' })
      .exactOptional(),
    SaleID: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.\ndefault MessageHeader.SaleID.',
      })
      .exactOptional(),
    POIID: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Identification of a POI System or a POI Terminal for the Sale to POI protocol.\nDefault `MessageHeader.POIID`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Identification of a previous POI transaction.\nTo abort a transaction in progress or to request the status of a transaction from which no response has been received. It identifies the message header of the message request to abort or request the status.',
  })
  .meta({ ref: 'MessageReference' })

export type MessageReference = z.infer<typeof MessageReferenceSchema>

export const AbortRequestSchema = z
  .object({
    MessageReference: MessageReferenceSchema.meta({
      description: 'Identification of a previous POI transaction.',
    }),
    AbortReason: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Reason of aborting a transaction.' }),
    DisplayOutput: DisplayOutputSchema.meta({
      description:
        'Information to display and the way to process the display.\nTo display an abort message to the Customer.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Body of the Abort Request message.\nIt conveys Information requested for identification of the message request carrying the transaction to abort. A message to display on the CustomerError Device could be sent by the Sale System (DisplayOutput).',
  })
  .meta({ ref: 'AbortRequest' })

export type AbortRequest = z.infer<typeof AbortRequestSchema>

export const PaymentAccountReqSchema = z
  .object({
    AccountType: AccountTypeSchema.meta({
      description:
        'Type of cardholder account used for the transaction. Allows a cardholder to select the type of account used for the transaction.\nPossible values:\n* **CardTotals**\n* **Checking**\n* **CreditCard**\n* **Default**\n* **EpurseCard**\n* **Investment**\n* **Savings**\n* **Universal**',
    }).exactOptional(),
    CardAcquisitionReference: TransactionIDTypeSchema.exactOptional(),
    PaymentInstrumentData: PaymentInstrumentDataSchema.exactOptional(),
  })
  .meta({ ref: 'PaymentAccountReq' })

export type PaymentAccountReq = z.infer<typeof PaymentAccountReqSchema>

export const LoyaltyAccountReqSchema = z
  .object({
    CardAcquisitionReference: TransactionIDTypeSchema.exactOptional(),
    LoyaltyAccountID: LoyaltyAccountIDSchema.exactOptional(),
  })
  .meta({ ref: 'LoyaltyAccountReq' })

export type LoyaltyAccountReq = z.infer<typeof LoyaltyAccountReqSchema>

export const BalanceInquiryRequestSchema = z
  .object({
    PaymentAccountReq: PaymentAccountReqSchema.meta({
      description: 'Data related to the account pointed by the payment card.',
    }).exactOptional(),
    LoyaltyAccountReq: LoyaltyAccountReqSchema.meta({
      description: 'Data related to a requested Loyalty program or account.',
    }).exactOptional(),
  })
  .meta({
    description:
      'It conveys Information related to the account for which a Balance Inquiry is requested.\nContent of the Balance Inquiry Request message.',
  })
  .meta({ ref: 'BalanceInquiryRequest' })

export type BalanceInquiryRequest = z.infer<typeof BalanceInquiryRequestSchema>

export const CardAcquisitionRequestSchema = z
  .object({
    SaleData: SaleDataSchema.meta({ description: 'Data related to the Sale System.' }),
    CardAcquisitionTransaction: CardAcquisitionTransactionSchema.meta({
      description: 'Data related to the payment and loyalty card acquisition.',
    }),
  })
  .meta({
    description:
      'It conveys Information related to the payment and loyalty cards to read and analyse. This message pair is usually followed by a message pair (e.g. payment or loyalty) which refers to this Card Acquisition message pair.\nContent of the Card Acquisition Request message.',
  })
  .meta({ ref: 'CardAcquisitionRequest' })

export type CardAcquisitionRequest = z.infer<typeof CardAcquisitionRequestSchema>

export const AdminRequestSchema = z
  .object({
    ServiceIdentification: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Identification of the administrative service to process.' })
      .exactOptional(),
  })
  .meta({ description: 'Empty.\nContent of the Custom Admin Request message.' })
  .meta({ ref: 'AdminRequest' })

export type AdminRequest = z.infer<typeof AdminRequestSchema>

export const DiagnosisRequestSchema = z
  .object({
    POIID: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Identification of a POI System or a POI Terminal for the Sale to POI protocol.\nMessageHeader.POIID.',
      })
      .exactOptional(),
    HostDiagnosisFlag: z
      .boolean()
      .default(false)
      .meta({ description: 'Indicates if Host Diagnosis are required.' })
      .exactOptional(),
    AcquirerID: z
      .array(
        z
          .string()
          .regex(/^[0-9]*$/)
          .meta({
            description:
              'Identification of the Acquirer.\nPresent if requesting the diagnosis of these hosts only.',
          }),
      )
      .meta({
        description:
          'Identification of the Acquirer.\nPresent if requesting the diagnosis of these hosts only.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'It conveys Information related to the target POI for which the diagnosis is requested.\nContent of the Diagnosis Request message.',
  })
  .meta({ ref: 'DiagnosisRequest' })

export type DiagnosisRequest = z.infer<typeof DiagnosisRequestSchema>

export const DisplayRequestSchema = z
  .object({
    DisplayOutput: z
      .array(DisplayOutputSchema)
      .meta({
        description:
          'Information to display and the way to process the display.\nComplete display content for output devices. At most one DisplayOutput per Device/ InfoQualify pair.',
      }),
  })
  .meta({
    description:
      'It conveys the data to display and the way to process the display. It contains the complete content to display. It might contain an operation (the DisplayOutput element) per Display Device type.\nContent of the Display Request message.',
  })
  .meta({ ref: 'DisplayRequest' })

export type DisplayRequest = z.infer<typeof DisplayRequestSchema>

export const EnableServiceRequestSchema = z
  .object({
    TransactionAction: TransactionActionSchema.meta({
      description:
        'Action to realise on a transaction. In an `EnableService` request message:\n  - Starts a transaction by a swipe-ahead mechanism, with the services which are enabled.\n  - Aborts a swipe-ahead transaction or started by a `CardAcquisition`, and not followed by a service request from the Sale System to complete the transaction.\nPossible values:\n* **AbortTransaction**\n* **StartTransaction**',
    }),
    ServicesEnabled: ServicesEnabledSchema.meta({
      description:
        'Services which are enabled before the start-up of a transaction.\nMandatory if `TransactionAction` is `StartTransaction`, absent if not.\nPossible values:\n* **CardAcquisition**\n* **Loyalty**\n* **Payment**',
    }).exactOptional(),
    DisplayOutput: DisplayOutputSchema.meta({
      description: 'Information to display and the way to process the display.',
    }).exactOptional(),
  })
  .meta({
    description:
      'It conveys the services that will be enabled for the POI Terminal without the request of the Sale System, and a possible invitation for the Customer to start the services.\nContent of the Enable Service Request message.',
  })
  .meta({ ref: 'EnableServiceRequest' })

export type EnableServiceRequest = z.infer<typeof EnableServiceRequestSchema>

export const EventNotificationSchema = z
  .object({
    TimeStamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time of a transaction for the Sale System, the POI System or the Acquirer.',
      }),
    EventToNotify: EventToNotifySchema.meta({
      description:
        'Event the POI notifies to the Sale System.\nPossible values:\n* **Abort**\n* **BeginMaintenance**\n* **CardInserted**\n* **CardRemoved**\n* **Completed**\n* **CustomerLanguage**\n* **EndMaintenance**\n* **Initialised**\n* **KeyPressed**\n* **OutOfOrder**\n* **Reject**\n* **SaleAdmin**\n* **SaleWakeUp**\n* **ScanBarcodeResult**\n* **SecurityAlarm**\n* **Shutdown**\n* **StopAssistance**\n* **UseAnotherCardForPreauth**',
    }),
    EventDetails: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Information about the event the POI notifies to the Sale System.\nIf present, the Sale logs it for further examination.',
      })
      .exactOptional(),
    RejectedMessage: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Message request rejected by the receiver.\nMandatory if EventToNotify is Reject, absent in other cases.',
      })
      .exactOptional(),
    MaintenanceRequiredFlag: z
      .boolean()
      .default(false)
      .meta({ description: 'Indicates if the occurred event requires maintenance call or action.' })
      .exactOptional(),
    DisplayOutput: z
      .array(DisplayOutputSchema)
      .meta({
        description:
          'Information to display and the way to process the display.\nTo display an event message.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Content of the EventNotification message.\nIt conveys Information related to the event, and possible action (maintenance, message to display).',
  })
  .meta({ ref: 'EventNotification' })

export type EventNotification = z.infer<typeof EventNotificationSchema>

export const TotalFilterSchema = z
  .object({
    POIID: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Identification of a POI System or a POI Terminal for the Sale to POI protocol.',
      })
      .exactOptional(),
    SaleID: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.',
      })
      .exactOptional(),
    OperatorID: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Identification of the Cashier or Operator.' })
      .exactOptional(),
    ShiftNumber: z.string().regex(/^.+$/).meta({ description: 'Shift number.' }).exactOptional(),
    TotalsGroupID: z
      .string()
      .regex(/^.{1,16}$/)
      .meta({
        description:
          'Sent if totals in the response have to be computed only for this particular value of TotalsGroupID.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'TotalFilter' })

export type TotalFilter = z.infer<typeof TotalFilterSchema>

export const GetTotalsRequestSchema = z
  .object({
    TotalDetails: TotalDetailsSchema.meta({
      description:
        'Indicates the hierarchical structure of the reconciliation result of the Sale to POI reconciliation.\nRequired to present totals per value of element included in this cluster (POI Terminal, Sale Terminal, Cashier, Shift, TotalsGroupID).\nPossible values:\n* **OperatorID**\n* **POIID**\n* **SaleID**\n* **ShiftNumber**\n* **TotalsGroupID**',
    }).exactOptional(),
    TotalFilter: TotalFilterSchema.meta({
      description:
        'Filter to compute the totals.\nUsed for the Get Totals, to request totals for a (or a combination of) particular value of the POI Terminal, Sale Terminal, Cashier, Shift, or TotalsGroupID.',
    }).exactOptional(),
  })
  .meta({
    description:
      'It conveys information from the Sale System related to the scope and the format of the totals to be computed by the POI System.\nContent of the Get Totals Request message.',
  })
  .meta({ ref: 'GetTotalsRequest' })

export type GetTotalsRequest = z.infer<typeof GetTotalsRequestSchema>

export const InputDataSchema = z
  .object({
    Device: DeviceSchema.meta({
      description:
        'Logical device located on a Sale Terminal or a POI Terminal, regarding the class of information to output (display, print or store), or input (keyboard) for the Cashier or the Customer.\nPossible values:\n* **CashierDisplay**\n* **CashierInput**\n* **CustomerDisplay**\n* **CustomerInput**',
    }),
    InfoQualify: InfoQualifySchema.meta({
      description:
        'Qualification of the information to send to an output logical device, to display or print to the Cashier or the Customer.\nPossible values:\n* **CustomerAssistance**\n* **Display**\n* **Document**\n* **Error**\n* **Input**\n* **POIReplication**\n* **Receipt**\n* **Sound**\n* **Status**\n* **Voucher**',
    }),
    InputCommand: InputCommandSchema.meta({
      description:
        'Type of requested input. Can be: **GetConfirmation**, **TextString**, **DigitString**, **DecimalString** or **GetMenuEntry**.\nPossible values:\n* **DecimalString**\n* **DigitString**\n* **GetAnyKey**\n* **GetConfirmation**\n* **GetFunctionKey**\n* **GetMenuEntry**\n* **Password**\n* **SiteManager**\n* **TextString**',
    }),
    NotifyCardInputFlag: z
      .boolean()
      .default(false)
      .meta({ description: 'Request Notification of the card entered in the POI card reader.' })
      .exactOptional(),
    MaxInputTime: z
      .int()
      .meta({
        description:
          'Maximum input time in seconds. Limits the time to answer to an Input request message.',
      })
      .exactOptional(),
    ImmediateResponseFlag: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates whether to request an Immediate response to the message without waiting for the completion of the command.',
      })
      .exactOptional(),
    MinLength: z
      .int()
      .meta({
        description:
          'Minimum length of an entered string, or minimum number of entries that can be selected in a menu.',
      })
      .exactOptional(),
    MaxLength: z
      .int()
      .meta({
        description:
          'Maximum length of an entered string, or maximum number of entries that can be selected in a menu.',
      })
      .exactOptional(),
    MaxDecimalLength: z
      .int()
      .meta({ description: 'Maximum input length of the decimal part (without decimal point).' })
      .exactOptional(),
    WaitUserValidationFlag: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Indicates that the user must confirm the entered characters, when the maximum allowed length is reached. During the processing of an Input command `TextString`, `DigitString` or `DecimalString` with `MaxLength` or `MaxDecimalLength` present in the request.',
      })
      .exactOptional(),
    DefaultInputString: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Default string value for an input command. On the `TextString`, `DigitString` and `DecimalString` input commands: default string displayed on the input field before entering the string. In `GetConfirmation` input command: **Y** for yes, **N** for no.',
      })
      .exactOptional(),
    DefaultLayoutString: z.string().regex(/^.+$/).exactOptional(),
    StringMask: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'String mask to get information requiring a specific format. For the processing of an Input command `TextString`, `DigitString` or `DecimalString`. Some information as date or plate number required to be entered with a certain format.',
      })
      .exactOptional(),
    FromRightToLeftFlag: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates if the entered character has to be displayed from the right to the left of the display field.',
      })
      .exactOptional(),
    MaskCharactersFlag: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates to mask the characters entered by the user (i.e. replacing in the display of the input, the entered character by a standard character as *).',
      })
      .exactOptional(),
    BeepKeyFlag: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates, when the user press a key, if a beep has to be generated (value True).',
      })
      .exactOptional(),
    GlobalCorrectionFlag: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates, when the user presses the Correct function key in an input entry, if all the entered characters are removed (value True) or only the last entered character if any (value False).',
      })
      .exactOptional(),
    DisableCancelFlag: z
      .boolean()
      .default(false)
      .meta({
        description: 'Indicates if the Cancel function key has to be deactivated (value True).',
      })
      .exactOptional(),
    DisableCorrectFlag: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates if the Correct function key has to be deactivated (value True). During the processing of an Input command `GetConfirmation`, `SiteManager`, or `GetMenuEntry`.',
      })
      .exactOptional(),
    DisableValidFlag: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates if the Valid function key has to be deactivated (value True). During the processing of an Input command `GetConfirmation`, `SiteManager`, or `GetMenuEntry`.',
      })
      .exactOptional(),
    MenuBackFlag: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If it has the value True, it indicates that the Back function key (respectively Home function key) may be used to go back to the immediate upper level of the menu. If it has the value False, it indicates that the current menu level has no parent menu.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'InputData' })

export type InputData = z.infer<typeof InputDataSchema>

export const InputRequestSchema = z
  .object({
    DisplayOutput: DisplayOutputSchema.meta({
      description: 'Information to display and the way to process the display.',
    }).exactOptional(),
    InputData: InputDataSchema.meta({
      description:
        'Information related to an Input request. It conveys the target input logical device, the type of input command, and possible minimum and maximum length of the input. In addition, if the requestor might require to receive an Event Notification if a card is inserted in a card reader, with the `NotifyCardInputFlag`.',
    }),
  })
  .meta({
    description:
      'Content of the `InputRequest` message. It conveys the data to display and how to process it. In addition to the display on the Input Device, it might contain an operation (the `DisplayOutput` element) per Display Device type.',
  })
  .meta({ ref: 'InputRequest' })

export type InputRequest = z.infer<typeof InputRequestSchema>

export const InputUpdateSchema = z
  .object({
    MessageReference: MessageReferenceSchema,
    OutputContent: OutputContentSchema,
    MenuEntry: z.array(MenuEntrySchema).exactOptional(),
    OutputSignature: z.string().regex(/^.+$/).exactOptional(),
    MinLength: z.int().exactOptional(),
    MaxLength: z.int().exactOptional(),
    MaxDecimalLength: z.int().exactOptional(),
  })
  .meta({
    description:
      'Definition: Content of the Input Update message. : It conveys\nupdate of the display of an Input request in progress.',
  })
  .meta({ ref: 'InputUpdate' })

export type InputUpdate = z.infer<typeof InputUpdateSchema>

export const LoginRequestSchema = z
  .object({
    DateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and Time. In the Login request message, the Sale System gives its date and time to the POI System. In the Login response, the POI System gives its date and time to the Sale System.',
      }),
    SaleSoftware: SaleSoftwareSchema.meta({
      description:
        'Information related to the software of the Sale System which manages the Sale to POI protocol.',
    }),
    SaleTerminalData: SaleTerminalDataSchema.meta({
      description:
        'Information related to the software and hardware feature of the Sale Terminal.\nPresent if the login involve a Sale Terminal.',
    }).exactOptional(),
    TrainingModeFlag: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Training mode.\nThis flag indicates to the POI that the entire session will be not used to make real transaction, but is used for test of system or operator training.',
      })
      .exactOptional(),
    OperatorLanguage: z
      .string()
      .regex(/^[A-Za-z]{2,2}$/)
      .meta({
        description:
          'Language of the Cashier or Operator.\nDefault value for Device type displays.',
      }),
    OperatorID: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Identification of the Cashier or Operator.\nFour conditions to send it:\n* The Sale System wants the POI to log it in the transaction log.\n* Because of reconciliation with total on OperatorID.\n* Because the POI needs it.\n* Acquirer or issuer need it.',
      })
      .exactOptional(),
    ShiftNumber: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Shift number.\nSame as OperatorID.' })
      .exactOptional(),
    TokenRequestedType: TokenRequestedTypeSchema.meta({
      description:
        'Type of token replacing the PAN of a payment card to identify the payment\n mean of the customer. It allows, for a merchant, to use a token for a transaction\n only or for a longer period.\nPossible values:\n* **Customer**\n* **Transaction**',
    }).exactOptional(),
    CustomerOrderReq: CustomerOrderReqSchema.meta({
      description:
        'List of customer order open, closed or both to be sent in the response messages.\nPossible values:\n* **Both**\n* **Closed**\n* **Open**',
    }).exactOptional(),
    POISerialNumber: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Serial number of a POI Terminal.\nIf the login involve a POI Terminal and not the first Login to the POI System.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'It conveys information related to the session (period between a Login and the following Logout) to process.\nContent of the `LoginRequest` message.',
  })
  .meta({ ref: 'LoginRequest' })

export type LoginRequest = z.infer<typeof LoginRequestSchema>

export const LogoutRequestSchema = z
  .object({
    MaintenanceAllowed: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates that the POI terminal is able to or has to go to maintenance. Sent in the Logout Request to express that after closing the session, the POI may go to maintenance.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Empty.\nContent of the Logout Request message.' })
  .meta({ ref: 'LogoutRequest' })

export type LogoutRequest = z.infer<typeof LogoutRequestSchema>

export const PaymentRequestSchema = z
  .object({
    SaleData: SaleDataSchema.meta({ description: 'Data related to the Sale System.' }),
    PaymentTransaction: PaymentTransactionSchema.meta({
      description: 'Data related to the payment and loyalty transaction.',
    }),
    PaymentData: PaymentDataSchema.meta({
      description: 'Data related to the payment transaction.\nIf one data element is present.',
    }).exactOptional(),
    LoyaltyData: z
      .array(LoyaltyDataSchema)
      .meta({
        description:
          'Data related to a Loyalty program or account.\nLoyalty cards used with the payment transaction and read by the Sale System.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request sent to terminal to initiate payment.\nIt conveys Information related to the Payment transaction to process.\nContent of the `PaymentRequest` message.',
  })
  .meta({ ref: 'PaymentRequest' })

export type PaymentRequest = z.infer<typeof PaymentRequestSchema>

export const PrintOutputSchema = z
  .object({
    DocumentQualifier: DocumentQualifierSchema.meta({
      description:
        'Qualification of the document to print to the Cashier or the Customer. Allows the manager of the printer, Sale or POI Terminal, to send information to a physical printer or to use the paper type accordingly.\nPossible values:\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Journal**\n* **SaleReceipt**\n* **Voucher**',
    }),
    ResponseMode: ResponseModeSchema.meta({
      description:
        'Message response awaited by the initiator of the Request. Allows various types and synchronisation of requests for Print or Sound.\nPossible values:\n* **Immediate**\n* **NotRequired**\n* **PrintEnd**\n* **SoundEnd**',
    }),
    IntegratedPrintFlag: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Type of the print integrated in other prints. Allows a separated printing (paper cut if available), or integration with the sale receipt or other print. If the printing is integrated, the response is always immediate, even if the `ResponseMode` is set to `PrintEnd`.',
      })
      .exactOptional(),
    RequiredSignatureFlag: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates that the cardholder payment receipt requires a physical signature by the Customer.',
      })
      .exactOptional(),
    OutputContent: OutputContentSchema.meta({
      description:
        'Content to display or print. This is a sequence of elements if they have different formats.',
    }),
  })
  .meta({ ref: 'PrintOutput' })

export type PrintOutput = z.infer<typeof PrintOutputSchema>

export const PrintRequestSchema = z
  .object({
    PrintOutput: PrintOutputSchema.meta({
      description: 'Information to print and how to process it.',
    }),
  })
  .meta({
    description:
      'Content of the Print Request message.\nIt conveys the complete data to print and how to process the print.',
  })
  .meta({ ref: 'PrintRequest' })

export type PrintRequest = z.infer<typeof PrintRequestSchema>

export const CardReaderAPDURequestSchema = z
  .object({
    APDUClass: z
      .string()
      .regex(/^.{1,1}$/)
      .meta({
        description:
          'Class field of the APDU command (CLA). APDU request for Card Reader device request. For specific card like synchronous card, a private value should be used in accordance to ISO 7816- 4 (private range D0-FE).',
      }),
    APDUInstruction: z
      .string()
      .regex(/^.{1,1}$/)
      .meta({ description: 'Instruction field of the APDU command (INS).' }),
    APDUPar1: z
      .string()
      .regex(/^.{1,1}$/)
      .meta({ description: 'Parameter 1 field of the APDU command (P1).' }),
    APDUPar2: z
      .string()
      .regex(/^.{1,1}$/)
      .meta({ description: 'Parameter 2 field of the APDU command(P2).' }),
    APDUData: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Data field of the APDU command (Lc + Data).' })
      .exactOptional(),
    APDUExpectedLength: z
      .string()
      .regex(/^.{1,1}$/)
      .meta({
        description: 'Expected length of the data field of the APDU response to the command (Le).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'It contains the APDU request to send to the chip of the card, and a possible invitation message to display on the CashierInterface or the CustomerInterface.\nContent of the Card Reader APDU Request message.',
  })
  .meta({ ref: 'CardReaderAPDURequest' })

export type CardReaderAPDURequest = z.infer<typeof CardReaderAPDURequestSchema>

export const ReconciliationRequestSchema = z
  .object({
    ReconciliationType: ReconciliationTypeSchema.meta({
      description:
        'Type of Reconciliation requested by the Sale to the POI.\nPossible values:\n* **AcquirerReconciliation**\n* **AcquirerSynchronisation**\n* **PreviousReconciliation**\n* **SaleReconciliation**',
    }),
    AcquirerID: z
      .array(
        z
          .string()
          .regex(/^[0-9]*$/)
          .meta({
            description:
              'Identification of the Acquirer.\nCould be present only if ReconciliationType is AcquirerReconciliation or AcquirerSynchronisation.',
          }),
      )
      .meta({
        description:
          'Identification of the Acquirer.\nCould be present only if ReconciliationType is AcquirerReconciliation or AcquirerSynchronisation.',
      })
      .exactOptional(),
    POIReconciliationID: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({
        description:
          'Identification of the reconciliation period between Sale and POI.\nAbsent if ReconciliationType is not PreviousReconciliation.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Content of the Reconciliation Request message.\nIt conveys Information related to the Reconciliation requested by the Sale System.',
  })
  .meta({ ref: 'ReconciliationRequest' })

export type ReconciliationRequest = z.infer<typeof ReconciliationRequestSchema>

export const ReversalRequestSchema = z
  .object({
    SaleData: SaleDataSchema.exactOptional(),
    OriginalPOITransaction: OriginalPOITransactionSchema.meta({
      description: 'Identification of a previous POI transaction.',
    }),
    ReversedAmount: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({
        description:
          'Amount of the payment or loyalty to reverse.\nReversedAmount is implicitly equal to the AuthorizedAmount if absent.',
      })
      .exactOptional(),
    ReversalReason: ReversalReasonSchema.meta({
      description:
        'Reason of the payment or loyalty reversal.\nPossible values:\n* **CustCancel**\n* **Malfunction**\n* **MerchantCancel**\n* **Unable2Compl**',
    }),
  })
  .meta({
    description:
      'It conveys Information related to the reversal of a previous payment or a loyalty transaction.\nContent of the Reversal Request message.',
  })
  .meta({ ref: 'ReversalRequest' })

export type ReversalRequest = z.infer<typeof ReversalRequestSchema>

export const StoredValueRequestSchema = z
  .object({
    SaleData: SaleDataSchema.meta({ description: 'Data related to the Sale System.' }),
    StoredValueData: z
      .array(StoredValueDataSchema)
      .meta({ description: 'Data related to the stored value card.' }),
  })
  .meta({
    description:
      'It conveys Information related to the Stored Value transaction to process.\nContent of the Stored Value Request message.',
  })
  .meta({ ref: 'StoredValueRequest' })

export type StoredValueRequest = z.infer<typeof StoredValueRequestSchema>

export const TransactionStatusRequestSchema = z
  .object({
    MessageReference: MessageReferenceSchema.meta({
      description:
        'Identification of a previous POI transaction.\nPresent if it contains any data.',
    }).exactOptional(),
    ReceiptReprintFlag: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Request to reprint the POI receipt(s). Allows reprinting a receipt with a `TransactionStatus` message',
      })
      .exactOptional(),
    DocumentQualifier: z
      .array(DocumentQualifierSchema)
      .meta({
        description:
          'Qualification of the document to print to the Cashier or the Customer. Allows the manager of the printer, Sale or POI Terminal, to send the information to a particular physical printer or to use the paper type accordingly.\nPossible values:\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Journal**\n* **SaleReceipt**\n* **Voucher**',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Content of the TransactionStatus Request message.\nIt conveys Information requested for status of the last or current Payment, Loyalty or Reversal transaction.',
  })
  .meta({ ref: 'TransactionStatusRequest' })

export type TransactionStatusRequest = z.infer<typeof TransactionStatusRequestSchema>

export const SaleToPOIRequestSchema = z
  .object({
    MessageHeader: MessageHeaderSchema,
    AbortRequest: AbortRequestSchema.meta({
      description: 'Content of the Abort Request message.',
    }).exactOptional(),
    BalanceInquiryRequest: BalanceInquiryRequestSchema.meta({
      description: 'Content of the Balance Inquiry Request message.',
    }).exactOptional(),
    CardAcquisitionRequest: CardAcquisitionRequestSchema.meta({
      description: 'Content of the Card Acquisition Request message.',
    }).exactOptional(),
    AdminRequest: AdminRequestSchema.meta({
      description: 'Content of the Admin Request message.',
    }).exactOptional(),
    DiagnosisRequest: DiagnosisRequestSchema.meta({
      description: 'Content of the Diagnosis Request message.',
    }).exactOptional(),
    DisplayRequest: DisplayRequestSchema.meta({
      description: 'Content of the Display Request message.',
    }).exactOptional(),
    EnableServiceRequest: EnableServiceRequestSchema.meta({
      description: 'Content of the Enable Service Request message.',
    }).exactOptional(),
    EventNotification: EventNotificationSchema.meta({
      description: 'Content of the EventNotification message.',
    }).exactOptional(),
    GetTotalsRequest: GetTotalsRequestSchema.meta({
      description: 'Content of the Get Totals Request message.',
    }).exactOptional(),
    InputRequest: InputRequestSchema.meta({
      description: 'Content of the Input Request message.',
    }).exactOptional(),
    InputUpdate: InputUpdateSchema.meta({
      description: 'Content of the Input Update message.',
    }).exactOptional(),
    LoginRequest: LoginRequestSchema.meta({
      description: 'Content of the Login Request message.',
    }).exactOptional(),
    LogoutRequest: LogoutRequestSchema.meta({
      description: 'Content of the Logout Request message.',
    }).exactOptional(),
    PaymentRequest: PaymentRequestSchema.meta({
      description: 'Content of the Payment Request message.',
    }).exactOptional(),
    PrintRequest: PrintRequestSchema.meta({
      description: 'Content of the Print Request message.',
    }).exactOptional(),
    CardReaderAPDURequest: CardReaderAPDURequestSchema.meta({
      description: 'Content of the Card Reader APDU Request message.',
    }).exactOptional(),
    ReconciliationRequest: ReconciliationRequestSchema.meta({
      description: 'Content of the Reconciliation Request message.',
    }).exactOptional(),
    ReversalRequest: ReversalRequestSchema.meta({
      description: 'Content of the Reversal Request message.',
    }).exactOptional(),
    StoredValueRequest: StoredValueRequestSchema.meta({
      description: 'Content of the Stored Value Request message.',
    }).exactOptional(),
    TransactionStatusRequest: TransactionStatusRequestSchema.meta({
      description: 'Content of the TransactionStatus Request message.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The SaleToPOIRequest message pair is a container for the request message content. It contains a MessageHeader and a message body.',
  })
  .meta({ ref: 'SaleToPOIRequest' })

export type SaleToPOIRequest = z.infer<typeof SaleToPOIRequestSchema>

export const TerminalAPIRequestSchema = z
  .object({ SaleToPOIRequest: SaleToPOIRequestSchema })
  .meta({ description: 'The request payload of the Adyen Terminal API.' })
  .meta({ ref: 'TerminalAPIRequest' })

export type TerminalAPIRequest = z.infer<typeof TerminalAPIRequestSchema>

export const PaymentAccountStatusSchema = z
  .object({
    PaymentInstrumentData: PaymentInstrumentDataSchema.exactOptional(),
    CurrentBalance: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({ description: 'Balance of an account after processing of the transaction.' })
      .exactOptional(),
    Currency: z
      .string()
      .regex(/^[A-Z]{3,3}$/)
      .meta({ description: 'Currency of a monetary amount.' })
      .exactOptional(),
    PaymentAcquirerData: PaymentAcquirerDataSchema.exactOptional(),
  })
  .meta({ ref: 'PaymentAccountStatus' })

export type PaymentAccountStatus = z.infer<typeof PaymentAccountStatusSchema>

export const BalanceInquiryResponseSchema = z
  .object({
    Response: ResponseSchema.meta({ description: 'Result of a message request processing.' }),
    PaymentAccountStatus: PaymentAccountStatusSchema.meta({
      description:
        'Data related to the result of a Balance Inquiry request.\nIf BalanceInquiryRequest. PaymentAccount present.',
    }).exactOptional(),
    PaymentReceipt: z.array(PaymentReceiptSchema).exactOptional(),
  })
  .meta({
    description:
      'Content of the Balance Inquiry Response message.\nIt conveys the balance and the identification of the associated payment, loyalty or stored value account.',
  })
  .meta({ ref: 'BalanceInquiryResponse' })

export type BalanceInquiryResponse = z.infer<typeof BalanceInquiryResponseSchema>

export const CardAcquisitionResponseSchema = z
  .object({
    Response: ResponseSchema.meta({ description: 'Result of a message request processing.' }),
    SaleData: SaleDataSchema.meta({ description: 'Data related to the Sale System.' }),
    POIData: POIDataSchema.meta({ description: 'Data related to the POI System.' }),
    PaymentBrand: z
      .array(
        z
          .string()
          .regex(/^.+$/)
          .meta({
            description:
              'Type of payment card.\nBrands available for payment by the card and not chosen by the Customer.',
          }),
      )
      .meta({
        description:
          'Type of payment card.\nBrands available for payment by the card and not chosen by the Customer.',
      })
      .exactOptional(),
    PaymentInstrumentData: PaymentInstrumentDataSchema.meta({
      description:
        'Data related to the instrument of payment for the transaction.\nIf this type of payment card is configured to send information if the CardAcquisition response.',
    }).exactOptional(),
    LoyaltyAccount: z
      .array(LoyaltyAccountSchema)
      .meta({ description: 'Data related to the loyalty System.' })
      .exactOptional(),
  })
  .meta({
    description:
      'It conveys Information related to the payment and loyalty cards read and processed by the POI System and entered by the Customer.\nContent of the Card Acquisition Response message.',
  })
  .meta({ ref: 'CardAcquisitionResponse' })

export type CardAcquisitionResponse = z.infer<typeof CardAcquisitionResponseSchema>

export const AdminResponseSchema = z
  .object({
    Response: ResponseSchema.meta({ description: 'Result of a message request processing.' }),
  })
  .meta({
    description:
      'It conveys the result of the Custom Admin.\nContent of the Custom Admin Response message.',
  })
  .meta({ ref: 'AdminResponse' })

export type AdminResponse = z.infer<typeof AdminResponseSchema>

export const HostStatusSchema = z
  .object({
    AcquirerID: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({ description: 'Identification of the Acquirer.' }),
    IsReachableFlag: z
      .boolean()
      .default(true)
      .meta({ description: 'Indicate if a Host is reachable.' })
      .exactOptional(),
  })
  .meta({
    description: 'Indicate the reachability of the host by the POI Terminal.\nState of a Host.',
  })
  .meta({ ref: 'HostStatus' })

export type HostStatus = z.infer<typeof HostStatusSchema>

export const DiagnosisResponseSchema = z
  .object({
    Response: ResponseSchema.meta({ description: 'Result of a message request processing.' }),
    POIStatus: POIStatusSchema.meta({
      description: 'State of a POI Terminal.\nIf `Response.Result` is Success.',
    }).exactOptional(),
    HostStatus: z.array(HostStatusSchema).meta({ description: 'State of a Host.' }).exactOptional(),
  })
  .meta({
    description:
      'It conveys the result of the requested diagnosis and a possible message to display on a logical device.\nContent of the Diagnosis Response message.',
  })
  .meta({ ref: 'DiagnosisResponse' })

export type DiagnosisResponse = z.infer<typeof DiagnosisResponseSchema>

export const OutputResultSchema = z
  .object({
    Device: DeviceSchema.meta({
      description:
        'Logical device located on a Sale Terminal or a POI Terminal, in term of class of information to output (display, print or store), or input (keyboard) for the Cashier or the Customer.\nCopy.\nPossible values:\n* **CashierDisplay**\n* **CashierInput**\n* **CustomerDisplay**\n* **CustomerInput**',
    }),
    InfoQualify: InfoQualifySchema.meta({
      description:
        'Qualification of the information to sent to an output logical device, to display or print to the Cashier or the Customer.\nCopy.\nPossible values:\n* **CustomerAssistance**\n* **Display**\n* **Document**\n* **Error**\n* **Input**\n* **POIReplication**\n* **Receipt**\n* **Sound**\n* **Status**\n* **Voucher**',
    }),
    Response: ResponseSchema.meta({ description: 'Result of a message request processing.' }),
  })
  .meta({
    description:
      'In the message response, it contains the result of the output, if required in the message request.\nInformation related to the result the output (display, print, input).',
  })
  .meta({ ref: 'OutputResult' })

export type OutputResult = z.infer<typeof OutputResultSchema>

export const DisplayResponseSchema = z
  .object({
    OutputResult: z
      .array(OutputResultSchema)
      .meta({
        description:
          'Information related to the result the output (display, print, input).\nOne per DisplayOutput item of the request, and in the same order.',
      }),
  })
  .meta({
    description:
      'It conveys the result of the display, parallel to the message request, except if response not required and absent.\nContent of the Display Response message.',
  })
  .meta({ ref: 'DisplayResponse' })

export type DisplayResponse = z.infer<typeof DisplayResponseSchema>

export const EnableServiceResponseSchema = z
  .object({
    Response: ResponseSchema.meta({ description: 'Result of a message request processing.' }),
  })
  .meta({
    description:
      'It conveys the result of the Enable Service processing.\nContent of the Enable Service Response message.',
  })
  .meta({ ref: 'EnableServiceResponse' })

export type EnableServiceResponse = z.infer<typeof EnableServiceResponseSchema>

export const PaymentTotalsSchema = z
  .object({
    TransactionType: TransactionTypeSchema.meta({
      description:
        'Type of transaction for which totals are grouped.\nDebit, Credit, ReverseDebit, ReverseCredit, OneTimeReservation, CompletedDeffered, FirstReservation, UpdateReservation, CompletedReservation, CashAdvance.\nPossible values:\n* **Award**\n* **CashAdvance**\n* **CompletedDeffered**\n* **CompletedReservation**\n* **Credit**\n* **Debit**\n* **Declined**\n* **Failed**\n* **FirstReservation**\n* **IssuerInstalment**\n* **OneTimeReservation**\n* **Rebate**\n* **Redemption**\n* **ReverseAward**\n* **ReverseCredit**\n* **ReverseDebit**\n* **ReverseRebate**\n* **ReverseRedemption**\n* **UpdateReservation**',
    }),
    TransactionCount: z
      .int()
      .meta({ description: 'Number of processed transaction during the period.' }),
    TransactionAmount: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({ description: 'Sum of amount of processed transaction during the period.' }),
  })
  .meta({ description: 'Totals of the payment transaction during the reconciliation period.' })
  .meta({ ref: 'PaymentTotals' })

export type PaymentTotals = z.infer<typeof PaymentTotalsSchema>

export const TransactionTotalsSchema = z
  .object({
    PaymentInstrumentType: PaymentInstrumentTypeSchema.meta({
      description:
        'Type of payment instrument.\nPossible values:\n* **Card**\n* **Cash**\n* **Check**\n* **Mobile**\n* **StoredValue**',
    }),
    AcquirerID: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({ description: 'Identification of the Acquirer.' })
      .exactOptional(),
    HostReconciliationID: z
      .string()
      .regex(/^.+$/)
      .meta({
        description: 'Identifier of a reconciliation period with a payment or loyalty host.',
      })
      .exactOptional(),
    CardBrand: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Type of payment or loyalty card.\nIf configured to present totals per card brand, and Response.Result is Success.',
      })
      .exactOptional(),
    POIID: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Identification of a POI System or a POI Terminal for the Sale to POI protocol.\nSent if requested in the message request.',
      })
      .exactOptional(),
    SaleID: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.\nSent if requested in the message request.',
      })
      .exactOptional(),
    OperatorID: z
      .string()
      .regex(/^.+$/)
      .meta({
        description:
          'Identification of the Cashier or Operator.\nSent if requested in the message request.',
      })
      .exactOptional(),
    ShiftNumber: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Shift number.\nSent if requested in the message request.' })
      .exactOptional(),
    TotalsGroupID: z
      .string()
      .regex(/^.{1,16}$/)
      .meta({
        description:
          'Identification of a group of transaction on a POI Terminal, having the same Sale features.\nSent if requested in the message request.',
      })
      .exactOptional(),
    PaymentCurrency: z
      .string()
      .regex(/^[A-Z]{3,3}$/)
      .meta({ description: 'Currency of a monetary amount.' })
      .exactOptional(),
    PaymentTotals: z
      .array(PaymentTotalsSchema)
      .meta({
        description:
          'Totals of the payment transaction during the reconciliation period.\nIf both `TransactionCount` and `TransactionAmount` are not equal to zero.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'If Result is Success, contains all the totals, classified as required by the Sale in the message request. At least, transaction totals are provided per Acquirer, Acquirer Settlement, and Card Brand.\nResult of the Sale to POI Reconciliation processing.',
  })
  .meta({ ref: 'TransactionTotals' })

export type TransactionTotals = z.infer<typeof TransactionTotalsSchema>

export const GetTotalsResponseSchema = z
  .object({
    Response: ResponseSchema.meta({ description: 'Result of a message request processing.' }),
    POIReconciliationID: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({ description: 'Identification of the reconciliation period between Sale and POI.' }),
    TransactionTotals: z
      .array(TransactionTotalsSchema)
      .meta({
        description:
          'Result of the Sale to POI Reconciliation processing.\nIf `Response.Result` is Success.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Content of the Reconciliation Response message.\nIt conveys Information related to the Reconciliation transaction processed by the POI System.',
  })
  .meta({ ref: 'GetTotalsResponse' })

export type GetTotalsResponse = z.infer<typeof GetTotalsResponseSchema>

export const InputSchema = z
  .object({
    InputCommand: InputCommandSchema.meta({
      description:
        'Type of requested input. Can be: **GetConfirmation**, **TextString**, **DigitString**, **DecimalString** or **GetMenuEntry**.\nPossible values:\n* **DecimalString**\n* **DigitString**\n* **GetAnyKey**\n* **GetConfirmation**\n* **GetFunctionKey**\n* **GetMenuEntry**\n* **Password**\n* **SiteManager**\n* **TextString**',
    }),
    ConfirmedFlag: z
      .boolean()
      .meta({
        description: 'Indicates te response of the user from the `GetConfirmation` input command.',
      })
      .exactOptional(),
    FunctionKey: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({
        description:
          'The number of the function key which is typed by the Customer on the POI or the Cashier on the Sale Terminal.',
      })
      .exactOptional(),
    TextInput: z
      .string()
      .meta({
        description:
          'The text typed by the Customer on the POI or by the Cashier on the Sale Terminal.',
      })
      .exactOptional(),
    DigitInput: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({
        description:
          'The digits typed by the Customer on the POI or by the Cashier on the Sale Terminal.',
      })
      .exactOptional(),
    Password: z
      .string()
      .meta({
        description:
          'The text password typed by the Customer on the POI or by the Cashier on the Sale Terminal.',
      })
      .exactOptional(),
    MenuEntryNumber: z
      .array(
        z
          .int()
          .meta({
            description:
              'The index of the menu item (from 1 to n) which is selected by the Cashier on the Sale Terminal. The value -1 indicates that the immediate upper level of the menu is requested. The value 0 indicates that the root of the menu is requested.',
          }),
      )
      .meta({
        description:
          'The index of the menu item (from 1 to n) which is selected by the Cashier on the Sale Terminal. The value -1 indicates that the immediate upper level of the menu is requested. The value 0 indicates that the root of the menu is requested.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Input' })

export type Input = z.infer<typeof InputSchema>

export const InputResultSchema = z
  .object({
    Device: DeviceSchema.meta({
      description:
        'Logical device located on a Sale Terminal or a POI Terminal, in terms of class of information to output (display, print or store), or input (keyboard) for the Cashier or the Customer.\nPossible values:\n* **CashierDisplay**\n* **CashierInput**\n* **CustomerDisplay**\n* **CustomerInput**',
    }),
    InfoQualify: InfoQualifySchema.meta({
      description:
        'Qualification of the information to send to an output logical device, to display or print to the Cashier or the Customer.\nPossible values:\n* **CustomerAssistance**\n* **Display**\n* **Document**\n* **Error**\n* **Input**\n* **POIReplication**\n* **Receipt**\n* **Sound**\n* **Status**\n* **Voucher**',
    }),
    Response: ResponseSchema,
    Input: InputSchema.meta({
      description: 'Data entered by the user, related to the input command.',
    }).exactOptional(),
  })
  .meta({ ref: 'InputResult' })

export type InputResult = z.infer<typeof InputResultSchema>

export const InputResponseSchema = z
  .object({
    OutputResult: OutputResultSchema.meta({
      description:
        'Information related to the result the output (display, print, input).\nIf DisplayOutput present in the request.',
    }).exactOptional(),
    InputResult: InputResultSchema.meta({
      description: 'Contains the result and the content of the input.',
    }),
  })
  .meta({
    description:
      'It conveys the result of the input or the result of the outputs, parallel to the message request, except if response not required and absent.\nContent of the Input Response message.',
  })
  .meta({ ref: 'InputResponse' })

export type InputResponse = z.infer<typeof InputResponseSchema>

export const LoginResponseSchema = z
  .object({
    Response: ResponseSchema.meta({ description: 'Result of a message request processing.' }),
    POISystemData: POISystemDataSchema.meta({
      description:
        'Information related to the POI System.\nReturned if the response result is Success.',
    }).exactOptional(),
    TokenRequestStatus: z
      .boolean()
      .meta({ description: 'If token is managed by the POI, the status of the token request.' })
      .exactOptional(),
  })
  .meta({
    description:
      'It conveys Information related to the Login to process.\nContent of the Login Response message.',
  })
  .meta({ ref: 'LoginResponse' })

export type LoginResponse = z.infer<typeof LoginResponseSchema>

export const LogoutResponseSchema = z
  .object({
    Response: ResponseSchema.meta({ description: 'Result of a message request processing.' }),
  })
  .meta({
    description: 'It conveys the result of the Logout.\nContent of the Logout Response message.',
  })
  .meta({ ref: 'LogoutResponse' })

export type LogoutResponse = z.infer<typeof LogoutResponseSchema>

export const LoyaltyResponseSchema = z
  .object({
    Response: ResponseSchema.meta({ description: 'Result of a message request processing.' }),
    SaleData: SaleDataSchema.meta({ description: 'Data related to the Sale System.' }),
    POIData: POIDataSchema.meta({ description: 'Data related to the POI System.' }),
    LoyaltyResult: z
      .array(LoyaltyResultSchema)
      .meta({
        description:
          'Data related to the result of a processed loyalty transaction.\nIf loyalty account identified.',
      })
      .exactOptional(),
    PaymentReceipt: z.array(PaymentReceiptSchema).exactOptional(),
  })
  .meta({
    description:
      'It conveys Information related to the Loyalty transaction processed by the POI System.\nContent of the Loyalty Response message.',
  })
  .meta({ ref: 'LoyaltyResponse' })

export type LoyaltyResponse = z.infer<typeof LoyaltyResponseSchema>

export const PaymentResponseSchema = z
  .object({
    Response: ResponseSchema.meta({ description: 'Result of a message request processing.' }),
    SaleData: SaleDataSchema.meta({ description: 'Data related to the Sale System.\nCopy.' }),
    POIData: POIDataSchema.meta({ description: 'Data related to the POI System.' }),
    PaymentResult: PaymentResultSchema.meta({
      description:
        'Data related to the result of a processed payment transaction.\nIf one data element is present.',
    }).exactOptional(),
    LoyaltyResult: z
      .array(LoyaltyResultSchema)
      .meta({
        description:
          'Data related to the result of a processed loyalty transaction.\nLoyalty cards used with the payment transaction.',
      })
      .exactOptional(),
    PaymentReceipt: z
      .array(PaymentReceiptSchema)
      .meta({
        description:
          'Customer or Merchant payment receipt. If the payment receipts are printed by the Sale system and the POI or the Sale does not implement the Print exchange (Basic profile).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'It conveys Information related to the Payment transaction processed by the POI System.\nContent of the Payment Response message.',
  })
  .meta({ ref: 'PaymentResponse' })

export type PaymentResponse = z.infer<typeof PaymentResponseSchema>

export const PrintResponseSchema = z
  .object({
    DocumentQualifier: DocumentQualifierSchema.meta({
      description:
        'Qualification of the document to print to the Cashier or the Customer. Allows the manager of the printer, Sale or POI Terminal, to send information to a physical printer or to use the paper type accordingly.\nPossible values:\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Journal**\n* **SaleReceipt**\n* **Voucher**',
    }),
    Response: ResponseSchema.meta({ description: 'Result of a message request processing.' }),
  })
  .meta({
    description:
      'It conveys the result of the print, parallel to the message request, except if response not required and absent.\nContent of the Print Response message.',
  })
  .meta({ ref: 'PrintResponse' })

export type PrintResponse = z.infer<typeof PrintResponseSchema>

export const CardReaderAPDUResponseSchema = z
  .object({
    Response: ResponseSchema.meta({ description: 'Result of a message request processing.' }),
    APDUData: z
      .string()
      .regex(/^.+$/)
      .meta({ description: 'Data field of the APDU command (Lc + Data).' })
      .exactOptional(),
    CardStatusWords: z
      .string()
      .regex(/^.{2,2}$/)
      .meta({ description: 'Status of a smartcard response to a command (SW1-SW2).' }),
  })
  .meta({
    description:
      'Content of the Card Reader APDU Response message.\nIt contains the result of the requested service, APDU response sent by the chip of the card in response to the APDU request.',
  })
  .meta({ ref: 'CardReaderAPDUResponse' })

export type CardReaderAPDUResponse = z.infer<typeof CardReaderAPDUResponseSchema>

export const ReconciliationResponseSchema = z
  .object({
    Response: ResponseSchema.meta({ description: 'Result of a message request processing.' }),
    ReconciliationType: ReconciliationTypeSchema.meta({
      description:
        'Type of Reconciliation requested by the Sale to the POI.\nPossible values:\n* **AcquirerReconciliation**\n* **AcquirerSynchronisation**\n* **PreviousReconciliation**\n* **SaleReconciliation**',
    }),
    POIReconciliationID: z
      .string()
      .regex(/^[0-9]*$/)
      .meta({
        description:
          'Identification of the reconciliation period between Sale and POI.\nAbsent if ReconciliationType is `AcquirerReconciliation`.',
      })
      .exactOptional(),
    TransactionTotals: z
      .array(TransactionTotalsSchema)
      .meta({
        description:
          'Result of the Sale to POI Reconciliation processing.\nIf `Response.Result` is Success.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'It conveys Information related to the Reconciliation transaction processed by the POI System.\nContent of the Reconciliation Response message.',
  })
  .meta({ ref: 'ReconciliationResponse' })

export type ReconciliationResponse = z.infer<typeof ReconciliationResponseSchema>

export const ReversalResponseSchema = z
  .object({
    Response: ResponseSchema.meta({ description: 'Result of a message request processing.' }),
    POIData: POIDataSchema.meta({
      description: 'Data related to the POI System.\nIf Result is Success.',
    }).exactOptional(),
    OriginalPOITransaction: OriginalPOITransactionSchema.exactOptional(),
    ReversedAmount: z
      .number()
      .min(0)
      .max(99999999.999999)
      .meta({ description: 'Amount of the payment or loyalty to reverse.\nCopy.' })
      .exactOptional(),
    PaymentReceipt: z.array(PaymentReceiptSchema).exactOptional(),
  })
  .meta({
    description:
      'It conveys Information related to the reversal processed by the POI System.\nContent of the Reversal Response message.',
  })
  .meta({ ref: 'ReversalResponse' })

export type ReversalResponse = z.infer<typeof ReversalResponseSchema>

export const StoredValueResponseSchema = z
  .object({
    Response: ResponseSchema.meta({ description: 'Result of a message request processing.' }),
    SaleData: SaleDataSchema.meta({ description: 'Data related to the Sale System.' }),
    POIData: POIDataSchema.meta({ description: 'Data related to the POI System.' }),
    StoredValueResult: z
      .array(StoredValueResultSchema)
      .meta({
        description:
          'Result of loading/reloading a stored value card.\nIf StoredValueResponse.Result is Success or Partial, one entry per StoredValueRequest.StoredValueData loaded or activated.',
      })
      .exactOptional(),
    PaymentReceipt: z.array(PaymentReceiptSchema).exactOptional(),
  })
  .meta({
    description:
      'It conveys Information related to the Stored Value transaction processed by the POI System.\nContent of the Stored Value Response message.',
  })
  .meta({ ref: 'StoredValueResponse' })

export type StoredValueResponse = z.infer<typeof StoredValueResponseSchema>

export const RepeatedResponseMessageBodySchema = z
  .object({
    LoyaltyResponse: LoyaltyResponseSchema.exactOptional(),
    PaymentResponse: PaymentResponseSchema.exactOptional(),
    ReversalResponse: ReversalResponseSchema.exactOptional(),
    StoredValueResponse: StoredValueResponseSchema.exactOptional(),
    CardAcquisitionResponse: CardAcquisitionResponseSchema.exactOptional(),
    CardReaderAPDUResponse: CardReaderAPDUResponseSchema.exactOptional(),
  })
  .meta({ ref: 'RepeatedResponseMessageBody' })

export type RepeatedResponseMessageBody = z.infer<typeof RepeatedResponseMessageBodySchema>

export const RepeatedMessageResponseSchema = z
  .object({
    MessageHeader: MessageHeaderSchema,
    RepeatedResponseMessageBody: RepeatedResponseMessageBodySchema,
  })
  .meta({ ref: 'RepeatedMessageResponse' })

export type RepeatedMessageResponse = z.infer<typeof RepeatedMessageResponseSchema>

export const TransactionStatusResponseSchema = z
  .object({
    Response: ResponseSchema.meta({ description: 'Result of a message request processing.' }),
    MessageReference: MessageReferenceSchema.meta({
      description:
        'Identification of a previous POI transaction.\nIf `Response.Result` is Success.',
    }).exactOptional(),
    RepeatedMessageResponse: RepeatedMessageResponseSchema.meta({
      description:
        'Content of the requested Message Response.\nIf Result is Success (process completed).',
    }).exactOptional(),
  })
  .meta({
    description:
      'Content of the TransactionStatus Response message.\nIt conveys Information related to the status of the last or current Payment, Loyalty or Reversal transaction.',
  })
  .meta({ ref: 'TransactionStatusResponse' })

export type TransactionStatusResponse = z.infer<typeof TransactionStatusResponseSchema>

export const SaleToPOIResponseSchema = z
  .object({
    MessageHeader: MessageHeaderSchema,
    BalanceInquiryResponse: BalanceInquiryResponseSchema.meta({
      description: 'Content of the Balance Inquiry Response message.',
    }).exactOptional(),
    CardAcquisitionResponse: CardAcquisitionResponseSchema.meta({
      description: 'Content of the Card Acquisition Response message.',
    }).exactOptional(),
    AdminResponse: AdminResponseSchema.meta({
      description: 'Content of the Admin Response message.',
    }).exactOptional(),
    DiagnosisResponse: DiagnosisResponseSchema.meta({
      description: 'Content of the Diagnosis Response message.',
    }).exactOptional(),
    DisplayResponse: DisplayResponseSchema.meta({
      description: 'Content of the Display Response message.',
    }).exactOptional(),
    EnableServiceResponse: EnableServiceResponseSchema.meta({
      description: 'Content of the Enable Service Response message.',
    }).exactOptional(),
    GetTotalsResponse: GetTotalsResponseSchema.meta({
      description: 'Content of the Get Totals Response message.',
    }).exactOptional(),
    InputResponse: InputResponseSchema.meta({
      description: 'Content of the Input Response message.',
    }).exactOptional(),
    LoginResponse: LoginResponseSchema.meta({
      description: 'Content of the Login Response message.',
    }).exactOptional(),
    LogoutResponse: LogoutResponseSchema.meta({
      description: 'Content of the Logout Response message.',
    }).exactOptional(),
    LoyaltyResponse: LoyaltyResponseSchema.meta({
      description: 'Content of the Loyalty Response message.',
    }).exactOptional(),
    PaymentResponse: PaymentResponseSchema.meta({
      description: 'Content of the Payment Response message.',
    }).exactOptional(),
    PrintResponse: PrintResponseSchema.meta({
      description: 'Content of the Print Response message.',
    }).exactOptional(),
    CardReaderAPDUResponse: CardReaderAPDUResponseSchema.meta({
      description: 'Content of the Card Reader APDU Response message.',
    }).exactOptional(),
    ReconciliationResponse: ReconciliationResponseSchema.meta({
      description: 'Content of the Reconciliation Response message.',
    }).exactOptional(),
    ReversalResponse: ReversalResponseSchema.meta({
      description: 'Content of the Reversal Response message.',
    }).exactOptional(),
    StoredValueResponse: StoredValueResponseSchema.meta({
      description: 'Content of the Stored Value Response message.',
    }).exactOptional(),
    TransactionStatusResponse: TransactionStatusResponseSchema.meta({
      description: 'Content of the TransactionStatus Response message.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The SaleToPOIResponse message pair is a container for the response message content. It contains a MessageHeader and a message body.',
  })
  .meta({ ref: 'SaleToPOIResponse' })

export type SaleToPOIResponse = z.infer<typeof SaleToPOIResponseSchema>

export const TerminalAPIResponseSchema = z
  .object({ SaleToPOIResponse: SaleToPOIResponseSchema })
  .meta({ description: 'The response payload of the Adyen Terminal API.' })
  .meta({ ref: 'TerminalAPIResponse' })

export type TerminalAPIResponse = z.infer<typeof TerminalAPIResponseSchema>

export const SecurityTrailerSchema = z
  .object({
    AdyenCryptoVersion: z.int(),
    KeyIdentifier: z.string().regex(/^.+$/),
    KeyVersion: z.int(),
    Nonce: z.string().regex(/^.+$/),
    Hmac: z.string().regex(/^.+$/),
  })
  .meta({
    description:
      'It contains information related to the security of the message.\nSecurityTrailer as used by Adyen.',
  })
  .meta({ ref: 'SecurityTrailer' })

export type SecurityTrailer = z.infer<typeof SecurityTrailerSchema>

export const AbortResponseSchema = z
  .object({})
  .meta({
    description:
      'A successful `AbortRequest` returns a response with a **200 OK** HTTP status code and no body.',
  })
  .meta({ ref: 'AbortResponse' })

export type AbortResponse = z.infer<typeof AbortResponseSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
