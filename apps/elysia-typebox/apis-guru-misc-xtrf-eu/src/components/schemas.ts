import { t } from 'elysia'

export const AccessDTOSchema = t.Object({
  change: t.Optional(t.Boolean()),
  delete: t.Optional(t.Boolean()),
})

export const AccessTokenDTOSchema = t.Object({
  token: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const AccessTokenRequestDTOSchema = t.Object({ loginOrEmail: t.Optional(t.String()) })

export const ActionDTOSchema = t.Object({
  header: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const ActionStartedDTOSchema = t.Object({
  actionId: t.Optional(t.String()),
  resultUrl: t.Optional(t.String()),
  statusUrl: t.Optional(t.String()),
})

export const ActiveSubscriptionDTOSchema = t.Object({
  embed: t.Optional(
    t.String({ description: 'additional fields which should be embedded in the event' }),
  ),
  event: t.Optional(t.String({ description: 'event to which you want to subscribe' })),
  filter: t.Optional(t.String({ description: "filter expression in the form 'attribute=value'" })),
  subscriptionId: t.Optional(t.String({ description: 'subscription identifier' })),
  url: t.Optional(t.String({ description: 'url that will be invoked by XTRF on event' })),
})

export const ExternalInfoSchema = t.Object({
  steps: t.Optional(t.Array(t.Record(t.String(), t.String()))),
})

export const AddJobToProcessDTOSchema = t.Object({
  externalInfo: t.Optional(ExternalInfoSchema),
  externalProjectId: t.Optional(t.String()),
  previousStepNumber: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  stepTypeId: t.Optional(t.String()),
})

export const AddressDTOSchema = t.Object({
  addressLine1: t.Optional(t.String({ description: 'first line of address' })),
  addressLine2: t.Optional(t.String({ description: 'second line of address' })),
  city: t.Optional(t.String({ description: 'city' })),
  countryId: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'country' }),
  ),
  postalCode: t.Optional(t.String({ description: 'postal code' })),
  provinceId: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'province' }),
  ),
  sameAsBillingAddress: t.Optional(
    t.Boolean({ description: 'should billing address be used instead of this one' }),
  ),
})

export const AssignVendorDTOSchema = t.Object({
  recalculateRates: t.Optional(t.Boolean()),
  vendorPriceProfileId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const BigDecimalDTOSchema = t.Object({ value: t.Optional(t.Number()) })

export const ContentDispositionSchema = t.Object({
  creationDate: t.Optional(t.Date()),
  fileName: t.Optional(t.String()),
  modificationDate: t.Optional(t.Date()),
  parameters: t.Optional(t.Record(t.String(), t.String())),
  readDate: t.Optional(t.Date()),
  size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  type: t.Optional(t.String()),
})

export const MessageBodyWorkersSchema = t.Object({})

export const ParameterizedHeaderSchema = t.Object({
  parameters: t.Optional(t.Record(t.String(), t.String())),
  value: t.Optional(t.String()),
})

export const MultiPartSchema = t.Recursive((Self) =>
  t.Object({
    bodyParts: t.Optional(
      t.Array(
        t.Object({
          contentDisposition: t.Optional(ContentDispositionSchema),
          entity: t.Optional(t.Object({})),
          headers: t.Optional(
            t.Object(
              { empty: t.Optional(t.Boolean()) },
              { additionalProperties: t.Array(t.String()) },
            ),
          ),
          mediaType: t.Optional(
            t.Object({
              parameters: t.Optional(t.Record(t.String(), t.String())),
              subtype: t.Optional(t.String()),
              type: t.Optional(t.String()),
              wildcardSubtype: t.Optional(t.Boolean()),
              wildcardType: t.Optional(t.Boolean()),
            }),
          ),
          messageBodyWorkers: t.Optional(MessageBodyWorkersSchema),
          parameterizedHeaders: t.Optional(
            t.Object(
              { empty: t.Optional(t.Boolean()) },
              { additionalProperties: t.Array(ParameterizedHeaderSchema) },
            ),
          ),
          parent: t.Optional(Self),
          providers: t.Optional(t.Object({})),
        }),
      ),
    ),
    contentDisposition: t.Optional(ContentDispositionSchema),
    entity: t.Optional(t.Object({})),
    headers: t.Optional(
      t.Object({ empty: t.Optional(t.Boolean()) }, { additionalProperties: t.Array(t.String()) }),
    ),
    mediaType: t.Optional(
      t.Object({
        parameters: t.Optional(t.Record(t.String(), t.String())),
        subtype: t.Optional(t.String()),
        type: t.Optional(t.String()),
        wildcardSubtype: t.Optional(t.Boolean()),
        wildcardType: t.Optional(t.Boolean()),
      }),
    ),
    messageBodyWorkers: t.Optional(MessageBodyWorkersSchema),
    parameterizedHeaders: t.Optional(
      t.Object(
        { empty: t.Optional(t.Boolean()) },
        { additionalProperties: t.Array(ParameterizedHeaderSchema) },
      ),
    ),
    parent: t.Optional(Self),
    providers: t.Optional(t.Object({})),
  }),
)

export const BodyPartSchema = t.Object({
  contentDisposition: t.Optional(ContentDispositionSchema),
  entity: t.Optional(t.Object({})),
  headers: t.Optional(
    t.Object({ empty: t.Optional(t.Boolean()) }, { additionalProperties: t.Array(t.String()) }),
  ),
  mediaType: t.Optional(
    t.Object({
      parameters: t.Optional(t.Record(t.String(), t.String())),
      subtype: t.Optional(t.String()),
      type: t.Optional(t.String()),
      wildcardSubtype: t.Optional(t.Boolean()),
      wildcardType: t.Optional(t.Boolean()),
    }),
  ),
  messageBodyWorkers: t.Optional(MessageBodyWorkersSchema),
  parameterizedHeaders: t.Optional(
    t.Object(
      { empty: t.Optional(t.Boolean()) },
      { additionalProperties: t.Array(ParameterizedHeaderSchema) },
    ),
  ),
  parent: t.Optional(MultiPartSchema),
  providers: t.Optional(t.Object({})),
})

export const CATToolProjectDTOSchema = t.Object({
  projectCreatedInCatToolOrCreationIsQueued: t.Optional(t.Boolean()),
})

export const CalculationUnitDTOSchema = t.Object({
  active: t.Optional(
    t.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
  ),
  canBeUsedInCatAnalysis: t.Optional(t.Boolean()),
  catQuantityConversionExpression: t.Optional(t.String()),
  default: t.Optional(
    t.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
  ),
  exchangeRatio: t.Optional(t.Number()),
  fileStatsConversionExpression: t.Optional(t.String()),
  id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'internal identifier' }),
  ),
  jobTypeIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  name: t.Optional(
    t.String({ description: "localised name (formatted in the current user's locale)" }),
  ),
  preferred: t.Optional(
    t.Boolean({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
  symbol: t.Optional(t.String()),
  timeToQuantityConversionExpression: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['TIME', 'VOLUME', 'PERCENT'], { default: undefined })),
})

export const CategoriesDTOSchema = t.Array(
  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
)

export const CategoryDTOSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    default: t.Optional(
      t.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'internal identifier' }),
    ),
    name: t.Optional(
      t.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: t.Optional(
      t.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
    supportedClasses: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'PROJECT',
            'QUOTE',
            'QUOTE_TASK',
            'TASK',
            'PROVIDER',
            'CUSTOMER',
            'CUSTOMER_PERSON',
            'PROVIDER_PERSON',
            'FINANCIAL_REPORT',
            'REMINDER',
            'PROVIDER_INVOICE',
            'CUSTOMER_INVOICE',
            'PROJECT_GROUP',
          ],
          {
            description: 'set of types for which this category can be selected',
            default: undefined,
          },
        ),
        { uniqueItems: true, description: 'set of types for which this category can be selected' },
      ),
    ),
  },
  {
    description:
      'group of things (ie. customers or projects) similar in some way (ie. VIP customers)',
  },
)

export const ChargeLanguageCombinationDTOSchema = t.Object({
  sourceLanguageId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  targetLanguageId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ChargeDTOSchema = t.Object({
  calculationUnitId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  currencyId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ignoreMinimumCharge: t.Optional(t.Boolean()),
  invoiceId: t.Optional(t.String()),
  jobTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  languageCombination: t.Optional(ChargeLanguageCombinationDTOSchema),
  languageCombinationIdNumber: t.Optional(t.String()),
  minimumCharge: t.Optional(t.Number()),
  rateOrigin: t.Optional(
    t.UnionEnum(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED'], {
      default: undefined,
    }),
  ),
  total: t.Optional(t.Number()),
  type: t.Optional(t.UnionEnum(['SIMPLE', 'CAT'], { default: undefined })),
})

export const ContactsDTOSchema = t.Object({
  additionalIds: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
  ),
  primaryId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  sendBackToId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ResponsiblePersonsDTOSchema = t.Object({
  projectCoordinatorId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  projectManagerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ClassicPeopleDTOSchema = t.Object(
  {
    customerContacts: t.Optional(ContactsDTOSchema),
    responsiblePersons: t.Optional(ResponsiblePersonsDTOSchema),
  },
  { description: 'people' },
)

export const TimeDTOSchema = t.Object({
  value: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ProjectDatesDTOSchema = t.Object({
  actualDeliveryDate: t.Optional(TimeDTOSchema),
  actualStartDate: t.Optional(TimeDTOSchema),
  deadline: t.Optional(TimeDTOSchema),
  startDate: t.Optional(TimeDTOSchema),
})

export const TaskFileDTOSchema = t.Object(
  {
    category: t.Optional(
      t.UnionEnum(['WORKFILE', 'TM', 'DICTIONARY', 'REF', 'LOG_FILE'], {
        description: 'file category',
        default: undefined,
      }),
    ),
    content: t.Optional(t.String()),
    name: t.Optional(t.String()),
    token: t.Optional(t.String()),
    url: t.Optional(t.String()),
  },
  { description: 'describes files; remember that either url, content or token should be filled' },
)

export const InstructionsDTOSchema = t.Object({
  forProvider: t.Optional(t.String()),
  fromCustomer: t.Optional(t.String()),
  internal: t.Optional(t.String()),
  notes: t.Optional(t.String()),
  paymentNoteForCustomer: t.Optional(t.String()),
  paymentNoteForVendor: t.Optional(t.String()),
})

export const ClassicProjectCreateDTOSchema = t.Object({
  categoriesIds: t.Optional(
    t.Array(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'list of language categories',
      }),
      { description: 'list of language categories' },
    ),
  ),
  customerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  dates: t.Optional(ProjectDatesDTOSchema),
  inputFiles: t.Optional(t.Array(TaskFileDTOSchema, { description: 'input files' })),
  instructions: t.Optional(InstructionsDTOSchema),
  name: t.Optional(t.String()),
  people: t.Optional(ClassicPeopleDTOSchema),
  serviceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  sourceLanguageId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  specializationId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  targetLanguagesIds: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ),
})

export const JsonNodeSchema = t.Object({})

export const ColumnDTOSchema = t.Object({
  name: t.Optional(t.String()),
  settings: t.Optional(JsonNodeSchema),
})

export const CommonLanguageCombinationDTOSchema = t.Object(
  {
    sourceLanguageId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    targetLanguageId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'language combination (ie. PL -> EN)' },
)

export const CompetenciesDTOSchema = t.Object({
  languageCombinations: t.Optional(t.Array(CommonLanguageCombinationDTOSchema)),
})

export const CustomerContactEmailsDTOSchema = t.Object(
  {
    additional: t.Optional(
      t.Array(t.String({ description: 'additional e-mails addresses' }), {
        description: 'additional e-mails addresses',
      }),
    ),
    cc: t.Optional(
      t.Array(t.String({ description: 'e-mails which will be included in the CC list' }), {
        description: 'e-mails which will be included in the CC list',
      }),
    ),
    primary: t.String({ description: 'primary e-mail' }),
  },
  { description: 'emails' },
)

export const ContactDTOSchema = t.Object({
  emails: t.Optional(CustomerContactEmailsDTOSchema),
  fax: t.Optional(t.String({ description: 'fax number' })),
  phones: t.Optional(
    t.Array(t.String({ description: "phones' numbers" }), { description: "phones' numbers" }),
  ),
  sms: t.Optional(
    t.String({
      description: 'mobile phone for which SMS notifications will be sent (if configured)',
    }),
  ),
  websites: t.Optional(t.Array(t.String({ description: 'websites' }), { description: 'websites' })),
})

export const CountryDTOSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    default: t.Optional(
      t.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'internal identifier' }),
    ),
    name: t.Optional(
      t.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: t.Optional(
      t.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
    symbol: t.Optional(t.String({ description: 'specific symbol or abbreviation' })),
  },
  { description: 'distinct entity in political geography (ie. Poland)' },
)

export const CurrencyDTOSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    default: t.Optional(
      t.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'internal identifier' }),
    ),
    isoCode: t.Optional(
      t.String({
        description: '<a href="http://en.wikipedia.org/wiki/ISO_4217">ISO 4217 code</a>',
      }),
    ),
    name: t.Optional(
      t.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: t.Optional(
      t.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
    symbol: t.Optional(t.String({ description: 'specific symbol or abbreviation' })),
  },
  { description: 'medium of money exchange (ie. euro or dollar)' },
)

export const CurrencyHistoryDTOSchema = t.Object({
  dateFrom: t.Optional(TimeDTOSchema),
  exchangeRate: t.Optional(t.String()),
  lastModification: t.Optional(TimeDTOSchema),
  originDetails: t.Optional(t.String()),
  publicationDate: t.Optional(TimeDTOSchema),
})

export const CustomFieldDTOSchema = t.Object({
  key: t.Optional(t.String()),
  name: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(
      ['TEXT', 'DATE', 'DATE_AND_TIME', 'NUMBER', 'CHECKBOX', 'SELECTION', 'MULTI_SELECTION'],
      { default: undefined },
    ),
  ),
  value: t.Optional(t.Object({})),
})

export const CustomFieldsDTOSchema = t.Array(CustomFieldDTOSchema)

export const CustomerTaxNoDTOSchema = t.Object({
  number: t.Optional(t.String({ description: 'tax number' })),
  type: t.Optional(
    t.String({ description: 'type (ie. NIP, VAT Reg No, P.IVA) or empty value if unknown' }),
  ),
})

export const CustomerAccountingDTOSchema = t.Object({
  taxNumbers: t.Optional(t.Array(CustomerTaxNoDTOSchema)),
})

export const PersonContactEmailsDTOSchema = t.Object(
  {
    additional: t.Optional(
      t.Array(t.String({ description: 'additional e-mails addresses' }), {
        description: 'additional e-mails addresses',
      }),
    ),
    primary: t.String({ description: 'primary e-mail' }),
  },
  { description: 'emails' },
)

export const PersonContactDTOSchema = t.Object({
  emails: t.Optional(PersonContactEmailsDTOSchema),
  fax: t.Optional(t.String({ description: 'fax number' })),
  phones: t.Optional(
    t.Array(t.String({ description: "phones' numbers" }), { description: "phones' numbers" }),
  ),
  sms: t.Optional(
    t.String({
      description: 'mobile phone for which SMS notifications will be sent (if configured)',
    }),
  ),
})

export const CustomerPersonDTOSchema = t.Object(
  {
    active: t.Optional(t.Boolean()),
    contact: t.Optional(PersonContactDTOSchema),
    customFields: t.Optional(t.Array(CustomFieldDTOSchema)),
    customerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    firstProjectDate: t.Optional(t.Date()),
    firstQuoteDate: t.Optional(t.Date()),
    gender: t.Optional(t.UnionEnum(['FEMALE', 'MALE'], { default: undefined })),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    lastName: t.Optional(t.String()),
    lastProjectDate: t.Optional(t.Date()),
    lastQuoteDate: t.Optional(t.Date()),
    motherTonguesIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    name: t.Optional(t.String()),
    numberOfProjects: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    numberOfQuotes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    positionId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'CustomerPerson' },
)

export const CustomerResponsiblePersonsDTOSchema = t.Object({
  accountManagerId: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'account manager' }),
  ),
  projectCoordinatorId: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'project coordinator' }),
  ),
  projectManagerId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'project manager',
  }),
  salesPersonId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'sales person',
  }),
})

export const CustomerDTOSchema = t.Object({
  accountOnCustomerServer: t.Optional(t.String()),
  accounting: t.Optional(CustomerAccountingDTOSchema),
  billingAddress: t.Optional(AddressDTOSchema),
  branchId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  categoriesIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  clientFirstProjectDate: t.Optional(t.Date()),
  clientFirstQuoteDate: t.Optional(t.Date()),
  clientLastProjectDate: t.Optional(t.Date()),
  clientLastQuoteDate: t.Optional(t.Date()),
  clientNumberOfProjects: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  clientNumberOfQuotes: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  contact: t.Optional(ContactDTOSchema),
  contractNumber: t.Optional(t.String()),
  correspondenceAddress: t.Optional(AddressDTOSchema),
  customFields: t.Optional(t.Array(CustomFieldDTOSchema)),
  fullName: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  idNumber: t.Optional(t.String()),
  industriesIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  leadSourceId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  limitAccessToPeopleResponsible: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  notes: t.Optional(t.String()),
  persons: t.Optional(t.Array(CustomerPersonDTOSchema)),
  responsiblePersons: t.Optional(CustomerResponsiblePersonsDTOSchema),
  salesNotes: t.Optional(t.String()),
  status: t.Optional(t.UnionEnum(['ACTIVE', 'INACTIVE', 'POTENTIAL'], { default: undefined })),
})

export const CustomerDetailsDTOSchema = t.Object({
  addressLine: t.Optional(t.String()),
  city: t.Optional(t.String()),
  country: t.Optional(t.String()),
  countryId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  postalCode: t.Optional(t.String()),
  vatUE: t.Optional(t.String()),
})

export const CustomerInvoiceCreateDTOSchema = t.Object({
  prepaymentsIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  tasksIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  type: t.Optional(t.UnionEnum(['FINAL', 'DRAFT', 'CREDIT_NOTE'], { default: undefined })),
})

export const CustomerInvoiceCreateResultDTOSchema = t.Object({
  invoiceUrl: t.Optional(t.String()),
  invoicesIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
})

export const CustomerInvoiceDatesDTOSchema = t.Object({
  draftDate: t.Optional(TimeDTOSchema),
  finalDate: t.Optional(TimeDTOSchema),
  invoiceDate: t.Optional(TimeDTOSchema),
  paymentDueDate: t.Optional(TimeDTOSchema),
})

export const PaymentTermsDTOSchema = t.Object({
  description: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const TaskFinanceDTOSchema = t.Object(
  { invoiceable: t.Optional(t.Boolean({ description: 'is this task invoiceable or not' })) },
  { description: 'finance' },
)

export const TaskJobsDTOSchema = t.Object({
  jobCount: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  jobIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
})

export const TaskDTOSchema = t.Object({
  clientTaskPONumber: t.Optional(t.String({ description: 'client task PO number' })),
  customFields: t.Optional(t.Array(CustomFieldDTOSchema)),
  dates: t.Optional(ProjectDatesDTOSchema),
  finance: t.Optional(TaskFinanceDTOSchema),
  id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'internal identifier' }),
  ),
  idNumber: t.Optional(t.String({ description: 'identifier' })),
  instructions: t.Optional(InstructionsDTOSchema),
  jobs: t.Optional(TaskJobsDTOSchema),
  languageCombination: t.Optional(CommonLanguageCombinationDTOSchema),
  name: t.Optional(t.String({ description: 'name' })),
  people: t.Optional(ClassicPeopleDTOSchema),
  projectId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: "project's internal identifier",
    }),
  ),
  quoteId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: "quote's internal identifier",
    }),
  ),
})

export const CustomerInvoiceDTOSchema = t.Object({
  currencyId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  customerDetails: t.Optional(CustomerDetailsDTOSchema),
  customerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  dates: t.Optional(CustomerInvoiceDatesDTOSchema),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  invoiceNumber: t.Optional(t.String()),
  paymentMethodId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  paymentTerms: t.Optional(PaymentTermsDTOSchema),
  status: t.Optional(t.UnionEnum(['NOT_READY', 'READY', 'SENT'], { default: undefined })),
  tasks: t.Optional(t.Array(TaskDTOSchema)),
  tasksValue: t.Optional(t.Number()),
  totalGross: t.Optional(t.Number()),
  totalInWords: t.Optional(t.String()),
  totalNetto: t.Optional(t.Number()),
  type: t.Optional(t.UnionEnum(['FINAL', 'DRAFT', 'CREDIT_NOTE'], { default: undefined })),
  vatCalculationRule: t.Optional(
    t.UnionEnum(['SUM_ITEMS', 'BY_NET_TOTAL'], { default: undefined }),
  ),
})

export const EventSchema = t.Object({
  raiseTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, writeOnly: true })),
})

export const EventsQueueSchema = t.Object({
  all: t.Optional(t.Array(EventSchema)),
  empty: t.Optional(t.Boolean()),
  readyToBeDispatched: t.Optional(t.Boolean()),
})

export const IdentifierSchema = t.Object({
  compoundId: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const DictionaryEntitySchema = t.Object({
  active: t.Optional(t.Boolean()),
  andClearEventsQueue: t.Optional(EventsQueueSchema),
  auditDisplayName: t.Optional(t.String()),
  auditPath: t.Optional(t.String()),
  classNameKey: t.Optional(t.String()),
  classSimpleName: t.Optional(t.String()),
  compoundId: t.Optional(t.String()),
  defaultEntity: t.Optional(t.Boolean()),
  displayName: t.Optional(t.String()),
  entityMarkedAsNotSupposedToBePersisted: t.Optional(t.Boolean()),
  eventsQueueReadyToBeDispatched: t.Optional(t.Boolean()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  identifier: t.Optional(IdentifierSchema),
  internalDescription: t.Optional(t.String()),
  lastModificationDate: t.Optional(t.Date()),
  name: t.String(),
  packedCompoundId: t.Optional(t.String()),
  preferedEntity: t.Boolean(),
  preferred: t.Optional(t.Boolean()),
  version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const DocumentsDTOSchema = t.Object({ projectConfirmationStatus: t.Optional(t.String()) })

export const DownloadDocumentsRequestDTOSchema = t.Object({
  ids: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
})

export const EntityWithNameDTOSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const ExportRequestDTOSchema = t.Object({
  ids: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
})

export const LanguageCombinationDtoSchema = t.Object({
  sourceLanguageId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  targetLanguageId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ExternalFileDtoSchema = t.Object({
  category: t.Optional(t.String()),
  externalInfo: t.Optional(t.Record(t.String(), t.String())),
  filename: t.Optional(t.String()),
  languageCombinationIds: t.Optional(t.Array(LanguageCombinationDtoSchema)),
  languageIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
})

export const FileCategorizationDtoSchema = t.Object({
  category: t.Optional(t.String()),
  fileId: t.Optional(t.String()),
  languageCombinationIds: t.Optional(t.Array(LanguageCombinationDtoSchema)),
  languageIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
})

export const FileCategorizationsDtoSchema = t.Object({
  files: t.Optional(t.Array(FileCategorizationDtoSchema)),
})

export const FileDTOSchema = t.Object({
  content: t.Optional(t.String()),
  name: t.Optional(t.String()),
  token: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const FileDtoSchema = t.Object({ fileId: t.Optional(t.String()) })

export const FileLinkCategorizationDtoSchema = t.Object({
  category: t.Optional(t.String()),
  externalInfo: t.Optional(t.Record(t.String(), t.String())),
  filename: t.Optional(t.String()),
  languageCombinationIds: t.Optional(t.Array(LanguageCombinationDtoSchema)),
  languageIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  toBeGenerated: t.Optional(t.Boolean()),
  url: t.Optional(t.String()),
})

export const FileLinkCategorizationsDtoSchema = t.Object({
  fileLinks: t.Optional(t.Array(FileLinkCategorizationDtoSchema)),
})

export const FileMetadataDTOSchema = t.Object({
  categoryKey: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lastModifiedOn: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const FileShareStatusDtoSchema = t.Object({
  fileId: t.Optional(t.String()),
  message: t.Optional(t.String()),
  successful: t.Optional(t.Boolean()),
})

export const FileToUploadDtoSchema = t.Object({ file: t.Optional(t.File()) })

export const FilesArchiveDtoSchema = t.Object({ archiveUrl: t.Optional(t.String()) })

export const FilesDtoSchema = t.Object({
  files: t.Optional(t.Array(t.String(), { uniqueItems: true })),
})

export const FilesShareStatusDtoSchema = t.Object({
  statuses: t.Optional(t.Array(FileShareStatusDtoSchema, { uniqueItems: true })),
})

export const FilterDTOSchema = t.Object({ properties: t.Optional(t.Array(t.Object({}))) })

export const FilterPropertyDTOSchema = t.Object({
  name: t.Optional(t.String()),
  settings: t.Optional(t.Object({})),
  settingsPresent: t.Optional(t.Boolean()),
  type: t.Optional(t.String()),
})

export const FinanceDTOSchema = t.Object({
  ROI: t.Optional(t.Number()),
  currencyId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  margin: t.Optional(t.Number()),
  payables: t.Optional(t.Array(ChargeDTOSchema)),
  profit: t.Optional(t.Number()),
  receivables: t.Optional(t.Array(ChargeDTOSchema)),
  totalAgreed: t.Optional(t.Number()),
  totalCost: t.Optional(t.Number()),
})

export const FormDataContentDispositionSchema = t.Object({
  creationDate: t.Optional(t.Date()),
  fileName: t.Optional(t.String()),
  modificationDate: t.Optional(t.Date()),
  name: t.Optional(t.String()),
  parameters: t.Optional(t.Record(t.String(), t.String())),
  readDate: t.Optional(t.Date()),
  size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  type: t.Optional(t.String()),
})

export const FormDataBodyPartSchema = t.Object({
  contentDisposition: t.Optional(ContentDispositionSchema),
  entity: t.Optional(t.Object({})),
  formDataContentDisposition: t.Optional(FormDataContentDispositionSchema),
  headers: t.Optional(
    t.Object({ empty: t.Optional(t.Boolean()) }, { additionalProperties: t.Array(t.String()) }),
  ),
  mediaType: t.Optional(
    t.Object({
      parameters: t.Optional(t.Record(t.String(), t.String())),
      subtype: t.Optional(t.String()),
      type: t.Optional(t.String()),
      wildcardSubtype: t.Optional(t.Boolean()),
      wildcardType: t.Optional(t.Boolean()),
    }),
  ),
  messageBodyWorkers: t.Optional(MessageBodyWorkersSchema),
  name: t.Optional(t.String()),
  parameterizedHeaders: t.Optional(
    t.Object(
      { empty: t.Optional(t.Boolean()) },
      { additionalProperties: t.Array(ParameterizedHeaderSchema) },
    ),
  ),
  parent: t.Optional(MultiPartSchema),
  providers: t.Optional(t.Object({})),
  simple: t.Optional(t.Boolean()),
  value: t.Optional(t.String()),
})

export const FormDataMultiPartSchema = t.Object({
  bodyParts: t.Optional(t.Array(BodyPartSchema)),
  contentDisposition: t.Optional(ContentDispositionSchema),
  entity: t.Optional(t.Object({})),
  fields: t.Optional(t.Record(t.String(), t.Array(FormDataBodyPartSchema))),
  headers: t.Optional(
    t.Object({ empty: t.Optional(t.Boolean()) }, { additionalProperties: t.Array(t.String()) }),
  ),
  mediaType: t.Optional(
    t.Object({
      parameters: t.Optional(t.Record(t.String(), t.String())),
      subtype: t.Optional(t.String()),
      type: t.Optional(t.String()),
      wildcardSubtype: t.Optional(t.Boolean()),
      wildcardType: t.Optional(t.Boolean()),
    }),
  ),
  messageBodyWorkers: t.Optional(MessageBodyWorkersSchema),
  parameterizedHeaders: t.Optional(
    t.Object(
      { empty: t.Optional(t.Boolean()) },
      { additionalProperties: t.Array(ParameterizedHeaderSchema) },
    ),
  ),
  parent: t.Optional(MultiPartSchema),
  providers: t.Optional(t.Object({})),
})

export const ParameterSchema = t.Object({
  type: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const GetLicenseResultSchema = t.Object({
  clientId: t.Optional(t.String()),
  parameters: t.Optional(t.Record(t.String(), ParameterSchema)),
})

export const ImportRequestDTOSchema = t.Object({ fileToken: t.Optional(t.String()) })

export const ImportResultDTOSchema = t.Object({
  currentSystemVersion: t.Optional(t.String()),
  importedReportsNames: t.Optional(t.Array(t.String())),
  invalidReportsNames: t.Optional(t.Array(t.String())),
  targetSystemVersion: t.Optional(t.String()),
})

export const IndustriesDTOSchema = t.Array(
  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
)

export const IndustryDTOSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    default: t.Optional(
      t.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'internal identifier' }),
    ),
    name: t.Optional(
      t.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: t.Optional(
      t.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
  },
  { description: 'industry related with translation (ie. biotechnology)' },
)

export const InputFilesDTOSchema = t.Object({
  logFiles: t.Optional(t.Array(FileDTOSchema)),
  referenceFiles: t.Optional(t.Array(FileDTOSchema)),
  terminology: t.Optional(t.Array(FileDTOSchema)),
  tm: t.Optional(t.Array(FileDTOSchema)),
  workFiles: t.Optional(t.Array(FileDTOSchema)),
})

export const InvitationStatisticsDTOSchema = t.Object({
  alreadyRegisteredPersonsCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  invitedPersonsCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  providersWithAlreadyRegisteredPersonCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  providersWithInvitedPersonCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  providersWithoutPersonCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const JobCommunicationDtoSchema = t.Object({
  instructionsForAllJobs: t.Optional(t.String()),
  instructionsForJob: t.Optional(t.String()),
  noteFromVendor: t.Optional(t.String()),
})

export const JobFilesDTOSchema = t.Object({
  inputFiles: t.Optional(t.Array(FileDTOSchema)),
  outputFiles: t.Optional(t.Array(FileDTOSchema)),
})

export const JobDTOSchema = t.Object({
  files: t.Optional(JobFilesDTOSchema),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  idNumber: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const JobDatesDtoSchema = t.Object({
  actualEndDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  actualStartDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  deadline: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  startDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const JobDocumentsDtoSchema = t.Object({ purchaseOrderStatus: t.Optional(t.String()) })

export const JobFilesDtoSchema = t.Object({
  deliveredInJobFiles: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  sharedReferenceFiles: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  sharedWorkFiles: t.Optional(t.Array(t.String(), { uniqueItems: true })),
})

export const JobLanguageCombinationDtoSchema = t.Object({
  sourceLanguageId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  specializationId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  targetLanguageId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const StepTypeSemanticsDtoSchema = t.Object({
  canVerifyFiles: t.Optional(t.Boolean()),
  isScripted: t.Optional(t.Boolean()),
})

export const StepTypeDtoSchema = t.Object({
  id: t.Optional(t.String()),
  jobTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  semantics: t.Optional(StepTypeSemanticsDtoSchema),
})

export const JobDtoSchema = t.Object({
  communication: t.Optional(JobCommunicationDtoSchema),
  dates: t.Optional(JobDatesDtoSchema),
  documents: t.Optional(JobDocumentsDtoSchema),
  files: t.Optional(JobFilesDtoSchema),
  id: t.Optional(t.String()),
  idNumber: t.Optional(t.String()),
  languages: t.Optional(t.Array(JobLanguageCombinationDtoSchema)),
  name: t.Optional(t.String()),
  status: t.Optional(t.String()),
  stepNumber: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  stepType: t.Optional(StepTypeDtoSchema),
  vendorId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  vendorPriceProfileId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const JobStatusDTOSchema = t.Object({
  externalId: t.Optional(t.String()),
  status: t.Optional(t.String()),
})

export const JobTypeDTOSchema = t.Object({
  active: t.Optional(
    t.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
  ),
  calculationUnitIds: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ),
  default: t.Optional(
    t.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
  ),
  filesNeeded: t.Optional(t.Boolean()),
  id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'internal identifier' }),
  ),
  name: t.Optional(
    t.String({ description: "localised name (formatted in the current user's locale)" }),
  ),
  preferred: t.Optional(
    t.Boolean({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
  providedByClient: t.Optional(t.Boolean()),
  relationToLanguage: t.Optional(
    t.UnionEnum(
      [
        'LANGUAGE_COMBINATION_RELATED',
        'SOURCE_LANGUAGE_RELATED_ONLY',
        'TARGET_LANGUAGE_RELATED_ONLY',
        'LANGUAGE_INDEPENDENT',
      ],
      { default: undefined },
    ),
  ),
  vendorProductivity: t.Optional(t.Number()),
  vendorProductivityCalculationUnitId: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
})

export const LanguageCombinationDTOSchema = t.Object({
  sourceLanguageId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  specializationId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  targetLanguageId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const LanguageDTOSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    default: t.Optional(
      t.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'internal identifier' }),
    ),
    iso6391: t.Optional(
      t.String({
        description:
          '<a href="http://en.wikipedia.org/wiki/List_of_ISO_639-1_codes">ISO 639-1 code</a>',
      }),
    ),
    iso6392: t.Optional(
      t.String({
        description:
          '<a href="http://en.wikipedia.org/wiki/List_of_ISO_639-2_codes">ISO 639-2 code</a>',
      }),
    ),
    name: t.Optional(
      t.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: t.Optional(
      t.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
    symbol: t.Optional(t.String({ description: 'specific symbol or abbreviation' })),
  },
  { description: 'language (ie. Polish)' },
)

export const LanguageRelationDtoSchema = t.Object({
  languageCombinations: t.Optional(t.Array(LanguageCombinationDtoSchema)),
  languages: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
  ),
})

export const LanguageSpecializationDTOSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    default: t.Optional(
      t.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'internal identifier' }),
    ),
    name: t.Optional(
      t.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: t.Optional(
      t.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
  },
  { description: 'language specialization (ie. railways)' },
)

export const LastModificationDTOSchema = t.Object({
  date: t.Optional(t.String()),
  modifier: t.Optional(t.String()),
})

export const LeadSourceDTOSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    availableForCustomer: t.Optional(
      t.Boolean({ description: 'should be available for customer' }),
    ),
    availableForProvider: t.Optional(
      t.Boolean({ description: 'should be available for provider' }),
    ),
    default: t.Optional(
      t.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'internal identifier' }),
    ),
    name: t.Optional(
      t.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: t.Optional(
      t.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
  },
  { description: 'origin of a customer (ie. recomendation from another customer)' },
)

export const LocalSettingsDTOSchema = t.Object({
  maxLinesInRow: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  maxRows: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const LongDTOSchema = t.Object({
  value: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const MacroRequestDTOSchema = t.Object({
  async: t.Optional(
    t.Boolean({
      description:
        'indicates whether the macro should be executed asynchronously or synchronously (default: false)',
    }),
  ),
  ids: t.Optional(
    t.Array(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'list of internal identifiers of elements to be processed by the macro, can be empty for certain macros',
      }),
      {
        description:
          'list of internal identifiers of elements to be processed by the macro, can be empty for certain macros',
      },
    ),
  ),
  params: t.Optional(
    t.Record(
      t.String(),
      t.Object(
        {},
        {
          description:
            'map of custom key-value pairs that can optionally parametrize the macro execution',
        },
      ),
      {
        description:
          'map of custom key-value pairs that can optionally parametrize the macro execution',
      },
    ),
  ),
})

export const PersonDepartmentDTOSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    default: t.Optional(
      t.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'internal identifier' }),
    ),
    name: t.Optional(
      t.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: t.Optional(
      t.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
  },
  { description: "person's department (ie. human resources)" },
)

export const PersonPositionDTOSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    default: t.Optional(
      t.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'internal identifier' }),
    ),
    name: t.Optional(
      t.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: t.Optional(
      t.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
  },
  { description: "person's position (ie. proofreader)" },
)

export const ProvinceDTOSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    countryId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: "country's identifier",
      }),
    ),
    default: t.Optional(
      t.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'internal identifier' }),
    ),
    name: t.Optional(
      t.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: t.Optional(
      t.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
  },
  { description: 'territorial unit within a country (ie. Nebraska)' },
)

export const ManyValuesPerTypeDTOSchema = t.Object({
  calculationUnit: t.Optional(t.Array(CalculationUnitDTOSchema)),
  category: t.Optional(t.Array(CategoryDTOSchema)),
  country: t.Optional(t.Array(CountryDTOSchema)),
  currency: t.Optional(t.Array(CurrencyDTOSchema)),
  industry: t.Optional(t.Array(IndustryDTOSchema)),
  jobType: t.Optional(t.Array(JobTypeDTOSchema)),
  language: t.Optional(t.Array(LanguageDTOSchema)),
  leadSource: t.Optional(t.Array(LeadSourceDTOSchema)),
  personDepartment: t.Optional(t.Array(PersonDepartmentDTOSchema)),
  personPosition: t.Optional(t.Array(PersonPositionDTOSchema)),
  province: t.Optional(t.Array(ProvinceDTOSchema)),
  specialization: t.Optional(t.Array(LanguageSpecializationDTOSchema)),
})

export const OrderDTOSchema = t.Object({
  column: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const PayableCreateDTOSchema = t.Object({
  calculationUnitId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  catLogFile: t.Optional(FileDTOSchema),
  currencyId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ignoreMinimumCharge: t.Optional(t.Boolean()),
  invoiceId: t.Optional(t.String()),
  jobId: t.Optional(t.Object({})),
  jobTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  languageCombination: t.Optional(ChargeLanguageCombinationDTOSchema),
  languageCombinationIdNumber: t.Optional(t.String()),
  minimumCharge: t.Optional(t.Number()),
  quantity: t.Optional(t.Number()),
  rate: t.Optional(t.Number()),
  rateOrigin: t.Optional(
    t.UnionEnum(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED'], {
      default: undefined,
    }),
  ),
  total: t.Optional(t.Number()),
  type: t.Optional(t.UnionEnum(['SIMPLE', 'CAT'], { default: undefined })),
})

export const PayableDTOSchema = t.Object({
  calculationUnitId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  currencyId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ignoreMinimumCharge: t.Optional(t.Boolean()),
  invoiceId: t.Optional(t.String()),
  jobId: t.Optional(t.Object({})),
  jobTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  languageCombination: t.Optional(ChargeLanguageCombinationDTOSchema),
  languageCombinationIdNumber: t.Optional(t.String()),
  minimumCharge: t.Optional(t.Number()),
  quantity: t.Optional(t.Number()),
  rate: t.Optional(t.Number()),
  rateOrigin: t.Optional(
    t.UnionEnum(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED'], {
      default: undefined,
    }),
  ),
  total: t.Optional(t.Number()),
  type: t.Optional(t.UnionEnum(['SIMPLE', 'CAT'], { default: undefined })),
})

export const PaymentDTOSchema = t.Object({
  amount: t.Optional(t.Number()),
  notes: t.Optional(t.String()),
  paymentDate: t.Optional(TimeDTOSchema),
  paymentMethodId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PeopleDTOSchema = t.Object({
  projectManagerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PermissionsDTOSchema = t.Object({
  sharedGroups: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
  ),
})

export const PreferredRequestDTOSchema = t.Object({ preferred: t.Optional(t.Boolean()) })

export const ProjectCreateDTOSchema = t.Object({
  clientId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  externalId: t.Optional(t.String()),
  name: t.Optional(t.String()),
  serviceId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ProjectDTOv1Schema = t.Object({
  categoriesIds: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
  ),
  contactPersonId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  contacts: t.Optional(ContactsDTOSchema),
  customFields: t.Optional(t.Array(CustomFieldDTOSchema)),
  customerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  dates: t.Optional(ProjectDatesDTOSchema),
  finance: t.Optional(FinanceDTOSchema),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  idNumber: t.Optional(t.String()),
  instructions: t.Optional(InstructionsDTOSchema),
  isClassicProject: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  projectId: t.Optional(t.String()),
  projectManagerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  specializationId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  status: t.Optional(
    t.UnionEnum(['REQUESTED_PROJECT', 'OPENED', 'CLOSED', 'CANCELLED', 'CLAIM'], {
      default: undefined,
    }),
  ),
  tasks: t.Optional(t.Array(TaskDTOSchema)),
})

export const ProjectLanguagesDTOSchema = t.Object({
  languageCombinations: t.Optional(t.Array(LanguageCombinationDTOSchema)),
  sourceLanguageId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  specializationId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  targetLanguageIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
})

export const VolumeDTOSchema = t.Object({
  unitId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  value: t.Optional(t.Number()),
})

export const ProjectDTOv2Schema = t.Object({
  budgetCode: t.Optional(t.String()),
  categoryIds: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
  ),
  clientDeadline: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  clientId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  clientNotes: t.Optional(t.String()),
  clientReferenceNumber: t.Optional(t.String()),
  documents: t.Optional(DocumentsDTOSchema),
  id: t.Optional(t.String()),
  instructionsForAllJobs: t.Optional(t.String()),
  internalNotes: t.Optional(t.String()),
  isClassicProject: t.Optional(t.Boolean()),
  languages: t.Optional(ProjectLanguagesDTOSchema),
  name: t.Optional(t.String()),
  orderedOn: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  origin: t.Optional(t.String()),
  people: t.Optional(PeopleDTOSchema),
  projectId: t.Optional(t.String()),
  projectIdNumber: t.Optional(t.String()),
  quoteIdNumber: t.Optional(t.String()),
  serviceId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  status: t.Optional(t.String()),
  volume: t.Optional(VolumeDTOSchema),
})

export const ProjectFileAddedByDtoSchema = t.Object({
  userType: t.Optional(t.String()),
  vendorId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const RemoteCATToolReferencesDtoSchema = t.Object({
  catResourceId: t.Optional(t.String()),
  catToolDocumentId: t.Optional(t.String()),
  editorUrl: t.Optional(t.String()),
})

export const ProjectFileDtoSchema = t.Object({
  addedBy: t.Optional(ProjectFileAddedByDtoSchema),
  addedInJob: t.Optional(t.String()),
  addedInLastStep: t.Optional(t.Boolean()),
  addedInStep: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  categoryKey: t.Optional(t.String()),
  id: t.Optional(t.String()),
  isAccepted: t.Optional(t.Boolean()),
  isLink: t.Optional(t.Boolean()),
  isRemote: t.Optional(t.Boolean()),
  languageRelation: t.Optional(LanguageRelationDtoSchema),
  lastModifiedOn: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  remoteCATToolReferences: t.Optional(RemoteCATToolReferencesDtoSchema),
  sharedWithJobs: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  url: t.Optional(t.String()),
})

export const ProjectStatusDTOSchema = t.Object({ status: t.Optional(t.String()) })

export const ProviderPersonDTOSchema = t.Object({
  active: t.Optional(t.Boolean()),
  contact: t.Optional(PersonContactDTOSchema),
  customFields: t.Optional(t.Array(CustomFieldDTOSchema)),
  gender: t.Optional(t.UnionEnum(['FEMALE', 'MALE'], { default: undefined })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lastName: t.Optional(t.String()),
  motherTonguesIds: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
  ),
  name: t.Optional(t.String()),
  positionId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  providerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ProviderDTOSchema = t.Object({
  billingAddress: t.Optional(AddressDTOSchema),
  branchId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  competencies: t.Optional(CompetenciesDTOSchema),
  contact: t.Optional(ContactDTOSchema),
  correspondenceAddress: t.Optional(AddressDTOSchema),
  customFields: t.Optional(t.Array(CustomFieldDTOSchema)),
  fullName: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  idNumber: t.Optional(t.String()),
  leadSourceId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  notes: t.Optional(t.String()),
  persons: t.Optional(t.Array(ProviderPersonDTOSchema)),
  status: t.Optional(
    t.UnionEnum(
      [
        'ACTIVE',
        'INACTIVE',
        'WAITING_FOR_APPROVAL',
        'REJECTED',
        'TOO_EXPENSIVE',
        'INCOMPLETE_DATA',
        'POTENTIAL',
        'NOT_CONFIRMED',
      ],
      { default: undefined },
    ),
  ),
})

export const ProviderInvoiceCreateDTOSchema = t.Object({
  jobsIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
})

export const ProviderInvoiceCreateResultDTOSchema = t.Object({
  invoiceUrl: t.Optional(t.String()),
  invoicesIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
})

export const ProviderInvoiceDatesDTOSchema = t.Object({
  draftDate: t.Optional(TimeDTOSchema),
  finalDate: t.Optional(TimeDTOSchema),
  invoiceUploadedDate: t.Optional(TimeDTOSchema),
  paymentDueDate: t.Optional(TimeDTOSchema),
})

export const ProviderInvoiceDTOSchema = t.Object({
  currencyId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  dates: t.Optional(ProviderInvoiceDatesDTOSchema),
  draftNumber: t.Optional(t.String()),
  finalNumber: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  internalNumber: t.Optional(t.String()),
  jobsNetValue: t.Optional(t.Number()),
  notesFromProvider: t.Optional(t.String()),
  paymentStatus: t.Optional(
    t.UnionEnum(['NOT_PAID', 'FULLY_PAID', 'IRRECOVERABLE', 'PARTIALLY_PAID'], {
      default: undefined,
    }),
  ),
  providerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  status: t.Optional(
    t.UnionEnum(['POSTPONED', 'TO_BE_SENT', 'SENT', 'CONFIRMED', 'BILL_CREATED'], {
      default: undefined,
    }),
  ),
  totalGross: t.Optional(t.Number()),
  totalGrossInWords: t.Optional(t.String()),
  totalNetto: t.Optional(t.Number()),
})

export const QuoteCreateDTOSchema = t.Object({
  clientId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  opportunityOfferId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  serviceId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const QuoteDatesDTOSchema = t.Object({
  createdOn: t.Optional(TimeDTOSchema),
  deadline: t.Optional(TimeDTOSchema),
  offerExpiry: t.Optional(TimeDTOSchema),
  startDate: t.Optional(TimeDTOSchema),
})

export const QuoteDTOv1Schema = t.Object({
  automaticallyAcceptSentQuote: t.Optional(t.Boolean()),
  categoriesIds: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
  ),
  contactPersonId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  customFields: t.Optional(t.Array(CustomFieldDTOSchema)),
  customerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  dates: t.Optional(QuoteDatesDTOSchema),
  finance: t.Optional(FinanceDTOSchema),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  idNumber: t.Optional(t.String()),
  instructions: t.Optional(InstructionsDTOSchema),
  isClassicQuote: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  quoteId: t.Optional(t.String()),
  salesPersonId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  status: t.Optional(t.String()),
  tasks: t.Optional(t.Array(TaskDTOSchema)),
})

export const QuoteDTOv2Schema = t.Object({
  budgetCode: t.Optional(t.String()),
  businessDays: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  categoryIds: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
  ),
  clientDeadline: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  clientId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  clientNotes: t.Optional(t.String()),
  clientReferenceNumber: t.Optional(t.String()),
  createdOn: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  documents: t.Optional(DocumentsDTOSchema),
  expectedDeliveryDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  id: t.Optional(t.String()),
  instructionsForAllJobs: t.Optional(t.String()),
  internalNotes: t.Optional(t.String()),
  isClassicQuote: t.Optional(t.Boolean()),
  languages: t.Optional(ProjectLanguagesDTOSchema),
  name: t.Optional(t.String()),
  origin: t.Optional(t.String()),
  people: t.Optional(PeopleDTOSchema),
  quoteExpiry: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  quoteId: t.Optional(t.String()),
  quoteIdNumber: t.Optional(t.String()),
  serviceId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  status: t.Optional(t.String()),
  volume: t.Optional(VolumeDTOSchema),
})

export const ReceivableCreateDTOSchema = t.Object({
  calculationUnitId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  catLogFile: t.Optional(FileDTOSchema),
  currencyId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ignoreMinimumCharge: t.Optional(t.Boolean()),
  invoiceId: t.Optional(t.String()),
  jobTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  languageCombination: t.Optional(ChargeLanguageCombinationDTOSchema),
  languageCombinationIdNumber: t.Optional(t.String()),
  minimumCharge: t.Optional(t.Number()),
  quantity: t.Optional(t.Number()),
  rate: t.Optional(t.Number()),
  rateOrigin: t.Optional(
    t.UnionEnum(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED'], {
      default: undefined,
    }),
  ),
  taskId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total: t.Optional(t.Number()),
  type: t.Optional(t.UnionEnum(['SIMPLE', 'CAT'], { default: undefined })),
})

export const ReceivableDTOSchema = t.Object({
  calculationUnitId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  currencyId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ignoreMinimumCharge: t.Optional(t.Boolean()),
  invoiceId: t.Optional(t.String()),
  jobTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  languageCombination: t.Optional(ChargeLanguageCombinationDTOSchema),
  languageCombinationIdNumber: t.Optional(t.String()),
  minimumCharge: t.Optional(t.Number()),
  quantity: t.Optional(t.Number()),
  rate: t.Optional(t.Number()),
  rateOrigin: t.Optional(
    t.UnionEnum(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED'], {
      default: undefined,
    }),
  ),
  taskId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total: t.Optional(t.Number()),
  type: t.Optional(t.UnionEnum(['SIMPLE', 'CAT'], { default: undefined })),
})

export const ReportResultDTOSchema = t.Object({ url: t.Optional(t.String()) })

export const SendRemindersRequestDTOSchema = t.Object({
  ids: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
})

export const SendRemindersResponseDTOSchema = t.Object({
  numberOfSentEmails: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const ServiceDTOSchema = t.Object({
  active: t.Optional(
    t.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
  ),
  default: t.Optional(
    t.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
  ),
  id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'internal identifier' }),
  ),
  name: t.Optional(
    t.String({ description: "localised name (formatted in the current user's locale)" }),
  ),
  preferred: t.Optional(
    t.Boolean({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    }),
  ),
})

export const SettingsDTOSchema = t.Object({
  local: t.Optional(LocalSettingsDTOSchema),
  name: t.Optional(t.String()),
})

export const SmartContactsDTOSchema = t.Object({
  additionalIds: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
  ),
  primaryId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const SmartCustomFieldDTOSchema = t.Object({ value: t.Optional(t.Object({})) })

export const SourceLanguageDTOSchema = t.Object({
  sourceLanguageId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const SpecializationDTOSchema = t.Object({
  specializationId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const StatusRequestDTOSchema = t.Object({
  status: t.Optional(
    t.UnionEnum(['POSTPONED', 'TO_BE_SENT', 'SENT', 'CONFIRMED', 'BILL_CREATED'], {
      default: undefined,
    }),
  ),
})

export const StringDTOSchema = t.Object({ value: t.Optional(t.String()) })

export const SubscriptionDTOSchema = t.Object({
  embed: t.Optional(
    t.String({ description: 'additional fields which should be embedded in the event' }),
  ),
  event: t.Optional(t.String({ description: 'event to which you want to subscribe' })),
  filter: t.Optional(t.String({ description: "filter expression in the form 'attribute=value'" })),
  url: t.Optional(t.String({ description: 'url that will be invoked by XTRF on event' })),
})

export const TargetLanguagesDTOSchema = t.Object({
  targetLanguageIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
})

export const TaskCreateDTOSchema = t.Object({
  clientTaskPONumber: t.Optional(t.String({ description: 'client task PO number' })),
  dates: t.Optional(ProjectDatesDTOSchema),
  files: t.Optional(t.Array(TaskFileDTOSchema, { description: 'files' })),
  instructions: t.Optional(InstructionsDTOSchema),
  languageCombination: t.Optional(CommonLanguageCombinationDTOSchema),
  name: t.Optional(t.String({ description: 'name' })),
  people: t.Optional(ClassicPeopleDTOSchema),
  specializationId: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'specialization' }),
  ),
  workflowId: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'workflow' }),
  ),
})

export const TaskFilesDTOSchema = t.Object({
  bundles: t.Optional(t.Record(t.String(), t.Array(FileDTOSchema))),
  inputFiles: t.Optional(InputFilesDTOSchema),
  jobs: t.Optional(t.Array(JobDTOSchema)),
  outputFiles: t.Optional(t.Array(FileDTOSchema)),
})

export const TaskProgressDTOSchema = t.Object({
  phase: t.Optional(t.String()),
  status: t.Optional(t.String()),
})

export const TimeZoneDTOSchema = t.Object({
  displayName: t.Optional(t.String()),
  id: t.Optional(t.String()),
  offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const UrlResultDTOSchema = t.Object({ url: t.Optional(t.String()) })

export const UserDTOSchema = t.Object({
  customFields: t.Optional(t.Array(CustomFieldDTOSchema)),
  email: t.Optional(t.String()),
  firstName: t.Optional(t.String()),
  gender: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lastName: t.Optional(t.String()),
  login: t.Optional(t.String()),
  mobilePhone: t.Optional(t.String()),
  phone: t.Optional(t.String()),
  positionName: t.Optional(t.String()),
  timeZoneId: t.Optional(t.String()),
  userGroupName: t.Optional(t.String()),
})

export const VendorPriceProfileDTOSchema = t.Object({
  vendorPriceProfileId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ViewBriefDTOSchema = t.Object({
  access: t.Optional(AccessDTOSchema),
  current: t.Optional(t.Boolean()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lastModification: t.Optional(LastModificationDTOSchema),
  mine: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  owner: t.Optional(t.String()),
})

export const ViewDTOSchema = t.Object({
  columns: t.Optional(t.Array(ColumnDTOSchema)),
  order: t.Optional(OrderDTOSchema),
  permissions: t.Optional(PermissionsDTOSchema),
  settings: t.Optional(SettingsDTOSchema),
})

export const ViewDetailsDTOSchema = t.Object({
  access: t.Optional(AccessDTOSchema),
  actions: t.Optional(t.Array(ActionDTOSchema)),
  filter: t.Optional(FilterDTOSchema),
  view: t.Optional(ViewDTOSchema),
  viewId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ViewWithIdDTOSchema = t.Object({
  columns: t.Optional(t.Array(ColumnDTOSchema)),
  order: t.Optional(OrderDTOSchema),
  permissions: t.Optional(PermissionsDTOSchema),
  settings: t.Optional(SettingsDTOSchema),
  viewId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ViewsBriefDTOSchema = t.Object({
  access: t.Optional(AccessDTOSchema),
  list: t.Optional(t.Array(ViewBriefDTOSchema)),
})
