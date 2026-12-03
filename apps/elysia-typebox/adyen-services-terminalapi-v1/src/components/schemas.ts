import { t } from 'elysia'

export const TokenRequestedTypeSchema = t.UnionEnum(['Transaction', 'Customer'], {
  description:
    'Type of token replacing the PAN of a payment card to identify the payment mean of the customer. It allows, for a merchant, to use a token for a transaction only or for a longer period.\nPossible values:\n* **Transaction**\n* **Customer**',
  default: undefined,
})

export const CustomerOrderReqSchema = t.Array(
  t.UnionEnum(['Open', 'Closed', 'Both'], { default: undefined }),
  {
    description:
      'List of customer order open, closed or both to be sent in the response messages.\nPossible values:\n* **Both**\n* **Closed**\n* **Open**',
  },
)

export const TrackFormatSchema = t.UnionEnum(
  ['ISO', 'JIS-I', 'JIS-II', 'AAMVA', 'CMC-7', 'E-13B'],
  {
    description:
      'Magnetic track or magnetic ink characters line.\nPossible values:\n* **ISO**\n* **JIS-I**\n* **JIS-II**\n* **AAMVA**\n* **CMC-7**\n* **E-13B**',
    default: undefined,
  },
)

export const EntryModeSchema = t.Array(
  t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
)

export const ResultSchema = t.UnionEnum(['Success', 'Failure', 'Partial'], {
  description: '\nPossible values:\n* **Success**\n* **Failure**\n* **Partial**',
  default: undefined,
})

export const ErrorConditionSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      '\nPossible values:\n* **Aborted**\n* **Busy**\n* **Cancel**\n* **DeviceOut**\n* **InsertedCard**\n* **InProgress**\n* **LoggedOut**\n* **MessageFormat**\n* **NotAllowed**\n* **NotFound**\n* **PaymentRestriction**\n* **Refusal**\n* **UnavailableDevice**\n* **UnavailableService**\n* **InvalidCard**\n* **UnreachableHost**\n* **WrongPIN**',
    default: undefined,
  },
)

export const GlobalStatusSchema = t.UnionEnum(['OK', 'Busy', 'Maintenance', 'Unreachable'], {
  description: '\nPossible values:\n* **OK**\n* **Busy**\n* **Maintenance**\n* **Unreachable**',
  default: undefined,
})

export const PrinterStatusSchema = t.UnionEnum(
  ['OK', 'PaperLow', 'NoPaper', 'PaperJam', 'OutOfOrder'],
  {
    description:
      'Indicates if the printer is working and usable.\nPossible values:\n* **OK**\n* **PaperLow**\n* **NoPaper**\n* **PaperJam**\n* **OutOfOrder**',
    default: undefined,
  },
)

export const DeviceSchema = t.UnionEnum(
  ['CashierDisplay', 'CustomerDisplay', 'CashierInput', 'CustomerInput'],
  {
    description:
      '\nPossible values:\n* **CashierDisplay**\n* **CustomerDisplay**\n* **CashierInput**\n* **CustomerInput**',
    default: undefined,
  },
)

export const InfoQualifySchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      '\nPossible values:\n* **Status**\n* **Error**\n* **Display**\n* **Sound**\n* **Input**\n* **POIReplication**\n* **CustomerAssistance**\n* **Receipt**\n* **Document**\n* **Voucher**',
    default: undefined,
  },
)

export const OutputFormatSchema = t.UnionEnum(['MessageRef', 'Text', 'XHTML', 'BarCode'], {
  description:
    'Format of the content to display or print. Display or print device function.\nPossible values:\n* **MessageRef**\n* **Text**\n* **XHTML**\n* **BarCode**',
  default: undefined,
})

export const CharacterWidthSchema = t.UnionEnum(['SingleWidth', 'DoubleWidth'], {
  description: '\nPossible values:\n* **SingleWidth**\n* **DoubleWidth**',
  default: undefined,
})

export const CharacterHeightSchema = t.UnionEnum(['SingleHeight', 'DoubleHeight', 'HalfHeight'], {
  description: '\nPossible values:\n* **SingleHeight**\n* **DoubleHeight**\n* **HalfHeight**',
  default: undefined,
})

export const CharacterStyleSchema = t.UnionEnum(['Normal', 'Bold', 'Italic', 'Underline'], {
  description: '\nPossible values:\n* **Normal**\n* **Bold**\n* **Italic**\n* **Underline**',
  default: undefined,
})

export const AlignmentSchema = t.UnionEnum(['Left', 'Right', 'Centred', 'Justified'], {
  description: '\nPossible values:\n* **Left**\n* **Right**\n* **Centred**\n* **Justified**',
  default: undefined,
})

export const MenuEntryTagSchema = t.UnionEnum(
  ['Selectable', 'NonSelectable', 'SubMenu', 'NonSelectableSubMenu'],
  {
    description:
      'Characteristics related to the selection of a menu entry.\nPossible values:\n* **Selectable**\n* **NonSelectable**\n* **SubMenu**\n* **NonSelectableSubMenu**',
    default: undefined,
  },
)

export const TransactionActionSchema = t.UnionEnum(['StartTransaction', 'AbortTransaction'], {
  description:
    'Action to realise on a transaction. In an `EnableService` request message:\n  - Starts a transaction by a swipe-ahead mechanism, with the services which are enabled.\n  - Aborts a swipe-ahead transaction or started by a `CardAcquisition`, and not followed by a service request from the Sale System to complete the transaction.\nPossible values:\n* **StartTransaction**\n* **AbortTransaction**',
  default: undefined,
})

export const ServicesEnabledSchema = t.Array(
  t.UnionEnum(['CardAcquisition', 'Payment', 'Loyalty'], { default: undefined }),
  {
    description:
      'Services which are enabled before the start-up of a transaction.\nMandatory if `TransactionAction` is `StartTransaction`, absent if not.\nPossible values:\n* **CardAcquisition**\n* **Loyalty**\n* **Payment**',
  },
)

export const PaymentTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      '\nPossible values:\n* **Normal**\n* **Refund**\n* **OneTimeReservation**\n* **FirstReservation**\n* **UpdateReservation**\n* **Completion**\n* **CashAdvance**\n* **CashDeposit**\n* **Recurring**\n* **Instalment**\n* **IssuerInstalment**\n* **PaidOut**',
    default: undefined,
  },
)

export const PaymentInstrumentTypeSchema = t.UnionEnum(
  ['Card', 'Check', 'Mobile', 'StoredValue', 'Cash'],
  {
    description:
      '\nPossible values:\n* **Card**\n* **Check**\n* **Mobile**\n* **StoredValue**\n* **Cash**',
    default: undefined,
  },
)

export const TypeCodeSchema = t.UnionEnum(['Personal', 'Company'], {
  description: '\nPossible values:\n* **Personal**\n* **Company**',
  default: undefined,
})

export const StoredValueAccountTypeSchema = t.UnionEnum(['GiftCard', 'PhoneCard', 'Other'], {
  description: '\nPossible values:\n* **GiftCard**\n* **PhoneCard**\n* **Other**',
  default: undefined,
})

export const IdentificationTypeSchema = t.UnionEnum(
  ['PAN', 'ISOTrack2', 'BarCode', 'AccountNumber', 'PhoneNumber'],
  {
    description:
      '\nPossible values:\n* **PAN**\n* **ISOTrack2**\n* **BarCode**\n* **AccountNumber**\n* **PhoneNumber**',
    default: undefined,
  },
)

export const IdentificationSupportSchema = t.UnionEnum(
  ['NoCard', 'LoyaltyCard', 'HybridCard', 'LinkedCard'],
  {
    description:
      'Support of the loyalty account identification. Allows knowing where and how you have found the loyalty account identification.\nPossible values:\n* **NoCard**\n* **LoyaltyCard**\n* **HybridCard**\n* **LinkedCard**',
    default: undefined,
  },
)

export const InstalmentTypeSchema = t.UnionEnum(
  ['DeferredInstalments', 'EqualInstalments', 'InequalInstalments'],
  {
    description:
      'Type of instalment transaction. For requesting an instalment payment transaction.\nPossible values:\n* **DeferredInstalments**\n* **EqualInstalments**\n* **InequalInstalments**',
    default: undefined,
  },
)

export const PeriodUnitSchema = t.UnionEnum(['Daily', 'Weekly', 'Monthly', 'Annual'], {
  description:
    'Type of instalment transaction.\nPossible values:\n* **Daily**\n* **Weekly**\n* **Monthly**\n* **Annual**',
  default: undefined,
})

export const LoyaltyHandlingSchema = t.UnionEnum(
  ['Forbidden', 'Processed', 'Allowed', 'Proposed', 'Required'],
  {
    description:
      '\nPossible values:\n* **Forbidden**\n* **Processed**\n* **Allowed**\n* **Proposed**\n* **Required**',
    default: undefined,
  },
)

export const ForceEntryModeSchema = t.Array(
  t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
)

export const DocumentQualifierSchema = t.UnionEnum(
  ['SaleReceipt', 'CashierReceipt', 'CustomerReceipt', 'Document', 'Voucher', 'Journal'],
  {
    description:
      '\nPossible values:\n* **SaleReceipt**\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Voucher**\n* **Journal**',
    default: undefined,
  },
)

export const AuthenticationMethodSchema = t.Array(
  t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
  {
    description:
      'Method for customer authentication. Allows the Sale System informed about customer authentication for the payment transaction.\nPossible values:\n* **Bypass**\n* **ManualVerification**\n* **MerchantAuthentication**\n* **OfflinePIN**\n* **OnlinePIN**\n* **PaperSignature**\n* **SecureCertificate**\n* **SecureNoCertificate**\n* **SecuredChannel**\n* **SignatureCapture**\n* **UnknownMethod**',
  },
)

export const StoredValueTransactionTypeSchema = t.UnionEnum(
  ['Reserve', 'Activate', 'Load', 'Unload', 'Reverse', 'Duplicate'],
  {
    description:
      '\nPossible values:\n* **Reserve**\n* **Activate**\n* **Load**\n* **Unload**\n* **Reverse**\n* **Duplicate**',
    default: undefined,
  },
)

export const ReversalReasonSchema = t.UnionEnum(
  ['CustCancel', 'MerchantCancel', 'Malfunction', 'Unable2Compl'],
  {
    description:
      'Reason of the payment or loyalty reversal.\nPossible values:\n* **CustCancel**\n* **MerchantCancel**\n* **Malfunction**\n* **Unable2Compl**',
    default: undefined,
  },
)

export const ReconciliationTypeSchema = t.UnionEnum(
  [
    'SaleReconciliation',
    'AcquirerSynchronisation',
    'AcquirerReconciliation',
    'PreviousReconciliation',
  ],
  {
    description:
      '\nPossible values:\n* **SaleReconciliation**\n* **AcquirerSynchronisation**\n* **AcquirerReconciliation**\n* **PreviousReconciliation**',
    default: undefined,
  },
)

export const TransactionTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      '\nPossible values:\n* **Debit**\n* **Credit**\n* **ReverseDebit**\n* **ReverseCredit**\n* **OneTimeReservation**\n* **CompletedDeffered**\n* **FirstReservation**\n* **UpdateReservation**\n* **CompletedReservation**\n* **CashAdvance**\n* **IssuerInstalment**\n* **Declined**\n* **Failed**\n* **Award**\n* **ReverseAward**\n* **Redemption**\n* **ReverseRedemption**\n* **Rebate**\n* **ReverseRebate**',
    default: undefined,
  },
)

export const TotalDetailsSchema = t.Array(
  t.UnionEnum(['POIID', 'SaleID', 'OperatorID', 'ShiftNumber', 'TotalsGroupID'], {
    default: undefined,
  }),
  {
    description:
      'Indicates the hierarchical structure of the reconciliation result of the Sale to POI reconciliation.\nRequired to present totals per value of element included in this cluster (POI Terminal, Sale Terminal, Cashier, Shift, TotalsGroupID).\nPossible values:\n* **OperatorID**\n* **POIID**\n* **SaleID**\n* **ShiftNumber**\n* **TotalsGroupID**',
  },
)

export const AccountTypeSchema = t.UnionEnum(
  [
    'Default',
    'Savings',
    'Checking',
    'CreditCard',
    'Universal',
    'Investment',
    'CardTotals',
    'EpurseCard',
  ],
  {
    description:
      'Type of cardholder account used for the transaction. Allows a cardholder to select the type of account used for the transaction.\nPossible values:\n* **Default**\n* **Savings**\n* **Checking**\n* **CreditCard**\n* **Universal**\n* **Investment**\n* **CardTotals**\n* **EpurseCard**',
    default: undefined,
  },
)

export const MessageCategorySchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      '\nPossible values:\n* **Abort**\n* **Admin**\n* **BalanceInquiry**\n* **CardAcquisition**\n* **Diagnosis**\n* **Display**\n* **EnableService**\n* **Event**\n* **GetTotals**\n* **Input**\n* **InputUpdate**\n* **Login**\n* **Logout**\n* **Loyalty**\n* **Payment**\n* **Print**\n* **Reconciliation**\n* **Reversal**\n* **StoredValue**\n* **TransactionStatus**\n* **None**',
    default: undefined,
  },
)

export const MessageTypeSchema = t.UnionEnum(['Request', 'Response', 'Notification'], {
  description: '\nPossible values:\n* **Request**\n* **Response**\n* **Notification**',
  default: undefined,
})

export const MessageClassSchema = t.UnionEnum(['Service', 'Device', 'Event'], {
  description: '\nPossible values:\n* **Service**\n* **Device**\n* **Event**',
  default: undefined,
})

export const EventToNotifySchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'Event the POI notifies to the Sale System.\nPossible values:\n* **BeginMaintenance**\n* **EndMaintenance**\n* **Shutdown**\n* **Initialised**\n* **OutOfOrder**\n* **Completed**\n* **Abort**\n* **SaleWakeUp**\n* **SaleAdmin**\n* **CustomerLanguage**\n* **KeyPressed**\n* **SecurityAlarm**\n* **StopAssistance**\n* **CardInserted**\n* **CardRemoved**\n* **Reject**\n* **UseAnotherCardForPreauth**\n* **ScanBarcodeResult**',
    default: undefined,
  },
)

export const InputCommandSchema = t.UnionEnum(
  [
    'GetAnyKey',
    'GetConfirmation',
    'SiteManager',
    'TextString',
    'DigitString',
    'DecimalString',
    'GetFunctionKey',
    'GetMenuEntry',
    'Password',
  ],
  {
    description:
      '\nPossible values:\n* **GetAnyKey**\n* **GetConfirmation**\n* **SiteManager**\n* **TextString**\n* **DigitString**\n* **DecimalString**\n* **GetFunctionKey**\n* **GetMenuEntry**\n* **Password**',
    default: undefined,
  },
)

export const ResponseModeSchema = t.UnionEnum(
  ['NotRequired', 'Immediate', 'PrintEnd', 'SoundEnd'],
  {
    description:
      '\nPossible values:\n* **NotRequired**\n* **Immediate**\n* **PrintEnd**\n* **SoundEnd**',
    default: undefined,
  },
)

export const SaleToIssuerDataSchema = t.Object(
  {
    StatementReference: t.Optional(
      t.String({ pattern: '^.+$', description: 'Label to print on the bank statement.' }),
    ),
  },
  {
    description:
      'Sale information intended for the Issuer.\nThe POI System receives this information and sends it to the Acquirer for the Issuer without any change.',
  },
)

export const TrackDataSchema = t.Object(
  {
    TrackNumb: t.Optional(
      t.Integer({ minimum: 1, maximum: 3, description: 'Card track number.', default: 2 }),
    ),
    TrackFormat: t.Optional(TrackFormatSchema),
    TrackValue: t.String({ pattern: '^.{1,104}$', description: 'Card track content.' }),
  },
  {
    description:
      'Magnetic track or magnetic ink characters line.\nISO 7813 - ISO 4909.\nGeneric data structure for a card track, used when the magstripe card reader is located on the Sale Terminal, or for magstripe Card Reader device request. The data structure is also used to store the line at the bottom of a bank check.',
  },
)

export const SensitiveCardDataSchema = t.Object(
  {
    PAN: t.Optional(t.String({ pattern: '^[0-9]*$', description: 'Primary Account Number.' })),
    CardSeqNumb: t.Optional(
      t.String({
        pattern: '^[0-9]*$',
        description: 'Card Sequence Number.\nIf EntryMode is File, Keyed, or Manual.',
      }),
    ),
    ExpiryDate: t.Optional(
      t.String({
        pattern: '^[0-9]*$',
        description: 'Date after which the card cannot be used.\nIf EntryMode is File.',
      }),
    ),
    TrackData: t.Optional(
      t.Array(TrackDataSchema, {
        description:
          'Magnetic track or magnetic ink characters line.\nIf EntryMode is MagStripe or RFID .',
      }),
    ),
  },
  {
    description:
      'This data structure could be CMS protected (EnvelopedData). In this case the data structure SensitiveCardData is replaced by the data structure ProtectedCardData of type ContentInformationType.\nWhen this data is protected, the exact content is unknown by the Sale System, and might include\nall the information which are required by an external backup POI Server to make a batch payment\ntransaction in case of problem with the POI System.\nSensitive information related to the payment card, entered or read\nby the Sale System.',
  },
)

export const PaymentTokenSchema = t.Object(
  {
    TokenRequestedType: TokenRequestedTypeSchema,
    TokenValue: t.String({
      pattern: '^.+$',
      description:
        'Payment token replacing the PAN of the payment card to identify the payment\n mean of the customer.',
    }),
    ExpiryDateTime: t.Optional(
      t.Date({ description: 'Expiry date and time. Limits the validity of a payment token.' }),
    ),
  },
  {
    description:
      'Surrogate of the PAN (Primary Account Number) of the payment card to\n identify the payment mean of the customer. It allows, for a merchant, to identify\n the customer.',
  },
)

export const CardDataSchema = t.Object(
  {
    PaymentBrand: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Type of payment card.\nIf card PAN is readable.\nIndicates the card used to pay in the PaymentResponse. Sent in the CardAcquisitionResponse, to leave the Cashier to choose between several applications in a smartcard, or several brand in a co-branded card. In this case, the CardAcquisitionRequest.ForceCustomerSelectionFlag must contain the value False. Brands are part of the POI and Sale Systems configurations.',
      }),
    ),
    MaskedPan: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Masked Primary Account Number\nPart of the PAN is replaced by a string of * characters, to identify a customer account or relationship. Presence of this data element, which replace the PAN when SensitiveCardData is protected and replaced by ProtectedCardData. Alternatively the MaskedPAN can be used as a token to identify a customer.',
      }),
    ),
    PaymentAccountRef: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Reference of the PAN, which identifies the PAN or the card uniquely, named also PAR (Payment Account Reference). This reference may be defined by the card issuer or by a token service provider under the control of the card issuer, and cannot be used for a payment transaction.',
      }),
    ),
    EntryMode: t.Optional(EntryModeSchema),
    CardCountryCode: t.Optional(
      t.String({
        pattern: '^[0-9]*$',
        description: 'Country Code attached to the card (3 numerics).\nIf available in the card.',
      }),
    ),
    ProtectedCardData: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Sensitive information related to the payment card, protected by CMS.\nSensitiveCardData protected by CMS EnvelopedData.',
      }),
    ),
    SensitiveCardData: t.Optional(SensitiveCardDataSchema),
    PaymentToken: t.Optional(PaymentTokenSchema),
  },
  {
    description:
      'Information related to the payment card used for the transaction.\nAllows acquisition of the card data by the Sale System before the Payment, CardAcquisition, or BalanceInquiry request to the POI. It can also be sent in the CardAcquisition response, to be processed by the Sale System.',
  },
)

export const TransactionIDTypeSchema = t.Object(
  {
    TransactionID: t.String({
      pattern: '^.+$',
      description:
        'Unique identification of a transaction to identify the transaction on\nthe Sale System (e.g. ticket number), or the POI System.',
    }),
    TimeStamp: t.Date({
      description:
        'Date and time of a transaction for the Sale System, the POI System or the Acquirer.\n Ensures the uniqueness of a transaction and indicates the time when the event\n occurs in the EventNotification message.',
    }),
  },
  { description: 'Identification of a transaction for the Sale System or the POI System.' },
)

export const SaleTerminalDataSchema = t.Object(
  {
    TotalsGroupID: t.Optional(
      t.String({
        pattern: '^.{1,16}$',
        description:
          'Identification of a group of transactions on a POI Terminal, having the same Sale features.\nCould be used to group POI for reconciliation or other purpose defined by the Sale System. The default value is assigned by the Login Request.',
      }),
    ),
  },
  {
    description:
      'Information related to the software and hardware features of the Sale Terminal.\nSent in the Login Request if a Sale Terminal is involved in the login. In other messages, sent when a logical device is out of order (SaleCapabilities) or when other data have changed or were missing in the Login.',
  },
)

export const SaleDataSchema = t.Object(
  {
    OperatorID: t.Optional(
      t.String({ pattern: '^.+$', description: 'Identification of the Cashier or Operator.' }),
    ),
    OperatorLanguage: t.Optional(
      t.String({
        pattern: '^[A-Za-z]{2,2}$',
        description: 'Language of the Cashier or Operator.\nIf different from the Login.',
      }),
    ),
    ShiftNumber: t.Optional(
      t.String({
        pattern: '^.+$',
        description: 'Shift number.\nIf different from the Login, see Login SaleData.',
      }),
    ),
    SaleTransactionID: TransactionIDTypeSchema,
    SaleReferenceID: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Identification of a Sale global transaction for a sequence of related POI transactions.\nIf payment reservation.',
      }),
    ),
    SaleTerminalData: t.Optional(SaleTerminalDataSchema),
    TokenRequestedType: t.Optional(TokenRequestedTypeSchema),
    CustomerOrderID: t.Optional(
      t.String({
        pattern: '^.+$',
        description: 'Additional and optional identification of a customer order.',
      }),
    ),
    CustomerOrderReq: t.Optional(CustomerOrderReqSchema),
    SaleToPOIData: t.Optional(
      t.String({
        pattern: '^.+$',
        description: 'Sale information intended for the POI.\nStored with the transaction.',
      }),
    ),
    SaleToAcquirerData: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Sale information intended for the Acquirer.\nSend to the Acquirer if present.',
      }),
    ),
    SaleToIssuerData: t.Optional(SaleToIssuerDataSchema),
  },
  {
    description:
      'Data associated with the Sale System, with a particular value during the processing of the payment by the POI, including the cards acquisition.',
  },
)

export const POIDataSchema = t.Object(
  {
    POITransactionID: TransactionIDTypeSchema,
    POIReconciliationID: t.Optional(
      t.String({
        pattern: '^[0-9]*$',
        description:
          'Identification of the reconciliation period between Sale and POI.\nIf Result is Success.',
      }),
    ),
  },
  {
    description:
      'Data related to the POI System.\nIn the Message Response, identification of the POI transaction.',
  },
)

export const SaleSoftwareSchema = t.Object(
  {
    ManufacturerID: t.String({
      pattern: '^.+$',
      description: 'Identification of the Manufacturer.',
    }),
    ApplicationName: t.String({ pattern: '^.+$', description: 'Name of the software product.' }),
    SoftwareVersion: t.String({ pattern: '^.+$', description: 'Version of the software product.' }),
    CertificationCode: t.String({
      pattern: '^.+$',
      description: 'Certification code of the software which manages the Sale to POI protocol.',
    }),
  },
  {
    description:
      'Information related to the software of the Sale System which manages the NEXO Sale to POI protocol.',
  },
)

export const POIStatusSchema = t.Object(
  {
    GlobalStatus: GlobalStatusSchema,
    SecurityOKFlag: t.Optional(
      t.Boolean({
        description:
          'Indicates if the security module of the POI is working and usable.\nIf security module present.',
      }),
    ),
    PEDOKFlag: t.Optional(
      t.Boolean({ description: 'Indicates if the PED is working and usable.\nIf PED present.' }),
    ),
    CardReaderOKFlag: t.Optional(
      t.Boolean({
        description:
          'Indicates if the card readers are working and usable.\nIf card reader device present.',
      }),
    ),
    PrinterStatus: t.Optional(PrinterStatusSchema),
    CommunicationOKFlag: t.Optional(
      t.Boolean({
        description:
          'Indicates if the communication infrastructure is working and usable.\nIf communication infrastructure present.',
      }),
    ),
    FraudPreventionFlag: t.Optional(
      t.Boolean({
        description:
          'Indicates a suspicion of fraud by the POI System.\nCould be set to True by the POI system to notify to the Sale system and the Cashier that a suspicion of fraud had been detected on the POI as an unexpected reboot of the POI.',
      }),
    ),
  },
  {
    description:
      'Indicate the availability of the POI Terminal components. The data element is absent if the component is not part of the POI Terminal.\nState of a POI Terminal.',
  },
)

export const ResponseSchema = t.Object(
  {
    Result: ResultSchema,
    ErrorCondition: t.Optional(ErrorConditionSchema),
    AdditionalResponse: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Additional information related to processing status of a message request.\nIf present, the POI logs it for further examination.',
      }),
    ),
  },
  {
    description:
      'Result of a message request processing.\nIf Result is Success, `ErrorCondition` is absent or not used in the processing of the message. In the other cases, the `ErrorCondition` has to be present and can refine the processing of the message response. `AdditionalResponse` gives more information about the success or the failure of the message request processing, for logging without real time involvements.',
  },
)

export const POISoftwareSchema = t.Object(
  {
    ManufacturerID: t.String({
      pattern: '^.+$',
      description:
        'Identification of the Manufacturer. Sent in the Login Request (Response) to identify the Sale System (POI System) manufacturer during the session.',
    }),
    ApplicationName: t.String({
      pattern: '^.+$',
      description:
        'Name of the software product. Sent in the Login Request (Response) to identify the Sale System (POI System) product name during the session.',
    }),
    SoftwareVersion: t.String({
      pattern: '^.+$',
      description:
        'Version of the software product. Sent in the Login Request (Response) to identify the version of the Sale System (POI System) product software during the session.',
    }),
    CertificationCode: t.String({
      pattern: '^.+$',
      description:
        'Certification code of the software which manages the Sale to POI protocol. Sent in the Login Request (Response) to get the certification code of the Sale System (POI System) product software. This code can be a software checksum or any number associated with the software.',
    }),
  },
  {
    description:
      'Information related to the software of the POI System which manages the Sale to POI protocol. In a session allows identifying the product features of a POI System.',
  },
)

export const POISystemDataSchema = t.Object({
  DateTime: t.Date({
    description:
      'Date and Time. In the response, the POI System gives its date and time to the Sale System.',
  }),
  POISoftware: POISoftwareSchema,
  POIStatus: t.Optional(POIStatusSchema),
})

export const OutputTextSchema = t.Object(
  {
    Text: t.String({ description: 'Content of text message to display, print or play.' }),
    CharacterSet: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Character height of the text string to display or print. Absence of this data element means the characters have normal height.',
      }),
    ),
    StartRow: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 500,
        description: 'Row where the text string has to be displayed or printed.',
      }),
    ),
    StartColumn: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 500,
        description: 'Column where the text string has to be displayed or printed.',
      }),
    ),
    CharacterWidth: t.Optional(CharacterWidthSchema),
    CharacterHeight: t.Optional(CharacterHeightSchema),
    CharacterStyle: t.Optional(CharacterStyleSchema),
    Alignment: t.Optional(AlignmentSchema),
    EndOfLineFlag: t.Optional(
      t.Boolean({
        description:
          'Indicates if the text is at the end of a line. Allows the display or the print of a new line and a carry-over return characters after the formatted text.',
        default: true,
      }),
    ),
  },
  {
    description:
      'Content of text message to display or print.\nIt conveys information related to the content of the text message and its format. All the data elements related to the format of the text to display or print are parameters valid for the whole text content.',
  },
)

export const PredefinedContentSchema = t.Object(
  {
    ReferenceID: t.String({
      pattern: '^.+$',
      description: 'Identification of a predefined message to display or print.',
    }),
    Language: t.Optional(
      t.String({ pattern: '^[A-Za-z]{2,2}$', description: 'Identification of a language.' }),
    ),
  },
  {
    description:
      'Reference of a predefined message to display or print.\nIt conveys information related to the predefined message.',
  },
)

export const OutputBarcodeSchema = t.Object({
  BarcodeValue: t.String({
    pattern: '^.+$',
    description: 'Value with a Barcode coding. The barcode value to display or print.',
  }),
})

export const OutputContentSchema = t.Object(
  {
    OutputFormat: OutputFormatSchema,
    PredefinedContent: t.Optional(PredefinedContentSchema),
    OutputText: t.Optional(
      t.Array(OutputTextSchema, {
        description:
          'Content of text message to display or print.\nMandatory, if `OutputFormat` is Text, not allowed otherwise. One instance of `OutputText` per shared format.',
      }),
    ),
    OutputXHTML: t.Optional(
      t.String({
        format: 'byte',
        pattern: '^.{0,262144}$',
        description:
          'XHTML document body containing the message to display or print.\nMandatory if `OutputFormat` is XHTML, not allowed otherwise.',
      }),
    ),
    OutputBarcode: t.Optional(OutputBarcodeSchema),
  },
  {
    description:
      'Content to display or print.\nThis is a sequence of elements if they have different formats.',
  },
)

export const MenuEntrySchema = t.Object(
  {
    MenuEntryTag: t.Optional(MenuEntryTagSchema),
    DefaultSelectedFlag: t.Optional(
      t.Boolean({
        description:
          'Selection of a menu entry to be displayed. In Input request message, it allows selection of one or several menu entries before any user action.',
        default: false,
      }),
    ),
    OutputFormat: OutputFormatSchema,
    PredefinedContent: t.Optional(PredefinedContentSchema),
    OutputText: t.Optional(
      t.Array(OutputTextSchema, {
        description:
          'Content of text message to display or print. It conveys Information related to the content of the text message and its format. All the data elements related to the format of the text to display or print are parameters valid for the whole Text content.',
      }),
    ),
    OutputXHTML: t.Optional(
      t.String({
        format: 'byte',
        pattern: '^.+$',
        description: 'XHTML document body containing the message to display or print.',
      }),
    ),
  },
  {
    description:
      'An entry of the menu to present to the Cashier.\nIt conveys message text and parameters of the menu entry. This output data could be only provided for an input command, in order to choose an entry of the menu.',
  },
)

export const DisplayOutputSchema = t.Object(
  {
    ResponseRequiredFlag: t.Optional(
      t.Boolean({ description: 'Indicates if the message response is required.', default: true }),
    ),
    MinimumDisplayTime: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 999,
        description: 'Number of seconds the message has to be displayed.',
        default: 0,
      }),
    ),
    Device: DeviceSchema,
    InfoQualify: InfoQualifySchema,
    OutputContent: OutputContentSchema,
    MenuEntry: t.Optional(
      t.Array(MenuEntrySchema, {
        description:
          'An entry of the menu to present to the Cashier. It conveys the message text and parameters of the menu entry. This output data could be only provided for an input command, in order to choose an entryof the menu.',
      }),
    ),
    OutputSignature: t.Optional(
      t.String({
        format: 'byte',
        pattern: '^.+$',
        description:
          'Vendor-specific signature of the text message to display or print.\nIf protection has to be provided to the vendor on the text to display or print.',
      }),
    ),
  },
  {
    description:
      'Information to display and how to process it.\nContains a complete display operation for a Display or an Input Device type. For the Input Devices, Diagnosis and `EnableService`, `ResponseRequiredFlag`, and `MinimumDisplayTime` shall be absent.',
  },
)

export const LoyaltyAccountIDSchema = t.Object(
  {
    EntryMode: EntryModeSchema,
    IdentificationType: IdentificationTypeSchema,
    IdentificationSupport: t.Optional(IdentificationSupportSchema),
    LoyaltyID: t.String({
      description: 'Loyalty account identification conforming to the IdentificationType.',
    }),
  },
  {
    description:
      'Identification of a Loyalty account.\nIn the Payment Request message, it allows to identify the loyalty account by the Sale Terminal instead of the POI Terminal (e.g. because the account identification is a bar-code read by the Cashier on a scanner device).',
  },
)

export const LoyaltyDataSchema = t.Object(
  {
    CardAcquisitionReference: t.Optional(TransactionIDTypeSchema),
    LoyaltyAccountID: t.Optional(LoyaltyAccountIDSchema),
  },
  {
    description:
      'In the Payment, Loyalty or Balance Inquiry Request message, it allows the Sale Terminal to send the identification of the loyalty account or an awarded amount or an amount to redeem to the loyalty account.\nData related to a Loyalty program or account.',
  },
)

export const CheckDataSchema = t.Object(
  {
    BankID: t.Optional(
      t.String({
        pattern: '^.+$',
        description: 'Identification of the bank.\nMandatory if TrackData absent.',
      }),
    ),
    AccountNumber: t.Optional(
      t.String({
        pattern: '^.+$',
        description: 'Identification of the customer account.\nMandatory if TrackData absent.',
      }),
    ),
    CheckNumber: t.Optional(
      t.String({
        pattern: '^.+$',
        description: 'Identification of the bank check.\nMandatory if TrackData absent.',
      }),
    ),
    TrackData: t.Optional(TrackDataSchema),
    CheckCardNumber: t.Optional(
      t.String({
        pattern: '^.+$',
        description: 'Check guarantee card number.\nIf provided by the customer.',
      }),
    ),
    TypeCode: t.Optional(TypeCodeSchema),
    Country: t.Optional(
      t.String({
        pattern: '^[A-Z]{3,3}$',
        description: 'Country of the bank check.\nAbsent if country of the Sale system.',
      }),
    ),
  },
  {
    description:
      'Information related to the paper check used for the transaction.\nAllows the check information to be provided by the Sale System before requesting the payment, or stored by the Sale System after processing of the payment.',
  },
)

export const SensitiveMobileDataSchema = t.Object({
  MSISDN: t.String({
    pattern: '^[0-9]*$',
    description:
      'Mobile Subscriber Integrated Service Digital Network (i.e. mobile phone number of the SIM card). Country, National Destination Code, and Subscriber Number.',
  }),
  IMSI: t.Optional(
    t.String({
      pattern: '^[0-9]*$',
      description:
        'International Mobile Subscriber Identity. Unique number associated with the mobile phone user, containing the Mobile Country Code (MCC), the Mobile Network Code (MNC), and the Mobile Identification Number (MSIN)',
    }),
  ),
  IMEI: t.Optional(
    t.String({
      pattern: '^[0-9]*$',
      description:
        'International Mobile Equipment Identity. Unique number associated with the mobile phone device.',
    }),
  ),
})

export const UTMCoordinatesSchema = t.Object({
  UTMZone: t.String({
    pattern: '^.+$',
    description:
      'UTM grid zone combination of the longitude zone (1 to 60) and the latitude band (C to X, excluding I and O).',
  }),
  UTMEastward: t.String({
    pattern: '^.+$',
    description: 'X-coordinate of the Universal Transverse Mercator coordinate system.',
  }),
  UTMNorthward: t.String({
    pattern: '^.+$',
    description: 'Y-coordinate of the Universal Transverse Mercator coordinate system.',
  }),
})

export const GeographicCoordinatesSchema = t.Object({
  Latitude: t.String({
    pattern: '^.+$',
    description: 'Angular distance of a location on the earth south or north of the equator.',
  }),
  Longitude: t.String({
    pattern: '^.+$',
    description:
      'Angular measurement of the distance of a location on the earth east or west of the Greenwich observatory.',
  }),
})

export const GeolocationSchema = t.Object({
  GeographicCoordinates: t.Optional(GeographicCoordinatesSchema),
  UTMCoordinates: t.Optional(UTMCoordinatesSchema),
})

export const MobileDataSchema = t.Object(
  {
    MobileCountryCode: t.Optional(
      t.String({
        pattern: '^[0-9]*$',
        description: 'Identifies the country of a mobile phone operator.\nIf data available.',
      }),
    ),
    MobileNetworkCode: t.Optional(
      t.String({
        pattern: '^[0-9]*$',
        description: 'Identifies the mobile phone operator inside a country.\nIf data available.',
      }),
    ),
    MaskedMSISDN: t.Optional(
      t.String({
        pattern: '^[0-9]*$',
        description:
          'Masked Mobile Subscriber Integrated Service Digital Network.\nIf data available.',
      }),
    ),
    Geolocation: t.Optional(GeolocationSchema),
    ProtectedMobileData: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Sensitive information related to the mobile phone, protected by CMS.\nSensitiveMobileData.',
      }),
    ),
    SensitiveMobileData: t.Optional(SensitiveMobileDataSchema),
  },
  {
    description:
      'Mobile phone is used as a payment instrument for the transaction.\nInformation related to the mobile for the payment transaction.',
  },
)

export const InstalmentSchema = t.Object({
  InstalmentType: t.Optional(InstalmentTypeSchema),
  SequenceNumber: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Sequence number of the instalment. For an instalment payment transaction, number of the payment, from 1 to TotalNbOfPayments.',
    }),
  ),
  PlanID: t.Optional(
    t.String({ pattern: '^.+$', description: 'Identification of an instalment plan.' }),
  ),
  Period: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Period of time with defined unit of time. A period between 2 payment instalments.',
    }),
  ),
  PeriodUnit: t.Optional(PeriodUnitSchema),
  FirstPaymentDate: t.Optional(
    t.Date({
      description:
        'First date of a payment. For instalment, the date of the first payments, if not immediate.',
    }),
  ),
  TotalNbOfPayments: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Total number of payments. For instalment, the number of payments, including the first one.',
    }),
  ),
  CumulativeAmount: t.Optional(
    t.Number({
      format: 'double',
      minimum: 0,
      maximum: 99999999.999999,
      description: 'Sum of a collection of amounts. Total amount of the payment instalments.',
    }),
  ),
  FirstAmount: t.Optional(
    t.Number({
      format: 'double',
      minimum: 0,
      maximum: 99999999.999999,
      description: 'First amount of the payment instalments.',
    }),
  ),
  Charges: t.Optional(
    t.Number({
      format: 'double',
      minimum: 0,
      maximum: 99999999.999999,
      description: 'Charges related to a transaction. Charge related to the payment instalments.',
    }),
  ),
})

export const StoredValueAccountIDSchema = t.Object(
  {
    StoredValueAccountType: StoredValueAccountTypeSchema,
    StoredValueProvider: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Identification of the provider of the stored value account load/reload. When the ProductCode is not sufficient to identify the provider host which delivers the load or reload of the stored value account (for example if it contains the identification of the application.)',
      }),
    ),
    OwnerName: t.Optional(
      t.String({ pattern: '^.+$', description: 'Name of the owner of a stored value account.' }),
    ),
    ExpiryDate: t.Optional(
      t.String({
        pattern: '^[0-9]*$',
        description:
          'Date after which the card cannot be used. If EMV expiry date is present, it overrides Track2 information. Format is MMYY.',
      }),
    ),
    EntryMode: EntryModeSchema,
    IdentificationType: IdentificationTypeSchema,
    StoredValueID: t.String({
      pattern: '^.+$',
      description:
        'Stored value account identification. The identification of the stored value account conforming to the IdentificationType.',
    }),
  },
  {
    description:
      'Identification of the stored value account or the stored value card and the associated product sold by the Sale System for stored value requests.',
  },
)

export const PaymentInstrumentDataSchema = t.Object(
  {
    PaymentInstrumentType: PaymentInstrumentTypeSchema,
    ProtectedCardData: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Sensitive information related to the payment card, protected by CMS.\nSensitiveCardData protected by CMS EnvelopedData.',
      }),
    ),
    CardData: t.Optional(CardDataSchema),
    CheckData: t.Optional(CheckDataSchema),
    MobileData: t.Optional(MobileDataSchema),
    StoredValueAccountID: t.Optional(StoredValueAccountIDSchema),
  },
  {
    description:
      'Data related to the instrument of payment for the transaction.\nSent in the result of the payment transaction. For a card, it could also be sent in the `CardAcquisition` response, to be processed by the Sale System.',
  },
)

export const OriginalPOITransactionSchema = t.Object(
  {
    SaleID: t.Optional(
      t.String({
        pattern: '^.+$',
        description: 'Identification of a Sale System for the NEXO SaletoPOI protocol.',
      }),
    ),
    POIID: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Identification of a payment terminal for the NEXO SaletoPOI protocol.\nIf original transaction is coming from another POI.',
      }),
    ),
    POITransactionID: t.Optional(TransactionIDTypeSchema),
    ReuseCardDataFlag: t.Optional(
      t.Boolean({
        description: 'Indicates if the card data has to be retrieved from a previous transaction.',
        default: true,
      }),
    ),
    ApprovalCode: t.Optional(
      t.String({
        pattern: '^.+$',
        description: 'Code assigned to a transaction approval by the Acquirer.\nIf referral.',
      }),
    ),
    AcquirerID: t.Optional(
      t.String({
        pattern: '^[0-9]*$',
        description: 'Identification of the Acquirer.\nRestrict to the Acquirer if present.',
      }),
    ),
    AmountValue: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 99999999.999999,
        description: 'Value of an amount.',
      }),
    ),
    HostTransactionID: t.Optional(TransactionIDTypeSchema),
  },
  {
    description:
      'Identification of a previous POI transaction.\nIn the Payment Request message, it allows using the card of a previous CardAcquisition or Payment request.',
  },
)

export const TransactionConditionsSchema = t.Object(
  {
    AllowedPaymentBrand: t.Optional(
      t.Array(
        t.String({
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
    AcquirerID: t.Optional(
      t.Array(
        t.String({
          pattern: '^[0-9]*$',
          description: 'Identification of the Acquirer.\nRestrict to these Acquirer if present.',
        }),
        { description: 'Identification of the Acquirer.\nRestrict to these Acquirer if present.' },
      ),
    ),
    DebitPreferredFlag: t.Optional(
      t.Boolean({
        description:
          'The preferred type of payment is a debit transaction rather than a credit transaction.',
      }),
    ),
    AllowedLoyaltyBrand: t.Optional(
      t.Array(
        t.String({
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
    LoyaltyHandling: t.Optional(LoyaltyHandlingSchema),
    CustomerLanguage: t.Optional(
      t.String({
        pattern: '^[A-Za-z]{2,2}$',
        description:
          'The language used on the terminal screen or in text printed by the terminal.\nTypical use case is setting the language on unattended terminals. Format: two-character [ISO 639:2023](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
      }),
    ),
    ForceOnlineFlag: t.Optional(
      t.Boolean({
        description:
          'Indicates if the Cashier requires POI forces online access to the Acquirer.\nGo online if data sent.',
        default: false,
      }),
    ),
    ForceEntryMode: t.Optional(ForceEntryModeSchema),
    MerchantCategoryCode: t.Optional(
      t.String({
        pattern: '^.{3,4}$',
        description:
          'The code which identifies the category of the transaction (MCC).\nThe payment implies a specific MCC.',
      }),
    ),
  },
  { description: 'Conditions on which the transaction must be processed.' },
)

export const PaymentDataSchema = t.Object({
  PaymentType: t.Optional(PaymentTypeSchema),
  SplitPaymentFlag: t.Optional(
    t.Boolean({
      description:
        'Indicates if the payment of the Sale transaction is split. Allows the POI to decline payment means that cannot accept split payment.',
      default: false,
    }),
  ),
  RequestedValidityDate: t.Optional(
    t.Date({
      description:
        'Requested validity date for the reservation. Allows a specific period for the reservation according to the need of the Merchant for the first reservation and the reservation updates as well.',
    }),
  ),
  CardAcquisitionReference: t.Optional(TransactionIDTypeSchema),
  Instalment: t.Optional(InstalmentSchema),
  PaymentInstrumentData: t.Optional(PaymentInstrumentDataSchema),
})

export const AmountsReqSchema = t.Object(
  {
    Currency: t.String({ pattern: '^[A-Z]{3,3}$', description: 'Currency of a monetary amount.' }),
    RequestedAmount: t.Number({
      format: 'double',
      minimum: 0,
      maximum: 99999999.999999,
      description: 'Amount requested by the Sale for the payment.',
    }),
    CashBackAmount: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 99999999.999999,
        description: 'The cash-back part of the amount requested by the Sale for the payment.',
      }),
    ),
    TipAmount: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 99999999.999999,
        description:
          'Amount paid for a tip. Allow the printing of the tip on the receipt, and to qualify the tip part of the amount.',
      }),
    ),
    PaidAmount: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 99999999.999999,
        description:
          'Amount already paid in case of split payment. Depending on the context, a split payment is either a split amount, or a split basket (required by some payment means as fleet cards). The PaidAmount is present when the split payment is a split\n     of the amount. Split of the basket involves two Sale Transactions, and does not have to be recognised by\n     the POI.',
      }),
    ),
    MinimumAmountToDeliver: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 99999999.999999,
        description:
          'Minimum amount the Sale System is allowed to deliver for this payment. For the OneTimeReservation, when the maximum amount is unknown, the Sale System indicates the minimum amount it allows.',
      }),
    ),
    MaximumCashBackAmount: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 99999999.999999,
        description:
          'Maximum amount which could be requested for cash-back to the Sale System. Allows the Cashier\n   to limit the amount value of cash-back to deliver to the Customer.',
      }),
    ),
    MinimumSplitAmount: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 99999999.999999,
        description:
          'Minimum amount of a split, which could be requested by a Customer.Allows the Merchant to limit the number of split requested by the Customer.',
      }),
    ),
  },
  { description: 'Various amounts related to the payment request from the Sale System.' },
)

export const PaymentTransactionSchema = t.Object({
  AmountsReq: AmountsReqSchema,
  OriginalPOITransaction: t.Optional(OriginalPOITransactionSchema),
  TransactionConditions: t.Optional(TransactionConditionsSchema),
})

export const ConvertedAmountSchema = t.Object({
  AmountValue: t.Number({
    format: 'double',
    minimum: 0,
    maximum: 99999999.999999,
    description: 'Value of an amount.',
  }),
  Currency: t.String({ pattern: '^[A-Z]{3,3}$', description: 'Currency of a monetary amount.' }),
})

export const CurrencyConversionSchema = t.Object(
  {
    CustomerApprovedFlag: t.Optional(
      t.Boolean({
        description:
          'Notify if the customer has approved something. Indicates if the customer has accepted a currency conversion.',
        default: true,
      }),
    ),
    ConvertedAmount: ConvertedAmountSchema,
    Rate: t.Optional(t.Number({ format: 'double', description: 'Rate of currency conversion.' })),
    Markup: t.Optional(
      t.Number({
        format: 'double',
        description: 'Markup of a currency conversion amount as a percentage.',
      }),
    ),
    Commission: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 99999999.999999,
        description: 'Commission for a currency conversion.',
      }),
    ),
    Declaration: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Declaration to present to the customer or the cashier for validation.\nIf a declaration has to be presented to the customer.',
      }),
    ),
  },
  {
    description:
      'Information related to a currency conversion.\nA currency conversion occurred in the payment, and the merchant needs to know information related to this conversion (e.g. to print on the sale receipt).',
  },
)

export const PointSchema = t.Object({
  X: t.String({
    pattern: '^[0-9a-fA-F]*$',
    description: 'The hexadecimal value of the coordinates of a point on the abscissa.',
  }),
  Y: t.String({
    pattern: '^[0-9a-fA-F]*$',
    description: 'The hexadecimal value of the coordinates of a point on the ordinate.',
  }),
})

export const LoyaltyAccountSchema = t.Object(
  {
    LoyaltyAccountID: LoyaltyAccountIDSchema,
    LoyaltyBrand: t.Optional(
      t.String({
        pattern: '^.+$',
        description: 'Identification of a Loyalty brand.\nIf a card is analysed.',
      }),
    ),
  },
  {
    description:
      'This data structure conveys the identification of the account and the associated loyalty brand.\nData related to a loyalty account processed in the transaction.',
  },
)

export const LoyaltyAcquirerDataSchema = t.Object({
  LoyaltyAcquirerID: t.Optional(
    t.String({ pattern: '^.+$', description: 'Identification of the loyalty Acquirer.' }),
  ),
  ApprovalCode: t.Optional(
    t.String({
      pattern: '^.+$',
      description:
        'Code assigned to a transaction approval by the Acquirer. Could be an identifier of the approved transaction for the Acquirer. This data element is conditional for the Loyalty Acquirers. Used in the PaymentRequest request for a referral.',
    }),
  ),
  LoyaltyTransactionID: t.Optional(TransactionIDTypeSchema),
  HostReconciliationID: t.Optional(
    t.String({
      pattern: '^.+$',
      description:
        'Identifier of a reconciliation period with a payment or loyalty host. Allows the assignment of a transaction to the Acquirer reconciliation (or batch).',
    }),
  ),
})

export const LoyaltyResultSchema = t.Object(
  {
    LoyaltyAccount: LoyaltyAccountSchema,
    CurrentBalance: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 99999999.999999,
        description: 'Balance of an account.\nIf known (provided by the card or an external host).',
      }),
    ),
    LoyaltyAcquirerData: t.Optional(LoyaltyAcquirerDataSchema),
  },
  {
    description:
      'Data related to the result of a processed loyalty transaction.\nIn the Message Response, the result of each loyalty brand transaction.',
  },
)

export const PaymentReceiptSchema = t.Object(
  {
    DocumentQualifier: DocumentQualifierSchema,
    IntegratedPrintFlag: t.Optional(
      t.Boolean({ description: 'Type of the print integrated to other prints.' }),
    ),
    RequiredSignatureFlag: t.Optional(
      t.Boolean({
        description:
          'Indicate that the cardholder payment receipt requires a physical signature by the Customer.',
        default: false,
      }),
    ),
    OutputContent: OutputContentSchema,
  },
  {
    description:
      'Customer or Merchant payment receipt.\nIf the payment receipts are printed by the Sale system and the POI or the Sale does not implement the Print exchange (Basic profile).',
  },
)

export const PaymentAcquirerDataSchema = t.Object(
  {
    AcquirerID: t.Optional(
      t.String({
        pattern: '^[0-9]*$',
        description:
          'Identification of the Acquirer.\nIdentification of the Acquirer when the POI System is multi-acquirer.',
      }),
    ),
    MerchantID: t.String({
      pattern: '^.+$',
      description: 'Identification of the Merchant for the Acquirer.',
    }),
    AcquirerPOIID: t.String({
      pattern: '^.+$',
      description: 'Identification of the POI for the payment Acquirer.',
    }),
    AcquirerTransactionID: t.Optional(TransactionIDTypeSchema),
    ApprovalCode: t.Optional(
      t.String({
        pattern: '^.+$',
        description: 'Code assigned to a transaction approval by the Acquirer.\nIf available.',
      }),
    ),
    HostReconciliationID: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Identifier of a reconciliation period with a payment or loyalty host. Allows the assignment of a transaction to the Acquirer reconciliation (or batch).',
      }),
    ),
  },
  { description: 'Data related to the response from the payment Acquirer.' },
)

export const AreaSizeSchema = t.Object({
  X: t.String({
    pattern: '^[0-9a-fA-F]*$',
    description:
      'Abscissa of a point coordinates. The hexadecimal value in text of the abscissa of the coordinates of a point. Leading zero can be removed (e.g. 3BC, 0, and 1287).',
  }),
  Y: t.String({
    pattern: '^[0-9a-fA-F]*$',
    description:
      'Ordinate of a point coordinates. The hexadecimal value in text of the ordinate of the coordinates of a point. Leading zero can be removed (e.g. 3BC, 0, and 1287).',
  }),
})

export const CapturedSignatureSchema = t.Object({
  AreaSize: t.Optional(AreaSizeSchema),
  SignaturePoint: t.Optional(
    t.Array(PointSchema, {
      description:
        'Coordinates of a point where the pen changes direction or lift. Contain the Coordinates of a point of the written signature where the pen changes direction or lift where (X and Y). When the signer lifts the pen, both X and Y have the value FFFF.',
    }),
  ),
})

export const AmountsRespSchema = t.Object({
  Currency: t.Optional(
    t.String({ pattern: '^[A-Z]{3,3}$', description: 'Currency of a monetary amount.' }),
  ),
  AuthorizedAmount: t.Number({
    format: 'double',
    minimum: 0,
    maximum: 99999999.999999,
    description: 'Amount requested by the Sale for the payment.',
  }),
  TotalRebatesAmount: t.Optional(
    t.Number({
      format: 'double',
      minimum: 0,
      maximum: 99999999.999999,
      description:
        'Sum of rebates in amount (total amount or line item amount) for all the loyalty programs.',
    }),
  ),
  TotalFeesAmount: t.Optional(
    t.Number({
      format: 'double',
      minimum: 0,
      maximum: 99999999.999999,
      description: 'Total amount of financial fees.',
    }),
  ),
  CashBackAmount: t.Optional(
    t.Number({
      format: 'double',
      minimum: 0,
      maximum: 99999999.999999,
      description: 'The cash-back part of the amount requested by the Sale for the payment.',
    }),
  ),
  TipAmount: t.Optional(
    t.Number({
      format: 'double',
      minimum: 0,
      maximum: 99999999.999999,
      description:
        'Amount paid for a tip. Allow the printing of the tip on the receipt, and to qualify the tip part of the amount.',
    }),
  ),
})

export const PaymentResultSchema = t.Object({
  PaymentType: t.Optional(PaymentTypeSchema),
  PaymentInstrumentData: t.Optional(PaymentInstrumentDataSchema),
  AmountsResp: t.Optional(AmountsRespSchema),
  Instalment: t.Optional(InstalmentSchema),
  CurrencyConversion: t.Optional(
    t.Array(CurrencyConversionSchema, {
      description:
        'Information related to a currency conversion. A currency conversion occurred in the payment, and the merchant needs to know information related to this conversion (e.g. to print on the sale receipt).',
    }),
  ),
  MerchantOverrideFlag: t.Optional(
    t.Boolean({
      description:
        'Indicates that the Merchant forced the result of the payment to successful. Allows the Sale System to be sure that the payment has been forced.',
      default: false,
    }),
  ),
  CapturedSignature: t.Optional(CapturedSignatureSchema),
  ProtectedSignature: t.Optional(
    t.String({
      format: 'byte',
      description:
        'Numeric value of a handwritten signature. Contains the value of a handwritten signature, e.g. the signature of a cardholder on the merchant payment receipt. The format before encryption is the encoded data structure CapturedSignature. The data structure before encryption includes the start and end tags for an XML encoding, the identifier and length bytes for an ASN.1 encoding, and the complete member ProtectedSignature for a JSON encoding.',
    }),
  ),
  CustomerLanguage: t.Optional(
    t.String({
      pattern: '^[A-Za-z]{2,2}$',
      description:
        'The language of the customer that was used on the terminal screen or in text printed by the terminal. Format: two-character [ISO 639:2023](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
    }),
  ),
  OnlineFlag: t.Optional(
    t.Boolean({
      description:
        'Indicate that the payment transaction processing has required the approval of a host. Allows the Sale System to know if the payment was online or offline.',
      default: true,
    }),
  ),
  AuthenticationMethod: t.Optional(AuthenticationMethodSchema),
  ValidityDate: t.Optional(
    t.Date({
      description:
        'End of the validity period for the reservation, for the first reservation, and the reservation updates as well.',
    }),
  ),
  PaymentAcquirerData: t.Optional(PaymentAcquirerDataSchema),
})

export const CardAcquisitionTransactionSchema = t.Object({
  AllowedPaymentBrand: t.Optional(
    t.Array(
      t.String({
        pattern: '^.+$',
        description: 'Card payment brands allowed by the Sale System for the payment transaction.',
      }),
      {
        description: 'Card payment brands allowed by the Sale System for the payment transaction.',
      },
    ),
  ),
  AllowedLoyaltyBrand: t.Optional(
    t.Array(
      t.String({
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
  LoyaltyHandling: t.Optional(LoyaltyHandlingSchema),
  CustomerLanguage: t.Optional(
    t.String({
      pattern: '^[A-Za-z]{2,2}$',
      description:
        'The language used on the terminal screen or in text printed by the terminal.\n  Typical use case is setting the language on unattended terminals. Format: two-character [ISO 639:2023](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
    }),
  ),
  ForceEntryMode: t.Optional(ForceEntryModeSchema),
  ForceCustomerSelectionFlag: t.Optional(
    t.Boolean({
      description: 'Indicates if the Customer realises the selection of the card application.',
    }),
  ),
  TotalAmount: t.Optional(
    t.Number({
      format: 'double',
      minimum: 0,
      maximum: 99999999.999999,
      description:
        'Amount of a transaction. In the Card Acquisition Request message, it allows the processing of a contactless card.',
    }),
  ),
  PaymentType: t.Optional(PaymentTypeSchema),
  CashBackFlag: t.Optional(
    t.Boolean({
      description:
        'Cash back has been requested with the payment transaction. Allows choice of the Customer language when the POI displays messages or print text to Merchant interface.',
    }),
  ),
})

export const StoredValueDataSchema = t.Object(
  {
    StoredValueProvider: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Identification of the provider of the stored value account load/reload.\nIf more than one provider to manage on the POI, and StoredValueAccountID absent.',
      }),
    ),
    StoredValueTransactionType: StoredValueTransactionTypeSchema,
    StoredValueAccountID: t.Optional(StoredValueAccountIDSchema),
    OriginalPOITransaction: t.Optional(OriginalPOITransactionSchema),
    ProductCode: t.Optional(
      t.String({
        pattern: '^[0-9]*$',
        description: 'Product code of item purchased with the transaction.',
      }),
    ),
    EanUpc: t.Optional(
      t.String({
        pattern: '^[0-9]*$',
        description: 'Standard product code of item purchased with the transaction.',
      }),
    ),
    ItemAmount: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 99999999.999999,
        description: 'Total amount of the item line.',
      }),
    ),
    Currency: t.Optional(
      t.String({ pattern: '^[A-Z]{3,3}$', description: 'Currency of a monetary amount.' }),
    ),
  },
  {
    description:
      'It contains: - the identification of the stored value accounts or the stored value cards, if provided by the Sale System, and - the associated products sold by the Sale System.\nData related to the stored value card.',
  },
)

export const StoredValueAccountStatusSchema = t.Object({
  StoredValueAccountID: StoredValueAccountIDSchema,
  CurrentBalance: t.Optional(
    t.Number({
      format: 'double',
      minimum: 0,
      maximum: 99999999.999999,
      description: 'If relevant and known.',
    }),
  ),
})

export const StoredValueResultSchema = t.Object(
  {
    StoredValueTransactionType: StoredValueTransactionTypeSchema,
    ProductCode: t.Optional(
      t.String({
        pattern: '^[0-9]*$',
        description: 'Product code of item purchased with the transaction.\nCopy.',
      }),
    ),
    EanUpc: t.Optional(
      t.String({
        pattern: '^[0-9]*$',
        description: 'Standard product code of item purchased with the transaction.\nCopy.',
      }),
    ),
    ItemAmount: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 99999999.999999,
        description: 'Total amount of the item line.',
      }),
    ),
    Currency: t.Optional(
      t.String({ pattern: '^[A-Z]{3,3}$', description: 'Currency of a monetary amount.\nCopy.' }),
    ),
    StoredValueAccountStatus: t.Optional(StoredValueAccountStatusSchema),
    HostTransactionID: t.Optional(TransactionIDTypeSchema),
  },
  {
    description:
      'For each stored value card loaded or reloaded, in the StoredValue response message.\nResult of loading/reloading a stored value card.',
  },
)

export const MessageHeaderSchema = t.Object(
  {
    ProtocolVersion: t.Optional(
      t.String({ pattern: '^.+$', description: 'If MessageCategory is Login or Diagnosis.' }),
    ),
    MessageClass: MessageClassSchema,
    MessageCategory: MessageCategorySchema,
    MessageType: MessageTypeSchema,
    ServiceID: t.Optional(
      t.String({
        pattern: '^.{1,10}$',
        description:
          'Identification of a message pair, which processes a transaction.\nRequired if Service or Event MessageClass message or if Device MessageClass and request from POI or response from Sale.',
      }),
    ),
    DeviceID: t.Optional(
      t.String({
        pattern: '^.{1,10}$',
        description: 'Identification of a device message pair.\nIf Device MessageClass.',
      }),
    ),
    SaleID: t.String({
      pattern: '^.+$',
      description:
        'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.',
    }),
    POIID: t.String({
      pattern: '^.+$',
      description: 'Identification of a POI System or a POI Terminal for the Sale to POI protocol.',
    }),
  },
  {
    description:
      'Message header of the Sale to POI protocol message.\nIt conveys Information related to the Sale to POI protocol management.',
  },
)

export const MessageReferenceSchema = t.Object(
  {
    MessageCategory: t.Optional(MessageCategorySchema),
    ServiceID: t.Optional(
      t.String({
        pattern: '^.{1,10}$',
        description: 'Identification of a message pair, which processes a transaction.',
      }),
    ),
    DeviceID: t.Optional(
      t.String({ pattern: '^.{1,10}$', description: 'Identification of a device message pair.' }),
    ),
    SaleID: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.\ndefault MessageHeader.SaleID.',
      }),
    ),
    POIID: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Identification of a POI System or a POI Terminal for the Sale to POI protocol.\nDefault `MessageHeader.POIID`.',
      }),
    ),
  },
  {
    description:
      'Identification of a previous POI transaction.\nTo abort a transaction in progress or to request the status of a transaction from which no response has been received. It identifies the message header of the message request to abort or request the status.',
  },
)

export const AbortRequestSchema = t.Object(
  {
    MessageReference: MessageReferenceSchema,
    AbortReason: t.String({ pattern: '^.+$', description: 'Reason of aborting a transaction.' }),
    DisplayOutput: t.Optional(DisplayOutputSchema),
  },
  {
    description:
      'Body of the Abort Request message.\nIt conveys Information requested for identification of the message request carrying the transaction to abort. A message to display on the CustomerError Device could be sent by the Sale System (DisplayOutput).',
  },
)

export const PaymentAccountReqSchema = t.Object({
  AccountType: t.Optional(AccountTypeSchema),
  CardAcquisitionReference: t.Optional(TransactionIDTypeSchema),
  PaymentInstrumentData: t.Optional(PaymentInstrumentDataSchema),
})

export const LoyaltyAccountReqSchema = t.Object({
  CardAcquisitionReference: t.Optional(TransactionIDTypeSchema),
  LoyaltyAccountID: t.Optional(LoyaltyAccountIDSchema),
})

export const BalanceInquiryRequestSchema = t.Object(
  {
    PaymentAccountReq: t.Optional(PaymentAccountReqSchema),
    LoyaltyAccountReq: t.Optional(LoyaltyAccountReqSchema),
  },
  {
    description:
      'It conveys Information related to the account for which a Balance Inquiry is requested.\nContent of the Balance Inquiry Request message.',
  },
)

export const CardAcquisitionRequestSchema = t.Object(
  { SaleData: SaleDataSchema, CardAcquisitionTransaction: CardAcquisitionTransactionSchema },
  {
    description:
      'It conveys Information related to the payment and loyalty cards to read and analyse. This message pair is usually followed by a message pair (e.g. payment or loyalty) which refers to this Card Acquisition message pair.\nContent of the Card Acquisition Request message.',
  },
)

export const AdminRequestSchema = t.Object(
  {
    ServiceIdentification: t.Optional(
      t.String({
        pattern: '^.+$',
        description: 'Identification of the administrative service to process.',
      }),
    ),
  },
  { description: 'Empty.\nContent of the Custom Admin Request message.' },
)

export const DiagnosisRequestSchema = t.Object(
  {
    POIID: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Identification of a POI System or a POI Terminal for the Sale to POI protocol.\nMessageHeader.POIID.',
      }),
    ),
    HostDiagnosisFlag: t.Optional(
      t.Boolean({ description: 'Indicates if Host Diagnosis are required.', default: false }),
    ),
    AcquirerID: t.Optional(
      t.Array(
        t.String({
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
    description:
      'It conveys Information related to the target POI for which the diagnosis is requested.\nContent of the Diagnosis Request message.',
  },
)

export const DisplayRequestSchema = t.Object(
  {
    DisplayOutput: t.Array(DisplayOutputSchema, {
      description:
        'Information to display and the way to process the display.\nComplete display content for output devices. At most one DisplayOutput per Device/ InfoQualify pair.',
    }),
  },
  {
    description:
      'It conveys the data to display and the way to process the display. It contains the complete content to display. It might contain an operation (the DisplayOutput element) per Display Device type.\nContent of the Display Request message.',
  },
)

export const EnableServiceRequestSchema = t.Object(
  {
    TransactionAction: TransactionActionSchema,
    ServicesEnabled: t.Optional(ServicesEnabledSchema),
    DisplayOutput: t.Optional(DisplayOutputSchema),
  },
  {
    description:
      'It conveys the services that will be enabled for the POI Terminal without the request of the Sale System, and a possible invitation for the Customer to start the services.\nContent of the Enable Service Request message.',
  },
)

export const EventNotificationSchema = t.Object(
  {
    TimeStamp: t.Date({
      description:
        'Date and time of a transaction for the Sale System, the POI System or the Acquirer.',
    }),
    EventToNotify: EventToNotifySchema,
    EventDetails: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Information about the event the POI notifies to the Sale System.\nIf present, the Sale logs it for further examination.',
      }),
    ),
    RejectedMessage: t.Optional(
      t.String({
        format: 'byte',
        pattern: '^.+$',
        description:
          'Message request rejected by the receiver.\nMandatory if EventToNotify is Reject, absent in other cases.',
      }),
    ),
    MaintenanceRequiredFlag: t.Optional(
      t.Boolean({
        description: 'Indicates if the occurred event requires maintenance call or action.',
        default: false,
      }),
    ),
    DisplayOutput: t.Optional(
      t.Array(DisplayOutputSchema, {
        description:
          'Information to display and the way to process the display.\nTo display an event message.',
      }),
    ),
  },
  {
    description:
      'Content of the EventNotification message.\nIt conveys Information related to the event, and possible action (maintenance, message to display).',
  },
)

export const TotalFilterSchema = t.Object({
  POIID: t.Optional(
    t.String({
      pattern: '^.+$',
      description: 'Identification of a POI System or a POI Terminal for the Sale to POI protocol.',
    }),
  ),
  SaleID: t.Optional(
    t.String({
      pattern: '^.+$',
      description:
        'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.',
    }),
  ),
  OperatorID: t.Optional(
    t.String({ pattern: '^.+$', description: 'Identification of the Cashier or Operator.' }),
  ),
  ShiftNumber: t.Optional(t.String({ pattern: '^.+$', description: 'Shift number.' })),
  TotalsGroupID: t.Optional(
    t.String({
      pattern: '^.{1,16}$',
      description:
        'Sent if totals in the response have to be computed only for this particular value of TotalsGroupID.',
    }),
  ),
})

export const GetTotalsRequestSchema = t.Object(
  { TotalDetails: t.Optional(TotalDetailsSchema), TotalFilter: t.Optional(TotalFilterSchema) },
  {
    description:
      'It conveys information from the Sale System related to the scope and the format of the totals to be computed by the POI System.\nContent of the Get Totals Request message.',
  },
)

export const InputDataSchema = t.Object({
  Device: DeviceSchema,
  InfoQualify: InfoQualifySchema,
  InputCommand: InputCommandSchema,
  NotifyCardInputFlag: t.Optional(
    t.Boolean({
      description: 'Request Notification of the card entered in the POI card reader.',
      default: false,
    }),
  ),
  MaxInputTime: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Maximum input time in seconds. Limits the time to answer to an Input request message.',
    }),
  ),
  ImmediateResponseFlag: t.Optional(
    t.Boolean({
      description:
        'Indicates whether to request an Immediate response to the message without waiting for the completion of the command.',
      default: false,
    }),
  ),
  MinLength: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Minimum length of an entered string, or minimum number of entries that can be selected in a menu.',
    }),
  ),
  MaxLength: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Maximum length of an entered string, or maximum number of entries that can be selected in a menu.',
    }),
  ),
  MaxDecimalLength: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum input length of the decimal part (without decimal point).',
    }),
  ),
  WaitUserValidationFlag: t.Optional(
    t.Boolean({
      description:
        'Indicates that the user must confirm the entered characters, when the maximum allowed length is reached. During the processing of an Input command `TextString`, `DigitString` or `DecimalString` with `MaxLength` or `MaxDecimalLength` present in the request.',
      default: true,
    }),
  ),
  DefaultInputString: t.Optional(
    t.String({
      pattern: '^.+$',
      description:
        'Default string value for an input command. On the `TextString`, `DigitString` and `DecimalString` input commands: default string displayed on the input field before entering the string. In `GetConfirmation` input command: **Y** for yes, **N** for no.',
    }),
  ),
  DefaultLayoutString: t.Optional(t.String({ pattern: '^.+$' })),
  StringMask: t.Optional(
    t.String({
      pattern: '^.+$',
      description:
        'String mask to get information requiring a specific format. For the processing of an Input command `TextString`, `DigitString` or `DecimalString`. Some information as date or plate number required to be entered with a certain format.',
    }),
  ),
  FromRightToLeftFlag: t.Optional(
    t.Boolean({
      description:
        'Indicates if the entered character has to be displayed from the right to the left of the display field.',
      default: false,
    }),
  ),
  MaskCharactersFlag: t.Optional(
    t.Boolean({
      description:
        'Indicates to mask the characters entered by the user (i.e. replacing in the display of the input, the entered character by a standard character as *).',
      default: false,
    }),
  ),
  BeepKeyFlag: t.Optional(
    t.Boolean({
      description:
        'Indicates, when the user press a key, if a beep has to be generated (value True).',
      default: false,
    }),
  ),
  GlobalCorrectionFlag: t.Optional(
    t.Boolean({
      description:
        'Indicates, when the user presses the Correct function key in an input entry, if all the entered characters are removed (value True) or only the last entered character if any (value False).',
      default: false,
    }),
  ),
  DisableCancelFlag: t.Optional(
    t.Boolean({
      description: 'Indicates if the Cancel function key has to be deactivated (value True).',
      default: false,
    }),
  ),
  DisableCorrectFlag: t.Optional(
    t.Boolean({
      description:
        'Indicates if the Correct function key has to be deactivated (value True). During the processing of an Input command `GetConfirmation`, `SiteManager`, or `GetMenuEntry`.',
      default: false,
    }),
  ),
  DisableValidFlag: t.Optional(
    t.Boolean({
      description:
        'Indicates if the Valid function key has to be deactivated (value True). During the processing of an Input command `GetConfirmation`, `SiteManager`, or `GetMenuEntry`.',
      default: false,
    }),
  ),
  MenuBackFlag: t.Optional(
    t.Boolean({
      description:
        'If it has the value True, it indicates that the Back function key (respectively Home function key) may be used to go back to the immediate upper level of the menu. If it has the value False, it indicates that the current menu level has no parent menu.',
      default: false,
    }),
  ),
})

export const InputRequestSchema = t.Object(
  { DisplayOutput: t.Optional(DisplayOutputSchema), InputData: InputDataSchema },
  {
    description:
      'Content of the `InputRequest` message. It conveys the data to display and how to process it. In addition to the display on the Input Device, it might contain an operation (the `DisplayOutput` element) per Display Device type.',
  },
)

export const InputUpdateSchema = t.Object(
  {
    MessageReference: MessageReferenceSchema,
    OutputContent: OutputContentSchema,
    MenuEntry: t.Optional(t.Array(MenuEntrySchema)),
    OutputSignature: t.Optional(t.String({ format: 'byte', pattern: '^.+$' })),
    MinLength: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    MaxLength: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    MaxDecimalLength: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  {
    description:
      'Definition: Content of the Input Update message. : It conveys\nupdate of the display of an Input request in progress.',
  },
)

export const LoginRequestSchema = t.Object(
  {
    DateTime: t.Date({
      description:
        'Date and Time. In the Login request message, the Sale System gives its date and time to the POI System. In the Login response, the POI System gives its date and time to the Sale System.',
    }),
    SaleSoftware: SaleSoftwareSchema,
    SaleTerminalData: t.Optional(SaleTerminalDataSchema),
    TrainingModeFlag: t.Optional(
      t.Boolean({
        description:
          'Training mode.\nThis flag indicates to the POI that the entire session will be not used to make real transaction, but is used for test of system or operator training.',
        default: false,
      }),
    ),
    OperatorLanguage: t.String({
      pattern: '^[A-Za-z]{2,2}$',
      description: 'Language of the Cashier or Operator.\nDefault value for Device type displays.',
    }),
    OperatorID: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Identification of the Cashier or Operator.\nFour conditions to send it:\n* The Sale System wants the POI to log it in the transaction log.\n* Because of reconciliation with total on OperatorID.\n* Because the POI needs it.\n* Acquirer or issuer need it.',
      }),
    ),
    ShiftNumber: t.Optional(
      t.String({ pattern: '^.+$', description: 'Shift number.\nSame as OperatorID.' }),
    ),
    TokenRequestedType: t.Optional(TokenRequestedTypeSchema),
    CustomerOrderReq: t.Optional(CustomerOrderReqSchema),
    POISerialNumber: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Serial number of a POI Terminal.\nIf the login involve a POI Terminal and not the first Login to the POI System.',
      }),
    ),
  },
  {
    description:
      'It conveys information related to the session (period between a Login and the following Logout) to process.\nContent of the `LoginRequest` message.',
  },
)

export const LogoutRequestSchema = t.Object(
  {
    MaintenanceAllowed: t.Optional(
      t.Boolean({
        description:
          'Indicates that the POI terminal is able to or has to go to maintenance. Sent in the Logout Request to express that after closing the session, the POI may go to maintenance.',
        default: false,
      }),
    ),
  },
  { description: 'Empty.\nContent of the Logout Request message.' },
)

export const PaymentRequestSchema = t.Object(
  {
    SaleData: SaleDataSchema,
    PaymentTransaction: PaymentTransactionSchema,
    PaymentData: t.Optional(PaymentDataSchema),
    LoyaltyData: t.Optional(
      t.Array(LoyaltyDataSchema, {
        description:
          'Data related to a Loyalty program or account.\nLoyalty cards used with the payment transaction and read by the Sale System.',
      }),
    ),
  },
  {
    description:
      'Request sent to terminal to initiate payment.\nIt conveys Information related to the Payment transaction to process.\nContent of the `PaymentRequest` message.',
  },
)

export const PrintOutputSchema = t.Object({
  DocumentQualifier: DocumentQualifierSchema,
  ResponseMode: ResponseModeSchema,
  IntegratedPrintFlag: t.Optional(
    t.Boolean({
      description:
        'Type of the print integrated in other prints. Allows a separated printing (paper cut if available), or integration with the sale receipt or other print. If the printing is integrated, the response is always immediate, even if the `ResponseMode` is set to `PrintEnd`.',
      default: false,
    }),
  ),
  RequiredSignatureFlag: t.Optional(
    t.Boolean({
      description:
        'Indicates that the cardholder payment receipt requires a physical signature by the Customer.',
      default: false,
    }),
  ),
  OutputContent: OutputContentSchema,
})

export const PrintRequestSchema = t.Object(
  { PrintOutput: PrintOutputSchema },
  {
    description:
      'Content of the Print Request message.\nIt conveys the complete data to print and how to process the print.',
  },
)

export const CardReaderAPDURequestSchema = t.Object(
  {
    APDUClass: t.String({
      format: 'byte',
      pattern: '^.{1,1}$',
      description:
        'Class field of the APDU command (CLA). APDU request for Card Reader device request. For specific card like synchronous card, a private value should be used in accordance to ISO 7816- 4 (private range D0-FE).',
    }),
    APDUInstruction: t.String({
      format: 'byte',
      pattern: '^.{1,1}$',
      description: 'Instruction field of the APDU command (INS).',
    }),
    APDUPar1: t.String({
      format: 'byte',
      pattern: '^.{1,1}$',
      description: 'Parameter 1 field of the APDU command (P1).',
    }),
    APDUPar2: t.String({
      format: 'byte',
      pattern: '^.{1,1}$',
      description: 'Parameter 2 field of the APDU command(P2).',
    }),
    APDUData: t.Optional(
      t.String({
        format: 'byte',
        pattern: '^.+$',
        description: 'Data field of the APDU command (Lc + Data).',
      }),
    ),
    APDUExpectedLength: t.Optional(
      t.String({
        format: 'byte',
        pattern: '^.{1,1}$',
        description: 'Expected length of the data field of the APDU response to the command (Le).',
      }),
    ),
  },
  {
    description:
      'It contains the APDU request to send to the chip of the card, and a possible invitation message to display on the CashierInterface or the CustomerInterface.\nContent of the Card Reader APDU Request message.',
  },
)

export const ReconciliationRequestSchema = t.Object(
  {
    ReconciliationType: ReconciliationTypeSchema,
    AcquirerID: t.Optional(
      t.Array(
        t.String({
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
    POIReconciliationID: t.Optional(
      t.String({
        pattern: '^[0-9]*$',
        description:
          'Identification of the reconciliation period between Sale and POI.\nAbsent if ReconciliationType is not PreviousReconciliation.',
      }),
    ),
  },
  {
    description:
      'Content of the Reconciliation Request message.\nIt conveys Information related to the Reconciliation requested by the Sale System.',
  },
)

export const ReversalRequestSchema = t.Object(
  {
    SaleData: t.Optional(SaleDataSchema),
    OriginalPOITransaction: OriginalPOITransactionSchema,
    ReversedAmount: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 99999999.999999,
        description:
          'Amount of the payment or loyalty to reverse.\nReversedAmount is implicitly equal to the AuthorizedAmount if absent.',
      }),
    ),
    ReversalReason: ReversalReasonSchema,
  },
  {
    description:
      'It conveys Information related to the reversal of a previous payment or a loyalty transaction.\nContent of the Reversal Request message.',
  },
)

export const StoredValueRequestSchema = t.Object(
  {
    SaleData: SaleDataSchema,
    StoredValueData: t.Array(StoredValueDataSchema, {
      description: 'Data related to the stored value card.',
    }),
  },
  {
    description:
      'It conveys Information related to the Stored Value transaction to process.\nContent of the Stored Value Request message.',
  },
)

export const TransactionStatusRequestSchema = t.Object(
  {
    MessageReference: t.Optional(MessageReferenceSchema),
    ReceiptReprintFlag: t.Optional(
      t.Boolean({
        description:
          'Request to reprint the POI receipt(s). Allows reprinting a receipt with a `TransactionStatus` message',
        default: false,
      }),
    ),
    DocumentQualifier: t.Optional(
      t.Array(DocumentQualifierSchema, {
        description:
          'Qualification of the document to print to the Cashier or the Customer. Allows the manager of the printer, Sale or POI Terminal, to send the information to a particular physical printer or to use the paper type accordingly.\nPossible values:\n* **CashierReceipt**\n* **CustomerReceipt**\n* **Document**\n* **Journal**\n* **SaleReceipt**\n* **Voucher**',
      }),
    ),
  },
  {
    description:
      'Content of the TransactionStatus Request message.\nIt conveys Information requested for status of the last or current Payment, Loyalty or Reversal transaction.',
  },
)

export const SaleToPOIRequestSchema = t.Object(
  {
    MessageHeader: MessageHeaderSchema,
    AbortRequest: t.Optional(AbortRequestSchema),
    BalanceInquiryRequest: t.Optional(BalanceInquiryRequestSchema),
    CardAcquisitionRequest: t.Optional(CardAcquisitionRequestSchema),
    AdminRequest: t.Optional(AdminRequestSchema),
    DiagnosisRequest: t.Optional(DiagnosisRequestSchema),
    DisplayRequest: t.Optional(DisplayRequestSchema),
    EnableServiceRequest: t.Optional(EnableServiceRequestSchema),
    EventNotification: t.Optional(EventNotificationSchema),
    GetTotalsRequest: t.Optional(GetTotalsRequestSchema),
    InputRequest: t.Optional(InputRequestSchema),
    InputUpdate: t.Optional(InputUpdateSchema),
    LoginRequest: t.Optional(LoginRequestSchema),
    LogoutRequest: t.Optional(LogoutRequestSchema),
    PaymentRequest: t.Optional(PaymentRequestSchema),
    PrintRequest: t.Optional(PrintRequestSchema),
    CardReaderAPDURequest: t.Optional(CardReaderAPDURequestSchema),
    ReconciliationRequest: t.Optional(ReconciliationRequestSchema),
    ReversalRequest: t.Optional(ReversalRequestSchema),
    StoredValueRequest: t.Optional(StoredValueRequestSchema),
    TransactionStatusRequest: t.Optional(TransactionStatusRequestSchema),
  },
  {
    description:
      'The SaleToPOIRequest message pair is a container for the request message content. It contains a MessageHeader and a message body.',
  },
)

export const TerminalAPIRequestSchema = t.Object(
  { SaleToPOIRequest: SaleToPOIRequestSchema },
  { description: 'The request payload of the Adyen Terminal API.' },
)

export const PaymentAccountStatusSchema = t.Object({
  PaymentInstrumentData: t.Optional(PaymentInstrumentDataSchema),
  CurrentBalance: t.Optional(
    t.Number({
      format: 'double',
      minimum: 0,
      maximum: 99999999.999999,
      description: 'Balance of an account after processing of the transaction.',
    }),
  ),
  Currency: t.Optional(
    t.String({ pattern: '^[A-Z]{3,3}$', description: 'Currency of a monetary amount.' }),
  ),
  PaymentAcquirerData: t.Optional(PaymentAcquirerDataSchema),
})

export const BalanceInquiryResponseSchema = t.Object(
  {
    Response: ResponseSchema,
    PaymentAccountStatus: t.Optional(PaymentAccountStatusSchema),
    PaymentReceipt: t.Optional(t.Array(PaymentReceiptSchema)),
  },
  {
    description:
      'Content of the Balance Inquiry Response message.\nIt conveys the balance and the identification of the associated payment, loyalty or stored value account.',
  },
)

export const CardAcquisitionResponseSchema = t.Object(
  {
    Response: ResponseSchema,
    SaleData: SaleDataSchema,
    POIData: POIDataSchema,
    PaymentBrand: t.Optional(
      t.Array(
        t.String({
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
    PaymentInstrumentData: t.Optional(PaymentInstrumentDataSchema),
    LoyaltyAccount: t.Optional(
      t.Array(LoyaltyAccountSchema, { description: 'Data related to the loyalty System.' }),
    ),
  },
  {
    description:
      'It conveys Information related to the payment and loyalty cards read and processed by the POI System and entered by the Customer.\nContent of the Card Acquisition Response message.',
  },
)

export const AdminResponseSchema = t.Object(
  { Response: ResponseSchema },
  {
    description:
      'It conveys the result of the Custom Admin.\nContent of the Custom Admin Response message.',
  },
)

export const HostStatusSchema = t.Object(
  {
    AcquirerID: t.String({ pattern: '^[0-9]*$', description: 'Identification of the Acquirer.' }),
    IsReachableFlag: t.Optional(
      t.Boolean({ description: 'Indicate if a Host is reachable.', default: true }),
    ),
  },
  { description: 'Indicate the reachability of the host by the POI Terminal.\nState of a Host.' },
)

export const DiagnosisResponseSchema = t.Object(
  {
    Response: ResponseSchema,
    POIStatus: t.Optional(POIStatusSchema),
    HostStatus: t.Optional(t.Array(HostStatusSchema, { description: 'State of a Host.' })),
  },
  {
    description:
      'It conveys the result of the requested diagnosis and a possible message to display on a logical device.\nContent of the Diagnosis Response message.',
  },
)

export const OutputResultSchema = t.Object(
  { Device: DeviceSchema, InfoQualify: InfoQualifySchema, Response: ResponseSchema },
  {
    description:
      'In the message response, it contains the result of the output, if required in the message request.\nInformation related to the result the output (display, print, input).',
  },
)

export const DisplayResponseSchema = t.Object(
  {
    OutputResult: t.Array(OutputResultSchema, {
      description:
        'Information related to the result the output (display, print, input).\nOne per DisplayOutput item of the request, and in the same order.',
    }),
  },
  {
    description:
      'It conveys the result of the display, parallel to the message request, except if response not required and absent.\nContent of the Display Response message.',
  },
)

export const EnableServiceResponseSchema = t.Object(
  { Response: ResponseSchema },
  {
    description:
      'It conveys the result of the Enable Service processing.\nContent of the Enable Service Response message.',
  },
)

export const PaymentTotalsSchema = t.Object(
  {
    TransactionType: TransactionTypeSchema,
    TransactionCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of processed transaction during the period.',
    }),
    TransactionAmount: t.Number({
      format: 'double',
      minimum: 0,
      maximum: 99999999.999999,
      description: 'Sum of amount of processed transaction during the period.',
    }),
  },
  { description: 'Totals of the payment transaction during the reconciliation period.' },
)

export const TransactionTotalsSchema = t.Object(
  {
    PaymentInstrumentType: PaymentInstrumentTypeSchema,
    AcquirerID: t.Optional(
      t.String({ pattern: '^[0-9]*$', description: 'Identification of the Acquirer.' }),
    ),
    HostReconciliationID: t.Optional(
      t.String({
        pattern: '^.+$',
        description: 'Identifier of a reconciliation period with a payment or loyalty host.',
      }),
    ),
    CardBrand: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Type of payment or loyalty card.\nIf configured to present totals per card brand, and Response.Result is Success.',
      }),
    ),
    POIID: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Identification of a POI System or a POI Terminal for the Sale to POI protocol.\nSent if requested in the message request.',
      }),
    ),
    SaleID: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Identification of a Sale System or a Sale Terminal for the Sale to POI protocol.\nSent if requested in the message request.',
      }),
    ),
    OperatorID: t.Optional(
      t.String({
        pattern: '^.+$',
        description:
          'Identification of the Cashier or Operator.\nSent if requested in the message request.',
      }),
    ),
    ShiftNumber: t.Optional(
      t.String({
        pattern: '^.+$',
        description: 'Shift number.\nSent if requested in the message request.',
      }),
    ),
    TotalsGroupID: t.Optional(
      t.String({
        pattern: '^.{1,16}$',
        description:
          'Identification of a group of transaction on a POI Terminal, having the same Sale features.\nSent if requested in the message request.',
      }),
    ),
    PaymentCurrency: t.Optional(
      t.String({ pattern: '^[A-Z]{3,3}$', description: 'Currency of a monetary amount.' }),
    ),
    PaymentTotals: t.Optional(
      t.Array(PaymentTotalsSchema, {
        description:
          'Totals of the payment transaction during the reconciliation period.\nIf both `TransactionCount` and `TransactionAmount` are not equal to zero.',
      }),
    ),
  },
  {
    description:
      'If Result is Success, contains all the totals, classified as required by the Sale in the message request. At least, transaction totals are provided per Acquirer, Acquirer Settlement, and Card Brand.\nResult of the Sale to POI Reconciliation processing.',
  },
)

export const GetTotalsResponseSchema = t.Object(
  {
    Response: ResponseSchema,
    POIReconciliationID: t.String({
      pattern: '^[0-9]*$',
      description: 'Identification of the reconciliation period between Sale and POI.',
    }),
    TransactionTotals: t.Optional(
      t.Array(TransactionTotalsSchema, {
        description:
          'Result of the Sale to POI Reconciliation processing.\nIf `Response.Result` is Success.',
      }),
    ),
  },
  {
    description:
      'Content of the Reconciliation Response message.\nIt conveys Information related to the Reconciliation transaction processed by the POI System.',
  },
)

export const InputSchema = t.Object({
  InputCommand: InputCommandSchema,
  ConfirmedFlag: t.Optional(
    t.Boolean({
      description: 'Indicates te response of the user from the `GetConfirmation` input command.',
    }),
  ),
  FunctionKey: t.Optional(
    t.String({
      pattern: '^[0-9]*$',
      description:
        'The number of the function key which is typed by the Customer on the POI or the Cashier on the Sale Terminal.',
    }),
  ),
  TextInput: t.Optional(
    t.String({
      description:
        'The text typed by the Customer on the POI or by the Cashier on the Sale Terminal.',
    }),
  ),
  DigitInput: t.Optional(
    t.String({
      pattern: '^[0-9]*$',
      description:
        'The digits typed by the Customer on the POI or by the Cashier on the Sale Terminal.',
    }),
  ),
  Password: t.Optional(
    t.String({
      format: 'byte',
      description:
        'The text password typed by the Customer on the POI or by the Cashier on the Sale Terminal.',
    }),
  ),
  MenuEntryNumber: t.Optional(
    t.Array(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The index of the menu item (from 1 to n) which is selected by the Cashier on the Sale Terminal. The value -1 indicates that the immediate upper level of the menu is requested. The value 0 indicates that the root of the menu is requested.',
      }),
      {
        description:
          'The index of the menu item (from 1 to n) which is selected by the Cashier on the Sale Terminal. The value -1 indicates that the immediate upper level of the menu is requested. The value 0 indicates that the root of the menu is requested.',
      },
    ),
  ),
})

export const InputResultSchema = t.Object({
  Device: DeviceSchema,
  InfoQualify: InfoQualifySchema,
  Response: ResponseSchema,
  Input: t.Optional(InputSchema),
})

export const InputResponseSchema = t.Object(
  { OutputResult: t.Optional(OutputResultSchema), InputResult: InputResultSchema },
  {
    description:
      'It conveys the result of the input or the result of the outputs, parallel to the message request, except if response not required and absent.\nContent of the Input Response message.',
  },
)

export const LoginResponseSchema = t.Object(
  {
    Response: ResponseSchema,
    POISystemData: t.Optional(POISystemDataSchema),
    TokenRequestStatus: t.Optional(
      t.Boolean({
        description: 'If token is managed by the POI, the status of the token request.',
      }),
    ),
  },
  {
    description:
      'It conveys Information related to the Login to process.\nContent of the Login Response message.',
  },
)

export const LogoutResponseSchema = t.Object(
  { Response: ResponseSchema },
  { description: 'It conveys the result of the Logout.\nContent of the Logout Response message.' },
)

export const LoyaltyResponseSchema = t.Object(
  {
    Response: ResponseSchema,
    SaleData: SaleDataSchema,
    POIData: POIDataSchema,
    LoyaltyResult: t.Optional(
      t.Array(LoyaltyResultSchema, {
        description:
          'Data related to the result of a processed loyalty transaction.\nIf loyalty account identified.',
      }),
    ),
    PaymentReceipt: t.Optional(t.Array(PaymentReceiptSchema)),
  },
  {
    description:
      'It conveys Information related to the Loyalty transaction processed by the POI System.\nContent of the Loyalty Response message.',
  },
)

export const PaymentResponseSchema = t.Object(
  {
    Response: ResponseSchema,
    SaleData: SaleDataSchema,
    POIData: POIDataSchema,
    PaymentResult: t.Optional(PaymentResultSchema),
    LoyaltyResult: t.Optional(
      t.Array(LoyaltyResultSchema, {
        description:
          'Data related to the result of a processed loyalty transaction.\nLoyalty cards used with the payment transaction.',
      }),
    ),
    PaymentReceipt: t.Optional(
      t.Array(PaymentReceiptSchema, {
        description:
          'Customer or Merchant payment receipt. If the payment receipts are printed by the Sale system and the POI or the Sale does not implement the Print exchange (Basic profile).',
      }),
    ),
  },
  {
    description:
      'It conveys Information related to the Payment transaction processed by the POI System.\nContent of the Payment Response message.',
  },
)

export const PrintResponseSchema = t.Object(
  { DocumentQualifier: DocumentQualifierSchema, Response: ResponseSchema },
  {
    description:
      'It conveys the result of the print, parallel to the message request, except if response not required and absent.\nContent of the Print Response message.',
  },
)

export const CardReaderAPDUResponseSchema = t.Object(
  {
    Response: ResponseSchema,
    APDUData: t.Optional(
      t.String({
        format: 'byte',
        pattern: '^.+$',
        description: 'Data field of the APDU command (Lc + Data).',
      }),
    ),
    CardStatusWords: t.String({
      format: 'byte',
      pattern: '^.{2,2}$',
      description: 'Status of a smartcard response to a command (SW1-SW2).',
    }),
  },
  {
    description:
      'Content of the Card Reader APDU Response message.\nIt contains the result of the requested service, APDU response sent by the chip of the card in response to the APDU request.',
  },
)

export const ReconciliationResponseSchema = t.Object(
  {
    Response: ResponseSchema,
    ReconciliationType: ReconciliationTypeSchema,
    POIReconciliationID: t.Optional(
      t.String({
        pattern: '^[0-9]*$',
        description:
          'Identification of the reconciliation period between Sale and POI.\nAbsent if ReconciliationType is `AcquirerReconciliation`.',
      }),
    ),
    TransactionTotals: t.Optional(
      t.Array(TransactionTotalsSchema, {
        description:
          'Result of the Sale to POI Reconciliation processing.\nIf `Response.Result` is Success.',
      }),
    ),
  },
  {
    description:
      'It conveys Information related to the Reconciliation transaction processed by the POI System.\nContent of the Reconciliation Response message.',
  },
)

export const ReversalResponseSchema = t.Object(
  {
    Response: ResponseSchema,
    POIData: t.Optional(POIDataSchema),
    OriginalPOITransaction: t.Optional(OriginalPOITransactionSchema),
    ReversedAmount: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 99999999.999999,
        description: 'Amount of the payment or loyalty to reverse.\nCopy.',
      }),
    ),
    PaymentReceipt: t.Optional(t.Array(PaymentReceiptSchema)),
  },
  {
    description:
      'It conveys Information related to the reversal processed by the POI System.\nContent of the Reversal Response message.',
  },
)

export const StoredValueResponseSchema = t.Object(
  {
    Response: ResponseSchema,
    SaleData: SaleDataSchema,
    POIData: POIDataSchema,
    StoredValueResult: t.Optional(
      t.Array(StoredValueResultSchema, {
        description:
          'Result of loading/reloading a stored value card.\nIf StoredValueResponse.Result is Success or Partial, one entry per StoredValueRequest.StoredValueData loaded or activated.',
      }),
    ),
    PaymentReceipt: t.Optional(t.Array(PaymentReceiptSchema)),
  },
  {
    description:
      'It conveys Information related to the Stored Value transaction processed by the POI System.\nContent of the Stored Value Response message.',
  },
)

export const RepeatedResponseMessageBodySchema = t.Object({
  LoyaltyResponse: t.Optional(LoyaltyResponseSchema),
  PaymentResponse: t.Optional(PaymentResponseSchema),
  ReversalResponse: t.Optional(ReversalResponseSchema),
  StoredValueResponse: t.Optional(StoredValueResponseSchema),
  CardAcquisitionResponse: t.Optional(CardAcquisitionResponseSchema),
  CardReaderAPDUResponse: t.Optional(CardReaderAPDUResponseSchema),
})

export const RepeatedMessageResponseSchema = t.Object({
  MessageHeader: MessageHeaderSchema,
  RepeatedResponseMessageBody: RepeatedResponseMessageBodySchema,
})

export const TransactionStatusResponseSchema = t.Object(
  {
    Response: ResponseSchema,
    MessageReference: t.Optional(MessageReferenceSchema),
    RepeatedMessageResponse: t.Optional(RepeatedMessageResponseSchema),
  },
  {
    description:
      'Content of the TransactionStatus Response message.\nIt conveys Information related to the status of the last or current Payment, Loyalty or Reversal transaction.',
  },
)

export const SaleToPOIResponseSchema = t.Object(
  {
    MessageHeader: MessageHeaderSchema,
    BalanceInquiryResponse: t.Optional(BalanceInquiryResponseSchema),
    CardAcquisitionResponse: t.Optional(CardAcquisitionResponseSchema),
    AdminResponse: t.Optional(AdminResponseSchema),
    DiagnosisResponse: t.Optional(DiagnosisResponseSchema),
    DisplayResponse: t.Optional(DisplayResponseSchema),
    EnableServiceResponse: t.Optional(EnableServiceResponseSchema),
    GetTotalsResponse: t.Optional(GetTotalsResponseSchema),
    InputResponse: t.Optional(InputResponseSchema),
    LoginResponse: t.Optional(LoginResponseSchema),
    LogoutResponse: t.Optional(LogoutResponseSchema),
    LoyaltyResponse: t.Optional(LoyaltyResponseSchema),
    PaymentResponse: t.Optional(PaymentResponseSchema),
    PrintResponse: t.Optional(PrintResponseSchema),
    CardReaderAPDUResponse: t.Optional(CardReaderAPDUResponseSchema),
    ReconciliationResponse: t.Optional(ReconciliationResponseSchema),
    ReversalResponse: t.Optional(ReversalResponseSchema),
    StoredValueResponse: t.Optional(StoredValueResponseSchema),
    TransactionStatusResponse: t.Optional(TransactionStatusResponseSchema),
  },
  {
    description:
      'The SaleToPOIResponse message pair is a container for the response message content. It contains a MessageHeader and a message body.',
  },
)

export const TerminalAPIResponseSchema = t.Object(
  { SaleToPOIResponse: SaleToPOIResponseSchema },
  { description: 'The response payload of the Adyen Terminal API.' },
)

export const SecurityTrailerSchema = t.Object(
  {
    AdyenCryptoVersion: t.Integer({ maximum: 9007199254740991 }),
    KeyIdentifier: t.String({ pattern: '^.+$' }),
    KeyVersion: t.Integer({ maximum: 9007199254740991 }),
    Nonce: t.String({ format: 'byte', pattern: '^.+$' }),
    Hmac: t.String({ format: 'byte', pattern: '^.+$' }),
  },
  {
    description:
      'It contains information related to the security of the message.\nSecurityTrailer as used by Adyen.',
  },
)

export const AbortResponseSchema = t.Object(
  {},
  {
    description:
      'A successful `AbortRequest` returns a response with a **200 OK** HTTP status code and no body.',
  },
)
