import { t } from 'elysia'

export const AccountIdSchema = t.String({
  minLength: 1,
  maxLength: 40,
  description:
    'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
})

export const ActiveOrHistoricCurrencyCode0Schema = t.String({
  pattern: '^[A-Z]{3,3}$',
  description:
    'Identification of the currency in which the account is held. \nUsage: Currency should only be used in case one and the same account number covers several currencies\nand the initiating party needs to identify which currency needs to be used for settlement on the account.',
})

export const ActiveOrHistoricCurrencyCode1Schema = t.String({
  pattern: '^[A-Z]{3,3}$',
  description:
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
})

export const AddressLineSchema = t.String({
  minLength: 1,
  maxLength: 70,
  description:
    'Information that locates and identifies a specific address for a transaction entry, that is presented in free format text.',
})

export const BeneficiaryIdSchema = t.String({
  minLength: 1,
  maxLength: 40,
  description:
    'A unique and immutable identifier used to identify the beneficiary resource. This identifier has no meaning to the account owner.',
})

export const BookingDateTimeSchema = t.Date({
  description:
    "Date and time when a transaction entry is posted to an account on the account servicer's books.\nUsage: Booking date is the expected booking date, unless the status is booked, in which case it is the actual booking date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
})

export const BuildingNumberSchema = t.String({
  minLength: 1,
  maxLength: 16,
  description: 'Number that identifies the position of a building on a street.',
})

export const CountryCodeSchema = t.String({
  pattern: '^[A-Z]{2,2}$',
  description: 'Nation with its own government, occupying a particular territory.',
})

export const CountrySubDivisionSchema = t.String({
  minLength: 1,
  maxLength: 35,
  description: 'Identifies a subdivision of a country eg, state, region, county.',
})

export const CreationDateTimeSchema = t.Date({
  description:
    'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const DateTimeSchema = t.Date({
  description:
    'Date and time associated with the date time type.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const DebtorReferenceSchema = t.String({
  minLength: 1,
  maxLength: 35,
  description:
    'A reference value provided by the PSU to the PISP while setting up the scheduled payment.',
})

export const Description0Schema = t.String({
  minLength: 1,
  maxLength: 35,
  description: 'Specifies the description of the account type.',
})

export const Description1Schema = t.String({
  minLength: 1,
  maxLength: 128,
  description: 'Description that may be available for the statement fee.',
})

export const Description2Schema = t.String({
  minLength: 1,
  maxLength: 128,
  description: 'Description that may be available for the statement interest.',
})

export const Description3Schema = t.String({
  minLength: 1,
  maxLength: 350,
  description: 'Description to describe the purpose of the code',
})

export const DirectDebitIdSchema = t.String({
  minLength: 1,
  maxLength: 40,
  description:
    'A unique and immutable identifier used to identify the direct debit resource. This identifier has no meaning to the account owner.',
})

export const EmailAddressSchema = t.String({
  minLength: 1,
  maxLength: 256,
  description: 'Address for electronic mail (e-mail).',
})

export const EndDateTimeSchema = t.Date({
  description:
    'Date and time at which the statement period ends.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const FileSchema = t.Object({})

export const FinalPaymentDateTimeSchema = t.Date({
  description:
    'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const FirstPaymentDateTimeSchema = t.Date({
  description:
    'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const Frequency0Schema = t.String({
  pattern:
    '^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
  description:
    'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
})

export const Frequency1Schema = t.String({
  pattern:
    '^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
  description:
    'Individual Definitions:\nNotKnown - Not Known\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlDay - An interval specified in number of calendar days (02 to 31)\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-05 to -01, 01 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December.\nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December.\nIndividual Patterns:\nNotKnown (ScheduleCode)\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlDay:NoOfDay (ScheduleCode + NoOfDay)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nNotKnown\nEvryDay\nEvryWorkgDay\nIntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1])\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
})

export const FullLegalNameSchema = t.String({
  minLength: 1,
  maxLength: 350,
  description: 'Specifies a character string with a maximum length of 350 characters.',
})

export const ISODateTimeSchema = t.Date({
  description:
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const Identification0Schema = t.String({
  minLength: 1,
  maxLength: 256,
  description:
    'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
})

export const Identification1Schema = t.String({
  minLength: 1,
  maxLength: 35,
  description: 'Unique and unambiguous identification of the servicing institution.',
})

export const Identification2Schema = t.String({
  minLength: 1,
  maxLength: 35,
  description:
    'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
})

export const LastPaymentDateTimeSchema = t.Date({
  description:
    'The date on which the last (most recent) payment for a Standing Order schedule was made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const LinksSchema = t.Object(
  {
    First: t.Optional(t.String({ format: 'uri' })),
    Last: t.Optional(t.String({ format: 'uri' })),
    Next: t.Optional(t.String({ format: 'uri' })),
    Prev: t.Optional(t.String({ format: 'uri' })),
    Self: t.String({ format: 'uri' }),
  },
  { additionalProperties: false, description: 'Links relevant to the payload' },
)

export const MandateIdentificationSchema = t.String({
  minLength: 1,
  maxLength: 35,
  description:
    'Direct Debit reference. For AUDDIS service users provide Core Reference. For non AUDDIS service users provide Core reference if possible or last used reference.',
})

export const MaturityDateSchema = t.Date({
  description:
    'Maturity date of the account.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const MetaSchema = t.Object(
  {
    FirstAvailableDateTime: t.Optional(ISODateTimeSchema),
    LastAvailableDateTime: t.Optional(ISODateTimeSchema),
    TotalPages: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  {
    additionalProperties: false,
    title: 'MetaData',
    description: 'Meta Data relevant to the payload',
  },
)

export const ModelSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const Name0Schema = t.String({
  minLength: 1,
  maxLength: 350,
  description:
    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
})

export const Name1Schema = t.String({
  minLength: 1,
  maxLength: 140,
  description: 'Name by which an agent is known and which is usually used to identify that agent.',
})

export const Name2Schema = t.String({
  minLength: 1,
  maxLength: 70,
  description: 'Name of Service User.',
})

export const Name3Schema = t.String({
  minLength: 1,
  maxLength: 350,
  description: 'Name by which a party is known and which is usually used to identify that party.',
})

export const Name4Schema = t.String({
  minLength: 1,
  maxLength: 70,
  description: 'Long name associated with the code',
})

export const NextPaymentDateTimeSchema = t.Date({
  description:
    'The date on which the next payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const NicknameSchema = t.String({
  minLength: 1,
  maxLength: 70,
  description:
    'The nickname of the account, assigned by the account owner in order to provide an additional means of identification of the account.',
})

export const NumberOfPaymentsSchema = t.String({
  minLength: 1,
  maxLength: 35,
  description:
    'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
})

export const Number0Schema = t.Integer({
  maximum: 9007199254740991,
  description:
    'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it�s part of a government scheme, or whether the rate may vary dependent on the applicant�s circumstances.',
})

export const Number1Schema = t.Integer({
  maximum: 9007199254740991,
  description:
    'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
})

export const OBExternalAccountIdentification4CodeSchema = t.String({
  description:
    'Name of the identification scheme, in a coded form as published in an external list.',
})

export const SecondaryIdentificationSchema = t.String({
  minLength: 1,
  maxLength: 34,
  description:
    'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
})

export const OBExternalAccountSubType1CodeSchema = t.UnionEnum(
  [
    'ChargeCard',
    'CreditCard',
    'CurrentAccount',
    'EMoney',
    'Loan',
    'Mortgage',
    'PrePaidCard',
    'Savings',
  ],
  { description: 'Specifies the sub type of account (product family group).', default: undefined },
)

export const OBExternalAccountType1CodeSchema = t.UnionEnum(['Business', 'Personal'], {
  description: 'Specifies the type of account (personal or business).',
  default: undefined,
})

export const OBExternalFinancialInstitutionIdentification4CodeSchema = t.String({
  description:
    'Name of the identification scheme, in a coded form as published in an external list.',
})

export const OBBranchAndFinancialInstitutionIdentification50Schema = t.Object(
  {
    Identification: Identification1Schema,
    SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
  },
  {
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.',
  },
)

export const OBAccountStatus1CodeSchema = t.UnionEnum(
  ['Deleted', 'Disabled', 'Enabled', 'Pending', 'ProForma'],
  { description: 'Specifies the status of account resource in code form.', default: undefined },
)

export const StatusUpdateDateTimeSchema = t.Date({
  description:
    'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const OBAccount4Schema = t.Object(
  {
    Account: t.Optional(
      t.Array(
        t.Object(
          {
            Identification: Identification0Schema,
            Name: t.Optional(Name0Schema),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
          },
          { description: 'Provides the details to identify an account.' },
        ),
      ),
    ),
    AccountId: AccountIdSchema,
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: ActiveOrHistoricCurrencyCode0Schema,
    Description: t.Optional(Description0Schema),
    Nickname: t.Optional(NicknameSchema),
    Servicer: t.Optional(OBBranchAndFinancialInstitutionIdentification50Schema),
    Status: t.Optional(OBAccountStatus1CodeSchema),
    StatusUpdateDateTime: t.Optional(StatusUpdateDateTimeSchema),
  },
  {
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  },
)

export const OBAccount4BasicSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: ActiveOrHistoricCurrencyCode0Schema,
    Description: t.Optional(Description0Schema),
    Nickname: t.Optional(NicknameSchema),
    Status: t.Optional(OBAccountStatus1CodeSchema),
    StatusUpdateDateTime: t.Optional(StatusUpdateDateTimeSchema),
  },
  {
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  },
)

export const OBAccount4DetailSchema = t.Object(
  {
    Account: t.Array(
      t.Object(
        {
          Identification: Identification0Schema,
          Name: t.Optional(Name0Schema),
          SchemeName: OBExternalAccountIdentification4CodeSchema,
          SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
        },
        { description: 'Provides the details to identify an account.' },
      ),
    ),
    AccountId: AccountIdSchema,
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: ActiveOrHistoricCurrencyCode0Schema,
    Description: t.Optional(Description0Schema),
    Nickname: t.Optional(NicknameSchema),
    Servicer: t.Optional(OBBranchAndFinancialInstitutionIdentification50Schema),
    Status: t.Optional(OBAccountStatus1CodeSchema),
    StatusUpdateDateTime: t.Optional(StatusUpdateDateTimeSchema),
  },
  {
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  },
)

export const OpeningDateSchema = t.Date({
  description:
    'Date on which the account and related basic services are effectively operational for the account owner.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const OBExternalSwitchStatusCodeSchema = t.String({
  description: 'Specifies the switch status for the account, in a coded form.',
})

export const OBAccount6Schema = t.Object(
  {
    Account: t.Optional(
      t.Array(
        t.Object(
          {
            Identification: Identification0Schema,
            Name: t.Optional(Name0Schema),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
          },
          { description: 'Provides the details to identify an account.' },
        ),
      ),
    ),
    AccountId: AccountIdSchema,
    AccountSubType: t.Optional(OBExternalAccountSubType1CodeSchema),
    AccountType: t.Optional(OBExternalAccountType1CodeSchema),
    Currency: t.Optional(ActiveOrHistoricCurrencyCode0Schema),
    Description: t.Optional(Description0Schema),
    MaturityDate: t.Optional(MaturityDateSchema),
    Nickname: t.Optional(NicknameSchema),
    OpeningDate: t.Optional(OpeningDateSchema),
    Servicer: t.Optional(OBBranchAndFinancialInstitutionIdentification50Schema),
    Status: t.Optional(OBAccountStatus1CodeSchema),
    StatusUpdateDateTime: t.Optional(StatusUpdateDateTimeSchema),
    SwitchStatus: t.Optional(OBExternalSwitchStatusCodeSchema),
  },
  {
    additionalProperties: false,
    description:
      'Unambiguous identification of the account to which credit and debit entries are made. The following fields are optional only for accounts that are switched:\n\n  * Data.Currency  \n  * Data.AccountType  \n  * Data.AccountSubType\n\nFor all other accounts, the fields must be populated by the ASPSP.',
  },
)

export const OBAccount6BasicSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: ActiveOrHistoricCurrencyCode0Schema,
    Description: t.Optional(Description0Schema),
    MaturityDate: t.Optional(MaturityDateSchema),
    Nickname: t.Optional(NicknameSchema),
    OpeningDate: t.Optional(OpeningDateSchema),
    Status: t.Optional(OBAccountStatus1CodeSchema),
    StatusUpdateDateTime: t.Optional(StatusUpdateDateTimeSchema),
    SwitchStatus: t.Optional(OBExternalSwitchStatusCodeSchema),
  },
  {
    additionalProperties: false,
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  },
)

export const OBAccount6DetailSchema = t.Object(
  {
    Account: t.Array(
      t.Object(
        {
          Identification: Identification0Schema,
          Name: t.Optional(Name0Schema),
          SchemeName: OBExternalAccountIdentification4CodeSchema,
          SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
        },
        { description: 'Provides the details to identify an account.' },
      ),
    ),
    AccountId: AccountIdSchema,
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: ActiveOrHistoricCurrencyCode0Schema,
    Description: t.Optional(Description0Schema),
    MaturityDate: t.Optional(MaturityDateSchema),
    Nickname: t.Optional(NicknameSchema),
    OpeningDate: t.Optional(OpeningDateSchema),
    Servicer: t.Optional(OBBranchAndFinancialInstitutionIdentification50Schema),
    Status: t.Optional(OBAccountStatus1CodeSchema),
    StatusUpdateDateTime: t.Optional(StatusUpdateDateTimeSchema),
    SwitchStatus: t.Optional(OBExternalSwitchStatusCodeSchema),
  },
  {
    additionalProperties: false,
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  },
)

export const OBActiveCurrencyAndAmountSimpleTypeSchema = t.String({
  pattern: '^\\d{1,13}$|^\\d{1,13}\\.\\d{1,5}$',
  description:
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
})

export const OBActiveOrHistoricCurrencyAndAmount0Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'The amount of the most recent direct debit collection.' },
)

export const OBActiveOrHistoricCurrencyAndAmount1Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    description:
      'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
  },
)

export const OBActiveOrHistoricCurrencyAndAmount10Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'Transaction charges to be paid by the charge bearer.' },
)

export const OBActiveOrHistoricCurrencyAndAmount11Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'The amount of the last (most recent) Standing Order instruction.' },
)

export const OBActiveOrHistoricCurrencyAndAmount2Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'The amount of the first Standing Order' },
)

export const OBActiveOrHistoricCurrencyAndAmount3Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'The amount of the next Standing Order.' },
)

export const OBActiveOrHistoricCurrencyAndAmount4Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'The amount of the final Standing Order' },
)

export const OBActiveOrHistoricCurrencyAndAmount5Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'Amount of money associated with the statement benefit type.' },
)

export const OBActiveOrHistoricCurrencyAndAmount6Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'Amount of money associated with the statement fee type.' },
)

export const OBActiveOrHistoricCurrencyAndAmount7Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'Amount of money associated with the statement interest amount type.' },
)

export const OBActiveOrHistoricCurrencyAndAmount8Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'Amount of money associated with the amount type.' },
)

export const OBActiveOrHistoricCurrencyAndAmount9Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'Amount of money in the cash transaction entry.' },
)

export const OBAddressTypeCodeSchema = t.UnionEnum(
  [
    'Business',
    'Correspondence',
    'DeliveryTo',
    'MailTo',
    'POBox',
    'Postal',
    'Residential',
    'Statement',
  ],
  { description: 'Identifies the nature of the postal address.', default: undefined },
)

export const OBBCAData1Schema = t.Object(
  {
    CreditInterest: t.Optional(
      t.Object(
        {
          TierBandSet: t.Array(
            t.Object(
              {
                CalculationMethod: t.Optional(
                  t.UnionEnum(['Compound', 'SimpleInterest'], {
                    title: 'CalculationMethod',
                    description: 'Methods of calculating interest',
                    default: undefined,
                  }),
                ),
                Destination: t.UnionEnum(['PayAway', 'SelfCredit'], {
                  title: 'Destination',
                  description:
                    'Describes whether accrued interest is payable only to the BCA or to another bank account',
                  default: undefined,
                }),
                Notes: t.Optional(
                  t.Array(
                    t.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
                    {
                      title: 'Notes',
                      description:
                        'Optional additional notes to supplement the Tier Band Set details',
                    },
                  ),
                ),
                TierBand: t.Array(
                  t.Object(
                    {
                      AER: t.String({
                        pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                        title: 'AER',
                        description:
                          'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \n\nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                      }),
                      ApplicationFrequency: t.UnionEnum(
                        [
                          'Daily',
                          'HalfYearly',
                          'Monthly',
                          'Other',
                          'Quarterly',
                          'PerStatementDate',
                          'Weekly',
                          'Yearly',
                        ],
                        {
                          title: 'ApplicationFrequency',
                          description:
                            "How often is interest applied to the BCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's BCA.",
                          default: undefined,
                        },
                      ),
                      BankInterestRate: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'BankInterestRate',
                          description: 'Bank Interest for the BCA product',
                        }),
                      ),
                      BankInterestRateType: t.Optional(
                        t.UnionEnum(['Gross', 'Other'], {
                          title: 'BankInterestRateType',
                          description:
                            'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the BCA.',
                          default: undefined,
                        }),
                      ),
                      CalculationFrequency: t.Optional(
                        t.UnionEnum(
                          [
                            'Daily',
                            'HalfYearly',
                            'Monthly',
                            'Other',
                            'Quarterly',
                            'PerStatementDate',
                            'Weekly',
                            'Yearly',
                          ],
                          {
                            title: 'CalculationFrequency',
                            description: 'How often is credit interest calculated for the account.',
                            default: undefined,
                          },
                        ),
                      ),
                      DepositInterestAppliedCoverage: t.Optional(
                        t.UnionEnum(['Banded', 'Tiered', 'Whole'], {
                          title: 'DepositInterestAppliedCoverage',
                          description: 'Amount on which Interest applied.',
                          default: undefined,
                        }),
                      ),
                      FixedVariableInterestRateType: t.UnionEnum(['Fixed', 'Variable'], {
                        title: 'FixedVariableInterestRateType',
                        description: 'Type of interest rate, Fixed or Variable',
                        default: undefined,
                      }),
                      Identification: t.Optional(
                        t.String({
                          minLength: 1,
                          maxLength: 35,
                          title: 'Identification',
                          description:
                            'Unique and unambiguous identification of a  Tier Band for a BCA.',
                        }),
                      ),
                      Notes: t.Optional(
                        t.Array(
                          t.String({
                            minLength: 1,
                            maxLength: 2000,
                            description: 'maxLength 2000 text',
                          }),
                          {
                            title: 'Notes',
                            description:
                              'Optional additional notes to supplement the Tier Band details',
                          },
                        ),
                      ),
                      OtherApplicationFrequency: t.Optional(
                        t.Object(
                          {
                            Code: t.Optional(
                              t.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                title: 'Code',
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Description: t.String({
                              minLength: 1,
                              maxLength: 350,
                              title: 'Description',
                              description: 'Description to describe the purpose of the code',
                            }),
                            Name: t.String({
                              minLength: 1,
                              maxLength: 70,
                              title: 'Name',
                              description: 'Long name associated with the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            title: 'OtherApplicationFrequency',
                            description:
                              'Other application frequencies that are not available in the standard code list',
                          },
                        ),
                      ),
                      OtherBankInterestType: t.Optional(
                        t.Object(
                          {
                            Code: t.Optional(
                              t.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                title: 'Code',
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Description: t.String({
                              minLength: 1,
                              maxLength: 350,
                              title: 'Description',
                              description: 'Description to describe the purpose of the code',
                            }),
                            Name: t.String({
                              minLength: 1,
                              maxLength: 70,
                              title: 'Name',
                              description: 'Long name associated with the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            title: 'OtherBankInterestType',
                            description:
                              'Other interest rate types which are not available in the standard code list',
                          },
                        ),
                      ),
                      OtherCalculationFrequency: t.Optional(
                        t.Object(
                          {
                            Code: t.Optional(
                              t.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                title: 'Code',
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Description: t.String({
                              minLength: 1,
                              maxLength: 350,
                              title: 'Description',
                              description: 'Description to describe the purpose of the code',
                            }),
                            Name: t.String({
                              minLength: 1,
                              maxLength: 70,
                              title: 'Name',
                              description: 'Long name associated with the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            title: 'OtherCalculationFrequency',
                            description:
                              'Other calculation frequency which is not available in the standard code set.',
                          },
                        ),
                      ),
                      TierValueMaximum: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'TierValueMaximum',
                          description:
                            'Maximum deposit value for which the credit interest tier applies.',
                        }),
                      ),
                      TierValueMinimum: t.String({
                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                        title: 'TierValueMinimum',
                        description:
                          'Minimum deposit value for which the credit interest tier applies.',
                      }),
                    },
                    { description: 'Tier Band Details' },
                  ),
                  { minItems: 1, title: 'TierBand', description: 'Tier Band Details' },
                ),
                TierBandMethod: t.UnionEnum(['Banded', 'Tiered', 'Whole'], {
                  title: 'TierBandMethod',
                  description:
                    'The methodology of how credit interest is paid/applied. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the BCA balance',
                  default: undefined,
                }),
              },
              {
                description:
                  'The group of tiers or bands for which credit interest can be applied.',
              },
            ),
            {
              minItems: 1,
              title: 'TierBandSet',
              description: 'The group of tiers or bands for which credit interest can be applied.',
            },
          ),
        },
        {
          additionalProperties: false,
          title: 'CreditInterest',
          description: 'Details about the interest that may be payable to the BCA account holders',
        },
      ),
    ),
    OtherFeesCharges: t.Optional(
      t.Array(
        t.Object(
          {
            FeeChargeCap: t.Optional(
              t.Array(
                t.Object(
                  {
                    CappingPeriod: t.Optional(
                      t.UnionEnum(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'], {
                        title: 'CappingPeriod',
                        description:
                          'Period e.g. day, week, month etc. for which the fee/charge is capped',
                        default: undefined,
                      }),
                    ),
                    FeeCapAmount: t.Optional(
                      t.String({
                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                        title: 'FeeCapAmount',
                        description:
                          'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                      }),
                    ),
                    FeeCapOccurrence: t.Optional(
                      t.Number({
                        format: 'float',
                        title: 'FeeCapOccurrence',
                        description:
                          'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                      }),
                    ),
                    FeeType: t.Array(
                      t.UnionEnum(
                        [
                          'Other',
                          'ServiceCAccountFee',
                          'ServiceCAccountFeeMonthly',
                          'ServiceCAccountFeeQuarterly',
                          'ServiceCFixedTariff',
                          'ServiceCBusiDepAccBreakage',
                          'ServiceCMinimumMonthlyFee',
                          'ServiceCOther',
                        ],
                        {
                          description: 'Fee/charge type which is being capped',
                          default: undefined,
                        },
                      ),
                      {
                        minItems: 1,
                        title: 'FeeType',
                        description: 'Fee/charge type which is being capped',
                      },
                    ),
                    MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                      title: 'MinMaxType',
                      description: 'Min Max type',
                      default: undefined,
                    }),
                    Notes: t.Optional(
                      t.Array(
                        t.String({
                          minLength: 1,
                          maxLength: 2000,
                          description: 'maxLength 2000 text',
                        }),
                        {
                          title: 'Notes',
                          description: 'Free text for adding  extra details for fee charge cap',
                        },
                      ),
                    ),
                    OtherFeeType: t.Optional(
                      t.Array(
                        t.Object(
                          {
                            Code: t.Optional(
                              t.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                title: 'Code',
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Description: t.String({
                              minLength: 1,
                              maxLength: 350,
                              title: 'Description',
                              description: 'Description to describe the purpose of the code',
                            }),
                            Name: t.String({
                              minLength: 1,
                              maxLength: 70,
                              title: 'Name',
                              description: 'Long name associated with the code',
                            }),
                          },
                          {
                            description:
                              'Other fee type code which is not available in the standard code set',
                          },
                        ),
                        {
                          title: 'OtherFeeType',
                          description:
                            'Other fee type code which is not available in the standard code set',
                        },
                      ),
                    ),
                  },
                  {
                    description:
                      'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                  },
                ),
                {
                  title: 'FeeChargeCap',
                  description:
                    'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                },
              ),
            ),
            FeeChargeDetail: t.Array(
              t.Object(
                {
                  ApplicationFrequency: t.UnionEnum(
                    [
                      'OnClosing',
                      'OnOpening',
                      'ChargingPeriod',
                      'Daily',
                      'PerItem',
                      'Monthly',
                      'OnAnniversary',
                      'Other',
                      'PerHundredPounds',
                      'PerHour',
                      'PerOccurrence',
                      'PerSheet',
                      'PerTransaction',
                      'PerTransactionAmount',
                      'PerTransactionPercentage',
                      'Quarterly',
                      'SixMonthly',
                      'StatementMonthly',
                      'Weekly',
                      'Yearly',
                    ],
                    {
                      title: 'ApplicationFrequency',
                      description: 'How frequently the fee/charge is applied to the account',
                      default: undefined,
                    },
                  ),
                  CalculationFrequency: t.Optional(
                    t.UnionEnum(
                      [
                        'OnClosing',
                        'OnOpening',
                        'ChargingPeriod',
                        'Daily',
                        'PerItem',
                        'Monthly',
                        'OnAnniversary',
                        'Other',
                        'PerHundredPounds',
                        'PerHour',
                        'PerOccurrence',
                        'PerSheet',
                        'PerTransaction',
                        'PerTransactionAmount',
                        'PerTransactionPercentage',
                        'Quarterly',
                        'SixMonthly',
                        'StatementMonthly',
                        'Weekly',
                        'Yearly',
                      ],
                      {
                        title: 'CalculationFrequency',
                        description: 'How frequently the fee/charge is calculated',
                        default: undefined,
                      },
                    ),
                  ),
                  FeeAmount: t.Optional(
                    t.String({
                      pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                      title: 'FeeAmount',
                      description:
                        'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                    }),
                  ),
                  FeeApplicableRange: t.Optional(
                    t.Object(
                      {
                        MaximumAmount: t.Optional(
                          t.String({
                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                            title: 'MaximumAmount',
                            description:
                              'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                          }),
                        ),
                        MaximumRate: t.Optional(
                          t.String({
                            pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                            title: 'MaximumRate',
                            description:
                              'Maximum rate on which fee/charge is applicable(where it is expressed as an rate)',
                          }),
                        ),
                        MinimumAmount: t.Optional(
                          t.String({
                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                            title: 'MinimumAmount',
                            description:
                              'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                          }),
                        ),
                        MinimumRate: t.Optional(
                          t.String({
                            pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                            title: 'MinimumRate',
                            description:
                              'Minimum rate on which fee/charge is applicable(where it is expressed as an rate)',
                          }),
                        ),
                      },
                      {
                        additionalProperties: false,
                        title: 'FeeApplicableRange',
                        description: 'Range or amounts or rates for which the fee/charge applies',
                      },
                    ),
                  ),
                  FeeCategory: t.UnionEnum(['Other', 'Servicing'], {
                    title: 'FeeCategory',
                    description: 'Categorisation of fees and charges into standard categories.',
                    default: undefined,
                  }),
                  FeeChargeCap: t.Optional(
                    t.Array(
                      t.Object(
                        {
                          CappingPeriod: t.Optional(
                            t.UnionEnum(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'], {
                              title: 'CappingPeriod',
                              description:
                                'Period e.g. day, week, month etc. for which the fee/charge is capped',
                              default: undefined,
                            }),
                          ),
                          FeeCapAmount: t.Optional(
                            t.String({
                              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                              title: 'FeeCapAmount',
                              description:
                                'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                            }),
                          ),
                          FeeCapOccurrence: t.Optional(
                            t.Number({
                              format: 'float',
                              title: 'FeeCapOccurrence',
                              description:
                                'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                            }),
                          ),
                          FeeType: t.Array(
                            t.UnionEnum(
                              [
                                'Other',
                                'ServiceCAccountFee',
                                'ServiceCAccountFeeMonthly',
                                'ServiceCAccountFeeQuarterly',
                                'ServiceCFixedTariff',
                                'ServiceCBusiDepAccBreakage',
                                'ServiceCMinimumMonthlyFee',
                                'ServiceCOther',
                              ],
                              {
                                description: 'Fee/charge type which is being capped',
                                default: undefined,
                              },
                            ),
                            {
                              minItems: 1,
                              title: 'FeeType',
                              description: 'Fee/charge type which is being capped',
                            },
                          ),
                          MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                            title: 'MinMaxType',
                            description: 'Min Max type',
                            default: undefined,
                          }),
                          Notes: t.Optional(
                            t.Array(
                              t.String({
                                minLength: 1,
                                maxLength: 2000,
                                description: 'maxLength 2000 text',
                              }),
                              {
                                title: 'Notes',
                                description:
                                  'Free text for adding  extra details for fee charge cap',
                              },
                            ),
                          ),
                          OtherFeeType: t.Optional(
                            t.Array(
                              t.Object(
                                {
                                  Code: t.Optional(
                                    t.String({
                                      pattern: '^\\w{0,4}$',
                                      minLength: 0,
                                      maxLength: 4,
                                      title: 'Code',
                                      description:
                                        'The four letter Mnemonic used within an XML file to identify a code',
                                    }),
                                  ),
                                  Description: t.String({
                                    minLength: 1,
                                    maxLength: 350,
                                    title: 'Description',
                                    description: 'Description to describe the purpose of the code',
                                  }),
                                  Name: t.String({
                                    minLength: 1,
                                    maxLength: 70,
                                    title: 'Name',
                                    description: 'Long name associated with the code',
                                  }),
                                },
                                {
                                  description:
                                    'Other fee type code which is not available in the standard code set',
                                },
                              ),
                              {
                                title: 'OtherFeeType',
                                description:
                                  'Other fee type code which is not available in the standard code set',
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                        },
                      ),
                      {
                        title: 'FeeChargeCap',
                        description:
                          'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                      },
                    ),
                  ),
                  FeeRate: t.Optional(
                    t.String({
                      pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                      title: 'FeeRate',
                      description:
                        'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                    }),
                  ),
                  FeeRateType: t.Optional(
                    t.UnionEnum(['Gross', 'Other'], {
                      title: 'FeeRateType',
                      description:
                        'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                      default: undefined,
                    }),
                  ),
                  FeeType: t.UnionEnum(
                    [
                      'Other',
                      'ServiceCAccountFee',
                      'ServiceCAccountFeeMonthly',
                      'ServiceCAccountFeeQuarterly',
                      'ServiceCFixedTariff',
                      'ServiceCBusiDepAccBreakage',
                      'ServiceCMinimumMonthlyFee',
                      'ServiceCOther',
                    ],
                    { title: 'FeeType', description: 'Fee/Charge Type', default: undefined },
                  ),
                  NegotiableIndicator: t.Optional(
                    t.Boolean({
                      title: 'NegotiableIndicator',
                      description:
                        'Fee/charge which is usually negotiable rather than a fixed amount',
                    }),
                  ),
                  Notes: t.Optional(
                    t.Array(
                      t.String({
                        minLength: 1,
                        maxLength: 2000,
                        description: 'maxLength 2000 text',
                      }),
                      {
                        title: 'Notes',
                        description:
                          'Optional additional notes to supplement the fee/charge details.',
                      },
                    ),
                  ),
                  OtherApplicationFrequency: t.Optional(
                    t.Object(
                      {
                        Code: t.Optional(
                          t.String({
                            pattern: '^\\w{0,4}$',
                            minLength: 0,
                            maxLength: 4,
                            title: 'Code',
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Description: t.String({
                          minLength: 1,
                          maxLength: 350,
                          title: 'Description',
                          description: 'Description to describe the purpose of the code',
                        }),
                        Name: t.String({
                          minLength: 1,
                          maxLength: 70,
                          title: 'Name',
                          description: 'Long name associated with the code',
                        }),
                      },
                      {
                        additionalProperties: false,
                        title: 'OtherApplicationFrequency',
                        description:
                          'Other application frequencies not covered in the standard code list',
                      },
                    ),
                  ),
                  OtherCalculationFrequency: t.Optional(
                    t.Object(
                      {
                        Code: t.Optional(
                          t.String({
                            pattern: '^\\w{0,4}$',
                            minLength: 0,
                            maxLength: 4,
                            title: 'Code',
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Description: t.String({
                          minLength: 1,
                          maxLength: 350,
                          title: 'Description',
                          description: 'Description to describe the purpose of the code',
                        }),
                        Name: t.String({
                          minLength: 1,
                          maxLength: 70,
                          title: 'Name',
                          description: 'Long name associated with the code',
                        }),
                      },
                      {
                        additionalProperties: false,
                        title: 'OtherCalculationFrequency',
                        description:
                          'Other calculation frequency which is not available in standard code set.',
                      },
                    ),
                  ),
                  OtherFeeCategoryType: t.Optional(
                    t.Object(
                      {
                        Code: t.Optional(
                          t.String({
                            pattern: '^\\w{0,4}$',
                            minLength: 0,
                            maxLength: 4,
                            title: 'Code',
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Description: t.String({
                          minLength: 1,
                          maxLength: 350,
                          title: 'Description',
                          description: 'Description to describe the purpose of the code',
                        }),
                        Name: t.String({
                          minLength: 1,
                          maxLength: 70,
                          title: 'Name',
                          description: 'Long name associated with the code',
                        }),
                      },
                      { additionalProperties: false, title: 'OtherFeeCategoryType' },
                    ),
                  ),
                  OtherFeeRateType: t.Optional(
                    t.Object(
                      {
                        Code: t.Optional(
                          t.String({
                            pattern: '^\\w{0,4}$',
                            minLength: 0,
                            maxLength: 4,
                            title: 'Code',
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Description: t.String({
                          minLength: 1,
                          maxLength: 350,
                          title: 'Description',
                          description: 'Description to describe the purpose of the code',
                        }),
                        Name: t.String({
                          minLength: 1,
                          maxLength: 70,
                          title: 'Name',
                          description: 'Long name associated with the code',
                        }),
                      },
                      {
                        additionalProperties: false,
                        title: 'OtherFeeRateType',
                        description:
                          'Other fee rate type which is not available in the standard code set',
                      },
                    ),
                  ),
                  OtherFeeType: t.Optional(
                    t.Object(
                      {
                        Code: t.Optional(
                          t.String({
                            pattern: '^\\w{0,4}$',
                            minLength: 0,
                            maxLength: 4,
                            title: 'Code',
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Description: t.String({
                          minLength: 1,
                          maxLength: 350,
                          title: 'Description',
                          description: 'Description to describe the purpose of the code',
                        }),
                        FeeCategory: t.UnionEnum(['Other', 'Servicing'], {
                          title: 'FeeCategory',
                          description:
                            'Categorisation of fees and charges into standard categories.',
                          default: undefined,
                        }),
                        Name: t.String({
                          minLength: 1,
                          maxLength: 70,
                          title: 'Name',
                          description: 'Long name associated with the code',
                        }),
                      },
                      {
                        additionalProperties: false,
                        title: 'OtherFeeType',
                        description:
                          'Other Fee/charge type which is not available in the standard code set',
                      },
                    ),
                  ),
                },
                { description: 'Other fees/charges details' },
              ),
              { minItems: 1, title: 'FeeChargeDetail', description: 'Other fees/charges details' },
            ),
            OtherTariffType: t.Optional(
              t.Object(
                {
                  Code: t.Optional(
                    t.String({
                      pattern: '^\\w{0,4}$',
                      minLength: 0,
                      maxLength: 4,
                      title: 'Code',
                      description:
                        'The four letter Mnemonic used within an XML file to identify a code',
                    }),
                  ),
                  Description: t.String({
                    minLength: 1,
                    maxLength: 350,
                    title: 'Description',
                    description: 'Description to describe the purpose of the code',
                  }),
                  Name: t.String({
                    minLength: 1,
                    maxLength: 70,
                    title: 'Name',
                    description: 'Long name associated with the code',
                  }),
                },
                {
                  additionalProperties: false,
                  title: 'OtherTariffType',
                  description: 'Other tariff type which is not in the standard list.',
                },
              ),
            ),
            TariffName: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 350,
                title: 'TariffName',
                description: 'Name of the tariff',
              }),
            ),
            TariffType: t.Optional(
              t.UnionEnum(['Electronic', 'Mixed', 'Other'], {
                title: 'TariffType',
                description: 'TariffType which defines the fee and charges.',
                default: undefined,
              }),
            ),
          },
          {
            description:
              'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
          },
        ),
        {
          title: 'OtherFeesCharges',
          description:
            'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
        },
      ),
    ),
    Overdraft: t.Optional(
      t.Object(
        {
          Notes: t.Optional(
            t.Array(
              t.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
              { title: 'Notes', description: 'Associated Notes about the overdraft rates' },
            ),
          ),
          OverdraftTierBandSet: t.Array(
            t.Object(
              {
                AuthorisedIndicator: t.Optional(
                  t.Boolean({
                    title: 'AuthorisedIndicator',
                    description: 'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                  }),
                ),
                BufferAmount: t.Optional(
                  t.String({
                    pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                    title: 'BufferAmount',
                    description:
                      'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                  }),
                ),
                Identification: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 35,
                    title: 'Identification',
                    description:
                      'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                  }),
                ),
                Notes: t.Optional(
                  t.Array(
                    t.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
                    {
                      title: 'Notes',
                      description:
                        'Optional additional notes to supplement the overdraft Tier Band Set details',
                    },
                  ),
                ),
                OverdraftFeesCharges: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        OverdraftFeeChargeCap: t.Optional(
                          t.Array(
                            t.Object(
                              {
                                CappingPeriod: t.Optional(
                                  t.UnionEnum(
                                    ['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'],
                                    {
                                      title: 'CappingPeriod',
                                      description:
                                        'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                      default: undefined,
                                    },
                                  ),
                                ),
                                FeeCapAmount: t.Optional(
                                  t.String({
                                    pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                    title: 'FeeCapAmount',
                                    description: 'Cap amount charged for a fee/charge',
                                  }),
                                ),
                                FeeCapOccurrence: t.Optional(
                                  t.Number({
                                    format: 'float',
                                    title: 'FeeCapOccurrence',
                                    description:
                                      'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                  }),
                                ),
                                FeeType: t.Array(
                                  t.UnionEnum(
                                    [
                                      'ArrangedOverdraft',
                                      'AnnualReview',
                                      'EmergencyBorrowing',
                                      'BorrowingItem',
                                      'OverdraftRenewal',
                                      'OverdraftSetup',
                                      'Surcharge',
                                      'TempOverdraft',
                                      'UnauthorisedBorrowing',
                                      'UnauthorisedPaidTrans',
                                      'Other',
                                      'UnauthorisedUnpaidTrans',
                                    ],
                                    { description: 'Overdraft fee type', default: undefined },
                                  ),
                                  {
                                    minItems: 1,
                                    title: 'FeeType',
                                    description: 'Fee/charge type which is being capped',
                                  },
                                ),
                                MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                                  title: 'MinMaxType',
                                  description: 'Min Max type',
                                  default: undefined,
                                }),
                                Notes: t.Optional(
                                  t.Array(
                                    t.String({
                                      minLength: 1,
                                      maxLength: 2000,
                                      description: 'maxLength 2000 text',
                                    }),
                                    {
                                      title: 'Notes',
                                      description: 'Notes related to Overdraft fee charge cap',
                                    },
                                  ),
                                ),
                                OtherFeeType: t.Optional(
                                  t.Array(
                                    t.Object(
                                      {
                                        Code: t.Optional(
                                          t.String({
                                            pattern: '^\\w{0,4}$',
                                            minLength: 0,
                                            maxLength: 4,
                                            title: 'Code',
                                            description:
                                              'The four letter Mnemonic used within an XML file to identify a code',
                                          }),
                                        ),
                                        Description: t.String({
                                          minLength: 1,
                                          maxLength: 350,
                                          title: 'Description',
                                          description:
                                            'Description to describe the purpose of the code',
                                        }),
                                        Name: t.String({
                                          minLength: 1,
                                          maxLength: 70,
                                          title: 'Name',
                                          description: 'Long name associated with the code',
                                        }),
                                      },
                                      {
                                        description:
                                          'Other fee type code which is not available in the standard code set',
                                      },
                                    ),
                                    {
                                      title: 'OtherFeeType',
                                      description:
                                        'Other fee type code which is not available in the standard code set',
                                    },
                                  ),
                                ),
                              },
                              {
                                description:
                                  'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                              },
                            ),
                            {
                              title: 'OverdraftFeeChargeCap',
                              description:
                                'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                            },
                          ),
                        ),
                        OverdraftFeeChargeDetail: t.Array(
                          t.Object(
                            {
                              ApplicationFrequency: t.UnionEnum(
                                [
                                  'OnClosing',
                                  'OnOpening',
                                  'ChargingPeriod',
                                  'Daily',
                                  'PerItem',
                                  'Monthly',
                                  'OnAnniversary',
                                  'Other',
                                  'PerHundredPounds',
                                  'PerHour',
                                  'PerOccurrence',
                                  'PerSheet',
                                  'PerTransaction',
                                  'PerTransactionAmount',
                                  'PerTransactionPercentage',
                                  'Quarterly',
                                  'SixMonthly',
                                  'StatementMonthly',
                                  'Weekly',
                                  'Yearly',
                                ],
                                {
                                  title: 'ApplicationFrequency',
                                  description:
                                    'Frequency at which the overdraft charge is applied to the account',
                                  default: undefined,
                                },
                              ),
                              CalculationFrequency: t.Optional(
                                t.UnionEnum(
                                  [
                                    'OnClosing',
                                    'OnOpening',
                                    'ChargingPeriod',
                                    'Daily',
                                    'PerItem',
                                    'Monthly',
                                    'OnAnniversary',
                                    'Other',
                                    'PerHundredPounds',
                                    'PerHour',
                                    'PerOccurrence',
                                    'PerSheet',
                                    'PerTransaction',
                                    'PerTransactionAmount',
                                    'PerTransactionPercentage',
                                    'Quarterly',
                                    'SixMonthly',
                                    'StatementMonthly',
                                    'Weekly',
                                    'Yearly',
                                  ],
                                  {
                                    title: 'CalculationFrequency',
                                    description:
                                      'How often is the overdraft fee/charge calculated for the account.',
                                    default: undefined,
                                  },
                                ),
                              ),
                              FeeAmount: t.Optional(
                                t.String({
                                  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                  title: 'FeeAmount',
                                  description:
                                    'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                }),
                              ),
                              FeeRate: t.Optional(
                                t.String({
                                  pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                  title: 'FeeRate',
                                  description:
                                    'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                }),
                              ),
                              FeeRateType: t.Optional(
                                t.UnionEnum(['Gross', 'Other'], {
                                  title: 'FeeRateType',
                                  description:
                                    'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                  default: undefined,
                                }),
                              ),
                              FeeType: t.UnionEnum(
                                [
                                  'ArrangedOverdraft',
                                  'AnnualReview',
                                  'EmergencyBorrowing',
                                  'BorrowingItem',
                                  'OverdraftRenewal',
                                  'OverdraftSetup',
                                  'Surcharge',
                                  'TempOverdraft',
                                  'UnauthorisedBorrowing',
                                  'UnauthorisedPaidTrans',
                                  'Other',
                                  'UnauthorisedUnpaidTrans',
                                ],
                                {
                                  title: 'FeeType',
                                  description: 'Overdraft fee type',
                                  default: undefined,
                                },
                              ),
                              IncrementalBorrowingAmount: t.Optional(
                                t.String({
                                  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                  title: 'IncrementalBorrowingAmount',
                                  description:
                                    'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                }),
                              ),
                              NegotiableIndicator: t.Optional(
                                t.Boolean({
                                  title: 'NegotiableIndicator',
                                  description: 'Indicates whether fee and charges are negotiable',
                                }),
                              ),
                              Notes: t.Optional(
                                t.Array(
                                  t.String({
                                    minLength: 1,
                                    maxLength: 2000,
                                    description: 'maxLength 2000 text',
                                  }),
                                  {
                                    title: 'Notes',
                                    description:
                                      'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                  },
                                ),
                              ),
                              OtherApplicationFrequency: t.Optional(
                                t.Object(
                                  {
                                    Code: t.Optional(
                                      t.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        title: 'Code',
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Description: t.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      title: 'Description',
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                    Name: t.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      title: 'Name',
                                      description: 'Long name associated with the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    title: 'OtherApplicationFrequency',
                                    description:
                                      'Other application frequencies that are not available in the standard code list',
                                  },
                                ),
                              ),
                              OtherCalculationFrequency: t.Optional(
                                t.Object(
                                  {
                                    Code: t.Optional(
                                      t.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        title: 'Code',
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Description: t.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      title: 'Description',
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                    Name: t.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      title: 'Name',
                                      description: 'Long name associated with the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    title: 'OtherCalculationFrequency',
                                    description:
                                      'Other calculation frequency which is not available in the standard code set.',
                                  },
                                ),
                              ),
                              OtherFeeRateType: t.Optional(
                                t.Object(
                                  {
                                    Code: t.Optional(
                                      t.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        title: 'Code',
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Description: t.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      title: 'Description',
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                    Name: t.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      title: 'Name',
                                      description: 'Long name associated with the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    title: 'OtherFeeRateType',
                                    description:
                                      'Other fee rate type code which is not available in the standard code set',
                                  },
                                ),
                              ),
                              OtherFeeType: t.Optional(
                                t.Object(
                                  {
                                    Code: t.Optional(
                                      t.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        title: 'Code',
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Description: t.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      title: 'Description',
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                    Name: t.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      title: 'Name',
                                      description: 'Long name associated with the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    title: 'OtherFeeType',
                                    description:
                                      'Other Fee type which is not available in the standard code set',
                                  },
                                ),
                              ),
                              OverdraftControlIndicator: t.Optional(
                                t.Boolean({
                                  title: 'OverdraftControlIndicator',
                                  description:
                                    "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                }),
                              ),
                              OverdraftFeeChargeCap: t.Optional(
                                t.Array(
                                  t.Object(
                                    {
                                      CappingPeriod: t.Optional(
                                        t.UnionEnum(
                                          ['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'],
                                          {
                                            title: 'CappingPeriod',
                                            description:
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                            default: undefined,
                                          },
                                        ),
                                      ),
                                      FeeCapAmount: t.Optional(
                                        t.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          title: 'FeeCapAmount',
                                          description: 'Cap amount charged for a fee/charge',
                                        }),
                                      ),
                                      FeeCapOccurrence: t.Optional(
                                        t.Number({
                                          format: 'float',
                                          title: 'FeeCapOccurrence',
                                          description:
                                            'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                        }),
                                      ),
                                      FeeType: t.Array(
                                        t.UnionEnum(
                                          [
                                            'ArrangedOverdraft',
                                            'AnnualReview',
                                            'EmergencyBorrowing',
                                            'BorrowingItem',
                                            'OverdraftRenewal',
                                            'OverdraftSetup',
                                            'Surcharge',
                                            'TempOverdraft',
                                            'UnauthorisedBorrowing',
                                            'UnauthorisedPaidTrans',
                                            'Other',
                                            'UnauthorisedUnpaidTrans',
                                          ],
                                          { description: 'Overdraft fee type', default: undefined },
                                        ),
                                        {
                                          minItems: 1,
                                          title: 'FeeType',
                                          description: 'Fee/charge type which is being capped',
                                        },
                                      ),
                                      MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                                        title: 'MinMaxType',
                                        description: 'Min Max type',
                                        default: undefined,
                                      }),
                                      Notes: t.Optional(
                                        t.Array(
                                          t.String({
                                            minLength: 1,
                                            maxLength: 2000,
                                            description: 'maxLength 2000 text',
                                          }),
                                          {
                                            title: 'Notes',
                                            description:
                                              'Notes related to Overdraft fee charge cap',
                                          },
                                        ),
                                      ),
                                      OtherFeeType: t.Optional(
                                        t.Array(
                                          t.Object(
                                            {
                                              Code: t.Optional(
                                                t.String({
                                                  pattern: '^\\w{0,4}$',
                                                  minLength: 0,
                                                  maxLength: 4,
                                                  title: 'Code',
                                                  description:
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                }),
                                              ),
                                              Description: t.String({
                                                minLength: 1,
                                                maxLength: 350,
                                                title: 'Description',
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                              Name: t.String({
                                                minLength: 1,
                                                maxLength: 70,
                                                title: 'Name',
                                                description: 'Long name associated with the code',
                                              }),
                                            },
                                            {
                                              description:
                                                'Other fee type code which is not available in the standard code set',
                                            },
                                          ),
                                          {
                                            title: 'OtherFeeType',
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      description:
                                        'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                    },
                                  ),
                                  {
                                    title: 'OverdraftFeeChargeCap',
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                  },
                                ),
                              ),
                            },
                            { description: 'Details about the fees/charges' },
                          ),
                          {
                            minItems: 1,
                            title: 'OverdraftFeeChargeDetail',
                            description: 'Details about the fees/charges',
                          },
                        ),
                      },
                      { description: 'Overdraft fees and charges details' },
                    ),
                    {
                      title: 'OverdraftFeesCharges',
                      description: 'Overdraft fees and charges details',
                    },
                  ),
                ),
                OverdraftTierBand: t.Array(
                  t.Object(
                    {
                      AgreementLengthMax: t.Optional(
                        t.Number({
                          format: 'float',
                          title: 'AgreementLengthMax',
                          description:
                            'Specifies the maximum length of a band for a fixed overdraft agreement',
                        }),
                      ),
                      AgreementLengthMin: t.Optional(
                        t.Number({
                          format: 'float',
                          title: 'AgreementLengthMin',
                          description:
                            'Specifies the minimum length of a band for a fixed overdraft agreement',
                        }),
                      ),
                      AgreementPeriod: t.Optional(
                        t.UnionEnum(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'], {
                          title: 'AgreementPeriod',
                          description: 'Specifies the period of a fixed length overdraft agreement',
                          default: undefined,
                        }),
                      ),
                      BankGuaranteedIndicator: t.Optional(
                        t.Boolean({
                          title: 'BankGuaranteedIndicator',
                          description:
                            'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                        }),
                      ),
                      EAR: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'EAR',
                          description:
                            'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                        }),
                      ),
                      Identification: t.Optional(
                        t.String({
                          minLength: 1,
                          maxLength: 35,
                          title: 'Identification',
                          description:
                            'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                        }),
                      ),
                      Notes: t.Optional(
                        t.Array(
                          t.String({
                            minLength: 1,
                            maxLength: 2000,
                            description: 'maxLength 2000 text',
                          }),
                          {
                            title: 'Notes',
                            description:
                              'Optional additional notes to supplement the Tier/band details',
                          },
                        ),
                      ),
                      OverdraftFeesCharges: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              OverdraftFeeChargeCap: t.Optional(
                                t.Array(
                                  t.Object(
                                    {
                                      CappingPeriod: t.Optional(
                                        t.UnionEnum(
                                          ['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'],
                                          {
                                            title: 'CappingPeriod',
                                            description:
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                            default: undefined,
                                          },
                                        ),
                                      ),
                                      FeeCapAmount: t.Optional(
                                        t.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          title: 'FeeCapAmount',
                                          description: 'Cap amount charged for a fee/charge',
                                        }),
                                      ),
                                      FeeCapOccurrence: t.Optional(
                                        t.Number({
                                          format: 'float',
                                          title: 'FeeCapOccurrence',
                                          description:
                                            'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                        }),
                                      ),
                                      FeeType: t.Array(
                                        t.UnionEnum(
                                          [
                                            'ArrangedOverdraft',
                                            'AnnualReview',
                                            'EmergencyBorrowing',
                                            'BorrowingItem',
                                            'OverdraftRenewal',
                                            'OverdraftSetup',
                                            'Surcharge',
                                            'TempOverdraft',
                                            'UnauthorisedBorrowing',
                                            'UnauthorisedPaidTrans',
                                            'Other',
                                            'UnauthorisedUnpaidTrans',
                                          ],
                                          { description: 'Overdraft fee type', default: undefined },
                                        ),
                                        {
                                          minItems: 1,
                                          title: 'FeeType',
                                          description: 'Fee/charge type which is being capped',
                                        },
                                      ),
                                      MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                                        title: 'MinMaxType',
                                        description: 'Min Max type',
                                        default: undefined,
                                      }),
                                      Notes: t.Optional(
                                        t.Array(
                                          t.String({
                                            minLength: 1,
                                            maxLength: 2000,
                                            description: 'maxLength 2000 text',
                                          }),
                                          {
                                            title: 'Notes',
                                            description:
                                              'Notes related to Overdraft fee charge cap',
                                          },
                                        ),
                                      ),
                                      OtherFeeType: t.Optional(
                                        t.Array(
                                          t.Object(
                                            {
                                              Code: t.Optional(
                                                t.String({
                                                  pattern: '^\\w{0,4}$',
                                                  minLength: 0,
                                                  maxLength: 4,
                                                  title: 'Code',
                                                  description:
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                }),
                                              ),
                                              Description: t.String({
                                                minLength: 1,
                                                maxLength: 350,
                                                title: 'Description',
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                              Name: t.String({
                                                minLength: 1,
                                                maxLength: 70,
                                                title: 'Name',
                                                description: 'Long name associated with the code',
                                              }),
                                            },
                                            {
                                              description:
                                                'Other fee type code which is not available in the standard code set',
                                            },
                                          ),
                                          {
                                            title: 'OtherFeeType',
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      description:
                                        'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                    },
                                  ),
                                  {
                                    title: 'OverdraftFeeChargeCap',
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                  },
                                ),
                              ),
                              OverdraftFeeChargeDetail: t.Array(
                                t.Object(
                                  {
                                    ApplicationFrequency: t.UnionEnum(
                                      [
                                        'OnClosing',
                                        'OnOpening',
                                        'ChargingPeriod',
                                        'Daily',
                                        'PerItem',
                                        'Monthly',
                                        'OnAnniversary',
                                        'Other',
                                        'PerHundredPounds',
                                        'PerHour',
                                        'PerOccurrence',
                                        'PerSheet',
                                        'PerTransaction',
                                        'PerTransactionAmount',
                                        'PerTransactionPercentage',
                                        'Quarterly',
                                        'SixMonthly',
                                        'StatementMonthly',
                                        'Weekly',
                                        'Yearly',
                                      ],
                                      {
                                        title: 'ApplicationFrequency',
                                        description:
                                          'Frequency at which the overdraft charge is applied to the account',
                                        default: undefined,
                                      },
                                    ),
                                    CalculationFrequency: t.Optional(
                                      t.UnionEnum(
                                        [
                                          'OnClosing',
                                          'OnOpening',
                                          'ChargingPeriod',
                                          'Daily',
                                          'PerItem',
                                          'Monthly',
                                          'OnAnniversary',
                                          'Other',
                                          'PerHundredPounds',
                                          'PerHour',
                                          'PerOccurrence',
                                          'PerSheet',
                                          'PerTransaction',
                                          'PerTransactionAmount',
                                          'PerTransactionPercentage',
                                          'Quarterly',
                                          'SixMonthly',
                                          'StatementMonthly',
                                          'Weekly',
                                          'Yearly',
                                        ],
                                        {
                                          title: 'CalculationFrequency',
                                          description:
                                            'How often is the overdraft fee/charge calculated for the account.',
                                          default: undefined,
                                        },
                                      ),
                                    ),
                                    FeeAmount: t.Optional(
                                      t.String({
                                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                        title: 'FeeAmount',
                                        description:
                                          'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                      }),
                                    ),
                                    FeeRate: t.Optional(
                                      t.String({
                                        pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                        title: 'FeeRate',
                                        description:
                                          'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                      }),
                                    ),
                                    FeeRateType: t.Optional(
                                      t.UnionEnum(['Gross', 'Other'], {
                                        title: 'FeeRateType',
                                        description:
                                          'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                        default: undefined,
                                      }),
                                    ),
                                    FeeType: t.UnionEnum(
                                      [
                                        'ArrangedOverdraft',
                                        'AnnualReview',
                                        'EmergencyBorrowing',
                                        'BorrowingItem',
                                        'OverdraftRenewal',
                                        'OverdraftSetup',
                                        'Surcharge',
                                        'TempOverdraft',
                                        'UnauthorisedBorrowing',
                                        'UnauthorisedPaidTrans',
                                        'Other',
                                        'UnauthorisedUnpaidTrans',
                                      ],
                                      {
                                        title: 'FeeType',
                                        description: 'Overdraft fee type',
                                        default: undefined,
                                      },
                                    ),
                                    IncrementalBorrowingAmount: t.Optional(
                                      t.String({
                                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                        title: 'IncrementalBorrowingAmount',
                                        description:
                                          'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                      }),
                                    ),
                                    NegotiableIndicator: t.Optional(
                                      t.Boolean({
                                        title: 'NegotiableIndicator',
                                        description:
                                          'Indicates whether fee and charges are negotiable',
                                      }),
                                    ),
                                    Notes: t.Optional(
                                      t.Array(
                                        t.String({
                                          minLength: 1,
                                          maxLength: 2000,
                                          description: 'maxLength 2000 text',
                                        }),
                                        {
                                          title: 'Notes',
                                          description:
                                            'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                        },
                                      ),
                                    ),
                                    OtherApplicationFrequency: t.Optional(
                                      t.Object(
                                        {
                                          Code: t.Optional(
                                            t.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              title: 'Code',
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Description: t.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            title: 'Description',
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                          Name: t.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            title: 'Name',
                                            description: 'Long name associated with the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          title: 'OtherApplicationFrequency',
                                          description:
                                            'Other application frequencies that are not available in the standard code list',
                                        },
                                      ),
                                    ),
                                    OtherCalculationFrequency: t.Optional(
                                      t.Object(
                                        {
                                          Code: t.Optional(
                                            t.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              title: 'Code',
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Description: t.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            title: 'Description',
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                          Name: t.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            title: 'Name',
                                            description: 'Long name associated with the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          title: 'OtherCalculationFrequency',
                                          description:
                                            'Other calculation frequency which is not available in the standard code set.',
                                        },
                                      ),
                                    ),
                                    OtherFeeRateType: t.Optional(
                                      t.Object(
                                        {
                                          Code: t.Optional(
                                            t.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              title: 'Code',
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Description: t.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            title: 'Description',
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                          Name: t.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            title: 'Name',
                                            description: 'Long name associated with the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          title: 'OtherFeeRateType',
                                          description:
                                            'Other fee rate type code which is not available in the standard code set',
                                        },
                                      ),
                                    ),
                                    OtherFeeType: t.Optional(
                                      t.Object(
                                        {
                                          Code: t.Optional(
                                            t.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              title: 'Code',
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Description: t.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            title: 'Description',
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                          Name: t.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            title: 'Name',
                                            description: 'Long name associated with the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          title: 'OtherFeeType',
                                          description:
                                            'Other Fee type which is not available in the standard code set',
                                        },
                                      ),
                                    ),
                                    OverdraftControlIndicator: t.Optional(
                                      t.Boolean({
                                        title: 'OverdraftControlIndicator',
                                        description:
                                          "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                      }),
                                    ),
                                    OverdraftFeeChargeCap: t.Optional(
                                      t.Array(
                                        t.Object(
                                          {
                                            CappingPeriod: t.Optional(
                                              t.UnionEnum(
                                                [
                                                  'Day',
                                                  'Half Year',
                                                  'Month',
                                                  'Quarter',
                                                  'Week',
                                                  'Year',
                                                ],
                                                {
                                                  title: 'CappingPeriod',
                                                  description:
                                                    'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                                  default: undefined,
                                                },
                                              ),
                                            ),
                                            FeeCapAmount: t.Optional(
                                              t.String({
                                                pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                                title: 'FeeCapAmount',
                                                description: 'Cap amount charged for a fee/charge',
                                              }),
                                            ),
                                            FeeCapOccurrence: t.Optional(
                                              t.Number({
                                                format: 'float',
                                                title: 'FeeCapOccurrence',
                                                description:
                                                  'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                              }),
                                            ),
                                            FeeType: t.Array(
                                              t.UnionEnum(
                                                [
                                                  'ArrangedOverdraft',
                                                  'AnnualReview',
                                                  'EmergencyBorrowing',
                                                  'BorrowingItem',
                                                  'OverdraftRenewal',
                                                  'OverdraftSetup',
                                                  'Surcharge',
                                                  'TempOverdraft',
                                                  'UnauthorisedBorrowing',
                                                  'UnauthorisedPaidTrans',
                                                  'Other',
                                                  'UnauthorisedUnpaidTrans',
                                                ],
                                                {
                                                  description: 'Overdraft fee type',
                                                  default: undefined,
                                                },
                                              ),
                                              {
                                                minItems: 1,
                                                title: 'FeeType',
                                                description:
                                                  'Fee/charge type which is being capped',
                                              },
                                            ),
                                            MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                                              title: 'MinMaxType',
                                              description: 'Min Max type',
                                              default: undefined,
                                            }),
                                            Notes: t.Optional(
                                              t.Array(
                                                t.String({
                                                  minLength: 1,
                                                  maxLength: 2000,
                                                  description: 'maxLength 2000 text',
                                                }),
                                                {
                                                  title: 'Notes',
                                                  description:
                                                    'Notes related to Overdraft fee charge cap',
                                                },
                                              ),
                                            ),
                                            OtherFeeType: t.Optional(
                                              t.Array(
                                                t.Object(
                                                  {
                                                    Code: t.Optional(
                                                      t.String({
                                                        pattern: '^\\w{0,4}$',
                                                        minLength: 0,
                                                        maxLength: 4,
                                                        title: 'Code',
                                                        description:
                                                          'The four letter Mnemonic used within an XML file to identify a code',
                                                      }),
                                                    ),
                                                    Description: t.String({
                                                      minLength: 1,
                                                      maxLength: 350,
                                                      title: 'Description',
                                                      description:
                                                        'Description to describe the purpose of the code',
                                                    }),
                                                    Name: t.String({
                                                      minLength: 1,
                                                      maxLength: 70,
                                                      title: 'Name',
                                                      description:
                                                        'Long name associated with the code',
                                                    }),
                                                  },
                                                  {
                                                    description:
                                                      'Other fee type code which is not available in the standard code set',
                                                  },
                                                ),
                                                {
                                                  title: 'OtherFeeType',
                                                  description:
                                                    'Other fee type code which is not available in the standard code set',
                                                },
                                              ),
                                            ),
                                          },
                                          {
                                            description:
                                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                          },
                                        ),
                                        {
                                          title: 'OverdraftFeeChargeCap',
                                          description:
                                            'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                        },
                                      ),
                                    ),
                                  },
                                  { description: 'Details about the fees/charges' },
                                ),
                                {
                                  minItems: 1,
                                  title: 'OverdraftFeeChargeDetail',
                                  description: 'Details about the fees/charges',
                                },
                              ),
                            },
                            { description: 'Overdraft fees and charges' },
                          ),
                          {
                            title: 'OverdraftFeesCharges',
                            description: 'Overdraft fees and charges',
                          },
                        ),
                      ),
                      OverdraftInterestChargingCoverage: t.Optional(
                        t.UnionEnum(['Banded', 'Tiered', 'Whole'], {
                          title: 'OverdraftInterestChargingCoverage',
                          description:
                            'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is £2k and the interest tiers are:- 0-£500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the ‘Whole’ of the account balance,  and in the 2nd that it is ‘Tiered’.',
                          default: undefined,
                        }),
                      ),
                      RepresentativeAPR: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'RepresentativeAPR',
                          description:
                            'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                        }),
                      ),
                      TierValueMax: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'TierValueMax',
                          description: 'Maximum value of Overdraft Tier/Band',
                        }),
                      ),
                      TierValueMin: t.String({
                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                        title: 'TierValueMin',
                        description: 'Minimum value of Overdraft Tier/Band',
                      }),
                    },
                    { description: 'Provides overdraft details for a specific tier or band' },
                  ),
                  {
                    minItems: 1,
                    title: 'OverdraftTierBand',
                    description: 'Provides overdraft details for a specific tier or band',
                  },
                ),
                OverdraftType: t.Optional(
                  t.UnionEnum(['Committed', 'OnDemand'], {
                    title: 'OverdraftType',
                    description:
                      "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                    default: undefined,
                  }),
                ),
                TierBandMethod: t.UnionEnum(['Banded', 'Tiered', 'Whole'], {
                  title: 'TierBandMethod',
                  description:
                    "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                  default: undefined,
                }),
              },
              { description: 'Tier band set details' },
            ),
            { minItems: 1, title: 'OverdraftTierBandSet', description: 'Tier band set details' },
          ),
        },
        { additionalProperties: false, title: 'Overdraft', description: 'Borrowing details' },
      ),
    ),
    ProductDetails: t.Optional(
      t.Object(
        {
          FeeFreeLength: t.Optional(
            t.Number({
              format: 'float',
              title: 'FeeFreeLength',
              description: 'The length/duration of the fee free period',
            }),
          ),
          FeeFreeLengthPeriod: t.Optional(
            t.UnionEnum(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'], {
              title: 'FeeFreeLengthPeriod',
              description:
                'The unit of period (days, weeks, months etc.) of the promotional length',
              default: undefined,
            }),
          ),
          Notes: t.Optional(
            t.Array(
              t.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
              {
                title: 'Notes',
                description: 'Optional additional notes to supplement the Core product details',
              },
            ),
          ),
          Segment: t.Optional(
            t.Array(
              t.UnionEnum(
                [
                  'ClientAccount',
                  'Standard',
                  'NonCommercialChaitiesClbSoc',
                  'NonCommercialPublicAuthGovt',
                  'Religious',
                  'SectorSpecific',
                  'Startup',
                  'Switcher',
                ],
                {
                  description:
                    'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
                  default: undefined,
                },
              ),
              {
                title: 'Segment',
                description:
                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
              },
            ),
          ),
        },
        { additionalProperties: false, title: 'ProductDetails' },
      ),
    ),
  },
  { additionalProperties: false, title: 'BCA' },
)

export const OBBalanceType1CodeSchema = t.UnionEnum(
  [
    'ClosingAvailable',
    'ClosingBooked',
    'ClosingCleared',
    'Expected',
    'ForwardAvailable',
    'Information',
    'InterimAvailable',
    'InterimBooked',
    'InterimCleared',
    'OpeningAvailable',
    'OpeningBooked',
    'OpeningCleared',
    'PreviouslyClosedBooked',
  ],
  { description: 'Balance type, in a coded form.', default: undefined },
)

export const OBBankTransactionCodeStructure1Schema = t.Object(
  {
    Code: t.String({ description: 'Specifies the family within a domain.' }),
    SubCode: t.String({
      description: 'Specifies the sub-product family within a specific family.',
    }),
  },
  {
    description:
      'Set of elements used to fully identify the type of underlying transaction resulting in an entry.',
  },
)

export const OBBeneficiaryType1CodeSchema = t.UnionEnum(['Trusted', 'Ordinary'], {
  description: 'Specifies the Beneficiary Type.',
  default: undefined,
})

export const OBCashAccount50Schema = t.Object(
  {
    Identification: Identification0Schema,
    Name: t.Optional(Name0Schema),
    SchemeName: OBExternalAccountIdentification4CodeSchema,
    SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
  },
  { description: 'Provides the details to identify the beneficiary account.' },
)

export const PostCodeSchema = t.String({
  minLength: 1,
  maxLength: 16,
  description:
    'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
})

export const StreetNameSchema = t.String({
  minLength: 1,
  maxLength: 70,
  description: 'Name of a street or thoroughfare.',
})

export const TownNameSchema = t.String({
  minLength: 1,
  maxLength: 35,
  description: 'Name of a built-up area, with defined boundaries, and a local government.',
})

export const OBPostalAddress6Schema = t.Object(
  {
    AddressLine: t.Optional(
      t.Array(
        t.String({
          minLength: 1,
          maxLength: 70,
          description:
            'Information that locates and identifies a specific address, as defined by postal services, presented in free format text.',
        }),
        { minItems: 0, maxItems: 7 },
      ),
    ),
    AddressType: t.Optional(OBAddressTypeCodeSchema),
    BuildingNumber: t.Optional(BuildingNumberSchema),
    Country: t.Optional(
      t.String({ pattern: '^[A-Z]{2,2}$', description: 'Nation with its own government.' }),
    ),
    CountrySubDivision: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description: 'Identifies a subdivision of a country such as state, region, county.',
      }),
    ),
    Department: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 70,
        description: 'Identification of a division of a large organisation or building.',
      }),
    ),
    PostCode: t.Optional(PostCodeSchema),
    StreetName: t.Optional(StreetNameSchema),
    SubDepartment: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 70,
        description: 'Identification of a sub-division of a large organisation or building.',
      }),
    ),
    TownName: t.Optional(TownNameSchema),
  },
  {
    description:
      'Information that locates and identifies a specific address, as defined by postal services.',
  },
)

export const OBBranchAndFinancialInstitutionIdentification60Schema = t.Object(
  {
    Identification: t.Optional(Identification1Schema),
    Name: t.Optional(Name1Schema),
    PostalAddress: t.Optional(OBPostalAddress6Schema),
    SchemeName: t.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
  },
  {
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
  },
)

export const ReferenceSchema = t.String({
  minLength: 1,
  maxLength: 35,
  description:
    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
})

export const OBSupplementaryData1Schema = t.Object(
  {},
  {
    description:
      'Additional information that can not be captured in the structured fields and/or any other specific block.',
  },
)

export const OBBeneficiary5Schema = t.Object(
  {
    AccountId: t.Optional(AccountIdSchema),
    BeneficiaryId: t.Optional(BeneficiaryIdSchema),
    BeneficiaryType: t.Optional(OBBeneficiaryType1CodeSchema),
    CreditorAccount: t.Optional(OBCashAccount50Schema),
    CreditorAgent: t.Optional(OBBranchAndFinancialInstitutionIdentification60Schema),
    Reference: t.Optional(ReferenceSchema),
    SupplementaryData: t.Optional(OBSupplementaryData1Schema),
  },
  { additionalProperties: false },
)

export const OBBeneficiary5BasicSchema = t.Object(
  {
    AccountId: t.Optional(AccountIdSchema),
    BeneficiaryId: t.Optional(BeneficiaryIdSchema),
    BeneficiaryType: t.Optional(OBBeneficiaryType1CodeSchema),
    Reference: t.Optional(ReferenceSchema),
    SupplementaryData: t.Optional(OBSupplementaryData1Schema),
  },
  { additionalProperties: false },
)

export const OBBeneficiary5DetailSchema = t.Object(
  {
    AccountId: t.Optional(AccountIdSchema),
    BeneficiaryId: t.Optional(BeneficiaryIdSchema),
    BeneficiaryType: t.Optional(OBBeneficiaryType1CodeSchema),
    CreditorAccount: OBCashAccount50Schema,
    CreditorAgent: t.Optional(OBBranchAndFinancialInstitutionIdentification60Schema),
    Reference: t.Optional(ReferenceSchema),
    SupplementaryData: t.Optional(OBSupplementaryData1Schema),
  },
  { additionalProperties: false },
)

export const OBBranchAndFinancialInstitutionIdentification51Schema = t.Object(
  {
    Identification: Identification1Schema,
    SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
  },
  {
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
  },
)

export const OBBranchAndFinancialInstitutionIdentification61Schema = t.Object(
  {
    Identification: t.Optional(Identification2Schema),
    Name: t.Optional(Name1Schema),
    PostalAddress: t.Optional(OBPostalAddress6Schema),
    SchemeName: t.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
  },
  { description: 'Financial institution servicing an account for the creditor.' },
)

export const OBBranchAndFinancialInstitutionIdentification62Schema = t.Object(
  {
    Identification: t.Optional(Identification2Schema),
    Name: t.Optional(Name1Schema),
    PostalAddress: t.Optional(OBPostalAddress6Schema),
    SchemeName: t.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
  },
  { description: 'Financial institution servicing an account for the debtor.' },
)

export const OBCashAccount51Schema = t.Object(
  {
    Identification: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'Beneficiary account identification.',
    }),
    Name: t.Optional(Name0Schema),
    SchemeName: OBExternalAccountIdentification4CodeSchema,
    SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
  },
  { description: 'Provides the details to identify the beneficiary account.' },
)

export const OBCashAccount60Schema = t.Object(
  {
    Identification: t.Optional(Identification0Schema),
    Name: t.Optional(Name0Schema),
    SchemeName: t.Optional(OBExternalAccountIdentification4CodeSchema),
    SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
  },
  {
    description:
      'Unambiguous identification of the account of the creditor, in the case of a debit transaction.',
  },
)

export const OBCashAccount61Schema = t.Object(
  {
    Identification: t.Optional(Identification0Schema),
    Name: t.Optional(Name0Schema),
    SchemeName: t.Optional(OBExternalAccountIdentification4CodeSchema),
    SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
  },
  {
    description:
      'Unambiguous identification of the account of the debtor, in the case of a crebit transaction.',
  },
)

export const OBCreditDebitCode0Schema = t.UnionEnum(['Credit', 'Debit'], {
  description:
    'Indicates whether the amount is a credit or a debit. \nUsage: A zero amount is considered to be a credit amount.',
  default: undefined,
})

export const OBCreditDebitCode1Schema = t.UnionEnum(['Credit', 'Debit'], {
  description: 'Indicates whether the transaction is a credit or a debit entry.',
  default: undefined,
})

export const OBCreditDebitCode2Schema = t.UnionEnum(['Credit', 'Debit'], {
  description:
    'Indicates whether the balance is a credit or a debit balance. \nUsage: A zero balance is considered to be a credit balance.',
  default: undefined,
})

export const OBCurrencyExchange5Schema = t.Object(
  {
    ContractIdentification: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Unique identification to unambiguously identify the foreign exchange contract.',
      }),
    ),
    ExchangeRate: t.Number({
      description:
        'Factor used to convert an amount from one currency into another. This reflects the price at which one currency was bought with another currency.\nUsage: ExchangeRate expresses the ratio between UnitCurrency and QuotedCurrency (ExchangeRate = UnitCurrency/QuotedCurrency).',
    }),
    InstructedAmount: t.Optional(
      t.Object(
        {
          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
          Currency: ActiveOrHistoricCurrencyCode1Schema,
        },
        {
          description:
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.',
        },
      ),
    ),
    QuotationDate: t.Optional(
      t.Date({
        description:
          'Date and time at which an exchange rate is quoted.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      }),
    ),
    SourceCurrency: t.String({
      pattern: '^[A-Z]{3,3}$',
      description: 'Currency from which an amount is to be converted in a currency conversion.',
    }),
    TargetCurrency: t.Optional(
      t.String({
        pattern: '^[A-Z]{3,3}$',
        description: 'Currency into which an amount is to be converted in a currency conversion.',
      }),
    ),
    UnitCurrency: t.Optional(
      t.String({
        pattern: '^[A-Z]{3,3}$',
        description:
          'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
      }),
    ),
  },
  { description: 'Set of elements used to provide details on the currency exchange.' },
)

export const OBEntryStatus1CodeSchema = t.UnionEnum(['Booked', 'Pending'], {
  description: 'Status of a transaction entry on the books of the account servicer.',
  default: undefined,
})

export const OBError1Schema = t.Object(
  {
    ErrorCode: t.String({
      description: 'Low level textual error code, e.g., UK.OBIE.Field.Missing',
    }),
    Message: t.String({
      minLength: 1,
      maxLength: 500,
      description:
        "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBIE doesn't standardise this field",
    }),
    Path: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 500,
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      }),
    ),
    Url: t.Optional(
      t.String({
        description:
          'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
      }),
    ),
  },
  { minProperties: 1, additionalProperties: false },
)

export const OBErrorResponse1Schema = t.Object(
  {
    Code: t.String({
      minLength: 1,
      maxLength: 40,
      description: 'High level textual error code, to help categorize the errors.',
    }),
    Errors: t.Array(OBError1Schema, { minItems: 1 }),
    Id: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 40,
        description:
          'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
      }),
    ),
    Message: t.String({
      minLength: 1,
      maxLength: 500,
      description:
        "Brief Error message, e.g., 'There is something wrong with the request parameters provided'",
    }),
  },
  {
    additionalProperties: false,
    description:
      'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  },
)

export const OBExternalAccountRole1CodeSchema = t.String({
  description: 'A party’s role with respect to the related account.',
})

export const OBExternalDirectDebitStatus1CodeSchema = t.UnionEnum(['Active', 'Inactive'], {
  description: 'Specifies the status of the direct debit in code form.',
  default: undefined,
})

export const OBExternalLegalStructureType1CodeSchema = t.String({
  description: 'Legal standing of the party.',
})

export const OBExternalPartyType1CodeSchema = t.UnionEnum(['Delegate', 'Joint', 'Sole'], {
  description: 'Party type, in a coded form.',
  default: undefined,
})

export const OBExternalScheduleType1CodeSchema = t.UnionEnum(['Arrival', 'Execution'], {
  description: 'Specifies the scheduled payment date type requested',
  default: undefined,
})

export const OBExternalStandingOrderStatus1CodeSchema = t.UnionEnum(['Active', 'Inactive'], {
  description: 'Specifies the status of the standing order in code form.',
  default: undefined,
})

export const OBExternalStatementAmountType1CodeSchema = t.String({
  description: 'Amount type, in a coded form.',
})

export const OBExternalStatementBenefitType1CodeSchema = t.String({
  description: 'Benefit type, in a coded form.',
})

export const OBExternalStatementDateTimeType1CodeSchema = t.String({
  description: 'Date time type, in a coded form.',
})

export const OBExternalStatementFeeFrequency1CodeSchema = t.String({
  description: 'How frequently the fee is applied to the Account.',
})

export const OBExternalStatementFeeRateType1CodeSchema = t.String({
  description: 'Description that may be available for the statement fee rate type.',
})

export const OBExternalStatementFeeType1CodeSchema = t.String({
  description: 'Fee type, in a coded form.',
})

export const OBExternalStatementInterestFrequency1CodeSchema = t.String({
  description: 'Specifies the statement fee type requested',
})

export const OBExternalStatementInterestRateType1CodeSchema = t.String({
  description: 'Description that may be available for the statement Interest rate type.',
})

export const OBExternalStatementInterestType1CodeSchema = t.String({
  description: 'Interest amount type, in a coded form.',
})

export const OBExternalStatementRateType1CodeSchema = t.String({
  description: 'Statement rate type, in a coded form.',
})

export const OBExternalStatementType1CodeSchema = t.UnionEnum(
  ['AccountClosure', 'AccountOpening', 'Annual', 'Interim', 'RegularPeriodic'],
  { description: 'Statement type, in a coded form.', default: undefined },
)

export const OBExternalStatementValueType1CodeSchema = t.String({
  description: 'Statement value type, in a coded form.',
})

export const OBMerchantDetails1Schema = t.Object(
  {
    MerchantCategoryCode: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 4,
        description:
          'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
      }),
    ),
    MerchantName: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 350,
        description: 'Name by which the merchant is known.',
      }),
    ),
  },
  { description: 'Details of the merchant involved in the transaction.' },
)

export const OBPCAData1Schema = t.Object(
  {
    CreditInterest: t.Optional(
      t.Object(
        {
          TierBandSet: t.Array(
            t.Object(
              {
                CalculationMethod: t.Optional(
                  t.UnionEnum(['Compound', 'SimpleInterest'], {
                    title: 'CalculationMethod',
                    description: 'Methods of calculating interest',
                    default: undefined,
                  }),
                ),
                Destination: t.Optional(
                  t.UnionEnum(['PayAway', 'SelfCredit'], {
                    title: 'Destination',
                    description:
                      'Describes whether accrued interest is payable only to the PCA or to another bank account',
                    default: undefined,
                  }),
                ),
                Notes: t.Optional(
                  t.Array(
                    t.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
                    {
                      title: 'Notes',
                      description:
                        'Optional additional notes to supplement the Tier Band Set details',
                    },
                  ),
                ),
                TierBand: t.Array(
                  t.Object(
                    {
                      AER: t.String({
                        pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                        title: 'AER',
                        description:
                          'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \n\nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                      }),
                      ApplicationFrequency: t.UnionEnum(
                        [
                          'PerAcademicTerm',
                          'Daily',
                          'HalfYearly',
                          'Monthly',
                          'Other',
                          'Quarterly',
                          'PerStatementDate',
                          'Weekly',
                          'Yearly',
                        ],
                        {
                          title: 'ApplicationFrequency',
                          description:
                            "How often is interest applied to the PCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's PCA.",
                          default: undefined,
                        },
                      ),
                      BankInterestRate: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'BankInterestRate',
                          description: 'Bank Interest for the PCA product',
                        }),
                      ),
                      BankInterestRateType: t.Optional(
                        t.UnionEnum(['LinkedBaseRate', 'Gross', 'Net', 'Other'], {
                          title: 'BankInterestRateType',
                          description:
                            'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the PCA.',
                          default: undefined,
                        }),
                      ),
                      CalculationFrequency: t.Optional(
                        t.UnionEnum(
                          [
                            'PerAcademicTerm',
                            'Daily',
                            'HalfYearly',
                            'Monthly',
                            'Other',
                            'Quarterly',
                            'PerStatementDate',
                            'Weekly',
                            'Yearly',
                          ],
                          {
                            title: 'CalculationFrequency',
                            description: 'How often is credit interest calculated for the account.',
                            default: undefined,
                          },
                        ),
                      ),
                      DepositInterestAppliedCoverage: t.Optional(
                        t.UnionEnum(['Tiered', 'Whole'], {
                          title: 'DepositInterestAppliedCoverage',
                          description: 'Amount on which Interest applied.',
                          default: undefined,
                        }),
                      ),
                      FixedVariableInterestRateType: t.UnionEnum(['Fixed', 'Variable'], {
                        title: 'FixedVariableInterestRateType',
                        description: 'Type of interest rate, Fixed or Variable',
                        default: undefined,
                      }),
                      Identification: t.Optional(
                        t.String({
                          minLength: 1,
                          maxLength: 35,
                          title: 'Identification',
                          description:
                            'Unique and unambiguous identification of a  Tier Band for a PCA.',
                        }),
                      ),
                      Notes: t.Optional(
                        t.Array(
                          t.String({
                            minLength: 1,
                            maxLength: 2000,
                            description: 'maxLength 2000 text',
                          }),
                          {
                            title: 'Notes',
                            description:
                              'Optional additional notes to supplement the Tier Band details',
                          },
                        ),
                      ),
                      OtherApplicationFrequency: t.Optional(
                        t.Object(
                          {
                            Code: t.Optional(
                              t.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                title: 'Code',
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Description: t.String({
                              minLength: 1,
                              maxLength: 350,
                              title: 'Description',
                              description: 'Description to describe the purpose of the code',
                            }),
                            Name: t.String({
                              minLength: 1,
                              maxLength: 70,
                              title: 'Name',
                              description: 'Long name associated with the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            title: 'OtherApplicationFrequency',
                            description:
                              'Other application frequencies that are not available in the standard code list',
                          },
                        ),
                      ),
                      OtherBankInterestType: t.Optional(
                        t.Object(
                          {
                            Code: t.Optional(
                              t.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                title: 'Code',
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Description: t.String({
                              minLength: 1,
                              maxLength: 350,
                              title: 'Description',
                              description: 'Description to describe the purpose of the code',
                            }),
                            Name: t.String({
                              minLength: 1,
                              maxLength: 70,
                              title: 'Name',
                              description: 'Long name associated with the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            title: 'OtherBankInterestType',
                            description:
                              'Other interest rate types which are not available in the standard code list',
                          },
                        ),
                      ),
                      OtherCalculationFrequency: t.Optional(
                        t.Object(
                          {
                            Code: t.Optional(
                              t.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                title: 'Code',
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Description: t.String({
                              minLength: 1,
                              maxLength: 350,
                              title: 'Description',
                              description: 'Description to describe the purpose of the code',
                            }),
                            Name: t.String({
                              minLength: 1,
                              maxLength: 70,
                              title: 'Name',
                              description: 'Long name associated with the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            title: 'OtherCalculationFrequency',
                            description:
                              'Other calculation frequency which is not available in the standard code set.',
                          },
                        ),
                      ),
                      TierValueMaximum: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'TierValueMaximum',
                          description:
                            'Maximum deposit value for which the credit interest tier applies.',
                        }),
                      ),
                      TierValueMinimum: t.String({
                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                        title: 'TierValueMinimum',
                        description:
                          'Minimum deposit value for which the credit interest tier applies.',
                      }),
                    },
                    { description: 'Tier Band Details' },
                  ),
                  { minItems: 1, title: 'TierBand', description: 'Tier Band Details' },
                ),
                TierBandMethod: t.UnionEnum(['Tiered', 'Whole'], {
                  title: 'TierBandMethod',
                  description:
                    'The methodology of how credit interest is charged. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the PCA balance',
                  default: undefined,
                }),
              },
              {
                description:
                  'The group of tiers or bands for which credit interest can be applied.',
              },
            ),
            {
              minItems: 1,
              title: 'TierBandSet',
              description: 'The group of tiers or bands for which credit interest can be applied.',
            },
          ),
        },
        {
          additionalProperties: false,
          title: 'CreditInterest',
          description: 'Details about the interest that may be payable to the PCA account holders',
        },
      ),
    ),
    OtherFeesCharges: t.Optional(
      t.Object(
        {
          FeeChargeCap: t.Optional(
            t.Array(
              t.Object(
                {
                  CappingPeriod: t.Optional(
                    t.UnionEnum(
                      ['AcademicTerm', 'Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'],
                      {
                        title: 'CappingPeriod',
                        description:
                          'Period e.g. day, week, month etc. for which the fee/charge is capped',
                        default: undefined,
                      },
                    ),
                  ),
                  FeeCapAmount: t.Optional(
                    t.String({
                      pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                      title: 'FeeCapAmount',
                      description:
                        'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                    }),
                  ),
                  FeeCapOccurrence: t.Optional(
                    t.Number({
                      format: 'float',
                      title: 'FeeCapOccurrence',
                      description:
                        'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                    }),
                  ),
                  FeeType: t.Array(
                    t.UnionEnum(
                      ['ServiceCAccountFee', 'ServiceCAccountFeeMonthly', 'ServiceCOther', 'Other'],
                      { description: 'Fee/charge type which is being capped', default: undefined },
                    ),
                    {
                      minItems: 1,
                      title: 'FeeType',
                      description: 'Fee/charge type which is being capped',
                    },
                  ),
                  MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                    title: 'MinMaxType',
                    description:
                      'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                    default: undefined,
                  }),
                  Notes: t.Optional(
                    t.Array(
                      t.String({
                        minLength: 1,
                        maxLength: 2000,
                        description: 'maxLength 2000 text',
                      }),
                      {
                        title: 'Notes',
                        description: 'Free text for adding  extra details for fee charge cap',
                      },
                    ),
                  ),
                  OtherFeeType: t.Optional(
                    t.Array(
                      t.Object(
                        {
                          Code: t.Optional(
                            t.String({
                              pattern: '^\\w{0,4}$',
                              minLength: 0,
                              maxLength: 4,
                              title: 'Code',
                              description:
                                'The four letter Mnemonic used within an XML file to identify a code',
                            }),
                          ),
                          Description: t.String({
                            minLength: 1,
                            maxLength: 350,
                            title: 'Description',
                            description: 'Description to describe the purpose of the code',
                          }),
                          Name: t.String({
                            minLength: 1,
                            maxLength: 70,
                            title: 'Name',
                            description: 'Long name associated with the code',
                          }),
                        },
                        {
                          description:
                            'Other fee type code which is not available in the standard code set',
                        },
                      ),
                      {
                        title: 'OtherFeeType',
                        description:
                          'Other fee type code which is not available in the standard code set',
                      },
                    ),
                  ),
                },
                {
                  description:
                    'Details about any caps (maximum charges) that apply to a particular fee/charge',
                },
              ),
              {
                title: 'FeeChargeCap',
                description:
                  'Details about any caps (maximum charges) that apply to a particular fee/charge',
              },
            ),
          ),
          FeeChargeDetail: t.Array(
            t.Object(
              {
                ApplicationFrequency: t.UnionEnum(
                  [
                    'AccountClosing',
                    'AccountOpening',
                    'AcademicTerm',
                    'ChargingPeriod',
                    'Daily',
                    'PerItem',
                    'Monthly',
                    'OnAccountAnniversary',
                    'Other',
                    'PerHour',
                    'PerOccurrence',
                    'PerSheet',
                    'PerTransaction',
                    'PerTransactionAmount',
                    'PerTransactionPercentage',
                    'Quarterly',
                    'SixMonthly',
                    'StatementMonthly',
                    'Weekly',
                    'Yearly',
                  ],
                  {
                    title: 'ApplicationFrequency',
                    description: 'How frequently the fee/charge is applied to the account',
                    default: undefined,
                  },
                ),
                CalculationFrequency: t.Optional(
                  t.UnionEnum(
                    [
                      'AccountClosing',
                      'AccountOpening',
                      'AcademicTerm',
                      'ChargingPeriod',
                      'Daily',
                      'PerItem',
                      'Monthly',
                      'OnAccountAnniversary',
                      'Other',
                      'PerHour',
                      'PerOccurrence',
                      'PerSheet',
                      'PerTransaction',
                      'PerTransactionAmount',
                      'PerTransactionPercentage',
                      'Quarterly',
                      'SixMonthly',
                      'StatementMonthly',
                      'Weekly',
                      'Yearly',
                    ],
                    {
                      title: 'CalculationFrequency',
                      description: 'How frequently the fee/charge is calculated',
                      default: undefined,
                    },
                  ),
                ),
                FeeAmount: t.Optional(
                  t.String({
                    pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                    title: 'FeeAmount',
                    description:
                      'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                  }),
                ),
                FeeApplicableRange: t.Optional(
                  t.Object(
                    {
                      MaximumAmount: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'MaximumAmount',
                          description:
                            'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                        }),
                      ),
                      MaximumRate: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'MaximumRate',
                          description:
                            'Maximum rate on which fee/charge is applicable(where it is expressed as an rate)',
                        }),
                      ),
                      MinimumAmount: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'MinimumAmount',
                          description:
                            'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                        }),
                      ),
                      MinimumRate: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'MinimumRate',
                          description:
                            'Minimum rate on which fee/charge is applicable(where it is expressed as an rate)',
                        }),
                      ),
                    },
                    {
                      additionalProperties: false,
                      title: 'FeeApplicableRange',
                      description: 'Range or amounts or rates for which the fee/charge applies',
                    },
                  ),
                ),
                FeeCategory: t.UnionEnum(['Other', 'Servicing'], {
                  title: 'FeeCategory',
                  description: 'Categorisation of fees and charges into standard categories.',
                  default: undefined,
                }),
                FeeChargeCap: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        CappingPeriod: t.Optional(
                          t.UnionEnum(
                            [
                              'AcademicTerm',
                              'Day',
                              'Half Year',
                              'Month',
                              'Quarter',
                              'Week',
                              'Year',
                            ],
                            {
                              title: 'CappingPeriod',
                              description:
                                'Period e.g. day, week, month etc. for which the fee/charge is capped',
                              default: undefined,
                            },
                          ),
                        ),
                        FeeCapAmount: t.Optional(
                          t.String({
                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                            title: 'FeeCapAmount',
                            description:
                              'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                          }),
                        ),
                        FeeCapOccurrence: t.Optional(
                          t.Number({
                            format: 'float',
                            title: 'FeeCapOccurrence',
                            description:
                              'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                          }),
                        ),
                        FeeType: t.Array(
                          t.UnionEnum(
                            [
                              'ServiceCAccountFee',
                              'ServiceCAccountFeeMonthly',
                              'ServiceCOther',
                              'Other',
                            ],
                            {
                              description: 'Fee/charge type which is being capped',
                              default: undefined,
                            },
                          ),
                          {
                            minItems: 1,
                            title: 'FeeType',
                            description: 'Fee/charge type which is being capped',
                          },
                        ),
                        MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                          title: 'MinMaxType',
                          description:
                            'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                          default: undefined,
                        }),
                        Notes: t.Optional(
                          t.Array(
                            t.String({
                              minLength: 1,
                              maxLength: 2000,
                              description: 'maxLength 2000 text',
                            }),
                            {
                              title: 'Notes',
                              description: 'Free text for adding  extra details for fee charge cap',
                            },
                          ),
                        ),
                        OtherFeeType: t.Optional(
                          t.Array(
                            t.Object(
                              {
                                Code: t.Optional(
                                  t.String({
                                    pattern: '^\\w{0,4}$',
                                    minLength: 0,
                                    maxLength: 4,
                                    title: 'Code',
                                    description:
                                      'The four letter Mnemonic used within an XML file to identify a code',
                                  }),
                                ),
                                Description: t.String({
                                  minLength: 1,
                                  maxLength: 350,
                                  title: 'Description',
                                  description: 'Description to describe the purpose of the code',
                                }),
                                Name: t.String({
                                  minLength: 1,
                                  maxLength: 70,
                                  title: 'Name',
                                  description: 'Long name associated with the code',
                                }),
                              },
                              {
                                description:
                                  'Other fee type code which is not available in the standard code set',
                              },
                            ),
                            {
                              title: 'OtherFeeType',
                              description:
                                'Other fee type code which is not available in the standard code set',
                            },
                          ),
                        ),
                      },
                      {
                        description:
                          'Details about any caps (maximum charges) that apply to a particular fee/charge',
                      },
                    ),
                    {
                      title: 'FeeChargeCap',
                      description:
                        'Details about any caps (maximum charges) that apply to a particular fee/charge',
                    },
                  ),
                ),
                FeeRate: t.Optional(
                  t.String({
                    pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                    title: 'FeeRate',
                    description:
                      'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                  }),
                ),
                FeeRateType: t.Optional(
                  t.UnionEnum(['LinkedBaseRate', 'Gross', 'Net', 'Other'], {
                    title: 'FeeRateType',
                    description:
                      'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                    default: undefined,
                  }),
                ),
                FeeType: t.UnionEnum(
                  ['ServiceCAccountFee', 'ServiceCAccountFeeMonthly', 'ServiceCOther', 'Other'],
                  { title: 'FeeType', description: 'Fee/Charge Type', default: undefined },
                ),
                Notes: t.Optional(
                  t.Array(
                    t.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
                    {
                      title: 'Notes',
                      description:
                        'Optional additional notes to supplement the fee/charge details.',
                    },
                  ),
                ),
                OtherApplicationFrequency: t.Optional(
                  t.Object(
                    {
                      Code: t.Optional(
                        t.String({
                          pattern: '^\\w{0,4}$',
                          minLength: 0,
                          maxLength: 4,
                          title: 'Code',
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      Description: t.String({
                        minLength: 1,
                        maxLength: 350,
                        title: 'Description',
                        description: 'Description to describe the purpose of the code',
                      }),
                      Name: t.String({
                        minLength: 1,
                        maxLength: 70,
                        title: 'Name',
                        description: 'Long name associated with the code',
                      }),
                    },
                    {
                      additionalProperties: false,
                      title: 'OtherApplicationFrequency',
                      description:
                        'Other application frequencies not covered in the standard code list',
                    },
                  ),
                ),
                OtherCalculationFrequency: t.Optional(
                  t.Object(
                    {
                      Code: t.Optional(
                        t.String({
                          pattern: '^\\w{0,4}$',
                          minLength: 0,
                          maxLength: 4,
                          title: 'Code',
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      Description: t.String({
                        minLength: 1,
                        maxLength: 350,
                        title: 'Description',
                        description: 'Description to describe the purpose of the code',
                      }),
                      Name: t.String({
                        minLength: 1,
                        maxLength: 70,
                        title: 'Name',
                        description: 'Long name associated with the code',
                      }),
                    },
                    {
                      additionalProperties: false,
                      title: 'OtherCalculationFrequency',
                      description:
                        'Other calculation frequency which is not available in standard code set.',
                    },
                  ),
                ),
                OtherFeeCategoryType: t.Optional(
                  t.Object(
                    {
                      Code: t.Optional(
                        t.String({
                          pattern: '^\\w{0,4}$',
                          minLength: 0,
                          maxLength: 4,
                          title: 'Code',
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      Description: t.String({
                        minLength: 1,
                        maxLength: 350,
                        title: 'Description',
                        description: 'Description to describe the purpose of the code',
                      }),
                      Name: t.String({
                        minLength: 1,
                        maxLength: 70,
                        title: 'Name',
                        description: 'Long name associated with the code',
                      }),
                    },
                    { additionalProperties: false, title: 'OtherFeeCategoryType' },
                  ),
                ),
                OtherFeeRateType: t.Optional(
                  t.Object(
                    {
                      Code: t.Optional(
                        t.String({
                          pattern: '^\\w{0,4}$',
                          minLength: 0,
                          maxLength: 4,
                          title: 'Code',
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      Description: t.String({
                        minLength: 1,
                        maxLength: 350,
                        title: 'Description',
                        description: 'Description to describe the purpose of the code',
                      }),
                      Name: t.String({
                        minLength: 1,
                        maxLength: 70,
                        title: 'Name',
                        description: 'Long name associated with the code',
                      }),
                    },
                    {
                      additionalProperties: false,
                      title: 'OtherFeeRateType',
                      description:
                        'Other fee rate type which is not available in the standard code set',
                    },
                  ),
                ),
                OtherFeeType: t.Optional(
                  t.Object(
                    {
                      Code: t.Optional(
                        t.String({
                          pattern: '^\\w{0,4}$',
                          minLength: 0,
                          maxLength: 4,
                          title: 'Code',
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      Description: t.String({
                        minLength: 1,
                        maxLength: 350,
                        title: 'Description',
                        description: 'Description to describe the purpose of the code',
                      }),
                      FeeCategory: t.UnionEnum(['Other', 'Servicing'], {
                        title: 'FeeCategory',
                        description: 'Categorisation of fees and charges into standard categories.',
                        default: undefined,
                      }),
                      Name: t.String({
                        minLength: 1,
                        maxLength: 70,
                        title: 'Name',
                        description: 'Long name associated with the code',
                      }),
                    },
                    {
                      additionalProperties: false,
                      title: 'OtherFeeType',
                      description:
                        'Other Fee/charge type which is not available in the standard code set',
                    },
                  ),
                ),
              },
              { description: 'Other fees/charges details' },
            ),
            { minItems: 1, title: 'FeeChargeDetail', description: 'Other fees/charges details' },
          ),
        },
        {
          additionalProperties: false,
          title: 'OtherFeesCharges',
          description:
            'Contains details of fees and charges which are not associated with either borrowing or features/benefits',
        },
      ),
    ),
    Overdraft: t.Optional(
      t.Object(
        {
          Notes: t.Optional(
            t.Array(
              t.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
              { title: 'Notes', description: 'Associated Notes about the overdraft rates' },
            ),
          ),
          OverdraftTierBandSet: t.Array(
            t.Object(
              {
                AuthorisedIndicator: t.Optional(
                  t.Boolean({
                    title: 'AuthorisedIndicator',
                    description: 'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                  }),
                ),
                BufferAmount: t.Optional(
                  t.String({
                    pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                    title: 'BufferAmount',
                    description:
                      'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                  }),
                ),
                Identification: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 35,
                    title: 'Identification',
                    description:
                      'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                  }),
                ),
                Notes: t.Optional(
                  t.Array(
                    t.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
                    {
                      title: 'Notes',
                      description:
                        'Optional additional notes to supplement the overdraft Tier Band Set details',
                    },
                  ),
                ),
                OverdraftFeesCharges: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        OverdraftFeeChargeCap: t.Optional(
                          t.Array(
                            t.Object(
                              {
                                CappingPeriod: t.Optional(
                                  t.UnionEnum(
                                    [
                                      'AcademicTerm',
                                      'Day',
                                      'Half Year',
                                      'Month',
                                      'Quarter',
                                      'Week',
                                      'Year',
                                    ],
                                    {
                                      title: 'CappingPeriod',
                                      description:
                                        'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                      default: undefined,
                                    },
                                  ),
                                ),
                                FeeCapAmount: t.Optional(
                                  t.String({
                                    pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                    title: 'FeeCapAmount',
                                    description: 'Cap amount charged for a fee/charge',
                                  }),
                                ),
                                FeeCapOccurrence: t.Optional(
                                  t.Number({
                                    format: 'float',
                                    title: 'FeeCapOccurrence',
                                    description:
                                      'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                  }),
                                ),
                                FeeType: t.Array(
                                  t.UnionEnum(
                                    [
                                      'ArrangedOverdraft',
                                      'EmergencyBorrowing',
                                      'BorrowingItem',
                                      'OverdraftRenewal',
                                      'AnnualReview',
                                      'OverdraftSetup',
                                      'Surcharge',
                                      'TempOverdraft',
                                      'UnauthorisedBorrowing',
                                      'UnauthorisedPaidTrans',
                                      'Other',
                                      'UnauthorisedUnpaidTrans',
                                    ],
                                    { description: 'Overdraft fee type', default: undefined },
                                  ),
                                  {
                                    minItems: 1,
                                    title: 'FeeType',
                                    description: 'Fee/charge type which is being capped',
                                  },
                                ),
                                MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                                  title: 'MinMaxType',
                                  description:
                                    'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                  default: undefined,
                                }),
                                Notes: t.Optional(
                                  t.Array(
                                    t.String({
                                      minLength: 1,
                                      maxLength: 2000,
                                      description: 'maxLength 2000 text',
                                    }),
                                    {
                                      title: 'Notes',
                                      description: 'Notes related to Overdraft fee charge cap',
                                    },
                                  ),
                                ),
                                OtherFeeType: t.Optional(
                                  t.Array(
                                    t.Object(
                                      {
                                        Code: t.Optional(
                                          t.String({
                                            pattern: '^\\w{0,4}$',
                                            minLength: 0,
                                            maxLength: 4,
                                            title: 'Code',
                                            description:
                                              'The four letter Mnemonic used within an XML file to identify a code',
                                          }),
                                        ),
                                        Description: t.String({
                                          minLength: 1,
                                          maxLength: 350,
                                          title: 'Description',
                                          description:
                                            'Description to describe the purpose of the code',
                                        }),
                                        Name: t.String({
                                          minLength: 1,
                                          maxLength: 70,
                                          title: 'Name',
                                          description: 'Long name associated with the code',
                                        }),
                                      },
                                      {
                                        description:
                                          'Other fee type code which is not available in the standard code set',
                                      },
                                    ),
                                    {
                                      title: 'OtherFeeType',
                                      description:
                                        'Other fee type code which is not available in the standard code set',
                                    },
                                  ),
                                ),
                                OverdraftControlIndicator: t.Optional(
                                  t.Boolean({
                                    title: 'OverdraftControlIndicator',
                                    description:
                                      'Specifies for the overdraft control feature/benefit',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Details about any caps (maximum charges) that apply to a particular fee/charge',
                              },
                            ),
                            {
                              title: 'OverdraftFeeChargeCap',
                              description:
                                'Details about any caps (maximum charges) that apply to a particular fee/charge',
                            },
                          ),
                        ),
                        OverdraftFeeChargeDetail: t.Array(
                          t.Object(
                            {
                              ApplicationFrequency: t.UnionEnum(
                                [
                                  'AccountClosing',
                                  'AccountOpening',
                                  'AcademicTerm',
                                  'ChargingPeriod',
                                  'Daily',
                                  'PerItem',
                                  'Monthly',
                                  'OnAccountAnniversary',
                                  'Other',
                                  'PerHour',
                                  'PerOccurrence',
                                  'PerSheet',
                                  'PerTransaction',
                                  'PerTransactionAmount',
                                  'PerTransactionPercentage',
                                  'Quarterly',
                                  'SixMonthly',
                                  'StatementMonthly',
                                  'Weekly',
                                  'Yearly',
                                ],
                                {
                                  title: 'ApplicationFrequency',
                                  description:
                                    'Frequency at which the overdraft charge is applied to the account',
                                  default: undefined,
                                },
                              ),
                              CalculationFrequency: t.Optional(
                                t.UnionEnum(
                                  [
                                    'AccountClosing',
                                    'AccountOpening',
                                    'AcademicTerm',
                                    'ChargingPeriod',
                                    'Daily',
                                    'PerItem',
                                    'Monthly',
                                    'OnAccountAnniversary',
                                    'Other',
                                    'PerHour',
                                    'PerOccurrence',
                                    'PerSheet',
                                    'PerTransaction',
                                    'PerTransactionAmount',
                                    'PerTransactionPercentage',
                                    'Quarterly',
                                    'SixMonthly',
                                    'StatementMonthly',
                                    'Weekly',
                                    'Yearly',
                                  ],
                                  {
                                    title: 'CalculationFrequency',
                                    description:
                                      'How often is the overdraft fee/charge calculated for the account.',
                                    default: undefined,
                                  },
                                ),
                              ),
                              FeeAmount: t.Optional(
                                t.String({
                                  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                  title: 'FeeAmount',
                                  description:
                                    'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                }),
                              ),
                              FeeRate: t.Optional(
                                t.String({
                                  pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                  title: 'FeeRate',
                                  description:
                                    'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                }),
                              ),
                              FeeRateType: t.Optional(
                                t.UnionEnum(['LinkedBaseRate', 'Gross', 'Net', 'Other'], {
                                  title: 'FeeRateType',
                                  description:
                                    'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                  default: undefined,
                                }),
                              ),
                              FeeType: t.UnionEnum(
                                [
                                  'ArrangedOverdraft',
                                  'EmergencyBorrowing',
                                  'BorrowingItem',
                                  'OverdraftRenewal',
                                  'AnnualReview',
                                  'OverdraftSetup',
                                  'Surcharge',
                                  'TempOverdraft',
                                  'UnauthorisedBorrowing',
                                  'UnauthorisedPaidTrans',
                                  'Other',
                                  'UnauthorisedUnpaidTrans',
                                ],
                                {
                                  title: 'FeeType',
                                  description: 'Overdraft fee type',
                                  default: undefined,
                                },
                              ),
                              IncrementalBorrowingAmount: t.Optional(
                                t.String({
                                  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                  title: 'IncrementalBorrowingAmount',
                                  description:
                                    'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                }),
                              ),
                              Notes: t.Optional(
                                t.Array(
                                  t.String({
                                    minLength: 1,
                                    maxLength: 2000,
                                    description: 'maxLength 2000 text',
                                  }),
                                  {
                                    title: 'Notes',
                                    description:
                                      'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                  },
                                ),
                              ),
                              OtherApplicationFrequency: t.Optional(
                                t.Object(
                                  {
                                    Code: t.Optional(
                                      t.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        title: 'Code',
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Description: t.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      title: 'Description',
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                    Name: t.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      title: 'Name',
                                      description: 'Long name associated with the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    title: 'OtherApplicationFrequency',
                                    description:
                                      'Other application frequencies that are not available in the standard code list',
                                  },
                                ),
                              ),
                              OtherCalculationFrequency: t.Optional(
                                t.Object(
                                  {
                                    Code: t.Optional(
                                      t.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        title: 'Code',
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Description: t.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      title: 'Description',
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                    Name: t.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      title: 'Name',
                                      description: 'Long name associated with the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    title: 'OtherCalculationFrequency',
                                    description:
                                      'Other calculation frequency which is not available in the standard code set.',
                                  },
                                ),
                              ),
                              OtherFeeRateType: t.Optional(
                                t.Object(
                                  {
                                    Code: t.Optional(
                                      t.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        title: 'Code',
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Description: t.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      title: 'Description',
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                    Name: t.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      title: 'Name',
                                      description: 'Long name associated with the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    title: 'OtherFeeRateType',
                                    description:
                                      'Other fee rate type code which is not available in the standard code set',
                                  },
                                ),
                              ),
                              OtherFeeType: t.Optional(
                                t.Object(
                                  {
                                    Code: t.Optional(
                                      t.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        title: 'Code',
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Description: t.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      title: 'Description',
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                    Name: t.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      title: 'Name',
                                      description: 'Long name associated with the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    title: 'OtherFeeType',
                                    description:
                                      'Other Fee type which is not available in the standard code set',
                                  },
                                ),
                              ),
                              OverdraftControlIndicator: t.Optional(
                                t.Boolean({
                                  title: 'OverdraftControlIndicator',
                                  description:
                                    'Specifies for the overdraft control feature/benefit',
                                }),
                              ),
                              OverdraftFeeChargeCap: t.Optional(
                                t.Object(
                                  {
                                    CappingPeriod: t.Optional(
                                      t.UnionEnum(
                                        [
                                          'AcademicTerm',
                                          'Day',
                                          'Half Year',
                                          'Month',
                                          'Quarter',
                                          'Week',
                                          'Year',
                                        ],
                                        {
                                          title: 'CappingPeriod',
                                          description:
                                            'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                          default: undefined,
                                        },
                                      ),
                                    ),
                                    FeeCapAmount: t.Optional(
                                      t.String({
                                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                        title: 'FeeCapAmount',
                                        description: 'Cap amount charged for a fee/charge',
                                      }),
                                    ),
                                    FeeCapOccurrence: t.Optional(
                                      t.Number({
                                        format: 'float',
                                        title: 'FeeCapOccurrence',
                                        description:
                                          'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                      }),
                                    ),
                                    FeeType: t.Array(
                                      t.UnionEnum(
                                        [
                                          'ArrangedOverdraft',
                                          'EmergencyBorrowing',
                                          'BorrowingItem',
                                          'OverdraftRenewal',
                                          'AnnualReview',
                                          'OverdraftSetup',
                                          'Surcharge',
                                          'TempOverdraft',
                                          'UnauthorisedBorrowing',
                                          'UnauthorisedPaidTrans',
                                          'Other',
                                          'UnauthorisedUnpaidTrans',
                                        ],
                                        { description: 'Overdraft fee type', default: undefined },
                                      ),
                                      {
                                        minItems: 1,
                                        title: 'FeeType',
                                        description: 'Fee/charge type which is being capped',
                                      },
                                    ),
                                    MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                                      title: 'MinMaxType',
                                      description:
                                        'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                      default: undefined,
                                    }),
                                    Notes: t.Optional(
                                      t.Array(
                                        t.String({
                                          minLength: 1,
                                          maxLength: 2000,
                                          description: 'maxLength 2000 text',
                                        }),
                                        {
                                          title: 'Notes',
                                          description: 'Notes related to Overdraft fee charge cap',
                                        },
                                      ),
                                    ),
                                    OtherFeeType: t.Optional(
                                      t.Array(
                                        t.Object(
                                          {
                                            Code: t.Optional(
                                              t.String({
                                                pattern: '^\\w{0,4}$',
                                                minLength: 0,
                                                maxLength: 4,
                                                title: 'Code',
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              }),
                                            ),
                                            Description: t.String({
                                              minLength: 1,
                                              maxLength: 350,
                                              title: 'Description',
                                              description:
                                                'Description to describe the purpose of the code',
                                            }),
                                            Name: t.String({
                                              minLength: 1,
                                              maxLength: 70,
                                              title: 'Name',
                                              description: 'Long name associated with the code',
                                            }),
                                          },
                                          {
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          },
                                        ),
                                        {
                                          title: 'OtherFeeType',
                                          description:
                                            'Other fee type code which is not available in the standard code set',
                                        },
                                      ),
                                    ),
                                    OverdraftControlIndicator: t.Optional(
                                      t.Boolean({
                                        title: 'OverdraftControlIndicator',
                                        description:
                                          'Specifies for the overdraft control feature/benefit',
                                      }),
                                    ),
                                  },
                                  {
                                    additionalProperties: false,
                                    title: 'OverdraftFeeChargeCap',
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                  },
                                ),
                              ),
                            },
                            { description: 'Details about the fees/charges' },
                          ),
                          {
                            minItems: 1,
                            title: 'OverdraftFeeChargeDetail',
                            description: 'Details about the fees/charges',
                          },
                        ),
                      },
                      { description: 'Overdraft fees and charges details' },
                    ),
                    {
                      title: 'OverdraftFeesCharges',
                      description: 'Overdraft fees and charges details',
                    },
                  ),
                ),
                OverdraftTierBand: t.Array(
                  t.Object(
                    {
                      BankGuaranteedIndicator: t.Optional(
                        t.Boolean({
                          title: 'BankGuaranteedIndicator',
                          description:
                            'Indicates that a bank provides the overdraft limit up to TierValueMIn to all customers automatically',
                        }),
                      ),
                      EAR: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'EAR',
                          description:
                            'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                        }),
                      ),
                      Identification: t.Optional(
                        t.String({
                          minLength: 1,
                          maxLength: 35,
                          title: 'Identification',
                          description:
                            'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                        }),
                      ),
                      Notes: t.Optional(
                        t.Array(
                          t.String({
                            minLength: 1,
                            maxLength: 2000,
                            description: 'maxLength 2000 text',
                          }),
                          {
                            title: 'Notes',
                            description:
                              'Optional additional notes to supplement the Tier/band details',
                          },
                        ),
                      ),
                      OverdraftFeesCharges: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              OverdraftFeeChargeCap: t.Optional(
                                t.Array(
                                  t.Object(
                                    {
                                      CappingPeriod: t.Optional(
                                        t.UnionEnum(
                                          [
                                            'AcademicTerm',
                                            'Day',
                                            'Half Year',
                                            'Month',
                                            'Quarter',
                                            'Week',
                                            'Year',
                                          ],
                                          {
                                            title: 'CappingPeriod',
                                            description:
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                            default: undefined,
                                          },
                                        ),
                                      ),
                                      FeeCapAmount: t.Optional(
                                        t.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          title: 'FeeCapAmount',
                                          description: 'Cap amount charged for a fee/charge',
                                        }),
                                      ),
                                      FeeCapOccurrence: t.Optional(
                                        t.Number({
                                          format: 'float',
                                          title: 'FeeCapOccurrence',
                                          description:
                                            'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                        }),
                                      ),
                                      FeeType: t.Array(
                                        t.UnionEnum(
                                          [
                                            'ArrangedOverdraft',
                                            'EmergencyBorrowing',
                                            'BorrowingItem',
                                            'OverdraftRenewal',
                                            'AnnualReview',
                                            'OverdraftSetup',
                                            'Surcharge',
                                            'TempOverdraft',
                                            'UnauthorisedBorrowing',
                                            'UnauthorisedPaidTrans',
                                            'Other',
                                            'UnauthorisedUnpaidTrans',
                                          ],
                                          { description: 'Overdraft fee type', default: undefined },
                                        ),
                                        {
                                          minItems: 1,
                                          title: 'FeeType',
                                          description: 'Fee/charge type which is being capped',
                                        },
                                      ),
                                      MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                                        title: 'MinMaxType',
                                        description:
                                          'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                        default: undefined,
                                      }),
                                      Notes: t.Optional(
                                        t.Array(
                                          t.String({
                                            minLength: 1,
                                            maxLength: 2000,
                                            description: 'maxLength 2000 text',
                                          }),
                                          {
                                            title: 'Notes',
                                            description:
                                              'Notes related to Overdraft fee charge cap',
                                          },
                                        ),
                                      ),
                                      OtherFeeType: t.Optional(
                                        t.Array(
                                          t.Object(
                                            {
                                              Code: t.Optional(
                                                t.String({
                                                  pattern: '^\\w{0,4}$',
                                                  minLength: 0,
                                                  maxLength: 4,
                                                  title: 'Code',
                                                  description:
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                }),
                                              ),
                                              Description: t.String({
                                                minLength: 1,
                                                maxLength: 350,
                                                title: 'Description',
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                              Name: t.String({
                                                minLength: 1,
                                                maxLength: 70,
                                                title: 'Name',
                                                description: 'Long name associated with the code',
                                              }),
                                            },
                                            {
                                              description:
                                                'Other fee type code which is not available in the standard code set',
                                            },
                                          ),
                                          {
                                            title: 'OtherFeeType',
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          },
                                        ),
                                      ),
                                      OverdraftControlIndicator: t.Optional(
                                        t.Boolean({
                                          title: 'OverdraftControlIndicator',
                                          description:
                                            'Specifies for the overdraft control feature/benefit',
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                    },
                                  ),
                                  {
                                    title: 'OverdraftFeeChargeCap',
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                  },
                                ),
                              ),
                              OverdraftFeeChargeDetail: t.Array(
                                t.Object(
                                  {
                                    ApplicationFrequency: t.UnionEnum(
                                      [
                                        'AccountClosing',
                                        'AccountOpening',
                                        'AcademicTerm',
                                        'ChargingPeriod',
                                        'Daily',
                                        'PerItem',
                                        'Monthly',
                                        'OnAccountAnniversary',
                                        'Other',
                                        'PerHour',
                                        'PerOccurrence',
                                        'PerSheet',
                                        'PerTransaction',
                                        'PerTransactionAmount',
                                        'PerTransactionPercentage',
                                        'Quarterly',
                                        'SixMonthly',
                                        'StatementMonthly',
                                        'Weekly',
                                        'Yearly',
                                      ],
                                      {
                                        title: 'ApplicationFrequency',
                                        description:
                                          'Frequency at which the overdraft charge is applied to the account',
                                        default: undefined,
                                      },
                                    ),
                                    CalculationFrequency: t.Optional(
                                      t.UnionEnum(
                                        [
                                          'AccountClosing',
                                          'AccountOpening',
                                          'AcademicTerm',
                                          'ChargingPeriod',
                                          'Daily',
                                          'PerItem',
                                          'Monthly',
                                          'OnAccountAnniversary',
                                          'Other',
                                          'PerHour',
                                          'PerOccurrence',
                                          'PerSheet',
                                          'PerTransaction',
                                          'PerTransactionAmount',
                                          'PerTransactionPercentage',
                                          'Quarterly',
                                          'SixMonthly',
                                          'StatementMonthly',
                                          'Weekly',
                                          'Yearly',
                                        ],
                                        {
                                          title: 'CalculationFrequency',
                                          description:
                                            'How often is the overdraft fee/charge calculated for the account.',
                                          default: undefined,
                                        },
                                      ),
                                    ),
                                    FeeAmount: t.Optional(
                                      t.String({
                                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                        title: 'FeeAmount',
                                        description:
                                          'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                      }),
                                    ),
                                    FeeRate: t.Optional(
                                      t.String({
                                        pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                        title: 'FeeRate',
                                        description:
                                          'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                      }),
                                    ),
                                    FeeRateType: t.Optional(
                                      t.UnionEnum(['LinkedBaseRate', 'Gross', 'Net', 'Other'], {
                                        title: 'FeeRateType',
                                        description:
                                          'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                        default: undefined,
                                      }),
                                    ),
                                    FeeType: t.UnionEnum(
                                      [
                                        'ArrangedOverdraft',
                                        'EmergencyBorrowing',
                                        'BorrowingItem',
                                        'OverdraftRenewal',
                                        'AnnualReview',
                                        'OverdraftSetup',
                                        'Surcharge',
                                        'TempOverdraft',
                                        'UnauthorisedBorrowing',
                                        'UnauthorisedPaidTrans',
                                        'Other',
                                        'UnauthorisedUnpaidTrans',
                                      ],
                                      {
                                        title: 'FeeType',
                                        description: 'Overdraft fee type',
                                        default: undefined,
                                      },
                                    ),
                                    IncrementalBorrowingAmount: t.Optional(
                                      t.String({
                                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                        title: 'IncrementalBorrowingAmount',
                                        description:
                                          'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                      }),
                                    ),
                                    Notes: t.Optional(
                                      t.Array(
                                        t.String({
                                          minLength: 1,
                                          maxLength: 2000,
                                          description: 'maxLength 2000 text',
                                        }),
                                        {
                                          title: 'Notes',
                                          description:
                                            'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                        },
                                      ),
                                    ),
                                    OtherApplicationFrequency: t.Optional(
                                      t.Object(
                                        {
                                          Code: t.Optional(
                                            t.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              title: 'Code',
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Description: t.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            title: 'Description',
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                          Name: t.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            title: 'Name',
                                            description: 'Long name associated with the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          title: 'OtherApplicationFrequency',
                                          description:
                                            'Other application frequencies that are not available in the standard code list',
                                        },
                                      ),
                                    ),
                                    OtherCalculationFrequency: t.Optional(
                                      t.Object(
                                        {
                                          Code: t.Optional(
                                            t.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              title: 'Code',
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Description: t.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            title: 'Description',
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                          Name: t.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            title: 'Name',
                                            description: 'Long name associated with the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          title: 'OtherCalculationFrequency',
                                          description:
                                            'Other calculation frequency which is not available in the standard code set.',
                                        },
                                      ),
                                    ),
                                    OtherFeeRateType: t.Optional(
                                      t.Object(
                                        {
                                          Code: t.Optional(
                                            t.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              title: 'Code',
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Description: t.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            title: 'Description',
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                          Name: t.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            title: 'Name',
                                            description: 'Long name associated with the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          title: 'OtherFeeRateType',
                                          description:
                                            'Other fee rate type code which is not available in the standard code set',
                                        },
                                      ),
                                    ),
                                    OtherFeeType: t.Optional(
                                      t.Object(
                                        {
                                          Code: t.Optional(
                                            t.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              title: 'Code',
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Description: t.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            title: 'Description',
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                          Name: t.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            title: 'Name',
                                            description: 'Long name associated with the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          title: 'OtherFeeType',
                                          description:
                                            'Other Fee type which is not available in the standard code set',
                                        },
                                      ),
                                    ),
                                    OverdraftControlIndicator: t.Optional(
                                      t.Boolean({
                                        title: 'OverdraftControlIndicator',
                                        description:
                                          'Specifies for the overdraft control feature/benefit',
                                      }),
                                    ),
                                    OverdraftFeeChargeCap: t.Optional(
                                      t.Object(
                                        {
                                          CappingPeriod: t.Optional(
                                            t.UnionEnum(
                                              [
                                                'AcademicTerm',
                                                'Day',
                                                'Half Year',
                                                'Month',
                                                'Quarter',
                                                'Week',
                                                'Year',
                                              ],
                                              {
                                                title: 'CappingPeriod',
                                                description:
                                                  'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                                default: undefined,
                                              },
                                            ),
                                          ),
                                          FeeCapAmount: t.Optional(
                                            t.String({
                                              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                              title: 'FeeCapAmount',
                                              description: 'Cap amount charged for a fee/charge',
                                            }),
                                          ),
                                          FeeCapOccurrence: t.Optional(
                                            t.Number({
                                              format: 'float',
                                              title: 'FeeCapOccurrence',
                                              description:
                                                'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                            }),
                                          ),
                                          FeeType: t.Array(
                                            t.UnionEnum(
                                              [
                                                'ArrangedOverdraft',
                                                'EmergencyBorrowing',
                                                'BorrowingItem',
                                                'OverdraftRenewal',
                                                'AnnualReview',
                                                'OverdraftSetup',
                                                'Surcharge',
                                                'TempOverdraft',
                                                'UnauthorisedBorrowing',
                                                'UnauthorisedPaidTrans',
                                                'Other',
                                                'UnauthorisedUnpaidTrans',
                                              ],
                                              {
                                                description: 'Overdraft fee type',
                                                default: undefined,
                                              },
                                            ),
                                            {
                                              minItems: 1,
                                              title: 'FeeType',
                                              description: 'Fee/charge type which is being capped',
                                            },
                                          ),
                                          MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                                            title: 'MinMaxType',
                                            description:
                                              'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                            default: undefined,
                                          }),
                                          Notes: t.Optional(
                                            t.Array(
                                              t.String({
                                                minLength: 1,
                                                maxLength: 2000,
                                                description: 'maxLength 2000 text',
                                              }),
                                              {
                                                title: 'Notes',
                                                description:
                                                  'Notes related to Overdraft fee charge cap',
                                              },
                                            ),
                                          ),
                                          OtherFeeType: t.Optional(
                                            t.Array(
                                              t.Object(
                                                {
                                                  Code: t.Optional(
                                                    t.String({
                                                      pattern: '^\\w{0,4}$',
                                                      minLength: 0,
                                                      maxLength: 4,
                                                      title: 'Code',
                                                      description:
                                                        'The four letter Mnemonic used within an XML file to identify a code',
                                                    }),
                                                  ),
                                                  Description: t.String({
                                                    minLength: 1,
                                                    maxLength: 350,
                                                    title: 'Description',
                                                    description:
                                                      'Description to describe the purpose of the code',
                                                  }),
                                                  Name: t.String({
                                                    minLength: 1,
                                                    maxLength: 70,
                                                    title: 'Name',
                                                    description:
                                                      'Long name associated with the code',
                                                  }),
                                                },
                                                {
                                                  description:
                                                    'Other fee type code which is not available in the standard code set',
                                                },
                                              ),
                                              {
                                                title: 'OtherFeeType',
                                                description:
                                                  'Other fee type code which is not available in the standard code set',
                                              },
                                            ),
                                          ),
                                          OverdraftControlIndicator: t.Optional(
                                            t.Boolean({
                                              title: 'OverdraftControlIndicator',
                                              description:
                                                'Specifies for the overdraft control feature/benefit',
                                            }),
                                          ),
                                        },
                                        {
                                          additionalProperties: false,
                                          title: 'OverdraftFeeChargeCap',
                                          description:
                                            'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                        },
                                      ),
                                    ),
                                  },
                                  { description: 'Details about the fees/charges' },
                                ),
                                {
                                  minItems: 1,
                                  title: 'OverdraftFeeChargeDetail',
                                  description: 'Details about the fees/charges',
                                },
                              ),
                            },
                            { description: 'Overdraft fees and charges' },
                          ),
                          {
                            title: 'OverdraftFeesCharges',
                            description: 'Overdraft fees and charges',
                          },
                        ),
                      ),
                      OverdraftInterestChargingCoverage: t.Optional(
                        t.UnionEnum(['Tiered', 'Whole'], {
                          title: 'OverdraftInterestChargingCoverage',
                          description: 'Interest charged on whole amount or tiered/banded',
                          default: undefined,
                        }),
                      ),
                      RepresentativeAPR: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'RepresentativeAPR',
                          description:
                            'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                        }),
                      ),
                      TierValueMax: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'TierValueMax',
                          description: 'Maximum value of Overdraft Tier/Band',
                        }),
                      ),
                      TierValueMin: t.String({
                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                        title: 'TierValueMin',
                        description: 'Minimum value of Overdraft Tier/Band',
                      }),
                    },
                    { description: 'Provides overdraft details for a specific tier or band' },
                  ),
                  {
                    minItems: 1,
                    title: 'OverdraftTierBand',
                    description: 'Provides overdraft details for a specific tier or band',
                  },
                ),
                OverdraftType: t.Optional(
                  t.UnionEnum(['Committed', 'OnDemand', 'Other'], {
                    title: 'OverdraftType',
                    description:
                      "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                    default: undefined,
                  }),
                ),
                TierBandMethod: t.UnionEnum(['Tiered', 'Whole', 'Banded'], {
                  title: 'TierBandMethod',
                  description:
                    "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                  default: undefined,
                }),
              },
              { description: 'Tier band set details' },
            ),
            { minItems: 1, title: 'OverdraftTierBandSet', description: 'Tier band set details' },
          ),
        },
        {
          additionalProperties: false,
          title: 'Overdraft',
          description: 'Details about Overdraft rates, fees & charges',
        },
      ),
    ),
    ProductDetails: t.Optional(
      t.Object(
        {
          MonthlyMaximumCharge: t.Optional(
            t.String({
              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
              title: 'MonthlyMaximumCharge',
              description:
                'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
            }),
          ),
          Notes: t.Optional(
            t.Array(
              t.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
              {
                title: 'Notes',
                description: 'Optional additional notes to supplement the Core product details',
              },
            ),
          ),
          Segment: t.Optional(
            t.Array(
              t.UnionEnum(
                [
                  'Basic',
                  'BenefitAndReward',
                  'CreditInterest',
                  'Cashback',
                  'General',
                  'Graduate',
                  'Other',
                  'Overdraft',
                  'Packaged',
                  'Premium',
                  'Reward',
                  'Student',
                  'YoungAdult',
                  'Youth',
                ],
                {
                  description:
                    'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
                  default: undefined,
                },
              ),
              {
                title: 'Segment',
                description:
                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
              },
            ),
          ),
        },
        { additionalProperties: false, title: 'ProductDetails' },
      ),
    ),
  },
  { additionalProperties: false, title: 'PCA' },
)

export const PhoneNumber1Schema = t.String({
  pattern: '\\+[0-9]{1,3}-[0-9()+\\-]{1,30}',
  description:
    'Collection of information that identifies a mobile phone number, as defined by telecom services.',
})

export const PartyIdSchema = t.String({
  minLength: 1,
  maxLength: 40,
  description:
    'A unique and immutable identifier used to identify the customer resource. This identifier has no meaning to the account owner.',
})

export const PartyNumberSchema = t.String({
  minLength: 1,
  maxLength: 35,
  description: 'Number assigned by an agent to identify its customer.',
})

export const PhoneNumber0Schema = t.String({
  pattern: '\\+[0-9]{1,3}-[0-9()+\\-]{1,30}',
  description:
    'Collection of information that identifies a phone number, as defined by telecom services.',
})

export const OBPartyRelationships1Schema = t.Object(
  {
    Account: t.Optional(
      t.Object(
        {
          Id: t.String({
            minLength: 1,
            maxLength: 40,
            description:
              'Unique identification as assigned by the ASPSP to uniquely identify the related resource.',
          }),
          Related: t.String({
            format: 'uri',
            description: 'Absolute URI to the related resource.',
          }),
        },
        { description: 'Relationship to the Account resource.' },
      ),
    ),
  },
  { description: "The Party's relationships with other resources." },
)

export const OBParty2Schema = t.Object(
  {
    AccountRole: t.Optional(OBExternalAccountRole1CodeSchema),
    Address: t.Optional(
      t.Array(
        t.Object(
          {
            AddressLine: t.Optional(
              t.Array(
                t.String({
                  minLength: 1,
                  maxLength: 70,
                  description:
                    'Information that locates and identifies a specific address, as defined by postal services, that is presented in free format text.',
                }),
                { minItems: 0, maxItems: 5 },
              ),
            ),
            AddressType: t.Optional(OBAddressTypeCodeSchema),
            BuildingNumber: t.Optional(BuildingNumberSchema),
            Country: CountryCodeSchema,
            CountrySubDivision: t.Optional(CountrySubDivisionSchema),
            PostCode: t.Optional(PostCodeSchema),
            StreetName: t.Optional(StreetNameSchema),
            TownName: t.Optional(TownNameSchema),
          },
          { description: 'Postal address of a party.' },
        ),
      ),
    ),
    BeneficialOwnership: t.Optional(t.Boolean()),
    EmailAddress: t.Optional(EmailAddressSchema),
    FullLegalName: t.Optional(FullLegalNameSchema),
    LegalStructure: t.Optional(OBExternalLegalStructureType1CodeSchema),
    Mobile: t.Optional(PhoneNumber1Schema),
    Name: t.Optional(Name3Schema),
    PartyId: PartyIdSchema,
    PartyNumber: t.Optional(PartyNumberSchema),
    PartyType: t.Optional(OBExternalPartyType1CodeSchema),
    Phone: t.Optional(PhoneNumber0Schema),
    Relationships: t.Optional(OBPartyRelationships1Schema),
  },
  { additionalProperties: false },
)

export const OBRate10Schema = t.Number({
  description:
    'Rate charged for Statement Fee (where it is charged in terms of a rate rather than an amount)',
})

export const OBRate11Schema = t.Number({
  description:
    'field representing a percentage (e.g. 0.05 represents 5% and 0.9525 represents 95.25%). Note the number of decimal places may vary.',
})

export const OBReadAccount6Schema = t.Object(
  {
    Data: t.Object({ Account: t.Optional(t.Array(OBAccount6Schema)) }),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBReadBalance1Schema = t.Object(
  {
    Data: t.Object({
      Balance: t.Array(
        t.Object(
          {
            AccountId: AccountIdSchema,
            Amount: t.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCode1Schema,
              },
              { description: 'Amount of money of the cash balance.' },
            ),
            CreditDebitIndicator: OBCreditDebitCode2Schema,
            CreditLine: t.Optional(
              t.Array(
                t.Object(
                  {
                    Amount: t.Optional(
                      t.Object(
                        {
                          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                          Currency: ActiveOrHistoricCurrencyCode1Schema,
                        },
                        { description: 'Amount of money of the credit line.' },
                      ),
                    ),
                    Included: t.Boolean({
                      description:
                        'Indicates whether or not the credit line is included in the balance of the account.\nUsage: If not present, credit line is not included in the balance amount of the account.',
                    }),
                    Type: t.Optional(
                      t.UnionEnum(['Available', 'Credit', 'Emergency', 'Pre-Agreed', 'Temporary'], {
                        description: 'Limit type, in a coded form.',
                        default: undefined,
                      }),
                    ),
                  },
                  { description: 'Set of elements used to provide details on the credit line.' },
                ),
              ),
            ),
            DateTime: t.Date({
              description:
                'Indicates the date (and time) of the balance.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Type: OBBalanceType1CodeSchema,
          },
          { description: 'Set of elements used to define the balance details.' },
        ),
        { minItems: 1 },
      ),
    }),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBReadBeneficiary5Schema = t.Object(
  {
    Data: t.Object({ Beneficiary: t.Optional(t.Array(OBBeneficiary5Schema)) }),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBRisk2Schema = t.Object(
  {},
  {
    additionalProperties: false,
    description:
      'The Risk section is sent by the initiating party to the ASPSP. It is used to specify additional details for risk scoring for Account Info.',
  },
)

export const OBReadConsent1Schema = t.Object(
  {
    Data: t.Object({
      ExpirationDateTime: t.Optional(
        t.Date({
          description:
            'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      Permissions: t.Array(
        t.UnionEnum(
          [
            'ReadAccountsBasic',
            'ReadAccountsDetail',
            'ReadBalances',
            'ReadBeneficiariesBasic',
            'ReadBeneficiariesDetail',
            'ReadDirectDebits',
            'ReadOffers',
            'ReadPAN',
            'ReadParty',
            'ReadPartyPSU',
            'ReadProducts',
            'ReadScheduledPaymentsBasic',
            'ReadScheduledPaymentsDetail',
            'ReadStandingOrdersBasic',
            'ReadStandingOrdersDetail',
            'ReadStatementsBasic',
            'ReadStatementsDetail',
            'ReadTransactionsBasic',
            'ReadTransactionsCredits',
            'ReadTransactionsDebits',
            'ReadTransactionsDetail',
          ],
          {
            description:
              'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
            default: undefined,
          },
        ),
        { minItems: 1 },
      ),
      TransactionFromDateTime: t.Optional(
        t.Date({
          description:
            'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      TransactionToDateTime: t.Optional(
        t.Date({
          description:
            'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
    }),
    Risk: OBRisk2Schema,
  },
  { additionalProperties: false },
)

export const OBReadConsentResponse1Schema = t.Object(
  {
    Data: t.Object({
      ConsentId: t.String({
        minLength: 1,
        maxLength: 128,
        description:
          'Unique identification as assigned to identify the account access consent resource.',
      }),
      CreationDateTime: CreationDateTimeSchema,
      ExpirationDateTime: t.Optional(
        t.Date({
          description:
            'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      Permissions: t.Array(
        t.UnionEnum(
          [
            'ReadAccountsBasic',
            'ReadAccountsDetail',
            'ReadBalances',
            'ReadBeneficiariesBasic',
            'ReadBeneficiariesDetail',
            'ReadDirectDebits',
            'ReadOffers',
            'ReadPAN',
            'ReadParty',
            'ReadPartyPSU',
            'ReadProducts',
            'ReadScheduledPaymentsBasic',
            'ReadScheduledPaymentsDetail',
            'ReadStandingOrdersBasic',
            'ReadStandingOrdersDetail',
            'ReadStatementsBasic',
            'ReadStatementsDetail',
            'ReadTransactionsBasic',
            'ReadTransactionsCredits',
            'ReadTransactionsDebits',
            'ReadTransactionsDetail',
          ],
          {
            description:
              'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
            default: undefined,
          },
        ),
        { minItems: 1 },
      ),
      Status: t.UnionEnum(['Authorised', 'AwaitingAuthorisation', 'Rejected', 'Revoked'], {
        description: 'Specifies the status of consent resource in code form.',
        default: undefined,
      }),
      StatusUpdateDateTime: StatusUpdateDateTimeSchema,
      TransactionFromDateTime: t.Optional(
        t.Date({
          description:
            'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      TransactionToDateTime: t.Optional(
        t.Date({
          description:
            'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
    }),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
    Risk: OBRisk2Schema,
  },
  { additionalProperties: false },
)

export const StartDateTimeSchema = t.Date({
  description:
    'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const StatementIdSchema = t.String({
  minLength: 1,
  maxLength: 40,
  description:
    'Unique identifier for the statement resource within an servicing institution. This identifier is both unique and immutable.',
})

export const RateSchema = t.String({
  pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
  description: 'Rate associated with the statement rate type.',
})

export const StatementReferenceSchema = t.String({
  minLength: 1,
  maxLength: 35,
  description:
    'Unique reference for the statement. This reference may be optionally populated if available.',
})

export const ValueSchema = t.String({
  minLength: 1,
  maxLength: 40,
  description: 'Value associated with the statement value type.',
})

export const OBStatement2Schema = t.Object(
  {
    AccountId: AccountIdSchema,
    CreationDateTime: CreationDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    StartDateTime: StartDateTimeSchema,
    StatementAmount: t.Optional(
      t.Array(
        t.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount8Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBExternalStatementAmountType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a generic amount for the statement resource.',
          },
        ),
      ),
    ),
    StatementBenefit: t.Optional(
      t.Array(
        t.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
            Type: OBExternalStatementBenefitType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
          },
        ),
      ),
    ),
    StatementDateTime: t.Optional(
      t.Array(
        t.Object(
          { DateTime: DateTimeSchema, Type: OBExternalStatementDateTimeType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic date time for the statement resource.',
          },
        ),
      ),
    ),
    StatementDescription: t.Optional(
      t.Array(
        t.String({
          minLength: 1,
          maxLength: 500,
          description: 'Other descriptions that may be available for the statement resource.',
        }),
      ),
    ),
    StatementFee: t.Optional(
      t.Array(
        t.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Description: t.Optional(Description1Schema),
            Frequency: t.Optional(OBExternalStatementFeeFrequency1CodeSchema),
            Rate: t.Optional(OBRate10Schema),
            RateType: t.Optional(OBExternalStatementFeeRateType1CodeSchema),
            Type: OBExternalStatementFeeType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a fee for the statement resource.',
          },
        ),
      ),
    ),
    StatementId: t.Optional(StatementIdSchema),
    StatementInterest: t.Optional(
      t.Array(
        t.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Description: t.Optional(Description2Schema),
            Frequency: t.Optional(OBExternalStatementInterestFrequency1CodeSchema),
            Rate: t.Optional(OBRate11Schema),
            RateType: t.Optional(OBExternalStatementInterestRateType1CodeSchema),
            Type: OBExternalStatementInterestType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
          },
        ),
      ),
    ),
    StatementRate: t.Optional(
      t.Array(
        t.Object(
          { Rate: RateSchema, Type: OBExternalStatementRateType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic rate related to the statement resource.',
          },
        ),
      ),
    ),
    StatementReference: t.Optional(StatementReferenceSchema),
    StatementValue: t.Optional(
      t.Array(
        t.Object(
          { Type: OBExternalStatementValueType1CodeSchema, Value: ValueSchema },
          {
            description:
              'Set of elements used to provide details of a generic number value related to the statement resource.',
          },
        ),
      ),
    ),
    Type: OBExternalStatementType1CodeSchema,
  },
  { additionalProperties: false, description: 'Provides further details on a statement resource.' },
)

export const OBReadDataStatement2Schema = t.Object(
  { Statement: t.Optional(t.Array(OBStatement2Schema)) },
  { additionalProperties: false },
)

export const OBTransactionCashBalanceSchema = t.Object(
  {
    Amount: t.Object(
      {
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCode1Schema,
      },
      {
        description:
          'Amount of money of the cash balance after a transaction entry is applied to the account..',
      },
    ),
    CreditDebitIndicator: OBCreditDebitCode2Schema,
    Type: OBBalanceType1CodeSchema,
  },
  {
    additionalProperties: false,
    description:
      'Set of elements used to define the balance as a numerical representation of the net increases and decreases in an account after a transaction entry is applied to the account.',
  },
)

export const OBTransactionCardInstrument1Schema = t.Object(
  {
    AuthorisationType: t.Optional(
      t.UnionEnum(['ConsumerDevice', 'Contactless', 'None', 'PIN'], {
        description: 'The card authorisation type.',
        default: undefined,
      }),
    ),
    CardSchemeName: t.UnionEnum(['AmericanExpress', 'Diners', 'Discover', 'MasterCard', 'VISA'], {
      description: 'Name of the card scheme.',
      default: undefined,
    }),
    Identification: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 34,
        description:
          'Identification assigned by an institution to identify the card instrument used in the transaction. This identification is known by the account owner, and may be masked.',
      }),
    ),
    Name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 70,
        description: 'Name of the cardholder using the card instrument.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Set of elements to describe the card instrument used in the transaction.',
  },
)

export const ProprietaryBankTransactionCodeStructure1Schema = t.Object(
  {
    Code: t.String({
      minLength: 1,
      maxLength: 35,
      description: 'Proprietary bank transaction code to identify the underlying transaction.',
    }),
    Issuer: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description: 'Identification of the issuer of the proprietary bank transaction code.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Set of elements to fully identify a proprietary bank transaction code.',
  },
)

export const TransactionIdSchema = t.String({
  minLength: 1,
  maxLength: 210,
  description:
    'Unique identifier for the transaction within an servicing institution. This identifier is both unique and immutable.',
})

export const TransactionInformationSchema = t.String({
  minLength: 1,
  maxLength: 500,
  description:
    'Further details of the transaction. \nThis is the transaction narrative, which is unstructured text.',
})

export const OBTransactionMutability1CodeSchema = t.UnionEnum(['Mutable', 'Immutable'], {
  description: 'Specifies the Mutability of the Transaction record.',
  default: undefined,
})

export const TransactionReferenceSchema = t.String({
  minLength: 1,
  maxLength: 210,
  description:
    'Unique reference for the transaction. This reference is optionally populated, and may as an example be the FPID in the Faster Payments context.',
})

export const ValueDateTimeSchema = t.Date({
  description:
    'Date and time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const OBTransaction6Schema = t.Object(
  {
    AccountId: AccountIdSchema,
    AddressLine: t.Optional(AddressLineSchema),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    Balance: t.Optional(OBTransactionCashBalanceSchema),
    BankTransactionCode: t.Optional(OBBankTransactionCodeStructure1Schema),
    BookingDateTime: BookingDateTimeSchema,
    CardInstrument: t.Optional(OBTransactionCardInstrument1Schema),
    ChargeAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount10Schema),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    CreditorAccount: t.Optional(OBCashAccount60Schema),
    CreditorAgent: t.Optional(OBBranchAndFinancialInstitutionIdentification61Schema),
    CurrencyExchange: t.Optional(OBCurrencyExchange5Schema),
    DebtorAccount: t.Optional(OBCashAccount61Schema),
    DebtorAgent: t.Optional(OBBranchAndFinancialInstitutionIdentification62Schema),
    MerchantDetails: t.Optional(OBMerchantDetails1Schema),
    ProprietaryBankTransactionCode: t.Optional(ProprietaryBankTransactionCodeStructure1Schema),
    StatementReference: t.Optional(t.Array(StatementReferenceSchema)),
    Status: OBEntryStatus1CodeSchema,
    SupplementaryData: t.Optional(OBSupplementaryData1Schema),
    TransactionId: t.Optional(TransactionIdSchema),
    TransactionInformation: t.Optional(TransactionInformationSchema),
    TransactionMutability: t.Optional(OBTransactionMutability1CodeSchema),
    TransactionReference: t.Optional(TransactionReferenceSchema),
    ValueDateTime: t.Optional(ValueDateTimeSchema),
  },
  {
    additionalProperties: false,
    description: 'Provides further details on an entry in the report.',
  },
)

export const OBReadDataTransaction6Schema = t.Object(
  { Transaction: t.Optional(t.Array(OBTransaction6Schema)) },
  { additionalProperties: false },
)

export const PreviousPaymentDateTimeSchema = t.Date({
  description:
    'Date of most recent direct debit collection.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const OBReadDirectDebit2Schema = t.Object(
  {
    Data: t.Object({
      DirectDebit: t.Optional(
        t.Array(
          t.Object(
            {
              AccountId: AccountIdSchema,
              DirectDebitId: t.Optional(DirectDebitIdSchema),
              DirectDebitStatusCode: t.Optional(OBExternalDirectDebitStatus1CodeSchema),
              Frequency: t.Optional(
                t.String({
                  description:
                    'Regularity with which direct debit instructions are to be created and processed.',
                }),
              ),
              MandateIdentification: MandateIdentificationSchema,
              Name: Name2Schema,
              PreviousPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount0Schema),
              PreviousPaymentDateTime: t.Optional(PreviousPaymentDateTimeSchema),
            },
            { description: 'Account to or from which a cash entry is made.' },
          ),
        ),
      ),
    }),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBReadOffer1Schema = t.Object(
  {
    Data: t.Object({
      Offer: t.Optional(
        t.Array(
          t.Object({
            AccountId: AccountIdSchema,
            Amount: t.Optional(
              t.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                },
                { description: 'Amount of money associated with the offer type.' },
              ),
            ),
            Description: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 500,
                description: 'Further details of the offer.',
              }),
            ),
            EndDateTime: t.Optional(
              t.Date({
                description:
                  'Date and time at which the offer ends.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            Fee: t.Optional(
              t.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                },
                { description: 'Fee associated with the offer type.' },
              ),
            ),
            OfferId: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 40,
                description:
                  'A unique and immutable identifier used to identify the offer resource. This identifier has no meaning to the account owner.',
              }),
            ),
            OfferType: t.Optional(
              t.UnionEnum(
                ['BalanceTransfer', 'LimitIncrease', 'MoneyTransfer', 'Other', 'PromotionalRate'],
                { description: 'Offer type, in a coded form.', default: undefined },
              ),
            ),
            Rate: t.Optional(
              t.String({
                pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                description: 'Rate associated with the offer type.',
              }),
            ),
            StartDateTime: t.Optional(
              t.Date({
                description:
                  'Date and time at which the offer starts.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            Term: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 500,
                description: 'Further details of the term of the offer.',
              }),
            ),
            URL: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 256,
                description:
                  'URL (Uniform Resource Locator) where documentation on the offer can be found',
              }),
            ),
            Value: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Value associated with the offer type.',
              }),
            ),
          }),
        ),
      ),
    }),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBReadParty2Schema = t.Object(
  {
    Data: t.Object({ Party: t.Optional(OBParty2Schema) }),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBReadParty3Schema = t.Object(
  {
    Data: t.Object({ Party: t.Optional(t.Array(OBParty2Schema)) }),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBInterestCalculationMethod1CodeSchema = t.UnionEnum(['ITCO', 'ITOT', 'ITSI'], {
  description: 'Methods of calculating interest',
  default: undefined,
})

export const OBCodeMnemonicSchema = t.String({
  pattern: '^\\\\w{0,4}$',
  description: 'The four letter Mnemonic used within an XML file to identify a code',
})

export const OBOtherCodeType10Schema = t.Object(
  { Code: t.Optional(OBCodeMnemonicSchema), Description: Description3Schema, Name: Name4Schema },
  { additionalProperties: false },
)

export const OBInterestFixedVariableType1CodeSchema = t.UnionEnum(['INFI', 'INVA'], {
  description: 'Type of interest rate, Fixed or Variable',
  default: undefined,
})

export const OBOtherCodeType11Schema = t.Object(
  { Code: t.Optional(OBCodeMnemonicSchema), Description: Description3Schema, Name: Name4Schema },
  {
    additionalProperties: false,
    description: 'Other application frequencies that are not available in the standard code list',
  },
)

export const OBOtherCodeType12Schema = t.Object(
  { Code: t.Optional(OBCodeMnemonicSchema), Description: Description3Schema, Name: Name4Schema },
  {
    additionalProperties: false,
    description: 'Other calculation frequency which is not available in the standard code set.',
  },
)

export const OBFeeFrequency1Code4Schema = t.UnionEnum(
  [
    'FEAC',
    'FEAO',
    'FECP',
    'FEDA',
    'FEHO',
    'FEI',
    'FEMO',
    'FEOA',
    'FEOT',
    'FEPC',
    'FEPH',
    'FEPO',
    'FEPS',
    'FEPT',
    'FEPTA',
    'FEPTP',
    'FEQU',
    'FESM',
    'FEST',
    'FEWE',
    'FEYE',
  ],
  {
    description: 'Period e.g. day, week, month etc. for which the fee/charge is capped',
    default: undefined,
  },
)

export const OBAmount14Schema = t.String({
  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
})

export const OBMinMaxType1CodeSchema = t.UnionEnum(['FMMN', 'FMMX'], {
  description: 'Min Max type',
  default: undefined,
})

export const OBFeeFrequency1Code2Schema = t.UnionEnum(
  [
    'FEAC',
    'FEAO',
    'FECP',
    'FEDA',
    'FEHO',
    'FEI',
    'FEMO',
    'FEOA',
    'FEOT',
    'FEPC',
    'FEPH',
    'FEPO',
    'FEPS',
    'FEPT',
    'FEPTA',
    'FEPTP',
    'FEQU',
    'FESM',
    'FEST',
    'FEWE',
    'FEYE',
  ],
  { description: 'How frequently the fee/charge is applied to the account', default: undefined },
)

export const OBFeeFrequency1Code3Schema = t.UnionEnum(
  [
    'FEAC',
    'FEAO',
    'FECP',
    'FEDA',
    'FEHO',
    'FEI',
    'FEMO',
    'FEOA',
    'FEOT',
    'FEPC',
    'FEPH',
    'FEPO',
    'FEPS',
    'FEPT',
    'FEPTA',
    'FEPTP',
    'FEQU',
    'FESM',
    'FEST',
    'FEWE',
    'FEYE',
  ],
  { description: 'How frequently the fee/charge is calculated', default: undefined },
)

export const OBAmount13Schema = t.String({
  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
})

export const OBRate112Schema = t.String({
  pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
})

export const OBInterestRateType1Code1Schema = t.UnionEnum(
  ['INBB', 'INFR', 'INGR', 'INLR', 'INNE', 'INOT'],
  {
    description:
      'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
    default: undefined,
  },
)

export const OBFeeType1CodeSchema = t.UnionEnum(
  ['FEPF', 'FTOT', 'FYAF', 'FYAM', 'FYAQ', 'FYCP', 'FYDB', 'FYMI', 'FYXX'],
  { description: 'Fee/Charge Type', default: undefined },
)

export const OBOtherCodeType16Schema = t.Object(
  { Code: t.Optional(OBCodeMnemonicSchema), Description: Description3Schema, Name: Name4Schema },
  {
    additionalProperties: false,
    description: 'Other application frequencies not covered in the standard code list',
  },
)

export const OBOtherCodeType17Schema = t.Object(
  { Code: t.Optional(OBCodeMnemonicSchema), Description: Description3Schema, Name: Name4Schema },
  {
    additionalProperties: false,
    description: 'Other calculation frequency which is not available in standard code set.',
  },
)

export const OBOtherCodeType15Schema = t.Object(
  { Code: t.Optional(OBCodeMnemonicSchema), Description: Description3Schema, Name: Name4Schema },
  {
    additionalProperties: false,
    description: 'Other fee rate type which is not in the standard rate type list',
  },
)

export const OBFeeCategory1CodeSchema = t.UnionEnum(['FCOT', 'FCRE', 'FCSV'], {
  description: 'Categorisation of fees and charges into standard categories.',
  default: undefined,
})

export const OBOtherFeeChargeDetailTypeSchema = t.Object(
  {
    Code: t.Optional(OBCodeMnemonicSchema),
    Description: Description3Schema,
    FeeCategory: OBFeeCategory1CodeSchema,
    Name: Name4Schema,
  },
  {
    additionalProperties: false,
    description: 'Other Fee/charge type which is not available in the standard code set',
  },
)

export const OBPeriod1CodeSchema = t.UnionEnum(
  ['PACT', 'PDAY', 'PHYR', 'PMTH', 'PQTR', 'PWEK', 'PYER'],
  {
    description: 'Period e.g. day, week, month etc. for which the fee/charge is capped',
    default: undefined,
  },
)

export const OBOtherCodeType18Schema = t.Object(
  { Code: t.Optional(OBCodeMnemonicSchema), Description: Description3Schema, Name: Name4Schema },
  {
    additionalProperties: false,
    description: 'Other fee rate type which is not available in the standard code set',
  },
)

export const OBAmount10Schema = t.String({
  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
  description: 'Cap amount charged for a fee/charge',
})

export const OBFeeFrequency1Code0Schema = t.UnionEnum(
  [
    'FEAC',
    'FEAO',
    'FECP',
    'FEDA',
    'FEHO',
    'FEI',
    'FEMO',
    'FEOA',
    'FEOT',
    'FEPC',
    'FEPH',
    'FEPO',
    'FEPS',
    'FEPT',
    'FEPTA',
    'FEPTP',
    'FEQU',
    'FESM',
    'FEST',
    'FEWE',
    'FEYE',
  ],
  {
    description: 'Frequency at which the overdraft charge is applied to the account',
    default: undefined,
  },
)

export const OBFeeFrequency1Code1Schema = t.UnionEnum(
  [
    'FEAC',
    'FEAO',
    'FECP',
    'FEDA',
    'FEHO',
    'FEI',
    'FEMO',
    'FEOA',
    'FEOT',
    'FEPC',
    'FEPH',
    'FEPO',
    'FEPS',
    'FEPT',
    'FEPTA',
    'FEPTP',
    'FEQU',
    'FESM',
    'FEST',
    'FEWE',
    'FEYE',
  ],
  {
    description: 'How often is the overdraft fee/charge calculated for the account.',
    default: undefined,
  },
)

export const OBAmount12Schema = t.String({
  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
})

export const OBRate102Schema = t.String({
  pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
})

export const OBInterestRateType1Code0Schema = t.UnionEnum(
  ['INBB', 'INFR', 'INGR', 'INLR', 'INNE', 'INOT'],
  {
    description:
      'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
    default: undefined,
  },
)

export const OBOverdraftFeeType1CodeSchema = t.UnionEnum(
  ['FBAO', 'FBAR', 'FBEB', 'FBIT', 'FBOR', 'FBOS', 'FBSC', 'FBTO', 'FBUB', 'FBUT', 'FTOT', 'FTUT'],
  { description: 'Overdraft fee type', default: undefined },
)

export const OBAmount11Schema = t.String({
  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
})

export const OBOtherCodeType14Schema = t.Object(
  { Code: t.Optional(OBCodeMnemonicSchema), Description: Description3Schema, Name: Name4Schema },
  {
    additionalProperties: false,
    description: 'Other fee rate type code which is not available in the standard code set',
  },
)

export const OBOtherCodeType13Schema = t.Object(
  { Code: t.Optional(OBCodeMnemonicSchema), Description: Description3Schema, Name: Name4Schema },
  {
    additionalProperties: false,
    description: 'Other Fee type which is not available in the standard code set',
  },
)

export const OBReadProduct2Schema = t.Object(
  {
    Data: t.Object(
      {
        Product: t.Optional(
          t.Array(
            t.Object(
              {
                AccountId: AccountIdSchema,
                BCA: t.Optional(OBBCAData1Schema),
                MarketingStateId: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 35,
                    description:
                      'Unique and unambiguous identification of a  Product Marketing State.',
                  }),
                ),
                OtherProductType: t.Optional(
                  t.Object(
                    {
                      CreditInterest: t.Optional(
                        t.Object(
                          {
                            TierBandSet: t.Array(
                              t.Object(
                                {
                                  CalculationMethod: t.Optional(
                                    OBInterestCalculationMethod1CodeSchema,
                                  ),
                                  Destination: t.UnionEnum(['INOT', 'INPA', 'INSC'], {
                                    description:
                                      'Describes whether accrued interest is payable only to the BCA or to another bank account',
                                    default: undefined,
                                  }),
                                  Notes: t.Optional(
                                    t.Array(
                                      t.String({
                                        minLength: 1,
                                        maxLength: 2000,
                                        description:
                                          'Optional additional notes to supplement the Tier Band Set details',
                                      }),
                                    ),
                                  ),
                                  OtherCalculationMethod: t.Optional(OBOtherCodeType10Schema),
                                  OtherDestination: t.Optional(OBOtherCodeType10Schema),
                                  TierBand: t.Array(
                                    t.Object(
                                      {
                                        AER: t.String({
                                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                          description:
                                            'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                                        }),
                                        ApplicationFrequency: t.UnionEnum(
                                          [
                                            'FQAT',
                                            'FQDY',
                                            'FQHY',
                                            'FQMY',
                                            'FQOT',
                                            'FQQY',
                                            'FQSD',
                                            'FQWY',
                                            'FQYY',
                                          ],
                                          {
                                            description:
                                              "How often is interest applied to the Product for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's account.",
                                            default: undefined,
                                          },
                                        ),
                                        BankInterestRate: t.Optional(
                                          t.String({
                                            pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                            description: 'Bank Interest for the product',
                                          }),
                                        ),
                                        BankInterestRateType: t.Optional(
                                          t.UnionEnum(
                                            ['INBB', 'INFR', 'INGR', 'INLR', 'INNE', 'INOT'],
                                            {
                                              description:
                                                "Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the account holder's account.",
                                              default: undefined,
                                            },
                                          ),
                                        ),
                                        CalculationFrequency: t.Optional(
                                          t.UnionEnum(
                                            [
                                              'FQAT',
                                              'FQDY',
                                              'FQHY',
                                              'FQMY',
                                              'FQOT',
                                              'FQQY',
                                              'FQSD',
                                              'FQWY',
                                              'FQYY',
                                            ],
                                            {
                                              description:
                                                'How often is credit interest calculated for the account.',
                                              default: undefined,
                                            },
                                          ),
                                        ),
                                        DepositInterestAppliedCoverage: t.Optional(
                                          t.UnionEnum(['INBA', 'INTI', 'INWH'], {
                                            description: 'Amount on which Interest applied.',
                                            default: undefined,
                                          }),
                                        ),
                                        FixedVariableInterestRateType:
                                          OBInterestFixedVariableType1CodeSchema,
                                        Identification: t.Optional(
                                          t.String({
                                            minLength: 1,
                                            maxLength: 35,
                                            description:
                                              'Unique and unambiguous identification of a  Tier Band for the Product.',
                                          }),
                                        ),
                                        Notes: t.Optional(
                                          t.Array(
                                            t.String({
                                              minLength: 1,
                                              maxLength: 2000,
                                              description:
                                                'Optional additional notes to supplement the Tier Band details',
                                            }),
                                          ),
                                        ),
                                        OtherApplicationFrequency:
                                          t.Optional(OBOtherCodeType11Schema),
                                        OtherBankInterestType: t.Optional(
                                          t.Object(
                                            {
                                              Code: t.Optional(OBCodeMnemonicSchema),
                                              Description: Description3Schema,
                                              Name: Name4Schema,
                                            },
                                            {
                                              description:
                                                'Other interest rate types which are not available in the standard code list',
                                            },
                                          ),
                                        ),
                                        OtherCalculationFrequency:
                                          t.Optional(OBOtherCodeType12Schema),
                                        TierValueMaximum: t.Optional(
                                          t.String({
                                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                            description:
                                              'Maximum deposit value for which the credit interest tier applies.',
                                          }),
                                        ),
                                        TierValueMinimum: t.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          description:
                                            'Minimum deposit value for which the credit interest tier applies.',
                                        }),
                                      },
                                      { description: 'Tier Band Details' },
                                    ),
                                    { minItems: 1 },
                                  ),
                                  TierBandMethod: t.UnionEnum(['INBA', 'INTI', 'INWH'], {
                                    description:
                                      "The methodology of how credit interest is paid/applied. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the product holder's account balance",
                                    default: undefined,
                                  }),
                                },
                                {
                                  description:
                                    'The group of tiers or bands for which credit interest can be applied.',
                                },
                              ),
                              { minItems: 1 },
                            ),
                          },
                          {
                            description:
                              'Details about the interest that may be payable to the Account holders',
                          },
                        ),
                      ),
                      Description: t.String({
                        minLength: 1,
                        maxLength: 350,
                        description: 'Description of the Product associated with the account',
                      }),
                      LoanInterest: t.Optional(
                        t.Object(
                          {
                            LoanInterestTierBandSet: t.Array(
                              t.Object(
                                {
                                  CalculationMethod: OBInterestCalculationMethod1CodeSchema,
                                  Identification: t.Optional(
                                    t.String({
                                      minLength: 1,
                                      maxLength: 35,
                                      description:
                                        'Loan interest tierbandset identification. Used by  loan providers for internal use purpose.',
                                    }),
                                  ),
                                  LoanInterestFeesCharges: t.Optional(
                                    t.Array(
                                      t.Object(
                                        {
                                          LoanInterestFeeChargeCap: t.Optional(
                                            t.Array(
                                              t.Object(
                                                {
                                                  CappingPeriod: t.Optional(
                                                    OBFeeFrequency1Code4Schema,
                                                  ),
                                                  FeeCapAmount: t.Optional(OBAmount14Schema),
                                                  FeeCapOccurrence: t.Optional(Number1Schema),
                                                  FeeType: t.Array(
                                                    t.UnionEnum(
                                                      [
                                                        'FEPF',
                                                        'FTOT',
                                                        'FYAF',
                                                        'FYAM',
                                                        'FYAQ',
                                                        'FYCP',
                                                        'FYDB',
                                                        'FYMI',
                                                        'FYXX',
                                                      ],
                                                      {
                                                        description:
                                                          'Fee/charge type which is being capped',
                                                        default: undefined,
                                                      },
                                                    ),
                                                    { minItems: 1 },
                                                  ),
                                                  MinMaxType: OBMinMaxType1CodeSchema,
                                                  Notes: t.Optional(
                                                    t.Array(
                                                      t.String({
                                                        minLength: 1,
                                                        maxLength: 2000,
                                                        description:
                                                          'Free text for adding  extra details for fee charge cap',
                                                      }),
                                                    ),
                                                  ),
                                                  OtherFeeType: t.Optional(
                                                    t.Array(
                                                      t.Object(
                                                        {
                                                          Code: t.Optional(OBCodeMnemonicSchema),
                                                          Description: Description3Schema,
                                                          Name: Name4Schema,
                                                        },
                                                        {
                                                          description:
                                                            'Other fee type code which is not available in the standard code set',
                                                        },
                                                      ),
                                                    ),
                                                  ),
                                                },
                                                {
                                                  description:
                                                    'Details about any caps (minimum/maximum charges) that apply to a particular fee/charge',
                                                },
                                              ),
                                            ),
                                          ),
                                          LoanInterestFeeChargeDetail: t.Array(
                                            t.Object(
                                              {
                                                ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                                CalculationFrequency: OBFeeFrequency1Code3Schema,
                                                FeeAmount: t.Optional(OBAmount13Schema),
                                                FeeRate: t.Optional(OBRate112Schema),
                                                FeeRateType: t.Optional(
                                                  OBInterestRateType1Code1Schema,
                                                ),
                                                FeeType: OBFeeType1CodeSchema,
                                                NegotiableIndicator: t.Optional(
                                                  t.Boolean({
                                                    description:
                                                      'Fee/charge which is usually negotiable rather than a fixed amount',
                                                  }),
                                                ),
                                                Notes: t.Optional(
                                                  t.Array(
                                                    t.String({
                                                      minLength: 1,
                                                      maxLength: 2000,
                                                      description:
                                                        'Optional additional notes to supplement the fee/charge details.',
                                                    }),
                                                  ),
                                                ),
                                                OtherApplicationFrequency:
                                                  t.Optional(OBOtherCodeType16Schema),
                                                OtherCalculationFrequency:
                                                  t.Optional(OBOtherCodeType17Schema),
                                                OtherFeeRateType:
                                                  t.Optional(OBOtherCodeType15Schema),
                                                OtherFeeType: t.Optional(
                                                  OBOtherFeeChargeDetailTypeSchema,
                                                ),
                                              },
                                              { description: 'Other fees/charges details' },
                                            ),
                                            { minItems: 1 },
                                          ),
                                        },
                                        {
                                          description:
                                            'Contains details of fees and charges which are not associated with either LoanRepayment or features/benefits',
                                        },
                                      ),
                                    ),
                                  ),
                                  LoanInterestTierBand: t.Array(
                                    t.Object(
                                      {
                                        FixedVariableInterestRateType:
                                          OBInterestFixedVariableType1CodeSchema,
                                        Identification: t.Optional(
                                          t.String({
                                            minLength: 1,
                                            maxLength: 35,
                                            description:
                                              'Unique and unambiguous identification of a  Tier Band for a SME Loan.',
                                          }),
                                        ),
                                        LoanInterestFeesCharges: t.Optional(
                                          t.Array(
                                            t.Object(
                                              {
                                                LoanInterestFeeChargeCap: t.Optional(
                                                  t.Array(
                                                    t.Object(
                                                      {
                                                        CappingPeriod: t.Optional(
                                                          OBFeeFrequency1Code4Schema,
                                                        ),
                                                        FeeCapAmount: t.Optional(OBAmount14Schema),
                                                        FeeCapOccurrence: t.Optional(Number1Schema),
                                                        FeeType: t.Array(
                                                          t.UnionEnum(
                                                            [
                                                              'FEPF',
                                                              'FTOT',
                                                              'FYAF',
                                                              'FYAM',
                                                              'FYAQ',
                                                              'FYCP',
                                                              'FYDB',
                                                              'FYMI',
                                                              'FYXX',
                                                            ],
                                                            {
                                                              description:
                                                                'Fee/charge type which is being capped',
                                                              default: undefined,
                                                            },
                                                          ),
                                                          { minItems: 1 },
                                                        ),
                                                        MinMaxType: OBMinMaxType1CodeSchema,
                                                        Notes: t.Optional(
                                                          t.Array(
                                                            t.String({
                                                              minLength: 1,
                                                              maxLength: 2000,
                                                              description:
                                                                'Free text for adding  extra details for fee charge cap',
                                                            }),
                                                          ),
                                                        ),
                                                        OtherFeeType: t.Optional(
                                                          t.Array(
                                                            t.Object(
                                                              {
                                                                Code: t.Optional(
                                                                  OBCodeMnemonicSchema,
                                                                ),
                                                                Description: Description3Schema,
                                                                Name: Name4Schema,
                                                              },
                                                              {
                                                                description:
                                                                  'Other fee type code which is not available in the standard code set',
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      },
                                                      {
                                                        description:
                                                          'Details about any caps (minimum/maximum charges) that apply to a particular fee/charge',
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                LoanInterestFeeChargeDetail: t.Array(
                                                  t.Object(
                                                    {
                                                      ApplicationFrequency:
                                                        OBFeeFrequency1Code2Schema,
                                                      CalculationFrequency:
                                                        OBFeeFrequency1Code3Schema,
                                                      FeeAmount: t.Optional(OBAmount13Schema),
                                                      FeeRate: t.Optional(OBRate112Schema),
                                                      FeeRateType: t.Optional(
                                                        OBInterestRateType1Code1Schema,
                                                      ),
                                                      FeeType: OBFeeType1CodeSchema,
                                                      NegotiableIndicator: t.Optional(
                                                        t.Boolean({
                                                          description:
                                                            'Fee/charge which is usually negotiable rather than a fixed amount',
                                                        }),
                                                      ),
                                                      Notes: t.Optional(
                                                        t.Array(
                                                          t.String({
                                                            minLength: 1,
                                                            maxLength: 2000,
                                                            description:
                                                              'Optional additional notes to supplement the fee/charge details.',
                                                          }),
                                                        ),
                                                      ),
                                                      OtherApplicationFrequency:
                                                        t.Optional(OBOtherCodeType16Schema),
                                                      OtherCalculationFrequency:
                                                        t.Optional(OBOtherCodeType17Schema),
                                                      OtherFeeRateType:
                                                        t.Optional(OBOtherCodeType15Schema),
                                                      OtherFeeType: t.Optional(
                                                        OBOtherFeeChargeDetailTypeSchema,
                                                      ),
                                                    },
                                                    { description: 'Other fees/charges details' },
                                                  ),
                                                  { minItems: 1 },
                                                ),
                                              },
                                              {
                                                description:
                                                  'Contains details of fees and charges which are not associated with either LoanRepayment or features/benefits',
                                              },
                                            ),
                                          ),
                                        ),
                                        LoanProviderInterestRate: t.Optional(
                                          t.String({
                                            pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                            description:
                                              'Loan provider Interest for the SME Loan product',
                                          }),
                                        ),
                                        LoanProviderInterestRateType: t.Optional(
                                          t.UnionEnum(
                                            ['INBB', 'INFR', 'INGR', 'INLR', 'INNE', 'INOT'],
                                            {
                                              description:
                                                'Interest rate types, other than APR, which financial institutions may use to describe the annual interest rate payable for the SME Loan.',
                                              default: undefined,
                                            },
                                          ),
                                        ),
                                        MaxTermPeriod: t.Optional(
                                          t.UnionEnum(
                                            [
                                              'PACT',
                                              'PDAY',
                                              'PHYR',
                                              'PMTH',
                                              'PQTR',
                                              'PWEK',
                                              'PYER',
                                            ],
                                            {
                                              description:
                                                'The unit of period (days, weeks, months etc.) of the Maximum Term',
                                              default: undefined,
                                            },
                                          ),
                                        ),
                                        MinTermPeriod: t.UnionEnum(
                                          ['PACT', 'PDAY', 'PHYR', 'PMTH', 'PQTR', 'PWEK', 'PYER'],
                                          {
                                            description:
                                              'The unit of period (days, weeks, months etc.) of the Minimum Term',
                                            default: undefined,
                                          },
                                        ),
                                        Notes: t.Optional(
                                          t.Array(
                                            t.String({
                                              minLength: 1,
                                              maxLength: 2000,
                                              description:
                                                'Optional additional notes to supplement the Tier Band details',
                                            }),
                                          ),
                                        ),
                                        OtherLoanProviderInterestRateType: t.Optional(
                                          t.Object(
                                            {
                                              Code: t.Optional(OBCodeMnemonicSchema),
                                              Description: Description3Schema,
                                              Name: Name4Schema,
                                            },
                                            {
                                              description:
                                                'Other loan interest rate types which are not available in the standard code list',
                                            },
                                          ),
                                        ),
                                        RepAPR: t.String({
                                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                          description:
                                            'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nFor SME Loan, this APR is the representative APR which includes any account fees.',
                                        }),
                                        TierValueMaxTerm: t.Optional(
                                          t.Integer({
                                            maximum: 9007199254740991,
                                            description:
                                              'Maximum loan term for which the loan interest tier applies.',
                                          }),
                                        ),
                                        TierValueMaximum: t.Optional(
                                          t.String({
                                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                            description:
                                              'Maximum loan value for which the loan interest tier applies.',
                                          }),
                                        ),
                                        TierValueMinTerm: t.Integer({
                                          maximum: 9007199254740991,
                                          description:
                                            'Minimum loan term for which the loan interest tier applies.',
                                        }),
                                        TierValueMinimum: t.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          description:
                                            'Minimum loan value for which the loan interest tier applies.',
                                        }),
                                      },
                                      { description: 'Tier Band Details' },
                                    ),
                                    { minItems: 1 },
                                  ),
                                  Notes: t.Optional(
                                    t.Array(
                                      t.String({
                                        minLength: 1,
                                        maxLength: 2000,
                                        description:
                                          'Optional additional notes to supplement the Tier Band Set details',
                                      }),
                                    ),
                                  ),
                                  OtherCalculationMethod: t.Optional(OBOtherCodeType10Schema),
                                  TierBandMethod: t.UnionEnum(['INBA', 'INTI', 'INWH'], {
                                    description:
                                      'The methodology of how credit interest is charged. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the SME Loan balance',
                                    default: undefined,
                                  }),
                                },
                                {
                                  description:
                                    'The group of tiers or bands for which debit interest can be applied.',
                                },
                              ),
                              { minItems: 1 },
                            ),
                            Notes: t.Optional(
                              t.Array(
                                t.String({
                                  minLength: 1,
                                  maxLength: 2000,
                                  description:
                                    'Optional additional notes to supplement the LoanInterest',
                                }),
                              ),
                            ),
                          },
                          {
                            description:
                              'Details about the interest that may be payable to the SME Loan holders',
                          },
                        ),
                      ),
                      Name: t.String({
                        minLength: 1,
                        maxLength: 350,
                        description: 'Long name associated with the product',
                      }),
                      OtherFeesCharges: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              FeeChargeCap: t.Optional(
                                t.Array(
                                  t.Object(
                                    {
                                      CappingPeriod: t.Optional(OBPeriod1CodeSchema),
                                      FeeCapAmount: t.Optional(OBAmount14Schema),
                                      FeeCapOccurrence: t.Optional(Number1Schema),
                                      FeeType: t.Array(
                                        t.UnionEnum(
                                          [
                                            'FEPF',
                                            'FTOT',
                                            'FYAF',
                                            'FYAM',
                                            'FYAQ',
                                            'FYCP',
                                            'FYDB',
                                            'FYMI',
                                            'FYXX',
                                          ],
                                          {
                                            description: 'Fee/charge type which is being capped',
                                            default: undefined,
                                          },
                                        ),
                                        { minItems: 1 },
                                      ),
                                      MinMaxType: OBMinMaxType1CodeSchema,
                                      Notes: t.Optional(
                                        t.Array(
                                          t.String({
                                            minLength: 1,
                                            maxLength: 2000,
                                            description:
                                              'Free text for adding  extra details for fee charge cap',
                                          }),
                                        ),
                                      ),
                                      OtherFeeType: t.Optional(
                                        t.Array(
                                          t.Object(
                                            {
                                              Code: t.Optional(OBCodeMnemonicSchema),
                                              Description: Description3Schema,
                                              Name: Name4Schema,
                                            },
                                            {
                                              description:
                                                'Other fee type code which is not available in the standard code set',
                                            },
                                          ),
                                        ),
                                      ),
                                    },
                                    {
                                      description:
                                        'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                                    },
                                  ),
                                ),
                              ),
                              FeeChargeDetail: t.Array(
                                t.Object(
                                  {
                                    ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                    CalculationFrequency: t.Optional(OBFeeFrequency1Code3Schema),
                                    FeeAmount: t.Optional(OBAmount13Schema),
                                    FeeApplicableRange: t.Optional(
                                      t.Object(
                                        {
                                          MaximumAmount: t.Optional(
                                            t.String({
                                              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                              description:
                                                'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                                            }),
                                          ),
                                          MaximumRate: t.Optional(
                                            t.String({
                                              pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                              description:
                                                'Maximum rate on which fee/charge is applicable(where it is expressed as an rate)',
                                            }),
                                          ),
                                          MinimumAmount: t.Optional(
                                            t.String({
                                              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                              description:
                                                'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                                            }),
                                          ),
                                          MinimumRate: t.Optional(
                                            t.String({
                                              pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                              description:
                                                'Minimum rate on which fee/charge is applicable(where it is expressed as an rate)',
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'Range or amounts or rates for which the fee/charge applies',
                                        },
                                      ),
                                    ),
                                    FeeCategory: OBFeeCategory1CodeSchema,
                                    FeeChargeCap: t.Optional(
                                      t.Array(
                                        t.Object(
                                          {
                                            CappingPeriod: t.Optional(OBPeriod1CodeSchema),
                                            FeeCapAmount: t.Optional(OBAmount14Schema),
                                            FeeCapOccurrence: t.Optional(Number1Schema),
                                            FeeType: t.Array(
                                              t.UnionEnum(
                                                [
                                                  'FEPF',
                                                  'FTOT',
                                                  'FYAF',
                                                  'FYAM',
                                                  'FYAQ',
                                                  'FYCP',
                                                  'FYDB',
                                                  'FYMI',
                                                  'FYXX',
                                                ],
                                                {
                                                  description:
                                                    'Fee/charge type which is being capped',
                                                  default: undefined,
                                                },
                                              ),
                                              { minItems: 1 },
                                            ),
                                            MinMaxType: OBMinMaxType1CodeSchema,
                                            Notes: t.Optional(
                                              t.Array(
                                                t.String({
                                                  minLength: 1,
                                                  maxLength: 2000,
                                                  description:
                                                    'Free text for adding  extra details for fee charge cap',
                                                }),
                                              ),
                                            ),
                                            OtherFeeType: t.Optional(
                                              t.Array(
                                                t.Object(
                                                  {
                                                    Code: t.Optional(OBCodeMnemonicSchema),
                                                    Description: Description3Schema,
                                                    Name: Name4Schema,
                                                  },
                                                  {
                                                    description:
                                                      'Other fee type code which is not available in the standard code set',
                                                  },
                                                ),
                                              ),
                                            ),
                                          },
                                          {
                                            description:
                                              'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                                          },
                                        ),
                                      ),
                                    ),
                                    FeeRate: t.Optional(OBRate112Schema),
                                    FeeRateType: t.Optional(OBInterestRateType1Code1Schema),
                                    FeeType: OBFeeType1CodeSchema,
                                    NegotiableIndicator: t.Optional(
                                      t.Boolean({
                                        description:
                                          'Fee/charge which is usually negotiable rather than a fixed amount',
                                      }),
                                    ),
                                    Notes: t.Optional(
                                      t.Array(
                                        t.String({
                                          minLength: 1,
                                          maxLength: 2000,
                                          description:
                                            'Optional additional notes to supplement the fee/charge details.',
                                        }),
                                      ),
                                    ),
                                    OtherApplicationFrequency: t.Optional(OBOtherCodeType16Schema),
                                    OtherCalculationFrequency: t.Optional(OBOtherCodeType17Schema),
                                    OtherFeeCategoryType: t.Optional(OBOtherCodeType10Schema),
                                    OtherFeeRateType: t.Optional(OBOtherCodeType18Schema),
                                    OtherFeeType: t.Optional(OBOtherFeeChargeDetailTypeSchema),
                                  },
                                  { description: 'Other fees/charges details' },
                                ),
                                { minItems: 1 },
                              ),
                              OtherTariffType: t.Optional(
                                t.Object(
                                  {
                                    Code: t.Optional(OBCodeMnemonicSchema),
                                    Description: Description3Schema,
                                    Name: Name4Schema,
                                  },
                                  {
                                    description:
                                      'Other tariff type which is not in the standard list.',
                                  },
                                ),
                              ),
                              TariffName: t.Optional(
                                t.String({
                                  minLength: 1,
                                  maxLength: 350,
                                  description: 'Name of the tariff',
                                }),
                              ),
                              TariffType: t.Optional(
                                t.UnionEnum(['TTEL', 'TTMX', 'TTOT'], {
                                  description: 'TariffType which defines the fee and charges.',
                                  default: undefined,
                                }),
                              ),
                            },
                            {
                              description:
                                'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
                            },
                          ),
                        ),
                      ),
                      Overdraft: t.Optional(
                        t.Object(
                          {
                            Notes: t.Optional(
                              t.Array(
                                t.String({
                                  minLength: 1,
                                  maxLength: 2000,
                                  description: 'Associated Notes about the overdraft rates',
                                }),
                              ),
                            ),
                            OverdraftTierBandSet: t.Array(
                              t.Object(
                                {
                                  AuthorisedIndicator: t.Optional(
                                    t.Boolean({
                                      description:
                                        'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                                    }),
                                  ),
                                  BufferAmount: t.Optional(
                                    t.String({
                                      pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                      description:
                                        'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                                    }),
                                  ),
                                  Identification: t.Optional(
                                    t.String({
                                      minLength: 1,
                                      maxLength: 35,
                                      description:
                                        'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                                    }),
                                  ),
                                  Notes: t.Optional(
                                    t.Array(
                                      t.String({
                                        minLength: 1,
                                        maxLength: 2000,
                                        description:
                                          'Optional additional notes to supplement the overdraft Tier Band Set details',
                                      }),
                                    ),
                                  ),
                                  OverdraftFeesCharges: t.Optional(
                                    t.Array(
                                      t.Object(
                                        {
                                          OverdraftFeeChargeCap: t.Optional(
                                            t.Array(
                                              t.Object(
                                                {
                                                  CappingPeriod: t.Optional(OBPeriod1CodeSchema),
                                                  FeeCapAmount: t.Optional(OBAmount10Schema),
                                                  FeeCapOccurrence: t.Optional(Number0Schema),
                                                  FeeType: t.Array(
                                                    t.UnionEnum(
                                                      [
                                                        'FBAO',
                                                        'FBAR',
                                                        'FBEB',
                                                        'FBIT',
                                                        'FBOR',
                                                        'FBOS',
                                                        'FBSC',
                                                        'FBTO',
                                                        'FBUB',
                                                        'FBUT',
                                                        'FTOT',
                                                        'FTUT',
                                                      ],
                                                      {
                                                        description:
                                                          'Fee/charge type which is being capped',
                                                        default: undefined,
                                                      },
                                                    ),
                                                    { minItems: 1 },
                                                  ),
                                                  MinMaxType: OBMinMaxType1CodeSchema,
                                                  Notes: t.Optional(
                                                    t.Array(
                                                      t.String({
                                                        minLength: 1,
                                                        maxLength: 2000,
                                                        description:
                                                          'Notes related to Overdraft fee charge cap',
                                                      }),
                                                    ),
                                                  ),
                                                  OtherFeeType: t.Optional(
                                                    t.Array(
                                                      t.Object(
                                                        {
                                                          Code: t.Optional(OBCodeMnemonicSchema),
                                                          Description: Description3Schema,
                                                          Name: Name4Schema,
                                                        },
                                                        {
                                                          description:
                                                            'Other fee type code which is not available in the standard code set',
                                                        },
                                                      ),
                                                    ),
                                                  ),
                                                },
                                                {
                                                  description:
                                                    'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                },
                                              ),
                                            ),
                                          ),
                                          OverdraftFeeChargeDetail: t.Array(
                                            t.Object(
                                              {
                                                ApplicationFrequency: OBFeeFrequency1Code0Schema,
                                                CalculationFrequency: t.Optional(
                                                  OBFeeFrequency1Code1Schema,
                                                ),
                                                FeeAmount: t.Optional(OBAmount12Schema),
                                                FeeRate: t.Optional(OBRate102Schema),
                                                FeeRateType: t.Optional(
                                                  OBInterestRateType1Code0Schema,
                                                ),
                                                FeeType: OBOverdraftFeeType1CodeSchema,
                                                IncrementalBorrowingAmount:
                                                  t.Optional(OBAmount11Schema),
                                                NegotiableIndicator: t.Optional(
                                                  t.Boolean({
                                                    description:
                                                      'Indicates whether fee and charges are negotiable',
                                                  }),
                                                ),
                                                Notes: t.Optional(
                                                  t.Array(
                                                    t.String({
                                                      minLength: 1,
                                                      maxLength: 2000,
                                                      description:
                                                        'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                                    }),
                                                  ),
                                                ),
                                                OtherApplicationFrequency:
                                                  t.Optional(OBOtherCodeType11Schema),
                                                OtherCalculationFrequency:
                                                  t.Optional(OBOtherCodeType12Schema),
                                                OtherFeeRateType:
                                                  t.Optional(OBOtherCodeType14Schema),
                                                OtherFeeType: t.Optional(OBOtherCodeType13Schema),
                                                OverdraftControlIndicator: t.Optional(
                                                  t.Boolean({
                                                    description:
                                                      "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                                  }),
                                                ),
                                                OverdraftFeeChargeCap: t.Optional(
                                                  t.Array(
                                                    t.Object(
                                                      {
                                                        CappingPeriod:
                                                          t.Optional(OBPeriod1CodeSchema),
                                                        FeeCapAmount: t.Optional(OBAmount10Schema),
                                                        FeeCapOccurrence: t.Optional(Number0Schema),
                                                        FeeType: t.Array(
                                                          t.UnionEnum(
                                                            [
                                                              'FBAO',
                                                              'FBAR',
                                                              'FBEB',
                                                              'FBIT',
                                                              'FBOR',
                                                              'FBOS',
                                                              'FBSC',
                                                              'FBTO',
                                                              'FBUB',
                                                              'FBUT',
                                                              'FTOT',
                                                              'FTUT',
                                                            ],
                                                            {
                                                              description:
                                                                'Fee/charge type which is being capped',
                                                              default: undefined,
                                                            },
                                                          ),
                                                          { minItems: 1 },
                                                        ),
                                                        MinMaxType: OBMinMaxType1CodeSchema,
                                                        Notes: t.Optional(
                                                          t.Array(
                                                            t.String({
                                                              minLength: 1,
                                                              maxLength: 2000,
                                                              description:
                                                                'Notes related to Overdraft fee charge cap',
                                                            }),
                                                          ),
                                                        ),
                                                        OtherFeeType: t.Optional(
                                                          t.Array(
                                                            t.Object(
                                                              {
                                                                Code: t.Optional(
                                                                  OBCodeMnemonicSchema,
                                                                ),
                                                                Description: Description3Schema,
                                                                Name: Name4Schema,
                                                              },
                                                              {
                                                                description:
                                                                  'Other fee type code which is not available in the standard code set',
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      },
                                                      {
                                                        description:
                                                          'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              },
                                              { description: 'Details about the fees/charges' },
                                            ),
                                            { minItems: 1 },
                                          ),
                                        },
                                        { description: 'Overdraft fees and charges details' },
                                      ),
                                    ),
                                  ),
                                  OverdraftTierBand: t.Array(
                                    t.Object(
                                      {
                                        AgreementLengthMax: t.Optional(
                                          t.Integer({
                                            maximum: 9007199254740991,
                                            description:
                                              'Specifies the maximum length of a band for a fixed overdraft agreement',
                                          }),
                                        ),
                                        AgreementLengthMin: t.Optional(
                                          t.Integer({
                                            maximum: 9007199254740991,
                                            description:
                                              'Specifies the minimum length of a band for a fixed overdraft agreement',
                                          }),
                                        ),
                                        AgreementPeriod: t.Optional(
                                          t.UnionEnum(
                                            [
                                              'PACT',
                                              'PDAY',
                                              'PHYR',
                                              'PMTH',
                                              'PQTR',
                                              'PWEK',
                                              'PYER',
                                            ],
                                            {
                                              description:
                                                'Specifies the period of a fixed length overdraft agreement',
                                              default: undefined,
                                            },
                                          ),
                                        ),
                                        BankGuaranteedIndicator: t.Optional(
                                          t.Boolean({
                                            description:
                                              'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it�s part of a government scheme, or whether the rate may vary dependent on the applicant�s circumstances.',
                                          }),
                                        ),
                                        EAR: t.Optional(
                                          t.String({
                                            pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                            description:
                                              'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                                          }),
                                        ),
                                        Identification: t.Optional(
                                          t.String({
                                            minLength: 1,
                                            maxLength: 35,
                                            description:
                                              'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                                          }),
                                        ),
                                        Notes: t.Optional(
                                          t.Array(
                                            t.String({
                                              minLength: 1,
                                              maxLength: 2000,
                                              description:
                                                'Optional additional notes to supplement the Tier/band details',
                                            }),
                                          ),
                                        ),
                                        OverdraftFeesCharges: t.Optional(
                                          t.Array(
                                            t.Object(
                                              {
                                                OverdraftFeeChargeCap: t.Optional(
                                                  t.Array(
                                                    t.Object(
                                                      {
                                                        CappingPeriod:
                                                          t.Optional(OBPeriod1CodeSchema),
                                                        FeeCapAmount: t.Optional(OBAmount10Schema),
                                                        FeeCapOccurrence: t.Optional(Number0Schema),
                                                        FeeType: t.Array(
                                                          t.UnionEnum(
                                                            [
                                                              'FBAO',
                                                              'FBAR',
                                                              'FBEB',
                                                              'FBIT',
                                                              'FBOR',
                                                              'FBOS',
                                                              'FBSC',
                                                              'FBTO',
                                                              'FBUB',
                                                              'FBUT',
                                                              'FTOT',
                                                              'FTUT',
                                                            ],
                                                            {
                                                              description:
                                                                'Fee/charge type which is being capped',
                                                              default: undefined,
                                                            },
                                                          ),
                                                          { minItems: 1 },
                                                        ),
                                                        MinMaxType: OBMinMaxType1CodeSchema,
                                                        Notes: t.Optional(
                                                          t.Array(
                                                            t.String({
                                                              minLength: 1,
                                                              maxLength: 2000,
                                                              description:
                                                                'Notes related to Overdraft fee charge cap',
                                                            }),
                                                          ),
                                                        ),
                                                        OtherFeeType: t.Optional(
                                                          t.Array(
                                                            t.Object(
                                                              {
                                                                Code: t.Optional(
                                                                  OBCodeMnemonicSchema,
                                                                ),
                                                                Description: Description3Schema,
                                                                Name: Name4Schema,
                                                              },
                                                              {
                                                                description:
                                                                  'Other fee type code which is not available in the standard code set',
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      },
                                                      {
                                                        description:
                                                          'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                OverdraftFeeChargeDetail: t.Array(
                                                  t.Object(
                                                    {
                                                      ApplicationFrequency:
                                                        OBFeeFrequency1Code0Schema,
                                                      CalculationFrequency: t.Optional(
                                                        OBFeeFrequency1Code1Schema,
                                                      ),
                                                      FeeAmount: t.Optional(OBAmount12Schema),
                                                      FeeRate: t.Optional(OBRate102Schema),
                                                      FeeRateType: t.Optional(
                                                        OBInterestRateType1Code0Schema,
                                                      ),
                                                      FeeType: OBOverdraftFeeType1CodeSchema,
                                                      IncrementalBorrowingAmount:
                                                        t.Optional(OBAmount11Schema),
                                                      NegotiableIndicator: t.Optional(
                                                        t.Boolean({
                                                          description:
                                                            'Indicates whether fee and charges are negotiable',
                                                        }),
                                                      ),
                                                      Notes: t.Optional(
                                                        t.Array(
                                                          t.String({
                                                            minLength: 1,
                                                            maxLength: 2000,
                                                            description:
                                                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                                          }),
                                                        ),
                                                      ),
                                                      OtherApplicationFrequency:
                                                        t.Optional(OBOtherCodeType11Schema),
                                                      OtherCalculationFrequency:
                                                        t.Optional(OBOtherCodeType12Schema),
                                                      OtherFeeRateType:
                                                        t.Optional(OBOtherCodeType14Schema),
                                                      OtherFeeType:
                                                        t.Optional(OBOtherCodeType13Schema),
                                                      OverdraftControlIndicator: t.Optional(
                                                        t.Boolean({
                                                          description:
                                                            "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                                        }),
                                                      ),
                                                      OverdraftFeeChargeCap: t.Optional(
                                                        t.Array(
                                                          t.Object(
                                                            {
                                                              CappingPeriod:
                                                                t.Optional(OBPeriod1CodeSchema),
                                                              FeeCapAmount:
                                                                t.Optional(OBAmount10Schema),
                                                              FeeCapOccurrence:
                                                                t.Optional(Number0Schema),
                                                              FeeType: t.Array(
                                                                t.UnionEnum(
                                                                  [
                                                                    'FBAO',
                                                                    'FBAR',
                                                                    'FBEB',
                                                                    'FBIT',
                                                                    'FBOR',
                                                                    'FBOS',
                                                                    'FBSC',
                                                                    'FBTO',
                                                                    'FBUB',
                                                                    'FBUT',
                                                                    'FTOT',
                                                                    'FTUT',
                                                                  ],
                                                                  {
                                                                    description:
                                                                      'Fee/charge type which is being capped',
                                                                    default: undefined,
                                                                  },
                                                                ),
                                                                { minItems: 1 },
                                                              ),
                                                              MinMaxType: OBMinMaxType1CodeSchema,
                                                              Notes: t.Optional(
                                                                t.Array(
                                                                  t.String({
                                                                    minLength: 1,
                                                                    maxLength: 2000,
                                                                    description:
                                                                      'Notes related to Overdraft fee charge cap',
                                                                  }),
                                                                ),
                                                              ),
                                                              OtherFeeType: t.Optional(
                                                                t.Array(
                                                                  t.Object(
                                                                    {
                                                                      Code: t.Optional(
                                                                        OBCodeMnemonicSchema,
                                                                      ),
                                                                      Description:
                                                                        Description3Schema,
                                                                      Name: Name4Schema,
                                                                    },
                                                                    {
                                                                      description:
                                                                        'Other fee type code which is not available in the standard code set',
                                                                    },
                                                                  ),
                                                                ),
                                                              ),
                                                            },
                                                            {
                                                              description:
                                                                'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    },
                                                    {
                                                      description: 'Details about the fees/charges',
                                                    },
                                                  ),
                                                  { minItems: 1 },
                                                ),
                                              },
                                              { description: 'Overdraft fees and charges' },
                                            ),
                                          ),
                                        ),
                                        OverdraftInterestChargingCoverage: t.Optional(
                                          t.UnionEnum(['INBA', 'INTI', 'INWH'], {
                                            description:
                                              'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is �2k and the interest tiers are:- 0-�500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the �Whole� of the account balance,  and in the 2nd that it is �Tiered�.',
                                            default: undefined,
                                          }),
                                        ),
                                        TierValueMax: t.Optional(
                                          t.String({
                                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                            description: 'Maximum value of Overdraft Tier/Band',
                                          }),
                                        ),
                                        TierValueMin: t.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          description: 'Minimum value of Overdraft Tier/Band',
                                        }),
                                      },
                                      {
                                        description:
                                          'Provides overdraft details for a specific tier or band',
                                      },
                                    ),
                                    { minItems: 1 },
                                  ),
                                  OverdraftType: t.Optional(
                                    t.UnionEnum(['OVCO', 'OVOD', 'OVOT'], {
                                      description:
                                        "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                                      default: undefined,
                                    }),
                                  ),
                                  TierBandMethod: t.UnionEnum(['INBA', 'INTI', 'INWH'], {
                                    description:
                                      "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                                    default: undefined,
                                  }),
                                },
                                { description: 'Tier band set details' },
                              ),
                              { minItems: 1 },
                            ),
                          },
                          { description: 'Borrowing details' },
                        ),
                      ),
                      ProductDetails: t.Optional(
                        t.Object({
                          FeeFreeLength: t.Optional(
                            t.Integer({
                              maximum: 9007199254740991,
                              description: 'The length/duration of the fee free period',
                            }),
                          ),
                          FeeFreeLengthPeriod: t.Optional(
                            t.UnionEnum(['PACT', 'PDAY', 'PHYR', 'PMTH', 'PQTR', 'PWEK', 'PYER'], {
                              description:
                                'The unit of period (days, weeks, months etc.) of the promotional length',
                              default: undefined,
                            }),
                          ),
                          MonthlyMaximumCharge: t.Optional(
                            t.String({
                              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                              description:
                                'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
                            }),
                          ),
                          Notes: t.Optional(
                            t.Array(
                              t.String({
                                minLength: 1,
                                maxLength: 2000,
                                description:
                                  'Optional additional notes to supplement the Core product details',
                              }),
                            ),
                          ),
                          OtherSegment: t.Optional(OBOtherCodeType10Schema),
                          Segment: t.Optional(
                            t.Array(
                              t.UnionEnum(
                                [
                                  'GEAS',
                                  'GEBA',
                                  'GEBR',
                                  'GEBU',
                                  'GECI',
                                  'GECS',
                                  'GEFB',
                                  'GEFG',
                                  'GEG',
                                  'GEGR',
                                  'GEGS',
                                  'GEOT',
                                  'GEOV',
                                  'GEPA',
                                  'GEPR',
                                  'GERE',
                                  'GEST',
                                  'GEYA',
                                  'GEYO',
                                  'PSCA',
                                  'PSES',
                                  'PSNC',
                                  'PSNP',
                                  'PSRG',
                                  'PSSS',
                                  'PSST',
                                  'PSSW',
                                ],
                                {
                                  description:
                                    'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd ',
                                  default: undefined,
                                },
                              ),
                            ),
                          ),
                        }),
                      ),
                      Repayment: t.Optional(
                        t.Object(
                          {
                            AmountType: t.Optional(
                              t.UnionEnum(
                                ['RABD', 'RABL', 'RACI', 'RAFC', 'RAIO', 'RALT', 'USOT'],
                                {
                                  description:
                                    'The repayment is for paying just the interest only or both interest and capital or bullet amount or balance to date etc',
                                  default: undefined,
                                },
                              ),
                            ),
                            Notes: t.Optional(
                              t.Array(
                                t.String({
                                  minLength: 1,
                                  maxLength: 2000,
                                  description:
                                    'Optional additional notes to supplement the Repayment',
                                }),
                              ),
                            ),
                            OtherAmountType: t.Optional(
                              t.Object(
                                {
                                  Code: t.Optional(OBCodeMnemonicSchema),
                                  Description: Description3Schema,
                                  Name: Name4Schema,
                                },
                                {
                                  description:
                                    'Other amount type which is not in the standard code list',
                                },
                              ),
                            ),
                            OtherRepaymentFrequency: t.Optional(
                              t.Object(
                                {
                                  Code: t.Optional(OBCodeMnemonicSchema),
                                  Description: Description3Schema,
                                  Name: Name4Schema,
                                },
                                {
                                  description:
                                    'Other repayment frequency which is not in the standard code list',
                                },
                              ),
                            ),
                            OtherRepaymentType: t.Optional(
                              t.Object(
                                {
                                  Code: t.Optional(OBCodeMnemonicSchema),
                                  Description: Description3Schema,
                                  Name: Name4Schema,
                                },
                                {
                                  description:
                                    'Other repayment type which is not in the standard code list',
                                },
                              ),
                            ),
                            RepaymentFeeCharges: t.Optional(
                              t.Object(
                                {
                                  RepaymentFeeChargeCap: t.Optional(
                                    t.Array(
                                      t.Object(
                                        {
                                          CappingPeriod: t.Optional(OBPeriod1CodeSchema),
                                          FeeCapAmount: t.Optional(OBAmount14Schema),
                                          FeeCapOccurrence: t.Optional(Number1Schema),
                                          FeeType: t.Array(
                                            t.UnionEnum(
                                              [
                                                'FEPF',
                                                'FTOT',
                                                'FYAF',
                                                'FYAM',
                                                'FYAQ',
                                                'FYCP',
                                                'FYDB',
                                                'FYMI',
                                                'FYXX',
                                              ],
                                              {
                                                description:
                                                  'Fee/charge type which is being capped',
                                                default: undefined,
                                              },
                                            ),
                                            { minItems: 1 },
                                          ),
                                          MinMaxType: OBMinMaxType1CodeSchema,
                                          Notes: t.Optional(
                                            t.Array(
                                              t.String({
                                                minLength: 1,
                                                maxLength: 2000,
                                                description:
                                                  'Free text for adding  extra details for fee charge cap',
                                              }),
                                            ),
                                          ),
                                          OtherFeeType: t.Optional(
                                            t.Array(
                                              t.Object(
                                                {
                                                  Code: t.Optional(OBCodeMnemonicSchema),
                                                  Description: Description3Schema,
                                                  Name: Name4Schema,
                                                },
                                                {
                                                  description:
                                                    'Other fee type code which is not available in the standard code set',
                                                },
                                              ),
                                            ),
                                          ),
                                        },
                                        {
                                          description:
                                            'RepaymentFeeChargeCap sets daily, weekly, monthly, yearly limits on the fees that are charged',
                                        },
                                      ),
                                    ),
                                  ),
                                  RepaymentFeeChargeDetail: t.Array(
                                    t.Object(
                                      {
                                        ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                        CalculationFrequency: OBFeeFrequency1Code3Schema,
                                        FeeAmount: t.Optional(OBAmount13Schema),
                                        FeeRate: t.Optional(OBRate112Schema),
                                        FeeRateType: t.Optional(OBInterestRateType1Code1Schema),
                                        FeeType: OBFeeType1CodeSchema,
                                        NegotiableIndicator: t.Optional(
                                          t.Boolean({
                                            description:
                                              'Fee/charge which is usually negotiable rather than a fixed amount',
                                          }),
                                        ),
                                        Notes: t.Optional(
                                          t.Array(
                                            t.String({
                                              minLength: 1,
                                              maxLength: 2000,
                                              description:
                                                'Optional additional notes to supplement the fee/charge details.',
                                            }),
                                          ),
                                        ),
                                        OtherApplicationFrequency:
                                          t.Optional(OBOtherCodeType16Schema),
                                        OtherCalculationFrequency:
                                          t.Optional(OBOtherCodeType17Schema),
                                        OtherFeeRateType: t.Optional(OBOtherCodeType18Schema),
                                        OtherFeeType: t.Optional(OBOtherFeeChargeDetailTypeSchema),
                                      },
                                      {
                                        description:
                                          'Details about specific fees/charges that are applied for repayment',
                                      },
                                    ),
                                    { minItems: 1 },
                                  ),
                                },
                                {
                                  description:
                                    'Applicable fee/charges for repayment such as prepayment, full early repayment or non repayment.',
                                },
                              ),
                            ),
                            RepaymentFrequency: t.Optional(
                              t.UnionEnum(
                                [
                                  'SMDA',
                                  'SMFL',
                                  'SMFO',
                                  'SMHY',
                                  'SMMO',
                                  'SMOT',
                                  'SMQU',
                                  'SMWE',
                                  'SMYE',
                                ],
                                { description: 'Repayment frequency', default: undefined },
                              ),
                            ),
                            RepaymentHoliday: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    MaxHolidayLength: t.Optional(
                                      t.Integer({
                                        maximum: 9007199254740991,
                                        description:
                                          'The maximum length/duration of a Repayment Holiday',
                                      }),
                                    ),
                                    MaxHolidayPeriod: t.Optional(
                                      t.UnionEnum(
                                        ['PACT', 'PDAY', 'PHYR', 'PMTH', 'PQTR', 'PWEK', 'PYER'],
                                        {
                                          description:
                                            'The unit of period (days, weeks, months etc.) of the repayment holiday',
                                          default: undefined,
                                        },
                                      ),
                                    ),
                                    Notes: t.Optional(
                                      t.Array(
                                        t.String({
                                          minLength: 1,
                                          maxLength: 2000,
                                          description:
                                            'Free text for adding details for repayment holiday',
                                        }),
                                      ),
                                    ),
                                  },
                                  { description: 'Details of capital repayment holiday if any' },
                                ),
                              ),
                            ),
                            RepaymentType: t.Optional(
                              t.UnionEnum(
                                [
                                  'USBA',
                                  'USBU',
                                  'USCI',
                                  'USCS',
                                  'USER',
                                  'USFA',
                                  'USFB',
                                  'USFI',
                                  'USIO',
                                  'USOT',
                                  'USPF',
                                  'USRW',
                                  'USSL',
                                ],
                                { description: 'Repayment type', default: undefined },
                              ),
                            ),
                          },
                          { description: 'Repayment details of the Loan product' },
                        ),
                      ),
                      SupplementaryData: t.Optional(OBSupplementaryData1Schema),
                    },
                    { description: 'Other product type details associated with the account.' },
                  ),
                ),
                PCA: t.Optional(OBPCAData1Schema),
                ProductId: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 40,
                    description:
                      'The unique ID that has been internally assigned by the financial institution to each of the current account banking products they market to their retail and/or small to medium enterprise (SME) customers.',
                  }),
                ),
                ProductName: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 350,
                    description:
                      'The name of the Product used for marketing purposes from a customer perspective. I.e. what the customer would recognise.',
                  }),
                ),
                ProductType: t.UnionEnum(
                  [
                    'BusinessCurrentAccount',
                    'CommercialCreditCard',
                    'Other',
                    'PersonalCurrentAccount',
                    'SMELoan',
                  ],
                  {
                    description:
                      'Product type : Personal Current Account, Business Current Account',
                    default: undefined,
                  },
                ),
                SecondaryProductId: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 70,
                    description:
                      'Any secondary Identification which  supports Product Identifier to uniquely identify the current account banking products.',
                  }),
                ),
              },
              { description: 'Product details associated with the Account' },
            ),
          ),
        ),
      },
      { description: 'Aligning with the read write specs structure.' },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  {
    additionalProperties: false,
    description: 'Product details of Other Product which is not avaiable in the standard list',
  },
)

export const ScheduledPaymentDateTimeSchema = t.Date({
  description:
    'The date on which the scheduled payment will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const ScheduledPaymentIdSchema = t.String({
  minLength: 1,
  maxLength: 40,
  description:
    'A unique and immutable identifier used to identify the scheduled payment resource. This identifier has no meaning to the account owner.',
})

export const OBScheduledPayment3Schema = t.Object(
  {
    AccountId: AccountIdSchema,
    CreditorAccount: t.Optional(OBCashAccount51Schema),
    CreditorAgent: t.Optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    DebtorReference: t.Optional(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    Reference: t.Optional(ReferenceSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledPaymentId: t.Optional(ScheduledPaymentIdSchema),
    ScheduledType: OBExternalScheduleType1CodeSchema,
  },
  { additionalProperties: false },
)

export const OBReadScheduledPayment3Schema = t.Object(
  {
    Data: t.Object({ ScheduledPayment: t.Optional(t.Array(OBScheduledPayment3Schema)) }),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const StandingOrderIdSchema = t.String({
  minLength: 1,
  maxLength: 40,
  description:
    'A unique and immutable identifier used to identify the standing order resource. This identifier has no meaning to the account owner.',
})

export const OBStandingOrder6Schema = t.Object(
  {
    AccountId: AccountIdSchema,
    CreditorAccount: t.Optional(OBCashAccount51Schema),
    CreditorAgent: t.Optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    FinalPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount4Schema),
    FinalPaymentDateTime: t.Optional(FinalPaymentDateTimeSchema),
    FirstPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount2Schema),
    FirstPaymentDateTime: t.Optional(FirstPaymentDateTimeSchema),
    Frequency: Frequency1Schema,
    LastPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount11Schema),
    LastPaymentDateTime: t.Optional(LastPaymentDateTimeSchema),
    NextPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount3Schema),
    NextPaymentDateTime: t.Optional(NextPaymentDateTimeSchema),
    NumberOfPayments: t.Optional(NumberOfPaymentsSchema),
    Reference: t.Optional(ReferenceSchema),
    StandingOrderId: t.Optional(StandingOrderIdSchema),
    StandingOrderStatusCode: t.Optional(OBExternalStandingOrderStatus1CodeSchema),
    SupplementaryData: t.Optional(OBSupplementaryData1Schema),
  },
  { additionalProperties: false },
)

export const OBReadStandingOrder6Schema = t.Object(
  {
    Data: t.Object({ StandingOrder: t.Optional(t.Array(OBStandingOrder6Schema)) }),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBReadStatement2Schema = t.Object(
  {
    Data: OBReadDataStatement2Schema,
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBReadTransaction6Schema = t.Object(
  {
    Data: OBReadDataTransaction6Schema,
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBScheduledPayment3BasicSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    DebtorReference: t.Optional(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    Reference: t.Optional(ReferenceSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledPaymentId: t.Optional(ScheduledPaymentIdSchema),
    ScheduledType: OBExternalScheduleType1CodeSchema,
  },
  { additionalProperties: false },
)

export const OBScheduledPayment3DetailSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    CreditorAccount: OBCashAccount51Schema,
    CreditorAgent: t.Optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    DebtorReference: t.Optional(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    Reference: t.Optional(ReferenceSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledPaymentId: t.Optional(ScheduledPaymentIdSchema),
    ScheduledType: OBExternalScheduleType1CodeSchema,
  },
  { additionalProperties: false },
)

export const OBStandingOrder6BasicSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    FinalPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount4Schema),
    FinalPaymentDateTime: t.Optional(FinalPaymentDateTimeSchema),
    FirstPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount2Schema),
    FirstPaymentDateTime: t.Optional(FirstPaymentDateTimeSchema),
    Frequency: Frequency1Schema,
    LastPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount11Schema),
    LastPaymentDateTime: t.Optional(LastPaymentDateTimeSchema),
    NextPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount3Schema),
    NextPaymentDateTime: t.Optional(NextPaymentDateTimeSchema),
    NumberOfPayments: t.Optional(NumberOfPaymentsSchema),
    Reference: t.Optional(ReferenceSchema),
    StandingOrderId: t.Optional(StandingOrderIdSchema),
    StandingOrderStatusCode: t.Optional(OBExternalStandingOrderStatus1CodeSchema),
    SupplementaryData: t.Optional(OBSupplementaryData1Schema),
  },
  { additionalProperties: false },
)

export const OBStandingOrder6DetailSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    CreditorAccount: OBCashAccount51Schema,
    CreditorAgent: t.Optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    FinalPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount4Schema),
    FinalPaymentDateTime: t.Optional(FinalPaymentDateTimeSchema),
    FirstPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount2Schema),
    FirstPaymentDateTime: t.Optional(FirstPaymentDateTimeSchema),
    Frequency: Frequency1Schema,
    LastPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount11Schema),
    LastPaymentDateTime: t.Optional(LastPaymentDateTimeSchema),
    NextPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount3Schema),
    NextPaymentDateTime: t.Optional(NextPaymentDateTimeSchema),
    NumberOfPayments: t.Optional(NumberOfPaymentsSchema),
    Reference: t.Optional(ReferenceSchema),
    StandingOrderId: t.Optional(StandingOrderIdSchema),
    StandingOrderStatusCode: t.Optional(OBExternalStandingOrderStatus1CodeSchema),
    SupplementaryData: t.Optional(OBSupplementaryData1Schema),
  },
  { additionalProperties: false },
)

export const OBStatement2BasicSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    CreationDateTime: CreationDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    StartDateTime: StartDateTimeSchema,
    StatementBenefit: t.Optional(
      t.Array(
        t.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
            Type: OBExternalStatementBenefitType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
          },
        ),
      ),
    ),
    StatementDateTime: t.Optional(
      t.Array(
        t.Object(
          { DateTime: DateTimeSchema, Type: OBExternalStatementDateTimeType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic date time for the statement resource.',
          },
        ),
      ),
    ),
    StatementDescription: t.Optional(
      t.Array(
        t.String({
          minLength: 1,
          maxLength: 500,
          description: 'Other descriptions that may be available for the statement resource.',
        }),
      ),
    ),
    StatementFee: t.Optional(
      t.Array(
        t.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Description: t.Optional(Description1Schema),
            Frequency: t.Optional(OBExternalStatementFeeFrequency1CodeSchema),
            Rate: t.Optional(OBRate10Schema),
            RateType: t.Optional(OBExternalStatementFeeRateType1CodeSchema),
            Type: OBExternalStatementFeeType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a fee for the statement resource.',
          },
        ),
      ),
    ),
    StatementId: t.Optional(StatementIdSchema),
    StatementInterest: t.Optional(
      t.Array(
        t.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Description: t.Optional(Description2Schema),
            Frequency: t.Optional(OBExternalStatementInterestFrequency1CodeSchema),
            Rate: t.Optional(OBRate11Schema),
            RateType: t.Optional(OBExternalStatementInterestRateType1CodeSchema),
            Type: OBExternalStatementInterestType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
          },
        ),
      ),
    ),
    StatementRate: t.Optional(
      t.Array(
        t.Object(
          { Rate: RateSchema, Type: OBExternalStatementRateType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic rate related to the statement resource.',
          },
        ),
      ),
    ),
    StatementReference: t.Optional(StatementReferenceSchema),
    StatementValue: t.Optional(
      t.Array(
        t.Object(
          { Type: OBExternalStatementValueType1CodeSchema, Value: ValueSchema },
          {
            description:
              'Set of elements used to provide details of a generic number value related to the statement resource.',
          },
        ),
      ),
    ),
    Type: OBExternalStatementType1CodeSchema,
  },
  { additionalProperties: false, description: 'Provides further details on a statement resource.' },
)

export const OBStatement2DetailSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    CreationDateTime: CreationDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    StartDateTime: StartDateTimeSchema,
    StatementAmount: t.Optional(
      t.Array(
        t.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount8Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBExternalStatementAmountType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a generic amount for the statement resource.',
          },
        ),
      ),
    ),
    StatementBenefit: t.Optional(
      t.Array(
        t.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
            Type: OBExternalStatementBenefitType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
          },
        ),
      ),
    ),
    StatementDateTime: t.Optional(
      t.Array(
        t.Object(
          { DateTime: DateTimeSchema, Type: OBExternalStatementDateTimeType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic date time for the statement resource.',
          },
        ),
      ),
    ),
    StatementDescription: t.Optional(
      t.Array(
        t.String({
          minLength: 1,
          maxLength: 500,
          description: 'Other descriptions that may be available for the statement resource.',
        }),
      ),
    ),
    StatementFee: t.Optional(
      t.Array(
        t.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Description: t.Optional(Description1Schema),
            Frequency: t.Optional(OBExternalStatementFeeFrequency1CodeSchema),
            Rate: t.Optional(OBRate10Schema),
            RateType: t.Optional(OBExternalStatementFeeRateType1CodeSchema),
            Type: OBExternalStatementFeeType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a fee for the statement resource.',
          },
        ),
      ),
    ),
    StatementId: t.Optional(StatementIdSchema),
    StatementInterest: t.Optional(
      t.Array(
        t.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Description: t.Optional(Description2Schema),
            Frequency: t.Optional(OBExternalStatementInterestFrequency1CodeSchema),
            Rate: t.Optional(OBRate11Schema),
            RateType: t.Optional(OBExternalStatementInterestRateType1CodeSchema),
            Type: OBExternalStatementInterestType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
          },
        ),
      ),
    ),
    StatementRate: t.Optional(
      t.Array(
        t.Object(
          { Rate: RateSchema, Type: OBExternalStatementRateType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic rate related to the statement resource.',
          },
        ),
      ),
    ),
    StatementReference: t.Optional(StatementReferenceSchema),
    StatementValue: t.Optional(
      t.Array(
        t.Object(
          { Type: OBExternalStatementValueType1CodeSchema, Value: ValueSchema },
          {
            description:
              'Set of elements used to provide details of a generic number value related to the statement resource.',
          },
        ),
      ),
    ),
    Type: OBExternalStatementType1CodeSchema,
  },
  { additionalProperties: false, description: 'Provides further details on a statement resource.' },
)

export const OBTransaction6BasicSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    AddressLine: t.Optional(AddressLineSchema),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    BankTransactionCode: t.Optional(OBBankTransactionCodeStructure1Schema),
    BookingDateTime: BookingDateTimeSchema,
    CardInstrument: t.Optional(OBTransactionCardInstrument1Schema),
    ChargeAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount10Schema),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    CurrencyExchange: t.Optional(OBCurrencyExchange5Schema),
    ProprietaryBankTransactionCode: t.Optional(ProprietaryBankTransactionCodeStructure1Schema),
    StatementReference: t.Optional(t.Array(StatementReferenceSchema)),
    Status: OBEntryStatus1CodeSchema,
    SupplementaryData: t.Optional(OBSupplementaryData1Schema),
    TransactionId: t.Optional(TransactionIdSchema),
    TransactionMutability: t.Optional(OBTransactionMutability1CodeSchema),
    TransactionReference: t.Optional(TransactionReferenceSchema),
    ValueDateTime: t.Optional(ValueDateTimeSchema),
  },
  {
    additionalProperties: false,
    description: 'Provides further details on an entry in the report.',
  },
)

export const OBTransaction6DetailSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    AddressLine: t.Optional(AddressLineSchema),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    Balance: t.Optional(OBTransactionCashBalanceSchema),
    BankTransactionCode: t.Optional(OBBankTransactionCodeStructure1Schema),
    BookingDateTime: BookingDateTimeSchema,
    CardInstrument: t.Optional(OBTransactionCardInstrument1Schema),
    ChargeAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount10Schema),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    CreditorAccount: t.Optional(OBCashAccount60Schema),
    CreditorAgent: t.Optional(OBBranchAndFinancialInstitutionIdentification61Schema),
    CurrencyExchange: t.Optional(OBCurrencyExchange5Schema),
    DebtorAccount: t.Optional(OBCashAccount61Schema),
    DebtorAgent: t.Optional(OBBranchAndFinancialInstitutionIdentification62Schema),
    MerchantDetails: t.Optional(OBMerchantDetails1Schema),
    ProprietaryBankTransactionCode: t.Optional(ProprietaryBankTransactionCodeStructure1Schema),
    StatementReference: t.Optional(t.Array(StatementReferenceSchema)),
    Status: OBEntryStatus1CodeSchema,
    SupplementaryData: t.Optional(OBSupplementaryData1Schema),
    TransactionId: t.Optional(TransactionIdSchema),
    TransactionInformation: t.Optional(TransactionInformationSchema),
    TransactionMutability: t.Optional(OBTransactionMutability1CodeSchema),
    TransactionReference: t.Optional(TransactionReferenceSchema),
    ValueDateTime: t.Optional(ValueDateTimeSchema),
  },
  {
    additionalProperties: false,
    description: 'Provides further details on an entry in the report.',
  },
)
