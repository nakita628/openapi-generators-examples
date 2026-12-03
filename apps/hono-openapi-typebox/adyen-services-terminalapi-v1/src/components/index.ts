import { Type, type Static } from 'typebox'

export const TokenRequestedTypeSchema = Type.Union(
  [Type.Literal('Transaction'), Type.Literal('Customer')],
  {
    ref: 'TokenRequestedType',
    description:
      'Type of token replacing the PAN of a payment card to identify the payment mean of the customer. It allows, for a merchant, to use a token for a transaction only or for a longer period.\nPossible values:\n* **Transaction**\n* **Customer**',
  },
)

export type TokenRequestedType = Static<typeof TokenRequestedTypeSchema>

export const CustomerOrderReqSchema = Type.Array(
  Type.Union([Type.Literal('Open'), Type.Literal('Closed'), Type.Literal('Both')]),
  {
    ref: 'CustomerOrderReq',
    description:
      'List of customer order open, closed or both to be sent in the response messages.\nPossible values:\n* **Both**\n* **Closed**\n* **Open**',
  },
)

export type CustomerOrderReq = Static<typeof CustomerOrderReqSchema>

export const TrackFormatSchema = Type.Union(
  [
    Type.Literal('ISO'),
    Type.Literal('JIS-I'),
    Type.Literal('JIS-II'),
    Type.Literal('AAMVA'),
    Type.Literal('CMC-7'),
    Type.Literal('E-13B'),
  ],
  {
    ref: 'TrackFormat',
    description:
      'Magnetic track or magnetic ink characters line.\nPossible values:\n* **ISO**\n* **JIS-I**\n* **JIS-II**\n* **AAMVA**\n* **CMC-7**\n* **E-13B**',
  },
)

export type TrackFormat = Static<typeof TrackFormatSchema>

export const EntryModeSchema = Type.Array(
  Type.Union([
    Type.Literal('RFID'),
    Type.Literal('Keyed'),
    Type.Literal('Manual'),
    Type.Literal('File'),
    Type.Literal('Scanned'),
    Type.Literal('MagStripe'),
    Type.Literal('ICC'),
    Type.Literal('SynchronousICC'),
    Type.Literal('Tapped'),
    Type.Literal('Contactless'),
    Type.Literal('Mobile'),
  ]),
  { ref: 'EntryMode' },
)

export type EntryMode = Static<typeof EntryModeSchema>

export const ResultSchema = Type.Union(
  [Type.Literal('Success'), Type.Literal('Failure'), Type.Literal('Partial')],
  { ref: 'Result', description: '\nPossible values:\n* **Success**\n* **Failure**\n* **Partial**' },
)

export type Result = Static<typeof ResultSchema>

export const ErrorConditionSchema = Type.Union(
  [
    Type.Literal('Aborted'),
    Type.Literal('Busy'),
    Type.Literal('Cancel'),
    Type.Literal('DeviceOut'),
    Type.Literal('InsertedCard'),
    Type.Literal('InProgress'),
    Type.Literal('LoggedOut'),
    Type.Literal('MessageFormat'),
    Type.Literal('NotAllowed'),
    Type.Literal('NotFound'),
    Type.Literal('PaymentRestriction'),
    Type.Literal('Refusal'),
    Type.Literal('UnavailableDevice'),
    Type.Literal('UnavailableService'),
    Type.Literal('InvalidCard'),
    Type.Literal('UnreachableHost'),
    Type.Literal('WrongPIN'),
  ],
  {
    ref: 'ErrorCondition',
    description:
      '\nPossible values:\n* **Aborted**\n* **Busy**\n* **Cancel**\n* **DeviceOut**\n* **InsertedCard**\n* **InProgress**\n* **LoggedOut**\n* **MessageFormat**\n* **NotAllowed**\n* **NotFound**\n* **PaymentRestriction**\n* **Refusal**\n* **UnavailableDevice**\n* **UnavailableService**\n* **InvalidCard**\n* **UnreachableHost**\n* **WrongPIN**',
  },
)

export type ErrorCondition = Static<typeof ErrorConditionSchema>

export const GlobalStatusSchema = Type.Union(
  [
    Type.Literal('OK'),
    Type.Literal('Busy'),
    Type.Literal('Maintenance'),
    Type.Literal('Unreachable'),
  ],
  {
    ref: 'GlobalStatus',
    description: '\nPossible values:\n* **OK**\n* **Busy**\n* **Maintenance**\n* **Unreachable**',
  },
)

export type GlobalStatus = Static<typeof GlobalStatusSchema>

export const PrinterStatusSchema = Type.Union(
  [
    Type.Literal('OK'),
    Type.Literal('PaperLow'),
    Type.Literal('NoPaper'),
    Type.Literal('PaperJam'),
    Type.Literal('OutOfOrder'),
  ],
  {
    ref: 'PrinterStatus',
    description:
      'Indicates if the printer is working and usable.\nPossible values:\n* **OK**\n* **PaperLow**\n* **NoPaper**\n* **PaperJam**\n* **OutOfOrder**',
  },
)

export type PrinterStatus = Static<typeof PrinterStatusSchema>

export const DeviceSchema = Type.Union(
  [
    Type.Literal('CashierDisplay'),
    Type.Literal('CustomerDisplay'),
    Type.Literal('CashierInput'),
    Type.Literal('CustomerInput'),
  ],
  {
    ref: 'Device',
    description:
      '\nPossible values:\n* **CashierDisplay**\n* **CustomerDisplay**\n* **CashierInput**\n* **CustomerInput**',
  },
)

export type Device = Static<typeof DeviceSchema>

export const InfoQualifySchema = Type.Union(
  [
    Type.Literal('Status'),
    Type.Literal('Error'),
    Type.Literal('Display'),
    Type.Literal('Sound'),
    Type.Literal('Input'),
    Type.Literal('POIReplication'),
    Type.Literal('CustomerAssistance'),
    Type.Literal('Receipt'),
    Type.Literal('Document'),
    Type.Literal('Voucher'),
  ],
  {
    ref: 'InfoQualify',
    description:
      '\nPossible values:\n* **Status**\n* **Error**\n* **Display**\n* **Sound**\n* **Input**\n* **POIReplication**\n* **CustomerAssistance**\n* **Receipt**\n* **Document**\n* **Voucher**',
  },
)

export type InfoQualify = Static<typeof InfoQualifySchema>

export const OutputFormatSchema = Type.Union(
  [
    Type.Literal('MessageRef'),
    Type.Literal('Text'),
    Type.Literal('XHTML'),
    Type.Literal('BarCode'),
  ],
  {
    ref: 'OutputFormat',
    description:
      'Format of the content to display or print. Display or print device function.\nPossible values:\n* **MessageRef**\n* **Text**\n* **XHTML**\n* **BarCode**',
  },
)

export type OutputFormat = Static<typeof OutputFormatSchema>

export const CharacterWidthSchema = Type.Union(
  [Type.Literal('SingleWidth'), Type.Literal('DoubleWidth')],
  {
    ref: 'CharacterWidth',
    description: '\nPossible values:\n* **SingleWidth**\n* **DoubleWidth**',
  },
)

export type CharacterWidth = Static<typeof CharacterWidthSchema>

export const CharacterHeightSchema = Type.Union(
  [Type.Literal('SingleHeight'), Type.Literal('DoubleHeight'), Type.Literal('HalfHeight')],
  {
    ref: 'CharacterHeight',
    description: '\nPossible values:\n* **SingleHeight**\n* **DoubleHeight**\n* **HalfHeight**',
  },
)

export type CharacterHeight = Static<typeof CharacterHeightSchema>

export const CharacterStyleSchema = Type.Union(
  [Type.Literal('Normal'), Type.Literal('Bold'), Type.Literal('Italic'), Type.Literal('Underline')],
  {
    ref: 'CharacterStyle',
    description: '\nPossible values:\n* **Normal**\n* **Bold**\n* **Italic**\n* **Underline**',
  },
)

export type CharacterStyle = Static<typeof CharacterStyleSchema>

export const AlignmentSchema = Type.Union(
  [Type.Literal('Left'), Type.Literal('Right'), Type.Literal('Centred'), Type.Literal('Justified')],
  {
    ref: 'Alignment',
    description: '\nPossible values:\n* **Left**\n* **Right**\n* **Centred**\n* **Justified**',
  },
)

export type Alignment = Static<typeof AlignmentSchema>

export const MenuEntryTagSchema = Type.Union(
  [
    Type.Literal('Selectable'),
    Type.Literal('NonSelectable'),
    Type.Literal('SubMenu'),
    Type.Literal('NonSelectableSubMenu'),
  ],
  {
    ref: 'MenuEntryTag',
    description:
      'Characteristics related to the selection of a menu entry.\nPossible values:\n* **Selectable**\n* **NonSelectable**\n* **SubMenu**\n* **NonSelectableSubMenu**',
  },
)

export type MenuEntryTag = Static<typeof MenuEntryTagSchema>

export const TransactionActionSchema = Type.Union(
  [Type.Literal('StartTransaction'), Type.Literal('AbortTransaction')],
  {
    ref: 'TransactionAction',
    description:
      'Action to realise on a transaction. In an `EnableService` request message:\n  - Starts a transaction by a swipe-ahead mechanism, with the services which are enabled.\n  - Aborts a swipe-ahead transaction or started by a `CardAcquisition`, and not followed by a service request from the Sale System to complete the transaction.\nPossible values:\n* **StartTransaction**\n* **AbortTransaction**',
  },
)

export type TransactionAction = Static<typeof TransactionActionSchema>

export const ServicesEnabledSchema = Type.Array(
  Type.Union([Type.Literal('CardAcquisition'), Type.Literal('Payment'), Type.Literal('Loyalty')]),
  {
    ref: 'ServicesEnabled',
    description:
      'Services which are enabled before the start-up of a transaction.\nMandatory if `TransactionAction` is `StartTransaction`, absent if not.\nPossible values:\n* **CardAcquisition**\n* **Loyalty**\n* **Payment**',
  },
)

export type ServicesEnabled = Static<typeof ServicesEnabledSchema>

export const PaymentTypeSchema = Type.Union(
  [
    Type.Literal('Normal'),
    Type.Literal('Refund'),
    Type.Literal('OneTimeReservation'),
    Type.Literal('FirstReservation'),
    Type.Literal('UpdateReservation'),
    Type.Literal('Completion'),
    Type.Literal('CashAdvance'),
    Type.Literal('CashDeposit'),
    Type.Literal('Recurring'),
    Type.Literal('Instalment'),
    Type.Literal('IssuerInstalment'),
    Type.Literal('PaidOut'),
  ],
  {
    ref: 'PaymentType',
    description:
      '\nPossible values:\n* **Normal**\n* **Refund**\n* **OneTimeReservation**\n* **FirstReservation**\n* **UpdateReservation**\n* **Completion**\n* **CashAdvance**\n* **CashDeposit**\n* **Recurring**\n* **Instalment**\n* **IssuerInstalment**\n* **PaidOut**',
  },
)

export type PaymentType = Static<typeof PaymentTypeSchema>

export const PaymentInstrumentTypeSchema = Type.Union(
  [
    Type.Literal('Card'),
    Type.Literal('Check'),
    Type.Literal('Mobile'),
    Type.Literal('StoredValue'),
    Type.Literal('Cash'),
  ],
  {
    ref: 'PaymentInstrumentType',
    description:
      '\nPossible values:\n* **Card**\n* **Check**\n* **Mobile**\n* **StoredValue**\n* **Cash**',
  },
)

export type PaymentInstrumentType = Static<typeof PaymentInstrumentTypeSchema>

export const TypeCodeSchema = Type.Union([Type.Literal('Personal'), Type.Literal('Company')], {
  ref: 'TypeCode',
  description: '\nPossible values:\n* **Personal**\n* **Company**',
})

export type TypeCode = Static<typeof TypeCodeSchema>

export const StoredValueAccountTypeSchema = Type.Union(
  [Type.Literal('GiftCard'), Type.Literal('PhoneCard'), Type.Literal('Other')],
  {
    ref: 'StoredValueAccountType',
    description: '\nPossible values:\n* **GiftCard**\n* **PhoneCard**\n* **Other**',
  },
)

export type StoredValueAccountType = Static<typeof StoredValueAccountTypeSchema>

export const IdentificationTypeSchema = Type.Union(
  [
    Type.Literal('PAN'),
    Type.Literal('ISOTrack2'),
    Type.Literal('BarCode'),
    Type.Literal('AccountNumber'),
    Type.Literal('PhoneNumber'),
  ],
  {
    ref: 'IdentificationType',
    description:
      '\nPossible values:\n* **PAN**\n* **ISOTrack2**\n* **BarCode**\n* **AccountNumber**\n* **PhoneNumber**',
  },
)

export type IdentificationType = Static<typeof IdentificationTypeSchema>

export const IdentificationSupportSchema = Type.Union(
  [
    Type.Literal('NoCard'),
    Type.Literal('LoyaltyCard'),
    Type.Literal('HybridCard'),
    Type.Literal('LinkedCard'),
  ],
  {
    ref: 'IdentificationSupport',
    description:
      'Support of the loyalty account identification. Allows knowing where and how you have found the loyalty account identification.\nPossible values:\n* **NoCard**\n* **LoyaltyCard**\n* **HybridCard**\n* **LinkedCard**',
  },
)

export type IdentificationSupport = Static<typeof IdentificationSupportSchema>

export const InstalmentTypeSchema = Type.Union(
  [
    Type.Literal('DeferredInstalments'),
    Type.Literal('EqualInstalments'),
    Type.Literal('InequalInstalments'),
  ],
  {
    ref: 'InstalmentType',
    description:
      'Type of instalment transaction. For requesting an instalment payment transaction.\nPossible values:\n* **DeferredInstalments**\n* **EqualInstalments**\n* **InequalInstalments**',
  },
)

export type InstalmentType = Static<typeof InstalmentTypeSchema>

export const PeriodUnitSchema = Type.Union(
  [Type.Literal('Daily'), Type.Literal('Weekly'), Type.Literal('Monthly'), Type.Literal('Annual')],
  {
    ref: 'PeriodUnit',
    description:
      'Type of instalment transaction.\nPossible values:\n* **Daily**\n* **Weekly**\n* **Monthly**\n* **Annual**',
  },
)

export type PeriodUnit = Static<typeof PeriodUnitSchema>

export const LoyaltyHandlingSchema = Type.Union(
  [
    Type.Literal('Forbidden'),
    Type.Literal('Processed'),
    Type.Literal('Allowed'),
    Type.Literal('Proposed'),
    Type.Literal('Required'),
  ],
  {
    ref: 'LoyaltyHandling',
    description:
      '\nPossible values:\n* **Forbidden**\n* **Processed**\n* **Allowed**\n* **Proposed**\n* **Required**',
  },
)

export type LoyaltyHandling = Static<typeof LoyaltyHandlingSchema>

export const ForceEntryModeSchema = Type.Array(
  Type.Union([
    Type.Literal('RFID'),
    Type.Literal('Keyed'),
    Type.Literal('Manual'),
    Type.Literal('File'),
    Type.Literal('Scanned'),
    Type.Literal('MagStripe'),
    Type.Literal('ICC'),
    Type.Literal('SynchronousICC'),
    Type.Literal('Tapped'),
    Type.Literal('Contactless'),
    Type.Literal('CheckReader'),
  ]),
  { ref: 'ForceEntryMode' },
)

export type ForceEntryMode = Static<typeof ForceEntryModeSchema>

export const DocumentQualifierSchema = Type.Union(
  [
    Type.Literal('SaleReceipt'),
    Type.Literal('CashierReceipt'),
    Type.Literal('CustomerReceipt'),
    Type.Literal('Document'),
    Type.Literal('Voucher'),
    Type.Literal('Journal'),
  ],
  {
    ref: 'DocumentQualifier',
    description:
      '\nPossible values:\n* **SaleReceipt**\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Voucher**\n* **Journal**',
  },
)

export type DocumentQualifier = Static<typeof DocumentQualifierSchema>

export const AuthenticationMethodSchema = Type.Array(
  Type.Union([
    Type.Literal('Bypass'),
    Type.Literal('ManualVerification'),
    Type.Literal('MerchantAuthentication'),
    Type.Literal('OfflinePIN'),
    Type.Literal('OnlinePIN'),
    Type.Literal('PaperSignature'),
    Type.Literal('SecuredChannel'),
    Type.Literal('SecureCertificate'),
    Type.Literal('SecureNoCertificate'),
    Type.Literal('SignatureCapture'),
    Type.Literal('UnknownMethod'),
  ]),
  {
    ref: 'AuthenticationMethod',
    description:
      'Method for customer authentication. Allows the Sale System informed about customer authentication for the payment transaction.\nPossible values:\n* **Bypass**\n* **ManualVerification**\n* **MerchantAuthentication**\n* **OfflinePIN**\n* **OnlinePIN**\n* **PaperSignature**\n* **SecureCertificate**\n* **SecureNoCertificate**\n* **SecuredChannel**\n* **SignatureCapture**\n* **UnknownMethod**',
  },
)

export type AuthenticationMethod = Static<typeof AuthenticationMethodSchema>

export const StoredValueTransactionTypeSchema = Type.Union(
  [
    Type.Literal('Reserve'),
    Type.Literal('Activate'),
    Type.Literal('Load'),
    Type.Literal('Unload'),
    Type.Literal('Reverse'),
    Type.Literal('Duplicate'),
  ],
  {
    ref: 'StoredValueTransactionType',
    description:
      '\nPossible values:\n* **Reserve**\n* **Activate**\n* **Load**\n* **Unload**\n* **Reverse**\n* **Duplicate**',
  },
)

export type StoredValueTransactionType = Static<typeof StoredValueTransactionTypeSchema>

export const ReversalReasonSchema = Type.Union(
  [
    Type.Literal('CustCancel'),
    Type.Literal('MerchantCancel'),
    Type.Literal('Malfunction'),
    Type.Literal('Unable2Compl'),
  ],
  {
    ref: 'ReversalReason',
    description:
      'Reason of the payment or loyalty reversal.\nPossible values:\n* **CustCancel**\n* **MerchantCancel**\n* **Malfunction**\n* **Unable2Compl**',
  },
)

export type ReversalReason = Static<typeof ReversalReasonSchema>

export const ReconciliationTypeSchema = Type.Union(
  [
    Type.Literal('SaleReconciliation'),
    Type.Literal('AcquirerSynchronisation'),
    Type.Literal('AcquirerReconciliation'),
    Type.Literal('PreviousReconciliation'),
  ],
  {
    ref: 'ReconciliationType',
    description:
      '\nPossible values:\n* **SaleReconciliation**\n* **AcquirerSynchronisation**\n* **AcquirerReconciliation**\n* **PreviousReconciliation**',
  },
)

export type ReconciliationType = Static<typeof ReconciliationTypeSchema>

export const TransactionTypeSchema = Type.Union(
  [
    Type.Literal('Debit'),
    Type.Literal('Credit'),
    Type.Literal('ReverseDebit'),
    Type.Literal('ReverseCredit'),
    Type.Literal('OneTimeReservation'),
    Type.Literal('CompletedDeffered'),
    Type.Literal('FirstReservation'),
    Type.Literal('UpdateReservation'),
    Type.Literal('CompletedReservation'),
    Type.Literal('CashAdvance'),
    Type.Literal('IssuerInstalment'),
    Type.Literal('Declined'),
    Type.Literal('Failed'),
    Type.Literal('Award'),
    Type.Literal('ReverseAward'),
    Type.Literal('Redemption'),
    Type.Literal('ReverseRedemption'),
    Type.Literal('Rebate'),
    Type.Literal('ReverseRebate'),
  ],
  {
    ref: 'TransactionType',
    description:
      '\nPossible values:\n* **Debit**\n* **Credit**\n* **ReverseDebit**\n* **ReverseCredit**\n* **OneTimeReservation**\n* **CompletedDeffered**\n* **FirstReservation**\n* **UpdateReservation**\n* **CompletedReservation**\n* **CashAdvance**\n* **IssuerInstalment**\n* **Declined**\n* **Failed**\n* **Award**\n* **ReverseAward**\n* **Redemption**\n* **ReverseRedemption**\n* **Rebate**\n* **ReverseRebate**',
  },
)

export type TransactionType = Static<typeof TransactionTypeSchema>

export const TotalDetailsSchema = Type.Array(
  Type.Union([
    Type.Literal('POIID'),
    Type.Literal('SaleID'),
    Type.Literal('OperatorID'),
    Type.Literal('ShiftNumber'),
    Type.Literal('TotalsGroupID'),
  ]),
  {
    ref: 'TotalDetails',
    description:
      'Indicates the hierarchical structure of the reconciliation result of the Sale to POI reconciliation.\nRequired to present totals per value of element included in this cluster (POI Terminal, Sale Terminal, Cashier, Shift, TotalsGroupID).\nPossible values:\n* **OperatorID**\n* **POIID**\n* **SaleID**\n* **ShiftNumber**\n* **TotalsGroupID**',
  },
)

export type TotalDetails = Static<typeof TotalDetailsSchema>

export const AccountTypeSchema = Type.Union(
  [
    Type.Literal('Default'),
    Type.Literal('Savings'),
    Type.Literal('Checking'),
    Type.Literal('CreditCard'),
    Type.Literal('Universal'),
    Type.Literal('Investment'),
    Type.Literal('CardTotals'),
    Type.Literal('EpurseCard'),
  ],
  {
    ref: 'AccountType',
    description:
      'Type of cardholder account used for the transaction. Allows a cardholder to select the type of account used for the transaction.\nPossible values:\n* **Default**\n* **Savings**\n* **Checking**\n* **CreditCard**\n* **Universal**\n* **Investment**\n* **CardTotals**\n* **EpurseCard**',
  },
)

export type AccountType = Static<typeof AccountTypeSchema>

export const MessageCategorySchema = Type.Union(
  [
    Type.Literal('Abort'),
    Type.Literal('Admin'),
    Type.Literal('BalanceInquiry'),
    Type.Literal('CardAcquisition'),
    Type.Literal('Diagnosis'),
    Type.Literal('Display'),
    Type.Literal('EnableService'),
    Type.Literal('Event'),
    Type.Literal('GetTotals'),
    Type.Literal('Input'),
    Type.Literal('InputUpdate'),
    Type.Literal('Login'),
    Type.Literal('Logout'),
    Type.Literal('Loyalty'),
    Type.Literal('Payment'),
    Type.Literal('Print'),
    Type.Literal('Reconciliation'),
    Type.Literal('Reversal'),
    Type.Literal('StoredValue'),
    Type.Literal('TransactionStatus'),
    Type.Literal('None'),
  ],
  {
    ref: 'MessageCategory',
    description:
      '\nPossible values:\n* **Abort**\n* **Admin**\n* **BalanceInquiry**\n* **CardAcquisition**\n* **Diagnosis**\n* **Display**\n* **EnableService**\n* **Event**\n* **GetTotals**\n* **Input**\n* **InputUpdate**\n* **Login**\n* **Logout**\n* **Loyalty**\n* **Payment**\n* **Print**\n* **Reconciliation**\n* **Reversal**\n* **StoredValue**\n* **TransactionStatus**\n* **None**',
  },
)

export type MessageCategory = Static<typeof MessageCategorySchema>

export const MessageTypeSchema = Type.Union(
  [Type.Literal('Request'), Type.Literal('Response'), Type.Literal('Notification')],
  {
    ref: 'MessageType',
    description: '\nPossible values:\n* **Request**\n* **Response**\n* **Notification**',
  },
)

export type MessageType = Static<typeof MessageTypeSchema>

export const MessageClassSchema = Type.Union(
  [Type.Literal('Service'), Type.Literal('Device'), Type.Literal('Event')],
  {
    ref: 'MessageClass',
    description: '\nPossible values:\n* **Service**\n* **Device**\n* **Event**',
  },
)

export type MessageClass = Static<typeof MessageClassSchema>

export const EventToNotifySchema = Type.Union(
  [
    Type.Literal('BeginMaintenance'),
    Type.Literal('EndMaintenance'),
    Type.Literal('Shutdown'),
    Type.Literal('Initialised'),
    Type.Literal('OutOfOrder'),
    Type.Literal('Completed'),
    Type.Literal('Abort'),
    Type.Literal('SaleWakeUp'),
    Type.Literal('SaleAdmin'),
    Type.Literal('CustomerLanguage'),
    Type.Literal('KeyPressed'),
    Type.Literal('SecurityAlarm'),
    Type.Literal('StopAssistance'),
    Type.Literal('CardInserted'),
    Type.Literal('CardRemoved'),
    Type.Literal('Reject'),
    Type.Literal('UseAnotherCardForPreauth'),
    Type.Literal('ScanBarcodeResult'),
  ],
  {
    ref: 'EventToNotify',
    description:
      'Event the POI notifies to the Sale System.\nPossible values:\n* **BeginMaintenance**\n* **EndMaintenance**\n* **Shutdown**\n* **Initialised**\n* **OutOfOrder**\n* **Completed**\n* **Abort**\n* **SaleWakeUp**\n* **SaleAdmin**\n* **CustomerLanguage**\n* **KeyPressed**\n* **SecurityAlarm**\n* **StopAssistance**\n* **CardInserted**\n* **CardRemoved**\n* **Reject**\n* **UseAnotherCardForPreauth**\n* **ScanBarcodeResult**',
  },
)

export type EventToNotify = Static<typeof EventToNotifySchema>

export const InputCommandSchema = Type.Union(
  [
    Type.Literal('GetAnyKey'),
    Type.Literal('GetConfirmation'),
    Type.Literal('SiteManager'),
    Type.Literal('TextString'),
    Type.Literal('DigitString'),
    Type.Literal('DecimalString'),
    Type.Literal('GetFunctionKey'),
    Type.Literal('GetMenuEntry'),
    Type.Literal('Password'),
  ],
  {
    ref: 'InputCommand',
    description:
      '\nPossible values:\n* **GetAnyKey**\n* **GetConfirmation**\n* **SiteManager**\n* **TextString**\n* **DigitString**\n* **DecimalString**\n* **GetFunctionKey**\n* **GetMenuEntry**\n* **Password**',
  },
)

export type InputCommand = Static<typeof InputCommandSchema>

export const ResponseModeSchema = Type.Union(
  [
    Type.Literal('NotRequired'),
    Type.Literal('Immediate'),
    Type.Literal('PrintEnd'),
    Type.Literal('SoundEnd'),
  ],
  {
    ref: 'ResponseMode',
    description:
      '\nPossible values:\n* **NotRequired**\n* **Immediate**\n* **PrintEnd**\n* **SoundEnd**',
  },
)

export type ResponseMode = Static<typeof ResponseModeSchema>

export const SaleToIssuerDataSchema = Type.Object(
  {
    StatementReference: Type.Optional(
      Type.String({ pattern: '^.+$', description: 'Label to print on the bank statement.' }),
    ),
  },
  {
    ref: 'SaleToIssuerData',
    description:
      'Sale information intended for the Issuer.\nThe POI System receives this information and sends it to the Acquirer for the Issuer without any change.',
  },
)

export type SaleToIssuerData = Static<typeof SaleToIssuerDataSchema>

export const TrackDataSchema = Type.Object(
  {
    TrackNumb: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 3, description: 'Card track number.', default: 2 }),
    ),
    TrackFormat: Type.Optional(TrackFormatSchema),
    TrackValue: Type.String({ pattern: '^.{1,104}$', description: 'Card track content.' }),
  },
  {
    ref: 'TrackData',
    description:
      'Magnetic track or magnetic ink characters line.\nISO 7813 - ISO 4909.\nGeneric data structure for a card track, used when the magstripe card reader is located on the Sale Terminal, or for magstripe Card Reader device request. The data structure is also used to store the line at the bottom of a bank check.',
  },
)

export type TrackData = Static<typeof TrackDataSchema>

export const SensitiveCardDataSchema = Type.Object(
  {
    PAN: Type.Optional(
      Type.String({ pattern: '^[0-9]*$', description: 'Primary Account Number.' }),
    ),
    CardSeqNumb: Type.Optional(
      Type.String({
        pattern: '^[0-9]*$',
        description: 'Card Sequence Number.\nIf EntryMode is File, Keyed, or Manual.',
      }),
    ),
    ExpiryDate: Type.Optional(
      Type.String({
        pattern: '^[0-9]*$',
        description: 'Date after which the card cannot be used.\nIf EntryMode is File.',
      }),
    ),
    TrackData: Type.Optional(
      Type.Array(TrackDataSchema, {
        description:
          'Magnetic track or magnetic ink characters line.\nIf EntryMode is MagStripe or RFID .',
      }),
    ),
  },
  {
    ref: 'SensitiveCardData',
    description:
      'This data structure could be CMS protected (EnvelopedData). In this case the data structure SensitiveCardData is replaced by the data structure ProtectedCardData of type ContentInformationType.\nWhen this data is protected, the exact content is unknown by the Sale System, and might include\nall the information which are required by an external backup POI Server to make a batch payment\ntransaction in case of problem with the POI System.\nSensitive information related to the payment card, entered or read\nby the Sale System.',
  },
)

export type SensitiveCardData = Static<typeof SensitiveCardDataSchema>

export const PaymentTokenSchema = Type.Object(
  {
    TokenRequestedType: TokenRequestedTypeSchema,
    TokenValue: Type.String({
      pattern: '^.+$',
      description:
        'Payment token replacing the PAN of the payment card to identify the payment\n mean of the customer.',
    }),
    ExpiryDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Expiry date and time. Limits the validity of a payment token.',
      }),
    ),
  },
  {
    ref: 'PaymentToken',
    description:
      'Surrogate of the PAN (Primary Account Number) of the payment card to\n identify the payment mean of the customer. It allows, for a merchant, to identify\n the customer.',
  },
)

export type PaymentToken = Static<typeof PaymentTokenSchema>

export const CardDataSchema = Type.Object(
  {
    PaymentBrand: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Type of payment card.\nIf card PAN is readable.\nIndicates the card used to pay in the PaymentResponse. Sent in the CardAcquisitionResponse, to leave the Cashier to choose between several applications in a smartcard, or several brand in a co-branded card. In this case, the CardAcquisitionRequest.ForceCustomerSelectionFlag must contain the value False. Brands are part of the POI and Sale Systems configurations.',
      }),
    ),
    MaskedPan: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Masked Primary Account Number\nPart of the PAN is replaced by a string of * characters, to identify a customer account or relationship. Presence of this data element, which replace the PAN when SensitiveCardData is protected and replaced by ProtectedCardData. Alternatively the MaskedPAN can be used as a token to identify a customer.',
      }),
    ),
    PaymentAccountRef: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Reference of the PAN, which identifies the PAN or the card uniquely, named also PAR (Payment Account Reference). This reference may be defined by the card issuer or by a token service provider under the control of the card issuer, and cannot be used for a payment transaction.',
      }),
    ),
    EntryMode: Type.Optional(EntryModeSchema),
    CardCountryCode: Type.Optional(
      Type.String({
        pattern: '^[0-9]*$',
        description: 'Country Code attached to the card (3 numerics).\nIf available in the card.',
      }),
    ),
    ProtectedCardData: Type.Optional(
      Type.String({
        description:
          'Sensitive information related to the payment card, protected by CMS.\nSensitiveCardData protected by CMS EnvelopedData.',
      }),
    ),
    SensitiveCardData: Type.Optional(SensitiveCardDataSchema),
    PaymentToken: Type.Optional(PaymentTokenSchema),
  },
  {
    ref: 'CardData',
    description:
      'Information related to the payment card used for the transaction.\nAllows acquisition of the card data by the Sale System before the Payment, CardAcquisition, or BalanceInquiry request to the POI. It can also be sent in the CardAcquisition response, to be processed by the Sale System.',
  },
)

export type CardData = Static<typeof CardDataSchema>

export const TransactionIDTypeSchema = Type.Object(
  {
    TransactionID: Type.String({
      pattern: '^.+$',
      description:
        'Unique identification of a transaction to identify the transaction on\nthe Sale System (e.g. ticket number), or the POI System.',
    }),
    TimeStamp: Type.String({
      format: 'date-time',
      description:
        'Date and time of a transaction for the Sale System, the POI System or the Acquirer.\n Ensures the uniqueness of a transaction and indicates the time when the event\n occurs in the EventNotification message.',
    }),
  },
  {
    ref: 'TransactionIDType',
    description: 'Identification of a transaction for the Sale System or the POI System.',
  },
)

export type TransactionIDType = Static<typeof TransactionIDTypeSchema>

export const SaleTerminalDataSchema = Type.Object(
  {
    TotalsGroupID: Type.Optional(
      Type.String({
        pattern: '^.{1,16}$',
        description:
          'Identification of a group of transactions on a POI Terminal, having the same Sale features.\nCould be used to group POI for reconciliation or other purpose defined by the Sale System. The default value is assigned by the Login Request.',
      }),
    ),
  },
  {
    ref: 'SaleTerminalData',
    description:
      'Information related to the software and hardware features of the Sale Terminal.\nSent in the Login Request if a Sale Terminal is involved in the login. In other messages, sent when a logical device is out of order (SaleCapabilities) or when other data have changed or were missing in the Login.',
  },
)

export type SaleTerminalData = Static<typeof SaleTerminalDataSchema>

export const SaleDataSchema = Type.Object(
  {
    OperatorID: Type.Optional(
      Type.String({ pattern: '^.+$', description: 'Identification of the Cashier or Operator.' }),
    ),
    OperatorLanguage: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z]{2,2}$',
        description: 'Language of the Cashier or Operator.\nIf different from the Login.',
      }),
    ),
    ShiftNumber: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description: 'Shift number.\nIf different from the Login, see Login SaleData.',
      }),
    ),
    SaleTransactionID: TransactionIDTypeSchema,
    SaleReferenceID: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Identification of a Sale global transaction for a sequence of related POI transactions.\nIf payment reservation.',
      }),
    ),
    SaleTerminalData: Type.Optional(SaleTerminalDataSchema),
    TokenRequestedType: Type.Optional(TokenRequestedTypeSchema),
    CustomerOrderID: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description: 'Additional and optional identification of a customer order.',
      }),
    ),
    CustomerOrderReq: Type.Optional(CustomerOrderReqSchema),
    SaleToPOIData: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description: 'Sale information intended for the POI.\nStored with the transaction.',
      }),
    ),
    SaleToAcquirerData: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Sale information intended for the Acquirer.\nSend to the Acquirer if present.',
      }),
    ),
    SaleToIssuerData: Type.Optional(SaleToIssuerDataSchema),
  },
  {
    ref: 'SaleData',
    description:
      'Data associated with the Sale System, with a particular value during the processing of the payment by the POI, including the cards acquisition.',
  },
)

export type SaleData = Static<typeof SaleDataSchema>

export const POIDataSchema = Type.Object(
  {
    POITransactionID: TransactionIDTypeSchema,
    POIReconciliationID: Type.Optional(
      Type.String({
        pattern: '^[0-9]*$',
        description:
          'Identification of the reconciliation period between Sale and POI.\nIf Result is Success.',
      }),
    ),
  },
  {
    ref: 'POIData',
    description:
      'Data related to the POI System.\nIn the Message Response, identification of the POI transaction.',
  },
)

export type POIData = Static<typeof POIDataSchema>

export const SaleSoftwareSchema = Type.Object(
  {
    ManufacturerID: Type.String({
      pattern: '^.+$',
      description: 'Identification of the Manufacturer.',
    }),
    ApplicationName: Type.String({ pattern: '^.+$', description: 'Name of the software product.' }),
    SoftwareVersion: Type.String({
      pattern: '^.+$',
      description: 'Version of the software product.',
    }),
    CertificationCode: Type.String({
      pattern: '^.+$',
      description: 'Certification code of the software which manages the Sale to POI protocol.',
    }),
  },
  {
    ref: 'SaleSoftware',
    description:
      'Information related to the software of the Sale System which manages the NEXO Sale to POI protocol.',
  },
)

export type SaleSoftware = Static<typeof SaleSoftwareSchema>

export const POIStatusSchema = Type.Object(
  {
    GlobalStatus: GlobalStatusSchema,
    SecurityOKFlag: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the security module of the POI is working and usable.\nIf security module present.',
      }),
    ),
    PEDOKFlag: Type.Optional(
      Type.Boolean({ description: 'Indicates if the PED is working and usable.\nIf PED present.' }),
    ),
    CardReaderOKFlag: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the card readers are working and usable.\nIf card reader device present.',
      }),
    ),
    PrinterStatus: Type.Optional(PrinterStatusSchema),
    CommunicationOKFlag: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the communication infrastructure is working and usable.\nIf communication infrastructure present.',
      }),
    ),
    FraudPreventionFlag: Type.Optional(
      Type.Boolean({
        description:
          'Indicates a suspicion of fraud by the POI System.\nCould be set to True by the POI system to notify to the Sale system and the Cashier that a suspicion of fraud had been detected on the POI as an unexpected reboot of the POI.',
      }),
    ),
  },
  {
    ref: 'POIStatus',
    description:
      'Indicate the availability of the POI Terminal components. The data element is absent if the component is not part of the POI Terminal.\nState of a POI Terminal.',
  },
)

export type POIStatus = Static<typeof POIStatusSchema>

export const ResponseSchema = Type.Object(
  {
    Result: ResultSchema,
    ErrorCondition: Type.Optional(ErrorConditionSchema),
    AdditionalResponse: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Additional information related to processing status of a message request.\nIf present, the POI logs it for further examination.',
      }),
    ),
  },
  {
    ref: 'Response',
    description:
      'Result of a message request processing.\nIf Result is Success, `ErrorCondition` is absent or not used in the processing of the message. In the other cases, the `ErrorCondition` has to be present and can refine the processing of the message response. `AdditionalResponse` gives more information about the success or the failure of the message request processing, for logging without real time involvements.',
  },
)

export type Response = Static<typeof ResponseSchema>

export const POISoftwareSchema = Type.Object(
  {
    ManufacturerID: Type.String({
      pattern: '^.+$',
      description:
        'Identification of the Manufacturer. Sent in the Login Request (Response) to identify the Sale System (POI System) manufacturer during the session.',
    }),
    ApplicationName: Type.String({
      pattern: '^.+$',
      description:
        'Name of the software product. Sent in the Login Request (Response) to identify the Sale System (POI System) product name during the session.',
    }),
    SoftwareVersion: Type.String({
      pattern: '^.+$',
      description:
        'Version of the software product. Sent in the Login Request (Response) to identify the version of the Sale System (POI System) product software during the session.',
    }),
    CertificationCode: Type.String({
      pattern: '^.+$',
      description:
        'Certification code of the software which manages the Sale to POI protocol. Sent in the Login Request (Response) to get the certification code of the Sale System (POI System) product software. This code can be a software checksum or any number associated with the software.',
    }),
  },
  {
    ref: 'POISoftware',
    description:
      'Information related to the software of the POI System which manages the Sale to POI protocol. In a session allows identifying the product features of a POI System.',
  },
)

export type POISoftware = Static<typeof POISoftwareSchema>

export const POISystemDataSchema = Type.Object(
  {
    DateTime: Type.String({
      format: 'date-time',
      description:
        'Date and Time. In the response, the POI System gives its date and time to the Sale System.',
    }),
    POISoftware: POISoftwareSchema,
    POIStatus: Type.Optional(POIStatusSchema),
  },
  { ref: 'POISystemData' },
)

export type POISystemData = Static<typeof POISystemDataSchema>

export const OutputTextSchema = Type.Object(
  {
    Text: Type.String({ description: 'Content of text message to display, print or play.' }),
    CharacterSet: Type.Optional(
      Type.Integer({
        description:
          'Character height of the text string to display or print. Absence of this data element means the characters have normal height.',
      }),
    ),
    StartRow: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 500,
        description: 'Row where the text string has to be displayed or printed.',
      }),
    ),
    StartColumn: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 500,
        description: 'Column where the text string has to be displayed or printed.',
      }),
    ),
    CharacterWidth: Type.Optional(CharacterWidthSchema),
    CharacterHeight: Type.Optional(CharacterHeightSchema),
    CharacterStyle: Type.Optional(CharacterStyleSchema),
    Alignment: Type.Optional(AlignmentSchema),
    EndOfLineFlag: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the text is at the end of a line. Allows the display or the print of a new line and a carry-over return characters after the formatted text.',
        default: true,
      }),
    ),
  },
  {
    ref: 'OutputText',
    description:
      'Content of text message to display or print.\nIt conveys information related to the content of the text message and its format. All the data elements related to the format of the text to display or print are parameters valid for the whole text content.',
  },
)

export type OutputText = Static<typeof OutputTextSchema>

export const PredefinedContentSchema = Type.Object(
  {
    ReferenceID: Type.String({
      pattern: '^.+$',
      description: 'Identification of a predefined message to display or print.',
    }),
    Language: Type.Optional(
      Type.String({ pattern: '^[A-Za-z]{2,2}$', description: 'Identification of a language.' }),
    ),
  },
  {
    ref: 'PredefinedContent',
    description:
      'Reference of a predefined message to display or print.\nIt conveys information related to the predefined message.',
  },
)

export type PredefinedContent = Static<typeof PredefinedContentSchema>

export const OutputBarcodeSchema = Type.Object(
  {
    BarcodeValue: Type.String({
      pattern: '^.+$',
      description: 'Value with a Barcode coding. The barcode value to display or print.',
    }),
  },
  { ref: 'OutputBarcode' },
)

export type OutputBarcode = Static<typeof OutputBarcodeSchema>

export const OutputContentSchema = Type.Object(
  {
    OutputFormat: OutputFormatSchema,
    PredefinedContent: Type.Optional(PredefinedContentSchema),
    OutputText: Type.Optional(
      Type.Array(OutputTextSchema, {
        description:
          'Content of text message to display or print.\nMandatory, if `OutputFormat` is Text, not allowed otherwise. One instance of `OutputText` per shared format.',
      }),
    ),
    OutputXHTML: Type.Optional(
      Type.String({
        pattern: '^.{0,262144}$',
        description:
          'XHTML document body containing the message to display or print.\nMandatory if `OutputFormat` is XHTML, not allowed otherwise.',
      }),
    ),
    OutputBarcode: Type.Optional(OutputBarcodeSchema),
  },
  {
    ref: 'OutputContent',
    description:
      'Content to display or print.\nThis is a sequence of elements if they have different formats.',
  },
)

export type OutputContent = Static<typeof OutputContentSchema>

export const MenuEntrySchema = Type.Object(
  {
    MenuEntryTag: Type.Optional(MenuEntryTagSchema),
    DefaultSelectedFlag: Type.Optional(
      Type.Boolean({
        description:
          'Selection of a menu entry to be displayed. In Input request message, it allows selection of one or several menu entries before any user action.',
        default: false,
      }),
    ),
    OutputFormat: OutputFormatSchema,
    PredefinedContent: Type.Optional(PredefinedContentSchema),
    OutputText: Type.Optional(
      Type.Array(OutputTextSchema, {
        description:
          'Content of text message to display or print. It conveys Information related to the content of the text message and its format. All the data elements related to the format of the text to display or print are parameters valid for the whole Text content.',
      }),
    ),
    OutputXHTML: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description: 'XHTML document body containing the message to display or print.',
      }),
    ),
  },
  {
    ref: 'MenuEntry',
    description:
      'An entry of the menu to present to the Cashier.\nIt conveys message text and parameters of the menu entry. This output data could be only provided for an input command, in order to choose an entry of the menu.',
  },
)

export type MenuEntry = Static<typeof MenuEntrySchema>

export const DisplayOutputSchema = Type.Object(
  {
    ResponseRequiredFlag: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the message response is required.',
        default: true,
      }),
    ),
    MinimumDisplayTime: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 999,
        description: 'Number of seconds the message has to be displayed.',
        default: 0,
      }),
    ),
    Device: DeviceSchema,
    InfoQualify: InfoQualifySchema,
    OutputContent: OutputContentSchema,
    MenuEntry: Type.Optional(
      Type.Array(MenuEntrySchema, {
        description:
          'An entry of the menu to present to the Cashier. It conveys the message text and parameters of the menu entry. This output data could be only provided for an input command, in order to choose an entryof the menu.',
      }),
    ),
    OutputSignature: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Vendor-specific signature of the text message to display or print.\nIf protection has to be provided to the vendor on the text to display or print.',
      }),
    ),
  },
  {
    ref: 'DisplayOutput',
    description:
      'Information to display and how to process it.\nContains a complete display operation for a Display or an Input Device type. For the Input Devices, Diagnosis and `EnableService`, `ResponseRequiredFlag`, and `MinimumDisplayTime` shall be absent.',
  },
)

export type DisplayOutput = Static<typeof DisplayOutputSchema>

export const LoyaltyAccountIDSchema = Type.Object(
  {
    EntryMode: EntryModeSchema,
    IdentificationType: IdentificationTypeSchema,
    IdentificationSupport: Type.Optional(IdentificationSupportSchema),
    LoyaltyID: Type.String({
      description: 'Loyalty account identification conforming to the IdentificationType.',
    }),
  },
  {
    ref: 'LoyaltyAccountID',
    description:
      'Identification of a Loyalty account.\nIn the Payment Request message, it allows to identify the loyalty account by the Sale Terminal instead of the POI Terminal (e.g. because the account identification is a bar-code read by the Cashier on a scanner device).',
  },
)

export type LoyaltyAccountID = Static<typeof LoyaltyAccountIDSchema>

export const LoyaltyDataSchema = Type.Object(
  {
    CardAcquisitionReference: Type.Optional(TransactionIDTypeSchema),
    LoyaltyAccountID: Type.Optional(LoyaltyAccountIDSchema),
  },
  {
    ref: 'LoyaltyData',
    description:
      'In the Payment, Loyalty or Balance Inquiry Request message, it allows the Sale Terminal to send the identification of the loyalty account or an awarded amount or an amount to redeem to the loyalty account.\nData related to a Loyalty program or account.',
  },
)

export type LoyaltyData = Static<typeof LoyaltyDataSchema>

export const CheckDataSchema = Type.Object(
  {
    BankID: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description: 'Identification of the bank.\nMandatory if TrackData absent.',
      }),
    ),
    AccountNumber: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description: 'Identification of the customer account.\nMandatory if TrackData absent.',
      }),
    ),
    CheckNumber: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description: 'Identification of the bank check.\nMandatory if TrackData absent.',
      }),
    ),
    TrackData: Type.Optional(TrackDataSchema),
    CheckCardNumber: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description: 'Check guarantee card number.\nIf provided by the customer.',
      }),
    ),
    TypeCode: Type.Optional(TypeCodeSchema),
    Country: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{3,3}$',
        description: 'Country of the bank check.\nAbsent if country of the Sale system.',
      }),
    ),
  },
  {
    ref: 'CheckData',
    description:
      'Information related to the paper check used for the transaction.\nAllows the check information to be provided by the Sale System before requesting the payment, or stored by the Sale System after processing of the payment.',
  },
)

export type CheckData = Static<typeof CheckDataSchema>

export const SensitiveMobileDataSchema = Type.Object(
  {
    MSISDN: Type.String({
      pattern: '^[0-9]*$',
      description:
        'Mobile Subscriber Integrated Service Digital Network (i.e. mobile phone number of the SIM card). Country, National Destination Code, and Subscriber Number.',
    }),
    IMSI: Type.Optional(
      Type.String({
        pattern: '^[0-9]*$',
        description:
          'International Mobile Subscriber Identity. Unique number associated with the mobile phone user, containing the Mobile Country Code (MCC), the Mobile Network Code (MNC), and the Mobile Identification Number (MSIN)',
      }),
    ),
    IMEI: Type.Optional(
      Type.String({
        pattern: '^[0-9]*$',
        description:
          'International Mobile Equipment Identity. Unique number associated with the mobile phone device.',
      }),
    ),
  },
  { ref: 'SensitiveMobileData' },
)

export type SensitiveMobileData = Static<typeof SensitiveMobileDataSchema>

export const UTMCoordinatesSchema = Type.Object(
  {
    UTMZone: Type.String({
      pattern: '^.+$',
      description:
        'UTM grid zone combination of the longitude zone (1 to 60) and the latitude band (C to X, excluding I and O).',
    }),
    UTMEastward: Type.String({
      pattern: '^.+$',
      description: 'X-coordinate of the Universal Transverse Mercator coordinate system.',
    }),
    UTMNorthward: Type.String({
      pattern: '^.+$',
      description: 'Y-coordinate of the Universal Transverse Mercator coordinate system.',
    }),
  },
  { ref: 'UTMCoordinates' },
)

export type UTMCoordinates = Static<typeof UTMCoordinatesSchema>

export const GeographicCoordinatesSchema = Type.Object(
  {
    Latitude: Type.String({
      pattern: '^.+$',
      description: 'Angular distance of a location on the earth south or north of the equator.',
    }),
    Longitude: Type.String({
      pattern: '^.+$',
      description:
        'Angular measurement of the distance of a location on the earth east or west of the Greenwich observatory.',
    }),
  },
  { ref: 'GeographicCoordinates' },
)

export type GeographicCoordinates = Static<typeof GeographicCoordinatesSchema>

export const GeolocationSchema = Type.Object(
  {
    GeographicCoordinates: Type.Optional(GeographicCoordinatesSchema),
    UTMCoordinates: Type.Optional(UTMCoordinatesSchema),
  },
  { ref: 'Geolocation' },
)

export type Geolocation = Static<typeof GeolocationSchema>

export const MobileDataSchema = Type.Object(
  {
    MobileCountryCode: Type.Optional(
      Type.String({
        pattern: '^[0-9]*$',
        description: 'Identifies the country of a mobile phone operator.\nIf data available.',
      }),
    ),
    MobileNetworkCode: Type.Optional(
      Type.String({
        pattern: '^[0-9]*$',
        description: 'Identifies the mobile phone operator inside a country.\nIf data available.',
      }),
    ),
    MaskedMSISDN: Type.Optional(
      Type.String({
        pattern: '^[0-9]*$',
        description:
          'Masked Mobile Subscriber Integrated Service Digital Network.\nIf data available.',
      }),
    ),
    Geolocation: Type.Optional(GeolocationSchema),
    ProtectedMobileData: Type.Optional(
      Type.String({
        description:
          'Sensitive information related to the mobile phone, protected by CMS.\nSensitiveMobileData.',
      }),
    ),
    SensitiveMobileData: Type.Optional(SensitiveMobileDataSchema),
  },
  {
    ref: 'MobileData',
    description:
      'Mobile phone is used as a payment instrument for the transaction.\nInformation related to the mobile for the payment transaction.',
  },
)

export type MobileData = Static<typeof MobileDataSchema>

export const InstalmentSchema = Type.Object(
  {
    InstalmentType: Type.Optional(InstalmentTypeSchema),
    SequenceNumber: Type.Optional(
      Type.Integer({
        description:
          'Sequence number of the instalment. For an instalment payment transaction, number of the payment, from 1 to TotalNbOfPayments.',
      }),
    ),
    PlanID: Type.Optional(
      Type.String({ pattern: '^.+$', description: 'Identification of an instalment plan.' }),
    ),
    Period: Type.Optional(
      Type.Integer({
        description:
          'Period of time with defined unit of time. A period between 2 payment instalments.',
      }),
    ),
    PeriodUnit: Type.Optional(PeriodUnitSchema),
    FirstPaymentDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'First date of a payment. For instalment, the date of the first payments, if not immediate.',
      }),
    ),
    TotalNbOfPayments: Type.Optional(
      Type.Integer({
        description:
          'Total number of payments. For instalment, the number of payments, including the first one.',
      }),
    ),
    CumulativeAmount: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description: 'Sum of a collection of amounts. Total amount of the payment instalments.',
      }),
    ),
    FirstAmount: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description: 'First amount of the payment instalments.',
      }),
    ),
    Charges: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description: 'Charges related to a transaction. Charge related to the payment instalments.',
      }),
    ),
  },
  { ref: 'Instalment' },
)

export type Instalment = Static<typeof InstalmentSchema>

export const StoredValueAccountIDSchema = Type.Object(
  {
    StoredValueAccountType: StoredValueAccountTypeSchema,
    StoredValueProvider: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Identification of the provider of the stored value account load/reload. When the ProductCode is not sufficient to identify the provider host which delivers the load or reload of the stored value account (for example if it contains the identification of the application.)',
      }),
    ),
    OwnerName: Type.Optional(
      Type.String({ pattern: '^.+$', description: 'Name of the owner of a stored value account.' }),
    ),
    ExpiryDate: Type.Optional(
      Type.String({
        pattern: '^[0-9]*$',
        description:
          'Date after which the card cannot be used. If EMV expiry date is present, it overrides Track2 information. Format is MMYY.',
      }),
    ),
    EntryMode: EntryModeSchema,
    IdentificationType: IdentificationTypeSchema,
    StoredValueID: Type.String({
      pattern: '^.+$',
      description:
        'Stored value account identification. The identification of the stored value account conforming to the IdentificationType.',
    }),
  },
  {
    ref: 'StoredValueAccountID',
    description:
      'Identification of the stored value account or the stored value card and the associated product sold by the Sale System for stored value requests.',
  },
)

export type StoredValueAccountID = Static<typeof StoredValueAccountIDSchema>

export const PaymentInstrumentDataSchema = Type.Object(
  {
    PaymentInstrumentType: PaymentInstrumentTypeSchema,
    ProtectedCardData: Type.Optional(
      Type.String({
        description:
          'Sensitive information related to the payment card, protected by CMS.\nSensitiveCardData protected by CMS EnvelopedData.',
      }),
    ),
    CardData: Type.Optional(CardDataSchema),
    CheckData: Type.Optional(CheckDataSchema),
    MobileData: Type.Optional(MobileDataSchema),
    StoredValueAccountID: Type.Optional(StoredValueAccountIDSchema),
  },
  {
    ref: 'PaymentInstrumentData',
    description:
      'Data related to the instrument of payment for the transaction.\nSent in the result of the payment transaction. For a card, it could also be sent in the `CardAcquisition` response, to be processed by the Sale System.',
  },
)

export type PaymentInstrumentData = Static<typeof PaymentInstrumentDataSchema>

export const OriginalPOITransactionSchema = Type.Object(
  {
    SaleID: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description: 'Identification of a Sale System for the NEXO SaletoPOI protocol.',
      }),
    ),
    POIID: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Identification of a payment terminal for the NEXO SaletoPOI protocol.\nIf original transaction is coming from another POI.',
      }),
    ),
    POITransactionID: Type.Optional(TransactionIDTypeSchema),
    ReuseCardDataFlag: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the card data has to be retrieved from a previous transaction.',
        default: true,
      }),
    ),
    ApprovalCode: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description: 'Code assigned to a transaction approval by the Acquirer.\nIf referral.',
      }),
    ),
    AcquirerID: Type.Optional(
      Type.String({
        pattern: '^[0-9]*$',
        description: 'Identification of the Acquirer.\nRestrict to the Acquirer if present.',
      }),
    ),
    AmountValue: Type.Optional(
      Type.Number({ minimum: 0, maximum: 99999999.999999, description: 'Value of an amount.' }),
    ),
    HostTransactionID: Type.Optional(TransactionIDTypeSchema),
  },
  {
    ref: 'OriginalPOITransaction',
    description:
      'Identification of a previous POI transaction.\nIn the Payment Request message, it allows using the card of a previous CardAcquisition or Payment request.',
  },
)

export type OriginalPOITransaction = Static<typeof OriginalPOITransactionSchema>

export const TransactionConditionsSchema = Type.Object(
  {
    AllowedPaymentBrand: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^.+$',
          description:
            'Payment brands accepted for this transaction.\nCard payment brands allowed by the Sale System for the payment transaction.\nRestrict brand if data sent.',
        }),
        {
          description:
            'Payment brands accepted for this transaction.\nCard payment brands allowed by the Sale System for the payment transaction.\nRestrict brand if data sent.',
        },
      ),
    ),
    AcquirerID: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^[0-9]*$',
          description: 'Identification of the Acquirer.\nRestrict to these Acquirer if present.',
        }),
        { description: 'Identification of the Acquirer.\nRestrict to these Acquirer if present.' },
      ),
    ),
    DebitPreferredFlag: Type.Optional(
      Type.Boolean({
        description:
          'The preferred type of payment is a debit transaction rather than a credit transaction.',
      }),
    ),
    AllowedLoyaltyBrand: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^.+$',
          description:
            'Loyalty brands or programs allowed by the Sale System for the loyalty transaction.\nRestrict brand if data sent.',
        }),
        {
          description:
            'Loyalty brands or programs allowed by the Sale System for the loyalty transaction.\nRestrict brand if data sent.',
        },
      ),
    ),
    LoyaltyHandling: Type.Optional(LoyaltyHandlingSchema),
    CustomerLanguage: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z]{2,2}$',
        description:
          'The language used on the terminal screen or in text printed by the terminal.\nTypical use case is setting the language on unattended terminals. Format: two-character [ISO 639:2023](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
      }),
    ),
    ForceOnlineFlag: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the Cashier requires POI forces online access to the Acquirer.\nGo online if data sent.',
        default: false,
      }),
    ),
    ForceEntryMode: Type.Optional(ForceEntryModeSchema),
    MerchantCategoryCode: Type.Optional(
      Type.String({
        pattern: '^.{3,4}$',
        description:
          'The code which identifies the category of the transaction (MCC).\nThe payment implies a specific MCC.',
      }),
    ),
  },
  {
    ref: 'TransactionConditions',
    description: 'Conditions on which the transaction must be processed.',
  },
)

export type TransactionConditions = Static<typeof TransactionConditionsSchema>

export const PaymentDataSchema = Type.Object(
  {
    PaymentType: Type.Optional(PaymentTypeSchema),
    SplitPaymentFlag: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the payment of the Sale transaction is split. Allows the POI to decline payment means that cannot accept split payment.',
        default: false,
      }),
    ),
    RequestedValidityDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Requested validity date for the reservation. Allows a specific period for the reservation according to the need of the Merchant for the first reservation and the reservation updates as well.',
      }),
    ),
    CardAcquisitionReference: Type.Optional(TransactionIDTypeSchema),
    Instalment: Type.Optional(InstalmentSchema),
    PaymentInstrumentData: Type.Optional(PaymentInstrumentDataSchema),
  },
  { ref: 'PaymentData' },
)

export type PaymentData = Static<typeof PaymentDataSchema>

export const AmountsReqSchema = Type.Object(
  {
    Currency: Type.String({
      pattern: '^[A-Z]{3,3}$',
      description: 'Currency of a monetary amount.',
    }),
    RequestedAmount: Type.Number({
      minimum: 0,
      maximum: 99999999.999999,
      description: 'Amount requested by the Sale for the payment.',
    }),
    CashBackAmount: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description: 'The cash-back part of the amount requested by the Sale for the payment.',
      }),
    ),
    TipAmount: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description:
          'Amount paid for a tip. Allow the printing of the tip on the receipt, and to qualify the tip part of the amount.',
      }),
    ),
    PaidAmount: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description:
          'Amount already paid in case of split payment. Depending on the context, a split payment is either a split amount, or a split basket (required by some payment means as fleet cards). The PaidAmount is present when the split payment is a split\n     of the amount. Split of the basket involves two Sale Transactions, and does not have to be recognised by\n     the POI.',
      }),
    ),
    MinimumAmountToDeliver: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description:
          'Minimum amount the Sale System is allowed to deliver for this payment. For the OneTimeReservation, when the maximum amount is unknown, the Sale System indicates the minimum amount it allows.',
      }),
    ),
    MaximumCashBackAmount: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description:
          'Maximum amount which could be requested for cash-back to the Sale System. Allows the Cashier\n   to limit the amount value of cash-back to deliver to the Customer.',
      }),
    ),
    MinimumSplitAmount: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description:
          'Minimum amount of a split, which could be requested by a Customer.Allows the Merchant to limit the number of split requested by the Customer.',
      }),
    ),
  },
  {
    ref: 'AmountsReq',
    description: 'Various amounts related to the payment request from the Sale System.',
  },
)

export type AmountsReq = Static<typeof AmountsReqSchema>

export const PaymentTransactionSchema = Type.Object(
  {
    AmountsReq: AmountsReqSchema,
    OriginalPOITransaction: Type.Optional(OriginalPOITransactionSchema),
    TransactionConditions: Type.Optional(TransactionConditionsSchema),
  },
  { ref: 'PaymentTransaction' },
)

export type PaymentTransaction = Static<typeof PaymentTransactionSchema>

export const ConvertedAmountSchema = Type.Object(
  {
    AmountValue: Type.Number({
      minimum: 0,
      maximum: 99999999.999999,
      description: 'Value of an amount.',
    }),
    Currency: Type.String({
      pattern: '^[A-Z]{3,3}$',
      description: 'Currency of a monetary amount.',
    }),
  },
  { ref: 'ConvertedAmount' },
)

export type ConvertedAmount = Static<typeof ConvertedAmountSchema>

export const CurrencyConversionSchema = Type.Object(
  {
    CustomerApprovedFlag: Type.Optional(
      Type.Boolean({
        description:
          'Notify if the customer has approved something. Indicates if the customer has accepted a currency conversion.',
        default: true,
      }),
    ),
    ConvertedAmount: ConvertedAmountSchema,
    Rate: Type.Optional(Type.Number({ description: 'Rate of currency conversion.' })),
    Markup: Type.Optional(
      Type.Number({ description: 'Markup of a currency conversion amount as a percentage.' }),
    ),
    Commission: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description: 'Commission for a currency conversion.',
      }),
    ),
    Declaration: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Declaration to present to the customer or the cashier for validation.\nIf a declaration has to be presented to the customer.',
      }),
    ),
  },
  {
    ref: 'CurrencyConversion',
    description:
      'Information related to a currency conversion.\nA currency conversion occurred in the payment, and the merchant needs to know information related to this conversion (e.g. to print on the sale receipt).',
  },
)

export type CurrencyConversion = Static<typeof CurrencyConversionSchema>

export const PointSchema = Type.Object(
  {
    X: Type.String({
      pattern: '^[0-9a-fA-F]*$',
      description: 'The hexadecimal value of the coordinates of a point on the abscissa.',
    }),
    Y: Type.String({
      pattern: '^[0-9a-fA-F]*$',
      description: 'The hexadecimal value of the coordinates of a point on the ordinate.',
    }),
  },
  { ref: 'Point' },
)

export type Point = Static<typeof PointSchema>

export const LoyaltyAccountSchema = Type.Object(
  {
    LoyaltyAccountID: LoyaltyAccountIDSchema,
    LoyaltyBrand: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description: 'Identification of a Loyalty brand.\nIf a card is analysed.',
      }),
    ),
  },
  {
    ref: 'LoyaltyAccount',
    description:
      'This data structure conveys the identification of the account and the associated loyalty brand.\nData related to a loyalty account processed in the transaction.',
  },
)

export type LoyaltyAccount = Static<typeof LoyaltyAccountSchema>

export const LoyaltyAcquirerDataSchema = Type.Object(
  {
    LoyaltyAcquirerID: Type.Optional(
      Type.String({ pattern: '^.+$', description: 'Identification of the loyalty Acquirer.' }),
    ),
    ApprovalCode: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Code assigned to a transaction approval by the Acquirer. Could be an identifier of the approved transaction for the Acquirer. This data element is conditional for the Loyalty Acquirers. Used in the PaymentRequest request for a referral.',
      }),
    ),
    LoyaltyTransactionID: Type.Optional(TransactionIDTypeSchema),
    HostReconciliationID: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Identifier of a reconciliation period with a payment or loyalty host. Allows the assignment of a transaction to the Acquirer reconciliation (or batch).',
      }),
    ),
  },
  { ref: 'LoyaltyAcquirerData' },
)

export type LoyaltyAcquirerData = Static<typeof LoyaltyAcquirerDataSchema>

export const LoyaltyResultSchema = Type.Object(
  {
    LoyaltyAccount: LoyaltyAccountSchema,
    CurrentBalance: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description: 'Balance of an account.\nIf known (provided by the card or an external host).',
      }),
    ),
    LoyaltyAcquirerData: Type.Optional(LoyaltyAcquirerDataSchema),
  },
  {
    ref: 'LoyaltyResult',
    description:
      'Data related to the result of a processed loyalty transaction.\nIn the Message Response, the result of each loyalty brand transaction.',
  },
)

export type LoyaltyResult = Static<typeof LoyaltyResultSchema>

export const PaymentReceiptSchema = Type.Object(
  {
    DocumentQualifier: DocumentQualifierSchema,
    IntegratedPrintFlag: Type.Optional(
      Type.Boolean({ description: 'Type of the print integrated to other prints.' }),
    ),
    RequiredSignatureFlag: Type.Optional(
      Type.Boolean({
        description:
          'Indicate that the cardholder payment receipt requires a physical signature by the Customer.',
        default: false,
      }),
    ),
    OutputContent: OutputContentSchema,
  },
  {
    ref: 'PaymentReceipt',
    description:
      'Customer or Merchant payment receipt.\nIf the payment receipts are printed by the Sale system and the POI or the Sale does not implement the Print exchange (Basic profile).',
  },
)

export type PaymentReceipt = Static<typeof PaymentReceiptSchema>

export const PaymentAcquirerDataSchema = Type.Object(
  {
    AcquirerID: Type.Optional(
      Type.String({
        pattern: '^[0-9]*$',
        description:
          'Identification of the Acquirer.\nIdentification of the Acquirer when the POI System is multi-acquirer.',
      }),
    ),
    MerchantID: Type.String({
      pattern: '^.+$',
      description: 'Identification of the Merchant for the Acquirer.',
    }),
    AcquirerPOIID: Type.String({
      pattern: '^.+$',
      description: 'Identification of the POI for the payment Acquirer.',
    }),
    AcquirerTransactionID: Type.Optional(TransactionIDTypeSchema),
    ApprovalCode: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description: 'Code assigned to a transaction approval by the Acquirer.\nIf available.',
      }),
    ),
    HostReconciliationID: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Identifier of a reconciliation period with a payment or loyalty host. Allows the assignment of a transaction to the Acquirer reconciliation (or batch).',
      }),
    ),
  },
  {
    ref: 'PaymentAcquirerData',
    description: 'Data related to the response from the payment Acquirer.',
  },
)

export type PaymentAcquirerData = Static<typeof PaymentAcquirerDataSchema>

export const AreaSizeSchema = Type.Object(
  {
    X: Type.String({
      pattern: '^[0-9a-fA-F]*$',
      description:
        'Abscissa of a point coordinates. The hexadecimal value in text of the abscissa of the coordinates of a point. Leading zero can be removed (e.g. 3BC, 0, and 1287).',
    }),
    Y: Type.String({
      pattern: '^[0-9a-fA-F]*$',
      description:
        'Ordinate of a point coordinates. The hexadecimal value in text of the ordinate of the coordinates of a point. Leading zero can be removed (e.g. 3BC, 0, and 1287).',
    }),
  },
  { ref: 'AreaSize' },
)

export type AreaSize = Static<typeof AreaSizeSchema>

export const CapturedSignatureSchema = Type.Object(
  {
    AreaSize: Type.Optional(AreaSizeSchema),
    SignaturePoint: Type.Optional(
      Type.Array(PointSchema, {
        description:
          'Coordinates of a point where the pen changes direction or lift. Contain the Coordinates of a point of the written signature where the pen changes direction or lift where (X and Y). When the signer lifts the pen, both X and Y have the value FFFF.',
      }),
    ),
  },
  { ref: 'CapturedSignature' },
)

export type CapturedSignature = Static<typeof CapturedSignatureSchema>

export const AmountsRespSchema = Type.Object(
  {
    Currency: Type.Optional(
      Type.String({ pattern: '^[A-Z]{3,3}$', description: 'Currency of a monetary amount.' }),
    ),
    AuthorizedAmount: Type.Number({
      minimum: 0,
      maximum: 99999999.999999,
      description: 'Amount requested by the Sale for the payment.',
    }),
    TotalRebatesAmount: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description:
          'Sum of rebates in amount (total amount or line item amount) for all the loyalty programs.',
      }),
    ),
    TotalFeesAmount: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description: 'Total amount of financial fees.',
      }),
    ),
    CashBackAmount: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description: 'The cash-back part of the amount requested by the Sale for the payment.',
      }),
    ),
    TipAmount: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description:
          'Amount paid for a tip. Allow the printing of the tip on the receipt, and to qualify the tip part of the amount.',
      }),
    ),
  },
  { ref: 'AmountsResp' },
)

export type AmountsResp = Static<typeof AmountsRespSchema>

export const PaymentResultSchema = Type.Object(
  {
    PaymentType: Type.Optional(PaymentTypeSchema),
    PaymentInstrumentData: Type.Optional(PaymentInstrumentDataSchema),
    AmountsResp: Type.Optional(AmountsRespSchema),
    Instalment: Type.Optional(InstalmentSchema),
    CurrencyConversion: Type.Optional(
      Type.Array(CurrencyConversionSchema, {
        description:
          'Information related to a currency conversion. A currency conversion occurred in the payment, and the merchant needs to know information related to this conversion (e.g. to print on the sale receipt).',
      }),
    ),
    MerchantOverrideFlag: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the Merchant forced the result of the payment to successful. Allows the Sale System to be sure that the payment has been forced.',
        default: false,
      }),
    ),
    CapturedSignature: Type.Optional(CapturedSignatureSchema),
    ProtectedSignature: Type.Optional(
      Type.String({
        description:
          'Numeric value of a handwritten signature. Contains the value of a handwritten signature, e.g. the signature of a cardholder on the merchant payment receipt. The format before encryption is the encoded data structure CapturedSignature. The data structure before encryption includes the start and end tags for an XML encoding, the identifier and length bytes for an ASN.1 encoding, and the complete member ProtectedSignature for a JSON encoding.',
      }),
    ),
    CustomerLanguage: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z]{2,2}$',
        description:
          'The language of the customer that was used on the terminal screen or in text printed by the terminal. Format: two-character [ISO 639:2023](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
      }),
    ),
    OnlineFlag: Type.Optional(
      Type.Boolean({
        description:
          'Indicate that the payment transaction processing has required the approval of a host. Allows the Sale System to know if the payment was online or offline.',
        default: true,
      }),
    ),
    AuthenticationMethod: Type.Optional(AuthenticationMethodSchema),
    ValidityDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'End of the validity period for the reservation, for the first reservation, and the reservation updates as well.',
      }),
    ),
    PaymentAcquirerData: Type.Optional(PaymentAcquirerDataSchema),
  },
  { ref: 'PaymentResult' },
)

export type PaymentResult = Static<typeof PaymentResultSchema>

export const CardAcquisitionTransactionSchema = Type.Object(
  {
    AllowedPaymentBrand: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^.+$',
          description:
            'Card payment brands allowed by the Sale System for the payment transaction.',
        }),
        {
          description:
            'Card payment brands allowed by the Sale System for the payment transaction.',
        },
      ),
    ),
    AllowedLoyaltyBrand: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^.+$',
          description:
            'Loyalty brands or programs allowed by the Sale System for the loyalty transaction.',
        }),
        {
          description:
            'Loyalty brands or programs allowed by the Sale System for the loyalty transaction.',
        },
      ),
    ),
    LoyaltyHandling: Type.Optional(LoyaltyHandlingSchema),
    CustomerLanguage: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z]{2,2}$',
        description:
          'The language used on the terminal screen or in text printed by the terminal.\n  Typical use case is setting the language on unattended terminals. Format: two-character [ISO 639:2023](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
      }),
    ),
    ForceEntryMode: Type.Optional(ForceEntryModeSchema),
    ForceCustomerSelectionFlag: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the Customer realises the selection of the card application.',
      }),
    ),
    TotalAmount: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description:
          'Amount of a transaction. In the Card Acquisition Request message, it allows the processing of a contactless card.',
      }),
    ),
    PaymentType: Type.Optional(PaymentTypeSchema),
    CashBackFlag: Type.Optional(
      Type.Boolean({
        description:
          'Cash back has been requested with the payment transaction. Allows choice of the Customer language when the POI displays messages or print text to Merchant interface.',
      }),
    ),
  },
  { ref: 'CardAcquisitionTransaction' },
)

export type CardAcquisitionTransaction = Static<typeof CardAcquisitionTransactionSchema>

export const StoredValueDataSchema = Type.Object(
  {
    StoredValueProvider: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Identification of the provider of the stored value account load/reload.\nIf more than one provider to manage on the POI, and StoredValueAccountID absent.',
      }),
    ),
    StoredValueTransactionType: StoredValueTransactionTypeSchema,
    StoredValueAccountID: Type.Optional(StoredValueAccountIDSchema),
    OriginalPOITransaction: Type.Optional(OriginalPOITransactionSchema),
    ProductCode: Type.Optional(
      Type.String({
        pattern: '^[0-9]*$',
        description: 'Product code of item purchased with the transaction.',
      }),
    ),
    EanUpc: Type.Optional(
      Type.String({
        pattern: '^[0-9]*$',
        description: 'Standard product code of item purchased with the transaction.',
      }),
    ),
    ItemAmount: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description: 'Total amount of the item line.',
      }),
    ),
    Currency: Type.Optional(
      Type.String({ pattern: '^[A-Z]{3,3}$', description: 'Currency of a monetary amount.' }),
    ),
  },
  {
    ref: 'StoredValueData',
    description:
      'It contains: - the identification of the stored value accounts or the stored value cards, if provided by the Sale System, and - the associated products sold by the Sale System.\nData related to the stored value card.',
  },
)

export type StoredValueData = Static<typeof StoredValueDataSchema>

export const StoredValueAccountStatusSchema = Type.Object(
  {
    StoredValueAccountID: StoredValueAccountIDSchema,
    CurrentBalance: Type.Optional(
      Type.Number({ minimum: 0, maximum: 99999999.999999, description: 'If relevant and known.' }),
    ),
  },
  { ref: 'StoredValueAccountStatus' },
)

export type StoredValueAccountStatus = Static<typeof StoredValueAccountStatusSchema>

export const StoredValueResultSchema = Type.Object(
  {
    StoredValueTransactionType: StoredValueTransactionTypeSchema,
    ProductCode: Type.Optional(
      Type.String({
        pattern: '^[0-9]*$',
        description: 'Product code of item purchased with the transaction.\nCopy.',
      }),
    ),
    EanUpc: Type.Optional(
      Type.String({
        pattern: '^[0-9]*$',
        description: 'Standard product code of item purchased with the transaction.\nCopy.',
      }),
    ),
    ItemAmount: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description: 'Total amount of the item line.',
      }),
    ),
    Currency: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{3,3}$',
        description: 'Currency of a monetary amount.\nCopy.',
      }),
    ),
    StoredValueAccountStatus: Type.Optional(StoredValueAccountStatusSchema),
    HostTransactionID: Type.Optional(TransactionIDTypeSchema),
  },
  {
    ref: 'StoredValueResult',
    description:
      'For each stored value card loaded or reloaded, in the StoredValue response message.\nResult of loading/reloading a stored value card.',
  },
)

export type StoredValueResult = Static<typeof StoredValueResultSchema>

export const MessageHeaderSchema = Type.Object(
  {
    ProtocolVersion: Type.Optional(
      Type.String({ pattern: '^.+$', description: 'If MessageCategory is Login or Diagnosis.' }),
    ),
    MessageClass: MessageClassSchema,
    MessageCategory: MessageCategorySchema,
    MessageType: MessageTypeSchema,
    ServiceID: Type.Optional(
      Type.String({
        pattern: '^.{1,10}$',
        description:
          'Identification of a message pair, which processes a transaction.\nRequired if Service or Event MessageClass message or if Device MessageClass and request from POI or response from Sale.',
      }),
    ),
    DeviceID: Type.Optional(
      Type.String({
        pattern: '^.{1,10}$',
        description: 'Identification of a device message pair.\nIf Device MessageClass.',
      }),
    ),
    SaleID: Type.String({
      pattern: '^.+$',
      description:
        'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.',
    }),
    POIID: Type.String({
      pattern: '^.+$',
      description: 'Identification of a POI System or a POI Terminal for the Sale to POI protocol.',
    }),
  },
  {
    ref: 'MessageHeader',
    description:
      'Message header of the Sale to POI protocol message.\nIt conveys Information related to the Sale to POI protocol management.',
  },
)

export type MessageHeader = Static<typeof MessageHeaderSchema>

export const MessageReferenceSchema = Type.Object(
  {
    MessageCategory: Type.Optional(MessageCategorySchema),
    ServiceID: Type.Optional(
      Type.String({
        pattern: '^.{1,10}$',
        description: 'Identification of a message pair, which processes a transaction.',
      }),
    ),
    DeviceID: Type.Optional(
      Type.String({
        pattern: '^.{1,10}$',
        description: 'Identification of a device message pair.',
      }),
    ),
    SaleID: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.\ndefault MessageHeader.SaleID.',
      }),
    ),
    POIID: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Identification of a POI System or a POI Terminal for the Sale to POI protocol.\nDefault `MessageHeader.POIID`.',
      }),
    ),
  },
  {
    ref: 'MessageReference',
    description:
      'Identification of a previous POI transaction.\nTo abort a transaction in progress or to request the status of a transaction from which no response has been received. It identifies the message header of the message request to abort or request the status.',
  },
)

export type MessageReference = Static<typeof MessageReferenceSchema>

export const AbortRequestSchema = Type.Object(
  {
    MessageReference: MessageReferenceSchema,
    AbortReason: Type.String({ pattern: '^.+$', description: 'Reason of aborting a transaction.' }),
    DisplayOutput: Type.Optional(DisplayOutputSchema),
  },
  {
    ref: 'AbortRequest',
    description:
      'Body of the Abort Request message.\nIt conveys Information requested for identification of the message request carrying the transaction to abort. A message to display on the CustomerError Device could be sent by the Sale System (DisplayOutput).',
  },
)

export type AbortRequest = Static<typeof AbortRequestSchema>

export const PaymentAccountReqSchema = Type.Object(
  {
    AccountType: Type.Optional(AccountTypeSchema),
    CardAcquisitionReference: Type.Optional(TransactionIDTypeSchema),
    PaymentInstrumentData: Type.Optional(PaymentInstrumentDataSchema),
  },
  { ref: 'PaymentAccountReq' },
)

export type PaymentAccountReq = Static<typeof PaymentAccountReqSchema>

export const LoyaltyAccountReqSchema = Type.Object(
  {
    CardAcquisitionReference: Type.Optional(TransactionIDTypeSchema),
    LoyaltyAccountID: Type.Optional(LoyaltyAccountIDSchema),
  },
  { ref: 'LoyaltyAccountReq' },
)

export type LoyaltyAccountReq = Static<typeof LoyaltyAccountReqSchema>

export const BalanceInquiryRequestSchema = Type.Object(
  {
    PaymentAccountReq: Type.Optional(PaymentAccountReqSchema),
    LoyaltyAccountReq: Type.Optional(LoyaltyAccountReqSchema),
  },
  {
    ref: 'BalanceInquiryRequest',
    description:
      'It conveys Information related to the account for which a Balance Inquiry is requested.\nContent of the Balance Inquiry Request message.',
  },
)

export type BalanceInquiryRequest = Static<typeof BalanceInquiryRequestSchema>

export const CardAcquisitionRequestSchema = Type.Object(
  { SaleData: SaleDataSchema, CardAcquisitionTransaction: CardAcquisitionTransactionSchema },
  {
    ref: 'CardAcquisitionRequest',
    description:
      'It conveys Information related to the payment and loyalty cards to read and analyse. This message pair is usually followed by a message pair (e.g. payment or loyalty) which refers to this Card Acquisition message pair.\nContent of the Card Acquisition Request message.',
  },
)

export type CardAcquisitionRequest = Static<typeof CardAcquisitionRequestSchema>

export const AdminRequestSchema = Type.Object(
  {
    ServiceIdentification: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description: 'Identification of the administrative service to process.',
      }),
    ),
  },
  { ref: 'AdminRequest', description: 'Empty.\nContent of the Custom Admin Request message.' },
)

export type AdminRequest = Static<typeof AdminRequestSchema>

export const DiagnosisRequestSchema = Type.Object(
  {
    POIID: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Identification of a POI System or a POI Terminal for the Sale to POI protocol.\nMessageHeader.POIID.',
      }),
    ),
    HostDiagnosisFlag: Type.Optional(
      Type.Boolean({ description: 'Indicates if Host Diagnosis are required.', default: false }),
    ),
    AcquirerID: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^[0-9]*$',
          description:
            'Identification of the Acquirer.\nPresent if requesting the diagnosis of these hosts only.',
        }),
        {
          description:
            'Identification of the Acquirer.\nPresent if requesting the diagnosis of these hosts only.',
        },
      ),
    ),
  },
  {
    ref: 'DiagnosisRequest',
    description:
      'It conveys Information related to the target POI for which the diagnosis is requested.\nContent of the Diagnosis Request message.',
  },
)

export type DiagnosisRequest = Static<typeof DiagnosisRequestSchema>

export const DisplayRequestSchema = Type.Object(
  {
    DisplayOutput: Type.Array(DisplayOutputSchema, {
      description:
        'Information to display and the way to process the display.\nComplete display content for output devices. At most one DisplayOutput per Device/ InfoQualify pair.',
    }),
  },
  {
    ref: 'DisplayRequest',
    description:
      'It conveys the data to display and the way to process the display. It contains the complete content to display. It might contain an operation (the DisplayOutput element) per Display Device type.\nContent of the Display Request message.',
  },
)

export type DisplayRequest = Static<typeof DisplayRequestSchema>

export const EnableServiceRequestSchema = Type.Object(
  {
    TransactionAction: TransactionActionSchema,
    ServicesEnabled: Type.Optional(ServicesEnabledSchema),
    DisplayOutput: Type.Optional(DisplayOutputSchema),
  },
  {
    ref: 'EnableServiceRequest',
    description:
      'It conveys the services that will be enabled for the POI Terminal without the request of the Sale System, and a possible invitation for the Customer to start the services.\nContent of the Enable Service Request message.',
  },
)

export type EnableServiceRequest = Static<typeof EnableServiceRequestSchema>

export const EventNotificationSchema = Type.Object(
  {
    TimeStamp: Type.String({
      format: 'date-time',
      description:
        'Date and time of a transaction for the Sale System, the POI System or the Acquirer.',
    }),
    EventToNotify: EventToNotifySchema,
    EventDetails: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Information about the event the POI notifies to the Sale System.\nIf present, the Sale logs it for further examination.',
      }),
    ),
    RejectedMessage: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Message request rejected by the receiver.\nMandatory if EventToNotify is Reject, absent in other cases.',
      }),
    ),
    MaintenanceRequiredFlag: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the occurred event requires maintenance call or action.',
        default: false,
      }),
    ),
    DisplayOutput: Type.Optional(
      Type.Array(DisplayOutputSchema, {
        description:
          'Information to display and the way to process the display.\nTo display an event message.',
      }),
    ),
  },
  {
    ref: 'EventNotification',
    description:
      'Content of the EventNotification message.\nIt conveys Information related to the event, and possible action (maintenance, message to display).',
  },
)

export type EventNotification = Static<typeof EventNotificationSchema>

export const TotalFilterSchema = Type.Object(
  {
    POIID: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Identification of a POI System or a POI Terminal for the Sale to POI protocol.',
      }),
    ),
    SaleID: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.',
      }),
    ),
    OperatorID: Type.Optional(
      Type.String({ pattern: '^.+$', description: 'Identification of the Cashier or Operator.' }),
    ),
    ShiftNumber: Type.Optional(Type.String({ pattern: '^.+$', description: 'Shift number.' })),
    TotalsGroupID: Type.Optional(
      Type.String({
        pattern: '^.{1,16}$',
        description:
          'Sent if totals in the response have to be computed only for this particular value of TotalsGroupID.',
      }),
    ),
  },
  { ref: 'TotalFilter' },
)

export type TotalFilter = Static<typeof TotalFilterSchema>

export const GetTotalsRequestSchema = Type.Object(
  {
    TotalDetails: Type.Optional(TotalDetailsSchema),
    TotalFilter: Type.Optional(TotalFilterSchema),
  },
  {
    ref: 'GetTotalsRequest',
    description:
      'It conveys information from the Sale System related to the scope and the format of the totals to be computed by the POI System.\nContent of the Get Totals Request message.',
  },
)

export type GetTotalsRequest = Static<typeof GetTotalsRequestSchema>

export const InputDataSchema = Type.Object(
  {
    Device: DeviceSchema,
    InfoQualify: InfoQualifySchema,
    InputCommand: InputCommandSchema,
    NotifyCardInputFlag: Type.Optional(
      Type.Boolean({
        description: 'Request Notification of the card entered in the POI card reader.',
        default: false,
      }),
    ),
    MaxInputTime: Type.Optional(
      Type.Integer({
        description:
          'Maximum input time in seconds. Limits the time to answer to an Input request message.',
      }),
    ),
    ImmediateResponseFlag: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether to request an Immediate response to the message without waiting for the completion of the command.',
        default: false,
      }),
    ),
    MinLength: Type.Optional(
      Type.Integer({
        description:
          'Minimum length of an entered string, or minimum number of entries that can be selected in a menu.',
      }),
    ),
    MaxLength: Type.Optional(
      Type.Integer({
        description:
          'Maximum length of an entered string, or maximum number of entries that can be selected in a menu.',
      }),
    ),
    MaxDecimalLength: Type.Optional(
      Type.Integer({
        description: 'Maximum input length of the decimal part (without decimal point).',
      }),
    ),
    WaitUserValidationFlag: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the user must confirm the entered characters, when the maximum allowed length is reached. During the processing of an Input command `TextString`, `DigitString` or `DecimalString` with `MaxLength` or `MaxDecimalLength` present in the request.',
        default: true,
      }),
    ),
    DefaultInputString: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Default string value for an input command. On the `TextString`, `DigitString` and `DecimalString` input commands: default string displayed on the input field before entering the string. In `GetConfirmation` input command: **Y** for yes, **N** for no.',
      }),
    ),
    DefaultLayoutString: Type.Optional(Type.String({ pattern: '^.+$' })),
    StringMask: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'String mask to get information requiring a specific format. For the processing of an Input command `TextString`, `DigitString` or `DecimalString`. Some information as date or plate number required to be entered with a certain format.',
      }),
    ),
    FromRightToLeftFlag: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the entered character has to be displayed from the right to the left of the display field.',
        default: false,
      }),
    ),
    MaskCharactersFlag: Type.Optional(
      Type.Boolean({
        description:
          'Indicates to mask the characters entered by the user (i.e. replacing in the display of the input, the entered character by a standard character as *).',
        default: false,
      }),
    ),
    BeepKeyFlag: Type.Optional(
      Type.Boolean({
        description:
          'Indicates, when the user press a key, if a beep has to be generated (value True).',
        default: false,
      }),
    ),
    GlobalCorrectionFlag: Type.Optional(
      Type.Boolean({
        description:
          'Indicates, when the user presses the Correct function key in an input entry, if all the entered characters are removed (value True) or only the last entered character if any (value False).',
        default: false,
      }),
    ),
    DisableCancelFlag: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the Cancel function key has to be deactivated (value True).',
        default: false,
      }),
    ),
    DisableCorrectFlag: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the Correct function key has to be deactivated (value True). During the processing of an Input command `GetConfirmation`, `SiteManager`, or `GetMenuEntry`.',
        default: false,
      }),
    ),
    DisableValidFlag: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the Valid function key has to be deactivated (value True). During the processing of an Input command `GetConfirmation`, `SiteManager`, or `GetMenuEntry`.',
        default: false,
      }),
    ),
    MenuBackFlag: Type.Optional(
      Type.Boolean({
        description:
          'If it has the value True, it indicates that the Back function key (respectively Home function key) may be used to go back to the immediate upper level of the menu. If it has the value False, it indicates that the current menu level has no parent menu.',
        default: false,
      }),
    ),
  },
  { ref: 'InputData' },
)

export type InputData = Static<typeof InputDataSchema>

export const InputRequestSchema = Type.Object(
  { DisplayOutput: Type.Optional(DisplayOutputSchema), InputData: InputDataSchema },
  {
    ref: 'InputRequest',
    description:
      'Content of the `InputRequest` message. It conveys the data to display and how to process it. In addition to the display on the Input Device, it might contain an operation (the `DisplayOutput` element) per Display Device type.',
  },
)

export type InputRequest = Static<typeof InputRequestSchema>

export const InputUpdateSchema = Type.Object(
  {
    MessageReference: MessageReferenceSchema,
    OutputContent: OutputContentSchema,
    MenuEntry: Type.Optional(Type.Array(MenuEntrySchema)),
    OutputSignature: Type.Optional(Type.String({ pattern: '^.+$' })),
    MinLength: Type.Optional(Type.Integer()),
    MaxLength: Type.Optional(Type.Integer()),
    MaxDecimalLength: Type.Optional(Type.Integer()),
  },
  {
    ref: 'InputUpdate',
    description:
      'Definition: Content of the Input Update message. : It conveys\nupdate of the display of an Input request in progress.',
  },
)

export type InputUpdate = Static<typeof InputUpdateSchema>

export const LoginRequestSchema = Type.Object(
  {
    DateTime: Type.String({
      format: 'date-time',
      description:
        'Date and Time. In the Login request message, the Sale System gives its date and time to the POI System. In the Login response, the POI System gives its date and time to the Sale System.',
    }),
    SaleSoftware: SaleSoftwareSchema,
    SaleTerminalData: Type.Optional(SaleTerminalDataSchema),
    TrainingModeFlag: Type.Optional(
      Type.Boolean({
        description:
          'Training mode.\nThis flag indicates to the POI that the entire session will be not used to make real transaction, but is used for test of system or operator training.',
        default: false,
      }),
    ),
    OperatorLanguage: Type.String({
      pattern: '^[A-Za-z]{2,2}$',
      description: 'Language of the Cashier or Operator.\nDefault value for Device type displays.',
    }),
    OperatorID: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Identification of the Cashier or Operator.\nFour conditions to send it:\n* The Sale System wants the POI to log it in the transaction log.\n* Because of reconciliation with total on OperatorID.\n* Because the POI needs it.\n* Acquirer or issuer need it.',
      }),
    ),
    ShiftNumber: Type.Optional(
      Type.String({ pattern: '^.+$', description: 'Shift number.\nSame as OperatorID.' }),
    ),
    TokenRequestedType: Type.Optional(TokenRequestedTypeSchema),
    CustomerOrderReq: Type.Optional(CustomerOrderReqSchema),
    POISerialNumber: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Serial number of a POI Terminal.\nIf the login involve a POI Terminal and not the first Login to the POI System.',
      }),
    ),
  },
  {
    ref: 'LoginRequest',
    description:
      'It conveys information related to the session (period between a Login and the following Logout) to process.\nContent of the `LoginRequest` message.',
  },
)

export type LoginRequest = Static<typeof LoginRequestSchema>

export const LogoutRequestSchema = Type.Object(
  {
    MaintenanceAllowed: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the POI terminal is able to or has to go to maintenance. Sent in the Logout Request to express that after closing the session, the POI may go to maintenance.',
        default: false,
      }),
    ),
  },
  { ref: 'LogoutRequest', description: 'Empty.\nContent of the Logout Request message.' },
)

export type LogoutRequest = Static<typeof LogoutRequestSchema>

export const PaymentRequestSchema = Type.Object(
  {
    SaleData: SaleDataSchema,
    PaymentTransaction: PaymentTransactionSchema,
    PaymentData: Type.Optional(PaymentDataSchema),
    LoyaltyData: Type.Optional(
      Type.Array(LoyaltyDataSchema, {
        description:
          'Data related to a Loyalty program or account.\nLoyalty cards used with the payment transaction and read by the Sale System.',
      }),
    ),
  },
  {
    ref: 'PaymentRequest',
    description:
      'Request sent to terminal to initiate payment.\nIt conveys Information related to the Payment transaction to process.\nContent of the `PaymentRequest` message.',
  },
)

export type PaymentRequest = Static<typeof PaymentRequestSchema>

export const PrintOutputSchema = Type.Object(
  {
    DocumentQualifier: DocumentQualifierSchema,
    ResponseMode: ResponseModeSchema,
    IntegratedPrintFlag: Type.Optional(
      Type.Boolean({
        description:
          'Type of the print integrated in other prints. Allows a separated printing (paper cut if available), or integration with the sale receipt or other print. If the printing is integrated, the response is always immediate, even if the `ResponseMode` is set to `PrintEnd`.',
        default: false,
      }),
    ),
    RequiredSignatureFlag: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the cardholder payment receipt requires a physical signature by the Customer.',
        default: false,
      }),
    ),
    OutputContent: OutputContentSchema,
  },
  { ref: 'PrintOutput' },
)

export type PrintOutput = Static<typeof PrintOutputSchema>

export const PrintRequestSchema = Type.Object(
  { PrintOutput: PrintOutputSchema },
  {
    ref: 'PrintRequest',
    description:
      'Content of the Print Request message.\nIt conveys the complete data to print and how to process the print.',
  },
)

export type PrintRequest = Static<typeof PrintRequestSchema>

export const CardReaderAPDURequestSchema = Type.Object(
  {
    APDUClass: Type.String({
      pattern: '^.{1,1}$',
      description:
        'Class field of the APDU command (CLA). APDU request for Card Reader device request. For specific card like synchronous card, a private value should be used in accordance to ISO 7816- 4 (private range D0-FE).',
    }),
    APDUInstruction: Type.String({
      pattern: '^.{1,1}$',
      description: 'Instruction field of the APDU command (INS).',
    }),
    APDUPar1: Type.String({
      pattern: '^.{1,1}$',
      description: 'Parameter 1 field of the APDU command (P1).',
    }),
    APDUPar2: Type.String({
      pattern: '^.{1,1}$',
      description: 'Parameter 2 field of the APDU command(P2).',
    }),
    APDUData: Type.Optional(
      Type.String({ pattern: '^.+$', description: 'Data field of the APDU command (Lc + Data).' }),
    ),
    APDUExpectedLength: Type.Optional(
      Type.String({
        pattern: '^.{1,1}$',
        description: 'Expected length of the data field of the APDU response to the command (Le).',
      }),
    ),
  },
  {
    ref: 'CardReaderAPDURequest',
    description:
      'It contains the APDU request to send to the chip of the card, and a possible invitation message to display on the CashierInterface or the CustomerInterface.\nContent of the Card Reader APDU Request message.',
  },
)

export type CardReaderAPDURequest = Static<typeof CardReaderAPDURequestSchema>

export const ReconciliationRequestSchema = Type.Object(
  {
    ReconciliationType: ReconciliationTypeSchema,
    AcquirerID: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^[0-9]*$',
          description:
            'Identification of the Acquirer.\nCould be present only if ReconciliationType is AcquirerReconciliation or AcquirerSynchronisation.',
        }),
        {
          description:
            'Identification of the Acquirer.\nCould be present only if ReconciliationType is AcquirerReconciliation or AcquirerSynchronisation.',
        },
      ),
    ),
    POIReconciliationID: Type.Optional(
      Type.String({
        pattern: '^[0-9]*$',
        description:
          'Identification of the reconciliation period between Sale and POI.\nAbsent if ReconciliationType is not PreviousReconciliation.',
      }),
    ),
  },
  {
    ref: 'ReconciliationRequest',
    description:
      'Content of the Reconciliation Request message.\nIt conveys Information related to the Reconciliation requested by the Sale System.',
  },
)

export type ReconciliationRequest = Static<typeof ReconciliationRequestSchema>

export const ReversalRequestSchema = Type.Object(
  {
    SaleData: Type.Optional(SaleDataSchema),
    OriginalPOITransaction: OriginalPOITransactionSchema,
    ReversedAmount: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description:
          'Amount of the payment or loyalty to reverse.\nReversedAmount is implicitly equal to the AuthorizedAmount if absent.',
      }),
    ),
    ReversalReason: ReversalReasonSchema,
  },
  {
    ref: 'ReversalRequest',
    description:
      'It conveys Information related to the reversal of a previous payment or a loyalty transaction.\nContent of the Reversal Request message.',
  },
)

export type ReversalRequest = Static<typeof ReversalRequestSchema>

export const StoredValueRequestSchema = Type.Object(
  {
    SaleData: SaleDataSchema,
    StoredValueData: Type.Array(StoredValueDataSchema, {
      description: 'Data related to the stored value card.',
    }),
  },
  {
    ref: 'StoredValueRequest',
    description:
      'It conveys Information related to the Stored Value transaction to process.\nContent of the Stored Value Request message.',
  },
)

export type StoredValueRequest = Static<typeof StoredValueRequestSchema>

export const TransactionStatusRequestSchema = Type.Object(
  {
    MessageReference: Type.Optional(MessageReferenceSchema),
    ReceiptReprintFlag: Type.Optional(
      Type.Boolean({
        description:
          'Request to reprint the POI receipt(s). Allows reprinting a receipt with a `TransactionStatus` message',
        default: false,
      }),
    ),
    DocumentQualifier: Type.Optional(
      Type.Array(DocumentQualifierSchema, {
        description:
          'Qualification of the document to print to the Cashier or the Customer. Allows the manager of the printer, Sale or POI Terminal, to send the information to a particular physical printer or to use the paper type accordingly.\nPossible values:\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Journal**\n* **SaleReceipt**\n* **Voucher**',
      }),
    ),
  },
  {
    ref: 'TransactionStatusRequest',
    description:
      'Content of the TransactionStatus Request message.\nIt conveys Information requested for status of the last or current Payment, Loyalty or Reversal transaction.',
  },
)

export type TransactionStatusRequest = Static<typeof TransactionStatusRequestSchema>

export const SaleToPOIRequestSchema = Type.Object(
  {
    MessageHeader: MessageHeaderSchema,
    AbortRequest: Type.Optional(AbortRequestSchema),
    BalanceInquiryRequest: Type.Optional(BalanceInquiryRequestSchema),
    CardAcquisitionRequest: Type.Optional(CardAcquisitionRequestSchema),
    AdminRequest: Type.Optional(AdminRequestSchema),
    DiagnosisRequest: Type.Optional(DiagnosisRequestSchema),
    DisplayRequest: Type.Optional(DisplayRequestSchema),
    EnableServiceRequest: Type.Optional(EnableServiceRequestSchema),
    EventNotification: Type.Optional(EventNotificationSchema),
    GetTotalsRequest: Type.Optional(GetTotalsRequestSchema),
    InputRequest: Type.Optional(InputRequestSchema),
    InputUpdate: Type.Optional(InputUpdateSchema),
    LoginRequest: Type.Optional(LoginRequestSchema),
    LogoutRequest: Type.Optional(LogoutRequestSchema),
    PaymentRequest: Type.Optional(PaymentRequestSchema),
    PrintRequest: Type.Optional(PrintRequestSchema),
    CardReaderAPDURequest: Type.Optional(CardReaderAPDURequestSchema),
    ReconciliationRequest: Type.Optional(ReconciliationRequestSchema),
    ReversalRequest: Type.Optional(ReversalRequestSchema),
    StoredValueRequest: Type.Optional(StoredValueRequestSchema),
    TransactionStatusRequest: Type.Optional(TransactionStatusRequestSchema),
  },
  {
    ref: 'SaleToPOIRequest',
    description:
      'The SaleToPOIRequest message pair is a container for the request message content. It contains a MessageHeader and a message body.',
  },
)

export type SaleToPOIRequest = Static<typeof SaleToPOIRequestSchema>

export const TerminalAPIRequestSchema = Type.Object(
  { SaleToPOIRequest: SaleToPOIRequestSchema },
  { ref: 'TerminalAPIRequest', description: 'The request payload of the Adyen Terminal API.' },
)

export type TerminalAPIRequest = Static<typeof TerminalAPIRequestSchema>

export const PaymentAccountStatusSchema = Type.Object(
  {
    PaymentInstrumentData: Type.Optional(PaymentInstrumentDataSchema),
    CurrentBalance: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description: 'Balance of an account after processing of the transaction.',
      }),
    ),
    Currency: Type.Optional(
      Type.String({ pattern: '^[A-Z]{3,3}$', description: 'Currency of a monetary amount.' }),
    ),
    PaymentAcquirerData: Type.Optional(PaymentAcquirerDataSchema),
  },
  { ref: 'PaymentAccountStatus' },
)

export type PaymentAccountStatus = Static<typeof PaymentAccountStatusSchema>

export const BalanceInquiryResponseSchema = Type.Object(
  {
    Response: ResponseSchema,
    PaymentAccountStatus: Type.Optional(PaymentAccountStatusSchema),
    PaymentReceipt: Type.Optional(Type.Array(PaymentReceiptSchema)),
  },
  {
    ref: 'BalanceInquiryResponse',
    description:
      'Content of the Balance Inquiry Response message.\nIt conveys the balance and the identification of the associated payment, loyalty or stored value account.',
  },
)

export type BalanceInquiryResponse = Static<typeof BalanceInquiryResponseSchema>

export const CardAcquisitionResponseSchema = Type.Object(
  {
    Response: ResponseSchema,
    SaleData: SaleDataSchema,
    POIData: POIDataSchema,
    PaymentBrand: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^.+$',
          description:
            'Type of payment card.\nBrands available for payment by the card and not chosen by the Customer.',
        }),
        {
          description:
            'Type of payment card.\nBrands available for payment by the card and not chosen by the Customer.',
        },
      ),
    ),
    PaymentInstrumentData: Type.Optional(PaymentInstrumentDataSchema),
    LoyaltyAccount: Type.Optional(
      Type.Array(LoyaltyAccountSchema, { description: 'Data related to the loyalty System.' }),
    ),
  },
  {
    ref: 'CardAcquisitionResponse',
    description:
      'It conveys Information related to the payment and loyalty cards read and processed by the POI System and entered by the Customer.\nContent of the Card Acquisition Response message.',
  },
)

export type CardAcquisitionResponse = Static<typeof CardAcquisitionResponseSchema>

export const AdminResponseSchema = Type.Object(
  { Response: ResponseSchema },
  {
    ref: 'AdminResponse',
    description:
      'It conveys the result of the Custom Admin.\nContent of the Custom Admin Response message.',
  },
)

export type AdminResponse = Static<typeof AdminResponseSchema>

export const HostStatusSchema = Type.Object(
  {
    AcquirerID: Type.String({
      pattern: '^[0-9]*$',
      description: 'Identification of the Acquirer.',
    }),
    IsReachableFlag: Type.Optional(
      Type.Boolean({ description: 'Indicate if a Host is reachable.', default: true }),
    ),
  },
  {
    ref: 'HostStatus',
    description: 'Indicate the reachability of the host by the POI Terminal.\nState of a Host.',
  },
)

export type HostStatus = Static<typeof HostStatusSchema>

export const DiagnosisResponseSchema = Type.Object(
  {
    Response: ResponseSchema,
    POIStatus: Type.Optional(POIStatusSchema),
    HostStatus: Type.Optional(Type.Array(HostStatusSchema, { description: 'State of a Host.' })),
  },
  {
    ref: 'DiagnosisResponse',
    description:
      'It conveys the result of the requested diagnosis and a possible message to display on a logical device.\nContent of the Diagnosis Response message.',
  },
)

export type DiagnosisResponse = Static<typeof DiagnosisResponseSchema>

export const OutputResultSchema = Type.Object(
  { Device: DeviceSchema, InfoQualify: InfoQualifySchema, Response: ResponseSchema },
  {
    ref: 'OutputResult',
    description:
      'In the message response, it contains the result of the output, if required in the message request.\nInformation related to the result the output (display, print, input).',
  },
)

export type OutputResult = Static<typeof OutputResultSchema>

export const DisplayResponseSchema = Type.Object(
  {
    OutputResult: Type.Array(OutputResultSchema, {
      description:
        'Information related to the result the output (display, print, input).\nOne per DisplayOutput item of the request, and in the same order.',
    }),
  },
  {
    ref: 'DisplayResponse',
    description:
      'It conveys the result of the display, parallel to the message request, except if response not required and absent.\nContent of the Display Response message.',
  },
)

export type DisplayResponse = Static<typeof DisplayResponseSchema>

export const EnableServiceResponseSchema = Type.Object(
  { Response: ResponseSchema },
  {
    ref: 'EnableServiceResponse',
    description:
      'It conveys the result of the Enable Service processing.\nContent of the Enable Service Response message.',
  },
)

export type EnableServiceResponse = Static<typeof EnableServiceResponseSchema>

export const PaymentTotalsSchema = Type.Object(
  {
    TransactionType: TransactionTypeSchema,
    TransactionCount: Type.Integer({
      description: 'Number of processed transaction during the period.',
    }),
    TransactionAmount: Type.Number({
      minimum: 0,
      maximum: 99999999.999999,
      description: 'Sum of amount of processed transaction during the period.',
    }),
  },
  {
    ref: 'PaymentTotals',
    description: 'Totals of the payment transaction during the reconciliation period.',
  },
)

export type PaymentTotals = Static<typeof PaymentTotalsSchema>

export const TransactionTotalsSchema = Type.Object(
  {
    PaymentInstrumentType: PaymentInstrumentTypeSchema,
    AcquirerID: Type.Optional(
      Type.String({ pattern: '^[0-9]*$', description: 'Identification of the Acquirer.' }),
    ),
    HostReconciliationID: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description: 'Identifier of a reconciliation period with a payment or loyalty host.',
      }),
    ),
    CardBrand: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Type of payment or loyalty card.\nIf configured to present totals per card brand, and Response.Result is Success.',
      }),
    ),
    POIID: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Identification of a POI System or a POI Terminal for the Sale to POI protocol.\nSent if requested in the message request.',
      }),
    ),
    SaleID: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.\nSent if requested in the message request.',
      }),
    ),
    OperatorID: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description:
          'Identification of the Cashier or Operator.\nSent if requested in the message request.',
      }),
    ),
    ShiftNumber: Type.Optional(
      Type.String({
        pattern: '^.+$',
        description: 'Shift number.\nSent if requested in the message request.',
      }),
    ),
    TotalsGroupID: Type.Optional(
      Type.String({
        pattern: '^.{1,16}$',
        description:
          'Identification of a group of transaction on a POI Terminal, having the same Sale features.\nSent if requested in the message request.',
      }),
    ),
    PaymentCurrency: Type.Optional(
      Type.String({ pattern: '^[A-Z]{3,3}$', description: 'Currency of a monetary amount.' }),
    ),
    PaymentTotals: Type.Optional(
      Type.Array(PaymentTotalsSchema, {
        description:
          'Totals of the payment transaction during the reconciliation period.\nIf both `TransactionCount` and `TransactionAmount` are not equal to zero.',
      }),
    ),
  },
  {
    ref: 'TransactionTotals',
    description:
      'If Result is Success, contains all the totals, classified as required by the Sale in the message request. At least, transaction totals are provided per Acquirer, Acquirer Settlement, and Card Brand.\nResult of the Sale to POI Reconciliation processing.',
  },
)

export type TransactionTotals = Static<typeof TransactionTotalsSchema>

export const GetTotalsResponseSchema = Type.Object(
  {
    Response: ResponseSchema,
    POIReconciliationID: Type.String({
      pattern: '^[0-9]*$',
      description: 'Identification of the reconciliation period between Sale and POI.',
    }),
    TransactionTotals: Type.Optional(
      Type.Array(TransactionTotalsSchema, {
        description:
          'Result of the Sale to POI Reconciliation processing.\nIf `Response.Result` is Success.',
      }),
    ),
  },
  {
    ref: 'GetTotalsResponse',
    description:
      'Content of the Reconciliation Response message.\nIt conveys Information related to the Reconciliation transaction processed by the POI System.',
  },
)

export type GetTotalsResponse = Static<typeof GetTotalsResponseSchema>

export const InputSchema = Type.Object(
  {
    InputCommand: InputCommandSchema,
    ConfirmedFlag: Type.Optional(
      Type.Boolean({
        description: 'Indicates te response of the user from the `GetConfirmation` input command.',
      }),
    ),
    FunctionKey: Type.Optional(
      Type.String({
        pattern: '^[0-9]*$',
        description:
          'The number of the function key which is typed by the Customer on the POI or the Cashier on the Sale Terminal.',
      }),
    ),
    TextInput: Type.Optional(
      Type.String({
        description:
          'The text typed by the Customer on the POI or by the Cashier on the Sale Terminal.',
      }),
    ),
    DigitInput: Type.Optional(
      Type.String({
        pattern: '^[0-9]*$',
        description:
          'The digits typed by the Customer on the POI or by the Cashier on the Sale Terminal.',
      }),
    ),
    Password: Type.Optional(
      Type.String({
        description:
          'The text password typed by the Customer on the POI or by the Cashier on the Sale Terminal.',
      }),
    ),
    MenuEntryNumber: Type.Optional(
      Type.Array(
        Type.Integer({
          description:
            'The index of the menu item (from 1 to n) which is selected by the Cashier on the Sale Terminal. The value -1 indicates that the immediate upper level of the menu is requested. The value 0 indicates that the root of the menu is requested.',
        }),
        {
          description:
            'The index of the menu item (from 1 to n) which is selected by the Cashier on the Sale Terminal. The value -1 indicates that the immediate upper level of the menu is requested. The value 0 indicates that the root of the menu is requested.',
        },
      ),
    ),
  },
  { ref: 'Input' },
)

export type Input = Static<typeof InputSchema>

export const InputResultSchema = Type.Object(
  {
    Device: DeviceSchema,
    InfoQualify: InfoQualifySchema,
    Response: ResponseSchema,
    Input: Type.Optional(InputSchema),
  },
  { ref: 'InputResult' },
)

export type InputResult = Static<typeof InputResultSchema>

export const InputResponseSchema = Type.Object(
  { OutputResult: Type.Optional(OutputResultSchema), InputResult: InputResultSchema },
  {
    ref: 'InputResponse',
    description:
      'It conveys the result of the input or the result of the outputs, parallel to the message request, except if response not required and absent.\nContent of the Input Response message.',
  },
)

export type InputResponse = Static<typeof InputResponseSchema>

export const LoginResponseSchema = Type.Object(
  {
    Response: ResponseSchema,
    POISystemData: Type.Optional(POISystemDataSchema),
    TokenRequestStatus: Type.Optional(
      Type.Boolean({
        description: 'If token is managed by the POI, the status of the token request.',
      }),
    ),
  },
  {
    ref: 'LoginResponse',
    description:
      'It conveys Information related to the Login to process.\nContent of the Login Response message.',
  },
)

export type LoginResponse = Static<typeof LoginResponseSchema>

export const LogoutResponseSchema = Type.Object(
  { Response: ResponseSchema },
  {
    ref: 'LogoutResponse',
    description: 'It conveys the result of the Logout.\nContent of the Logout Response message.',
  },
)

export type LogoutResponse = Static<typeof LogoutResponseSchema>

export const LoyaltyResponseSchema = Type.Object(
  {
    Response: ResponseSchema,
    SaleData: SaleDataSchema,
    POIData: POIDataSchema,
    LoyaltyResult: Type.Optional(
      Type.Array(LoyaltyResultSchema, {
        description:
          'Data related to the result of a processed loyalty transaction.\nIf loyalty account identified.',
      }),
    ),
    PaymentReceipt: Type.Optional(Type.Array(PaymentReceiptSchema)),
  },
  {
    ref: 'LoyaltyResponse',
    description:
      'It conveys Information related to the Loyalty transaction processed by the POI System.\nContent of the Loyalty Response message.',
  },
)

export type LoyaltyResponse = Static<typeof LoyaltyResponseSchema>

export const PaymentResponseSchema = Type.Object(
  {
    Response: ResponseSchema,
    SaleData: SaleDataSchema,
    POIData: POIDataSchema,
    PaymentResult: Type.Optional(PaymentResultSchema),
    LoyaltyResult: Type.Optional(
      Type.Array(LoyaltyResultSchema, {
        description:
          'Data related to the result of a processed loyalty transaction.\nLoyalty cards used with the payment transaction.',
      }),
    ),
    PaymentReceipt: Type.Optional(
      Type.Array(PaymentReceiptSchema, {
        description:
          'Customer or Merchant payment receipt. If the payment receipts are printed by the Sale system and the POI or the Sale does not implement the Print exchange (Basic profile).',
      }),
    ),
  },
  {
    ref: 'PaymentResponse',
    description:
      'It conveys Information related to the Payment transaction processed by the POI System.\nContent of the Payment Response message.',
  },
)

export type PaymentResponse = Static<typeof PaymentResponseSchema>

export const PrintResponseSchema = Type.Object(
  { DocumentQualifier: DocumentQualifierSchema, Response: ResponseSchema },
  {
    ref: 'PrintResponse',
    description:
      'It conveys the result of the print, parallel to the message request, except if response not required and absent.\nContent of the Print Response message.',
  },
)

export type PrintResponse = Static<typeof PrintResponseSchema>

export const CardReaderAPDUResponseSchema = Type.Object(
  {
    Response: ResponseSchema,
    APDUData: Type.Optional(
      Type.String({ pattern: '^.+$', description: 'Data field of the APDU command (Lc + Data).' }),
    ),
    CardStatusWords: Type.String({
      pattern: '^.{2,2}$',
      description: 'Status of a smartcard response to a command (SW1-SW2).',
    }),
  },
  {
    ref: 'CardReaderAPDUResponse',
    description:
      'Content of the Card Reader APDU Response message.\nIt contains the result of the requested service, APDU response sent by the chip of the card in response to the APDU request.',
  },
)

export type CardReaderAPDUResponse = Static<typeof CardReaderAPDUResponseSchema>

export const ReconciliationResponseSchema = Type.Object(
  {
    Response: ResponseSchema,
    ReconciliationType: ReconciliationTypeSchema,
    POIReconciliationID: Type.Optional(
      Type.String({
        pattern: '^[0-9]*$',
        description:
          'Identification of the reconciliation period between Sale and POI.\nAbsent if ReconciliationType is `AcquirerReconciliation`.',
      }),
    ),
    TransactionTotals: Type.Optional(
      Type.Array(TransactionTotalsSchema, {
        description:
          'Result of the Sale to POI Reconciliation processing.\nIf `Response.Result` is Success.',
      }),
    ),
  },
  {
    ref: 'ReconciliationResponse',
    description:
      'It conveys Information related to the Reconciliation transaction processed by the POI System.\nContent of the Reconciliation Response message.',
  },
)

export type ReconciliationResponse = Static<typeof ReconciliationResponseSchema>

export const ReversalResponseSchema = Type.Object(
  {
    Response: ResponseSchema,
    POIData: Type.Optional(POIDataSchema),
    OriginalPOITransaction: Type.Optional(OriginalPOITransactionSchema),
    ReversedAmount: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 99999999.999999,
        description: 'Amount of the payment or loyalty to reverse.\nCopy.',
      }),
    ),
    PaymentReceipt: Type.Optional(Type.Array(PaymentReceiptSchema)),
  },
  {
    ref: 'ReversalResponse',
    description:
      'It conveys Information related to the reversal processed by the POI System.\nContent of the Reversal Response message.',
  },
)

export type ReversalResponse = Static<typeof ReversalResponseSchema>

export const StoredValueResponseSchema = Type.Object(
  {
    Response: ResponseSchema,
    SaleData: SaleDataSchema,
    POIData: POIDataSchema,
    StoredValueResult: Type.Optional(
      Type.Array(StoredValueResultSchema, {
        description:
          'Result of loading/reloading a stored value card.\nIf StoredValueResponse.Result is Success or Partial, one entry per StoredValueRequest.StoredValueData loaded or activated.',
      }),
    ),
    PaymentReceipt: Type.Optional(Type.Array(PaymentReceiptSchema)),
  },
  {
    ref: 'StoredValueResponse',
    description:
      'It conveys Information related to the Stored Value transaction processed by the POI System.\nContent of the Stored Value Response message.',
  },
)

export type StoredValueResponse = Static<typeof StoredValueResponseSchema>

export const RepeatedResponseMessageBodySchema = Type.Object(
  {
    LoyaltyResponse: Type.Optional(LoyaltyResponseSchema),
    PaymentResponse: Type.Optional(PaymentResponseSchema),
    ReversalResponse: Type.Optional(ReversalResponseSchema),
    StoredValueResponse: Type.Optional(StoredValueResponseSchema),
    CardAcquisitionResponse: Type.Optional(CardAcquisitionResponseSchema),
    CardReaderAPDUResponse: Type.Optional(CardReaderAPDUResponseSchema),
  },
  { ref: 'RepeatedResponseMessageBody' },
)

export type RepeatedResponseMessageBody = Static<typeof RepeatedResponseMessageBodySchema>

export const RepeatedMessageResponseSchema = Type.Object(
  {
    MessageHeader: MessageHeaderSchema,
    RepeatedResponseMessageBody: RepeatedResponseMessageBodySchema,
  },
  { ref: 'RepeatedMessageResponse' },
)

export type RepeatedMessageResponse = Static<typeof RepeatedMessageResponseSchema>

export const TransactionStatusResponseSchema = Type.Object(
  {
    Response: ResponseSchema,
    MessageReference: Type.Optional(MessageReferenceSchema),
    RepeatedMessageResponse: Type.Optional(RepeatedMessageResponseSchema),
  },
  {
    ref: 'TransactionStatusResponse',
    description:
      'Content of the TransactionStatus Response message.\nIt conveys Information related to the status of the last or current Payment, Loyalty or Reversal transaction.',
  },
)

export type TransactionStatusResponse = Static<typeof TransactionStatusResponseSchema>

export const SaleToPOIResponseSchema = Type.Object(
  {
    MessageHeader: MessageHeaderSchema,
    BalanceInquiryResponse: Type.Optional(BalanceInquiryResponseSchema),
    CardAcquisitionResponse: Type.Optional(CardAcquisitionResponseSchema),
    AdminResponse: Type.Optional(AdminResponseSchema),
    DiagnosisResponse: Type.Optional(DiagnosisResponseSchema),
    DisplayResponse: Type.Optional(DisplayResponseSchema),
    EnableServiceResponse: Type.Optional(EnableServiceResponseSchema),
    GetTotalsResponse: Type.Optional(GetTotalsResponseSchema),
    InputResponse: Type.Optional(InputResponseSchema),
    LoginResponse: Type.Optional(LoginResponseSchema),
    LogoutResponse: Type.Optional(LogoutResponseSchema),
    LoyaltyResponse: Type.Optional(LoyaltyResponseSchema),
    PaymentResponse: Type.Optional(PaymentResponseSchema),
    PrintResponse: Type.Optional(PrintResponseSchema),
    CardReaderAPDUResponse: Type.Optional(CardReaderAPDUResponseSchema),
    ReconciliationResponse: Type.Optional(ReconciliationResponseSchema),
    ReversalResponse: Type.Optional(ReversalResponseSchema),
    StoredValueResponse: Type.Optional(StoredValueResponseSchema),
    TransactionStatusResponse: Type.Optional(TransactionStatusResponseSchema),
  },
  {
    ref: 'SaleToPOIResponse',
    description:
      'The SaleToPOIResponse message pair is a container for the response message content. It contains a MessageHeader and a message body.',
  },
)

export type SaleToPOIResponse = Static<typeof SaleToPOIResponseSchema>

export const TerminalAPIResponseSchema = Type.Object(
  { SaleToPOIResponse: SaleToPOIResponseSchema },
  { ref: 'TerminalAPIResponse', description: 'The response payload of the Adyen Terminal API.' },
)

export type TerminalAPIResponse = Static<typeof TerminalAPIResponseSchema>

export const SecurityTrailerSchema = Type.Object(
  {
    AdyenCryptoVersion: Type.Integer(),
    KeyIdentifier: Type.String({ pattern: '^.+$' }),
    KeyVersion: Type.Integer(),
    Nonce: Type.String({ pattern: '^.+$' }),
    Hmac: Type.String({ pattern: '^.+$' }),
  },
  {
    ref: 'SecurityTrailer',
    description:
      'It contains information related to the security of the message.\nSecurityTrailer as used by Adyen.',
  },
)

export type SecurityTrailer = Static<typeof SecurityTrailerSchema>

export const AbortResponseSchema = Type.Object(
  {},
  {
    ref: 'AbortResponse',
    description:
      'A successful `AbortRequest` returns a response with a **200 OK** HTTP status code and no body.',
  },
)

export type AbortResponse = Static<typeof AbortResponseSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
