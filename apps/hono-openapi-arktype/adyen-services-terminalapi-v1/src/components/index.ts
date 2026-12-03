import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const TokenRequestedTypeSchema = type("'Transaction' | 'Customer'")
  .describe(
    'Type of token replacing the PAN of a payment card to identify the payment mean of the customer. It allows, for a merchant, to use a token for a transaction only or for a longer period.\nPossible values:\n* **Transaction**\n* **Customer**',
  )
  .configure({ ref: 'TokenRequestedType' })

export type TokenRequestedType = typeof TokenRequestedTypeSchema.infer

export const CustomerOrderReqSchema = type("'Open' | 'Closed' | 'Both'")
  .array()
  .describe(
    'List of customer order open, closed or both to be sent in the response messages.\nPossible values:\n* **Both**\n* **Closed**\n* **Open**',
  )
  .configure({ ref: 'CustomerOrderReq' })

export type CustomerOrderReq = typeof CustomerOrderReqSchema.infer

export const TrackFormatSchema = type("'ISO' | 'JIS-I' | 'JIS-II' | 'AAMVA' | 'CMC-7' | 'E-13B'")
  .describe(
    'Magnetic track or magnetic ink characters line.\nPossible values:\n* **ISO**\n* **JIS-I**\n* **JIS-II**\n* **AAMVA**\n* **CMC-7**\n* **E-13B**',
  )
  .configure({ ref: 'TrackFormat' })

export type TrackFormat = typeof TrackFormatSchema.infer

export const EntryModeSchema = type(
  "'RFID' | 'Keyed' | 'Manual' | 'File' | 'Scanned' | 'MagStripe' | 'ICC' | 'SynchronousICC' | 'Tapped' | 'Contactless' | 'Mobile'",
)
  .array()
  .configure({ ref: 'EntryMode' })

export type EntryMode = typeof EntryModeSchema.infer

export const ResultSchema = type("'Success' | 'Failure' | 'Partial'")
  .describe('\nPossible values:\n* **Success**\n* **Failure**\n* **Partial**')
  .configure({ ref: 'Result' })

export type Result = typeof ResultSchema.infer

export const ErrorConditionSchema = type
  .enumerated(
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
  )
  .describe(
    '\nPossible values:\n* **Aborted**\n* **Busy**\n* **Cancel**\n* **DeviceOut**\n* **InsertedCard**\n* **InProgress**\n* **LoggedOut**\n* **MessageFormat**\n* **NotAllowed**\n* **NotFound**\n* **PaymentRestriction**\n* **Refusal**\n* **UnavailableDevice**\n* **UnavailableService**\n* **InvalidCard**\n* **UnreachableHost**\n* **WrongPIN**',
  )
  .configure({ ref: 'ErrorCondition' })

export type ErrorCondition = typeof ErrorConditionSchema.infer

export const GlobalStatusSchema = type("'OK' | 'Busy' | 'Maintenance' | 'Unreachable'")
  .describe('\nPossible values:\n* **OK**\n* **Busy**\n* **Maintenance**\n* **Unreachable**')
  .configure({ ref: 'GlobalStatus' })

export type GlobalStatus = typeof GlobalStatusSchema.infer

export const PrinterStatusSchema = type("'OK' | 'PaperLow' | 'NoPaper' | 'PaperJam' | 'OutOfOrder'")
  .describe(
    'Indicates if the printer is working and usable.\nPossible values:\n* **OK**\n* **PaperLow**\n* **NoPaper**\n* **PaperJam**\n* **OutOfOrder**',
  )
  .configure({ ref: 'PrinterStatus' })

export type PrinterStatus = typeof PrinterStatusSchema.infer

export const DeviceSchema = type(
  "'CashierDisplay' | 'CustomerDisplay' | 'CashierInput' | 'CustomerInput'",
)
  .describe(
    '\nPossible values:\n* **CashierDisplay**\n* **CustomerDisplay**\n* **CashierInput**\n* **CustomerInput**',
  )
  .configure({ ref: 'Device' })

export type Device = typeof DeviceSchema.infer

export const InfoQualifySchema = type(
  "'Status' | 'Error' | 'Display' | 'Sound' | 'Input' | 'POIReplication' | 'CustomerAssistance' | 'Receipt' | 'Document' | 'Voucher'",
)
  .describe(
    '\nPossible values:\n* **Status**\n* **Error**\n* **Display**\n* **Sound**\n* **Input**\n* **POIReplication**\n* **CustomerAssistance**\n* **Receipt**\n* **Document**\n* **Voucher**',
  )
  .configure({ ref: 'InfoQualify' })

export type InfoQualify = typeof InfoQualifySchema.infer

export const OutputFormatSchema = type("'MessageRef' | 'Text' | 'XHTML' | 'BarCode'")
  .describe(
    'Format of the content to display or print. Display or print device function.\nPossible values:\n* **MessageRef**\n* **Text**\n* **XHTML**\n* **BarCode**',
  )
  .configure({ ref: 'OutputFormat' })

export type OutputFormat = typeof OutputFormatSchema.infer

export const CharacterWidthSchema = type("'SingleWidth' | 'DoubleWidth'")
  .describe('\nPossible values:\n* **SingleWidth**\n* **DoubleWidth**')
  .configure({ ref: 'CharacterWidth' })

export type CharacterWidth = typeof CharacterWidthSchema.infer

export const CharacterHeightSchema = type("'SingleHeight' | 'DoubleHeight' | 'HalfHeight'")
  .describe('\nPossible values:\n* **SingleHeight**\n* **DoubleHeight**\n* **HalfHeight**')
  .configure({ ref: 'CharacterHeight' })

export type CharacterHeight = typeof CharacterHeightSchema.infer

export const CharacterStyleSchema = type("'Normal' | 'Bold' | 'Italic' | 'Underline'")
  .describe('\nPossible values:\n* **Normal**\n* **Bold**\n* **Italic**\n* **Underline**')
  .configure({ ref: 'CharacterStyle' })

export type CharacterStyle = typeof CharacterStyleSchema.infer

export const AlignmentSchema = type("'Left' | 'Right' | 'Centred' | 'Justified'")
  .describe('\nPossible values:\n* **Left**\n* **Right**\n* **Centred**\n* **Justified**')
  .configure({ ref: 'Alignment' })

export type Alignment = typeof AlignmentSchema.infer

export const MenuEntryTagSchema = type(
  "'Selectable' | 'NonSelectable' | 'SubMenu' | 'NonSelectableSubMenu'",
)
  .describe(
    'Characteristics related to the selection of a menu entry.\nPossible values:\n* **Selectable**\n* **NonSelectable**\n* **SubMenu**\n* **NonSelectableSubMenu**',
  )
  .configure({ ref: 'MenuEntryTag' })

export type MenuEntryTag = typeof MenuEntryTagSchema.infer

export const TransactionActionSchema = type("'StartTransaction' | 'AbortTransaction'")
  .describe(
    'Action to realise on a transaction. In an `EnableService` request message:\n  - Starts a transaction by a swipe-ahead mechanism, with the services which are enabled.\n  - Aborts a swipe-ahead transaction or started by a `CardAcquisition`, and not followed by a service request from the Sale System to complete the transaction.\nPossible values:\n* **StartTransaction**\n* **AbortTransaction**',
  )
  .configure({ ref: 'TransactionAction' })

export type TransactionAction = typeof TransactionActionSchema.infer

export const ServicesEnabledSchema = type("'CardAcquisition' | 'Payment' | 'Loyalty'")
  .array()
  .describe(
    'Services which are enabled before the start-up of a transaction.\nMandatory if `TransactionAction` is `StartTransaction`, absent if not.\nPossible values:\n* **CardAcquisition**\n* **Loyalty**\n* **Payment**',
  )
  .configure({ ref: 'ServicesEnabled' })

export type ServicesEnabled = typeof ServicesEnabledSchema.infer

export const PaymentTypeSchema = type(
  "'Normal' | 'Refund' | 'OneTimeReservation' | 'FirstReservation' | 'UpdateReservation' | 'Completion' | 'CashAdvance' | 'CashDeposit' | 'Recurring' | 'Instalment' | 'IssuerInstalment' | 'PaidOut'",
)
  .describe(
    '\nPossible values:\n* **Normal**\n* **Refund**\n* **OneTimeReservation**\n* **FirstReservation**\n* **UpdateReservation**\n* **Completion**\n* **CashAdvance**\n* **CashDeposit**\n* **Recurring**\n* **Instalment**\n* **IssuerInstalment**\n* **PaidOut**',
  )
  .configure({ ref: 'PaymentType' })

export type PaymentType = typeof PaymentTypeSchema.infer

export const PaymentInstrumentTypeSchema = type(
  "'Card' | 'Check' | 'Mobile' | 'StoredValue' | 'Cash'",
)
  .describe(
    '\nPossible values:\n* **Card**\n* **Check**\n* **Mobile**\n* **StoredValue**\n* **Cash**',
  )
  .configure({ ref: 'PaymentInstrumentType' })

export type PaymentInstrumentType = typeof PaymentInstrumentTypeSchema.infer

export const TypeCodeSchema = type("'Personal' | 'Company'")
  .describe('\nPossible values:\n* **Personal**\n* **Company**')
  .configure({ ref: 'TypeCode' })

export type TypeCode = typeof TypeCodeSchema.infer

export const StoredValueAccountTypeSchema = type("'GiftCard' | 'PhoneCard' | 'Other'")
  .describe('\nPossible values:\n* **GiftCard**\n* **PhoneCard**\n* **Other**')
  .configure({ ref: 'StoredValueAccountType' })

export type StoredValueAccountType = typeof StoredValueAccountTypeSchema.infer

export const IdentificationTypeSchema = type(
  "'PAN' | 'ISOTrack2' | 'BarCode' | 'AccountNumber' | 'PhoneNumber'",
)
  .describe(
    '\nPossible values:\n* **PAN**\n* **ISOTrack2**\n* **BarCode**\n* **AccountNumber**\n* **PhoneNumber**',
  )
  .configure({ ref: 'IdentificationType' })

export type IdentificationType = typeof IdentificationTypeSchema.infer

export const IdentificationSupportSchema = type(
  "'NoCard' | 'LoyaltyCard' | 'HybridCard' | 'LinkedCard'",
)
  .describe(
    'Support of the loyalty account identification. Allows knowing where and how you have found the loyalty account identification.\nPossible values:\n* **NoCard**\n* **LoyaltyCard**\n* **HybridCard**\n* **LinkedCard**',
  )
  .configure({ ref: 'IdentificationSupport' })

export type IdentificationSupport = typeof IdentificationSupportSchema.infer

export const InstalmentTypeSchema = type(
  "'DeferredInstalments' | 'EqualInstalments' | 'InequalInstalments'",
)
  .describe(
    'Type of instalment transaction. For requesting an instalment payment transaction.\nPossible values:\n* **DeferredInstalments**\n* **EqualInstalments**\n* **InequalInstalments**',
  )
  .configure({ ref: 'InstalmentType' })

export type InstalmentType = typeof InstalmentTypeSchema.infer

export const PeriodUnitSchema = type("'Daily' | 'Weekly' | 'Monthly' | 'Annual'")
  .describe(
    'Type of instalment transaction.\nPossible values:\n* **Daily**\n* **Weekly**\n* **Monthly**\n* **Annual**',
  )
  .configure({ ref: 'PeriodUnit' })

export type PeriodUnit = typeof PeriodUnitSchema.infer

export const LoyaltyHandlingSchema = type(
  "'Forbidden' | 'Processed' | 'Allowed' | 'Proposed' | 'Required'",
)
  .describe(
    '\nPossible values:\n* **Forbidden**\n* **Processed**\n* **Allowed**\n* **Proposed**\n* **Required**',
  )
  .configure({ ref: 'LoyaltyHandling' })

export type LoyaltyHandling = typeof LoyaltyHandlingSchema.infer

export const ForceEntryModeSchema = type(
  "'RFID' | 'Keyed' | 'Manual' | 'File' | 'Scanned' | 'MagStripe' | 'ICC' | 'SynchronousICC' | 'Tapped' | 'Contactless' | 'CheckReader'",
)
  .array()
  .configure({ ref: 'ForceEntryMode' })

export type ForceEntryMode = typeof ForceEntryModeSchema.infer

export const DocumentQualifierSchema = type(
  "'SaleReceipt' | 'CashierReceipt' | 'CustomerReceipt' | 'Document' | 'Voucher' | 'Journal'",
)
  .describe(
    '\nPossible values:\n* **SaleReceipt**\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Voucher**\n* **Journal**',
  )
  .configure({ ref: 'DocumentQualifier' })

export type DocumentQualifier = typeof DocumentQualifierSchema.infer

export const AuthenticationMethodSchema = type(
  "'Bypass' | 'ManualVerification' | 'MerchantAuthentication' | 'OfflinePIN' | 'OnlinePIN' | 'PaperSignature' | 'SecuredChannel' | 'SecureCertificate' | 'SecureNoCertificate' | 'SignatureCapture' | 'UnknownMethod'",
)
  .array()
  .describe(
    'Method for customer authentication. Allows the Sale System informed about customer authentication for the payment transaction.\nPossible values:\n* **Bypass**\n* **ManualVerification**\n* **MerchantAuthentication**\n* **OfflinePIN**\n* **OnlinePIN**\n* **PaperSignature**\n* **SecureCertificate**\n* **SecureNoCertificate**\n* **SecuredChannel**\n* **SignatureCapture**\n* **UnknownMethod**',
  )
  .configure({ ref: 'AuthenticationMethod' })

export type AuthenticationMethod = typeof AuthenticationMethodSchema.infer

export const StoredValueTransactionTypeSchema = type(
  "'Reserve' | 'Activate' | 'Load' | 'Unload' | 'Reverse' | 'Duplicate'",
)
  .describe(
    '\nPossible values:\n* **Reserve**\n* **Activate**\n* **Load**\n* **Unload**\n* **Reverse**\n* **Duplicate**',
  )
  .configure({ ref: 'StoredValueTransactionType' })

export type StoredValueTransactionType = typeof StoredValueTransactionTypeSchema.infer

export const ReversalReasonSchema = type(
  "'CustCancel' | 'MerchantCancel' | 'Malfunction' | 'Unable2Compl'",
)
  .describe(
    'Reason of the payment or loyalty reversal.\nPossible values:\n* **CustCancel**\n* **MerchantCancel**\n* **Malfunction**\n* **Unable2Compl**',
  )
  .configure({ ref: 'ReversalReason' })

export type ReversalReason = typeof ReversalReasonSchema.infer

export const ReconciliationTypeSchema = type(
  "'SaleReconciliation' | 'AcquirerSynchronisation' | 'AcquirerReconciliation' | 'PreviousReconciliation'",
)
  .describe(
    '\nPossible values:\n* **SaleReconciliation**\n* **AcquirerSynchronisation**\n* **AcquirerReconciliation**\n* **PreviousReconciliation**',
  )
  .configure({ ref: 'ReconciliationType' })

export type ReconciliationType = typeof ReconciliationTypeSchema.infer

export const TransactionTypeSchema = type
  .enumerated(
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
  )
  .describe(
    '\nPossible values:\n* **Debit**\n* **Credit**\n* **ReverseDebit**\n* **ReverseCredit**\n* **OneTimeReservation**\n* **CompletedDeffered**\n* **FirstReservation**\n* **UpdateReservation**\n* **CompletedReservation**\n* **CashAdvance**\n* **IssuerInstalment**\n* **Declined**\n* **Failed**\n* **Award**\n* **ReverseAward**\n* **Redemption**\n* **ReverseRedemption**\n* **Rebate**\n* **ReverseRebate**',
  )
  .configure({ ref: 'TransactionType' })

export type TransactionType = typeof TransactionTypeSchema.infer

export const TotalDetailsSchema = type(
  "'POIID' | 'SaleID' | 'OperatorID' | 'ShiftNumber' | 'TotalsGroupID'",
)
  .array()
  .describe(
    'Indicates the hierarchical structure of the reconciliation result of the Sale to POI reconciliation.\nRequired to present totals per value of element included in this cluster (POI Terminal, Sale Terminal, Cashier, Shift, TotalsGroupID).\nPossible values:\n* **OperatorID**\n* **POIID**\n* **SaleID**\n* **ShiftNumber**\n* **TotalsGroupID**',
  )
  .configure({ ref: 'TotalDetails' })

export type TotalDetails = typeof TotalDetailsSchema.infer

export const AccountTypeSchema = type(
  "'Default' | 'Savings' | 'Checking' | 'CreditCard' | 'Universal' | 'Investment' | 'CardTotals' | 'EpurseCard'",
)
  .describe(
    'Type of cardholder account used for the transaction. Allows a cardholder to select the type of account used for the transaction.\nPossible values:\n* **Default**\n* **Savings**\n* **Checking**\n* **CreditCard**\n* **Universal**\n* **Investment**\n* **CardTotals**\n* **EpurseCard**',
  )
  .configure({ ref: 'AccountType' })

export type AccountType = typeof AccountTypeSchema.infer

export const MessageCategorySchema = type
  .enumerated(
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
  )
  .describe(
    '\nPossible values:\n* **Abort**\n* **Admin**\n* **BalanceInquiry**\n* **CardAcquisition**\n* **Diagnosis**\n* **Display**\n* **EnableService**\n* **Event**\n* **GetTotals**\n* **Input**\n* **InputUpdate**\n* **Login**\n* **Logout**\n* **Loyalty**\n* **Payment**\n* **Print**\n* **Reconciliation**\n* **Reversal**\n* **StoredValue**\n* **TransactionStatus**\n* **None**',
  )
  .configure({ ref: 'MessageCategory' })

export type MessageCategory = typeof MessageCategorySchema.infer

export const MessageTypeSchema = type("'Request' | 'Response' | 'Notification'")
  .describe('\nPossible values:\n* **Request**\n* **Response**\n* **Notification**')
  .configure({ ref: 'MessageType' })

export type MessageType = typeof MessageTypeSchema.infer

export const MessageClassSchema = type("'Service' | 'Device' | 'Event'")
  .describe('\nPossible values:\n* **Service**\n* **Device**\n* **Event**')
  .configure({ ref: 'MessageClass' })

export type MessageClass = typeof MessageClassSchema.infer

export const EventToNotifySchema = type
  .enumerated(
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
  )
  .describe(
    'Event the POI notifies to the Sale System.\nPossible values:\n* **BeginMaintenance**\n* **EndMaintenance**\n* **Shutdown**\n* **Initialised**\n* **OutOfOrder**\n* **Completed**\n* **Abort**\n* **SaleWakeUp**\n* **SaleAdmin**\n* **CustomerLanguage**\n* **KeyPressed**\n* **SecurityAlarm**\n* **StopAssistance**\n* **CardInserted**\n* **CardRemoved**\n* **Reject**\n* **UseAnotherCardForPreauth**\n* **ScanBarcodeResult**',
  )
  .configure({ ref: 'EventToNotify' })

export type EventToNotify = typeof EventToNotifySchema.infer

export const InputCommandSchema = type(
  "'GetAnyKey' | 'GetConfirmation' | 'SiteManager' | 'TextString' | 'DigitString' | 'DecimalString' | 'GetFunctionKey' | 'GetMenuEntry' | 'Password'",
)
  .describe(
    '\nPossible values:\n* **GetAnyKey**\n* **GetConfirmation**\n* **SiteManager**\n* **TextString**\n* **DigitString**\n* **DecimalString**\n* **GetFunctionKey**\n* **GetMenuEntry**\n* **Password**',
  )
  .configure({ ref: 'InputCommand' })

export type InputCommand = typeof InputCommandSchema.infer

export const ResponseModeSchema = type("'NotRequired' | 'Immediate' | 'PrintEnd' | 'SoundEnd'")
  .describe(
    '\nPossible values:\n* **NotRequired**\n* **Immediate**\n* **PrintEnd**\n* **SoundEnd**',
  )
  .configure({ ref: 'ResponseMode' })

export type ResponseMode = typeof ResponseModeSchema.infer

export const SaleToIssuerDataSchema = type({
  'StatementReference?': type('string')
    .and(/^.+$/)
    .describe('Label to print on the bank statement.'),
})
  .describe(
    'Sale information intended for the Issuer.\nThe POI System receives this information and sends it to the Acquirer for the Issuer without any change.',
  )
  .configure({ ref: 'SaleToIssuerData' })

export type SaleToIssuerData = typeof SaleToIssuerDataSchema.infer

export const TrackDataSchema = type({
  'TrackNumb?': type('number.integer >= 1 & number.integer <= 3').describe('Card track number.'),
  'TrackFormat?': TrackFormatSchema.describe(
    'Card track format.\nPossible values:\n* **AAMVA**\n* **CMC-7**\n* **E-13B**\n* **ISO**\n* **JIS-I**\n* **JIS-II**',
  ),
  TrackValue: type('string')
    .and(/^.{1,104}$/)
    .describe('Card track content.'),
})
  .describe(
    'Magnetic track or magnetic ink characters line.\nISO 7813 - ISO 4909.\nGeneric data structure for a card track, used when the magstripe card reader is located on the Sale Terminal, or for magstripe Card Reader device request. The data structure is also used to store the line at the bottom of a bank check.',
  )
  .configure({ ref: 'TrackData' })

export type TrackData = typeof TrackDataSchema.infer

export const SensitiveCardDataSchema = type({
  'PAN?': type('string')
    .and(/^[0-9]*$/)
    .describe('Primary Account Number.'),
  'CardSeqNumb?': type('string')
    .and(/^[0-9]*$/)
    .describe('Card Sequence Number.\nIf EntryMode is File, Keyed, or Manual.'),
  'ExpiryDate?': type('string')
    .and(/^[0-9]*$/)
    .describe('Date after which the card cannot be used.\nIf EntryMode is File.'),
  'TrackData?': type(TrackDataSchema)
    .array()
    .describe(
      'Magnetic track or magnetic ink characters line.\nIf EntryMode is MagStripe or RFID .',
    ),
})
  .describe(
    'This data structure could be CMS protected (EnvelopedData). In this case the data structure SensitiveCardData is replaced by the data structure ProtectedCardData of type ContentInformationType.\nWhen this data is protected, the exact content is unknown by the Sale System, and might include\nall the information which are required by an external backup POI Server to make a batch payment\ntransaction in case of problem with the POI System.\nSensitive information related to the payment card, entered or read\nby the Sale System.',
  )
  .configure({ ref: 'SensitiveCardData' })

export type SensitiveCardData = typeof SensitiveCardDataSchema.infer

export const PaymentTokenSchema = type({
  TokenRequestedType: TokenRequestedTypeSchema.describe(
    'Type of token replacing the PAN of a payment card to identify the payment\n mean of the customer. It allows, for a merchant, to use a token for a transaction\n only or for a longer period.\nPossible values:\n* **Customer**\n* **Transaction**',
  ),
  TokenValue: type('string')
    .and(/^.+$/)
    .describe(
      'Payment token replacing the PAN of the payment card to identify the payment\n mean of the customer.',
    ),
  'ExpiryDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiry date and time. Limits the validity of a payment token.'),
})
  .describe(
    'Surrogate of the PAN (Primary Account Number) of the payment card to\n identify the payment mean of the customer. It allows, for a merchant, to identify\n the customer.',
  )
  .configure({ ref: 'PaymentToken' })

export type PaymentToken = typeof PaymentTokenSchema.infer

export const CardDataSchema = type({
  'PaymentBrand?': type('string')
    .and(/^.+$/)
    .describe(
      'Type of payment card.\nIf card PAN is readable.\nIndicates the card used to pay in the PaymentResponse. Sent in the CardAcquisitionResponse, to leave the Cashier to choose between several applications in a smartcard, or several brand in a co-branded card. In this case, the CardAcquisitionRequest.ForceCustomerSelectionFlag must contain the value False. Brands are part of the POI and Sale Systems configurations.',
    ),
  'MaskedPan?': type('string')
    .and(/^.+$/)
    .describe(
      'Masked Primary Account Number\nPart of the PAN is replaced by a string of * characters, to identify a customer account or relationship. Presence of this data element, which replace the PAN when SensitiveCardData is protected and replaced by ProtectedCardData. Alternatively the MaskedPAN can be used as a token to identify a customer.',
    ),
  'PaymentAccountRef?': type('string')
    .and(/^.+$/)
    .describe(
      'Reference of the PAN, which identifies the PAN or the card uniquely, named also PAR (Payment Account Reference). This reference may be defined by the card issuer or by a token service provider under the control of the card issuer, and cannot be used for a payment transaction.',
    ),
  'EntryMode?': EntryModeSchema.describe(
    'Entry mode of the payment instrument information. In the Payment, Loyalty or StoredValue Request messages, it informs the POI System the entry mode of the payment instrument information when read by the Sale Terminal. In the Payment, Loyalty or StoredValue Response messages, it informs the Sale System the entry mode of the payment instrument.\nPossible values:\n* **Contactless**\n* **File**\n* **ICC**\n* **Keyed**\n* **MagStripe**\n* **Manual**\n* **Mobile**\n* **RFID**\n* **Scanned**\n* **SynchronousICC**\n* **Tapped**',
  ),
  'CardCountryCode?': type('string')
    .and(/^[0-9]*$/)
    .describe('Country Code attached to the card (3 numerics).\nIf available in the card.'),
  'ProtectedCardData?': type('string').describe(
    'Sensitive information related to the payment card, protected by CMS.\nSensitiveCardData protected by CMS EnvelopedData.',
  ),
  'SensitiveCardData?': SensitiveCardDataSchema.describe(
    'Sensitive information related to the payment card, entered or read by the Sale System.\nIf structure non empty and unprotected.',
  ),
  'PaymentToken?': PaymentTokenSchema.describe(
    'Surrogate of the PAN (Primary Account Number) of the payment card to identify the payment mean of the customer. It allows, for a merchant, to identify the customer.\nRestriction of product payable by a card.',
  ),
})
  .describe(
    'Information related to the payment card used for the transaction.\nAllows acquisition of the card data by the Sale System before the Payment, CardAcquisition, or BalanceInquiry request to the POI. It can also be sent in the CardAcquisition response, to be processed by the Sale System.',
  )
  .configure({ ref: 'CardData' })

export type CardData = typeof CardDataSchema.infer

export const TransactionIDTypeSchema = type({
  TransactionID: type('string')
    .and(/^.+$/)
    .describe(
      'Unique identification of a transaction to identify the transaction on\nthe Sale System (e.g. ticket number), or the POI System.',
    ),
  TimeStamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time of a transaction for the Sale System, the POI System or the Acquirer.\n Ensures the uniqueness of a transaction and indicates the time when the event\n occurs in the EventNotification message.',
  ),
})
  .describe('Identification of a transaction for the Sale System or the POI System.')
  .configure({ ref: 'TransactionIDType' })

export type TransactionIDType = typeof TransactionIDTypeSchema.infer

export const SaleTerminalDataSchema = type({
  'TotalsGroupID?': type('string')
    .and(/^.{1,16}$/)
    .describe(
      'Identification of a group of transactions on a POI Terminal, having the same Sale features.\nCould be used to group POI for reconciliation or other purpose defined by the Sale System. The default value is assigned by the Login Request.',
    ),
})
  .describe(
    'Information related to the software and hardware features of the Sale Terminal.\nSent in the Login Request if a Sale Terminal is involved in the login. In other messages, sent when a logical device is out of order (SaleCapabilities) or when other data have changed or were missing in the Login.',
  )
  .configure({ ref: 'SaleTerminalData' })

export type SaleTerminalData = typeof SaleTerminalDataSchema.infer

export const SaleDataSchema = type({
  'OperatorID?': type('string').and(/^.+$/).describe('Identification of the Cashier or Operator.'),
  'OperatorLanguage?': type('string')
    .and(/^[A-Za-z]{2,2}$/)
    .describe('Language of the Cashier or Operator.\nIf different from the Login.'),
  'ShiftNumber?': type('string')
    .and(/^.+$/)
    .describe('Shift number.\nIf different from the Login, see Login SaleData.'),
  SaleTransactionID: TransactionIDTypeSchema.describe('Identification of a Sale transaction.'),
  'SaleReferenceID?': type('string')
    .and(/^.+$/)
    .describe(
      'Identification of a Sale global transaction for a sequence of related POI transactions.\nIf payment reservation.',
    ),
  'SaleTerminalData?': SaleTerminalDataSchema.describe(
    'Information related to the software and hardware features of the Sale Terminal.\nIf content is not empty.',
  ),
  'TokenRequestedType?': TokenRequestedTypeSchema.describe(
    'Type of token replacing the PAN of a payment card to identify the payment\n mean of the customer. It allows, for a merchant, to use a token for a transaction\n only or for a longer period.\nPossible values:\n* **Customer**\n* **Transaction**',
  ),
  'CustomerOrderID?': type('string')
    .and(/^.+$/)
    .describe('Additional and optional identification of a customer order.'),
  'CustomerOrderReq?': CustomerOrderReqSchema.describe(
    'List of customer order open, closed or both to be sent in the response messages.\nPossible values:\n* **Both**\n* **Closed**\n* **Open**',
  ),
  'SaleToPOIData?': type('string')
    .and(/^.+$/)
    .describe('Sale information intended for the POI.\nStored with the transaction.'),
  'SaleToAcquirerData?': type('string')
    .and(/^.+$/)
    .describe('Sale information intended for the Acquirer.\nSend to the Acquirer if present.'),
  'SaleToIssuerData?': SaleToIssuerDataSchema.describe(
    'Sale information intended for the Issuer.\nSend to the Acquirer if present.',
  ),
})
  .describe(
    'Data associated with the Sale System, with a particular value during the processing of the payment by the POI, including the cards acquisition.',
  )
  .configure({ ref: 'SaleData' })

export type SaleData = typeof SaleDataSchema.infer

export const POIDataSchema = type({
  POITransactionID: TransactionIDTypeSchema.describe(
    'Unique identification of a POI transaction for a POI.',
  ),
  'POIReconciliationID?': type('string')
    .and(/^[0-9]*$/)
    .describe(
      'Identification of the reconciliation period between Sale and POI.\nIf Result is Success.',
    ),
})
  .describe(
    'Data related to the POI System.\nIn the Message Response, identification of the POI transaction.',
  )
  .configure({ ref: 'POIData' })

export type POIData = typeof POIDataSchema.infer

export const SaleSoftwareSchema = type({
  ManufacturerID: type('string').and(/^.+$/).describe('Identification of the Manufacturer.'),
  ApplicationName: type('string').and(/^.+$/).describe('Name of the software product.'),
  SoftwareVersion: type('string').and(/^.+$/).describe('Version of the software product.'),
  CertificationCode: type('string')
    .and(/^.+$/)
    .describe('Certification code of the software which manages the Sale to POI protocol.'),
})
  .describe(
    'Information related to the software of the Sale System which manages the NEXO Sale to POI protocol.',
  )
  .configure({ ref: 'SaleSoftware' })

export type SaleSoftware = typeof SaleSoftwareSchema.infer

export const POIStatusSchema = type({
  GlobalStatus: GlobalStatusSchema.describe(
    'Global status of a POI Server or POI Terminal.\nPossible values:\n* **Busy**\n* **Maintenance**\n* **OK**\n* **Unreachable**',
  ),
  'SecurityOKFlag?': type('boolean').describe(
    'Indicates if the security module of the POI is working and usable.\nIf security module present.',
  ),
  'PEDOKFlag?': type('boolean').describe(
    'Indicates if the PED is working and usable.\nIf PED present.',
  ),
  'CardReaderOKFlag?': type('boolean').describe(
    'Indicates if the card readers are working and usable.\nIf card reader device present.',
  ),
  'PrinterStatus?': PrinterStatusSchema.describe(
    'Possible values:\n* **NoPaper**\n* **OK**\n* **OutOfOrder**\n* **PaperJam**\n* **PaperLow**',
  ),
  'CommunicationOKFlag?': type('boolean').describe(
    'Indicates if the communication infrastructure is working and usable.\nIf communication infrastructure present.',
  ),
  'FraudPreventionFlag?': type('boolean').describe(
    'Indicates a suspicion of fraud by the POI System.\nCould be set to True by the POI system to notify to the Sale system and the Cashier that a suspicion of fraud had been detected on the POI as an unexpected reboot of the POI.',
  ),
})
  .describe(
    'Indicate the availability of the POI Terminal components. The data element is absent if the component is not part of the POI Terminal.\nState of a POI Terminal.',
  )
  .configure({ ref: 'POIStatus' })

export type POIStatus = typeof POIStatusSchema.infer

export const ResponseSchema = type({
  Result: ResultSchema.describe(
    'Result of the processing of the message.\nPossible values:\n* **Failure**\n* **Partial**\n* **Success**',
  ),
  'ErrorCondition?': ErrorConditionSchema.describe(
    'Condition that has produced an error on the processing of a message request.\nReturned if Result is not Success.\nPossible values:\n* **Aborted**\n* **Busy**\n* **Cancel**\n* **DeviceOut**\n* **InProgress**\n* **InsertedCard**\n* **InvalidCard**\n* **LoggedOut**\n* **MessageFormat**\n* **NotAllowed**\n* **NotFound**\n* **PaymentRestriction**\n* **Refusal**\n* **UnavailableDevice**\n* **UnavailableService**\n* **UnreachableHost**\n* **WrongPIN**',
  ),
  'AdditionalResponse?': type('string')
    .and(/^.+$/)
    .describe(
      'Additional information related to processing status of a message request.\nIf present, the POI logs it for further examination.',
    ),
})
  .describe(
    'Result of a message request processing.\nIf Result is Success, `ErrorCondition` is absent or not used in the processing of the message. In the other cases, the `ErrorCondition` has to be present and can refine the processing of the message response. `AdditionalResponse` gives more information about the success or the failure of the message request processing, for logging without real time involvements.',
  )
  .configure({ ref: 'Response' })

export type Response = typeof ResponseSchema.infer

export const POISoftwareSchema = type({
  ManufacturerID: type('string')
    .and(/^.+$/)
    .describe(
      'Identification of the Manufacturer. Sent in the Login Request (Response) to identify the Sale System (POI System) manufacturer during the session.',
    ),
  ApplicationName: type('string')
    .and(/^.+$/)
    .describe(
      'Name of the software product. Sent in the Login Request (Response) to identify the Sale System (POI System) product name during the session.',
    ),
  SoftwareVersion: type('string')
    .and(/^.+$/)
    .describe(
      'Version of the software product. Sent in the Login Request (Response) to identify the version of the Sale System (POI System) product software during the session.',
    ),
  CertificationCode: type('string')
    .and(/^.+$/)
    .describe(
      'Certification code of the software which manages the Sale to POI protocol. Sent in the Login Request (Response) to get the certification code of the Sale System (POI System) product software. This code can be a software checksum or any number associated with the software.',
    ),
})
  .describe(
    'Information related to the software of the POI System which manages the Sale to POI protocol. In a session allows identifying the product features of a POI System.',
  )
  .configure({ ref: 'POISoftware' })

export type POISoftware = typeof POISoftwareSchema.infer

export const POISystemDataSchema = type({
  DateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and Time. In the response, the POI System gives its date and time to the Sale System.',
  ),
  POISoftware: POISoftwareSchema,
  'POIStatus?': POIStatusSchema,
}).configure({ ref: 'POISystemData' })

export type POISystemData = typeof POISystemDataSchema.infer

export const OutputTextSchema = type({
  Text: type('string').describe('Content of text message to display, print or play.'),
  'CharacterSet?': type('number.integer').describe(
    'Character height of the text string to display or print. Absence of this data element means the characters have normal height.',
  ),
  'StartRow?': type('number.integer >= 1 & number.integer <= 500').describe(
    'Row where the text string has to be displayed or printed.',
  ),
  'StartColumn?': type('number.integer >= 1 & number.integer <= 500').describe(
    'Column where the text string has to be displayed or printed.',
  ),
  'CharacterWidth?': CharacterWidthSchema.describe(
    'Character width of the text string to display or print. Absence of this data element means the characters have normal width.\nPossible values:\n* **DoubleWidth**\n* **SingleWidth**',
  ),
  'CharacterHeight?': CharacterHeightSchema.describe(
    'Character height of the text string to display or print. Absence of this data element means the characters have normal height.\nPossible values:\n* **DoubleHeight**\n* **HalfHeight**\n* **SingleHeight**',
  ),
  'CharacterStyle?': CharacterStyleSchema.describe(
    'Typographic style of the sequence of characters to display or print. Absence of this data element means the characters have normal style.\nPossible values:\n* **Bold**\n* **Italic**\n* **Normal**\n* **Underline**',
  ),
  'Alignment?': AlignmentSchema.describe(
    'Alignment of the text string on the display line or print line. Absence of this data element means the characters have normal alignment.\nPossible values:\n* **Centred**\n* **Justified**\n* **Left**\n* **Right**',
  ),
  'EndOfLineFlag?': type('boolean').describe(
    'Indicates if the text is at the end of a line. Allows the display or the print of a new line and a carry-over return characters after the formatted text.',
  ),
})
  .describe(
    'Content of text message to display or print.\nIt conveys information related to the content of the text message and its format. All the data elements related to the format of the text to display or print are parameters valid for the whole text content.',
  )
  .configure({ ref: 'OutputText' })

export type OutputText = typeof OutputTextSchema.infer

export const PredefinedContentSchema = type({
  ReferenceID: type('string')
    .and(/^.+$/)
    .describe('Identification of a predefined message to display or print.'),
  'Language?': type('string')
    .and(/^[A-Za-z]{2,2}$/)
    .describe('Identification of a language.'),
})
  .describe(
    'Reference of a predefined message to display or print.\nIt conveys information related to the predefined message.',
  )
  .configure({ ref: 'PredefinedContent' })

export type PredefinedContent = typeof PredefinedContentSchema.infer

export const OutputBarcodeSchema = type({
  BarcodeValue: type('string')
    .and(/^.+$/)
    .describe('Value with a Barcode coding. The barcode value to display or print.'),
}).configure({ ref: 'OutputBarcode' })

export type OutputBarcode = typeof OutputBarcodeSchema.infer

export const OutputContentSchema = type({
  OutputFormat: OutputFormatSchema.describe(
    'Format of the content to display or print.\nPossible values:\n* **BarCode**\n* **MessageRef**\n* **Text**\n* **XHTML**',
  ),
  'PredefinedContent?': PredefinedContentSchema.describe(
    'Reference of a predefined message to display or print.\nMandatory, if `OutputFormat` is MessageRef, not allowed otherwise.',
  ),
  'OutputText?': type(OutputTextSchema)
    .array()
    .describe(
      'Content of text message to display or print.\nMandatory, if `OutputFormat` is Text, not allowed otherwise. One instance of `OutputText` per shared format.',
    ),
  'OutputXHTML?': type('string')
    .and(/^.{0,262144}$/)
    .describe(
      'XHTML document body containing the message to display or print.\nMandatory if `OutputFormat` is XHTML, not allowed otherwise.',
    ),
  'OutputBarcode?': OutputBarcodeSchema.describe(
    'Barcode content to display or print.\nMandatory if `OutputFormat` is Barcode, not allowed otherwise.',
  ),
})
  .describe(
    'Content to display or print.\nThis is a sequence of elements if they have different formats.',
  )
  .configure({ ref: 'OutputContent' })

export type OutputContent = typeof OutputContentSchema.infer

export const MenuEntrySchema = type({
  'MenuEntryTag?': MenuEntryTagSchema.describe(
    'Characteristics related to the selection of a menu entry.\nPossible values:\n* **NonSelectable**\n* **NonSelectableSubMenu**\n* **Selectable**\n* **SubMenu**',
  ),
  'DefaultSelectedFlag?': type('boolean').describe(
    'Selection of a menu entry to be displayed. In Input request message, it allows selection of one or several menu entries before any user action.',
  ),
  OutputFormat: OutputFormatSchema.describe(
    'Possible values:\n* **BarCode**\n* **MessageRef**\n* **Text**\n* **XHTML**',
  ),
  'PredefinedContent?': PredefinedContentSchema,
  'OutputText?': type(OutputTextSchema)
    .array()
    .describe(
      'Content of text message to display or print. It conveys Information related to the content of the text message and its format. All the data elements related to the format of the text to display or print are parameters valid for the whole Text content.',
    ),
  'OutputXHTML?': type('string')
    .and(/^.+$/)
    .describe('XHTML document body containing the message to display or print.'),
})
  .describe(
    'An entry of the menu to present to the Cashier.\nIt conveys message text and parameters of the menu entry. This output data could be only provided for an input command, in order to choose an entry of the menu.',
  )
  .configure({ ref: 'MenuEntry' })

export type MenuEntry = typeof MenuEntrySchema.infer

export const DisplayOutputSchema = type({
  'ResponseRequiredFlag?': type('boolean').describe(
    'Indicates if the message response is required.',
  ),
  'MinimumDisplayTime?': type('number.integer >= 0 & number.integer <= 999').describe(
    'Number of seconds the message has to be displayed.',
  ),
  Device: DeviceSchema.describe(
    'Logical device located on a Sale Terminal or a POI Terminal, in terms of class of information to output (display, print, or store), or input (keyboard) for the Cashier or the Customer.\nPossible values:\n* **CashierDisplay**\n* **CashierInput**\n* **CustomerDisplay**\n* **CustomerInput**',
  ),
  InfoQualify: InfoQualifySchema.describe(
    'Qualification of the information to sent to an output logical device, to display or print to the Cashier or the Customer. Allows the manager of the device, Sale or POI Terminal, to send the information to a particular physical device or to present the information accordingly.\nPossible values:\n* **CustomerAssistance**\n* **Display**\n* **Document**\n* **Error**\n* **Input**\n* **POIReplication**\n* **Receipt**\n* **Sound**\n* **Status**\n* **Voucher**',
  ),
  OutputContent: OutputContentSchema.describe('Content to display or print.'),
  'MenuEntry?': type(MenuEntrySchema)
    .array()
    .describe(
      'An entry of the menu to present to the Cashier. It conveys the message text and parameters of the menu entry. This output data could be only provided for an input command, in order to choose an entryof the menu.',
    ),
  'OutputSignature?': type('string')
    .and(/^.+$/)
    .describe(
      'Vendor-specific signature of the text message to display or print.\nIf protection has to be provided to the vendor on the text to display or print.',
    ),
})
  .describe(
    'Information to display and how to process it.\nContains a complete display operation for a Display or an Input Device type. For the Input Devices, Diagnosis and `EnableService`, `ResponseRequiredFlag`, and `MinimumDisplayTime` shall be absent.',
  )
  .configure({ ref: 'DisplayOutput' })

export type DisplayOutput = typeof DisplayOutputSchema.infer

export const LoyaltyAccountIDSchema = type({
  EntryMode: EntryModeSchema.describe(
    'Entry mode of the payment instrument information. In the Payment, Loyalty or StoredValue Request messages, it informs the POI System the entry mode of the payment instrument information when read by the Sale Terminal. In the Payment, Loyalty or StoredValue Response messages, it informs the Sale System the entry mode of the payment instrument.\nPossible values:\n* **Contactless**\n* **File**\n* **ICC**\n* **Keyed**\n* **MagStripe**\n* **Manual**\n* **Mobile**\n* **RFID**\n* **Scanned**\n* **SynchronousICC**\n* **Tapped**',
  ),
  IdentificationType: IdentificationTypeSchema.describe(
    'Type of account identification. In a request message, it informs the POI System the type of the account or card identification, when provided by the Sale Terminal. (e.g. because the card information is a barcode read by the Cashier on a scanner device). In a response message, it informs the Sale System the type of the account or card identification.\nPossible values:\n* **AccountNumber**\n* **BarCode**\n* **ISOTrack2**\n* **PAN**\n* **PhoneNumber**',
  ),
  'IdentificationSupport?': IdentificationSupportSchema.describe(
    'Support of the loyalty account identification. Allows knowing where and how you have found the loyalty account identification.\nPossible values:\n* **HybridCard**\n* **LinkedCard**\n* **LoyaltyCard**\n* **NoCard**',
  ),
  LoyaltyID: type('string').describe(
    'Loyalty account identification conforming to the IdentificationType.',
  ),
})
  .describe(
    'Identification of a Loyalty account.\nIn the Payment Request message, it allows to identify the loyalty account by the Sale Terminal instead of the POI Terminal (e.g. because the account identification is a bar-code read by the Cashier on a scanner device).',
  )
  .configure({ ref: 'LoyaltyAccountID' })

export type LoyaltyAccountID = typeof LoyaltyAccountIDSchema.infer

export const LoyaltyDataSchema = type({
  'CardAcquisitionReference?': TransactionIDTypeSchema.describe(
    'Reference to the last CardAcquisition, to use the same card.\nIf the loyalty account ID comes from a previous CardAcquisition.',
  ),
  'LoyaltyAccountID?': LoyaltyAccountIDSchema.describe(
    'Identification of a Loyalty account.\nIf loyalty identification of the loyalty account is realised by the Sale System.',
  ),
})
  .describe(
    'In the Payment, Loyalty or Balance Inquiry Request message, it allows the Sale Terminal to send the identification of the loyalty account or an awarded amount or an amount to redeem to the loyalty account.\nData related to a Loyalty program or account.',
  )
  .configure({ ref: 'LoyaltyData' })

export type LoyaltyData = typeof LoyaltyDataSchema.infer

export const CheckDataSchema = type({
  'BankID?': type('string')
    .and(/^.+$/)
    .describe('Identification of the bank.\nMandatory if TrackData absent.'),
  'AccountNumber?': type('string')
    .and(/^.+$/)
    .describe('Identification of the customer account.\nMandatory if TrackData absent.'),
  'CheckNumber?': type('string')
    .and(/^.+$/)
    .describe('Identification of the bank check.\nMandatory if TrackData absent.'),
  'TrackData?': TrackDataSchema.describe(
    'Magnetic track or magnetic ink characters line.\nMandatory if CheckNumber absent.',
  ),
  'CheckCardNumber?': type('string')
    .and(/^.+$/)
    .describe('Check guarantee card number.\nIf provided by the customer.'),
  'TypeCode?': TypeCodeSchema.describe(
    'Type of bank check.\nPossible values:\n* **Company**\n* **Personal**',
  ),
  'Country?': type('string')
    .and(/^[A-Z]{3,3}$/)
    .describe('Country of the bank check.\nAbsent if country of the Sale system.'),
})
  .describe(
    'Information related to the paper check used for the transaction.\nAllows the check information to be provided by the Sale System before requesting the payment, or stored by the Sale System after processing of the payment.',
  )
  .configure({ ref: 'CheckData' })

export type CheckData = typeof CheckDataSchema.infer

export const SensitiveMobileDataSchema = type({
  MSISDN: type('string')
    .and(/^[0-9]*$/)
    .describe(
      'Mobile Subscriber Integrated Service Digital Network (i.e. mobile phone number of the SIM card). Country, National Destination Code, and Subscriber Number.',
    ),
  'IMSI?': type('string')
    .and(/^[0-9]*$/)
    .describe(
      'International Mobile Subscriber Identity. Unique number associated with the mobile phone user, containing the Mobile Country Code (MCC), the Mobile Network Code (MNC), and the Mobile Identification Number (MSIN)',
    ),
  'IMEI?': type('string')
    .and(/^[0-9]*$/)
    .describe(
      'International Mobile Equipment Identity. Unique number associated with the mobile phone device.',
    ),
}).configure({ ref: 'SensitiveMobileData' })

export type SensitiveMobileData = typeof SensitiveMobileDataSchema.infer

export const UTMCoordinatesSchema = type({
  UTMZone: type('string')
    .and(/^.+$/)
    .describe(
      'UTM grid zone combination of the longitude zone (1 to 60) and the latitude band (C to X, excluding I and O).',
    ),
  UTMEastward: type('string')
    .and(/^.+$/)
    .describe('X-coordinate of the Universal Transverse Mercator coordinate system.'),
  UTMNorthward: type('string')
    .and(/^.+$/)
    .describe('Y-coordinate of the Universal Transverse Mercator coordinate system.'),
}).configure({ ref: 'UTMCoordinates' })

export type UTMCoordinates = typeof UTMCoordinatesSchema.infer

export const GeographicCoordinatesSchema = type({
  Latitude: type('string')
    .and(/^.+$/)
    .describe('Angular distance of a location on the earth south or north of the equator.'),
  Longitude: type('string')
    .and(/^.+$/)
    .describe(
      'Angular measurement of the distance of a location on the earth east or west of the Greenwich observatory.',
    ),
}).configure({ ref: 'GeographicCoordinates' })

export type GeographicCoordinates = typeof GeographicCoordinatesSchema.infer

export const GeolocationSchema = type({
  'GeographicCoordinates?': GeographicCoordinatesSchema,
  'UTMCoordinates?': UTMCoordinatesSchema,
}).configure({ ref: 'Geolocation' })

export type Geolocation = typeof GeolocationSchema.infer

export const MobileDataSchema = type({
  'MobileCountryCode?': type('string')
    .and(/^[0-9]*$/)
    .describe('Identifies the country of a mobile phone operator.\nIf data available.'),
  'MobileNetworkCode?': type('string')
    .and(/^[0-9]*$/)
    .describe('Identifies the mobile phone operator inside a country.\nIf data available.'),
  'MaskedMSISDN?': type('string')
    .and(/^[0-9]*$/)
    .describe('Masked Mobile Subscriber Integrated Service Digital Network.\nIf data available.'),
  'Geolocation?': GeolocationSchema.describe(
    'Geographic location specified by geographic or UTM coordinates.\nIf data available.',
  ),
  'ProtectedMobileData?': type('string').describe(
    'Sensitive information related to the mobile phone, protected by CMS.\nSensitiveMobileData.',
  ),
  'SensitiveMobileData?': SensitiveMobileDataSchema.describe(
    'Sensitive information related to the mobile phone.\nIf unprotected mobile data.',
  ),
})
  .describe(
    'Mobile phone is used as a payment instrument for the transaction.\nInformation related to the mobile for the payment transaction.',
  )
  .configure({ ref: 'MobileData' })

export type MobileData = typeof MobileDataSchema.infer

export const InstalmentSchema = type({
  'InstalmentType?': InstalmentTypeSchema.describe(
    'Type of instalment transaction. For requesting an instalment payment transaction.\nPossible values:\n* **DeferredInstalments**\n* **EqualInstalments**\n* **InequalInstalments**',
  ),
  'SequenceNumber?': type('number.integer').describe(
    'Sequence number of the instalment. For an instalment payment transaction, number of the payment, from 1 to TotalNbOfPayments.',
  ),
  'PlanID?': type('string').and(/^.+$/).describe('Identification of an instalment plan.'),
  'Period?': type('number.integer').describe(
    'Period of time with defined unit of time. A period between 2 payment instalments.',
  ),
  'PeriodUnit?': PeriodUnitSchema.describe(
    'Type of instalment transaction.\nPossible values:\n* **Annual**\n* **Daily**\n* **Monthly**\n* **Weekly**',
  ),
  'FirstPaymentDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'First date of a payment. For instalment, the date of the first payments, if not immediate.',
  ),
  'TotalNbOfPayments?': type('number.integer').describe(
    'Total number of payments. For instalment, the number of payments, including the first one.',
  ),
  'CumulativeAmount?': type('number >= 0 & number <= 99999999.999999').describe(
    'Sum of a collection of amounts. Total amount of the payment instalments.',
  ),
  'FirstAmount?': type('number >= 0 & number <= 99999999.999999').describe(
    'First amount of the payment instalments.',
  ),
  'Charges?': type('number >= 0 & number <= 99999999.999999').describe(
    'Charges related to a transaction. Charge related to the payment instalments.',
  ),
}).configure({ ref: 'Instalment' })

export type Instalment = typeof InstalmentSchema.infer

export const StoredValueAccountIDSchema = type({
  StoredValueAccountType: StoredValueAccountTypeSchema.describe(
    'Type of stored value account. Allows the distinction of the stored value instrument to access the stored value account.\nPossible values:\n* **GiftCard**\n* **Other**\n* **PhoneCard**',
  ),
  'StoredValueProvider?': type('string')
    .and(/^.+$/)
    .describe(
      'Identification of the provider of the stored value account load/reload. When the ProductCode is not sufficient to identify the provider host which delivers the load or reload of the stored value account (for example if it contains the identification of the application.)',
    ),
  'OwnerName?': type('string').and(/^.+$/).describe('Name of the owner of a stored value account.'),
  'ExpiryDate?': type('string')
    .and(/^[0-9]*$/)
    .describe(
      'Date after which the card cannot be used. If EMV expiry date is present, it overrides Track2 information. Format is MMYY.',
    ),
  EntryMode: EntryModeSchema.describe(
    'Entry mode of the payment instrument information. In the Payment, Loyalty, or StoredValue Request messages, it informs the POI System the entry mode of the payment instrument information when read by the Sale Terminal. (e.g. because the payment instrument information are a barcode read by the Cashier on a scanner device).\nPossible values:\n* **Contactless**\n* **File**\n* **ICC**\n* **Keyed**\n* **MagStripe**\n* **Manual**\n* **Mobile**\n* **RFID**\n* **Scanned**\n* **SynchronousICC**\n* **Tapped**',
  ),
  IdentificationType: IdentificationTypeSchema.describe(
    'Type of account identification. In a request message, it informs the POI System the type of the account or card identification, when provided by the Sale Terminal. (e.g. because the card information is a barcode read by the Cashier on a scanner device). In a response message, it informs the Sale System the type of the account or card identification.\nPossible values:\n* **AccountNumber**\n* **BarCode**\n* **ISOTrack2**\n* **PAN**\n* **PhoneNumber**',
  ),
  StoredValueID: type('string')
    .and(/^.+$/)
    .describe(
      'Stored value account identification. The identification of the stored value account conforming to the IdentificationType.',
    ),
})
  .describe(
    'Identification of the stored value account or the stored value card and the associated product sold by the Sale System for stored value requests.',
  )
  .configure({ ref: 'StoredValueAccountID' })

export type StoredValueAccountID = typeof StoredValueAccountIDSchema.infer

export const PaymentInstrumentDataSchema = type({
  PaymentInstrumentType: PaymentInstrumentTypeSchema.describe(
    'Type of payment instrument.\nPossible values:\n* **Card**\n* **Cash**\n* **Check**\n* **Mobile**\n* **StoredValue**',
  ),
  'ProtectedCardData?': type('string').describe(
    'Sensitive information related to the payment card, protected by CMS.\nSensitiveCardData protected by CMS EnvelopedData.',
  ),
  'CardData?': CardDataSchema.describe(
    'Information related to the payment card used for the transaction.\nIf PaymentInstrumentType is Card.',
  ),
  'CheckData?': CheckDataSchema.describe(
    'Information related to the paper check used for the transaction.\nIf PaymentInstrumentType is Check.',
  ),
  'MobileData?': MobileDataSchema.describe(
    'Information related to the mobile for the payment transaction.\nIf PaymentInstrumentType is Mobile.',
  ),
  'StoredValueAccountID?': StoredValueAccountIDSchema,
})
  .describe(
    'Data related to the instrument of payment for the transaction.\nSent in the result of the payment transaction. For a card, it could also be sent in the `CardAcquisition` response, to be processed by the Sale System.',
  )
  .configure({ ref: 'PaymentInstrumentData' })

export type PaymentInstrumentData = typeof PaymentInstrumentDataSchema.infer

export const OriginalPOITransactionSchema = type({
  'SaleID?': type('string')
    .and(/^.+$/)
    .describe('Identification of a Sale System for the NEXO SaletoPOI protocol.'),
  'POIID?': type('string')
    .and(/^.+$/)
    .describe(
      'Identification of a payment terminal for the NEXO SaletoPOI protocol.\nIf original transaction is coming from another POI.',
    ),
  'POITransactionID?': TransactionIDTypeSchema.describe(
    'Unique identification of a POI transaction for a POI.\nAbsent if SaleReferenceID is sufficient to identify the transaction.',
  ),
  'ReuseCardDataFlag?': type('boolean').describe(
    'Indicates if the card data has to be retrieved from a previous transaction.',
  ),
  'ApprovalCode?': type('string')
    .and(/^.+$/)
    .describe('Code assigned to a transaction approval by the Acquirer.\nIf referral.'),
  'AcquirerID?': type('string')
    .and(/^[0-9]*$/)
    .describe('Identification of the Acquirer.\nRestrict to the Acquirer if present.'),
  'AmountValue?': type('number >= 0 & number <= 99999999.999999').describe('Value of an amount.'),
  'HostTransactionID?': TransactionIDTypeSchema.describe(
    'Identification of the transaction by the host in charge of the stored value transaction.\nIf POITransactionID not present.',
  ),
})
  .describe(
    'Identification of a previous POI transaction.\nIn the Payment Request message, it allows using the card of a previous CardAcquisition or Payment request.',
  )
  .configure({ ref: 'OriginalPOITransaction' })

export type OriginalPOITransaction = typeof OriginalPOITransactionSchema.infer

export const TransactionConditionsSchema = type({
  'AllowedPaymentBrand?': type(
    type('string')
      .and(/^.+$/)
      .describe(
        'Payment brands accepted for this transaction.\nCard payment brands allowed by the Sale System for the payment transaction.\nRestrict brand if data sent.',
      ),
  )
    .array()
    .describe(
      'Payment brands accepted for this transaction.\nCard payment brands allowed by the Sale System for the payment transaction.\nRestrict brand if data sent.',
    ),
  'AcquirerID?': type(
    type('string')
      .and(/^[0-9]*$/)
      .describe('Identification of the Acquirer.\nRestrict to these Acquirer if present.'),
  )
    .array()
    .describe('Identification of the Acquirer.\nRestrict to these Acquirer if present.'),
  'DebitPreferredFlag?': type('boolean').describe(
    'The preferred type of payment is a debit transaction rather than a credit transaction.',
  ),
  'AllowedLoyaltyBrand?': type(
    type('string')
      .and(/^.+$/)
      .describe(
        'Loyalty brands or programs allowed by the Sale System for the loyalty transaction.\nRestrict brand if data sent.',
      ),
  )
    .array()
    .describe(
      'Loyalty brands or programs allowed by the Sale System for the loyalty transaction.\nRestrict brand if data sent.',
    ),
  'LoyaltyHandling?': LoyaltyHandlingSchema.describe(
    'Type of Loyalty processing requested by the Sale System.\nPossible values:\n* **Allowed**\n* **Forbidden**\n* **Processed**\n* **Proposed**\n* **Required**',
  ),
  'CustomerLanguage?': type('string')
    .and(/^[A-Za-z]{2,2}$/)
    .describe(
      'The language used on the terminal screen or in text printed by the terminal.\nTypical use case is setting the language on unattended terminals. Format: two-character [ISO 639:2023](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
    ),
  'ForceOnlineFlag?': type('boolean').describe(
    'Indicates if the Cashier requires POI forces online access to the Acquirer.\nGo online if data sent.',
  ),
  'ForceEntryMode?': ForceEntryModeSchema.describe(
    'Payment instrument entry mode requested by the Sale System.\nRestrict entry mode if sent.\nPossible values:\n* **CheckReader**\n* **Contactless**\n* **File**\n* **ICC**\n* **Keyed**\n* **MagStripe**\n* **Manual**\n* **RFID**\n* **Scanned**\n* **SynchronousICC**\n* **Tapped**',
  ),
  'MerchantCategoryCode?': type('string')
    .and(/^.{3,4}$/)
    .describe(
      'The code which identifies the category of the transaction (MCC).\nThe payment implies a specific MCC.',
    ),
})
  .describe('Conditions on which the transaction must be processed.')
  .configure({ ref: 'TransactionConditions' })

export type TransactionConditions = typeof TransactionConditionsSchema.infer

export const PaymentDataSchema = type({
  'PaymentType?': PaymentTypeSchema.describe(
    'Type of payment transaction. Elements requested by the Sale System that are related to the payment only.\nPossible values:\n* **CashAdvance**\n* **CashDeposit**\n* **Completion**\n* **FirstReservation**\n* **Instalment**\n* **IssuerInstalment**\n* **Normal**\n* **OneTimeReservation**\n* **PaidOut**\n* **Recurring**\n* **Refund**\n* **UpdateReservation**',
  ),
  'SplitPaymentFlag?': type('boolean').describe(
    'Indicates if the payment of the Sale transaction is split. Allows the POI to decline payment means that cannot accept split payment.',
  ),
  'RequestedValidityDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Requested validity date for the reservation. Allows a specific period for the reservation according to the need of the Merchant for the first reservation and the reservation updates as well.',
  ),
  'CardAcquisitionReference?': TransactionIDTypeSchema,
  'Instalment?': InstalmentSchema.describe(
    'Information related an instalment transaction. To request an instalment to the issuer, or to make individual instalments of a payment transaction.',
  ),
  'PaymentInstrumentData?': PaymentInstrumentDataSchema,
}).configure({ ref: 'PaymentData' })

export type PaymentData = typeof PaymentDataSchema.infer

export const AmountsReqSchema = type({
  Currency: type('string')
    .and(/^[A-Z]{3,3}$/)
    .describe('Currency of a monetary amount.'),
  RequestedAmount: type('number >= 0 & number <= 99999999.999999').describe(
    'Amount requested by the Sale for the payment.',
  ),
  'CashBackAmount?': type('number >= 0 & number <= 99999999.999999').describe(
    'The cash-back part of the amount requested by the Sale for the payment.',
  ),
  'TipAmount?': type('number >= 0 & number <= 99999999.999999').describe(
    'Amount paid for a tip. Allow the printing of the tip on the receipt, and to qualify the tip part of the amount.',
  ),
  'PaidAmount?': type('number >= 0 & number <= 99999999.999999').describe(
    'Amount already paid in case of split payment. Depending on the context, a split payment is either a split amount, or a split basket (required by some payment means as fleet cards). The PaidAmount is present when the split payment is a split\n     of the amount. Split of the basket involves two Sale Transactions, and does not have to be recognised by\n     the POI.',
  ),
  'MinimumAmountToDeliver?': type('number >= 0 & number <= 99999999.999999').describe(
    'Minimum amount the Sale System is allowed to deliver for this payment. For the OneTimeReservation, when the maximum amount is unknown, the Sale System indicates the minimum amount it allows.',
  ),
  'MaximumCashBackAmount?': type('number >= 0 & number <= 99999999.999999').describe(
    'Maximum amount which could be requested for cash-back to the Sale System. Allows the Cashier\n   to limit the amount value of cash-back to deliver to the Customer.',
  ),
  'MinimumSplitAmount?': type('number >= 0 & number <= 99999999.999999').describe(
    'Minimum amount of a split, which could be requested by a Customer.Allows the Merchant to limit the number of split requested by the Customer.',
  ),
})
  .describe('Various amounts related to the payment request from the Sale System.')
  .configure({ ref: 'AmountsReq' })

export type AmountsReq = typeof AmountsReqSchema.infer

export const PaymentTransactionSchema = type({
  AmountsReq: AmountsReqSchema.describe(
    'Various amounts related to the payment request from the Sale System.',
  ),
  'OriginalPOITransaction?': OriginalPOITransactionSchema,
  'TransactionConditions?': TransactionConditionsSchema,
}).configure({ ref: 'PaymentTransaction' })

export type PaymentTransaction = typeof PaymentTransactionSchema.infer

export const ConvertedAmountSchema = type({
  AmountValue: type('number >= 0 & number <= 99999999.999999').describe('Value of an amount.'),
  Currency: type('string')
    .and(/^[A-Z]{3,3}$/)
    .describe('Currency of a monetary amount.'),
}).configure({ ref: 'ConvertedAmount' })

export type ConvertedAmount = typeof ConvertedAmountSchema.infer

export const CurrencyConversionSchema = type({
  'CustomerApprovedFlag?': type('boolean').describe(
    'Notify if the customer has approved something. Indicates if the customer has accepted a currency conversion.',
  ),
  ConvertedAmount: ConvertedAmountSchema.describe('Amount after a currency conversion.'),
  'Rate?': type('number').describe('Rate of currency conversion.'),
  'Markup?': type('number').describe('Markup of a currency conversion amount as a percentage.'),
  'Commission?': type('number >= 0 & number <= 99999999.999999').describe(
    'Commission for a currency conversion.',
  ),
  'Declaration?': type('string')
    .and(/^.+$/)
    .describe(
      'Declaration to present to the customer or the cashier for validation.\nIf a declaration has to be presented to the customer.',
    ),
})
  .describe(
    'Information related to a currency conversion.\nA currency conversion occurred in the payment, and the merchant needs to know information related to this conversion (e.g. to print on the sale receipt).',
  )
  .configure({ ref: 'CurrencyConversion' })

export type CurrencyConversion = typeof CurrencyConversionSchema.infer

export const PointSchema = type({
  X: type('string')
    .and(/^[0-9a-fA-F]*$/)
    .describe('The hexadecimal value of the coordinates of a point on the abscissa.'),
  Y: type('string')
    .and(/^[0-9a-fA-F]*$/)
    .describe('The hexadecimal value of the coordinates of a point on the ordinate.'),
}).configure({ ref: 'Point' })

export type Point = typeof PointSchema.infer

export const LoyaltyAccountSchema = type({
  LoyaltyAccountID: LoyaltyAccountIDSchema.describe('Identification of a Loyalty account.'),
  'LoyaltyBrand?': type('string')
    .and(/^.+$/)
    .describe('Identification of a Loyalty brand.\nIf a card is analysed.'),
})
  .describe(
    'This data structure conveys the identification of the account and the associated loyalty brand.\nData related to a loyalty account processed in the transaction.',
  )
  .configure({ ref: 'LoyaltyAccount' })

export type LoyaltyAccount = typeof LoyaltyAccountSchema.infer

export const LoyaltyAcquirerDataSchema = type({
  'LoyaltyAcquirerID?': type('string')
    .and(/^.+$/)
    .describe('Identification of the loyalty Acquirer.'),
  'ApprovalCode?': type('string')
    .and(/^.+$/)
    .describe(
      'Code assigned to a transaction approval by the Acquirer. Could be an identifier of the approved transaction for the Acquirer. This data element is conditional for the Loyalty Acquirers. Used in the PaymentRequest request for a referral.',
    ),
  'LoyaltyTransactionID?': TransactionIDTypeSchema,
  'HostReconciliationID?': type('string')
    .and(/^.+$/)
    .describe(
      'Identifier of a reconciliation period with a payment or loyalty host. Allows the assignment of a transaction to the Acquirer reconciliation (or batch).',
    ),
}).configure({ ref: 'LoyaltyAcquirerData' })

export type LoyaltyAcquirerData = typeof LoyaltyAcquirerDataSchema.infer

export const LoyaltyResultSchema = type({
  LoyaltyAccount: LoyaltyAccountSchema.describe(
    'Data related to a loyalty account processed in the transaction.',
  ),
  'CurrentBalance?': type('number >= 0 & number <= 99999999.999999').describe(
    'Balance of an account.\nIf known (provided by the card or an external host).',
  ),
  'LoyaltyAcquirerData?': LoyaltyAcquirerDataSchema.describe(
    'Data related to the loyalty Acquirer during a loyalty transaction.\nIf content not empty.',
  ),
})
  .describe(
    'Data related to the result of a processed loyalty transaction.\nIn the Message Response, the result of each loyalty brand transaction.',
  )
  .configure({ ref: 'LoyaltyResult' })

export type LoyaltyResult = typeof LoyaltyResultSchema.infer

export const PaymentReceiptSchema = type({
  DocumentQualifier: DocumentQualifierSchema.describe(
    'Qualification of the document to print to the Cashier or the Customer.\nSaleReceipt or CashierReceipt.\nPossible values:\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Journal**\n* **SaleReceipt**\n* **Voucher**',
  ),
  'IntegratedPrintFlag?': type('boolean').describe('Type of the print integrated to other prints.'),
  'RequiredSignatureFlag?': type('boolean').describe(
    'Indicate that the cardholder payment receipt requires a physical signature by the Customer.',
  ),
  OutputContent: OutputContentSchema.describe('Content to display or print.'),
})
  .describe(
    'Customer or Merchant payment receipt.\nIf the payment receipts are printed by the Sale system and the POI or the Sale does not implement the Print exchange (Basic profile).',
  )
  .configure({ ref: 'PaymentReceipt' })

export type PaymentReceipt = typeof PaymentReceiptSchema.infer

export const PaymentAcquirerDataSchema = type({
  'AcquirerID?': type('string')
    .and(/^[0-9]*$/)
    .describe(
      'Identification of the Acquirer.\nIdentification of the Acquirer when the POI System is multi-acquirer.',
    ),
  MerchantID: type('string')
    .and(/^.+$/)
    .describe('Identification of the Merchant for the Acquirer.'),
  AcquirerPOIID: type('string')
    .and(/^.+$/)
    .describe('Identification of the POI for the payment Acquirer.'),
  'AcquirerTransactionID?': TransactionIDTypeSchema.describe(
    'Identification of the Transaction for the Acquirer.\nIf provided by the Acquirer.',
  ),
  'ApprovalCode?': type('string')
    .and(/^.+$/)
    .describe('Code assigned to a transaction approval by the Acquirer.\nIf available.'),
  'HostReconciliationID?': type('string')
    .and(/^.+$/)
    .describe(
      'Identifier of a reconciliation period with a payment or loyalty host. Allows the assignment of a transaction to the Acquirer reconciliation (or batch).',
    ),
})
  .describe('Data related to the response from the payment Acquirer.')
  .configure({ ref: 'PaymentAcquirerData' })

export type PaymentAcquirerData = typeof PaymentAcquirerDataSchema.infer

export const AreaSizeSchema = type({
  X: type('string')
    .and(/^[0-9a-fA-F]*$/)
    .describe(
      'Abscissa of a point coordinates. The hexadecimal value in text of the abscissa of the coordinates of a point. Leading zero can be removed (e.g. 3BC, 0, and 1287).',
    ),
  Y: type('string')
    .and(/^[0-9a-fA-F]*$/)
    .describe(
      'Ordinate of a point coordinates. The hexadecimal value in text of the ordinate of the coordinates of a point. Leading zero can be removed (e.g. 3BC, 0, and 1287).',
    ),
}).configure({ ref: 'AreaSize' })

export type AreaSize = typeof AreaSizeSchema.infer

export const CapturedSignatureSchema = type({
  'AreaSize?': AreaSizeSchema.describe(
    'Size of an area. Contain the size of the pad area where the signature is written, given with the maximum abscissa and ordinate values (X and Y). The maximum value is FFFF.',
  ),
  'SignaturePoint?': type(PointSchema)
    .array()
    .describe(
      'Coordinates of a point where the pen changes direction or lift. Contain the Coordinates of a point of the written signature where the pen changes direction or lift where (X and Y). When the signer lifts the pen, both X and Y have the value FFFF.',
    ),
}).configure({ ref: 'CapturedSignature' })

export type CapturedSignature = typeof CapturedSignatureSchema.infer

export const AmountsRespSchema = type({
  'Currency?': type('string')
    .and(/^[A-Z]{3,3}$/)
    .describe('Currency of a monetary amount.'),
  AuthorizedAmount: type('number >= 0 & number <= 99999999.999999').describe(
    'Amount requested by the Sale for the payment.',
  ),
  'TotalRebatesAmount?': type('number >= 0 & number <= 99999999.999999').describe(
    'Sum of rebates in amount (total amount or line item amount) for all the loyalty programs.',
  ),
  'TotalFeesAmount?': type('number >= 0 & number <= 99999999.999999').describe(
    'Total amount of financial fees.',
  ),
  'CashBackAmount?': type('number >= 0 & number <= 99999999.999999').describe(
    'The cash-back part of the amount requested by the Sale for the payment.',
  ),
  'TipAmount?': type('number >= 0 & number <= 99999999.999999').describe(
    'Amount paid for a tip. Allow the printing of the tip on the receipt, and to qualify the tip part of the amount.',
  ),
}).configure({ ref: 'AmountsResp' })

export type AmountsResp = typeof AmountsRespSchema.infer

export const PaymentResultSchema = type({
  'PaymentType?': PaymentTypeSchema.describe(
    'Type of payment transaction. Elements requested by the Sale System that are related to the payment only.\nPossible values:\n* **CashAdvance**\n* **CashDeposit**\n* **Completion**\n* **FirstReservation**\n* **Instalment**\n* **IssuerInstalment**\n* **Normal**\n* **OneTimeReservation**\n* **PaidOut**\n* **Recurring**\n* **Refund**\n* **UpdateReservation**',
  ),
  'PaymentInstrumentData?': PaymentInstrumentDataSchema,
  'AmountsResp?': AmountsRespSchema.describe(
    'Various amounts related to the payment response from the POI System. Amounts approved by the POI and the Acquirer for the payment and loyalty transaction, containing:\n  * The authorised amount to be paid.\n  * The amount of the rebates.\n  * The amount of financial fees.\n  * The cash back part of the requested amount for a payment with cash back.\n  * The tip part of the requested amount for a payment with tip.',
  ),
  'Instalment?': InstalmentSchema.describe(
    'Information related an instalment transaction. To request an instalment to the issuer, or to make individual instalments of a payment transaction.',
  ),
  'CurrencyConversion?': type(CurrencyConversionSchema)
    .array()
    .describe(
      'Information related to a currency conversion. A currency conversion occurred in the payment, and the merchant needs to know information related to this conversion (e.g. to print on the sale receipt).',
    ),
  'MerchantOverrideFlag?': type('boolean').describe(
    'Indicates that the Merchant forced the result of the payment to successful. Allows the Sale System to be sure that the payment has been forced.',
  ),
  'CapturedSignature?': CapturedSignatureSchema.describe(
    'Numeric value of a handwritten signature. Contains the value of a handwritten signature, e.g. the signature of a cardholder on the merchant payment receipt. Only one format of the signature is allowed:\n  * The size of the pad area where the signature is written, given with the maximum abscissa and ordinate values.\n  * The sequence of coordinates where the pen changes direction or lift.',
  ),
  'ProtectedSignature?': type('string').describe(
    'Numeric value of a handwritten signature. Contains the value of a handwritten signature, e.g. the signature of a cardholder on the merchant payment receipt. The format before encryption is the encoded data structure CapturedSignature. The data structure before encryption includes the start and end tags for an XML encoding, the identifier and length bytes for an ASN.1 encoding, and the complete member ProtectedSignature for a JSON encoding.',
  ),
  'CustomerLanguage?': type('string')
    .and(/^[A-Za-z]{2,2}$/)
    .describe(
      'The language of the customer that was used on the terminal screen or in text printed by the terminal. Format: two-character [ISO 639:2023](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
    ),
  'OnlineFlag?': type('boolean').describe(
    'Indicate that the payment transaction processing has required the approval of a host. Allows the Sale System to know if the payment was online or offline.',
  ),
  'AuthenticationMethod?': AuthenticationMethodSchema.describe(
    'Method for customer authentication. Allows the Sale System informed about customer authentication for the payment transaction.\nPossible values:\n* **Bypass**\n* **ManualVerification**\n* **MerchantAuthentication**\n* **OfflinePIN**\n* **OnlinePIN**\n* **PaperSignature**\n* **SecureCertificate**\n* **SecureNoCertificate**\n* **SecuredChannel**\n* **SignatureCapture**\n* **UnknownMethod**',
  ),
  'ValidityDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'End of the validity period for the reservation, for the first reservation, and the reservation updates as well.',
  ),
  'PaymentAcquirerData?': PaymentAcquirerDataSchema,
}).configure({ ref: 'PaymentResult' })

export type PaymentResult = typeof PaymentResultSchema.infer

export const CardAcquisitionTransactionSchema = type({
  'AllowedPaymentBrand?': type(
    type('string')
      .and(/^.+$/)
      .describe('Card payment brands allowed by the Sale System for the payment transaction.'),
  )
    .array()
    .describe('Card payment brands allowed by the Sale System for the payment transaction.'),
  'AllowedLoyaltyBrand?': type(
    type('string')
      .and(/^.+$/)
      .describe(
        'Loyalty brands or programs allowed by the Sale System for the loyalty transaction.',
      ),
  )
    .array()
    .describe('Loyalty brands or programs allowed by the Sale System for the loyalty transaction.'),
  'LoyaltyHandling?': LoyaltyHandlingSchema.describe(
    'Type of Loyalty processing requested by the Sale System. An way to specify what the POI has to handle concerning the loyalty.\nPossible values:\n* **Allowed**\n* **Forbidden**\n* **Processed**\n* **Proposed**\n* **Required**',
  ),
  'CustomerLanguage?': type('string')
    .and(/^[A-Za-z]{2,2}$/)
    .describe(
      'The language used on the terminal screen or in text printed by the terminal.\n  Typical use case is setting the language on unattended terminals. Format: two-character [ISO 639:2023](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
    ),
  'ForceEntryMode?': ForceEntryModeSchema.describe(
    'Payment instrument entry mode requested by the Sale System. Avoid retry on an out of order card reading device, when the sale system knows that some card entry modes on the POI do not work.\nPossible values:\n* **CheckReader**\n* **Contactless**\n* **File**\n* **ICC**\n* **Keyed**\n* **MagStripe**\n* **Manual**\n* **RFID**\n* **Scanned**\n* **SynchronousICC**\n* **Tapped**',
  ),
  'ForceCustomerSelectionFlag?': type('boolean').describe(
    'Indicates if the Customer realises the selection of the card application.',
  ),
  'TotalAmount?': type('number >= 0 & number <= 99999999.999999').describe(
    'Amount of a transaction. In the Card Acquisition Request message, it allows the processing of a contactless card.',
  ),
  'PaymentType?': PaymentTypeSchema.describe(
    'Type of payment transaction. Elements requested by the Sale System that are related to the payment only.\nPossible values:\n* **CashAdvance**\n* **CashDeposit**\n* **Completion**\n* **FirstReservation**\n* **Instalment**\n* **IssuerInstalment**\n* **Normal**\n* **OneTimeReservation**\n* **PaidOut**\n* **Recurring**\n* **Refund**\n* **UpdateReservation**',
  ),
  'CashBackFlag?': type('boolean').describe(
    'Cash back has been requested with the payment transaction. Allows choice of the Customer language when the POI displays messages or print text to Merchant interface.',
  ),
}).configure({ ref: 'CardAcquisitionTransaction' })

export type CardAcquisitionTransaction = typeof CardAcquisitionTransactionSchema.infer

export const StoredValueDataSchema = type({
  'StoredValueProvider?': type('string')
    .and(/^.+$/)
    .describe(
      'Identification of the provider of the stored value account load/reload.\nIf more than one provider to manage on the POI, and StoredValueAccountID absent.',
    ),
  StoredValueTransactionType: StoredValueTransactionTypeSchema.describe(
    'Identification of operation to proceed on the stored value account or the stored value card.\nPossible values:\n* **Activate**\n* **Duplicate**\n* **Load**\n* **Reserve**\n* **Reverse**\n* **Unload**',
  ),
  'StoredValueAccountID?': StoredValueAccountIDSchema.describe(
    'Identification of the stored value account or the stored value card.\nIf the identification of the Stored Value account or card has been made by the Sale System before the request.',
  ),
  'OriginalPOITransaction?': OriginalPOITransactionSchema.describe(
    'Identification of a previous POI transaction.\nIf StoredValueTransactionType is Reverse or Duplicate.',
  ),
  'ProductCode?': type('string')
    .and(/^[0-9]*$/)
    .describe('Product code of item purchased with the transaction.'),
  'EanUpc?': type('string')
    .and(/^[0-9]*$/)
    .describe('Standard product code of item purchased with the transaction.'),
  'ItemAmount?': type('number >= 0 & number <= 99999999.999999').describe(
    'Total amount of the item line.',
  ),
  'Currency?': type('string')
    .and(/^[A-Z]{3,3}$/)
    .describe('Currency of a monetary amount.'),
})
  .describe(
    'It contains: - the identification of the stored value accounts or the stored value cards, if provided by the Sale System, and - the associated products sold by the Sale System.\nData related to the stored value card.',
  )
  .configure({ ref: 'StoredValueData' })

export type StoredValueData = typeof StoredValueDataSchema.infer

export const StoredValueAccountStatusSchema = type({
  StoredValueAccountID: StoredValueAccountIDSchema,
  'CurrentBalance?': type('number >= 0 & number <= 99999999.999999').describe(
    'If relevant and known.',
  ),
}).configure({ ref: 'StoredValueAccountStatus' })

export type StoredValueAccountStatus = typeof StoredValueAccountStatusSchema.infer

export const StoredValueResultSchema = type({
  StoredValueTransactionType: StoredValueTransactionTypeSchema.describe(
    'Identification of operation to proceed on the stored value account or the stored value card.\nCopy.\nPossible values:\n* **Activate**\n* **Duplicate**\n* **Load**\n* **Reserve**\n* **Reverse**\n* **Unload**',
  ),
  'ProductCode?': type('string')
    .and(/^[0-9]*$/)
    .describe('Product code of item purchased with the transaction.\nCopy.'),
  'EanUpc?': type('string')
    .and(/^[0-9]*$/)
    .describe('Standard product code of item purchased with the transaction.\nCopy.'),
  'ItemAmount?': type('number >= 0 & number <= 99999999.999999').describe(
    'Total amount of the item line.',
  ),
  'Currency?': type('string')
    .and(/^[A-Z]{3,3}$/)
    .describe('Currency of a monetary amount.\nCopy.'),
  'StoredValueAccountStatus?': StoredValueAccountStatusSchema.describe(
    'Data related to the result of the stored value card transaction.',
  ),
  'HostTransactionID?': TransactionIDTypeSchema.describe(
    'Identification of the transaction by the host in charge of the stored value transaction.\nIf provided by the Host.',
  ),
})
  .describe(
    'For each stored value card loaded or reloaded, in the StoredValue response message.\nResult of loading/reloading a stored value card.',
  )
  .configure({ ref: 'StoredValueResult' })

export type StoredValueResult = typeof StoredValueResultSchema.infer

export const MessageHeaderSchema = type({
  'ProtocolVersion?': type('string')
    .and(/^.+$/)
    .describe('If MessageCategory is Login or Diagnosis.'),
  MessageClass: MessageClassSchema.describe(
    'Class of the message.\nPossible values:\n* **Device**\n* **Event**\n* **Service**',
  ),
  MessageCategory: MessageCategorySchema.describe(
    'Category of message.\nPossible values:\n* **Abort**\n* **Admin**\n* **BalanceInquiry**\n* **Batch**\n* **CardAcquisition**\n* **CardReaderInit**\n* **CardReaderPowerOff**\n* **Diagnosis**\n* **Display**\n* **EnableService**\n* **Event**\n* **GetTotals**\n* **Input**\n* **InputUpdate**\n* **Login**\n* **Logout**\n* **Loyalty**\n* **None**\n* **PIN**\n* **Payment**\n* **Print**\n* **Reconciliation**\n* **Reversal**\n* **Sound**\n* **StoredValue**\n* **TransactionStatus**\n* **Transmit**',
  ),
  MessageType: MessageTypeSchema.describe(
    'Type of message of the Sale to POI protocol.\nPossible values:\n* **Notification**\n* **Request**\n* **Response**',
  ),
  'ServiceID?': type('string')
    .and(/^.{1,10}$/)
    .describe(
      'Identification of a message pair, which processes a transaction.\nRequired if Service or Event MessageClass message or if Device MessageClass and request from POI or response from Sale.',
    ),
  'DeviceID?': type('string')
    .and(/^.{1,10}$/)
    .describe('Identification of a device message pair.\nIf Device MessageClass.'),
  SaleID: type('string')
    .and(/^.+$/)
    .describe('Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.'),
  POIID: type('string')
    .and(/^.+$/)
    .describe('Identification of a POI System or a POI Terminal for the Sale to POI protocol.'),
})
  .describe(
    'Message header of the Sale to POI protocol message.\nIt conveys Information related to the Sale to POI protocol management.',
  )
  .configure({ ref: 'MessageHeader' })

export type MessageHeader = typeof MessageHeaderSchema.infer

export const MessageReferenceSchema = type({
  'MessageCategory?': MessageCategorySchema.describe(
    'Category of message.\nCardAcquisition, Display, Input, Loyalty, Payment, Print, CardReaderInit, CardReaderPowerOff.\nPossible values:\n* **Abort**\n* **Admin**\n* **BalanceInquiry**\n* **Batch**\n* **CardAcquisition**\n* **CardReaderInit**\n* **CardReaderPowerOff**\n* **Diagnosis**\n* **Display**\n* **EnableService**\n* **Event**\n* **GetTotals**\n* **Input**\n* **InputUpdate**\n* **Login**\n* **Logout**\n* **Loyalty**\n* **None**\n* **PIN**\n* **Payment**\n* **Print**\n* **Reconciliation**\n* **Reversal**\n* **Sound**\n* **StoredValue**\n* **TransactionStatus**\n* **Transmit**',
  ),
  'ServiceID?': type('string')
    .and(/^.{1,10}$/)
    .describe('Identification of a message pair, which processes a transaction.'),
  'DeviceID?': type('string')
    .and(/^.{1,10}$/)
    .describe('Identification of a device message pair.'),
  'SaleID?': type('string')
    .and(/^.+$/)
    .describe(
      'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.\ndefault MessageHeader.SaleID.',
    ),
  'POIID?': type('string')
    .and(/^.+$/)
    .describe(
      'Identification of a POI System or a POI Terminal for the Sale to POI protocol.\nDefault `MessageHeader.POIID`.',
    ),
})
  .describe(
    'Identification of a previous POI transaction.\nTo abort a transaction in progress or to request the status of a transaction from which no response has been received. It identifies the message header of the message request to abort or request the status.',
  )
  .configure({ ref: 'MessageReference' })

export type MessageReference = typeof MessageReferenceSchema.infer

export const AbortRequestSchema = type({
  MessageReference: MessageReferenceSchema.describe(
    'Identification of a previous POI transaction.',
  ),
  AbortReason: type('string').and(/^.+$/).describe('Reason of aborting a transaction.'),
  'DisplayOutput?': DisplayOutputSchema.describe(
    'Information to display and the way to process the display.\nTo display an abort message to the Customer.',
  ),
})
  .describe(
    'Body of the Abort Request message.\nIt conveys Information requested for identification of the message request carrying the transaction to abort. A message to display on the CustomerError Device could be sent by the Sale System (DisplayOutput).',
  )
  .configure({ ref: 'AbortRequest' })

export type AbortRequest = typeof AbortRequestSchema.infer

export const PaymentAccountReqSchema = type({
  'AccountType?': AccountTypeSchema.describe(
    'Type of cardholder account used for the transaction. Allows a cardholder to select the type of account used for the transaction.\nPossible values:\n* **CardTotals**\n* **Checking**\n* **CreditCard**\n* **Default**\n* **EpurseCard**\n* **Investment**\n* **Savings**\n* **Universal**',
  ),
  'CardAcquisitionReference?': TransactionIDTypeSchema,
  'PaymentInstrumentData?': PaymentInstrumentDataSchema,
}).configure({ ref: 'PaymentAccountReq' })

export type PaymentAccountReq = typeof PaymentAccountReqSchema.infer

export const LoyaltyAccountReqSchema = type({
  'CardAcquisitionReference?': TransactionIDTypeSchema,
  'LoyaltyAccountID?': LoyaltyAccountIDSchema,
}).configure({ ref: 'LoyaltyAccountReq' })

export type LoyaltyAccountReq = typeof LoyaltyAccountReqSchema.infer

export const BalanceInquiryRequestSchema = type({
  'PaymentAccountReq?': PaymentAccountReqSchema.describe(
    'Data related to the account pointed by the payment card.',
  ),
  'LoyaltyAccountReq?': LoyaltyAccountReqSchema.describe(
    'Data related to a requested Loyalty program or account.',
  ),
})
  .describe(
    'It conveys Information related to the account for which a Balance Inquiry is requested.\nContent of the Balance Inquiry Request message.',
  )
  .configure({ ref: 'BalanceInquiryRequest' })

export type BalanceInquiryRequest = typeof BalanceInquiryRequestSchema.infer

export const CardAcquisitionRequestSchema = type({
  SaleData: SaleDataSchema.describe('Data related to the Sale System.'),
  CardAcquisitionTransaction: CardAcquisitionTransactionSchema.describe(
    'Data related to the payment and loyalty card acquisition.',
  ),
})
  .describe(
    'It conveys Information related to the payment and loyalty cards to read and analyse. This message pair is usually followed by a message pair (e.g. payment or loyalty) which refers to this Card Acquisition message pair.\nContent of the Card Acquisition Request message.',
  )
  .configure({ ref: 'CardAcquisitionRequest' })

export type CardAcquisitionRequest = typeof CardAcquisitionRequestSchema.infer

export const AdminRequestSchema = type({
  'ServiceIdentification?': type('string')
    .and(/^.+$/)
    .describe('Identification of the administrative service to process.'),
})
  .describe('Empty.\nContent of the Custom Admin Request message.')
  .configure({ ref: 'AdminRequest' })

export type AdminRequest = typeof AdminRequestSchema.infer

export const DiagnosisRequestSchema = type({
  'POIID?': type('string')
    .and(/^.+$/)
    .describe(
      'Identification of a POI System or a POI Terminal for the Sale to POI protocol.\nMessageHeader.POIID.',
    ),
  'HostDiagnosisFlag?': type('boolean').describe('Indicates if Host Diagnosis are required.'),
  'AcquirerID?': type(
    type('string')
      .and(/^[0-9]*$/)
      .describe(
        'Identification of the Acquirer.\nPresent if requesting the diagnosis of these hosts only.',
      ),
  )
    .array()
    .describe(
      'Identification of the Acquirer.\nPresent if requesting the diagnosis of these hosts only.',
    ),
})
  .describe(
    'It conveys Information related to the target POI for which the diagnosis is requested.\nContent of the Diagnosis Request message.',
  )
  .configure({ ref: 'DiagnosisRequest' })

export type DiagnosisRequest = typeof DiagnosisRequestSchema.infer

export const DisplayRequestSchema = type({
  DisplayOutput: type(DisplayOutputSchema)
    .array()
    .describe(
      'Information to display and the way to process the display.\nComplete display content for output devices. At most one DisplayOutput per Device/ InfoQualify pair.',
    ),
})
  .describe(
    'It conveys the data to display and the way to process the display. It contains the complete content to display. It might contain an operation (the DisplayOutput element) per Display Device type.\nContent of the Display Request message.',
  )
  .configure({ ref: 'DisplayRequest' })

export type DisplayRequest = typeof DisplayRequestSchema.infer

export const EnableServiceRequestSchema = type({
  TransactionAction: TransactionActionSchema.describe(
    'Action to realise on a transaction. In an `EnableService` request message:\n  - Starts a transaction by a swipe-ahead mechanism, with the services which are enabled.\n  - Aborts a swipe-ahead transaction or started by a `CardAcquisition`, and not followed by a service request from the Sale System to complete the transaction.\nPossible values:\n* **AbortTransaction**\n* **StartTransaction**',
  ),
  'ServicesEnabled?': ServicesEnabledSchema.describe(
    'Services which are enabled before the start-up of a transaction.\nMandatory if `TransactionAction` is `StartTransaction`, absent if not.\nPossible values:\n* **CardAcquisition**\n* **Loyalty**\n* **Payment**',
  ),
  'DisplayOutput?': DisplayOutputSchema.describe(
    'Information to display and the way to process the display.',
  ),
})
  .describe(
    'It conveys the services that will be enabled for the POI Terminal without the request of the Sale System, and a possible invitation for the Customer to start the services.\nContent of the Enable Service Request message.',
  )
  .configure({ ref: 'EnableServiceRequest' })

export type EnableServiceRequest = typeof EnableServiceRequestSchema.infer

export const EventNotificationSchema = type({
  TimeStamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time of a transaction for the Sale System, the POI System or the Acquirer.'),
  EventToNotify: EventToNotifySchema.describe(
    'Event the POI notifies to the Sale System.\nPossible values:\n* **Abort**\n* **BeginMaintenance**\n* **CardInserted**\n* **CardRemoved**\n* **Completed**\n* **CustomerLanguage**\n* **EndMaintenance**\n* **Initialised**\n* **KeyPressed**\n* **OutOfOrder**\n* **Reject**\n* **SaleAdmin**\n* **SaleWakeUp**\n* **ScanBarcodeResult**\n* **SecurityAlarm**\n* **Shutdown**\n* **StopAssistance**\n* **UseAnotherCardForPreauth**',
  ),
  'EventDetails?': type('string')
    .and(/^.+$/)
    .describe(
      'Information about the event the POI notifies to the Sale System.\nIf present, the Sale logs it for further examination.',
    ),
  'RejectedMessage?': type('string')
    .and(/^.+$/)
    .describe(
      'Message request rejected by the receiver.\nMandatory if EventToNotify is Reject, absent in other cases.',
    ),
  'MaintenanceRequiredFlag?': type('boolean').describe(
    'Indicates if the occurred event requires maintenance call or action.',
  ),
  'DisplayOutput?': type(DisplayOutputSchema)
    .array()
    .describe(
      'Information to display and the way to process the display.\nTo display an event message.',
    ),
})
  .describe(
    'Content of the EventNotification message.\nIt conveys Information related to the event, and possible action (maintenance, message to display).',
  )
  .configure({ ref: 'EventNotification' })

export type EventNotification = typeof EventNotificationSchema.infer

export const TotalFilterSchema = type({
  'POIID?': type('string')
    .and(/^.+$/)
    .describe('Identification of a POI System or a POI Terminal for the Sale to POI protocol.'),
  'SaleID?': type('string')
    .and(/^.+$/)
    .describe('Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.'),
  'OperatorID?': type('string').and(/^.+$/).describe('Identification of the Cashier or Operator.'),
  'ShiftNumber?': type('string').and(/^.+$/).describe('Shift number.'),
  'TotalsGroupID?': type('string')
    .and(/^.{1,16}$/)
    .describe(
      'Sent if totals in the response have to be computed only for this particular value of TotalsGroupID.',
    ),
}).configure({ ref: 'TotalFilter' })

export type TotalFilter = typeof TotalFilterSchema.infer

export const GetTotalsRequestSchema = type({
  'TotalDetails?': TotalDetailsSchema.describe(
    'Indicates the hierarchical structure of the reconciliation result of the Sale to POI reconciliation.\nRequired to present totals per value of element included in this cluster (POI Terminal, Sale Terminal, Cashier, Shift, TotalsGroupID).\nPossible values:\n* **OperatorID**\n* **POIID**\n* **SaleID**\n* **ShiftNumber**\n* **TotalsGroupID**',
  ),
  'TotalFilter?': TotalFilterSchema.describe(
    'Filter to compute the totals.\nUsed for the Get Totals, to request totals for a (or a combination of) particular value of the POI Terminal, Sale Terminal, Cashier, Shift, or TotalsGroupID.',
  ),
})
  .describe(
    'It conveys information from the Sale System related to the scope and the format of the totals to be computed by the POI System.\nContent of the Get Totals Request message.',
  )
  .configure({ ref: 'GetTotalsRequest' })

export type GetTotalsRequest = typeof GetTotalsRequestSchema.infer

export const InputDataSchema = type({
  Device: DeviceSchema.describe(
    'Logical device located on a Sale Terminal or a POI Terminal, regarding the class of information to output (display, print or store), or input (keyboard) for the Cashier or the Customer.\nPossible values:\n* **CashierDisplay**\n* **CashierInput**\n* **CustomerDisplay**\n* **CustomerInput**',
  ),
  InfoQualify: InfoQualifySchema.describe(
    'Qualification of the information to send to an output logical device, to display or print to the Cashier or the Customer.\nPossible values:\n* **CustomerAssistance**\n* **Display**\n* **Document**\n* **Error**\n* **Input**\n* **POIReplication**\n* **Receipt**\n* **Sound**\n* **Status**\n* **Voucher**',
  ),
  InputCommand: InputCommandSchema.describe(
    'Type of requested input. Can be: **GetConfirmation**, **TextString**, **DigitString**, **DecimalString** or **GetMenuEntry**.\nPossible values:\n* **DecimalString**\n* **DigitString**\n* **GetAnyKey**\n* **GetConfirmation**\n* **GetFunctionKey**\n* **GetMenuEntry**\n* **Password**\n* **SiteManager**\n* **TextString**',
  ),
  'NotifyCardInputFlag?': type('boolean').describe(
    'Request Notification of the card entered in the POI card reader.',
  ),
  'MaxInputTime?': type('number.integer').describe(
    'Maximum input time in seconds. Limits the time to answer to an Input request message.',
  ),
  'ImmediateResponseFlag?': type('boolean').describe(
    'Indicates whether to request an Immediate response to the message without waiting for the completion of the command.',
  ),
  'MinLength?': type('number.integer').describe(
    'Minimum length of an entered string, or minimum number of entries that can be selected in a menu.',
  ),
  'MaxLength?': type('number.integer').describe(
    'Maximum length of an entered string, or maximum number of entries that can be selected in a menu.',
  ),
  'MaxDecimalLength?': type('number.integer').describe(
    'Maximum input length of the decimal part (without decimal point).',
  ),
  'WaitUserValidationFlag?': type('boolean').describe(
    'Indicates that the user must confirm the entered characters, when the maximum allowed length is reached. During the processing of an Input command `TextString`, `DigitString` or `DecimalString` with `MaxLength` or `MaxDecimalLength` present in the request.',
  ),
  'DefaultInputString?': type('string')
    .and(/^.+$/)
    .describe(
      'Default string value for an input command. On the `TextString`, `DigitString` and `DecimalString` input commands: default string displayed on the input field before entering the string. In `GetConfirmation` input command: **Y** for yes, **N** for no.',
    ),
  'DefaultLayoutString?': type('string').and(/^.+$/),
  'StringMask?': type('string')
    .and(/^.+$/)
    .describe(
      'String mask to get information requiring a specific format. For the processing of an Input command `TextString`, `DigitString` or `DecimalString`. Some information as date or plate number required to be entered with a certain format.',
    ),
  'FromRightToLeftFlag?': type('boolean').describe(
    'Indicates if the entered character has to be displayed from the right to the left of the display field.',
  ),
  'MaskCharactersFlag?': type('boolean').describe(
    'Indicates to mask the characters entered by the user (i.e. replacing in the display of the input, the entered character by a standard character as *).',
  ),
  'BeepKeyFlag?': type('boolean').describe(
    'Indicates, when the user press a key, if a beep has to be generated (value True).',
  ),
  'GlobalCorrectionFlag?': type('boolean').describe(
    'Indicates, when the user presses the Correct function key in an input entry, if all the entered characters are removed (value True) or only the last entered character if any (value False).',
  ),
  'DisableCancelFlag?': type('boolean').describe(
    'Indicates if the Cancel function key has to be deactivated (value True).',
  ),
  'DisableCorrectFlag?': type('boolean').describe(
    'Indicates if the Correct function key has to be deactivated (value True). During the processing of an Input command `GetConfirmation`, `SiteManager`, or `GetMenuEntry`.',
  ),
  'DisableValidFlag?': type('boolean').describe(
    'Indicates if the Valid function key has to be deactivated (value True). During the processing of an Input command `GetConfirmation`, `SiteManager`, or `GetMenuEntry`.',
  ),
  'MenuBackFlag?': type('boolean').describe(
    'If it has the value True, it indicates that the Back function key (respectively Home function key) may be used to go back to the immediate upper level of the menu. If it has the value False, it indicates that the current menu level has no parent menu.',
  ),
}).configure({ ref: 'InputData' })

export type InputData = typeof InputDataSchema.infer

export const InputRequestSchema = type({
  'DisplayOutput?': DisplayOutputSchema.describe(
    'Information to display and the way to process the display.',
  ),
  InputData: InputDataSchema.describe(
    'Information related to an Input request. It conveys the target input logical device, the type of input command, and possible minimum and maximum length of the input. In addition, if the requestor might require to receive an Event Notification if a card is inserted in a card reader, with the `NotifyCardInputFlag`.',
  ),
})
  .describe(
    'Content of the `InputRequest` message. It conveys the data to display and how to process it. In addition to the display on the Input Device, it might contain an operation (the `DisplayOutput` element) per Display Device type.',
  )
  .configure({ ref: 'InputRequest' })

export type InputRequest = typeof InputRequestSchema.infer

export const InputUpdateSchema = type({
  MessageReference: MessageReferenceSchema,
  OutputContent: OutputContentSchema,
  'MenuEntry?': type(MenuEntrySchema).array(),
  'OutputSignature?': type('string').and(/^.+$/),
  'MinLength?': 'number.integer',
  'MaxLength?': 'number.integer',
  'MaxDecimalLength?': 'number.integer',
})
  .describe(
    'Definition: Content of the Input Update message. : It conveys\nupdate of the display of an Input request in progress.',
  )
  .configure({ ref: 'InputUpdate' })

export type InputUpdate = typeof InputUpdateSchema.infer

export const LoginRequestSchema = type({
  DateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and Time. In the Login request message, the Sale System gives its date and time to the POI System. In the Login response, the POI System gives its date and time to the Sale System.',
  ),
  SaleSoftware: SaleSoftwareSchema.describe(
    'Information related to the software of the Sale System which manages the Sale to POI protocol.',
  ),
  'SaleTerminalData?': SaleTerminalDataSchema.describe(
    'Information related to the software and hardware feature of the Sale Terminal.\nPresent if the login involve a Sale Terminal.',
  ),
  'TrainingModeFlag?': type('boolean').describe(
    'Training mode.\nThis flag indicates to the POI that the entire session will be not used to make real transaction, but is used for test of system or operator training.',
  ),
  OperatorLanguage: type('string')
    .and(/^[A-Za-z]{2,2}$/)
    .describe('Language of the Cashier or Operator.\nDefault value for Device type displays.'),
  'OperatorID?': type('string')
    .and(/^.+$/)
    .describe(
      'Identification of the Cashier or Operator.\nFour conditions to send it:\n* The Sale System wants the POI to log it in the transaction log.\n* Because of reconciliation with total on OperatorID.\n* Because the POI needs it.\n* Acquirer or issuer need it.',
    ),
  'ShiftNumber?': type('string').and(/^.+$/).describe('Shift number.\nSame as OperatorID.'),
  'TokenRequestedType?': TokenRequestedTypeSchema.describe(
    'Type of token replacing the PAN of a payment card to identify the payment\n mean of the customer. It allows, for a merchant, to use a token for a transaction\n only or for a longer period.\nPossible values:\n* **Customer**\n* **Transaction**',
  ),
  'CustomerOrderReq?': CustomerOrderReqSchema.describe(
    'List of customer order open, closed or both to be sent in the response messages.\nPossible values:\n* **Both**\n* **Closed**\n* **Open**',
  ),
  'POISerialNumber?': type('string')
    .and(/^.+$/)
    .describe(
      'Serial number of a POI Terminal.\nIf the login involve a POI Terminal and not the first Login to the POI System.',
    ),
})
  .describe(
    'It conveys information related to the session (period between a Login and the following Logout) to process.\nContent of the `LoginRequest` message.',
  )
  .configure({ ref: 'LoginRequest' })

export type LoginRequest = typeof LoginRequestSchema.infer

export const LogoutRequestSchema = type({
  'MaintenanceAllowed?': type('boolean').describe(
    'Indicates that the POI terminal is able to or has to go to maintenance. Sent in the Logout Request to express that after closing the session, the POI may go to maintenance.',
  ),
})
  .describe('Empty.\nContent of the Logout Request message.')
  .configure({ ref: 'LogoutRequest' })

export type LogoutRequest = typeof LogoutRequestSchema.infer

export const PaymentRequestSchema = type({
  SaleData: SaleDataSchema.describe('Data related to the Sale System.'),
  PaymentTransaction: PaymentTransactionSchema.describe(
    'Data related to the payment and loyalty transaction.',
  ),
  'PaymentData?': PaymentDataSchema.describe(
    'Data related to the payment transaction.\nIf one data element is present.',
  ),
  'LoyaltyData?': type(LoyaltyDataSchema)
    .array()
    .describe(
      'Data related to a Loyalty program or account.\nLoyalty cards used with the payment transaction and read by the Sale System.',
    ),
})
  .describe(
    'Request sent to terminal to initiate payment.\nIt conveys Information related to the Payment transaction to process.\nContent of the `PaymentRequest` message.',
  )
  .configure({ ref: 'PaymentRequest' })

export type PaymentRequest = typeof PaymentRequestSchema.infer

export const PrintOutputSchema = type({
  DocumentQualifier: DocumentQualifierSchema.describe(
    'Qualification of the document to print to the Cashier or the Customer. Allows the manager of the printer, Sale or POI Terminal, to send information to a physical printer or to use the paper type accordingly.\nPossible values:\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Journal**\n* **SaleReceipt**\n* **Voucher**',
  ),
  ResponseMode: ResponseModeSchema.describe(
    'Message response awaited by the initiator of the Request. Allows various types and synchronisation of requests for Print or Sound.\nPossible values:\n* **Immediate**\n* **NotRequired**\n* **PrintEnd**\n* **SoundEnd**',
  ),
  'IntegratedPrintFlag?': type('boolean').describe(
    'Type of the print integrated in other prints. Allows a separated printing (paper cut if available), or integration with the sale receipt or other print. If the printing is integrated, the response is always immediate, even if the `ResponseMode` is set to `PrintEnd`.',
  ),
  'RequiredSignatureFlag?': type('boolean').describe(
    'Indicates that the cardholder payment receipt requires a physical signature by the Customer.',
  ),
  OutputContent: OutputContentSchema.describe(
    'Content to display or print. This is a sequence of elements if they have different formats.',
  ),
}).configure({ ref: 'PrintOutput' })

export type PrintOutput = typeof PrintOutputSchema.infer

export const PrintRequestSchema = type({
  PrintOutput: PrintOutputSchema.describe('Information to print and how to process it.'),
})
  .describe(
    'Content of the Print Request message.\nIt conveys the complete data to print and how to process the print.',
  )
  .configure({ ref: 'PrintRequest' })

export type PrintRequest = typeof PrintRequestSchema.infer

export const CardReaderAPDURequestSchema = type({
  APDUClass: type('string')
    .and(/^.{1,1}$/)
    .describe(
      'Class field of the APDU command (CLA). APDU request for Card Reader device request. For specific card like synchronous card, a private value should be used in accordance to ISO 7816- 4 (private range D0-FE).',
    ),
  APDUInstruction: type('string')
    .and(/^.{1,1}$/)
    .describe('Instruction field of the APDU command (INS).'),
  APDUPar1: type('string')
    .and(/^.{1,1}$/)
    .describe('Parameter 1 field of the APDU command (P1).'),
  APDUPar2: type('string')
    .and(/^.{1,1}$/)
    .describe('Parameter 2 field of the APDU command(P2).'),
  'APDUData?': type('string').and(/^.+$/).describe('Data field of the APDU command (Lc + Data).'),
  'APDUExpectedLength?': type('string')
    .and(/^.{1,1}$/)
    .describe('Expected length of the data field of the APDU response to the command (Le).'),
})
  .describe(
    'It contains the APDU request to send to the chip of the card, and a possible invitation message to display on the CashierInterface or the CustomerInterface.\nContent of the Card Reader APDU Request message.',
  )
  .configure({ ref: 'CardReaderAPDURequest' })

export type CardReaderAPDURequest = typeof CardReaderAPDURequestSchema.infer

export const ReconciliationRequestSchema = type({
  ReconciliationType: ReconciliationTypeSchema.describe(
    'Type of Reconciliation requested by the Sale to the POI.\nPossible values:\n* **AcquirerReconciliation**\n* **AcquirerSynchronisation**\n* **PreviousReconciliation**\n* **SaleReconciliation**',
  ),
  'AcquirerID?': type(
    type('string')
      .and(/^[0-9]*$/)
      .describe(
        'Identification of the Acquirer.\nCould be present only if ReconciliationType is AcquirerReconciliation or AcquirerSynchronisation.',
      ),
  )
    .array()
    .describe(
      'Identification of the Acquirer.\nCould be present only if ReconciliationType is AcquirerReconciliation or AcquirerSynchronisation.',
    ),
  'POIReconciliationID?': type('string')
    .and(/^[0-9]*$/)
    .describe(
      'Identification of the reconciliation period between Sale and POI.\nAbsent if ReconciliationType is not PreviousReconciliation.',
    ),
})
  .describe(
    'Content of the Reconciliation Request message.\nIt conveys Information related to the Reconciliation requested by the Sale System.',
  )
  .configure({ ref: 'ReconciliationRequest' })

export type ReconciliationRequest = typeof ReconciliationRequestSchema.infer

export const ReversalRequestSchema = type({
  'SaleData?': SaleDataSchema,
  OriginalPOITransaction: OriginalPOITransactionSchema.describe(
    'Identification of a previous POI transaction.',
  ),
  'ReversedAmount?': type('number >= 0 & number <= 99999999.999999').describe(
    'Amount of the payment or loyalty to reverse.\nReversedAmount is implicitly equal to the AuthorizedAmount if absent.',
  ),
  ReversalReason: ReversalReasonSchema.describe(
    'Reason of the payment or loyalty reversal.\nPossible values:\n* **CustCancel**\n* **Malfunction**\n* **MerchantCancel**\n* **Unable2Compl**',
  ),
})
  .describe(
    'It conveys Information related to the reversal of a previous payment or a loyalty transaction.\nContent of the Reversal Request message.',
  )
  .configure({ ref: 'ReversalRequest' })

export type ReversalRequest = typeof ReversalRequestSchema.infer

export const StoredValueRequestSchema = type({
  SaleData: SaleDataSchema.describe('Data related to the Sale System.'),
  StoredValueData: type(StoredValueDataSchema)
    .array()
    .describe('Data related to the stored value card.'),
})
  .describe(
    'It conveys Information related to the Stored Value transaction to process.\nContent of the Stored Value Request message.',
  )
  .configure({ ref: 'StoredValueRequest' })

export type StoredValueRequest = typeof StoredValueRequestSchema.infer

export const TransactionStatusRequestSchema = type({
  'MessageReference?': MessageReferenceSchema.describe(
    'Identification of a previous POI transaction.\nPresent if it contains any data.',
  ),
  'ReceiptReprintFlag?': type('boolean').describe(
    'Request to reprint the POI receipt(s). Allows reprinting a receipt with a `TransactionStatus` message',
  ),
  'DocumentQualifier?': type(DocumentQualifierSchema)
    .array()
    .describe(
      'Qualification of the document to print to the Cashier or the Customer. Allows the manager of the printer, Sale or POI Terminal, to send the information to a particular physical printer or to use the paper type accordingly.\nPossible values:\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Journal**\n* **SaleReceipt**\n* **Voucher**',
    ),
})
  .describe(
    'Content of the TransactionStatus Request message.\nIt conveys Information requested for status of the last or current Payment, Loyalty or Reversal transaction.',
  )
  .configure({ ref: 'TransactionStatusRequest' })

export type TransactionStatusRequest = typeof TransactionStatusRequestSchema.infer

export const SaleToPOIRequestSchema = type({
  MessageHeader: MessageHeaderSchema,
  'AbortRequest?': AbortRequestSchema.describe('Content of the Abort Request message.'),
  'BalanceInquiryRequest?': BalanceInquiryRequestSchema.describe(
    'Content of the Balance Inquiry Request message.',
  ),
  'CardAcquisitionRequest?': CardAcquisitionRequestSchema.describe(
    'Content of the Card Acquisition Request message.',
  ),
  'AdminRequest?': AdminRequestSchema.describe('Content of the Admin Request message.'),
  'DiagnosisRequest?': DiagnosisRequestSchema.describe('Content of the Diagnosis Request message.'),
  'DisplayRequest?': DisplayRequestSchema.describe('Content of the Display Request message.'),
  'EnableServiceRequest?': EnableServiceRequestSchema.describe(
    'Content of the Enable Service Request message.',
  ),
  'EventNotification?': EventNotificationSchema.describe(
    'Content of the EventNotification message.',
  ),
  'GetTotalsRequest?': GetTotalsRequestSchema.describe(
    'Content of the Get Totals Request message.',
  ),
  'InputRequest?': InputRequestSchema.describe('Content of the Input Request message.'),
  'InputUpdate?': InputUpdateSchema.describe('Content of the Input Update message.'),
  'LoginRequest?': LoginRequestSchema.describe('Content of the Login Request message.'),
  'LogoutRequest?': LogoutRequestSchema.describe('Content of the Logout Request message.'),
  'PaymentRequest?': PaymentRequestSchema.describe('Content of the Payment Request message.'),
  'PrintRequest?': PrintRequestSchema.describe('Content of the Print Request message.'),
  'CardReaderAPDURequest?': CardReaderAPDURequestSchema.describe(
    'Content of the Card Reader APDU Request message.',
  ),
  'ReconciliationRequest?': ReconciliationRequestSchema.describe(
    'Content of the Reconciliation Request message.',
  ),
  'ReversalRequest?': ReversalRequestSchema.describe('Content of the Reversal Request message.'),
  'StoredValueRequest?': StoredValueRequestSchema.describe(
    'Content of the Stored Value Request message.',
  ),
  'TransactionStatusRequest?': TransactionStatusRequestSchema.describe(
    'Content of the TransactionStatus Request message.',
  ),
})
  .describe(
    'The SaleToPOIRequest message pair is a container for the request message content. It contains a MessageHeader and a message body.',
  )
  .configure({ ref: 'SaleToPOIRequest' })

export type SaleToPOIRequest = typeof SaleToPOIRequestSchema.infer

export const TerminalAPIRequestSchema = type({ SaleToPOIRequest: SaleToPOIRequestSchema })
  .describe('The request payload of the Adyen Terminal API.')
  .configure({ ref: 'TerminalAPIRequest' })

export type TerminalAPIRequest = typeof TerminalAPIRequestSchema.infer

export const PaymentAccountStatusSchema = type({
  'PaymentInstrumentData?': PaymentInstrumentDataSchema,
  'CurrentBalance?': type('number >= 0 & number <= 99999999.999999').describe(
    'Balance of an account after processing of the transaction.',
  ),
  'Currency?': type('string')
    .and(/^[A-Z]{3,3}$/)
    .describe('Currency of a monetary amount.'),
  'PaymentAcquirerData?': PaymentAcquirerDataSchema,
}).configure({ ref: 'PaymentAccountStatus' })

export type PaymentAccountStatus = typeof PaymentAccountStatusSchema.infer

export const BalanceInquiryResponseSchema = type({
  Response: ResponseSchema.describe('Result of a message request processing.'),
  'PaymentAccountStatus?': PaymentAccountStatusSchema.describe(
    'Data related to the result of a Balance Inquiry request.\nIf BalanceInquiryRequest. PaymentAccount present.',
  ),
  'PaymentReceipt?': type(PaymentReceiptSchema).array(),
})
  .describe(
    'Content of the Balance Inquiry Response message.\nIt conveys the balance and the identification of the associated payment, loyalty or stored value account.',
  )
  .configure({ ref: 'BalanceInquiryResponse' })

export type BalanceInquiryResponse = typeof BalanceInquiryResponseSchema.infer

export const CardAcquisitionResponseSchema = type({
  Response: ResponseSchema.describe('Result of a message request processing.'),
  SaleData: SaleDataSchema.describe('Data related to the Sale System.'),
  POIData: POIDataSchema.describe('Data related to the POI System.'),
  'PaymentBrand?': type(
    type('string')
      .and(/^.+$/)
      .describe(
        'Type of payment card.\nBrands available for payment by the card and not chosen by the Customer.',
      ),
  )
    .array()
    .describe(
      'Type of payment card.\nBrands available for payment by the card and not chosen by the Customer.',
    ),
  'PaymentInstrumentData?': PaymentInstrumentDataSchema.describe(
    'Data related to the instrument of payment for the transaction.\nIf this type of payment card is configured to send information if the CardAcquisition response.',
  ),
  'LoyaltyAccount?': type(LoyaltyAccountSchema)
    .array()
    .describe('Data related to the loyalty System.'),
})
  .describe(
    'It conveys Information related to the payment and loyalty cards read and processed by the POI System and entered by the Customer.\nContent of the Card Acquisition Response message.',
  )
  .configure({ ref: 'CardAcquisitionResponse' })

export type CardAcquisitionResponse = typeof CardAcquisitionResponseSchema.infer

export const AdminResponseSchema = type({
  Response: ResponseSchema.describe('Result of a message request processing.'),
})
  .describe(
    'It conveys the result of the Custom Admin.\nContent of the Custom Admin Response message.',
  )
  .configure({ ref: 'AdminResponse' })

export type AdminResponse = typeof AdminResponseSchema.infer

export const HostStatusSchema = type({
  AcquirerID: type('string')
    .and(/^[0-9]*$/)
    .describe('Identification of the Acquirer.'),
  'IsReachableFlag?': type('boolean').describe('Indicate if a Host is reachable.'),
})
  .describe('Indicate the reachability of the host by the POI Terminal.\nState of a Host.')
  .configure({ ref: 'HostStatus' })

export type HostStatus = typeof HostStatusSchema.infer

export const DiagnosisResponseSchema = type({
  Response: ResponseSchema.describe('Result of a message request processing.'),
  'POIStatus?': POIStatusSchema.describe(
    'State of a POI Terminal.\nIf `Response.Result` is Success.',
  ),
  'HostStatus?': type(HostStatusSchema).array().describe('State of a Host.'),
})
  .describe(
    'It conveys the result of the requested diagnosis and a possible message to display on a logical device.\nContent of the Diagnosis Response message.',
  )
  .configure({ ref: 'DiagnosisResponse' })

export type DiagnosisResponse = typeof DiagnosisResponseSchema.infer

export const OutputResultSchema = type({
  Device: DeviceSchema.describe(
    'Logical device located on a Sale Terminal or a POI Terminal, in term of class of information to output (display, print or store), or input (keyboard) for the Cashier or the Customer.\nCopy.\nPossible values:\n* **CashierDisplay**\n* **CashierInput**\n* **CustomerDisplay**\n* **CustomerInput**',
  ),
  InfoQualify: InfoQualifySchema.describe(
    'Qualification of the information to sent to an output logical device, to display or print to the Cashier or the Customer.\nCopy.\nPossible values:\n* **CustomerAssistance**\n* **Display**\n* **Document**\n* **Error**\n* **Input**\n* **POIReplication**\n* **Receipt**\n* **Sound**\n* **Status**\n* **Voucher**',
  ),
  Response: ResponseSchema.describe('Result of a message request processing.'),
})
  .describe(
    'In the message response, it contains the result of the output, if required in the message request.\nInformation related to the result the output (display, print, input).',
  )
  .configure({ ref: 'OutputResult' })

export type OutputResult = typeof OutputResultSchema.infer

export const DisplayResponseSchema = type({
  OutputResult: type(OutputResultSchema)
    .array()
    .describe(
      'Information related to the result the output (display, print, input).\nOne per DisplayOutput item of the request, and in the same order.',
    ),
})
  .describe(
    'It conveys the result of the display, parallel to the message request, except if response not required and absent.\nContent of the Display Response message.',
  )
  .configure({ ref: 'DisplayResponse' })

export type DisplayResponse = typeof DisplayResponseSchema.infer

export const EnableServiceResponseSchema = type({
  Response: ResponseSchema.describe('Result of a message request processing.'),
})
  .describe(
    'It conveys the result of the Enable Service processing.\nContent of the Enable Service Response message.',
  )
  .configure({ ref: 'EnableServiceResponse' })

export type EnableServiceResponse = typeof EnableServiceResponseSchema.infer

export const PaymentTotalsSchema = type({
  TransactionType: TransactionTypeSchema.describe(
    'Type of transaction for which totals are grouped.\nDebit, Credit, ReverseDebit, ReverseCredit, OneTimeReservation, CompletedDeffered, FirstReservation, UpdateReservation, CompletedReservation, CashAdvance.\nPossible values:\n* **Award**\n* **CashAdvance**\n* **CompletedDeffered**\n* **CompletedReservation**\n* **Credit**\n* **Debit**\n* **Declined**\n* **Failed**\n* **FirstReservation**\n* **IssuerInstalment**\n* **OneTimeReservation**\n* **Rebate**\n* **Redemption**\n* **ReverseAward**\n* **ReverseCredit**\n* **ReverseDebit**\n* **ReverseRebate**\n* **ReverseRedemption**\n* **UpdateReservation**',
  ),
  TransactionCount: type('number.integer').describe(
    'Number of processed transaction during the period.',
  ),
  TransactionAmount: type('number >= 0 & number <= 99999999.999999').describe(
    'Sum of amount of processed transaction during the period.',
  ),
})
  .describe('Totals of the payment transaction during the reconciliation period.')
  .configure({ ref: 'PaymentTotals' })

export type PaymentTotals = typeof PaymentTotalsSchema.infer

export const TransactionTotalsSchema = type({
  PaymentInstrumentType: PaymentInstrumentTypeSchema.describe(
    'Type of payment instrument.\nPossible values:\n* **Card**\n* **Cash**\n* **Check**\n* **Mobile**\n* **StoredValue**',
  ),
  'AcquirerID?': type('string')
    .and(/^[0-9]*$/)
    .describe('Identification of the Acquirer.'),
  'HostReconciliationID?': type('string')
    .and(/^.+$/)
    .describe('Identifier of a reconciliation period with a payment or loyalty host.'),
  'CardBrand?': type('string')
    .and(/^.+$/)
    .describe(
      'Type of payment or loyalty card.\nIf configured to present totals per card brand, and Response.Result is Success.',
    ),
  'POIID?': type('string')
    .and(/^.+$/)
    .describe(
      'Identification of a POI System or a POI Terminal for the Sale to POI protocol.\nSent if requested in the message request.',
    ),
  'SaleID?': type('string')
    .and(/^.+$/)
    .describe(
      'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.\nSent if requested in the message request.',
    ),
  'OperatorID?': type('string')
    .and(/^.+$/)
    .describe(
      'Identification of the Cashier or Operator.\nSent if requested in the message request.',
    ),
  'ShiftNumber?': type('string')
    .and(/^.+$/)
    .describe('Shift number.\nSent if requested in the message request.'),
  'TotalsGroupID?': type('string')
    .and(/^.{1,16}$/)
    .describe(
      'Identification of a group of transaction on a POI Terminal, having the same Sale features.\nSent if requested in the message request.',
    ),
  'PaymentCurrency?': type('string')
    .and(/^[A-Z]{3,3}$/)
    .describe('Currency of a monetary amount.'),
  'PaymentTotals?': type(PaymentTotalsSchema)
    .array()
    .describe(
      'Totals of the payment transaction during the reconciliation period.\nIf both `TransactionCount` and `TransactionAmount` are not equal to zero.',
    ),
})
  .describe(
    'If Result is Success, contains all the totals, classified as required by the Sale in the message request. At least, transaction totals are provided per Acquirer, Acquirer Settlement, and Card Brand.\nResult of the Sale to POI Reconciliation processing.',
  )
  .configure({ ref: 'TransactionTotals' })

export type TransactionTotals = typeof TransactionTotalsSchema.infer

export const GetTotalsResponseSchema = type({
  Response: ResponseSchema.describe('Result of a message request processing.'),
  POIReconciliationID: type('string')
    .and(/^[0-9]*$/)
    .describe('Identification of the reconciliation period between Sale and POI.'),
  'TransactionTotals?': type(TransactionTotalsSchema)
    .array()
    .describe(
      'Result of the Sale to POI Reconciliation processing.\nIf `Response.Result` is Success.',
    ),
})
  .describe(
    'Content of the Reconciliation Response message.\nIt conveys Information related to the Reconciliation transaction processed by the POI System.',
  )
  .configure({ ref: 'GetTotalsResponse' })

export type GetTotalsResponse = typeof GetTotalsResponseSchema.infer

export const InputSchema = type({
  InputCommand: InputCommandSchema.describe(
    'Type of requested input. Can be: **GetConfirmation**, **TextString**, **DigitString**, **DecimalString** or **GetMenuEntry**.\nPossible values:\n* **DecimalString**\n* **DigitString**\n* **GetAnyKey**\n* **GetConfirmation**\n* **GetFunctionKey**\n* **GetMenuEntry**\n* **Password**\n* **SiteManager**\n* **TextString**',
  ),
  'ConfirmedFlag?': type('boolean').describe(
    'Indicates te response of the user from the `GetConfirmation` input command.',
  ),
  'FunctionKey?': type('string')
    .and(/^[0-9]*$/)
    .describe(
      'The number of the function key which is typed by the Customer on the POI or the Cashier on the Sale Terminal.',
    ),
  'TextInput?': type('string').describe(
    'The text typed by the Customer on the POI or by the Cashier on the Sale Terminal.',
  ),
  'DigitInput?': type('string')
    .and(/^[0-9]*$/)
    .describe(
      'The digits typed by the Customer on the POI or by the Cashier on the Sale Terminal.',
    ),
  'Password?': type('string').describe(
    'The text password typed by the Customer on the POI or by the Cashier on the Sale Terminal.',
  ),
  'MenuEntryNumber?': type(
    type('number.integer').describe(
      'The index of the menu item (from 1 to n) which is selected by the Cashier on the Sale Terminal. The value -1 indicates that the immediate upper level of the menu is requested. The value 0 indicates that the root of the menu is requested.',
    ),
  )
    .array()
    .describe(
      'The index of the menu item (from 1 to n) which is selected by the Cashier on the Sale Terminal. The value -1 indicates that the immediate upper level of the menu is requested. The value 0 indicates that the root of the menu is requested.',
    ),
}).configure({ ref: 'Input' })

export type Input = typeof InputSchema.infer

export const InputResultSchema = type({
  Device: DeviceSchema.describe(
    'Logical device located on a Sale Terminal or a POI Terminal, in terms of class of information to output (display, print or store), or input (keyboard) for the Cashier or the Customer.\nPossible values:\n* **CashierDisplay**\n* **CashierInput**\n* **CustomerDisplay**\n* **CustomerInput**',
  ),
  InfoQualify: InfoQualifySchema.describe(
    'Qualification of the information to send to an output logical device, to display or print to the Cashier or the Customer.\nPossible values:\n* **CustomerAssistance**\n* **Display**\n* **Document**\n* **Error**\n* **Input**\n* **POIReplication**\n* **Receipt**\n* **Sound**\n* **Status**\n* **Voucher**',
  ),
  Response: ResponseSchema,
  'Input?': InputSchema.describe('Data entered by the user, related to the input command.'),
}).configure({ ref: 'InputResult' })

export type InputResult = typeof InputResultSchema.infer

export const InputResponseSchema = type({
  'OutputResult?': OutputResultSchema.describe(
    'Information related to the result the output (display, print, input).\nIf DisplayOutput present in the request.',
  ),
  InputResult: InputResultSchema.describe('Contains the result and the content of the input.'),
})
  .describe(
    'It conveys the result of the input or the result of the outputs, parallel to the message request, except if response not required and absent.\nContent of the Input Response message.',
  )
  .configure({ ref: 'InputResponse' })

export type InputResponse = typeof InputResponseSchema.infer

export const LoginResponseSchema = type({
  Response: ResponseSchema.describe('Result of a message request processing.'),
  'POISystemData?': POISystemDataSchema.describe(
    'Information related to the POI System.\nReturned if the response result is Success.',
  ),
  'TokenRequestStatus?': type('boolean').describe(
    'If token is managed by the POI, the status of the token request.',
  ),
})
  .describe(
    'It conveys Information related to the Login to process.\nContent of the Login Response message.',
  )
  .configure({ ref: 'LoginResponse' })

export type LoginResponse = typeof LoginResponseSchema.infer

export const LogoutResponseSchema = type({
  Response: ResponseSchema.describe('Result of a message request processing.'),
})
  .describe('It conveys the result of the Logout.\nContent of the Logout Response message.')
  .configure({ ref: 'LogoutResponse' })

export type LogoutResponse = typeof LogoutResponseSchema.infer

export const LoyaltyResponseSchema = type({
  Response: ResponseSchema.describe('Result of a message request processing.'),
  SaleData: SaleDataSchema.describe('Data related to the Sale System.'),
  POIData: POIDataSchema.describe('Data related to the POI System.'),
  'LoyaltyResult?': type(LoyaltyResultSchema)
    .array()
    .describe(
      'Data related to the result of a processed loyalty transaction.\nIf loyalty account identified.',
    ),
  'PaymentReceipt?': type(PaymentReceiptSchema).array(),
})
  .describe(
    'It conveys Information related to the Loyalty transaction processed by the POI System.\nContent of the Loyalty Response message.',
  )
  .configure({ ref: 'LoyaltyResponse' })

export type LoyaltyResponse = typeof LoyaltyResponseSchema.infer

export const PaymentResponseSchema = type({
  Response: ResponseSchema.describe('Result of a message request processing.'),
  SaleData: SaleDataSchema.describe('Data related to the Sale System.\nCopy.'),
  POIData: POIDataSchema.describe('Data related to the POI System.'),
  'PaymentResult?': PaymentResultSchema.describe(
    'Data related to the result of a processed payment transaction.\nIf one data element is present.',
  ),
  'LoyaltyResult?': type(LoyaltyResultSchema)
    .array()
    .describe(
      'Data related to the result of a processed loyalty transaction.\nLoyalty cards used with the payment transaction.',
    ),
  'PaymentReceipt?': type(PaymentReceiptSchema)
    .array()
    .describe(
      'Customer or Merchant payment receipt. If the payment receipts are printed by the Sale system and the POI or the Sale does not implement the Print exchange (Basic profile).',
    ),
})
  .describe(
    'It conveys Information related to the Payment transaction processed by the POI System.\nContent of the Payment Response message.',
  )
  .configure({ ref: 'PaymentResponse' })

export type PaymentResponse = typeof PaymentResponseSchema.infer

export const PrintResponseSchema = type({
  DocumentQualifier: DocumentQualifierSchema.describe(
    'Qualification of the document to print to the Cashier or the Customer. Allows the manager of the printer, Sale or POI Terminal, to send information to a physical printer or to use the paper type accordingly.\nPossible values:\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Journal**\n* **SaleReceipt**\n* **Voucher**',
  ),
  Response: ResponseSchema.describe('Result of a message request processing.'),
})
  .describe(
    'It conveys the result of the print, parallel to the message request, except if response not required and absent.\nContent of the Print Response message.',
  )
  .configure({ ref: 'PrintResponse' })

export type PrintResponse = typeof PrintResponseSchema.infer

export const CardReaderAPDUResponseSchema = type({
  Response: ResponseSchema.describe('Result of a message request processing.'),
  'APDUData?': type('string').and(/^.+$/).describe('Data field of the APDU command (Lc + Data).'),
  CardStatusWords: type('string')
    .and(/^.{2,2}$/)
    .describe('Status of a smartcard response to a command (SW1-SW2).'),
})
  .describe(
    'Content of the Card Reader APDU Response message.\nIt contains the result of the requested service, APDU response sent by the chip of the card in response to the APDU request.',
  )
  .configure({ ref: 'CardReaderAPDUResponse' })

export type CardReaderAPDUResponse = typeof CardReaderAPDUResponseSchema.infer

export const ReconciliationResponseSchema = type({
  Response: ResponseSchema.describe('Result of a message request processing.'),
  ReconciliationType: ReconciliationTypeSchema.describe(
    'Type of Reconciliation requested by the Sale to the POI.\nPossible values:\n* **AcquirerReconciliation**\n* **AcquirerSynchronisation**\n* **PreviousReconciliation**\n* **SaleReconciliation**',
  ),
  'POIReconciliationID?': type('string')
    .and(/^[0-9]*$/)
    .describe(
      'Identification of the reconciliation period between Sale and POI.\nAbsent if ReconciliationType is `AcquirerReconciliation`.',
    ),
  'TransactionTotals?': type(TransactionTotalsSchema)
    .array()
    .describe(
      'Result of the Sale to POI Reconciliation processing.\nIf `Response.Result` is Success.',
    ),
})
  .describe(
    'It conveys Information related to the Reconciliation transaction processed by the POI System.\nContent of the Reconciliation Response message.',
  )
  .configure({ ref: 'ReconciliationResponse' })

export type ReconciliationResponse = typeof ReconciliationResponseSchema.infer

export const ReversalResponseSchema = type({
  Response: ResponseSchema.describe('Result of a message request processing.'),
  'POIData?': POIDataSchema.describe('Data related to the POI System.\nIf Result is Success.'),
  'OriginalPOITransaction?': OriginalPOITransactionSchema,
  'ReversedAmount?': type('number >= 0 & number <= 99999999.999999').describe(
    'Amount of the payment or loyalty to reverse.\nCopy.',
  ),
  'PaymentReceipt?': type(PaymentReceiptSchema).array(),
})
  .describe(
    'It conveys Information related to the reversal processed by the POI System.\nContent of the Reversal Response message.',
  )
  .configure({ ref: 'ReversalResponse' })

export type ReversalResponse = typeof ReversalResponseSchema.infer

export const StoredValueResponseSchema = type({
  Response: ResponseSchema.describe('Result of a message request processing.'),
  SaleData: SaleDataSchema.describe('Data related to the Sale System.'),
  POIData: POIDataSchema.describe('Data related to the POI System.'),
  'StoredValueResult?': type(StoredValueResultSchema)
    .array()
    .describe(
      'Result of loading/reloading a stored value card.\nIf StoredValueResponse.Result is Success or Partial, one entry per StoredValueRequest.StoredValueData loaded or activated.',
    ),
  'PaymentReceipt?': type(PaymentReceiptSchema).array(),
})
  .describe(
    'It conveys Information related to the Stored Value transaction processed by the POI System.\nContent of the Stored Value Response message.',
  )
  .configure({ ref: 'StoredValueResponse' })

export type StoredValueResponse = typeof StoredValueResponseSchema.infer

export const RepeatedResponseMessageBodySchema = type({
  'LoyaltyResponse?': LoyaltyResponseSchema,
  'PaymentResponse?': PaymentResponseSchema,
  'ReversalResponse?': ReversalResponseSchema,
  'StoredValueResponse?': StoredValueResponseSchema,
  'CardAcquisitionResponse?': CardAcquisitionResponseSchema,
  'CardReaderAPDUResponse?': CardReaderAPDUResponseSchema,
}).configure({ ref: 'RepeatedResponseMessageBody' })

export type RepeatedResponseMessageBody = typeof RepeatedResponseMessageBodySchema.infer

export const RepeatedMessageResponseSchema = type({
  MessageHeader: MessageHeaderSchema,
  RepeatedResponseMessageBody: RepeatedResponseMessageBodySchema,
}).configure({ ref: 'RepeatedMessageResponse' })

export type RepeatedMessageResponse = typeof RepeatedMessageResponseSchema.infer

export const TransactionStatusResponseSchema = type({
  Response: ResponseSchema.describe('Result of a message request processing.'),
  'MessageReference?': MessageReferenceSchema.describe(
    'Identification of a previous POI transaction.\nIf `Response.Result` is Success.',
  ),
  'RepeatedMessageResponse?': RepeatedMessageResponseSchema.describe(
    'Content of the requested Message Response.\nIf Result is Success (process completed).',
  ),
})
  .describe(
    'Content of the TransactionStatus Response message.\nIt conveys Information related to the status of the last or current Payment, Loyalty or Reversal transaction.',
  )
  .configure({ ref: 'TransactionStatusResponse' })

export type TransactionStatusResponse = typeof TransactionStatusResponseSchema.infer

export const SaleToPOIResponseSchema = type({
  MessageHeader: MessageHeaderSchema,
  'BalanceInquiryResponse?': BalanceInquiryResponseSchema.describe(
    'Content of the Balance Inquiry Response message.',
  ),
  'CardAcquisitionResponse?': CardAcquisitionResponseSchema.describe(
    'Content of the Card Acquisition Response message.',
  ),
  'AdminResponse?': AdminResponseSchema.describe('Content of the Admin Response message.'),
  'DiagnosisResponse?': DiagnosisResponseSchema.describe(
    'Content of the Diagnosis Response message.',
  ),
  'DisplayResponse?': DisplayResponseSchema.describe('Content of the Display Response message.'),
  'EnableServiceResponse?': EnableServiceResponseSchema.describe(
    'Content of the Enable Service Response message.',
  ),
  'GetTotalsResponse?': GetTotalsResponseSchema.describe(
    'Content of the Get Totals Response message.',
  ),
  'InputResponse?': InputResponseSchema.describe('Content of the Input Response message.'),
  'LoginResponse?': LoginResponseSchema.describe('Content of the Login Response message.'),
  'LogoutResponse?': LogoutResponseSchema.describe('Content of the Logout Response message.'),
  'LoyaltyResponse?': LoyaltyResponseSchema.describe('Content of the Loyalty Response message.'),
  'PaymentResponse?': PaymentResponseSchema.describe('Content of the Payment Response message.'),
  'PrintResponse?': PrintResponseSchema.describe('Content of the Print Response message.'),
  'CardReaderAPDUResponse?': CardReaderAPDUResponseSchema.describe(
    'Content of the Card Reader APDU Response message.',
  ),
  'ReconciliationResponse?': ReconciliationResponseSchema.describe(
    'Content of the Reconciliation Response message.',
  ),
  'ReversalResponse?': ReversalResponseSchema.describe('Content of the Reversal Response message.'),
  'StoredValueResponse?': StoredValueResponseSchema.describe(
    'Content of the Stored Value Response message.',
  ),
  'TransactionStatusResponse?': TransactionStatusResponseSchema.describe(
    'Content of the TransactionStatus Response message.',
  ),
})
  .describe(
    'The SaleToPOIResponse message pair is a container for the response message content. It contains a MessageHeader and a message body.',
  )
  .configure({ ref: 'SaleToPOIResponse' })

export type SaleToPOIResponse = typeof SaleToPOIResponseSchema.infer

export const TerminalAPIResponseSchema = type({ SaleToPOIResponse: SaleToPOIResponseSchema })
  .describe('The response payload of the Adyen Terminal API.')
  .configure({ ref: 'TerminalAPIResponse' })

export type TerminalAPIResponse = typeof TerminalAPIResponseSchema.infer

export const SecurityTrailerSchema = type({
  AdyenCryptoVersion: 'number.integer',
  KeyIdentifier: type('string').and(/^.+$/),
  KeyVersion: 'number.integer',
  Nonce: type('string').and(/^.+$/),
  Hmac: type('string').and(/^.+$/),
})
  .describe(
    'It contains information related to the security of the message.\nSecurityTrailer as used by Adyen.',
  )
  .configure({ ref: 'SecurityTrailer' })

export type SecurityTrailer = typeof SecurityTrailerSchema.infer

export const AbortResponseSchema = type({})
  .describe(
    'A successful `AbortRequest` returns a response with a **200 OK** HTTP status code and no body.',
  )
  .configure({ ref: 'AbortResponse' })

export type AbortResponse = typeof AbortResponseSchema.infer

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
