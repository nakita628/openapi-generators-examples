import * as v from 'valibot'

export const TokenRequestedTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['Transaction', 'Customer']),
    v.description(
      'Type of token replacing the PAN of a payment card to identify the payment mean of the customer. It allows, for a merchant, to use a token for a transaction only or for a longer period.\nPossible values:\n* **Transaction**\n* **Customer**',
    ),
  ),
  v.metadata({ ref: 'TokenRequestedType' }),
)

export type TokenRequestedType = v.InferOutput<typeof TokenRequestedTypeSchema>

export const CustomerOrderReqSchema = v.pipe(
  v.pipe(
    v.array(v.picklist(['Open', 'Closed', 'Both'])),
    v.description(
      'List of customer order open, closed or both to be sent in the response messages.\nPossible values:\n* **Both**\n* **Closed**\n* **Open**',
    ),
  ),
  v.metadata({ ref: 'CustomerOrderReq' }),
)

export type CustomerOrderReq = v.InferOutput<typeof CustomerOrderReqSchema>

export const TrackFormatSchema = v.pipe(
  v.pipe(
    v.picklist(['ISO', 'JIS-I', 'JIS-II', 'AAMVA', 'CMC-7', 'E-13B']),
    v.description(
      'Magnetic track or magnetic ink characters line.\nPossible values:\n* **ISO**\n* **JIS-I**\n* **JIS-II**\n* **AAMVA**\n* **CMC-7**\n* **E-13B**',
    ),
  ),
  v.metadata({ ref: 'TrackFormat' }),
)

export type TrackFormat = v.InferOutput<typeof TrackFormatSchema>

export const EntryModeSchema = v.pipe(
  v.array(
    v.picklist([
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
  ),
  v.metadata({ ref: 'EntryMode' }),
)

export type EntryMode = v.InferOutput<typeof EntryModeSchema>

export const ResultSchema = v.pipe(
  v.pipe(
    v.picklist(['Success', 'Failure', 'Partial']),
    v.description('\nPossible values:\n* **Success**\n* **Failure**\n* **Partial**'),
  ),
  v.metadata({ ref: 'Result' }),
)

export type Result = v.InferOutput<typeof ResultSchema>

export const ErrorConditionSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      '\nPossible values:\n* **Aborted**\n* **Busy**\n* **Cancel**\n* **DeviceOut**\n* **InsertedCard**\n* **InProgress**\n* **LoggedOut**\n* **MessageFormat**\n* **NotAllowed**\n* **NotFound**\n* **PaymentRestriction**\n* **Refusal**\n* **UnavailableDevice**\n* **UnavailableService**\n* **InvalidCard**\n* **UnreachableHost**\n* **WrongPIN**',
    ),
  ),
  v.metadata({ ref: 'ErrorCondition' }),
)

export type ErrorCondition = v.InferOutput<typeof ErrorConditionSchema>

export const GlobalStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['OK', 'Busy', 'Maintenance', 'Unreachable']),
    v.description('\nPossible values:\n* **OK**\n* **Busy**\n* **Maintenance**\n* **Unreachable**'),
  ),
  v.metadata({ ref: 'GlobalStatus' }),
)

export type GlobalStatus = v.InferOutput<typeof GlobalStatusSchema>

export const PrinterStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['OK', 'PaperLow', 'NoPaper', 'PaperJam', 'OutOfOrder']),
    v.description(
      'Indicates if the printer is working and usable.\nPossible values:\n* **OK**\n* **PaperLow**\n* **NoPaper**\n* **PaperJam**\n* **OutOfOrder**',
    ),
  ),
  v.metadata({ ref: 'PrinterStatus' }),
)

export type PrinterStatus = v.InferOutput<typeof PrinterStatusSchema>

export const DeviceSchema = v.pipe(
  v.pipe(
    v.picklist(['CashierDisplay', 'CustomerDisplay', 'CashierInput', 'CustomerInput']),
    v.description(
      '\nPossible values:\n* **CashierDisplay**\n* **CustomerDisplay**\n* **CashierInput**\n* **CustomerInput**',
    ),
  ),
  v.metadata({ ref: 'Device' }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const InfoQualifySchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      '\nPossible values:\n* **Status**\n* **Error**\n* **Display**\n* **Sound**\n* **Input**\n* **POIReplication**\n* **CustomerAssistance**\n* **Receipt**\n* **Document**\n* **Voucher**',
    ),
  ),
  v.metadata({ ref: 'InfoQualify' }),
)

export type InfoQualify = v.InferOutput<typeof InfoQualifySchema>

export const OutputFormatSchema = v.pipe(
  v.pipe(
    v.picklist(['MessageRef', 'Text', 'XHTML', 'BarCode']),
    v.description(
      'Format of the content to display or print. Display or print device function.\nPossible values:\n* **MessageRef**\n* **Text**\n* **XHTML**\n* **BarCode**',
    ),
  ),
  v.metadata({ ref: 'OutputFormat' }),
)

export type OutputFormat = v.InferOutput<typeof OutputFormatSchema>

export const CharacterWidthSchema = v.pipe(
  v.pipe(
    v.picklist(['SingleWidth', 'DoubleWidth']),
    v.description('\nPossible values:\n* **SingleWidth**\n* **DoubleWidth**'),
  ),
  v.metadata({ ref: 'CharacterWidth' }),
)

export type CharacterWidth = v.InferOutput<typeof CharacterWidthSchema>

export const CharacterHeightSchema = v.pipe(
  v.pipe(
    v.picklist(['SingleHeight', 'DoubleHeight', 'HalfHeight']),
    v.description('\nPossible values:\n* **SingleHeight**\n* **DoubleHeight**\n* **HalfHeight**'),
  ),
  v.metadata({ ref: 'CharacterHeight' }),
)

export type CharacterHeight = v.InferOutput<typeof CharacterHeightSchema>

export const CharacterStyleSchema = v.pipe(
  v.pipe(
    v.picklist(['Normal', 'Bold', 'Italic', 'Underline']),
    v.description('\nPossible values:\n* **Normal**\n* **Bold**\n* **Italic**\n* **Underline**'),
  ),
  v.metadata({ ref: 'CharacterStyle' }),
)

export type CharacterStyle = v.InferOutput<typeof CharacterStyleSchema>

export const AlignmentSchema = v.pipe(
  v.pipe(
    v.picklist(['Left', 'Right', 'Centred', 'Justified']),
    v.description('\nPossible values:\n* **Left**\n* **Right**\n* **Centred**\n* **Justified**'),
  ),
  v.metadata({ ref: 'Alignment' }),
)

export type Alignment = v.InferOutput<typeof AlignmentSchema>

export const MenuEntryTagSchema = v.pipe(
  v.pipe(
    v.picklist(['Selectable', 'NonSelectable', 'SubMenu', 'NonSelectableSubMenu']),
    v.description(
      'Characteristics related to the selection of a menu entry.\nPossible values:\n* **Selectable**\n* **NonSelectable**\n* **SubMenu**\n* **NonSelectableSubMenu**',
    ),
  ),
  v.metadata({ ref: 'MenuEntryTag' }),
)

export type MenuEntryTag = v.InferOutput<typeof MenuEntryTagSchema>

export const TransactionActionSchema = v.pipe(
  v.pipe(
    v.picklist(['StartTransaction', 'AbortTransaction']),
    v.description(
      'Action to realise on a transaction. In an `EnableService` request message:\n  - Starts a transaction by a swipe-ahead mechanism, with the services which are enabled.\n  - Aborts a swipe-ahead transaction or started by a `CardAcquisition`, and not followed by a service request from the Sale System to complete the transaction.\nPossible values:\n* **StartTransaction**\n* **AbortTransaction**',
    ),
  ),
  v.metadata({ ref: 'TransactionAction' }),
)

export type TransactionAction = v.InferOutput<typeof TransactionActionSchema>

export const ServicesEnabledSchema = v.pipe(
  v.pipe(
    v.array(v.picklist(['CardAcquisition', 'Payment', 'Loyalty'])),
    v.description(
      'Services which are enabled before the start-up of a transaction.\nMandatory if `TransactionAction` is `StartTransaction`, absent if not.\nPossible values:\n* **CardAcquisition**\n* **Loyalty**\n* **Payment**',
    ),
  ),
  v.metadata({ ref: 'ServicesEnabled' }),
)

export type ServicesEnabled = v.InferOutput<typeof ServicesEnabledSchema>

export const PaymentTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      '\nPossible values:\n* **Normal**\n* **Refund**\n* **OneTimeReservation**\n* **FirstReservation**\n* **UpdateReservation**\n* **Completion**\n* **CashAdvance**\n* **CashDeposit**\n* **Recurring**\n* **Instalment**\n* **IssuerInstalment**\n* **PaidOut**',
    ),
  ),
  v.metadata({ ref: 'PaymentType' }),
)

export type PaymentType = v.InferOutput<typeof PaymentTypeSchema>

export const PaymentInstrumentTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['Card', 'Check', 'Mobile', 'StoredValue', 'Cash']),
    v.description(
      '\nPossible values:\n* **Card**\n* **Check**\n* **Mobile**\n* **StoredValue**\n* **Cash**',
    ),
  ),
  v.metadata({ ref: 'PaymentInstrumentType' }),
)

export type PaymentInstrumentType = v.InferOutput<typeof PaymentInstrumentTypeSchema>

export const TypeCodeSchema = v.pipe(
  v.pipe(
    v.picklist(['Personal', 'Company']),
    v.description('\nPossible values:\n* **Personal**\n* **Company**'),
  ),
  v.metadata({ ref: 'TypeCode' }),
)

export type TypeCode = v.InferOutput<typeof TypeCodeSchema>

export const StoredValueAccountTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['GiftCard', 'PhoneCard', 'Other']),
    v.description('\nPossible values:\n* **GiftCard**\n* **PhoneCard**\n* **Other**'),
  ),
  v.metadata({ ref: 'StoredValueAccountType' }),
)

export type StoredValueAccountType = v.InferOutput<typeof StoredValueAccountTypeSchema>

export const IdentificationTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['PAN', 'ISOTrack2', 'BarCode', 'AccountNumber', 'PhoneNumber']),
    v.description(
      '\nPossible values:\n* **PAN**\n* **ISOTrack2**\n* **BarCode**\n* **AccountNumber**\n* **PhoneNumber**',
    ),
  ),
  v.metadata({ ref: 'IdentificationType' }),
)

export type IdentificationType = v.InferOutput<typeof IdentificationTypeSchema>

export const IdentificationSupportSchema = v.pipe(
  v.pipe(
    v.picklist(['NoCard', 'LoyaltyCard', 'HybridCard', 'LinkedCard']),
    v.description(
      'Support of the loyalty account identification. Allows knowing where and how you have found the loyalty account identification.\nPossible values:\n* **NoCard**\n* **LoyaltyCard**\n* **HybridCard**\n* **LinkedCard**',
    ),
  ),
  v.metadata({ ref: 'IdentificationSupport' }),
)

export type IdentificationSupport = v.InferOutput<typeof IdentificationSupportSchema>

export const InstalmentTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['DeferredInstalments', 'EqualInstalments', 'InequalInstalments']),
    v.description(
      'Type of instalment transaction. For requesting an instalment payment transaction.\nPossible values:\n* **DeferredInstalments**\n* **EqualInstalments**\n* **InequalInstalments**',
    ),
  ),
  v.metadata({ ref: 'InstalmentType' }),
)

export type InstalmentType = v.InferOutput<typeof InstalmentTypeSchema>

export const PeriodUnitSchema = v.pipe(
  v.pipe(
    v.picklist(['Daily', 'Weekly', 'Monthly', 'Annual']),
    v.description(
      'Type of instalment transaction.\nPossible values:\n* **Daily**\n* **Weekly**\n* **Monthly**\n* **Annual**',
    ),
  ),
  v.metadata({ ref: 'PeriodUnit' }),
)

export type PeriodUnit = v.InferOutput<typeof PeriodUnitSchema>

export const LoyaltyHandlingSchema = v.pipe(
  v.pipe(
    v.picklist(['Forbidden', 'Processed', 'Allowed', 'Proposed', 'Required']),
    v.description(
      '\nPossible values:\n* **Forbidden**\n* **Processed**\n* **Allowed**\n* **Proposed**\n* **Required**',
    ),
  ),
  v.metadata({ ref: 'LoyaltyHandling' }),
)

export type LoyaltyHandling = v.InferOutput<typeof LoyaltyHandlingSchema>

export const ForceEntryModeSchema = v.pipe(
  v.array(
    v.picklist([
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
  ),
  v.metadata({ ref: 'ForceEntryMode' }),
)

export type ForceEntryMode = v.InferOutput<typeof ForceEntryModeSchema>

export const DocumentQualifierSchema = v.pipe(
  v.pipe(
    v.picklist([
      'SaleReceipt',
      'CashierReceipt',
      'CustomerReceipt',
      'Document',
      'Voucher',
      'Journal',
    ]),
    v.description(
      '\nPossible values:\n* **SaleReceipt**\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Voucher**\n* **Journal**',
    ),
  ),
  v.metadata({ ref: 'DocumentQualifier' }),
)

export type DocumentQualifier = v.InferOutput<typeof DocumentQualifierSchema>

export const AuthenticationMethodSchema = v.pipe(
  v.pipe(
    v.array(
      v.picklist([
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
    ),
    v.description(
      'Method for customer authentication. Allows the Sale System informed about customer authentication for the payment transaction.\nPossible values:\n* **Bypass**\n* **ManualVerification**\n* **MerchantAuthentication**\n* **OfflinePIN**\n* **OnlinePIN**\n* **PaperSignature**\n* **SecureCertificate**\n* **SecureNoCertificate**\n* **SecuredChannel**\n* **SignatureCapture**\n* **UnknownMethod**',
    ),
  ),
  v.metadata({ ref: 'AuthenticationMethod' }),
)

export type AuthenticationMethod = v.InferOutput<typeof AuthenticationMethodSchema>

export const StoredValueTransactionTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['Reserve', 'Activate', 'Load', 'Unload', 'Reverse', 'Duplicate']),
    v.description(
      '\nPossible values:\n* **Reserve**\n* **Activate**\n* **Load**\n* **Unload**\n* **Reverse**\n* **Duplicate**',
    ),
  ),
  v.metadata({ ref: 'StoredValueTransactionType' }),
)

export type StoredValueTransactionType = v.InferOutput<typeof StoredValueTransactionTypeSchema>

export const ReversalReasonSchema = v.pipe(
  v.pipe(
    v.picklist(['CustCancel', 'MerchantCancel', 'Malfunction', 'Unable2Compl']),
    v.description(
      'Reason of the payment or loyalty reversal.\nPossible values:\n* **CustCancel**\n* **MerchantCancel**\n* **Malfunction**\n* **Unable2Compl**',
    ),
  ),
  v.metadata({ ref: 'ReversalReason' }),
)

export type ReversalReason = v.InferOutput<typeof ReversalReasonSchema>

export const ReconciliationTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'SaleReconciliation',
      'AcquirerSynchronisation',
      'AcquirerReconciliation',
      'PreviousReconciliation',
    ]),
    v.description(
      '\nPossible values:\n* **SaleReconciliation**\n* **AcquirerSynchronisation**\n* **AcquirerReconciliation**\n* **PreviousReconciliation**',
    ),
  ),
  v.metadata({ ref: 'ReconciliationType' }),
)

export type ReconciliationType = v.InferOutput<typeof ReconciliationTypeSchema>

export const TransactionTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      '\nPossible values:\n* **Debit**\n* **Credit**\n* **ReverseDebit**\n* **ReverseCredit**\n* **OneTimeReservation**\n* **CompletedDeffered**\n* **FirstReservation**\n* **UpdateReservation**\n* **CompletedReservation**\n* **CashAdvance**\n* **IssuerInstalment**\n* **Declined**\n* **Failed**\n* **Award**\n* **ReverseAward**\n* **Redemption**\n* **ReverseRedemption**\n* **Rebate**\n* **ReverseRebate**',
    ),
  ),
  v.metadata({ ref: 'TransactionType' }),
)

export type TransactionType = v.InferOutput<typeof TransactionTypeSchema>

export const TotalDetailsSchema = v.pipe(
  v.pipe(
    v.array(v.picklist(['POIID', 'SaleID', 'OperatorID', 'ShiftNumber', 'TotalsGroupID'])),
    v.description(
      'Indicates the hierarchical structure of the reconciliation result of the Sale to POI reconciliation.\nRequired to present totals per value of element included in this cluster (POI Terminal, Sale Terminal, Cashier, Shift, TotalsGroupID).\nPossible values:\n* **OperatorID**\n* **POIID**\n* **SaleID**\n* **ShiftNumber**\n* **TotalsGroupID**',
    ),
  ),
  v.metadata({ ref: 'TotalDetails' }),
)

export type TotalDetails = v.InferOutput<typeof TotalDetailsSchema>

export const AccountTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'Default',
      'Savings',
      'Checking',
      'CreditCard',
      'Universal',
      'Investment',
      'CardTotals',
      'EpurseCard',
    ]),
    v.description(
      'Type of cardholder account used for the transaction. Allows a cardholder to select the type of account used for the transaction.\nPossible values:\n* **Default**\n* **Savings**\n* **Checking**\n* **CreditCard**\n* **Universal**\n* **Investment**\n* **CardTotals**\n* **EpurseCard**',
    ),
  ),
  v.metadata({ ref: 'AccountType' }),
)

export type AccountType = v.InferOutput<typeof AccountTypeSchema>

export const MessageCategorySchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      '\nPossible values:\n* **Abort**\n* **Admin**\n* **BalanceInquiry**\n* **CardAcquisition**\n* **Diagnosis**\n* **Display**\n* **EnableService**\n* **Event**\n* **GetTotals**\n* **Input**\n* **InputUpdate**\n* **Login**\n* **Logout**\n* **Loyalty**\n* **Payment**\n* **Print**\n* **Reconciliation**\n* **Reversal**\n* **StoredValue**\n* **TransactionStatus**\n* **None**',
    ),
  ),
  v.metadata({ ref: 'MessageCategory' }),
)

export type MessageCategory = v.InferOutput<typeof MessageCategorySchema>

export const MessageTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['Request', 'Response', 'Notification']),
    v.description('\nPossible values:\n* **Request**\n* **Response**\n* **Notification**'),
  ),
  v.metadata({ ref: 'MessageType' }),
)

export type MessageType = v.InferOutput<typeof MessageTypeSchema>

export const MessageClassSchema = v.pipe(
  v.pipe(
    v.picklist(['Service', 'Device', 'Event']),
    v.description('\nPossible values:\n* **Service**\n* **Device**\n* **Event**'),
  ),
  v.metadata({ ref: 'MessageClass' }),
)

export type MessageClass = v.InferOutput<typeof MessageClassSchema>

export const EventToNotifySchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'Event the POI notifies to the Sale System.\nPossible values:\n* **BeginMaintenance**\n* **EndMaintenance**\n* **Shutdown**\n* **Initialised**\n* **OutOfOrder**\n* **Completed**\n* **Abort**\n* **SaleWakeUp**\n* **SaleAdmin**\n* **CustomerLanguage**\n* **KeyPressed**\n* **SecurityAlarm**\n* **StopAssistance**\n* **CardInserted**\n* **CardRemoved**\n* **Reject**\n* **UseAnotherCardForPreauth**\n* **ScanBarcodeResult**',
    ),
  ),
  v.metadata({ ref: 'EventToNotify' }),
)

export type EventToNotify = v.InferOutput<typeof EventToNotifySchema>

export const InputCommandSchema = v.pipe(
  v.pipe(
    v.picklist([
      'GetAnyKey',
      'GetConfirmation',
      'SiteManager',
      'TextString',
      'DigitString',
      'DecimalString',
      'GetFunctionKey',
      'GetMenuEntry',
      'Password',
    ]),
    v.description(
      '\nPossible values:\n* **GetAnyKey**\n* **GetConfirmation**\n* **SiteManager**\n* **TextString**\n* **DigitString**\n* **DecimalString**\n* **GetFunctionKey**\n* **GetMenuEntry**\n* **Password**',
    ),
  ),
  v.metadata({ ref: 'InputCommand' }),
)

export type InputCommand = v.InferOutput<typeof InputCommandSchema>

export const ResponseModeSchema = v.pipe(
  v.pipe(
    v.picklist(['NotRequired', 'Immediate', 'PrintEnd', 'SoundEnd']),
    v.description(
      '\nPossible values:\n* **NotRequired**\n* **Immediate**\n* **PrintEnd**\n* **SoundEnd**',
    ),
  ),
  v.metadata({ ref: 'ResponseMode' }),
)

export type ResponseMode = v.InferOutput<typeof ResponseModeSchema>

export const SaleToIssuerDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StatementReference: v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('Label to print on the bank statement.'),
        ),
      }),
    ),
    v.description(
      'Sale information intended for the Issuer.\nThe POI System receives this information and sends it to the Acquirer for the Issuer without any change.',
    ),
  ),
  v.metadata({ ref: 'SaleToIssuerData' }),
)

export type SaleToIssuerData = v.InferOutput<typeof SaleToIssuerDataSchema>

export const TrackDataSchema = v.pipe(
  v.pipe(
    v.object({
      TrackNumb: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)), 2),
        v.description('Card track number.'),
      ),
      TrackFormat: v.optional(
        v.pipe(
          TrackFormatSchema,
          v.description(
            'Card track format.\nPossible values:\n* **AAMVA**\n* **CMC-7**\n* **E-13B**\n* **ISO**\n* **JIS-I**\n* **JIS-II**',
          ),
        ),
      ),
      TrackValue: v.pipe(
        v.pipe(v.string(), v.regex(/^.{1,104}$/)),
        v.description('Card track content.'),
      ),
    }),
    v.description(
      'Magnetic track or magnetic ink characters line.\nISO 7813 - ISO 4909.\nGeneric data structure for a card track, used when the magstripe card reader is located on the Sale Terminal, or for magstripe Card Reader device request. The data structure is also used to store the line at the bottom of a bank check.',
    ),
  ),
  v.metadata({ ref: 'TrackData' }),
)

export type TrackData = v.InferOutput<typeof TrackDataSchema>

export const SensitiveCardDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PAN: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]*$/)),
          v.description('Primary Account Number.'),
        ),
        CardSeqNumb: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]*$/)),
          v.description('Card Sequence Number.\nIf EntryMode is File, Keyed, or Manual.'),
        ),
        ExpiryDate: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]*$/)),
          v.description('Date after which the card cannot be used.\nIf EntryMode is File.'),
        ),
        TrackData: v.pipe(
          v.array(TrackDataSchema),
          v.description(
            'Magnetic track or magnetic ink characters line.\nIf EntryMode is MagStripe or RFID .',
          ),
        ),
      }),
    ),
    v.description(
      'This data structure could be CMS protected (EnvelopedData). In this case the data structure SensitiveCardData is replaced by the data structure ProtectedCardData of type ContentInformationType.\nWhen this data is protected, the exact content is unknown by the Sale System, and might include\nall the information which are required by an external backup POI Server to make a batch payment\ntransaction in case of problem with the POI System.\nSensitive information related to the payment card, entered or read\nby the Sale System.',
    ),
  ),
  v.metadata({ ref: 'SensitiveCardData' }),
)

export type SensitiveCardData = v.InferOutput<typeof SensitiveCardDataSchema>

export const PaymentTokenSchema = v.pipe(
  v.pipe(
    v.object({
      TokenRequestedType: v.pipe(
        TokenRequestedTypeSchema,
        v.description(
          'Type of token replacing the PAN of a payment card to identify the payment\n mean of the customer. It allows, for a merchant, to use a token for a transaction\n only or for a longer period.\nPossible values:\n* **Customer**\n* **Transaction**',
        ),
      ),
      TokenValue: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description(
          'Payment token replacing the PAN of the payment card to identify the payment\n mean of the customer.',
        ),
      ),
      ExpiryDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Expiry date and time. Limits the validity of a payment token.'),
        ),
      ),
    }),
    v.description(
      'Surrogate of the PAN (Primary Account Number) of the payment card to\n identify the payment mean of the customer. It allows, for a merchant, to identify\n the customer.',
    ),
  ),
  v.metadata({ ref: 'PaymentToken' }),
)

export type PaymentToken = v.InferOutput<typeof PaymentTokenSchema>

export const CardDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PaymentBrand: v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Type of payment card.\nIf card PAN is readable.\nIndicates the card used to pay in the PaymentResponse. Sent in the CardAcquisitionResponse, to leave the Cashier to choose between several applications in a smartcard, or several brand in a co-branded card. In this case, the CardAcquisitionRequest.ForceCustomerSelectionFlag must contain the value False. Brands are part of the POI and Sale Systems configurations.',
          ),
        ),
        MaskedPan: v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Masked Primary Account Number\nPart of the PAN is replaced by a string of * characters, to identify a customer account or relationship. Presence of this data element, which replace the PAN when SensitiveCardData is protected and replaced by ProtectedCardData. Alternatively the MaskedPAN can be used as a token to identify a customer.',
          ),
        ),
        PaymentAccountRef: v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Reference of the PAN, which identifies the PAN or the card uniquely, named also PAR (Payment Account Reference). This reference may be defined by the card issuer or by a token service provider under the control of the card issuer, and cannot be used for a payment transaction.',
          ),
        ),
        EntryMode: v.pipe(
          EntryModeSchema,
          v.description(
            'Entry mode of the payment instrument information. In the Payment, Loyalty or StoredValue Request messages, it informs the POI System the entry mode of the payment instrument information when read by the Sale Terminal. In the Payment, Loyalty or StoredValue Response messages, it informs the Sale System the entry mode of the payment instrument.\nPossible values:\n* **Contactless**\n* **File**\n* **ICC**\n* **Keyed**\n* **MagStripe**\n* **Manual**\n* **Mobile**\n* **RFID**\n* **Scanned**\n* **SynchronousICC**\n* **Tapped**',
          ),
        ),
        CardCountryCode: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]*$/)),
          v.description(
            'Country Code attached to the card (3 numerics).\nIf available in the card.',
          ),
        ),
        ProtectedCardData: v.pipe(
          v.string(),
          v.description(
            'Sensitive information related to the payment card, protected by CMS.\nSensitiveCardData protected by CMS EnvelopedData.',
          ),
        ),
        SensitiveCardData: v.pipe(
          SensitiveCardDataSchema,
          v.description(
            'Sensitive information related to the payment card, entered or read by the Sale System.\nIf structure non empty and unprotected.',
          ),
        ),
        PaymentToken: v.pipe(
          PaymentTokenSchema,
          v.description(
            'Surrogate of the PAN (Primary Account Number) of the payment card to identify the payment mean of the customer. It allows, for a merchant, to identify the customer.\nRestriction of product payable by a card.',
          ),
        ),
      }),
    ),
    v.description(
      'Information related to the payment card used for the transaction.\nAllows acquisition of the card data by the Sale System before the Payment, CardAcquisition, or BalanceInquiry request to the POI. It can also be sent in the CardAcquisition response, to be processed by the Sale System.',
    ),
  ),
  v.metadata({ ref: 'CardData' }),
)

export type CardData = v.InferOutput<typeof CardDataSchema>

export const TransactionIDTypeSchema = v.pipe(
  v.pipe(
    v.object({
      TransactionID: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description(
          'Unique identification of a transaction to identify the transaction on\nthe Sale System (e.g. ticket number), or the POI System.',
        ),
      ),
      TimeStamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Date and time of a transaction for the Sale System, the POI System or the Acquirer.\n Ensures the uniqueness of a transaction and indicates the time when the event\n occurs in the EventNotification message.',
        ),
      ),
    }),
    v.description('Identification of a transaction for the Sale System or the POI System.'),
  ),
  v.metadata({ ref: 'TransactionIDType' }),
)

export type TransactionIDType = v.InferOutput<typeof TransactionIDTypeSchema>

export const SaleTerminalDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TotalsGroupID: v.pipe(
          v.pipe(v.string(), v.regex(/^.{1,16}$/)),
          v.description(
            'Identification of a group of transactions on a POI Terminal, having the same Sale features.\nCould be used to group POI for reconciliation or other purpose defined by the Sale System. The default value is assigned by the Login Request.',
          ),
        ),
      }),
    ),
    v.description(
      'Information related to the software and hardware features of the Sale Terminal.\nSent in the Login Request if a Sale Terminal is involved in the login. In other messages, sent when a logical device is out of order (SaleCapabilities) or when other data have changed or were missing in the Login.',
    ),
  ),
  v.metadata({ ref: 'SaleTerminalData' }),
)

export type SaleTerminalData = v.InferOutput<typeof SaleTerminalDataSchema>

export const SaleDataSchema = v.pipe(
  v.pipe(
    v.object({
      OperatorID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('Identification of the Cashier or Operator.'),
        ),
      ),
      OperatorLanguage: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}$/)),
          v.description('Language of the Cashier or Operator.\nIf different from the Login.'),
        ),
      ),
      ShiftNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('Shift number.\nIf different from the Login, see Login SaleData.'),
        ),
      ),
      SaleTransactionID: v.pipe(
        TransactionIDTypeSchema,
        v.description('Identification of a Sale transaction.'),
      ),
      SaleReferenceID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Identification of a Sale global transaction for a sequence of related POI transactions.\nIf payment reservation.',
          ),
        ),
      ),
      SaleTerminalData: v.optional(
        v.pipe(
          SaleTerminalDataSchema,
          v.description(
            'Information related to the software and hardware features of the Sale Terminal.\nIf content is not empty.',
          ),
        ),
      ),
      TokenRequestedType: v.optional(
        v.pipe(
          TokenRequestedTypeSchema,
          v.description(
            'Type of token replacing the PAN of a payment card to identify the payment\n mean of the customer. It allows, for a merchant, to use a token for a transaction\n only or for a longer period.\nPossible values:\n* **Customer**\n* **Transaction**',
          ),
        ),
      ),
      CustomerOrderID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('Additional and optional identification of a customer order.'),
        ),
      ),
      CustomerOrderReq: v.optional(
        v.pipe(
          CustomerOrderReqSchema,
          v.description(
            'List of customer order open, closed or both to be sent in the response messages.\nPossible values:\n* **Both**\n* **Closed**\n* **Open**',
          ),
        ),
      ),
      SaleToPOIData: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('Sale information intended for the POI.\nStored with the transaction.'),
        ),
      ),
      SaleToAcquirerData: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Sale information intended for the Acquirer.\nSend to the Acquirer if present.',
          ),
        ),
      ),
      SaleToIssuerData: v.optional(
        v.pipe(
          SaleToIssuerDataSchema,
          v.description(
            'Sale information intended for the Issuer.\nSend to the Acquirer if present.',
          ),
        ),
      ),
    }),
    v.description(
      'Data associated with the Sale System, with a particular value during the processing of the payment by the POI, including the cards acquisition.',
    ),
  ),
  v.metadata({ ref: 'SaleData' }),
)

export type SaleData = v.InferOutput<typeof SaleDataSchema>

export const POIDataSchema = v.pipe(
  v.pipe(
    v.object({
      POITransactionID: v.pipe(
        TransactionIDTypeSchema,
        v.description('Unique identification of a POI transaction for a POI.'),
      ),
      POIReconciliationID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]*$/)),
          v.description(
            'Identification of the reconciliation period between Sale and POI.\nIf Result is Success.',
          ),
        ),
      ),
    }),
    v.description(
      'Data related to the POI System.\nIn the Message Response, identification of the POI transaction.',
    ),
  ),
  v.metadata({ ref: 'POIData' }),
)

export type POIData = v.InferOutput<typeof POIDataSchema>

export const SaleSoftwareSchema = v.pipe(
  v.pipe(
    v.object({
      ManufacturerID: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description('Identification of the Manufacturer.'),
      ),
      ApplicationName: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description('Name of the software product.'),
      ),
      SoftwareVersion: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description('Version of the software product.'),
      ),
      CertificationCode: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description('Certification code of the software which manages the Sale to POI protocol.'),
      ),
    }),
    v.description(
      'Information related to the software of the Sale System which manages the NEXO Sale to POI protocol.',
    ),
  ),
  v.metadata({ ref: 'SaleSoftware' }),
)

export type SaleSoftware = v.InferOutput<typeof SaleSoftwareSchema>

export const POIStatusSchema = v.pipe(
  v.pipe(
    v.object({
      GlobalStatus: v.pipe(
        GlobalStatusSchema,
        v.description(
          'Global status of a POI Server or POI Terminal.\nPossible values:\n* **Busy**\n* **Maintenance**\n* **OK**\n* **Unreachable**',
        ),
      ),
      SecurityOKFlag: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates if the security module of the POI is working and usable.\nIf security module present.',
          ),
        ),
      ),
      PEDOKFlag: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates if the PED is working and usable.\nIf PED present.'),
        ),
      ),
      CardReaderOKFlag: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates if the card readers are working and usable.\nIf card reader device present.',
          ),
        ),
      ),
      PrinterStatus: v.optional(
        v.pipe(
          PrinterStatusSchema,
          v.description(
            'Possible values:\n* **NoPaper**\n* **OK**\n* **OutOfOrder**\n* **PaperJam**\n* **PaperLow**',
          ),
        ),
      ),
      CommunicationOKFlag: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates if the communication infrastructure is working and usable.\nIf communication infrastructure present.',
          ),
        ),
      ),
      FraudPreventionFlag: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates a suspicion of fraud by the POI System.\nCould be set to True by the POI system to notify to the Sale system and the Cashier that a suspicion of fraud had been detected on the POI as an unexpected reboot of the POI.',
          ),
        ),
      ),
    }),
    v.description(
      'Indicate the availability of the POI Terminal components. The data element is absent if the component is not part of the POI Terminal.\nState of a POI Terminal.',
    ),
  ),
  v.metadata({ ref: 'POIStatus' }),
)

export type POIStatus = v.InferOutput<typeof POIStatusSchema>

export const ResponseSchema = v.pipe(
  v.pipe(
    v.object({
      Result: v.pipe(
        ResultSchema,
        v.description(
          'Result of the processing of the message.\nPossible values:\n* **Failure**\n* **Partial**\n* **Success**',
        ),
      ),
      ErrorCondition: v.optional(
        v.pipe(
          ErrorConditionSchema,
          v.description(
            'Condition that has produced an error on the processing of a message request.\nReturned if Result is not Success.\nPossible values:\n* **Aborted**\n* **Busy**\n* **Cancel**\n* **DeviceOut**\n* **InProgress**\n* **InsertedCard**\n* **InvalidCard**\n* **LoggedOut**\n* **MessageFormat**\n* **NotAllowed**\n* **NotFound**\n* **PaymentRestriction**\n* **Refusal**\n* **UnavailableDevice**\n* **UnavailableService**\n* **UnreachableHost**\n* **WrongPIN**',
          ),
        ),
      ),
      AdditionalResponse: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Additional information related to processing status of a message request.\nIf present, the POI logs it for further examination.',
          ),
        ),
      ),
    }),
    v.description(
      'Result of a message request processing.\nIf Result is Success, `ErrorCondition` is absent or not used in the processing of the message. In the other cases, the `ErrorCondition` has to be present and can refine the processing of the message response. `AdditionalResponse` gives more information about the success or the failure of the message request processing, for logging without real time involvements.',
    ),
  ),
  v.metadata({ ref: 'Response' }),
)

export type Response = v.InferOutput<typeof ResponseSchema>

export const POISoftwareSchema = v.pipe(
  v.pipe(
    v.object({
      ManufacturerID: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description(
          'Identification of the Manufacturer. Sent in the Login Request (Response) to identify the Sale System (POI System) manufacturer during the session.',
        ),
      ),
      ApplicationName: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description(
          'Name of the software product. Sent in the Login Request (Response) to identify the Sale System (POI System) product name during the session.',
        ),
      ),
      SoftwareVersion: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description(
          'Version of the software product. Sent in the Login Request (Response) to identify the version of the Sale System (POI System) product software during the session.',
        ),
      ),
      CertificationCode: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description(
          'Certification code of the software which manages the Sale to POI protocol. Sent in the Login Request (Response) to get the certification code of the Sale System (POI System) product software. This code can be a software checksum or any number associated with the software.',
        ),
      ),
    }),
    v.description(
      'Information related to the software of the POI System which manages the Sale to POI protocol. In a session allows identifying the product features of a POI System.',
    ),
  ),
  v.metadata({ ref: 'POISoftware' }),
)

export type POISoftware = v.InferOutput<typeof POISoftwareSchema>

export const POISystemDataSchema = v.pipe(
  v.object({
    DateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and Time. In the response, the POI System gives its date and time to the Sale System.',
      ),
    ),
    POISoftware: POISoftwareSchema,
    POIStatus: v.optional(POIStatusSchema),
  }),
  v.metadata({ ref: 'POISystemData' }),
)

export type POISystemData = v.InferOutput<typeof POISystemDataSchema>

export const OutputTextSchema = v.pipe(
  v.pipe(
    v.object({
      Text: v.pipe(v.string(), v.description('Content of text message to display, print or play.')),
      CharacterSet: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Character height of the text string to display or print. Absence of this data element means the characters have normal height.',
          ),
        ),
      ),
      StartRow: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          v.description('Row where the text string has to be displayed or printed.'),
        ),
      ),
      StartColumn: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          v.description('Column where the text string has to be displayed or printed.'),
        ),
      ),
      CharacterWidth: v.optional(
        v.pipe(
          CharacterWidthSchema,
          v.description(
            'Character width of the text string to display or print. Absence of this data element means the characters have normal width.\nPossible values:\n* **DoubleWidth**\n* **SingleWidth**',
          ),
        ),
      ),
      CharacterHeight: v.optional(
        v.pipe(
          CharacterHeightSchema,
          v.description(
            'Character height of the text string to display or print. Absence of this data element means the characters have normal height.\nPossible values:\n* **DoubleHeight**\n* **HalfHeight**\n* **SingleHeight**',
          ),
        ),
      ),
      CharacterStyle: v.optional(
        v.pipe(
          CharacterStyleSchema,
          v.description(
            'Typographic style of the sequence of characters to display or print. Absence of this data element means the characters have normal style.\nPossible values:\n* **Bold**\n* **Italic**\n* **Normal**\n* **Underline**',
          ),
        ),
      ),
      Alignment: v.optional(
        v.pipe(
          AlignmentSchema,
          v.description(
            'Alignment of the text string on the display line or print line. Absence of this data element means the characters have normal alignment.\nPossible values:\n* **Centred**\n* **Justified**\n* **Left**\n* **Right**',
          ),
        ),
      ),
      EndOfLineFlag: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Indicates if the text is at the end of a line. Allows the display or the print of a new line and a carry-over return characters after the formatted text.',
        ),
      ),
    }),
    v.description(
      'Content of text message to display or print.\nIt conveys information related to the content of the text message and its format. All the data elements related to the format of the text to display or print are parameters valid for the whole text content.',
    ),
  ),
  v.metadata({ ref: 'OutputText' }),
)

export type OutputText = v.InferOutput<typeof OutputTextSchema>

export const PredefinedContentSchema = v.pipe(
  v.pipe(
    v.object({
      ReferenceID: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description('Identification of a predefined message to display or print.'),
      ),
      Language: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}$/)),
          v.description('Identification of a language.'),
        ),
      ),
    }),
    v.description(
      'Reference of a predefined message to display or print.\nIt conveys information related to the predefined message.',
    ),
  ),
  v.metadata({ ref: 'PredefinedContent' }),
)

export type PredefinedContent = v.InferOutput<typeof PredefinedContentSchema>

export const OutputBarcodeSchema = v.pipe(
  v.object({
    BarcodeValue: v.pipe(
      v.pipe(v.string(), v.regex(/^.+$/)),
      v.description('Value with a Barcode coding. The barcode value to display or print.'),
    ),
  }),
  v.metadata({ ref: 'OutputBarcode' }),
)

export type OutputBarcode = v.InferOutput<typeof OutputBarcodeSchema>

export const OutputContentSchema = v.pipe(
  v.pipe(
    v.object({
      OutputFormat: v.pipe(
        OutputFormatSchema,
        v.description(
          'Format of the content to display or print.\nPossible values:\n* **BarCode**\n* **MessageRef**\n* **Text**\n* **XHTML**',
        ),
      ),
      PredefinedContent: v.optional(
        v.pipe(
          PredefinedContentSchema,
          v.description(
            'Reference of a predefined message to display or print.\nMandatory, if `OutputFormat` is MessageRef, not allowed otherwise.',
          ),
        ),
      ),
      OutputText: v.optional(
        v.pipe(
          v.array(OutputTextSchema),
          v.description(
            'Content of text message to display or print.\nMandatory, if `OutputFormat` is Text, not allowed otherwise. One instance of `OutputText` per shared format.',
          ),
        ),
      ),
      OutputXHTML: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.{0,262144}$/)),
          v.description(
            'XHTML document body containing the message to display or print.\nMandatory if `OutputFormat` is XHTML, not allowed otherwise.',
          ),
        ),
      ),
      OutputBarcode: v.optional(
        v.pipe(
          OutputBarcodeSchema,
          v.description(
            'Barcode content to display or print.\nMandatory if `OutputFormat` is Barcode, not allowed otherwise.',
          ),
        ),
      ),
    }),
    v.description(
      'Content to display or print.\nThis is a sequence of elements if they have different formats.',
    ),
  ),
  v.metadata({ ref: 'OutputContent' }),
)

export type OutputContent = v.InferOutput<typeof OutputContentSchema>

export const MenuEntrySchema = v.pipe(
  v.pipe(
    v.object({
      MenuEntryTag: v.optional(
        v.pipe(
          MenuEntryTagSchema,
          v.description(
            'Characteristics related to the selection of a menu entry.\nPossible values:\n* **NonSelectable**\n* **NonSelectableSubMenu**\n* **Selectable**\n* **SubMenu**',
          ),
        ),
      ),
      DefaultSelectedFlag: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Selection of a menu entry to be displayed. In Input request message, it allows selection of one or several menu entries before any user action.',
        ),
      ),
      OutputFormat: v.pipe(
        OutputFormatSchema,
        v.description('Possible values:\n* **BarCode**\n* **MessageRef**\n* **Text**\n* **XHTML**'),
      ),
      PredefinedContent: v.optional(PredefinedContentSchema),
      OutputText: v.optional(
        v.pipe(
          v.array(OutputTextSchema),
          v.description(
            'Content of text message to display or print. It conveys Information related to the content of the text message and its format. All the data elements related to the format of the text to display or print are parameters valid for the whole Text content.',
          ),
        ),
      ),
      OutputXHTML: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('XHTML document body containing the message to display or print.'),
        ),
      ),
    }),
    v.description(
      'An entry of the menu to present to the Cashier.\nIt conveys message text and parameters of the menu entry. This output data could be only provided for an input command, in order to choose an entry of the menu.',
    ),
  ),
  v.metadata({ ref: 'MenuEntry' }),
)

export type MenuEntry = v.InferOutput<typeof MenuEntrySchema>

export const DisplayOutputSchema = v.pipe(
  v.pipe(
    v.object({
      ResponseRequiredFlag: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Indicates if the message response is required.'),
      ),
      MinimumDisplayTime: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)), 0),
        v.description('Number of seconds the message has to be displayed.'),
      ),
      Device: v.pipe(
        DeviceSchema,
        v.description(
          'Logical device located on a Sale Terminal or a POI Terminal, in terms of class of information to output (display, print, or store), or input (keyboard) for the Cashier or the Customer.\nPossible values:\n* **CashierDisplay**\n* **CashierInput**\n* **CustomerDisplay**\n* **CustomerInput**',
        ),
      ),
      InfoQualify: v.pipe(
        InfoQualifySchema,
        v.description(
          'Qualification of the information to sent to an output logical device, to display or print to the Cashier or the Customer. Allows the manager of the device, Sale or POI Terminal, to send the information to a particular physical device or to present the information accordingly.\nPossible values:\n* **CustomerAssistance**\n* **Display**\n* **Document**\n* **Error**\n* **Input**\n* **POIReplication**\n* **Receipt**\n* **Sound**\n* **Status**\n* **Voucher**',
        ),
      ),
      OutputContent: v.pipe(OutputContentSchema, v.description('Content to display or print.')),
      MenuEntry: v.optional(
        v.pipe(
          v.array(MenuEntrySchema),
          v.description(
            'An entry of the menu to present to the Cashier. It conveys the message text and parameters of the menu entry. This output data could be only provided for an input command, in order to choose an entryof the menu.',
          ),
        ),
      ),
      OutputSignature: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Vendor-specific signature of the text message to display or print.\nIf protection has to be provided to the vendor on the text to display or print.',
          ),
        ),
      ),
    }),
    v.description(
      'Information to display and how to process it.\nContains a complete display operation for a Display or an Input Device type. For the Input Devices, Diagnosis and `EnableService`, `ResponseRequiredFlag`, and `MinimumDisplayTime` shall be absent.',
    ),
  ),
  v.metadata({ ref: 'DisplayOutput' }),
)

export type DisplayOutput = v.InferOutput<typeof DisplayOutputSchema>

export const LoyaltyAccountIDSchema = v.pipe(
  v.pipe(
    v.object({
      EntryMode: v.pipe(
        EntryModeSchema,
        v.description(
          'Entry mode of the payment instrument information. In the Payment, Loyalty or StoredValue Request messages, it informs the POI System the entry mode of the payment instrument information when read by the Sale Terminal. In the Payment, Loyalty or StoredValue Response messages, it informs the Sale System the entry mode of the payment instrument.\nPossible values:\n* **Contactless**\n* **File**\n* **ICC**\n* **Keyed**\n* **MagStripe**\n* **Manual**\n* **Mobile**\n* **RFID**\n* **Scanned**\n* **SynchronousICC**\n* **Tapped**',
        ),
      ),
      IdentificationType: v.pipe(
        IdentificationTypeSchema,
        v.description(
          'Type of account identification. In a request message, it informs the POI System the type of the account or card identification, when provided by the Sale Terminal. (e.g. because the card information is a barcode read by the Cashier on a scanner device). In a response message, it informs the Sale System the type of the account or card identification.\nPossible values:\n* **AccountNumber**\n* **BarCode**\n* **ISOTrack2**\n* **PAN**\n* **PhoneNumber**',
        ),
      ),
      IdentificationSupport: v.optional(
        v.pipe(
          IdentificationSupportSchema,
          v.description(
            'Support of the loyalty account identification. Allows knowing where and how you have found the loyalty account identification.\nPossible values:\n* **HybridCard**\n* **LinkedCard**\n* **LoyaltyCard**\n* **NoCard**',
          ),
        ),
      ),
      LoyaltyID: v.pipe(
        v.string(),
        v.description('Loyalty account identification conforming to the IdentificationType.'),
      ),
    }),
    v.description(
      'Identification of a Loyalty account.\nIn the Payment Request message, it allows to identify the loyalty account by the Sale Terminal instead of the POI Terminal (e.g. because the account identification is a bar-code read by the Cashier on a scanner device).',
    ),
  ),
  v.metadata({ ref: 'LoyaltyAccountID' }),
)

export type LoyaltyAccountID = v.InferOutput<typeof LoyaltyAccountIDSchema>

export const LoyaltyDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CardAcquisitionReference: v.pipe(
          TransactionIDTypeSchema,
          v.description(
            'Reference to the last CardAcquisition, to use the same card.\nIf the loyalty account ID comes from a previous CardAcquisition.',
          ),
        ),
        LoyaltyAccountID: v.pipe(
          LoyaltyAccountIDSchema,
          v.description(
            'Identification of a Loyalty account.\nIf loyalty identification of the loyalty account is realised by the Sale System.',
          ),
        ),
      }),
    ),
    v.description(
      'In the Payment, Loyalty or Balance Inquiry Request message, it allows the Sale Terminal to send the identification of the loyalty account or an awarded amount or an amount to redeem to the loyalty account.\nData related to a Loyalty program or account.',
    ),
  ),
  v.metadata({ ref: 'LoyaltyData' }),
)

export type LoyaltyData = v.InferOutput<typeof LoyaltyDataSchema>

export const CheckDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BankID: v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('Identification of the bank.\nMandatory if TrackData absent.'),
        ),
        AccountNumber: v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('Identification of the customer account.\nMandatory if TrackData absent.'),
        ),
        CheckNumber: v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('Identification of the bank check.\nMandatory if TrackData absent.'),
        ),
        TrackData: v.pipe(
          TrackDataSchema,
          v.description(
            'Magnetic track or magnetic ink characters line.\nMandatory if CheckNumber absent.',
          ),
        ),
        CheckCardNumber: v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('Check guarantee card number.\nIf provided by the customer.'),
        ),
        TypeCode: v.pipe(
          TypeCodeSchema,
          v.description('Type of bank check.\nPossible values:\n* **Company**\n* **Personal**'),
        ),
        Country: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description('Country of the bank check.\nAbsent if country of the Sale system.'),
        ),
      }),
    ),
    v.description(
      'Information related to the paper check used for the transaction.\nAllows the check information to be provided by the Sale System before requesting the payment, or stored by the Sale System after processing of the payment.',
    ),
  ),
  v.metadata({ ref: 'CheckData' }),
)

export type CheckData = v.InferOutput<typeof CheckDataSchema>

export const SensitiveMobileDataSchema = v.pipe(
  v.object({
    MSISDN: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]*$/)),
      v.description(
        'Mobile Subscriber Integrated Service Digital Network (i.e. mobile phone number of the SIM card). Country, National Destination Code, and Subscriber Number.',
      ),
    ),
    IMSI: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]*$/)),
        v.description(
          'International Mobile Subscriber Identity. Unique number associated with the mobile phone user, containing the Mobile Country Code (MCC), the Mobile Network Code (MNC), and the Mobile Identification Number (MSIN)',
        ),
      ),
    ),
    IMEI: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]*$/)),
        v.description(
          'International Mobile Equipment Identity. Unique number associated with the mobile phone device.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'SensitiveMobileData' }),
)

export type SensitiveMobileData = v.InferOutput<typeof SensitiveMobileDataSchema>

export const UTMCoordinatesSchema = v.pipe(
  v.object({
    UTMZone: v.pipe(
      v.pipe(v.string(), v.regex(/^.+$/)),
      v.description(
        'UTM grid zone combination of the longitude zone (1 to 60) and the latitude band (C to X, excluding I and O).',
      ),
    ),
    UTMEastward: v.pipe(
      v.pipe(v.string(), v.regex(/^.+$/)),
      v.description('X-coordinate of the Universal Transverse Mercator coordinate system.'),
    ),
    UTMNorthward: v.pipe(
      v.pipe(v.string(), v.regex(/^.+$/)),
      v.description('Y-coordinate of the Universal Transverse Mercator coordinate system.'),
    ),
  }),
  v.metadata({ ref: 'UTMCoordinates' }),
)

export type UTMCoordinates = v.InferOutput<typeof UTMCoordinatesSchema>

export const GeographicCoordinatesSchema = v.pipe(
  v.object({
    Latitude: v.pipe(
      v.pipe(v.string(), v.regex(/^.+$/)),
      v.description('Angular distance of a location on the earth south or north of the equator.'),
    ),
    Longitude: v.pipe(
      v.pipe(v.string(), v.regex(/^.+$/)),
      v.description(
        'Angular measurement of the distance of a location on the earth east or west of the Greenwich observatory.',
      ),
    ),
  }),
  v.metadata({ ref: 'GeographicCoordinates' }),
)

export type GeographicCoordinates = v.InferOutput<typeof GeographicCoordinatesSchema>

export const GeolocationSchema = v.pipe(
  v.partial(
    v.object({
      GeographicCoordinates: GeographicCoordinatesSchema,
      UTMCoordinates: UTMCoordinatesSchema,
    }),
  ),
  v.metadata({ ref: 'Geolocation' }),
)

export type Geolocation = v.InferOutput<typeof GeolocationSchema>

export const MobileDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MobileCountryCode: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]*$/)),
          v.description('Identifies the country of a mobile phone operator.\nIf data available.'),
        ),
        MobileNetworkCode: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]*$/)),
          v.description(
            'Identifies the mobile phone operator inside a country.\nIf data available.',
          ),
        ),
        MaskedMSISDN: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]*$/)),
          v.description(
            'Masked Mobile Subscriber Integrated Service Digital Network.\nIf data available.',
          ),
        ),
        Geolocation: v.pipe(
          GeolocationSchema,
          v.description(
            'Geographic location specified by geographic or UTM coordinates.\nIf data available.',
          ),
        ),
        ProtectedMobileData: v.pipe(
          v.string(),
          v.description(
            'Sensitive information related to the mobile phone, protected by CMS.\nSensitiveMobileData.',
          ),
        ),
        SensitiveMobileData: v.pipe(
          SensitiveMobileDataSchema,
          v.description(
            'Sensitive information related to the mobile phone.\nIf unprotected mobile data.',
          ),
        ),
      }),
    ),
    v.description(
      'Mobile phone is used as a payment instrument for the transaction.\nInformation related to the mobile for the payment transaction.',
    ),
  ),
  v.metadata({ ref: 'MobileData' }),
)

export type MobileData = v.InferOutput<typeof MobileDataSchema>

export const InstalmentSchema = v.pipe(
  v.partial(
    v.object({
      InstalmentType: v.pipe(
        InstalmentTypeSchema,
        v.description(
          'Type of instalment transaction. For requesting an instalment payment transaction.\nPossible values:\n* **DeferredInstalments**\n* **EqualInstalments**\n* **InequalInstalments**',
        ),
      ),
      SequenceNumber: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Sequence number of the instalment. For an instalment payment transaction, number of the payment, from 1 to TotalNbOfPayments.',
        ),
      ),
      PlanID: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description('Identification of an instalment plan.'),
      ),
      Period: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Period of time with defined unit of time. A period between 2 payment instalments.',
        ),
      ),
      PeriodUnit: v.pipe(
        PeriodUnitSchema,
        v.description(
          'Type of instalment transaction.\nPossible values:\n* **Annual**\n* **Daily**\n* **Monthly**\n* **Weekly**',
        ),
      ),
      FirstPaymentDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'First date of a payment. For instalment, the date of the first payments, if not immediate.',
        ),
      ),
      TotalNbOfPayments: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of payments. For instalment, the number of payments, including the first one.',
        ),
      ),
      CumulativeAmount: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
        v.description('Sum of a collection of amounts. Total amount of the payment instalments.'),
      ),
      FirstAmount: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
        v.description('First amount of the payment instalments.'),
      ),
      Charges: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
        v.description(
          'Charges related to a transaction. Charge related to the payment instalments.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Instalment' }),
)

export type Instalment = v.InferOutput<typeof InstalmentSchema>

export const StoredValueAccountIDSchema = v.pipe(
  v.pipe(
    v.object({
      StoredValueAccountType: v.pipe(
        StoredValueAccountTypeSchema,
        v.description(
          'Type of stored value account. Allows the distinction of the stored value instrument to access the stored value account.\nPossible values:\n* **GiftCard**\n* **Other**\n* **PhoneCard**',
        ),
      ),
      StoredValueProvider: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Identification of the provider of the stored value account load/reload. When the ProductCode is not sufficient to identify the provider host which delivers the load or reload of the stored value account (for example if it contains the identification of the application.)',
          ),
        ),
      ),
      OwnerName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('Name of the owner of a stored value account.'),
        ),
      ),
      ExpiryDate: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]*$/)),
          v.description(
            'Date after which the card cannot be used. If EMV expiry date is present, it overrides Track2 information. Format is MMYY.',
          ),
        ),
      ),
      EntryMode: v.pipe(
        EntryModeSchema,
        v.description(
          'Entry mode of the payment instrument information. In the Payment, Loyalty, or StoredValue Request messages, it informs the POI System the entry mode of the payment instrument information when read by the Sale Terminal. (e.g. because the payment instrument information are a barcode read by the Cashier on a scanner device).\nPossible values:\n* **Contactless**\n* **File**\n* **ICC**\n* **Keyed**\n* **MagStripe**\n* **Manual**\n* **Mobile**\n* **RFID**\n* **Scanned**\n* **SynchronousICC**\n* **Tapped**',
        ),
      ),
      IdentificationType: v.pipe(
        IdentificationTypeSchema,
        v.description(
          'Type of account identification. In a request message, it informs the POI System the type of the account or card identification, when provided by the Sale Terminal. (e.g. because the card information is a barcode read by the Cashier on a scanner device). In a response message, it informs the Sale System the type of the account or card identification.\nPossible values:\n* **AccountNumber**\n* **BarCode**\n* **ISOTrack2**\n* **PAN**\n* **PhoneNumber**',
        ),
      ),
      StoredValueID: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description(
          'Stored value account identification. The identification of the stored value account conforming to the IdentificationType.',
        ),
      ),
    }),
    v.description(
      'Identification of the stored value account or the stored value card and the associated product sold by the Sale System for stored value requests.',
    ),
  ),
  v.metadata({ ref: 'StoredValueAccountID' }),
)

export type StoredValueAccountID = v.InferOutput<typeof StoredValueAccountIDSchema>

export const PaymentInstrumentDataSchema = v.pipe(
  v.pipe(
    v.object({
      PaymentInstrumentType: v.pipe(
        PaymentInstrumentTypeSchema,
        v.description(
          'Type of payment instrument.\nPossible values:\n* **Card**\n* **Cash**\n* **Check**\n* **Mobile**\n* **StoredValue**',
        ),
      ),
      ProtectedCardData: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Sensitive information related to the payment card, protected by CMS.\nSensitiveCardData protected by CMS EnvelopedData.',
          ),
        ),
      ),
      CardData: v.optional(
        v.pipe(
          CardDataSchema,
          v.description(
            'Information related to the payment card used for the transaction.\nIf PaymentInstrumentType is Card.',
          ),
        ),
      ),
      CheckData: v.optional(
        v.pipe(
          CheckDataSchema,
          v.description(
            'Information related to the paper check used for the transaction.\nIf PaymentInstrumentType is Check.',
          ),
        ),
      ),
      MobileData: v.optional(
        v.pipe(
          MobileDataSchema,
          v.description(
            'Information related to the mobile for the payment transaction.\nIf PaymentInstrumentType is Mobile.',
          ),
        ),
      ),
      StoredValueAccountID: v.optional(StoredValueAccountIDSchema),
    }),
    v.description(
      'Data related to the instrument of payment for the transaction.\nSent in the result of the payment transaction. For a card, it could also be sent in the `CardAcquisition` response, to be processed by the Sale System.',
    ),
  ),
  v.metadata({ ref: 'PaymentInstrumentData' }),
)

export type PaymentInstrumentData = v.InferOutput<typeof PaymentInstrumentDataSchema>

export const OriginalPOITransactionSchema = v.pipe(
  v.pipe(
    v.object({
      SaleID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('Identification of a Sale System for the NEXO SaletoPOI protocol.'),
        ),
      ),
      POIID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Identification of a payment terminal for the NEXO SaletoPOI protocol.\nIf original transaction is coming from another POI.',
          ),
        ),
      ),
      POITransactionID: v.optional(
        v.pipe(
          TransactionIDTypeSchema,
          v.description(
            'Unique identification of a POI transaction for a POI.\nAbsent if SaleReferenceID is sufficient to identify the transaction.',
          ),
        ),
      ),
      ReuseCardDataFlag: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Indicates if the card data has to be retrieved from a previous transaction.',
        ),
      ),
      ApprovalCode: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('Code assigned to a transaction approval by the Acquirer.\nIf referral.'),
        ),
      ),
      AcquirerID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]*$/)),
          v.description('Identification of the Acquirer.\nRestrict to the Acquirer if present.'),
        ),
      ),
      AmountValue: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
          v.description('Value of an amount.'),
        ),
      ),
      HostTransactionID: v.optional(
        v.pipe(
          TransactionIDTypeSchema,
          v.description(
            'Identification of the transaction by the host in charge of the stored value transaction.\nIf POITransactionID not present.',
          ),
        ),
      ),
    }),
    v.description(
      'Identification of a previous POI transaction.\nIn the Payment Request message, it allows using the card of a previous CardAcquisition or Payment request.',
    ),
  ),
  v.metadata({ ref: 'OriginalPOITransaction' }),
)

export type OriginalPOITransaction = v.InferOutput<typeof OriginalPOITransactionSchema>

export const TransactionConditionsSchema = v.pipe(
  v.pipe(
    v.object({
      AllowedPaymentBrand: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^.+$/)),
              v.description(
                'Payment brands accepted for this transaction.\nCard payment brands allowed by the Sale System for the payment transaction.\nRestrict brand if data sent.',
              ),
            ),
          ),
          v.description(
            'Payment brands accepted for this transaction.\nCard payment brands allowed by the Sale System for the payment transaction.\nRestrict brand if data sent.',
          ),
        ),
      ),
      AcquirerID: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[0-9]*$/)),
              v.description(
                'Identification of the Acquirer.\nRestrict to these Acquirer if present.',
              ),
            ),
          ),
          v.description('Identification of the Acquirer.\nRestrict to these Acquirer if present.'),
        ),
      ),
      DebitPreferredFlag: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'The preferred type of payment is a debit transaction rather than a credit transaction.',
          ),
        ),
      ),
      AllowedLoyaltyBrand: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^.+$/)),
              v.description(
                'Loyalty brands or programs allowed by the Sale System for the loyalty transaction.\nRestrict brand if data sent.',
              ),
            ),
          ),
          v.description(
            'Loyalty brands or programs allowed by the Sale System for the loyalty transaction.\nRestrict brand if data sent.',
          ),
        ),
      ),
      LoyaltyHandling: v.optional(
        v.pipe(
          LoyaltyHandlingSchema,
          v.description(
            'Type of Loyalty processing requested by the Sale System.\nPossible values:\n* **Allowed**\n* **Forbidden**\n* **Processed**\n* **Proposed**\n* **Required**',
          ),
        ),
      ),
      CustomerLanguage: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}$/)),
          v.description(
            'The language used on the terminal screen or in text printed by the terminal.\nTypical use case is setting the language on unattended terminals. Format: two-character [ISO 639:2023](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
          ),
        ),
      ),
      ForceOnlineFlag: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Indicates if the Cashier requires POI forces online access to the Acquirer.\nGo online if data sent.',
        ),
      ),
      ForceEntryMode: v.optional(
        v.pipe(
          ForceEntryModeSchema,
          v.description(
            'Payment instrument entry mode requested by the Sale System.\nRestrict entry mode if sent.\nPossible values:\n* **CheckReader**\n* **Contactless**\n* **File**\n* **ICC**\n* **Keyed**\n* **MagStripe**\n* **Manual**\n* **RFID**\n* **Scanned**\n* **SynchronousICC**\n* **Tapped**',
          ),
        ),
      ),
      MerchantCategoryCode: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.{3,4}$/)),
          v.description(
            'The code which identifies the category of the transaction (MCC).\nThe payment implies a specific MCC.',
          ),
        ),
      ),
    }),
    v.description('Conditions on which the transaction must be processed.'),
  ),
  v.metadata({ ref: 'TransactionConditions' }),
)

export type TransactionConditions = v.InferOutput<typeof TransactionConditionsSchema>

export const PaymentDataSchema = v.pipe(
  v.object({
    PaymentType: v.optional(
      v.pipe(
        PaymentTypeSchema,
        v.description(
          'Type of payment transaction. Elements requested by the Sale System that are related to the payment only.\nPossible values:\n* **CashAdvance**\n* **CashDeposit**\n* **Completion**\n* **FirstReservation**\n* **Instalment**\n* **IssuerInstalment**\n* **Normal**\n* **OneTimeReservation**\n* **PaidOut**\n* **Recurring**\n* **Refund**\n* **UpdateReservation**',
        ),
      ),
    ),
    SplitPaymentFlag: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Indicates if the payment of the Sale transaction is split. Allows the POI to decline payment means that cannot accept split payment.',
      ),
    ),
    RequestedValidityDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'Requested validity date for the reservation. Allows a specific period for the reservation according to the need of the Merchant for the first reservation and the reservation updates as well.',
        ),
      ),
    ),
    CardAcquisitionReference: v.optional(TransactionIDTypeSchema),
    Instalment: v.optional(
      v.pipe(
        InstalmentSchema,
        v.description(
          'Information related an instalment transaction. To request an instalment to the issuer, or to make individual instalments of a payment transaction.',
        ),
      ),
    ),
    PaymentInstrumentData: v.optional(PaymentInstrumentDataSchema),
  }),
  v.metadata({ ref: 'PaymentData' }),
)

export type PaymentData = v.InferOutput<typeof PaymentDataSchema>

export const AmountsReqSchema = v.pipe(
  v.pipe(
    v.object({
      Currency: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
        v.description('Currency of a monetary amount.'),
      ),
      RequestedAmount: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
        v.description('Amount requested by the Sale for the payment.'),
      ),
      CashBackAmount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
          v.description('The cash-back part of the amount requested by the Sale for the payment.'),
        ),
      ),
      TipAmount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
          v.description(
            'Amount paid for a tip. Allow the printing of the tip on the receipt, and to qualify the tip part of the amount.',
          ),
        ),
      ),
      PaidAmount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
          v.description(
            'Amount already paid in case of split payment. Depending on the context, a split payment is either a split amount, or a split basket (required by some payment means as fleet cards). The PaidAmount is present when the split payment is a split\n     of the amount. Split of the basket involves two Sale Transactions, and does not have to be recognised by\n     the POI.',
          ),
        ),
      ),
      MinimumAmountToDeliver: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
          v.description(
            'Minimum amount the Sale System is allowed to deliver for this payment. For the OneTimeReservation, when the maximum amount is unknown, the Sale System indicates the minimum amount it allows.',
          ),
        ),
      ),
      MaximumCashBackAmount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
          v.description(
            'Maximum amount which could be requested for cash-back to the Sale System. Allows the Cashier\n   to limit the amount value of cash-back to deliver to the Customer.',
          ),
        ),
      ),
      MinimumSplitAmount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
          v.description(
            'Minimum amount of a split, which could be requested by a Customer.Allows the Merchant to limit the number of split requested by the Customer.',
          ),
        ),
      ),
    }),
    v.description('Various amounts related to the payment request from the Sale System.'),
  ),
  v.metadata({ ref: 'AmountsReq' }),
)

export type AmountsReq = v.InferOutput<typeof AmountsReqSchema>

export const PaymentTransactionSchema = v.pipe(
  v.object({
    AmountsReq: v.pipe(
      AmountsReqSchema,
      v.description('Various amounts related to the payment request from the Sale System.'),
    ),
    OriginalPOITransaction: v.optional(OriginalPOITransactionSchema),
    TransactionConditions: v.optional(TransactionConditionsSchema),
  }),
  v.metadata({ ref: 'PaymentTransaction' }),
)

export type PaymentTransaction = v.InferOutput<typeof PaymentTransactionSchema>

export const ConvertedAmountSchema = v.pipe(
  v.object({
    AmountValue: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
      v.description('Value of an amount.'),
    ),
    Currency: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
      v.description('Currency of a monetary amount.'),
    ),
  }),
  v.metadata({ ref: 'ConvertedAmount' }),
)

export type ConvertedAmount = v.InferOutput<typeof ConvertedAmountSchema>

export const CurrencyConversionSchema = v.pipe(
  v.pipe(
    v.object({
      CustomerApprovedFlag: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Notify if the customer has approved something. Indicates if the customer has accepted a currency conversion.',
        ),
      ),
      ConvertedAmount: v.pipe(
        ConvertedAmountSchema,
        v.description('Amount after a currency conversion.'),
      ),
      Rate: v.optional(v.pipe(v.number(), v.description('Rate of currency conversion.'))),
      Markup: v.optional(
        v.pipe(
          v.number(),
          v.description('Markup of a currency conversion amount as a percentage.'),
        ),
      ),
      Commission: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
          v.description('Commission for a currency conversion.'),
        ),
      ),
      Declaration: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Declaration to present to the customer or the cashier for validation.\nIf a declaration has to be presented to the customer.',
          ),
        ),
      ),
    }),
    v.description(
      'Information related to a currency conversion.\nA currency conversion occurred in the payment, and the merchant needs to know information related to this conversion (e.g. to print on the sale receipt).',
    ),
  ),
  v.metadata({ ref: 'CurrencyConversion' }),
)

export type CurrencyConversion = v.InferOutput<typeof CurrencyConversionSchema>

export const PointSchema = v.pipe(
  v.object({
    X: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9a-fA-F]*$/)),
      v.description('The hexadecimal value of the coordinates of a point on the abscissa.'),
    ),
    Y: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9a-fA-F]*$/)),
      v.description('The hexadecimal value of the coordinates of a point on the ordinate.'),
    ),
  }),
  v.metadata({ ref: 'Point' }),
)

export type Point = v.InferOutput<typeof PointSchema>

export const LoyaltyAccountSchema = v.pipe(
  v.pipe(
    v.object({
      LoyaltyAccountID: v.pipe(
        LoyaltyAccountIDSchema,
        v.description('Identification of a Loyalty account.'),
      ),
      LoyaltyBrand: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('Identification of a Loyalty brand.\nIf a card is analysed.'),
        ),
      ),
    }),
    v.description(
      'This data structure conveys the identification of the account and the associated loyalty brand.\nData related to a loyalty account processed in the transaction.',
    ),
  ),
  v.metadata({ ref: 'LoyaltyAccount' }),
)

export type LoyaltyAccount = v.InferOutput<typeof LoyaltyAccountSchema>

export const LoyaltyAcquirerDataSchema = v.pipe(
  v.partial(
    v.object({
      LoyaltyAcquirerID: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description('Identification of the loyalty Acquirer.'),
      ),
      ApprovalCode: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description(
          'Code assigned to a transaction approval by the Acquirer. Could be an identifier of the approved transaction for the Acquirer. This data element is conditional for the Loyalty Acquirers. Used in the PaymentRequest request for a referral.',
        ),
      ),
      LoyaltyTransactionID: TransactionIDTypeSchema,
      HostReconciliationID: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description(
          'Identifier of a reconciliation period with a payment or loyalty host. Allows the assignment of a transaction to the Acquirer reconciliation (or batch).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'LoyaltyAcquirerData' }),
)

export type LoyaltyAcquirerData = v.InferOutput<typeof LoyaltyAcquirerDataSchema>

export const LoyaltyResultSchema = v.pipe(
  v.pipe(
    v.object({
      LoyaltyAccount: v.pipe(
        LoyaltyAccountSchema,
        v.description('Data related to a loyalty account processed in the transaction.'),
      ),
      CurrentBalance: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
          v.description(
            'Balance of an account.\nIf known (provided by the card or an external host).',
          ),
        ),
      ),
      LoyaltyAcquirerData: v.optional(
        v.pipe(
          LoyaltyAcquirerDataSchema,
          v.description(
            'Data related to the loyalty Acquirer during a loyalty transaction.\nIf content not empty.',
          ),
        ),
      ),
    }),
    v.description(
      'Data related to the result of a processed loyalty transaction.\nIn the Message Response, the result of each loyalty brand transaction.',
    ),
  ),
  v.metadata({ ref: 'LoyaltyResult' }),
)

export type LoyaltyResult = v.InferOutput<typeof LoyaltyResultSchema>

export const PaymentReceiptSchema = v.pipe(
  v.pipe(
    v.object({
      DocumentQualifier: v.pipe(
        DocumentQualifierSchema,
        v.description(
          'Qualification of the document to print to the Cashier or the Customer.\nSaleReceipt or CashierReceipt.\nPossible values:\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Journal**\n* **SaleReceipt**\n* **Voucher**',
        ),
      ),
      IntegratedPrintFlag: v.optional(
        v.pipe(v.boolean(), v.description('Type of the print integrated to other prints.')),
      ),
      RequiredSignatureFlag: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Indicate that the cardholder payment receipt requires a physical signature by the Customer.',
        ),
      ),
      OutputContent: v.pipe(OutputContentSchema, v.description('Content to display or print.')),
    }),
    v.description(
      'Customer or Merchant payment receipt.\nIf the payment receipts are printed by the Sale system and the POI or the Sale does not implement the Print exchange (Basic profile).',
    ),
  ),
  v.metadata({ ref: 'PaymentReceipt' }),
)

export type PaymentReceipt = v.InferOutput<typeof PaymentReceiptSchema>

export const PaymentAcquirerDataSchema = v.pipe(
  v.pipe(
    v.object({
      AcquirerID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]*$/)),
          v.description(
            'Identification of the Acquirer.\nIdentification of the Acquirer when the POI System is multi-acquirer.',
          ),
        ),
      ),
      MerchantID: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description('Identification of the Merchant for the Acquirer.'),
      ),
      AcquirerPOIID: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description('Identification of the POI for the payment Acquirer.'),
      ),
      AcquirerTransactionID: v.optional(
        v.pipe(
          TransactionIDTypeSchema,
          v.description(
            'Identification of the Transaction for the Acquirer.\nIf provided by the Acquirer.',
          ),
        ),
      ),
      ApprovalCode: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('Code assigned to a transaction approval by the Acquirer.\nIf available.'),
        ),
      ),
      HostReconciliationID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Identifier of a reconciliation period with a payment or loyalty host. Allows the assignment of a transaction to the Acquirer reconciliation (or batch).',
          ),
        ),
      ),
    }),
    v.description('Data related to the response from the payment Acquirer.'),
  ),
  v.metadata({ ref: 'PaymentAcquirerData' }),
)

export type PaymentAcquirerData = v.InferOutput<typeof PaymentAcquirerDataSchema>

export const AreaSizeSchema = v.pipe(
  v.object({
    X: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9a-fA-F]*$/)),
      v.description(
        'Abscissa of a point coordinates. The hexadecimal value in text of the abscissa of the coordinates of a point. Leading zero can be removed (e.g. 3BC, 0, and 1287).',
      ),
    ),
    Y: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9a-fA-F]*$/)),
      v.description(
        'Ordinate of a point coordinates. The hexadecimal value in text of the ordinate of the coordinates of a point. Leading zero can be removed (e.g. 3BC, 0, and 1287).',
      ),
    ),
  }),
  v.metadata({ ref: 'AreaSize' }),
)

export type AreaSize = v.InferOutput<typeof AreaSizeSchema>

export const CapturedSignatureSchema = v.pipe(
  v.partial(
    v.object({
      AreaSize: v.pipe(
        AreaSizeSchema,
        v.description(
          'Size of an area. Contain the size of the pad area where the signature is written, given with the maximum abscissa and ordinate values (X and Y). The maximum value is FFFF.',
        ),
      ),
      SignaturePoint: v.pipe(
        v.array(PointSchema),
        v.description(
          'Coordinates of a point where the pen changes direction or lift. Contain the Coordinates of a point of the written signature where the pen changes direction or lift where (X and Y). When the signer lifts the pen, both X and Y have the value FFFF.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CapturedSignature' }),
)

export type CapturedSignature = v.InferOutput<typeof CapturedSignatureSchema>

export const AmountsRespSchema = v.pipe(
  v.object({
    Currency: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
        v.description('Currency of a monetary amount.'),
      ),
    ),
    AuthorizedAmount: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
      v.description('Amount requested by the Sale for the payment.'),
    ),
    TotalRebatesAmount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
        v.description(
          'Sum of rebates in amount (total amount or line item amount) for all the loyalty programs.',
        ),
      ),
    ),
    TotalFeesAmount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
        v.description('Total amount of financial fees.'),
      ),
    ),
    CashBackAmount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
        v.description('The cash-back part of the amount requested by the Sale for the payment.'),
      ),
    ),
    TipAmount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
        v.description(
          'Amount paid for a tip. Allow the printing of the tip on the receipt, and to qualify the tip part of the amount.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'AmountsResp' }),
)

export type AmountsResp = v.InferOutput<typeof AmountsRespSchema>

export const PaymentResultSchema = v.pipe(
  v.object({
    PaymentType: v.optional(
      v.pipe(
        PaymentTypeSchema,
        v.description(
          'Type of payment transaction. Elements requested by the Sale System that are related to the payment only.\nPossible values:\n* **CashAdvance**\n* **CashDeposit**\n* **Completion**\n* **FirstReservation**\n* **Instalment**\n* **IssuerInstalment**\n* **Normal**\n* **OneTimeReservation**\n* **PaidOut**\n* **Recurring**\n* **Refund**\n* **UpdateReservation**',
        ),
      ),
    ),
    PaymentInstrumentData: v.optional(PaymentInstrumentDataSchema),
    AmountsResp: v.optional(
      v.pipe(
        AmountsRespSchema,
        v.description(
          'Various amounts related to the payment response from the POI System. Amounts approved by the POI and the Acquirer for the payment and loyalty transaction, containing:\n  * The authorised amount to be paid.\n  * The amount of the rebates.\n  * The amount of financial fees.\n  * The cash back part of the requested amount for a payment with cash back.\n  * The tip part of the requested amount for a payment with tip.',
        ),
      ),
    ),
    Instalment: v.optional(
      v.pipe(
        InstalmentSchema,
        v.description(
          'Information related an instalment transaction. To request an instalment to the issuer, or to make individual instalments of a payment transaction.',
        ),
      ),
    ),
    CurrencyConversion: v.optional(
      v.pipe(
        v.array(CurrencyConversionSchema),
        v.description(
          'Information related to a currency conversion. A currency conversion occurred in the payment, and the merchant needs to know information related to this conversion (e.g. to print on the sale receipt).',
        ),
      ),
    ),
    MerchantOverrideFlag: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Indicates that the Merchant forced the result of the payment to successful. Allows the Sale System to be sure that the payment has been forced.',
      ),
    ),
    CapturedSignature: v.optional(
      v.pipe(
        CapturedSignatureSchema,
        v.description(
          'Numeric value of a handwritten signature. Contains the value of a handwritten signature, e.g. the signature of a cardholder on the merchant payment receipt. Only one format of the signature is allowed:\n  * The size of the pad area where the signature is written, given with the maximum abscissa and ordinate values.\n  * The sequence of coordinates where the pen changes direction or lift.',
        ),
      ),
    ),
    ProtectedSignature: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Numeric value of a handwritten signature. Contains the value of a handwritten signature, e.g. the signature of a cardholder on the merchant payment receipt. The format before encryption is the encoded data structure CapturedSignature. The data structure before encryption includes the start and end tags for an XML encoding, the identifier and length bytes for an ASN.1 encoding, and the complete member ProtectedSignature for a JSON encoding.',
        ),
      ),
    ),
    CustomerLanguage: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}$/)),
        v.description(
          'The language of the customer that was used on the terminal screen or in text printed by the terminal. Format: two-character [ISO 639:2023](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
        ),
      ),
    ),
    OnlineFlag: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Indicate that the payment transaction processing has required the approval of a host. Allows the Sale System to know if the payment was online or offline.',
      ),
    ),
    AuthenticationMethod: v.optional(
      v.pipe(
        AuthenticationMethodSchema,
        v.description(
          'Method for customer authentication. Allows the Sale System informed about customer authentication for the payment transaction.\nPossible values:\n* **Bypass**\n* **ManualVerification**\n* **MerchantAuthentication**\n* **OfflinePIN**\n* **OnlinePIN**\n* **PaperSignature**\n* **SecureCertificate**\n* **SecureNoCertificate**\n* **SecuredChannel**\n* **SignatureCapture**\n* **UnknownMethod**',
        ),
      ),
    ),
    ValidityDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'End of the validity period for the reservation, for the first reservation, and the reservation updates as well.',
        ),
      ),
    ),
    PaymentAcquirerData: v.optional(PaymentAcquirerDataSchema),
  }),
  v.metadata({ ref: 'PaymentResult' }),
)

export type PaymentResult = v.InferOutput<typeof PaymentResultSchema>

export const CardAcquisitionTransactionSchema = v.pipe(
  v.partial(
    v.object({
      AllowedPaymentBrand: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^.+$/)),
            v.description(
              'Card payment brands allowed by the Sale System for the payment transaction.',
            ),
          ),
        ),
        v.description(
          'Card payment brands allowed by the Sale System for the payment transaction.',
        ),
      ),
      AllowedLoyaltyBrand: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^.+$/)),
            v.description(
              'Loyalty brands or programs allowed by the Sale System for the loyalty transaction.',
            ),
          ),
        ),
        v.description(
          'Loyalty brands or programs allowed by the Sale System for the loyalty transaction.',
        ),
      ),
      LoyaltyHandling: v.pipe(
        LoyaltyHandlingSchema,
        v.description(
          'Type of Loyalty processing requested by the Sale System. An way to specify what the POI has to handle concerning the loyalty.\nPossible values:\n* **Allowed**\n* **Forbidden**\n* **Processed**\n* **Proposed**\n* **Required**',
        ),
      ),
      CustomerLanguage: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}$/)),
        v.description(
          'The language used on the terminal screen or in text printed by the terminal.\n  Typical use case is setting the language on unattended terminals. Format: two-character [ISO 639:2023](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
        ),
      ),
      ForceEntryMode: v.pipe(
        ForceEntryModeSchema,
        v.description(
          'Payment instrument entry mode requested by the Sale System. Avoid retry on an out of order card reading device, when the sale system knows that some card entry modes on the POI do not work.\nPossible values:\n* **CheckReader**\n* **Contactless**\n* **File**\n* **ICC**\n* **Keyed**\n* **MagStripe**\n* **Manual**\n* **RFID**\n* **Scanned**\n* **SynchronousICC**\n* **Tapped**',
        ),
      ),
      ForceCustomerSelectionFlag: v.pipe(
        v.boolean(),
        v.description('Indicates if the Customer realises the selection of the card application.'),
      ),
      TotalAmount: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
        v.description(
          'Amount of a transaction. In the Card Acquisition Request message, it allows the processing of a contactless card.',
        ),
      ),
      PaymentType: v.pipe(
        PaymentTypeSchema,
        v.description(
          'Type of payment transaction. Elements requested by the Sale System that are related to the payment only.\nPossible values:\n* **CashAdvance**\n* **CashDeposit**\n* **Completion**\n* **FirstReservation**\n* **Instalment**\n* **IssuerInstalment**\n* **Normal**\n* **OneTimeReservation**\n* **PaidOut**\n* **Recurring**\n* **Refund**\n* **UpdateReservation**',
        ),
      ),
      CashBackFlag: v.pipe(
        v.boolean(),
        v.description(
          'Cash back has been requested with the payment transaction. Allows choice of the Customer language when the POI displays messages or print text to Merchant interface.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CardAcquisitionTransaction' }),
)

export type CardAcquisitionTransaction = v.InferOutput<typeof CardAcquisitionTransactionSchema>

export const StoredValueDataSchema = v.pipe(
  v.pipe(
    v.object({
      StoredValueProvider: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Identification of the provider of the stored value account load/reload.\nIf more than one provider to manage on the POI, and StoredValueAccountID absent.',
          ),
        ),
      ),
      StoredValueTransactionType: v.pipe(
        StoredValueTransactionTypeSchema,
        v.description(
          'Identification of operation to proceed on the stored value account or the stored value card.\nPossible values:\n* **Activate**\n* **Duplicate**\n* **Load**\n* **Reserve**\n* **Reverse**\n* **Unload**',
        ),
      ),
      StoredValueAccountID: v.optional(
        v.pipe(
          StoredValueAccountIDSchema,
          v.description(
            'Identification of the stored value account or the stored value card.\nIf the identification of the Stored Value account or card has been made by the Sale System before the request.',
          ),
        ),
      ),
      OriginalPOITransaction: v.optional(
        v.pipe(
          OriginalPOITransactionSchema,
          v.description(
            'Identification of a previous POI transaction.\nIf StoredValueTransactionType is Reverse or Duplicate.',
          ),
        ),
      ),
      ProductCode: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]*$/)),
          v.description('Product code of item purchased with the transaction.'),
        ),
      ),
      EanUpc: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]*$/)),
          v.description('Standard product code of item purchased with the transaction.'),
        ),
      ),
      ItemAmount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
          v.description('Total amount of the item line.'),
        ),
      ),
      Currency: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description('Currency of a monetary amount.'),
        ),
      ),
    }),
    v.description(
      'It contains: - the identification of the stored value accounts or the stored value cards, if provided by the Sale System, and - the associated products sold by the Sale System.\nData related to the stored value card.',
    ),
  ),
  v.metadata({ ref: 'StoredValueData' }),
)

export type StoredValueData = v.InferOutput<typeof StoredValueDataSchema>

export const StoredValueAccountStatusSchema = v.pipe(
  v.object({
    StoredValueAccountID: StoredValueAccountIDSchema,
    CurrentBalance: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
        v.description('If relevant and known.'),
      ),
    ),
  }),
  v.metadata({ ref: 'StoredValueAccountStatus' }),
)

export type StoredValueAccountStatus = v.InferOutput<typeof StoredValueAccountStatusSchema>

export const StoredValueResultSchema = v.pipe(
  v.pipe(
    v.object({
      StoredValueTransactionType: v.pipe(
        StoredValueTransactionTypeSchema,
        v.description(
          'Identification of operation to proceed on the stored value account or the stored value card.\nCopy.\nPossible values:\n* **Activate**\n* **Duplicate**\n* **Load**\n* **Reserve**\n* **Reverse**\n* **Unload**',
        ),
      ),
      ProductCode: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]*$/)),
          v.description('Product code of item purchased with the transaction.\nCopy.'),
        ),
      ),
      EanUpc: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]*$/)),
          v.description('Standard product code of item purchased with the transaction.\nCopy.'),
        ),
      ),
      ItemAmount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
          v.description('Total amount of the item line.'),
        ),
      ),
      Currency: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description('Currency of a monetary amount.\nCopy.'),
        ),
      ),
      StoredValueAccountStatus: v.optional(
        v.pipe(
          StoredValueAccountStatusSchema,
          v.description('Data related to the result of the stored value card transaction.'),
        ),
      ),
      HostTransactionID: v.optional(
        v.pipe(
          TransactionIDTypeSchema,
          v.description(
            'Identification of the transaction by the host in charge of the stored value transaction.\nIf provided by the Host.',
          ),
        ),
      ),
    }),
    v.description(
      'For each stored value card loaded or reloaded, in the StoredValue response message.\nResult of loading/reloading a stored value card.',
    ),
  ),
  v.metadata({ ref: 'StoredValueResult' }),
)

export type StoredValueResult = v.InferOutput<typeof StoredValueResultSchema>

export const MessageHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      ProtocolVersion: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('If MessageCategory is Login or Diagnosis.'),
        ),
      ),
      MessageClass: v.pipe(
        MessageClassSchema,
        v.description(
          'Class of the message.\nPossible values:\n* **Device**\n* **Event**\n* **Service**',
        ),
      ),
      MessageCategory: v.pipe(
        MessageCategorySchema,
        v.description(
          'Category of message.\nPossible values:\n* **Abort**\n* **Admin**\n* **BalanceInquiry**\n* **Batch**\n* **CardAcquisition**\n* **CardReaderInit**\n* **CardReaderPowerOff**\n* **Diagnosis**\n* **Display**\n* **EnableService**\n* **Event**\n* **GetTotals**\n* **Input**\n* **InputUpdate**\n* **Login**\n* **Logout**\n* **Loyalty**\n* **None**\n* **PIN**\n* **Payment**\n* **Print**\n* **Reconciliation**\n* **Reversal**\n* **Sound**\n* **StoredValue**\n* **TransactionStatus**\n* **Transmit**',
        ),
      ),
      MessageType: v.pipe(
        MessageTypeSchema,
        v.description(
          'Type of message of the Sale to POI protocol.\nPossible values:\n* **Notification**\n* **Request**\n* **Response**',
        ),
      ),
      ServiceID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.{1,10}$/)),
          v.description(
            'Identification of a message pair, which processes a transaction.\nRequired if Service or Event MessageClass message or if Device MessageClass and request from POI or response from Sale.',
          ),
        ),
      ),
      DeviceID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.{1,10}$/)),
          v.description('Identification of a device message pair.\nIf Device MessageClass.'),
        ),
      ),
      SaleID: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description(
          'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.',
        ),
      ),
      POIID: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description(
          'Identification of a POI System or a POI Terminal for the Sale to POI protocol.',
        ),
      ),
    }),
    v.description(
      'Message header of the Sale to POI protocol message.\nIt conveys Information related to the Sale to POI protocol management.',
    ),
  ),
  v.metadata({ ref: 'MessageHeader' }),
)

export type MessageHeader = v.InferOutput<typeof MessageHeaderSchema>

export const MessageReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MessageCategory: v.pipe(
          MessageCategorySchema,
          v.description(
            'Category of message.\nCardAcquisition, Display, Input, Loyalty, Payment, Print, CardReaderInit, CardReaderPowerOff.\nPossible values:\n* **Abort**\n* **Admin**\n* **BalanceInquiry**\n* **Batch**\n* **CardAcquisition**\n* **CardReaderInit**\n* **CardReaderPowerOff**\n* **Diagnosis**\n* **Display**\n* **EnableService**\n* **Event**\n* **GetTotals**\n* **Input**\n* **InputUpdate**\n* **Login**\n* **Logout**\n* **Loyalty**\n* **None**\n* **PIN**\n* **Payment**\n* **Print**\n* **Reconciliation**\n* **Reversal**\n* **Sound**\n* **StoredValue**\n* **TransactionStatus**\n* **Transmit**',
          ),
        ),
        ServiceID: v.pipe(
          v.pipe(v.string(), v.regex(/^.{1,10}$/)),
          v.description('Identification of a message pair, which processes a transaction.'),
        ),
        DeviceID: v.pipe(
          v.pipe(v.string(), v.regex(/^.{1,10}$/)),
          v.description('Identification of a device message pair.'),
        ),
        SaleID: v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.\ndefault MessageHeader.SaleID.',
          ),
        ),
        POIID: v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Identification of a POI System or a POI Terminal for the Sale to POI protocol.\nDefault `MessageHeader.POIID`.',
          ),
        ),
      }),
    ),
    v.description(
      'Identification of a previous POI transaction.\nTo abort a transaction in progress or to request the status of a transaction from which no response has been received. It identifies the message header of the message request to abort or request the status.',
    ),
  ),
  v.metadata({ ref: 'MessageReference' }),
)

export type MessageReference = v.InferOutput<typeof MessageReferenceSchema>

export const AbortRequestSchema = v.pipe(
  v.pipe(
    v.object({
      MessageReference: v.pipe(
        MessageReferenceSchema,
        v.description('Identification of a previous POI transaction.'),
      ),
      AbortReason: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description('Reason of aborting a transaction.'),
      ),
      DisplayOutput: v.optional(
        v.pipe(
          DisplayOutputSchema,
          v.description(
            'Information to display and the way to process the display.\nTo display an abort message to the Customer.',
          ),
        ),
      ),
    }),
    v.description(
      'Body of the Abort Request message.\nIt conveys Information requested for identification of the message request carrying the transaction to abort. A message to display on the CustomerError Device could be sent by the Sale System (DisplayOutput).',
    ),
  ),
  v.metadata({ ref: 'AbortRequest' }),
)

export type AbortRequest = v.InferOutput<typeof AbortRequestSchema>

export const PaymentAccountReqSchema = v.pipe(
  v.partial(
    v.object({
      AccountType: v.pipe(
        AccountTypeSchema,
        v.description(
          'Type of cardholder account used for the transaction. Allows a cardholder to select the type of account used for the transaction.\nPossible values:\n* **CardTotals**\n* **Checking**\n* **CreditCard**\n* **Default**\n* **EpurseCard**\n* **Investment**\n* **Savings**\n* **Universal**',
        ),
      ),
      CardAcquisitionReference: TransactionIDTypeSchema,
      PaymentInstrumentData: PaymentInstrumentDataSchema,
    }),
  ),
  v.metadata({ ref: 'PaymentAccountReq' }),
)

export type PaymentAccountReq = v.InferOutput<typeof PaymentAccountReqSchema>

export const LoyaltyAccountReqSchema = v.pipe(
  v.partial(
    v.object({
      CardAcquisitionReference: TransactionIDTypeSchema,
      LoyaltyAccountID: LoyaltyAccountIDSchema,
    }),
  ),
  v.metadata({ ref: 'LoyaltyAccountReq' }),
)

export type LoyaltyAccountReq = v.InferOutput<typeof LoyaltyAccountReqSchema>

export const BalanceInquiryRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PaymentAccountReq: v.pipe(
          PaymentAccountReqSchema,
          v.description('Data related to the account pointed by the payment card.'),
        ),
        LoyaltyAccountReq: v.pipe(
          LoyaltyAccountReqSchema,
          v.description('Data related to a requested Loyalty program or account.'),
        ),
      }),
    ),
    v.description(
      'It conveys Information related to the account for which a Balance Inquiry is requested.\nContent of the Balance Inquiry Request message.',
    ),
  ),
  v.metadata({ ref: 'BalanceInquiryRequest' }),
)

export type BalanceInquiryRequest = v.InferOutput<typeof BalanceInquiryRequestSchema>

export const CardAcquisitionRequestSchema = v.pipe(
  v.pipe(
    v.object({
      SaleData: v.pipe(SaleDataSchema, v.description('Data related to the Sale System.')),
      CardAcquisitionTransaction: v.pipe(
        CardAcquisitionTransactionSchema,
        v.description('Data related to the payment and loyalty card acquisition.'),
      ),
    }),
    v.description(
      'It conveys Information related to the payment and loyalty cards to read and analyse. This message pair is usually followed by a message pair (e.g. payment or loyalty) which refers to this Card Acquisition message pair.\nContent of the Card Acquisition Request message.',
    ),
  ),
  v.metadata({ ref: 'CardAcquisitionRequest' }),
)

export type CardAcquisitionRequest = v.InferOutput<typeof CardAcquisitionRequestSchema>

export const AdminRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ServiceIdentification: v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('Identification of the administrative service to process.'),
        ),
      }),
    ),
    v.description('Empty.\nContent of the Custom Admin Request message.'),
  ),
  v.metadata({ ref: 'AdminRequest' }),
)

export type AdminRequest = v.InferOutput<typeof AdminRequestSchema>

export const DiagnosisRequestSchema = v.pipe(
  v.pipe(
    v.object({
      POIID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Identification of a POI System or a POI Terminal for the Sale to POI protocol.\nMessageHeader.POIID.',
          ),
        ),
      ),
      HostDiagnosisFlag: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Indicates if Host Diagnosis are required.'),
      ),
      AcquirerID: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[0-9]*$/)),
              v.description(
                'Identification of the Acquirer.\nPresent if requesting the diagnosis of these hosts only.',
              ),
            ),
          ),
          v.description(
            'Identification of the Acquirer.\nPresent if requesting the diagnosis of these hosts only.',
          ),
        ),
      ),
    }),
    v.description(
      'It conveys Information related to the target POI for which the diagnosis is requested.\nContent of the Diagnosis Request message.',
    ),
  ),
  v.metadata({ ref: 'DiagnosisRequest' }),
)

export type DiagnosisRequest = v.InferOutput<typeof DiagnosisRequestSchema>

export const DisplayRequestSchema = v.pipe(
  v.pipe(
    v.object({
      DisplayOutput: v.pipe(
        v.array(DisplayOutputSchema),
        v.description(
          'Information to display and the way to process the display.\nComplete display content for output devices. At most one DisplayOutput per Device/ InfoQualify pair.',
        ),
      ),
    }),
    v.description(
      'It conveys the data to display and the way to process the display. It contains the complete content to display. It might contain an operation (the DisplayOutput element) per Display Device type.\nContent of the Display Request message.',
    ),
  ),
  v.metadata({ ref: 'DisplayRequest' }),
)

export type DisplayRequest = v.InferOutput<typeof DisplayRequestSchema>

export const EnableServiceRequestSchema = v.pipe(
  v.pipe(
    v.object({
      TransactionAction: v.pipe(
        TransactionActionSchema,
        v.description(
          'Action to realise on a transaction. In an `EnableService` request message:\n  - Starts a transaction by a swipe-ahead mechanism, with the services which are enabled.\n  - Aborts a swipe-ahead transaction or started by a `CardAcquisition`, and not followed by a service request from the Sale System to complete the transaction.\nPossible values:\n* **AbortTransaction**\n* **StartTransaction**',
        ),
      ),
      ServicesEnabled: v.optional(
        v.pipe(
          ServicesEnabledSchema,
          v.description(
            'Services which are enabled before the start-up of a transaction.\nMandatory if `TransactionAction` is `StartTransaction`, absent if not.\nPossible values:\n* **CardAcquisition**\n* **Loyalty**\n* **Payment**',
          ),
        ),
      ),
      DisplayOutput: v.optional(
        v.pipe(
          DisplayOutputSchema,
          v.description('Information to display and the way to process the display.'),
        ),
      ),
    }),
    v.description(
      'It conveys the services that will be enabled for the POI Terminal without the request of the Sale System, and a possible invitation for the Customer to start the services.\nContent of the Enable Service Request message.',
    ),
  ),
  v.metadata({ ref: 'EnableServiceRequest' }),
)

export type EnableServiceRequest = v.InferOutput<typeof EnableServiceRequestSchema>

export const EventNotificationSchema = v.pipe(
  v.pipe(
    v.object({
      TimeStamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Date and time of a transaction for the Sale System, the POI System or the Acquirer.',
        ),
      ),
      EventToNotify: v.pipe(
        EventToNotifySchema,
        v.description(
          'Event the POI notifies to the Sale System.\nPossible values:\n* **Abort**\n* **BeginMaintenance**\n* **CardInserted**\n* **CardRemoved**\n* **Completed**\n* **CustomerLanguage**\n* **EndMaintenance**\n* **Initialised**\n* **KeyPressed**\n* **OutOfOrder**\n* **Reject**\n* **SaleAdmin**\n* **SaleWakeUp**\n* **ScanBarcodeResult**\n* **SecurityAlarm**\n* **Shutdown**\n* **StopAssistance**\n* **UseAnotherCardForPreauth**',
        ),
      ),
      EventDetails: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Information about the event the POI notifies to the Sale System.\nIf present, the Sale logs it for further examination.',
          ),
        ),
      ),
      RejectedMessage: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Message request rejected by the receiver.\nMandatory if EventToNotify is Reject, absent in other cases.',
          ),
        ),
      ),
      MaintenanceRequiredFlag: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Indicates if the occurred event requires maintenance call or action.'),
      ),
      DisplayOutput: v.optional(
        v.pipe(
          v.array(DisplayOutputSchema),
          v.description(
            'Information to display and the way to process the display.\nTo display an event message.',
          ),
        ),
      ),
    }),
    v.description(
      'Content of the EventNotification message.\nIt conveys Information related to the event, and possible action (maintenance, message to display).',
    ),
  ),
  v.metadata({ ref: 'EventNotification' }),
)

export type EventNotification = v.InferOutput<typeof EventNotificationSchema>

export const TotalFilterSchema = v.pipe(
  v.partial(
    v.object({
      POIID: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description(
          'Identification of a POI System or a POI Terminal for the Sale to POI protocol.',
        ),
      ),
      SaleID: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description(
          'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.',
        ),
      ),
      OperatorID: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description('Identification of the Cashier or Operator.'),
      ),
      ShiftNumber: v.pipe(v.pipe(v.string(), v.regex(/^.+$/)), v.description('Shift number.')),
      TotalsGroupID: v.pipe(
        v.pipe(v.string(), v.regex(/^.{1,16}$/)),
        v.description(
          'Sent if totals in the response have to be computed only for this particular value of TotalsGroupID.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TotalFilter' }),
)

export type TotalFilter = v.InferOutput<typeof TotalFilterSchema>

export const GetTotalsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TotalDetails: v.pipe(
          TotalDetailsSchema,
          v.description(
            'Indicates the hierarchical structure of the reconciliation result of the Sale to POI reconciliation.\nRequired to present totals per value of element included in this cluster (POI Terminal, Sale Terminal, Cashier, Shift, TotalsGroupID).\nPossible values:\n* **OperatorID**\n* **POIID**\n* **SaleID**\n* **ShiftNumber**\n* **TotalsGroupID**',
          ),
        ),
        TotalFilter: v.pipe(
          TotalFilterSchema,
          v.description(
            'Filter to compute the totals.\nUsed for the Get Totals, to request totals for a (or a combination of) particular value of the POI Terminal, Sale Terminal, Cashier, Shift, or TotalsGroupID.',
          ),
        ),
      }),
    ),
    v.description(
      'It conveys information from the Sale System related to the scope and the format of the totals to be computed by the POI System.\nContent of the Get Totals Request message.',
    ),
  ),
  v.metadata({ ref: 'GetTotalsRequest' }),
)

export type GetTotalsRequest = v.InferOutput<typeof GetTotalsRequestSchema>

export const InputDataSchema = v.pipe(
  v.object({
    Device: v.pipe(
      DeviceSchema,
      v.description(
        'Logical device located on a Sale Terminal or a POI Terminal, regarding the class of information to output (display, print or store), or input (keyboard) for the Cashier or the Customer.\nPossible values:\n* **CashierDisplay**\n* **CashierInput**\n* **CustomerDisplay**\n* **CustomerInput**',
      ),
    ),
    InfoQualify: v.pipe(
      InfoQualifySchema,
      v.description(
        'Qualification of the information to send to an output logical device, to display or print to the Cashier or the Customer.\nPossible values:\n* **CustomerAssistance**\n* **Display**\n* **Document**\n* **Error**\n* **Input**\n* **POIReplication**\n* **Receipt**\n* **Sound**\n* **Status**\n* **Voucher**',
      ),
    ),
    InputCommand: v.pipe(
      InputCommandSchema,
      v.description(
        'Type of requested input. Can be: **GetConfirmation**, **TextString**, **DigitString**, **DecimalString** or **GetMenuEntry**.\nPossible values:\n* **DecimalString**\n* **DigitString**\n* **GetAnyKey**\n* **GetConfirmation**\n* **GetFunctionKey**\n* **GetMenuEntry**\n* **Password**\n* **SiteManager**\n* **TextString**',
      ),
    ),
    NotifyCardInputFlag: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Request Notification of the card entered in the POI card reader.'),
    ),
    MaxInputTime: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Maximum input time in seconds. Limits the time to answer to an Input request message.',
        ),
      ),
    ),
    ImmediateResponseFlag: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Indicates whether to request an Immediate response to the message without waiting for the completion of the command.',
      ),
    ),
    MinLength: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Minimum length of an entered string, or minimum number of entries that can be selected in a menu.',
        ),
      ),
    ),
    MaxLength: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Maximum length of an entered string, or maximum number of entries that can be selected in a menu.',
        ),
      ),
    ),
    MaxDecimalLength: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum input length of the decimal part (without decimal point).'),
      ),
    ),
    WaitUserValidationFlag: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Indicates that the user must confirm the entered characters, when the maximum allowed length is reached. During the processing of an Input command `TextString`, `DigitString` or `DecimalString` with `MaxLength` or `MaxDecimalLength` present in the request.',
      ),
    ),
    DefaultInputString: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description(
          'Default string value for an input command. On the `TextString`, `DigitString` and `DecimalString` input commands: default string displayed on the input field before entering the string. In `GetConfirmation` input command: **Y** for yes, **N** for no.',
        ),
      ),
    ),
    DefaultLayoutString: v.optional(v.pipe(v.string(), v.regex(/^.+$/))),
    StringMask: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/)),
        v.description(
          'String mask to get information requiring a specific format. For the processing of an Input command `TextString`, `DigitString` or `DecimalString`. Some information as date or plate number required to be entered with a certain format.',
        ),
      ),
    ),
    FromRightToLeftFlag: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Indicates if the entered character has to be displayed from the right to the left of the display field.',
      ),
    ),
    MaskCharactersFlag: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Indicates to mask the characters entered by the user (i.e. replacing in the display of the input, the entered character by a standard character as *).',
      ),
    ),
    BeepKeyFlag: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Indicates, when the user press a key, if a beep has to be generated (value True).',
      ),
    ),
    GlobalCorrectionFlag: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Indicates, when the user presses the Correct function key in an input entry, if all the entered characters are removed (value True) or only the last entered character if any (value False).',
      ),
    ),
    DisableCancelFlag: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Indicates if the Cancel function key has to be deactivated (value True).'),
    ),
    DisableCorrectFlag: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Indicates if the Correct function key has to be deactivated (value True). During the processing of an Input command `GetConfirmation`, `SiteManager`, or `GetMenuEntry`.',
      ),
    ),
    DisableValidFlag: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Indicates if the Valid function key has to be deactivated (value True). During the processing of an Input command `GetConfirmation`, `SiteManager`, or `GetMenuEntry`.',
      ),
    ),
    MenuBackFlag: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If it has the value True, it indicates that the Back function key (respectively Home function key) may be used to go back to the immediate upper level of the menu. If it has the value False, it indicates that the current menu level has no parent menu.',
      ),
    ),
  }),
  v.metadata({ ref: 'InputData' }),
)

export type InputData = v.InferOutput<typeof InputDataSchema>

export const InputRequestSchema = v.pipe(
  v.pipe(
    v.object({
      DisplayOutput: v.optional(
        v.pipe(
          DisplayOutputSchema,
          v.description('Information to display and the way to process the display.'),
        ),
      ),
      InputData: v.pipe(
        InputDataSchema,
        v.description(
          'Information related to an Input request. It conveys the target input logical device, the type of input command, and possible minimum and maximum length of the input. In addition, if the requestor might require to receive an Event Notification if a card is inserted in a card reader, with the `NotifyCardInputFlag`.',
        ),
      ),
    }),
    v.description(
      'Content of the `InputRequest` message. It conveys the data to display and how to process it. In addition to the display on the Input Device, it might contain an operation (the `DisplayOutput` element) per Display Device type.',
    ),
  ),
  v.metadata({ ref: 'InputRequest' }),
)

export type InputRequest = v.InferOutput<typeof InputRequestSchema>

export const InputUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      MessageReference: MessageReferenceSchema,
      OutputContent: OutputContentSchema,
      MenuEntry: v.optional(v.array(MenuEntrySchema)),
      OutputSignature: v.optional(v.pipe(v.string(), v.regex(/^.+$/))),
      MinLength: v.optional(v.pipe(v.number(), v.integer())),
      MaxLength: v.optional(v.pipe(v.number(), v.integer())),
      MaxDecimalLength: v.optional(v.pipe(v.number(), v.integer())),
    }),
    v.description(
      'Definition: Content of the Input Update message. : It conveys\nupdate of the display of an Input request in progress.',
    ),
  ),
  v.metadata({ ref: 'InputUpdate' }),
)

export type InputUpdate = v.InferOutput<typeof InputUpdateSchema>

export const LoginRequestSchema = v.pipe(
  v.pipe(
    v.object({
      DateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Date and Time. In the Login request message, the Sale System gives its date and time to the POI System. In the Login response, the POI System gives its date and time to the Sale System.',
        ),
      ),
      SaleSoftware: v.pipe(
        SaleSoftwareSchema,
        v.description(
          'Information related to the software of the Sale System which manages the Sale to POI protocol.',
        ),
      ),
      SaleTerminalData: v.optional(
        v.pipe(
          SaleTerminalDataSchema,
          v.description(
            'Information related to the software and hardware feature of the Sale Terminal.\nPresent if the login involve a Sale Terminal.',
          ),
        ),
      ),
      TrainingModeFlag: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Training mode.\nThis flag indicates to the POI that the entire session will be not used to make real transaction, but is used for test of system or operator training.',
        ),
      ),
      OperatorLanguage: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}$/)),
        v.description(
          'Language of the Cashier or Operator.\nDefault value for Device type displays.',
        ),
      ),
      OperatorID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Identification of the Cashier or Operator.\nFour conditions to send it:\n* The Sale System wants the POI to log it in the transaction log.\n* Because of reconciliation with total on OperatorID.\n* Because the POI needs it.\n* Acquirer or issuer need it.',
          ),
        ),
      ),
      ShiftNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('Shift number.\nSame as OperatorID.'),
        ),
      ),
      TokenRequestedType: v.optional(
        v.pipe(
          TokenRequestedTypeSchema,
          v.description(
            'Type of token replacing the PAN of a payment card to identify the payment\n mean of the customer. It allows, for a merchant, to use a token for a transaction\n only or for a longer period.\nPossible values:\n* **Customer**\n* **Transaction**',
          ),
        ),
      ),
      CustomerOrderReq: v.optional(
        v.pipe(
          CustomerOrderReqSchema,
          v.description(
            'List of customer order open, closed or both to be sent in the response messages.\nPossible values:\n* **Both**\n* **Closed**\n* **Open**',
          ),
        ),
      ),
      POISerialNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Serial number of a POI Terminal.\nIf the login involve a POI Terminal and not the first Login to the POI System.',
          ),
        ),
      ),
    }),
    v.description(
      'It conveys information related to the session (period between a Login and the following Logout) to process.\nContent of the `LoginRequest` message.',
    ),
  ),
  v.metadata({ ref: 'LoginRequest' }),
)

export type LoginRequest = v.InferOutput<typeof LoginRequestSchema>

export const LogoutRequestSchema = v.pipe(
  v.pipe(
    v.object({
      MaintenanceAllowed: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Indicates that the POI terminal is able to or has to go to maintenance. Sent in the Logout Request to express that after closing the session, the POI may go to maintenance.',
        ),
      ),
    }),
    v.description('Empty.\nContent of the Logout Request message.'),
  ),
  v.metadata({ ref: 'LogoutRequest' }),
)

export type LogoutRequest = v.InferOutput<typeof LogoutRequestSchema>

export const PaymentRequestSchema = v.pipe(
  v.pipe(
    v.object({
      SaleData: v.pipe(SaleDataSchema, v.description('Data related to the Sale System.')),
      PaymentTransaction: v.pipe(
        PaymentTransactionSchema,
        v.description('Data related to the payment and loyalty transaction.'),
      ),
      PaymentData: v.optional(
        v.pipe(
          PaymentDataSchema,
          v.description(
            'Data related to the payment transaction.\nIf one data element is present.',
          ),
        ),
      ),
      LoyaltyData: v.optional(
        v.pipe(
          v.array(LoyaltyDataSchema),
          v.description(
            'Data related to a Loyalty program or account.\nLoyalty cards used with the payment transaction and read by the Sale System.',
          ),
        ),
      ),
    }),
    v.description(
      'Request sent to terminal to initiate payment.\nIt conveys Information related to the Payment transaction to process.\nContent of the `PaymentRequest` message.',
    ),
  ),
  v.metadata({ ref: 'PaymentRequest' }),
)

export type PaymentRequest = v.InferOutput<typeof PaymentRequestSchema>

export const PrintOutputSchema = v.pipe(
  v.object({
    DocumentQualifier: v.pipe(
      DocumentQualifierSchema,
      v.description(
        'Qualification of the document to print to the Cashier or the Customer. Allows the manager of the printer, Sale or POI Terminal, to send information to a physical printer or to use the paper type accordingly.\nPossible values:\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Journal**\n* **SaleReceipt**\n* **Voucher**',
      ),
    ),
    ResponseMode: v.pipe(
      ResponseModeSchema,
      v.description(
        'Message response awaited by the initiator of the Request. Allows various types and synchronisation of requests for Print or Sound.\nPossible values:\n* **Immediate**\n* **NotRequired**\n* **PrintEnd**\n* **SoundEnd**',
      ),
    ),
    IntegratedPrintFlag: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Type of the print integrated in other prints. Allows a separated printing (paper cut if available), or integration with the sale receipt or other print. If the printing is integrated, the response is always immediate, even if the `ResponseMode` is set to `PrintEnd`.',
      ),
    ),
    RequiredSignatureFlag: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Indicates that the cardholder payment receipt requires a physical signature by the Customer.',
      ),
    ),
    OutputContent: v.pipe(
      OutputContentSchema,
      v.description(
        'Content to display or print. This is a sequence of elements if they have different formats.',
      ),
    ),
  }),
  v.metadata({ ref: 'PrintOutput' }),
)

export type PrintOutput = v.InferOutput<typeof PrintOutputSchema>

export const PrintRequestSchema = v.pipe(
  v.pipe(
    v.object({
      PrintOutput: v.pipe(
        PrintOutputSchema,
        v.description('Information to print and how to process it.'),
      ),
    }),
    v.description(
      'Content of the Print Request message.\nIt conveys the complete data to print and how to process the print.',
    ),
  ),
  v.metadata({ ref: 'PrintRequest' }),
)

export type PrintRequest = v.InferOutput<typeof PrintRequestSchema>

export const CardReaderAPDURequestSchema = v.pipe(
  v.pipe(
    v.object({
      APDUClass: v.pipe(
        v.pipe(v.string(), v.regex(/^.{1,1}$/)),
        v.description(
          'Class field of the APDU command (CLA). APDU request for Card Reader device request. For specific card like synchronous card, a private value should be used in accordance to ISO 7816- 4 (private range D0-FE).',
        ),
      ),
      APDUInstruction: v.pipe(
        v.pipe(v.string(), v.regex(/^.{1,1}$/)),
        v.description('Instruction field of the APDU command (INS).'),
      ),
      APDUPar1: v.pipe(
        v.pipe(v.string(), v.regex(/^.{1,1}$/)),
        v.description('Parameter 1 field of the APDU command (P1).'),
      ),
      APDUPar2: v.pipe(
        v.pipe(v.string(), v.regex(/^.{1,1}$/)),
        v.description('Parameter 2 field of the APDU command(P2).'),
      ),
      APDUData: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('Data field of the APDU command (Lc + Data).'),
        ),
      ),
      APDUExpectedLength: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.{1,1}$/)),
          v.description(
            'Expected length of the data field of the APDU response to the command (Le).',
          ),
        ),
      ),
    }),
    v.description(
      'It contains the APDU request to send to the chip of the card, and a possible invitation message to display on the CashierInterface or the CustomerInterface.\nContent of the Card Reader APDU Request message.',
    ),
  ),
  v.metadata({ ref: 'CardReaderAPDURequest' }),
)

export type CardReaderAPDURequest = v.InferOutput<typeof CardReaderAPDURequestSchema>

export const ReconciliationRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ReconciliationType: v.pipe(
        ReconciliationTypeSchema,
        v.description(
          'Type of Reconciliation requested by the Sale to the POI.\nPossible values:\n* **AcquirerReconciliation**\n* **AcquirerSynchronisation**\n* **PreviousReconciliation**\n* **SaleReconciliation**',
        ),
      ),
      AcquirerID: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[0-9]*$/)),
              v.description(
                'Identification of the Acquirer.\nCould be present only if ReconciliationType is AcquirerReconciliation or AcquirerSynchronisation.',
              ),
            ),
          ),
          v.description(
            'Identification of the Acquirer.\nCould be present only if ReconciliationType is AcquirerReconciliation or AcquirerSynchronisation.',
          ),
        ),
      ),
      POIReconciliationID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]*$/)),
          v.description(
            'Identification of the reconciliation period between Sale and POI.\nAbsent if ReconciliationType is not PreviousReconciliation.',
          ),
        ),
      ),
    }),
    v.description(
      'Content of the Reconciliation Request message.\nIt conveys Information related to the Reconciliation requested by the Sale System.',
    ),
  ),
  v.metadata({ ref: 'ReconciliationRequest' }),
)

export type ReconciliationRequest = v.InferOutput<typeof ReconciliationRequestSchema>

export const ReversalRequestSchema = v.pipe(
  v.pipe(
    v.object({
      SaleData: v.optional(SaleDataSchema),
      OriginalPOITransaction: v.pipe(
        OriginalPOITransactionSchema,
        v.description('Identification of a previous POI transaction.'),
      ),
      ReversedAmount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
          v.description(
            'Amount of the payment or loyalty to reverse.\nReversedAmount is implicitly equal to the AuthorizedAmount if absent.',
          ),
        ),
      ),
      ReversalReason: v.pipe(
        ReversalReasonSchema,
        v.description(
          'Reason of the payment or loyalty reversal.\nPossible values:\n* **CustCancel**\n* **Malfunction**\n* **MerchantCancel**\n* **Unable2Compl**',
        ),
      ),
    }),
    v.description(
      'It conveys Information related to the reversal of a previous payment or a loyalty transaction.\nContent of the Reversal Request message.',
    ),
  ),
  v.metadata({ ref: 'ReversalRequest' }),
)

export type ReversalRequest = v.InferOutput<typeof ReversalRequestSchema>

export const StoredValueRequestSchema = v.pipe(
  v.pipe(
    v.object({
      SaleData: v.pipe(SaleDataSchema, v.description('Data related to the Sale System.')),
      StoredValueData: v.pipe(
        v.array(StoredValueDataSchema),
        v.description('Data related to the stored value card.'),
      ),
    }),
    v.description(
      'It conveys Information related to the Stored Value transaction to process.\nContent of the Stored Value Request message.',
    ),
  ),
  v.metadata({ ref: 'StoredValueRequest' }),
)

export type StoredValueRequest = v.InferOutput<typeof StoredValueRequestSchema>

export const TransactionStatusRequestSchema = v.pipe(
  v.pipe(
    v.object({
      MessageReference: v.optional(
        v.pipe(
          MessageReferenceSchema,
          v.description(
            'Identification of a previous POI transaction.\nPresent if it contains any data.',
          ),
        ),
      ),
      ReceiptReprintFlag: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Request to reprint the POI receipt(s). Allows reprinting a receipt with a `TransactionStatus` message',
        ),
      ),
      DocumentQualifier: v.optional(
        v.pipe(
          v.array(DocumentQualifierSchema),
          v.description(
            'Qualification of the document to print to the Cashier or the Customer. Allows the manager of the printer, Sale or POI Terminal, to send the information to a particular physical printer or to use the paper type accordingly.\nPossible values:\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Journal**\n* **SaleReceipt**\n* **Voucher**',
          ),
        ),
      ),
    }),
    v.description(
      'Content of the TransactionStatus Request message.\nIt conveys Information requested for status of the last or current Payment, Loyalty or Reversal transaction.',
    ),
  ),
  v.metadata({ ref: 'TransactionStatusRequest' }),
)

export type TransactionStatusRequest = v.InferOutput<typeof TransactionStatusRequestSchema>

export const SaleToPOIRequestSchema = v.pipe(
  v.pipe(
    v.object({
      MessageHeader: MessageHeaderSchema,
      AbortRequest: v.optional(
        v.pipe(AbortRequestSchema, v.description('Content of the Abort Request message.')),
      ),
      BalanceInquiryRequest: v.optional(
        v.pipe(
          BalanceInquiryRequestSchema,
          v.description('Content of the Balance Inquiry Request message.'),
        ),
      ),
      CardAcquisitionRequest: v.optional(
        v.pipe(
          CardAcquisitionRequestSchema,
          v.description('Content of the Card Acquisition Request message.'),
        ),
      ),
      AdminRequest: v.optional(
        v.pipe(AdminRequestSchema, v.description('Content of the Admin Request message.')),
      ),
      DiagnosisRequest: v.optional(
        v.pipe(DiagnosisRequestSchema, v.description('Content of the Diagnosis Request message.')),
      ),
      DisplayRequest: v.optional(
        v.pipe(DisplayRequestSchema, v.description('Content of the Display Request message.')),
      ),
      EnableServiceRequest: v.optional(
        v.pipe(
          EnableServiceRequestSchema,
          v.description('Content of the Enable Service Request message.'),
        ),
      ),
      EventNotification: v.optional(
        v.pipe(EventNotificationSchema, v.description('Content of the EventNotification message.')),
      ),
      GetTotalsRequest: v.optional(
        v.pipe(GetTotalsRequestSchema, v.description('Content of the Get Totals Request message.')),
      ),
      InputRequest: v.optional(
        v.pipe(InputRequestSchema, v.description('Content of the Input Request message.')),
      ),
      InputUpdate: v.optional(
        v.pipe(InputUpdateSchema, v.description('Content of the Input Update message.')),
      ),
      LoginRequest: v.optional(
        v.pipe(LoginRequestSchema, v.description('Content of the Login Request message.')),
      ),
      LogoutRequest: v.optional(
        v.pipe(LogoutRequestSchema, v.description('Content of the Logout Request message.')),
      ),
      PaymentRequest: v.optional(
        v.pipe(PaymentRequestSchema, v.description('Content of the Payment Request message.')),
      ),
      PrintRequest: v.optional(
        v.pipe(PrintRequestSchema, v.description('Content of the Print Request message.')),
      ),
      CardReaderAPDURequest: v.optional(
        v.pipe(
          CardReaderAPDURequestSchema,
          v.description('Content of the Card Reader APDU Request message.'),
        ),
      ),
      ReconciliationRequest: v.optional(
        v.pipe(
          ReconciliationRequestSchema,
          v.description('Content of the Reconciliation Request message.'),
        ),
      ),
      ReversalRequest: v.optional(
        v.pipe(ReversalRequestSchema, v.description('Content of the Reversal Request message.')),
      ),
      StoredValueRequest: v.optional(
        v.pipe(
          StoredValueRequestSchema,
          v.description('Content of the Stored Value Request message.'),
        ),
      ),
      TransactionStatusRequest: v.optional(
        v.pipe(
          TransactionStatusRequestSchema,
          v.description('Content of the TransactionStatus Request message.'),
        ),
      ),
    }),
    v.description(
      'The SaleToPOIRequest message pair is a container for the request message content. It contains a MessageHeader and a message body.',
    ),
  ),
  v.metadata({ ref: 'SaleToPOIRequest' }),
)

export type SaleToPOIRequest = v.InferOutput<typeof SaleToPOIRequestSchema>

export const TerminalAPIRequestSchema = v.pipe(
  v.pipe(
    v.object({ SaleToPOIRequest: SaleToPOIRequestSchema }),
    v.description('The request payload of the Adyen Terminal API.'),
  ),
  v.metadata({ ref: 'TerminalAPIRequest' }),
)

export type TerminalAPIRequest = v.InferOutput<typeof TerminalAPIRequestSchema>

export const PaymentAccountStatusSchema = v.pipe(
  v.partial(
    v.object({
      PaymentInstrumentData: PaymentInstrumentDataSchema,
      CurrentBalance: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
        v.description('Balance of an account after processing of the transaction.'),
      ),
      Currency: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
        v.description('Currency of a monetary amount.'),
      ),
      PaymentAcquirerData: PaymentAcquirerDataSchema,
    }),
  ),
  v.metadata({ ref: 'PaymentAccountStatus' }),
)

export type PaymentAccountStatus = v.InferOutput<typeof PaymentAccountStatusSchema>

export const BalanceInquiryResponseSchema = v.pipe(
  v.pipe(
    v.object({
      Response: v.pipe(ResponseSchema, v.description('Result of a message request processing.')),
      PaymentAccountStatus: v.optional(
        v.pipe(
          PaymentAccountStatusSchema,
          v.description(
            'Data related to the result of a Balance Inquiry request.\nIf BalanceInquiryRequest. PaymentAccount present.',
          ),
        ),
      ),
      PaymentReceipt: v.optional(v.array(PaymentReceiptSchema)),
    }),
    v.description(
      'Content of the Balance Inquiry Response message.\nIt conveys the balance and the identification of the associated payment, loyalty or stored value account.',
    ),
  ),
  v.metadata({ ref: 'BalanceInquiryResponse' }),
)

export type BalanceInquiryResponse = v.InferOutput<typeof BalanceInquiryResponseSchema>

export const CardAcquisitionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      Response: v.pipe(ResponseSchema, v.description('Result of a message request processing.')),
      SaleData: v.pipe(SaleDataSchema, v.description('Data related to the Sale System.')),
      POIData: v.pipe(POIDataSchema, v.description('Data related to the POI System.')),
      PaymentBrand: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^.+$/)),
              v.description(
                'Type of payment card.\nBrands available for payment by the card and not chosen by the Customer.',
              ),
            ),
          ),
          v.description(
            'Type of payment card.\nBrands available for payment by the card and not chosen by the Customer.',
          ),
        ),
      ),
      PaymentInstrumentData: v.optional(
        v.pipe(
          PaymentInstrumentDataSchema,
          v.description(
            'Data related to the instrument of payment for the transaction.\nIf this type of payment card is configured to send information if the CardAcquisition response.',
          ),
        ),
      ),
      LoyaltyAccount: v.optional(
        v.pipe(v.array(LoyaltyAccountSchema), v.description('Data related to the loyalty System.')),
      ),
    }),
    v.description(
      'It conveys Information related to the payment and loyalty cards read and processed by the POI System and entered by the Customer.\nContent of the Card Acquisition Response message.',
    ),
  ),
  v.metadata({ ref: 'CardAcquisitionResponse' }),
)

export type CardAcquisitionResponse = v.InferOutput<typeof CardAcquisitionResponseSchema>

export const AdminResponseSchema = v.pipe(
  v.pipe(
    v.object({
      Response: v.pipe(ResponseSchema, v.description('Result of a message request processing.')),
    }),
    v.description(
      'It conveys the result of the Custom Admin.\nContent of the Custom Admin Response message.',
    ),
  ),
  v.metadata({ ref: 'AdminResponse' }),
)

export type AdminResponse = v.InferOutput<typeof AdminResponseSchema>

export const HostStatusSchema = v.pipe(
  v.pipe(
    v.object({
      AcquirerID: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]*$/)),
        v.description('Identification of the Acquirer.'),
      ),
      IsReachableFlag: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Indicate if a Host is reachable.'),
      ),
    }),
    v.description('Indicate the reachability of the host by the POI Terminal.\nState of a Host.'),
  ),
  v.metadata({ ref: 'HostStatus' }),
)

export type HostStatus = v.InferOutput<typeof HostStatusSchema>

export const DiagnosisResponseSchema = v.pipe(
  v.pipe(
    v.object({
      Response: v.pipe(ResponseSchema, v.description('Result of a message request processing.')),
      POIStatus: v.optional(
        v.pipe(
          POIStatusSchema,
          v.description('State of a POI Terminal.\nIf `Response.Result` is Success.'),
        ),
      ),
      HostStatus: v.optional(v.pipe(v.array(HostStatusSchema), v.description('State of a Host.'))),
    }),
    v.description(
      'It conveys the result of the requested diagnosis and a possible message to display on a logical device.\nContent of the Diagnosis Response message.',
    ),
  ),
  v.metadata({ ref: 'DiagnosisResponse' }),
)

export type DiagnosisResponse = v.InferOutput<typeof DiagnosisResponseSchema>

export const OutputResultSchema = v.pipe(
  v.pipe(
    v.object({
      Device: v.pipe(
        DeviceSchema,
        v.description(
          'Logical device located on a Sale Terminal or a POI Terminal, in term of class of information to output (display, print or store), or input (keyboard) for the Cashier or the Customer.\nCopy.\nPossible values:\n* **CashierDisplay**\n* **CashierInput**\n* **CustomerDisplay**\n* **CustomerInput**',
        ),
      ),
      InfoQualify: v.pipe(
        InfoQualifySchema,
        v.description(
          'Qualification of the information to sent to an output logical device, to display or print to the Cashier or the Customer.\nCopy.\nPossible values:\n* **CustomerAssistance**\n* **Display**\n* **Document**\n* **Error**\n* **Input**\n* **POIReplication**\n* **Receipt**\n* **Sound**\n* **Status**\n* **Voucher**',
        ),
      ),
      Response: v.pipe(ResponseSchema, v.description('Result of a message request processing.')),
    }),
    v.description(
      'In the message response, it contains the result of the output, if required in the message request.\nInformation related to the result the output (display, print, input).',
    ),
  ),
  v.metadata({ ref: 'OutputResult' }),
)

export type OutputResult = v.InferOutput<typeof OutputResultSchema>

export const DisplayResponseSchema = v.pipe(
  v.pipe(
    v.object({
      OutputResult: v.pipe(
        v.array(OutputResultSchema),
        v.description(
          'Information related to the result the output (display, print, input).\nOne per DisplayOutput item of the request, and in the same order.',
        ),
      ),
    }),
    v.description(
      'It conveys the result of the display, parallel to the message request, except if response not required and absent.\nContent of the Display Response message.',
    ),
  ),
  v.metadata({ ref: 'DisplayResponse' }),
)

export type DisplayResponse = v.InferOutput<typeof DisplayResponseSchema>

export const EnableServiceResponseSchema = v.pipe(
  v.pipe(
    v.object({
      Response: v.pipe(ResponseSchema, v.description('Result of a message request processing.')),
    }),
    v.description(
      'It conveys the result of the Enable Service processing.\nContent of the Enable Service Response message.',
    ),
  ),
  v.metadata({ ref: 'EnableServiceResponse' }),
)

export type EnableServiceResponse = v.InferOutput<typeof EnableServiceResponseSchema>

export const PaymentTotalsSchema = v.pipe(
  v.pipe(
    v.object({
      TransactionType: v.pipe(
        TransactionTypeSchema,
        v.description(
          'Type of transaction for which totals are grouped.\nDebit, Credit, ReverseDebit, ReverseCredit, OneTimeReservation, CompletedDeffered, FirstReservation, UpdateReservation, CompletedReservation, CashAdvance.\nPossible values:\n* **Award**\n* **CashAdvance**\n* **CompletedDeffered**\n* **CompletedReservation**\n* **Credit**\n* **Debit**\n* **Declined**\n* **Failed**\n* **FirstReservation**\n* **IssuerInstalment**\n* **OneTimeReservation**\n* **Rebate**\n* **Redemption**\n* **ReverseAward**\n* **ReverseCredit**\n* **ReverseDebit**\n* **ReverseRebate**\n* **ReverseRedemption**\n* **UpdateReservation**',
        ),
      ),
      TransactionCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of processed transaction during the period.'),
      ),
      TransactionAmount: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
        v.description('Sum of amount of processed transaction during the period.'),
      ),
    }),
    v.description('Totals of the payment transaction during the reconciliation period.'),
  ),
  v.metadata({ ref: 'PaymentTotals' }),
)

export type PaymentTotals = v.InferOutput<typeof PaymentTotalsSchema>

export const TransactionTotalsSchema = v.pipe(
  v.pipe(
    v.object({
      PaymentInstrumentType: v.pipe(
        PaymentInstrumentTypeSchema,
        v.description(
          'Type of payment instrument.\nPossible values:\n* **Card**\n* **Cash**\n* **Check**\n* **Mobile**\n* **StoredValue**',
        ),
      ),
      AcquirerID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]*$/)),
          v.description('Identification of the Acquirer.'),
        ),
      ),
      HostReconciliationID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('Identifier of a reconciliation period with a payment or loyalty host.'),
        ),
      ),
      CardBrand: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Type of payment or loyalty card.\nIf configured to present totals per card brand, and Response.Result is Success.',
          ),
        ),
      ),
      POIID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Identification of a POI System or a POI Terminal for the Sale to POI protocol.\nSent if requested in the message request.',
          ),
        ),
      ),
      SaleID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.\nSent if requested in the message request.',
          ),
        ),
      ),
      OperatorID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description(
            'Identification of the Cashier or Operator.\nSent if requested in the message request.',
          ),
        ),
      ),
      ShiftNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('Shift number.\nSent if requested in the message request.'),
        ),
      ),
      TotalsGroupID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.{1,16}$/)),
          v.description(
            'Identification of a group of transaction on a POI Terminal, having the same Sale features.\nSent if requested in the message request.',
          ),
        ),
      ),
      PaymentCurrency: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description('Currency of a monetary amount.'),
        ),
      ),
      PaymentTotals: v.optional(
        v.pipe(
          v.array(PaymentTotalsSchema),
          v.description(
            'Totals of the payment transaction during the reconciliation period.\nIf both `TransactionCount` and `TransactionAmount` are not equal to zero.',
          ),
        ),
      ),
    }),
    v.description(
      'If Result is Success, contains all the totals, classified as required by the Sale in the message request. At least, transaction totals are provided per Acquirer, Acquirer Settlement, and Card Brand.\nResult of the Sale to POI Reconciliation processing.',
    ),
  ),
  v.metadata({ ref: 'TransactionTotals' }),
)

export type TransactionTotals = v.InferOutput<typeof TransactionTotalsSchema>

export const GetTotalsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      Response: v.pipe(ResponseSchema, v.description('Result of a message request processing.')),
      POIReconciliationID: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]*$/)),
        v.description('Identification of the reconciliation period between Sale and POI.'),
      ),
      TransactionTotals: v.optional(
        v.pipe(
          v.array(TransactionTotalsSchema),
          v.description(
            'Result of the Sale to POI Reconciliation processing.\nIf `Response.Result` is Success.',
          ),
        ),
      ),
    }),
    v.description(
      'Content of the Reconciliation Response message.\nIt conveys Information related to the Reconciliation transaction processed by the POI System.',
    ),
  ),
  v.metadata({ ref: 'GetTotalsResponse' }),
)

export type GetTotalsResponse = v.InferOutput<typeof GetTotalsResponseSchema>

export const InputSchema = v.pipe(
  v.object({
    InputCommand: v.pipe(
      InputCommandSchema,
      v.description(
        'Type of requested input. Can be: **GetConfirmation**, **TextString**, **DigitString**, **DecimalString** or **GetMenuEntry**.\nPossible values:\n* **DecimalString**\n* **DigitString**\n* **GetAnyKey**\n* **GetConfirmation**\n* **GetFunctionKey**\n* **GetMenuEntry**\n* **Password**\n* **SiteManager**\n* **TextString**',
      ),
    ),
    ConfirmedFlag: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates te response of the user from the `GetConfirmation` input command.',
        ),
      ),
    ),
    FunctionKey: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]*$/)),
        v.description(
          'The number of the function key which is typed by the Customer on the POI or the Cashier on the Sale Terminal.',
        ),
      ),
    ),
    TextInput: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The text typed by the Customer on the POI or by the Cashier on the Sale Terminal.',
        ),
      ),
    ),
    DigitInput: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]*$/)),
        v.description(
          'The digits typed by the Customer on the POI or by the Cashier on the Sale Terminal.',
        ),
      ),
    ),
    Password: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The text password typed by the Customer on the POI or by the Cashier on the Sale Terminal.',
        ),
      ),
    ),
    MenuEntryNumber: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The index of the menu item (from 1 to n) which is selected by the Cashier on the Sale Terminal. The value -1 indicates that the immediate upper level of the menu is requested. The value 0 indicates that the root of the menu is requested.',
            ),
          ),
        ),
        v.description(
          'The index of the menu item (from 1 to n) which is selected by the Cashier on the Sale Terminal. The value -1 indicates that the immediate upper level of the menu is requested. The value 0 indicates that the root of the menu is requested.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Input' }),
)

export type Input = v.InferOutput<typeof InputSchema>

export const InputResultSchema = v.pipe(
  v.object({
    Device: v.pipe(
      DeviceSchema,
      v.description(
        'Logical device located on a Sale Terminal or a POI Terminal, in terms of class of information to output (display, print or store), or input (keyboard) for the Cashier or the Customer.\nPossible values:\n* **CashierDisplay**\n* **CashierInput**\n* **CustomerDisplay**\n* **CustomerInput**',
      ),
    ),
    InfoQualify: v.pipe(
      InfoQualifySchema,
      v.description(
        'Qualification of the information to send to an output logical device, to display or print to the Cashier or the Customer.\nPossible values:\n* **CustomerAssistance**\n* **Display**\n* **Document**\n* **Error**\n* **Input**\n* **POIReplication**\n* **Receipt**\n* **Sound**\n* **Status**\n* **Voucher**',
      ),
    ),
    Response: ResponseSchema,
    Input: v.optional(
      v.pipe(InputSchema, v.description('Data entered by the user, related to the input command.')),
    ),
  }),
  v.metadata({ ref: 'InputResult' }),
)

export type InputResult = v.InferOutput<typeof InputResultSchema>

export const InputResponseSchema = v.pipe(
  v.pipe(
    v.object({
      OutputResult: v.optional(
        v.pipe(
          OutputResultSchema,
          v.description(
            'Information related to the result the output (display, print, input).\nIf DisplayOutput present in the request.',
          ),
        ),
      ),
      InputResult: v.pipe(
        InputResultSchema,
        v.description('Contains the result and the content of the input.'),
      ),
    }),
    v.description(
      'It conveys the result of the input or the result of the outputs, parallel to the message request, except if response not required and absent.\nContent of the Input Response message.',
    ),
  ),
  v.metadata({ ref: 'InputResponse' }),
)

export type InputResponse = v.InferOutput<typeof InputResponseSchema>

export const LoginResponseSchema = v.pipe(
  v.pipe(
    v.object({
      Response: v.pipe(ResponseSchema, v.description('Result of a message request processing.')),
      POISystemData: v.optional(
        v.pipe(
          POISystemDataSchema,
          v.description(
            'Information related to the POI System.\nReturned if the response result is Success.',
          ),
        ),
      ),
      TokenRequestStatus: v.optional(
        v.pipe(
          v.boolean(),
          v.description('If token is managed by the POI, the status of the token request.'),
        ),
      ),
    }),
    v.description(
      'It conveys Information related to the Login to process.\nContent of the Login Response message.',
    ),
  ),
  v.metadata({ ref: 'LoginResponse' }),
)

export type LoginResponse = v.InferOutput<typeof LoginResponseSchema>

export const LogoutResponseSchema = v.pipe(
  v.pipe(
    v.object({
      Response: v.pipe(ResponseSchema, v.description('Result of a message request processing.')),
    }),
    v.description('It conveys the result of the Logout.\nContent of the Logout Response message.'),
  ),
  v.metadata({ ref: 'LogoutResponse' }),
)

export type LogoutResponse = v.InferOutput<typeof LogoutResponseSchema>

export const LoyaltyResponseSchema = v.pipe(
  v.pipe(
    v.object({
      Response: v.pipe(ResponseSchema, v.description('Result of a message request processing.')),
      SaleData: v.pipe(SaleDataSchema, v.description('Data related to the Sale System.')),
      POIData: v.pipe(POIDataSchema, v.description('Data related to the POI System.')),
      LoyaltyResult: v.optional(
        v.pipe(
          v.array(LoyaltyResultSchema),
          v.description(
            'Data related to the result of a processed loyalty transaction.\nIf loyalty account identified.',
          ),
        ),
      ),
      PaymentReceipt: v.optional(v.array(PaymentReceiptSchema)),
    }),
    v.description(
      'It conveys Information related to the Loyalty transaction processed by the POI System.\nContent of the Loyalty Response message.',
    ),
  ),
  v.metadata({ ref: 'LoyaltyResponse' }),
)

export type LoyaltyResponse = v.InferOutput<typeof LoyaltyResponseSchema>

export const PaymentResponseSchema = v.pipe(
  v.pipe(
    v.object({
      Response: v.pipe(ResponseSchema, v.description('Result of a message request processing.')),
      SaleData: v.pipe(SaleDataSchema, v.description('Data related to the Sale System.\nCopy.')),
      POIData: v.pipe(POIDataSchema, v.description('Data related to the POI System.')),
      PaymentResult: v.optional(
        v.pipe(
          PaymentResultSchema,
          v.description(
            'Data related to the result of a processed payment transaction.\nIf one data element is present.',
          ),
        ),
      ),
      LoyaltyResult: v.optional(
        v.pipe(
          v.array(LoyaltyResultSchema),
          v.description(
            'Data related to the result of a processed loyalty transaction.\nLoyalty cards used with the payment transaction.',
          ),
        ),
      ),
      PaymentReceipt: v.optional(
        v.pipe(
          v.array(PaymentReceiptSchema),
          v.description(
            'Customer or Merchant payment receipt. If the payment receipts are printed by the Sale system and the POI or the Sale does not implement the Print exchange (Basic profile).',
          ),
        ),
      ),
    }),
    v.description(
      'It conveys Information related to the Payment transaction processed by the POI System.\nContent of the Payment Response message.',
    ),
  ),
  v.metadata({ ref: 'PaymentResponse' }),
)

export type PaymentResponse = v.InferOutput<typeof PaymentResponseSchema>

export const PrintResponseSchema = v.pipe(
  v.pipe(
    v.object({
      DocumentQualifier: v.pipe(
        DocumentQualifierSchema,
        v.description(
          'Qualification of the document to print to the Cashier or the Customer. Allows the manager of the printer, Sale or POI Terminal, to send information to a physical printer or to use the paper type accordingly.\nPossible values:\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Journal**\n* **SaleReceipt**\n* **Voucher**',
        ),
      ),
      Response: v.pipe(ResponseSchema, v.description('Result of a message request processing.')),
    }),
    v.description(
      'It conveys the result of the print, parallel to the message request, except if response not required and absent.\nContent of the Print Response message.',
    ),
  ),
  v.metadata({ ref: 'PrintResponse' }),
)

export type PrintResponse = v.InferOutput<typeof PrintResponseSchema>

export const CardReaderAPDUResponseSchema = v.pipe(
  v.pipe(
    v.object({
      Response: v.pipe(ResponseSchema, v.description('Result of a message request processing.')),
      APDUData: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/)),
          v.description('Data field of the APDU command (Lc + Data).'),
        ),
      ),
      CardStatusWords: v.pipe(
        v.pipe(v.string(), v.regex(/^.{2,2}$/)),
        v.description('Status of a smartcard response to a command (SW1-SW2).'),
      ),
    }),
    v.description(
      'Content of the Card Reader APDU Response message.\nIt contains the result of the requested service, APDU response sent by the chip of the card in response to the APDU request.',
    ),
  ),
  v.metadata({ ref: 'CardReaderAPDUResponse' }),
)

export type CardReaderAPDUResponse = v.InferOutput<typeof CardReaderAPDUResponseSchema>

export const ReconciliationResponseSchema = v.pipe(
  v.pipe(
    v.object({
      Response: v.pipe(ResponseSchema, v.description('Result of a message request processing.')),
      ReconciliationType: v.pipe(
        ReconciliationTypeSchema,
        v.description(
          'Type of Reconciliation requested by the Sale to the POI.\nPossible values:\n* **AcquirerReconciliation**\n* **AcquirerSynchronisation**\n* **PreviousReconciliation**\n* **SaleReconciliation**',
        ),
      ),
      POIReconciliationID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]*$/)),
          v.description(
            'Identification of the reconciliation period between Sale and POI.\nAbsent if ReconciliationType is `AcquirerReconciliation`.',
          ),
        ),
      ),
      TransactionTotals: v.optional(
        v.pipe(
          v.array(TransactionTotalsSchema),
          v.description(
            'Result of the Sale to POI Reconciliation processing.\nIf `Response.Result` is Success.',
          ),
        ),
      ),
    }),
    v.description(
      'It conveys Information related to the Reconciliation transaction processed by the POI System.\nContent of the Reconciliation Response message.',
    ),
  ),
  v.metadata({ ref: 'ReconciliationResponse' }),
)

export type ReconciliationResponse = v.InferOutput<typeof ReconciliationResponseSchema>

export const ReversalResponseSchema = v.pipe(
  v.pipe(
    v.object({
      Response: v.pipe(ResponseSchema, v.description('Result of a message request processing.')),
      POIData: v.optional(
        v.pipe(
          POIDataSchema,
          v.description('Data related to the POI System.\nIf Result is Success.'),
        ),
      ),
      OriginalPOITransaction: v.optional(OriginalPOITransactionSchema),
      ReversedAmount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(99999999.999999)),
          v.description('Amount of the payment or loyalty to reverse.\nCopy.'),
        ),
      ),
      PaymentReceipt: v.optional(v.array(PaymentReceiptSchema)),
    }),
    v.description(
      'It conveys Information related to the reversal processed by the POI System.\nContent of the Reversal Response message.',
    ),
  ),
  v.metadata({ ref: 'ReversalResponse' }),
)

export type ReversalResponse = v.InferOutput<typeof ReversalResponseSchema>

export const StoredValueResponseSchema = v.pipe(
  v.pipe(
    v.object({
      Response: v.pipe(ResponseSchema, v.description('Result of a message request processing.')),
      SaleData: v.pipe(SaleDataSchema, v.description('Data related to the Sale System.')),
      POIData: v.pipe(POIDataSchema, v.description('Data related to the POI System.')),
      StoredValueResult: v.optional(
        v.pipe(
          v.array(StoredValueResultSchema),
          v.description(
            'Result of loading/reloading a stored value card.\nIf StoredValueResponse.Result is Success or Partial, one entry per StoredValueRequest.StoredValueData loaded or activated.',
          ),
        ),
      ),
      PaymentReceipt: v.optional(v.array(PaymentReceiptSchema)),
    }),
    v.description(
      'It conveys Information related to the Stored Value transaction processed by the POI System.\nContent of the Stored Value Response message.',
    ),
  ),
  v.metadata({ ref: 'StoredValueResponse' }),
)

export type StoredValueResponse = v.InferOutput<typeof StoredValueResponseSchema>

export const RepeatedResponseMessageBodySchema = v.pipe(
  v.partial(
    v.object({
      LoyaltyResponse: LoyaltyResponseSchema,
      PaymentResponse: PaymentResponseSchema,
      ReversalResponse: ReversalResponseSchema,
      StoredValueResponse: StoredValueResponseSchema,
      CardAcquisitionResponse: CardAcquisitionResponseSchema,
      CardReaderAPDUResponse: CardReaderAPDUResponseSchema,
    }),
  ),
  v.metadata({ ref: 'RepeatedResponseMessageBody' }),
)

export type RepeatedResponseMessageBody = v.InferOutput<typeof RepeatedResponseMessageBodySchema>

export const RepeatedMessageResponseSchema = v.pipe(
  v.object({
    MessageHeader: MessageHeaderSchema,
    RepeatedResponseMessageBody: RepeatedResponseMessageBodySchema,
  }),
  v.metadata({ ref: 'RepeatedMessageResponse' }),
)

export type RepeatedMessageResponse = v.InferOutput<typeof RepeatedMessageResponseSchema>

export const TransactionStatusResponseSchema = v.pipe(
  v.pipe(
    v.object({
      Response: v.pipe(ResponseSchema, v.description('Result of a message request processing.')),
      MessageReference: v.optional(
        v.pipe(
          MessageReferenceSchema,
          v.description(
            'Identification of a previous POI transaction.\nIf `Response.Result` is Success.',
          ),
        ),
      ),
      RepeatedMessageResponse: v.optional(
        v.pipe(
          RepeatedMessageResponseSchema,
          v.description(
            'Content of the requested Message Response.\nIf Result is Success (process completed).',
          ),
        ),
      ),
    }),
    v.description(
      'Content of the TransactionStatus Response message.\nIt conveys Information related to the status of the last or current Payment, Loyalty or Reversal transaction.',
    ),
  ),
  v.metadata({ ref: 'TransactionStatusResponse' }),
)

export type TransactionStatusResponse = v.InferOutput<typeof TransactionStatusResponseSchema>

export const SaleToPOIResponseSchema = v.pipe(
  v.pipe(
    v.object({
      MessageHeader: MessageHeaderSchema,
      BalanceInquiryResponse: v.optional(
        v.pipe(
          BalanceInquiryResponseSchema,
          v.description('Content of the Balance Inquiry Response message.'),
        ),
      ),
      CardAcquisitionResponse: v.optional(
        v.pipe(
          CardAcquisitionResponseSchema,
          v.description('Content of the Card Acquisition Response message.'),
        ),
      ),
      AdminResponse: v.optional(
        v.pipe(AdminResponseSchema, v.description('Content of the Admin Response message.')),
      ),
      DiagnosisResponse: v.optional(
        v.pipe(
          DiagnosisResponseSchema,
          v.description('Content of the Diagnosis Response message.'),
        ),
      ),
      DisplayResponse: v.optional(
        v.pipe(DisplayResponseSchema, v.description('Content of the Display Response message.')),
      ),
      EnableServiceResponse: v.optional(
        v.pipe(
          EnableServiceResponseSchema,
          v.description('Content of the Enable Service Response message.'),
        ),
      ),
      GetTotalsResponse: v.optional(
        v.pipe(
          GetTotalsResponseSchema,
          v.description('Content of the Get Totals Response message.'),
        ),
      ),
      InputResponse: v.optional(
        v.pipe(InputResponseSchema, v.description('Content of the Input Response message.')),
      ),
      LoginResponse: v.optional(
        v.pipe(LoginResponseSchema, v.description('Content of the Login Response message.')),
      ),
      LogoutResponse: v.optional(
        v.pipe(LogoutResponseSchema, v.description('Content of the Logout Response message.')),
      ),
      LoyaltyResponse: v.optional(
        v.pipe(LoyaltyResponseSchema, v.description('Content of the Loyalty Response message.')),
      ),
      PaymentResponse: v.optional(
        v.pipe(PaymentResponseSchema, v.description('Content of the Payment Response message.')),
      ),
      PrintResponse: v.optional(
        v.pipe(PrintResponseSchema, v.description('Content of the Print Response message.')),
      ),
      CardReaderAPDUResponse: v.optional(
        v.pipe(
          CardReaderAPDUResponseSchema,
          v.description('Content of the Card Reader APDU Response message.'),
        ),
      ),
      ReconciliationResponse: v.optional(
        v.pipe(
          ReconciliationResponseSchema,
          v.description('Content of the Reconciliation Response message.'),
        ),
      ),
      ReversalResponse: v.optional(
        v.pipe(ReversalResponseSchema, v.description('Content of the Reversal Response message.')),
      ),
      StoredValueResponse: v.optional(
        v.pipe(
          StoredValueResponseSchema,
          v.description('Content of the Stored Value Response message.'),
        ),
      ),
      TransactionStatusResponse: v.optional(
        v.pipe(
          TransactionStatusResponseSchema,
          v.description('Content of the TransactionStatus Response message.'),
        ),
      ),
    }),
    v.description(
      'The SaleToPOIResponse message pair is a container for the response message content. It contains a MessageHeader and a message body.',
    ),
  ),
  v.metadata({ ref: 'SaleToPOIResponse' }),
)

export type SaleToPOIResponse = v.InferOutput<typeof SaleToPOIResponseSchema>

export const TerminalAPIResponseSchema = v.pipe(
  v.pipe(
    v.object({ SaleToPOIResponse: SaleToPOIResponseSchema }),
    v.description('The response payload of the Adyen Terminal API.'),
  ),
  v.metadata({ ref: 'TerminalAPIResponse' }),
)

export type TerminalAPIResponse = v.InferOutput<typeof TerminalAPIResponseSchema>

export const SecurityTrailerSchema = v.pipe(
  v.pipe(
    v.object({
      AdyenCryptoVersion: v.pipe(v.number(), v.integer()),
      KeyIdentifier: v.pipe(v.string(), v.regex(/^.+$/)),
      KeyVersion: v.pipe(v.number(), v.integer()),
      Nonce: v.pipe(v.string(), v.regex(/^.+$/)),
      Hmac: v.pipe(v.string(), v.regex(/^.+$/)),
    }),
    v.description(
      'It contains information related to the security of the message.\nSecurityTrailer as used by Adyen.',
    ),
  ),
  v.metadata({ ref: 'SecurityTrailer' }),
)

export type SecurityTrailer = v.InferOutput<typeof SecurityTrailerSchema>

export const AbortResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A successful `AbortRequest` returns a response with a **200 OK** HTTP status code and no body.',
    ),
  ),
  v.metadata({ ref: 'AbortResponse' }),
)

export type AbortResponse = v.InferOutput<typeof AbortResponseSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
