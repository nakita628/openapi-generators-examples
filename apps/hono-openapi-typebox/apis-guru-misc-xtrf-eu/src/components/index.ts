import { Type, type Static } from 'typebox'

export const AccessDTOSchema = Type.Object(
  { change: Type.Optional(Type.Boolean()), delete: Type.Optional(Type.Boolean()) },
  { ref: 'AccessDTO' },
)

export type AccessDTO = Static<typeof AccessDTOSchema>

export const AccessTokenDTOSchema = Type.Object(
  { token: Type.Optional(Type.String()), url: Type.Optional(Type.String()) },
  { ref: 'AccessTokenDTO' },
)

export type AccessTokenDTO = Static<typeof AccessTokenDTOSchema>

export const AccessTokenRequestDTOSchema = Type.Object(
  { loginOrEmail: Type.Optional(Type.String()) },
  { ref: 'AccessTokenRequestDTO' },
)

export type AccessTokenRequestDTO = Static<typeof AccessTokenRequestDTOSchema>

export const ActionDTOSchema = Type.Object(
  { header: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'ActionDTO' },
)

export type ActionDTO = Static<typeof ActionDTOSchema>

export const ActionStartedDTOSchema = Type.Object(
  {
    actionId: Type.Optional(Type.String()),
    resultUrl: Type.Optional(Type.String()),
    statusUrl: Type.Optional(Type.String()),
  },
  { ref: 'ActionStartedDTO' },
)

export type ActionStartedDTO = Static<typeof ActionStartedDTOSchema>

export const ActiveSubscriptionDTOSchema = Type.Object(
  {
    embed: Type.Optional(
      Type.String({ description: 'additional fields which should be embedded in the event' }),
    ),
    event: Type.Optional(Type.String({ description: 'event to which you want to subscribe' })),
    filter: Type.Optional(
      Type.String({ description: "filter expression in the form 'attribute=value'" }),
    ),
    subscriptionId: Type.Optional(Type.String({ description: 'subscription identifier' })),
    url: Type.Optional(Type.String({ description: 'url that will be invoked by XTRF on event' })),
  },
  { ref: 'ActiveSubscriptionDTO' },
)

export type ActiveSubscriptionDTO = Static<typeof ActiveSubscriptionDTOSchema>

export const ExternalInfoSchema = Type.Object(
  { steps: Type.Optional(Type.Array(Type.Record(Type.String(), Type.String()))) },
  { ref: 'ExternalInfo' },
)

export type ExternalInfo = Static<typeof ExternalInfoSchema>

export const AddJobToProcessDTOSchema = Type.Object(
  {
    externalInfo: Type.Optional(ExternalInfoSchema),
    externalProjectId: Type.Optional(Type.String()),
    previousStepNumber: Type.Optional(Type.Integer()),
    stepTypeId: Type.Optional(Type.String()),
  },
  { ref: 'AddJobToProcessDTO' },
)

export type AddJobToProcessDTO = Static<typeof AddJobToProcessDTOSchema>

export const AddressDTOSchema = Type.Object(
  {
    addressLine1: Type.Optional(Type.String({ description: 'first line of address' })),
    addressLine2: Type.Optional(Type.String({ description: 'second line of address' })),
    city: Type.Optional(Type.String({ description: 'city' })),
    countryId: Type.Optional(Type.Integer({ description: 'country' })),
    postalCode: Type.Optional(Type.String({ description: 'postal code' })),
    provinceId: Type.Optional(Type.Integer({ description: 'province' })),
    sameAsBillingAddress: Type.Optional(
      Type.Boolean({ description: 'should billing address be used instead of this one' }),
    ),
  },
  { ref: 'AddressDTO' },
)

export type AddressDTO = Static<typeof AddressDTOSchema>

export const AssignVendorDTOSchema = Type.Object(
  {
    recalculateRates: Type.Optional(Type.Boolean()),
    vendorPriceProfileId: Type.Optional(Type.Integer()),
  },
  { ref: 'AssignVendorDTO' },
)

export type AssignVendorDTO = Static<typeof AssignVendorDTOSchema>

export const BigDecimalDTOSchema = Type.Object(
  { value: Type.Optional(Type.Number()) },
  { ref: 'BigDecimalDTO' },
)

export type BigDecimalDTO = Static<typeof BigDecimalDTOSchema>

export const ContentDispositionSchema = Type.Object(
  {
    creationDate: Type.Optional(Type.String({ format: 'date-time' })),
    fileName: Type.Optional(Type.String()),
    modificationDate: Type.Optional(Type.String({ format: 'date-time' })),
    parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
    readDate: Type.Optional(Type.String({ format: 'date-time' })),
    size: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'ContentDisposition' },
)

export type ContentDisposition = Static<typeof ContentDispositionSchema>

export const MessageBodyWorkersSchema = Type.Object({}, { ref: 'MessageBodyWorkers' })

export type MessageBodyWorkers = Static<typeof MessageBodyWorkersSchema>

export const ParameterizedHeaderSchema = Type.Object(
  {
    parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
    value: Type.Optional(Type.String()),
  },
  { ref: 'ParameterizedHeader' },
)

export type ParameterizedHeader = Static<typeof ParameterizedHeaderSchema>

export const BodyPartSchema = Type.Cyclic(
  {
    MultiPartSchema: Type.Object({
      bodyParts: Type.Optional(Type.Array(Type.Ref('BodyPartSchema'))),
      contentDisposition: Type.Optional(ContentDispositionSchema),
      entity: Type.Optional(Type.Object({})),
      headers: Type.Optional(
        Type.Object(
          { empty: Type.Optional(Type.Boolean()) },
          { additionalProperties: Type.Array(Type.String()) },
        ),
      ),
      mediaType: Type.Optional(
        Type.Object({
          parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
          subtype: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          wildcardSubtype: Type.Optional(Type.Boolean()),
          wildcardType: Type.Optional(Type.Boolean()),
        }),
      ),
      messageBodyWorkers: Type.Optional(MessageBodyWorkersSchema),
      parameterizedHeaders: Type.Optional(
        Type.Object(
          { empty: Type.Optional(Type.Boolean()) },
          { additionalProperties: Type.Array(ParameterizedHeaderSchema) },
        ),
      ),
      parent: Type.Optional(Type.Ref('MultiPartSchema')),
      providers: Type.Optional(Type.Object({})),
    }),
    BodyPartSchema: Type.Object({
      contentDisposition: Type.Optional(ContentDispositionSchema),
      entity: Type.Optional(Type.Object({})),
      headers: Type.Optional(
        Type.Object(
          { empty: Type.Optional(Type.Boolean()) },
          { additionalProperties: Type.Array(Type.String()) },
        ),
      ),
      mediaType: Type.Optional(
        Type.Object({
          parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
          subtype: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          wildcardSubtype: Type.Optional(Type.Boolean()),
          wildcardType: Type.Optional(Type.Boolean()),
        }),
      ),
      messageBodyWorkers: Type.Optional(MessageBodyWorkersSchema),
      parameterizedHeaders: Type.Optional(
        Type.Object(
          { empty: Type.Optional(Type.Boolean()) },
          { additionalProperties: Type.Array(ParameterizedHeaderSchema) },
        ),
      ),
      parent: Type.Optional(Type.Ref('MultiPartSchema')),
      providers: Type.Optional(Type.Object({})),
    }),
  },
  'BodyPartSchema',
  { ref: 'BodyPart' },
)

export type BodyPart = Static<typeof BodyPartSchema>

export const MultiPartSchema = Type.Cyclic(
  {
    BodyPartSchema: Type.Object({
      contentDisposition: Type.Optional(ContentDispositionSchema),
      entity: Type.Optional(Type.Object({})),
      headers: Type.Optional(
        Type.Object(
          { empty: Type.Optional(Type.Boolean()) },
          { additionalProperties: Type.Array(Type.String()) },
        ),
      ),
      mediaType: Type.Optional(
        Type.Object({
          parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
          subtype: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          wildcardSubtype: Type.Optional(Type.Boolean()),
          wildcardType: Type.Optional(Type.Boolean()),
        }),
      ),
      messageBodyWorkers: Type.Optional(MessageBodyWorkersSchema),
      parameterizedHeaders: Type.Optional(
        Type.Object(
          { empty: Type.Optional(Type.Boolean()) },
          { additionalProperties: Type.Array(ParameterizedHeaderSchema) },
        ),
      ),
      parent: Type.Optional(Type.Ref('MultiPartSchema')),
      providers: Type.Optional(Type.Object({})),
    }),
    MultiPartSchema: Type.Object({
      bodyParts: Type.Optional(Type.Array(Type.Ref('BodyPartSchema'))),
      contentDisposition: Type.Optional(ContentDispositionSchema),
      entity: Type.Optional(Type.Object({})),
      headers: Type.Optional(
        Type.Object(
          { empty: Type.Optional(Type.Boolean()) },
          { additionalProperties: Type.Array(Type.String()) },
        ),
      ),
      mediaType: Type.Optional(
        Type.Object({
          parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
          subtype: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          wildcardSubtype: Type.Optional(Type.Boolean()),
          wildcardType: Type.Optional(Type.Boolean()),
        }),
      ),
      messageBodyWorkers: Type.Optional(MessageBodyWorkersSchema),
      parameterizedHeaders: Type.Optional(
        Type.Object(
          { empty: Type.Optional(Type.Boolean()) },
          { additionalProperties: Type.Array(ParameterizedHeaderSchema) },
        ),
      ),
      parent: Type.Optional(Type.Ref('MultiPartSchema')),
      providers: Type.Optional(Type.Object({})),
    }),
  },
  'MultiPartSchema',
  { ref: 'MultiPart' },
)

export type MultiPart = Static<typeof MultiPartSchema>

export const CATToolProjectDTOSchema = Type.Object(
  { projectCreatedInCatToolOrCreationIsQueued: Type.Optional(Type.Boolean()) },
  { ref: 'CATToolProjectDTO' },
)

export type CATToolProjectDTO = Static<typeof CATToolProjectDTOSchema>

export const CalculationUnitDTOSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    canBeUsedInCatAnalysis: Type.Optional(Type.Boolean()),
    catQuantityConversionExpression: Type.Optional(Type.String()),
    default: Type.Optional(
      Type.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    exchangeRatio: Type.Optional(Type.Number()),
    fileStatsConversionExpression: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer({ description: 'internal identifier' })),
    jobTypeIds: Type.Optional(Type.Array(Type.Integer())),
    name: Type.Optional(
      Type.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: Type.Optional(
      Type.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
    symbol: Type.Optional(Type.String()),
    timeToQuantityConversionExpression: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([Type.Literal('TIME'), Type.Literal('VOLUME'), Type.Literal('PERCENT')]),
    ),
  },
  { ref: 'CalculationUnitDTO' },
)

export type CalculationUnitDTO = Static<typeof CalculationUnitDTOSchema>

export const CategoriesDTOSchema = Type.Object(
  { empty: Type.Optional(Type.Boolean()) },
  { ref: 'CategoriesDTO' },
)

export type CategoriesDTO = Static<typeof CategoriesDTOSchema>

export const CategoryDTOSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    default: Type.Optional(
      Type.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'internal identifier' })),
    name: Type.Optional(
      Type.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: Type.Optional(
      Type.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
    supportedClasses: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Literal('PROJECT'),
            Type.Literal('QUOTE'),
            Type.Literal('QUOTE_TASK'),
            Type.Literal('TASK'),
            Type.Literal('PROVIDER'),
            Type.Literal('CUSTOMER'),
            Type.Literal('CUSTOMER_PERSON'),
            Type.Literal('PROVIDER_PERSON'),
            Type.Literal('FINANCIAL_REPORT'),
            Type.Literal('REMINDER'),
            Type.Literal('PROVIDER_INVOICE'),
            Type.Literal('CUSTOMER_INVOICE'),
            Type.Literal('PROJECT_GROUP'),
          ],
          { description: 'set of types for which this category can be selected' },
        ),
        { uniqueItems: true, description: 'set of types for which this category can be selected' },
      ),
    ),
  },
  {
    ref: 'CategoryDTO',
    description:
      'group of things (ie. customers or projects) similar in some way (ie. VIP customers)',
  },
)

export type CategoryDTO = Static<typeof CategoryDTOSchema>

export const ChargeLanguageCombinationDTOSchema = Type.Object(
  {
    sourceLanguageId: Type.Optional(Type.Integer()),
    targetLanguageId: Type.Optional(Type.Integer()),
  },
  { ref: 'ChargeLanguageCombinationDTO' },
)

export type ChargeLanguageCombinationDTO = Static<typeof ChargeLanguageCombinationDTOSchema>

export const ChargeDTOSchema = Type.Object(
  {
    calculationUnitId: Type.Optional(Type.Integer()),
    currencyId: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    ignoreMinimumCharge: Type.Optional(Type.Boolean()),
    invoiceId: Type.Optional(Type.String()),
    jobTypeId: Type.Optional(Type.Integer()),
    languageCombination: Type.Optional(ChargeLanguageCombinationDTOSchema),
    languageCombinationIdNumber: Type.Optional(Type.String()),
    minimumCharge: Type.Optional(Type.Number()),
    rateOrigin: Type.Optional(
      Type.Union([
        Type.Literal('PRICE_PROFILE'),
        Type.Literal('PRICE_LIST'),
        Type.Literal('FILLED_MANUALLY'),
        Type.Literal('AUTOCALCULATED'),
      ]),
    ),
    total: Type.Optional(Type.Number()),
    type: Type.Optional(Type.Union([Type.Literal('SIMPLE'), Type.Literal('CAT')])),
  },
  { ref: 'ChargeDTO' },
)

export type ChargeDTO = Static<typeof ChargeDTOSchema>

export const ContactsDTOSchema = Type.Object(
  {
    additionalIds: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    primaryId: Type.Optional(Type.Integer()),
    sendBackToId: Type.Optional(Type.Integer()),
  },
  { ref: 'ContactsDTO' },
)

export type ContactsDTO = Static<typeof ContactsDTOSchema>

export const ResponsiblePersonsDTOSchema = Type.Object(
  {
    projectCoordinatorId: Type.Optional(Type.Integer()),
    projectManagerId: Type.Optional(Type.Integer()),
  },
  { ref: 'ResponsiblePersonsDTO' },
)

export type ResponsiblePersonsDTO = Static<typeof ResponsiblePersonsDTOSchema>

export const ClassicPeopleDTOSchema = Type.Object(
  {
    customerContacts: Type.Optional(ContactsDTOSchema),
    responsiblePersons: Type.Optional(ResponsiblePersonsDTOSchema),
  },
  { ref: 'ClassicPeopleDTO', description: 'people' },
)

export type ClassicPeopleDTO = Static<typeof ClassicPeopleDTOSchema>

export const TimeDTOSchema = Type.Object(
  { value: Type.Optional(Type.Integer()) },
  { ref: 'TimeDTO' },
)

export type TimeDTO = Static<typeof TimeDTOSchema>

export const ProjectDatesDTOSchema = Type.Object(
  {
    actualDeliveryDate: Type.Optional(TimeDTOSchema),
    actualStartDate: Type.Optional(TimeDTOSchema),
    deadline: Type.Optional(TimeDTOSchema),
    startDate: Type.Optional(TimeDTOSchema),
  },
  { ref: 'ProjectDatesDTO' },
)

export type ProjectDatesDTO = Static<typeof ProjectDatesDTOSchema>

export const TaskFileDTOSchema = Type.Object(
  {
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKFILE'),
          Type.Literal('TM'),
          Type.Literal('DICTIONARY'),
          Type.Literal('REF'),
          Type.Literal('LOG_FILE'),
        ],
        { description: 'file category' },
      ),
    ),
    content: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    token: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  {
    ref: 'TaskFileDTO',
    description: 'describes files; remember that either url, content or token should be filled',
  },
)

export type TaskFileDTO = Static<typeof TaskFileDTOSchema>

export const InstructionsDTOSchema = Type.Object(
  {
    forProvider: Type.Optional(Type.String()),
    fromCustomer: Type.Optional(Type.String()),
    internal: Type.Optional(Type.String()),
    notes: Type.Optional(Type.String()),
    paymentNoteForCustomer: Type.Optional(Type.String()),
    paymentNoteForVendor: Type.Optional(Type.String()),
  },
  { ref: 'InstructionsDTO' },
)

export type InstructionsDTO = Static<typeof InstructionsDTOSchema>

export const ClassicProjectCreateDTOSchema = Type.Object(
  {
    categoriesIds: Type.Optional(
      Type.Array(Type.Integer({ description: 'list of language categories' }), {
        description: 'list of language categories',
      }),
    ),
    customerId: Type.Integer(),
    dates: Type.Optional(ProjectDatesDTOSchema),
    inputFiles: Type.Optional(Type.Array(TaskFileDTOSchema, { description: 'input files' })),
    instructions: Type.Optional(InstructionsDTOSchema),
    name: Type.Optional(Type.String()),
    people: Type.Optional(ClassicPeopleDTOSchema),
    serviceId: Type.Integer(),
    sourceLanguageId: Type.Optional(Type.Integer()),
    specializationId: Type.Integer(),
    targetLanguagesIds: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'ClassicProjectCreateDTO' },
)

export type ClassicProjectCreateDTO = Static<typeof ClassicProjectCreateDTOSchema>

export const JsonNodeSchema = Type.Object({}, { ref: 'JsonNode' })

export type JsonNode = Static<typeof JsonNodeSchema>

export const ColumnDTOSchema = Type.Object(
  { name: Type.Optional(Type.String()), settings: Type.Optional(JsonNodeSchema) },
  { ref: 'ColumnDTO' },
)

export type ColumnDTO = Static<typeof ColumnDTOSchema>

export const CommonLanguageCombinationDTOSchema = Type.Object(
  {
    sourceLanguageId: Type.Optional(Type.Integer()),
    targetLanguageId: Type.Optional(Type.Integer()),
  },
  { ref: 'CommonLanguageCombinationDTO', description: 'language combination (ie. PL -> EN)' },
)

export type CommonLanguageCombinationDTO = Static<typeof CommonLanguageCombinationDTOSchema>

export const CompetenciesDTOSchema = Type.Object(
  { languageCombinations: Type.Optional(Type.Array(CommonLanguageCombinationDTOSchema)) },
  { ref: 'CompetenciesDTO' },
)

export type CompetenciesDTO = Static<typeof CompetenciesDTOSchema>

export const CustomerContactEmailsDTOSchema = Type.Object(
  {
    additional: Type.Optional(
      Type.Array(Type.String({ description: 'additional e-mails addresses' }), {
        description: 'additional e-mails addresses',
      }),
    ),
    cc: Type.Optional(
      Type.Array(Type.String({ description: 'e-mails which will be included in the CC list' }), {
        description: 'e-mails which will be included in the CC list',
      }),
    ),
    primary: Type.String({ description: 'primary e-mail' }),
  },
  { ref: 'CustomerContactEmailsDTO', description: 'emails' },
)

export type CustomerContactEmailsDTO = Static<typeof CustomerContactEmailsDTOSchema>

export const ContactDTOSchema = Type.Object(
  {
    emails: Type.Optional(CustomerContactEmailsDTOSchema),
    fax: Type.Optional(Type.String({ description: 'fax number' })),
    phones: Type.Optional(
      Type.Array(Type.String({ description: "phones' numbers" }), {
        description: "phones' numbers",
      }),
    ),
    sms: Type.Optional(
      Type.String({
        description: 'mobile phone for which SMS notifications will be sent (if configured)',
      }),
    ),
    websites: Type.Optional(
      Type.Array(Type.String({ description: 'websites' }), { description: 'websites' }),
    ),
  },
  { ref: 'ContactDTO' },
)

export type ContactDTO = Static<typeof ContactDTOSchema>

export const CountryDTOSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    default: Type.Optional(
      Type.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'internal identifier' })),
    name: Type.Optional(
      Type.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: Type.Optional(
      Type.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
    symbol: Type.Optional(Type.String({ description: 'specific symbol or abbreviation' })),
  },
  { ref: 'CountryDTO', description: 'distinct entity in political geography (ie. Poland)' },
)

export type CountryDTO = Static<typeof CountryDTOSchema>

export const CurrencyDTOSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    default: Type.Optional(
      Type.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'internal identifier' })),
    isoCode: Type.Optional(
      Type.String({
        description: '<a href="http://en.wikipedia.org/wiki/ISO_4217">ISO 4217 code</a>',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: Type.Optional(
      Type.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
    symbol: Type.Optional(Type.String({ description: 'specific symbol or abbreviation' })),
  },
  { ref: 'CurrencyDTO', description: 'medium of money exchange (ie. euro or dollar)' },
)

export type CurrencyDTO = Static<typeof CurrencyDTOSchema>

export const CurrencyHistoryDTOSchema = Type.Object(
  {
    dateFrom: Type.Optional(TimeDTOSchema),
    exchangeRate: Type.Optional(Type.String()),
    lastModification: Type.Optional(TimeDTOSchema),
    originDetails: Type.Optional(Type.String()),
    publicationDate: Type.Optional(TimeDTOSchema),
  },
  { ref: 'CurrencyHistoryDTO' },
)

export type CurrencyHistoryDTO = Static<typeof CurrencyHistoryDTOSchema>

export const CustomFieldDTOSchema = Type.Object(
  {
    key: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('TEXT'),
        Type.Literal('DATE'),
        Type.Literal('DATE_AND_TIME'),
        Type.Literal('NUMBER'),
        Type.Literal('CHECKBOX'),
        Type.Literal('SELECTION'),
        Type.Literal('MULTI_SELECTION'),
      ]),
    ),
    value: Type.Optional(Type.Object({})),
  },
  { ref: 'CustomFieldDTO' },
)

export type CustomFieldDTO = Static<typeof CustomFieldDTOSchema>

export const CustomFieldsDTOSchema = Type.Object(
  {
    customFields: Type.Optional(Type.Array(CustomFieldDTOSchema)),
    empty: Type.Optional(Type.Boolean()),
  },
  { ref: 'CustomFieldsDTO' },
)

export type CustomFieldsDTO = Static<typeof CustomFieldsDTOSchema>

export const CustomerTaxNoDTOSchema = Type.Object(
  {
    number: Type.Optional(Type.String({ description: 'tax number' })),
    type: Type.Optional(
      Type.String({ description: 'type (ie. NIP, VAT Reg No, P.IVA) or empty value if unknown' }),
    ),
  },
  { ref: 'CustomerTaxNoDTO' },
)

export type CustomerTaxNoDTO = Static<typeof CustomerTaxNoDTOSchema>

export const CustomerAccountingDTOSchema = Type.Object(
  { taxNumbers: Type.Optional(Type.Array(CustomerTaxNoDTOSchema)) },
  { ref: 'CustomerAccountingDTO' },
)

export type CustomerAccountingDTO = Static<typeof CustomerAccountingDTOSchema>

export const PersonContactEmailsDTOSchema = Type.Object(
  {
    additional: Type.Optional(
      Type.Array(Type.String({ description: 'additional e-mails addresses' }), {
        description: 'additional e-mails addresses',
      }),
    ),
    primary: Type.String({ description: 'primary e-mail' }),
  },
  { ref: 'PersonContactEmailsDTO', description: 'emails' },
)

export type PersonContactEmailsDTO = Static<typeof PersonContactEmailsDTOSchema>

export const PersonContactDTOSchema = Type.Object(
  {
    emails: Type.Optional(PersonContactEmailsDTOSchema),
    fax: Type.Optional(Type.String({ description: 'fax number' })),
    phones: Type.Optional(
      Type.Array(Type.String({ description: "phones' numbers" }), {
        description: "phones' numbers",
      }),
    ),
    sms: Type.Optional(
      Type.String({
        description: 'mobile phone for which SMS notifications will be sent (if configured)',
      }),
    ),
  },
  { ref: 'PersonContactDTO' },
)

export type PersonContactDTO = Static<typeof PersonContactDTOSchema>

export const CustomerPersonDTOSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    contact: Type.Optional(PersonContactDTOSchema),
    customFields: Type.Optional(
      Type.Object({
        customFields: Type.Optional(Type.Array(CustomFieldDTOSchema)),
        empty: Type.Optional(Type.Boolean()),
      }),
    ),
    customerId: Type.Optional(Type.Integer()),
    firstProjectDate: Type.Optional(Type.String({ format: 'date-time' })),
    firstQuoteDate: Type.Optional(Type.String({ format: 'date-time' })),
    gender: Type.Optional(Type.Union([Type.Literal('FEMALE'), Type.Literal('MALE')])),
    id: Type.Optional(Type.Integer()),
    lastName: Type.Optional(Type.String()),
    lastProjectDate: Type.Optional(Type.String({ format: 'date-time' })),
    lastQuoteDate: Type.Optional(Type.String({ format: 'date-time' })),
    motherTonguesIds: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    name: Type.Optional(Type.String()),
    numberOfProjects: Type.Optional(Type.Integer()),
    numberOfQuotes: Type.Optional(Type.Integer()),
    positionId: Type.Optional(Type.Integer()),
  },
  { ref: 'CustomerPersonDTO', description: 'CustomerPerson' },
)

export type CustomerPersonDTO = Static<typeof CustomerPersonDTOSchema>

export const CustomerResponsiblePersonsDTOSchema = Type.Object(
  {
    accountManagerId: Type.Optional(Type.Integer({ description: 'account manager' })),
    projectCoordinatorId: Type.Optional(Type.Integer({ description: 'project coordinator' })),
    projectManagerId: Type.Integer({ description: 'project manager' }),
    salesPersonId: Type.Integer({ description: 'sales person' }),
  },
  { ref: 'CustomerResponsiblePersonsDTO' },
)

export type CustomerResponsiblePersonsDTO = Static<typeof CustomerResponsiblePersonsDTOSchema>

export const CustomerDTOSchema = Type.Object(
  {
    accountOnCustomerServer: Type.Optional(Type.String()),
    accounting: Type.Optional(CustomerAccountingDTOSchema),
    billingAddress: Type.Optional(AddressDTOSchema),
    branchId: Type.Optional(Type.Integer()),
    categoriesIds: Type.Optional(Type.Object({ empty: Type.Optional(Type.Boolean()) })),
    clientFirstProjectDate: Type.Optional(Type.String({ format: 'date-time' })),
    clientFirstQuoteDate: Type.Optional(Type.String({ format: 'date-time' })),
    clientLastProjectDate: Type.Optional(Type.String({ format: 'date-time' })),
    clientLastQuoteDate: Type.Optional(Type.String({ format: 'date-time' })),
    clientNumberOfProjects: Type.Optional(Type.Integer()),
    clientNumberOfQuotes: Type.Optional(Type.Integer()),
    contact: Type.Optional(ContactDTOSchema),
    contractNumber: Type.Optional(Type.String()),
    correspondenceAddress: Type.Optional(AddressDTOSchema),
    customFields: Type.Optional(
      Type.Object({
        customFields: Type.Optional(Type.Array(CustomFieldDTOSchema)),
        empty: Type.Optional(Type.Boolean()),
      }),
    ),
    fullName: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    idNumber: Type.Optional(Type.String()),
    industriesIds: Type.Optional(Type.Object({ empty: Type.Optional(Type.Boolean()) })),
    leadSourceId: Type.Optional(Type.Integer()),
    limitAccessToPeopleResponsible: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    notes: Type.Optional(Type.String()),
    persons: Type.Optional(Type.Array(CustomerPersonDTOSchema)),
    responsiblePersons: Type.Optional(CustomerResponsiblePersonsDTOSchema),
    salesNotes: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('POTENTIAL')]),
    ),
  },
  { ref: 'CustomerDTO' },
)

export type CustomerDTO = Static<typeof CustomerDTOSchema>

export const CustomerDetailsDTOSchema = Type.Object(
  {
    addressLine: Type.Optional(Type.String()),
    city: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    countryId: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    postalCode: Type.Optional(Type.String()),
    vatUE: Type.Optional(Type.String()),
  },
  { ref: 'CustomerDetailsDTO' },
)

export type CustomerDetailsDTO = Static<typeof CustomerDetailsDTOSchema>

export const CustomerInvoiceCreateDTOSchema = Type.Object(
  {
    prepaymentsIds: Type.Optional(Type.Array(Type.Integer())),
    tasksIds: Type.Optional(Type.Array(Type.Integer())),
    type: Type.Optional(
      Type.Union([Type.Literal('FINAL'), Type.Literal('DRAFT'), Type.Literal('CREDIT_NOTE')]),
    ),
  },
  { ref: 'CustomerInvoiceCreateDTO' },
)

export type CustomerInvoiceCreateDTO = Static<typeof CustomerInvoiceCreateDTOSchema>

export const CustomerInvoiceCreateResultDTOSchema = Type.Object(
  {
    invoiceUrl: Type.Optional(Type.String()),
    invoicesIds: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'CustomerInvoiceCreateResultDTO' },
)

export type CustomerInvoiceCreateResultDTO = Static<typeof CustomerInvoiceCreateResultDTOSchema>

export const CustomerInvoiceDatesDTOSchema = Type.Object(
  {
    draftDate: Type.Optional(TimeDTOSchema),
    finalDate: Type.Optional(TimeDTOSchema),
    invoiceDate: Type.Optional(TimeDTOSchema),
    paymentDueDate: Type.Optional(TimeDTOSchema),
  },
  { ref: 'CustomerInvoiceDatesDTO' },
)

export type CustomerInvoiceDatesDTO = Static<typeof CustomerInvoiceDatesDTOSchema>

export const PaymentTermsDTOSchema = Type.Object(
  { description: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'PaymentTermsDTO' },
)

export type PaymentTermsDTO = Static<typeof PaymentTermsDTOSchema>

export const TaskFinanceDTOSchema = Type.Object(
  { invoiceable: Type.Optional(Type.Boolean({ description: 'is this task invoiceable or not' })) },
  { ref: 'TaskFinanceDTO', description: 'finance' },
)

export type TaskFinanceDTO = Static<typeof TaskFinanceDTOSchema>

export const TaskJobsDTOSchema = Type.Object(
  { jobCount: Type.Optional(Type.Integer()), jobIds: Type.Optional(Type.Array(Type.Integer())) },
  { ref: 'TaskJobsDTO' },
)

export type TaskJobsDTO = Static<typeof TaskJobsDTOSchema>

export const TaskDTOSchema = Type.Object(
  {
    clientTaskPONumber: Type.Optional(Type.String({ description: 'client task PO number' })),
    customFields: Type.Optional(
      Type.Object({
        customFields: Type.Optional(Type.Array(CustomFieldDTOSchema)),
        empty: Type.Optional(Type.Boolean()),
      }),
    ),
    dates: Type.Optional(ProjectDatesDTOSchema),
    finance: Type.Optional(TaskFinanceDTOSchema),
    id: Type.Optional(Type.Integer({ description: 'internal identifier' })),
    idNumber: Type.Optional(Type.String({ description: 'identifier' })),
    instructions: Type.Optional(InstructionsDTOSchema),
    jobs: Type.Optional(TaskJobsDTOSchema),
    languageCombination: Type.Optional(CommonLanguageCombinationDTOSchema),
    name: Type.Optional(Type.String({ description: 'name' })),
    people: Type.Optional(ClassicPeopleDTOSchema),
    projectId: Type.Optional(Type.Integer({ description: "project's internal identifier" })),
    quoteId: Type.Optional(Type.Integer({ description: "quote's internal identifier" })),
  },
  { ref: 'TaskDTO' },
)

export type TaskDTO = Static<typeof TaskDTOSchema>

export const CustomerInvoiceDTOSchema = Type.Object(
  {
    currencyId: Type.Optional(Type.Integer()),
    customerDetails: Type.Optional(CustomerDetailsDTOSchema),
    customerId: Type.Optional(Type.Integer()),
    dates: Type.Optional(CustomerInvoiceDatesDTOSchema),
    id: Type.Optional(Type.Integer()),
    invoiceNumber: Type.Optional(Type.String()),
    paymentMethodId: Type.Optional(Type.Integer()),
    paymentTerms: Type.Optional(PaymentTermsDTOSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('NOT_READY'), Type.Literal('READY'), Type.Literal('SENT')]),
    ),
    tasks: Type.Optional(Type.Array(TaskDTOSchema)),
    tasksValue: Type.Optional(Type.Number()),
    totalGross: Type.Optional(Type.Number()),
    totalInWords: Type.Optional(Type.String()),
    totalNetto: Type.Optional(Type.Number()),
    type: Type.Optional(
      Type.Union([Type.Literal('FINAL'), Type.Literal('DRAFT'), Type.Literal('CREDIT_NOTE')]),
    ),
    vatCalculationRule: Type.Optional(
      Type.Union([Type.Literal('SUM_ITEMS'), Type.Literal('BY_NET_TOTAL')]),
    ),
  },
  { ref: 'CustomerInvoiceDTO' },
)

export type CustomerInvoiceDTO = Static<typeof CustomerInvoiceDTOSchema>

export const EventSchema = Type.Object(
  { raiseTime: Type.Optional(Type.Integer({ writeOnly: true })) },
  { ref: 'Event' },
)

export type Event = Static<typeof EventSchema>

export const EventsQueueSchema = Type.Object(
  {
    all: Type.Optional(Type.Array(EventSchema)),
    empty: Type.Optional(Type.Boolean()),
    readyToBeDispatched: Type.Optional(Type.Boolean()),
  },
  { ref: 'EventsQueue' },
)

export type EventsQueue = Static<typeof EventsQueueSchema>

export const IdentifierSchema = Type.Object(
  { compoundId: Type.Optional(Type.String()), id: Type.Optional(Type.Integer()) },
  { ref: 'Identifier' },
)

export type Identifier = Static<typeof IdentifierSchema>

export const DictionaryEntitySchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    andClearEventsQueue: Type.Optional(EventsQueueSchema),
    auditDisplayName: Type.Optional(Type.String()),
    auditPath: Type.Optional(Type.String()),
    classNameKey: Type.Optional(Type.String()),
    classSimpleName: Type.Optional(Type.String()),
    compoundId: Type.Optional(Type.String()),
    defaultEntity: Type.Optional(Type.Boolean()),
    displayName: Type.Optional(Type.String()),
    entityMarkedAsNotSupposedToBePersisted: Type.Optional(Type.Boolean()),
    eventsQueueReadyToBeDispatched: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    identifier: Type.Optional(IdentifierSchema),
    internalDescription: Type.Optional(Type.String()),
    lastModificationDate: Type.Optional(Type.String({ format: 'date-time' })),
    name: Type.String(),
    packedCompoundId: Type.Optional(Type.String()),
    preferedEntity: Type.Boolean(),
    preferred: Type.Optional(Type.Boolean()),
    version: Type.Optional(Type.Integer()),
  },
  { ref: 'DictionaryEntity' },
)

export type DictionaryEntity = Static<typeof DictionaryEntitySchema>

export const DocumentsDTOSchema = Type.Object(
  { projectConfirmationStatus: Type.Optional(Type.String()) },
  { ref: 'DocumentsDTO' },
)

export type DocumentsDTO = Static<typeof DocumentsDTOSchema>

export const DownloadDocumentsRequestDTOSchema = Type.Object(
  { ids: Type.Optional(Type.Array(Type.Integer())) },
  { ref: 'DownloadDocumentsRequestDTO' },
)

export type DownloadDocumentsRequestDTO = Static<typeof DownloadDocumentsRequestDTOSchema>

export const EntityWithNameDTOSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.Optional(Type.String()) },
  { ref: 'EntityWithNameDTO' },
)

export type EntityWithNameDTO = Static<typeof EntityWithNameDTOSchema>

export const ExportRequestDTOSchema = Type.Object(
  { ids: Type.Optional(Type.Array(Type.Integer())) },
  { ref: 'ExportRequestDTO' },
)

export type ExportRequestDTO = Static<typeof ExportRequestDTOSchema>

export const LanguageCombinationDtoSchema = Type.Object(
  {
    sourceLanguageId: Type.Optional(Type.Integer()),
    targetLanguageId: Type.Optional(Type.Integer()),
  },
  { ref: 'LanguageCombinationDto' },
)

export type LanguageCombinationDto = Static<typeof LanguageCombinationDtoSchema>

export const ExternalFileDtoSchema = Type.Object(
  {
    category: Type.Optional(Type.String()),
    externalInfo: Type.Optional(Type.Record(Type.String(), Type.String())),
    filename: Type.Optional(Type.String()),
    languageCombinationIds: Type.Optional(Type.Array(LanguageCombinationDtoSchema)),
    languageIds: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'ExternalFileDto' },
)

export type ExternalFileDto = Static<typeof ExternalFileDtoSchema>

export const FileCategorizationDtoSchema = Type.Object(
  {
    category: Type.Optional(Type.String()),
    fileId: Type.Optional(Type.String()),
    languageCombinationIds: Type.Optional(Type.Array(LanguageCombinationDtoSchema)),
    languageIds: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'FileCategorizationDto' },
)

export type FileCategorizationDto = Static<typeof FileCategorizationDtoSchema>

export const FileCategorizationsDtoSchema = Type.Object(
  { files: Type.Optional(Type.Array(FileCategorizationDtoSchema)) },
  { ref: 'FileCategorizationsDto' },
)

export type FileCategorizationsDto = Static<typeof FileCategorizationsDtoSchema>

export const FileDTOSchema = Type.Object(
  {
    content: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    token: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'FileDTO' },
)

export type FileDTO = Static<typeof FileDTOSchema>

export const FileDtoSchema = Type.Object(
  { fileId: Type.Optional(Type.String()) },
  { ref: 'FileDto' },
)

export type FileDto = Static<typeof FileDtoSchema>

export const FileLinkCategorizationDtoSchema = Type.Object(
  {
    category: Type.Optional(Type.String()),
    externalInfo: Type.Optional(Type.Record(Type.String(), Type.String())),
    filename: Type.Optional(Type.String()),
    languageCombinationIds: Type.Optional(Type.Array(LanguageCombinationDtoSchema)),
    languageIds: Type.Optional(Type.Array(Type.Integer())),
    toBeGenerated: Type.Optional(Type.Boolean()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'FileLinkCategorizationDto' },
)

export type FileLinkCategorizationDto = Static<typeof FileLinkCategorizationDtoSchema>

export const FileLinkCategorizationsDtoSchema = Type.Object(
  { fileLinks: Type.Optional(Type.Array(FileLinkCategorizationDtoSchema)) },
  { ref: 'FileLinkCategorizationsDto' },
)

export type FileLinkCategorizationsDto = Static<typeof FileLinkCategorizationsDtoSchema>

export const FileMetadataDTOSchema = Type.Object(
  {
    categoryKey: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    lastModifiedOn: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    size: Type.Optional(Type.Integer()),
  },
  { ref: 'FileMetadataDTO' },
)

export type FileMetadataDTO = Static<typeof FileMetadataDTOSchema>

export const FileShareStatusDtoSchema = Type.Object(
  {
    fileId: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    successful: Type.Optional(Type.Boolean()),
  },
  { ref: 'FileShareStatusDto' },
)

export type FileShareStatusDto = Static<typeof FileShareStatusDtoSchema>

export const FileToUploadDtoSchema = Type.Object(
  { file: Type.Optional(Type.String()) },
  { ref: 'FileToUploadDto' },
)

export type FileToUploadDto = Static<typeof FileToUploadDtoSchema>

export const FilesArchiveDtoSchema = Type.Object(
  { archiveUrl: Type.Optional(Type.String()) },
  { ref: 'FilesArchiveDto' },
)

export type FilesArchiveDto = Static<typeof FilesArchiveDtoSchema>

export const FilesDtoSchema = Type.Object(
  { files: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })) },
  { ref: 'FilesDto' },
)

export type FilesDto = Static<typeof FilesDtoSchema>

export const FilesShareStatusDtoSchema = Type.Object(
  { statuses: Type.Optional(Type.Array(FileShareStatusDtoSchema, { uniqueItems: true })) },
  { ref: 'FilesShareStatusDto' },
)

export type FilesShareStatusDto = Static<typeof FilesShareStatusDtoSchema>

export const FilterDTOSchema = Type.Object(
  { properties: Type.Optional(Type.Array(Type.Object({}))) },
  { ref: 'FilterDTO' },
)

export type FilterDTO = Static<typeof FilterDTOSchema>

export const FilterPropertyDTOSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    settings: Type.Optional(Type.Object({})),
    settingsPresent: Type.Optional(Type.Boolean()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'FilterPropertyDTO' },
)

export type FilterPropertyDTO = Static<typeof FilterPropertyDTOSchema>

export const FinanceDTOSchema = Type.Object(
  {
    ROI: Type.Optional(Type.Number()),
    currencyId: Type.Optional(Type.Integer()),
    margin: Type.Optional(Type.Number()),
    payables: Type.Optional(Type.Array(ChargeDTOSchema)),
    profit: Type.Optional(Type.Number()),
    receivables: Type.Optional(Type.Array(ChargeDTOSchema)),
    totalAgreed: Type.Optional(Type.Number()),
    totalCost: Type.Optional(Type.Number()),
  },
  { ref: 'FinanceDTO' },
)

export type FinanceDTO = Static<typeof FinanceDTOSchema>

export const FormDataContentDispositionSchema = Type.Object(
  {
    creationDate: Type.Optional(Type.String({ format: 'date-time' })),
    fileName: Type.Optional(Type.String()),
    modificationDate: Type.Optional(Type.String({ format: 'date-time' })),
    name: Type.Optional(Type.String()),
    parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
    readDate: Type.Optional(Type.String({ format: 'date-time' })),
    size: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'FormDataContentDisposition' },
)

export type FormDataContentDisposition = Static<typeof FormDataContentDispositionSchema>

export const FormDataBodyPartSchema = Type.Object(
  {
    contentDisposition: Type.Optional(ContentDispositionSchema),
    entity: Type.Optional(Type.Object({})),
    formDataContentDisposition: Type.Optional(FormDataContentDispositionSchema),
    headers: Type.Optional(
      Type.Object(
        { empty: Type.Optional(Type.Boolean()) },
        { additionalProperties: Type.Array(Type.String()) },
      ),
    ),
    mediaType: Type.Optional(
      Type.Object({
        parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
        subtype: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        wildcardSubtype: Type.Optional(Type.Boolean()),
        wildcardType: Type.Optional(Type.Boolean()),
      }),
    ),
    messageBodyWorkers: Type.Optional(MessageBodyWorkersSchema),
    name: Type.Optional(Type.String()),
    parameterizedHeaders: Type.Optional(
      Type.Object(
        { empty: Type.Optional(Type.Boolean()) },
        { additionalProperties: Type.Array(ParameterizedHeaderSchema) },
      ),
    ),
    parent: Type.Optional(MultiPartSchema),
    providers: Type.Optional(Type.Object({})),
    simple: Type.Optional(Type.Boolean()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'FormDataBodyPart' },
)

export type FormDataBodyPart = Static<typeof FormDataBodyPartSchema>

export const FormDataMultiPartSchema = Type.Object(
  {
    bodyParts: Type.Optional(Type.Array(BodyPartSchema)),
    contentDisposition: Type.Optional(ContentDispositionSchema),
    entity: Type.Optional(Type.Object({})),
    fields: Type.Optional(Type.Record(Type.String(), Type.Array(FormDataBodyPartSchema))),
    headers: Type.Optional(
      Type.Object(
        { empty: Type.Optional(Type.Boolean()) },
        { additionalProperties: Type.Array(Type.String()) },
      ),
    ),
    mediaType: Type.Optional(
      Type.Object({
        parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
        subtype: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        wildcardSubtype: Type.Optional(Type.Boolean()),
        wildcardType: Type.Optional(Type.Boolean()),
      }),
    ),
    messageBodyWorkers: Type.Optional(MessageBodyWorkersSchema),
    parameterizedHeaders: Type.Optional(
      Type.Object(
        { empty: Type.Optional(Type.Boolean()) },
        { additionalProperties: Type.Array(ParameterizedHeaderSchema) },
      ),
    ),
    parent: Type.Optional(MultiPartSchema),
    providers: Type.Optional(Type.Object({})),
  },
  { ref: 'FormDataMultiPart' },
)

export type FormDataMultiPart = Static<typeof FormDataMultiPartSchema>

export const ParameterSchema = Type.Object(
  { type: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'Parameter' },
)

export type Parameter = Static<typeof ParameterSchema>

export const GetLicenseResultSchema = Type.Object(
  {
    clientId: Type.Optional(Type.String()),
    parameters: Type.Optional(Type.Record(Type.String(), ParameterSchema)),
  },
  { ref: 'GetLicenseResult' },
)

export type GetLicenseResult = Static<typeof GetLicenseResultSchema>

export const ImportRequestDTOSchema = Type.Object(
  { fileToken: Type.Optional(Type.String()) },
  { ref: 'ImportRequestDTO' },
)

export type ImportRequestDTO = Static<typeof ImportRequestDTOSchema>

export const ImportResultDTOSchema = Type.Object(
  {
    currentSystemVersion: Type.Optional(Type.String()),
    importedReportsNames: Type.Optional(Type.Array(Type.String())),
    invalidReportsNames: Type.Optional(Type.Array(Type.String())),
    targetSystemVersion: Type.Optional(Type.String()),
  },
  { ref: 'ImportResultDTO' },
)

export type ImportResultDTO = Static<typeof ImportResultDTOSchema>

export const IndustriesDTOSchema = Type.Object(
  { empty: Type.Optional(Type.Boolean()) },
  { ref: 'IndustriesDTO' },
)

export type IndustriesDTO = Static<typeof IndustriesDTOSchema>

export const IndustryDTOSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    default: Type.Optional(
      Type.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'internal identifier' })),
    name: Type.Optional(
      Type.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: Type.Optional(
      Type.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
  },
  { ref: 'IndustryDTO', description: 'industry related with translation (ie. biotechnology)' },
)

export type IndustryDTO = Static<typeof IndustryDTOSchema>

export const InputFilesDTOSchema = Type.Object(
  {
    logFiles: Type.Optional(Type.Array(FileDTOSchema)),
    referenceFiles: Type.Optional(Type.Array(FileDTOSchema)),
    terminology: Type.Optional(Type.Array(FileDTOSchema)),
    tm: Type.Optional(Type.Array(FileDTOSchema)),
    workFiles: Type.Optional(Type.Array(FileDTOSchema)),
  },
  { ref: 'InputFilesDTO' },
)

export type InputFilesDTO = Static<typeof InputFilesDTOSchema>

export const InvitationStatisticsDTOSchema = Type.Object(
  {
    alreadyRegisteredPersonsCount: Type.Optional(Type.Integer()),
    invitedPersonsCount: Type.Optional(Type.Integer()),
    providersWithAlreadyRegisteredPersonCount: Type.Optional(Type.Integer()),
    providersWithInvitedPersonCount: Type.Optional(Type.Integer()),
    providersWithoutPersonCount: Type.Optional(Type.Integer()),
  },
  { ref: 'InvitationStatisticsDTO' },
)

export type InvitationStatisticsDTO = Static<typeof InvitationStatisticsDTOSchema>

export const JobCommunicationDtoSchema = Type.Object(
  {
    instructionsForAllJobs: Type.Optional(Type.String()),
    instructionsForJob: Type.Optional(Type.String()),
    noteFromVendor: Type.Optional(Type.String()),
  },
  { ref: 'JobCommunicationDto' },
)

export type JobCommunicationDto = Static<typeof JobCommunicationDtoSchema>

export const JobFilesDTOSchema = Type.Object(
  {
    inputFiles: Type.Optional(Type.Array(FileDTOSchema)),
    outputFiles: Type.Optional(Type.Array(FileDTOSchema)),
  },
  { ref: 'JobFilesDTO' },
)

export type JobFilesDTO = Static<typeof JobFilesDTOSchema>

export const JobDTOSchema = Type.Object(
  {
    files: Type.Optional(JobFilesDTOSchema),
    id: Type.Optional(Type.Integer()),
    idNumber: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'JobDTO' },
)

export type JobDTO = Static<typeof JobDTOSchema>

export const JobDatesDtoSchema = Type.Object(
  {
    actualEndDate: Type.Optional(Type.Integer()),
    actualStartDate: Type.Optional(Type.Integer()),
    deadline: Type.Optional(Type.Integer()),
    startDate: Type.Optional(Type.Integer()),
  },
  { ref: 'JobDatesDto' },
)

export type JobDatesDto = Static<typeof JobDatesDtoSchema>

export const JobDocumentsDtoSchema = Type.Object(
  { purchaseOrderStatus: Type.Optional(Type.String()) },
  { ref: 'JobDocumentsDto' },
)

export type JobDocumentsDto = Static<typeof JobDocumentsDtoSchema>

export const JobFilesDtoSchema = Type.Object(
  {
    deliveredInJobFiles: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    sharedReferenceFiles: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    sharedWorkFiles: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
  },
  { ref: 'JobFilesDto' },
)

export type JobFilesDto = Static<typeof JobFilesDtoSchema>

export const JobLanguageCombinationDtoSchema = Type.Object(
  {
    sourceLanguageId: Type.Optional(Type.Integer()),
    specializationId: Type.Optional(Type.Integer()),
    targetLanguageId: Type.Optional(Type.Integer()),
  },
  { ref: 'JobLanguageCombinationDto' },
)

export type JobLanguageCombinationDto = Static<typeof JobLanguageCombinationDtoSchema>

export const StepTypeSemanticsDtoSchema = Type.Object(
  { canVerifyFiles: Type.Optional(Type.Boolean()), isScripted: Type.Optional(Type.Boolean()) },
  { ref: 'StepTypeSemanticsDto' },
)

export type StepTypeSemanticsDto = Static<typeof StepTypeSemanticsDtoSchema>

export const StepTypeDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    jobTypeId: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    semantics: Type.Optional(StepTypeSemanticsDtoSchema),
  },
  { ref: 'StepTypeDto' },
)

export type StepTypeDto = Static<typeof StepTypeDtoSchema>

export const JobDtoSchema = Type.Object(
  {
    communication: Type.Optional(JobCommunicationDtoSchema),
    dates: Type.Optional(JobDatesDtoSchema),
    documents: Type.Optional(JobDocumentsDtoSchema),
    files: Type.Optional(JobFilesDtoSchema),
    id: Type.Optional(Type.String()),
    idNumber: Type.Optional(Type.String()),
    languages: Type.Optional(Type.Array(JobLanguageCombinationDtoSchema)),
    name: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    stepNumber: Type.Optional(Type.Integer()),
    stepType: Type.Optional(StepTypeDtoSchema),
    vendorId: Type.Optional(Type.Integer()),
    vendorPriceProfileId: Type.Optional(Type.Integer()),
  },
  { ref: 'JobDto' },
)

export type JobDto = Static<typeof JobDtoSchema>

export const JobStatusDTOSchema = Type.Object(
  { externalId: Type.Optional(Type.String()), status: Type.Optional(Type.String()) },
  { ref: 'JobStatusDTO' },
)

export type JobStatusDTO = Static<typeof JobStatusDTOSchema>

export const JobTypeDTOSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    calculationUnitIds: Type.Optional(Type.Array(Type.Integer())),
    default: Type.Optional(
      Type.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    filesNeeded: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer({ description: 'internal identifier' })),
    name: Type.Optional(
      Type.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: Type.Optional(
      Type.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
    providedByClient: Type.Optional(Type.Boolean()),
    relationToLanguage: Type.Optional(
      Type.Union([
        Type.Literal('LANGUAGE_COMBINATION_RELATED'),
        Type.Literal('SOURCE_LANGUAGE_RELATED_ONLY'),
        Type.Literal('TARGET_LANGUAGE_RELATED_ONLY'),
        Type.Literal('LANGUAGE_INDEPENDENT'),
      ]),
    ),
    vendorProductivity: Type.Optional(Type.Number()),
    vendorProductivityCalculationUnitId: Type.Optional(Type.Integer()),
  },
  { ref: 'JobTypeDTO' },
)

export type JobTypeDTO = Static<typeof JobTypeDTOSchema>

export const LanguageCombinationDTOSchema = Type.Object(
  {
    sourceLanguageId: Type.Optional(Type.Integer()),
    specializationId: Type.Optional(Type.Integer()),
    targetLanguageId: Type.Optional(Type.Integer()),
  },
  { ref: 'LanguageCombinationDTO' },
)

export type LanguageCombinationDTO = Static<typeof LanguageCombinationDTOSchema>

export const LanguageDTOSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    default: Type.Optional(
      Type.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'internal identifier' })),
    iso6391: Type.Optional(
      Type.String({
        description:
          '<a href="http://en.wikipedia.org/wiki/List_of_ISO_639-1_codes">ISO 639-1 code</a>',
      }),
    ),
    iso6392: Type.Optional(
      Type.String({
        description:
          '<a href="http://en.wikipedia.org/wiki/List_of_ISO_639-2_codes">ISO 639-2 code</a>',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: Type.Optional(
      Type.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
    symbol: Type.Optional(Type.String({ description: 'specific symbol or abbreviation' })),
  },
  { ref: 'LanguageDTO', description: 'language (ie. Polish)' },
)

export type LanguageDTO = Static<typeof LanguageDTOSchema>

export const LanguageRelationDtoSchema = Type.Object(
  {
    languageCombinations: Type.Optional(Type.Array(LanguageCombinationDtoSchema)),
    languages: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
  },
  { ref: 'LanguageRelationDto' },
)

export type LanguageRelationDto = Static<typeof LanguageRelationDtoSchema>

export const LanguageSpecializationDTOSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    default: Type.Optional(
      Type.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'internal identifier' })),
    name: Type.Optional(
      Type.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: Type.Optional(
      Type.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
  },
  { ref: 'LanguageSpecializationDTO', description: 'language specialization (ie. railways)' },
)

export type LanguageSpecializationDTO = Static<typeof LanguageSpecializationDTOSchema>

export const LastModificationDTOSchema = Type.Object(
  { date: Type.Optional(Type.String()), modifier: Type.Optional(Type.String()) },
  { ref: 'LastModificationDTO' },
)

export type LastModificationDTO = Static<typeof LastModificationDTOSchema>

export const LeadSourceDTOSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    availableForCustomer: Type.Optional(
      Type.Boolean({ description: 'should be available for customer' }),
    ),
    availableForProvider: Type.Optional(
      Type.Boolean({ description: 'should be available for provider' }),
    ),
    default: Type.Optional(
      Type.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'internal identifier' })),
    name: Type.Optional(
      Type.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: Type.Optional(
      Type.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
  },
  {
    ref: 'LeadSourceDTO',
    description: 'origin of a customer (ie. recomendation from another customer)',
  },
)

export type LeadSourceDTO = Static<typeof LeadSourceDTOSchema>

export const LocalSettingsDTOSchema = Type.Object(
  { maxLinesInRow: Type.Optional(Type.Integer()), maxRows: Type.Optional(Type.Integer()) },
  { ref: 'LocalSettingsDTO' },
)

export type LocalSettingsDTO = Static<typeof LocalSettingsDTOSchema>

export const LongDTOSchema = Type.Object(
  { value: Type.Optional(Type.Integer()) },
  { ref: 'LongDTO' },
)

export type LongDTO = Static<typeof LongDTOSchema>

export const MacroRequestDTOSchema = Type.Object(
  {
    async: Type.Optional(
      Type.Boolean({
        description:
          'indicates whether the macro should be executed asynchronously or synchronously (default: false)',
      }),
    ),
    ids: Type.Optional(
      Type.Array(
        Type.Integer({
          description:
            'list of internal identifiers of elements to be processed by the macro, can be empty for certain macros',
        }),
        {
          description:
            'list of internal identifiers of elements to be processed by the macro, can be empty for certain macros',
        },
      ),
    ),
    params: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object(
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
  },
  { ref: 'MacroRequestDTO' },
)

export type MacroRequestDTO = Static<typeof MacroRequestDTOSchema>

export const PersonDepartmentDTOSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    default: Type.Optional(
      Type.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'internal identifier' })),
    name: Type.Optional(
      Type.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: Type.Optional(
      Type.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
  },
  { ref: 'PersonDepartmentDTO', description: "person's department (ie. human resources)" },
)

export type PersonDepartmentDTO = Static<typeof PersonDepartmentDTOSchema>

export const PersonPositionDTOSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    default: Type.Optional(
      Type.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'internal identifier' })),
    name: Type.Optional(
      Type.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: Type.Optional(
      Type.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
  },
  { ref: 'PersonPositionDTO', description: "person's position (ie. proofreader)" },
)

export type PersonPositionDTO = Static<typeof PersonPositionDTOSchema>

export const ProvinceDTOSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    countryId: Type.Optional(Type.Integer({ description: "country's identifier" })),
    default: Type.Optional(
      Type.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'internal identifier' })),
    name: Type.Optional(
      Type.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: Type.Optional(
      Type.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
  },
  { ref: 'ProvinceDTO', description: 'territorial unit within a country (ie. Nebraska)' },
)

export type ProvinceDTO = Static<typeof ProvinceDTOSchema>

export const ManyValuesPerTypeDTOSchema = Type.Object(
  {
    calculationUnit: Type.Optional(Type.Array(CalculationUnitDTOSchema)),
    category: Type.Optional(Type.Array(CategoryDTOSchema)),
    country: Type.Optional(Type.Array(CountryDTOSchema)),
    currency: Type.Optional(Type.Array(CurrencyDTOSchema)),
    industry: Type.Optional(Type.Array(IndustryDTOSchema)),
    jobType: Type.Optional(Type.Array(JobTypeDTOSchema)),
    language: Type.Optional(Type.Array(LanguageDTOSchema)),
    leadSource: Type.Optional(Type.Array(LeadSourceDTOSchema)),
    personDepartment: Type.Optional(Type.Array(PersonDepartmentDTOSchema)),
    personPosition: Type.Optional(Type.Array(PersonPositionDTOSchema)),
    province: Type.Optional(Type.Array(ProvinceDTOSchema)),
    specialization: Type.Optional(Type.Array(LanguageSpecializationDTOSchema)),
  },
  { ref: 'ManyValuesPerTypeDTO' },
)

export type ManyValuesPerTypeDTO = Static<typeof ManyValuesPerTypeDTOSchema>

export const OrderDTOSchema = Type.Object(
  { column: Type.Optional(Type.String()), type: Type.Optional(Type.String()) },
  { ref: 'OrderDTO' },
)

export type OrderDTO = Static<typeof OrderDTOSchema>

export const PayableCreateDTOSchema = Type.Object(
  {
    calculationUnitId: Type.Optional(Type.Integer()),
    catLogFile: Type.Optional(FileDTOSchema),
    currencyId: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    ignoreMinimumCharge: Type.Optional(Type.Boolean()),
    invoiceId: Type.Optional(Type.String()),
    jobId: Type.Optional(Type.Object({})),
    jobTypeId: Type.Optional(Type.Integer()),
    languageCombination: Type.Optional(ChargeLanguageCombinationDTOSchema),
    languageCombinationIdNumber: Type.Optional(Type.String()),
    minimumCharge: Type.Optional(Type.Number()),
    quantity: Type.Optional(Type.Number()),
    rate: Type.Optional(Type.Number()),
    rateOrigin: Type.Optional(
      Type.Union([
        Type.Literal('PRICE_PROFILE'),
        Type.Literal('PRICE_LIST'),
        Type.Literal('FILLED_MANUALLY'),
        Type.Literal('AUTOCALCULATED'),
      ]),
    ),
    total: Type.Optional(Type.Number()),
    type: Type.Optional(Type.Union([Type.Literal('SIMPLE'), Type.Literal('CAT')])),
  },
  { ref: 'PayableCreateDTO' },
)

export type PayableCreateDTO = Static<typeof PayableCreateDTOSchema>

export const PayableDTOSchema = Type.Object(
  {
    calculationUnitId: Type.Optional(Type.Integer()),
    currencyId: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    ignoreMinimumCharge: Type.Optional(Type.Boolean()),
    invoiceId: Type.Optional(Type.String()),
    jobId: Type.Optional(Type.Object({})),
    jobTypeId: Type.Optional(Type.Integer()),
    languageCombination: Type.Optional(ChargeLanguageCombinationDTOSchema),
    languageCombinationIdNumber: Type.Optional(Type.String()),
    minimumCharge: Type.Optional(Type.Number()),
    quantity: Type.Optional(Type.Number()),
    rate: Type.Optional(Type.Number()),
    rateOrigin: Type.Optional(
      Type.Union([
        Type.Literal('PRICE_PROFILE'),
        Type.Literal('PRICE_LIST'),
        Type.Literal('FILLED_MANUALLY'),
        Type.Literal('AUTOCALCULATED'),
      ]),
    ),
    total: Type.Optional(Type.Number()),
    type: Type.Optional(Type.Union([Type.Literal('SIMPLE'), Type.Literal('CAT')])),
  },
  { ref: 'PayableDTO' },
)

export type PayableDTO = Static<typeof PayableDTOSchema>

export const PaymentDTOSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number()),
    notes: Type.Optional(Type.String()),
    paymentDate: Type.Optional(TimeDTOSchema),
    paymentMethodId: Type.Optional(Type.Integer()),
  },
  { ref: 'PaymentDTO' },
)

export type PaymentDTO = Static<typeof PaymentDTOSchema>

export const PeopleDTOSchema = Type.Object(
  { projectManagerId: Type.Optional(Type.Integer()) },
  { ref: 'PeopleDTO' },
)

export type PeopleDTO = Static<typeof PeopleDTOSchema>

export const PermissionsDTOSchema = Type.Object(
  { sharedGroups: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })) },
  { ref: 'PermissionsDTO' },
)

export type PermissionsDTO = Static<typeof PermissionsDTOSchema>

export const PreferredRequestDTOSchema = Type.Object(
  { preferred: Type.Optional(Type.Boolean()) },
  { ref: 'PreferredRequestDTO' },
)

export type PreferredRequestDTO = Static<typeof PreferredRequestDTOSchema>

export const ProjectCreateDTOSchema = Type.Object(
  {
    clientId: Type.Optional(Type.Integer()),
    externalId: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    serviceId: Type.Optional(Type.Integer()),
  },
  { ref: 'ProjectCreateDTO' },
)

export type ProjectCreateDTO = Static<typeof ProjectCreateDTOSchema>

export const ProjectDTOv1Schema = Type.Object(
  {
    categoriesIds: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    contactPersonId: Type.Optional(Type.Integer()),
    contacts: Type.Optional(ContactsDTOSchema),
    customFields: Type.Optional(
      Type.Object({
        customFields: Type.Optional(Type.Array(CustomFieldDTOSchema)),
        empty: Type.Optional(Type.Boolean()),
      }),
    ),
    customerId: Type.Optional(Type.Integer()),
    dates: Type.Optional(ProjectDatesDTOSchema),
    finance: Type.Optional(FinanceDTOSchema),
    id: Type.Optional(Type.Integer()),
    idNumber: Type.Optional(Type.String()),
    instructions: Type.Optional(InstructionsDTOSchema),
    isClassicProject: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    projectId: Type.Optional(Type.String()),
    projectManagerId: Type.Optional(Type.Integer()),
    specializationId: Type.Optional(Type.Integer()),
    status: Type.Optional(
      Type.Union([
        Type.Literal('REQUESTED_PROJECT'),
        Type.Literal('OPENED'),
        Type.Literal('CLOSED'),
        Type.Literal('CANCELLED'),
        Type.Literal('CLAIM'),
      ]),
    ),
    tasks: Type.Optional(Type.Array(TaskDTOSchema)),
  },
  { ref: 'ProjectDTOv1' },
)

export type ProjectDTOv1 = Static<typeof ProjectDTOv1Schema>

export const ProjectLanguagesDTOSchema = Type.Object(
  {
    languageCombinations: Type.Optional(Type.Array(LanguageCombinationDTOSchema)),
    sourceLanguageId: Type.Optional(Type.Integer()),
    specializationId: Type.Optional(Type.Integer()),
    targetLanguageIds: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'ProjectLanguagesDTO' },
)

export type ProjectLanguagesDTO = Static<typeof ProjectLanguagesDTOSchema>

export const VolumeDTOSchema = Type.Object(
  { unitId: Type.Optional(Type.Integer()), value: Type.Optional(Type.Number()) },
  { ref: 'VolumeDTO' },
)

export type VolumeDTO = Static<typeof VolumeDTOSchema>

export const ProjectDTOv2Schema = Type.Object(
  {
    budgetCode: Type.Optional(Type.String()),
    categoryIds: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    clientDeadline: Type.Optional(Type.Integer()),
    clientId: Type.Optional(Type.Integer()),
    clientNotes: Type.Optional(Type.String()),
    clientReferenceNumber: Type.Optional(Type.String()),
    documents: Type.Optional(DocumentsDTOSchema),
    id: Type.Optional(Type.String()),
    instructionsForAllJobs: Type.Optional(Type.String()),
    internalNotes: Type.Optional(Type.String()),
    isClassicProject: Type.Optional(Type.Boolean()),
    languages: Type.Optional(ProjectLanguagesDTOSchema),
    name: Type.Optional(Type.String()),
    orderedOn: Type.Optional(Type.Integer()),
    origin: Type.Optional(Type.String()),
    people: Type.Optional(PeopleDTOSchema),
    projectId: Type.Optional(Type.String()),
    projectIdNumber: Type.Optional(Type.String()),
    quoteIdNumber: Type.Optional(Type.String()),
    serviceId: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.String()),
    volume: Type.Optional(VolumeDTOSchema),
  },
  { ref: 'ProjectDTOv2' },
)

export type ProjectDTOv2 = Static<typeof ProjectDTOv2Schema>

export const ProjectFileAddedByDtoSchema = Type.Object(
  { userType: Type.Optional(Type.String()), vendorId: Type.Optional(Type.Integer()) },
  { ref: 'ProjectFileAddedByDto' },
)

export type ProjectFileAddedByDto = Static<typeof ProjectFileAddedByDtoSchema>

export const RemoteCATToolReferencesDtoSchema = Type.Object(
  {
    catResourceId: Type.Optional(Type.String()),
    catToolDocumentId: Type.Optional(Type.String()),
    editorUrl: Type.Optional(Type.String()),
  },
  { ref: 'RemoteCATToolReferencesDto' },
)

export type RemoteCATToolReferencesDto = Static<typeof RemoteCATToolReferencesDtoSchema>

export const ProjectFileDtoSchema = Type.Object(
  {
    addedBy: Type.Optional(ProjectFileAddedByDtoSchema),
    addedInJob: Type.Optional(Type.String()),
    addedInLastStep: Type.Optional(Type.Boolean()),
    addedInStep: Type.Optional(Type.Integer()),
    categoryKey: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    isAccepted: Type.Optional(Type.Boolean()),
    isLink: Type.Optional(Type.Boolean()),
    isRemote: Type.Optional(Type.Boolean()),
    languageRelation: Type.Optional(LanguageRelationDtoSchema),
    lastModifiedOn: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    remoteCATToolReferences: Type.Optional(RemoteCATToolReferencesDtoSchema),
    sharedWithJobs: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    size: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'ProjectFileDto' },
)

export type ProjectFileDto = Static<typeof ProjectFileDtoSchema>

export const ProjectStatusDTOSchema = Type.Object(
  { status: Type.Optional(Type.String()) },
  { ref: 'ProjectStatusDTO' },
)

export type ProjectStatusDTO = Static<typeof ProjectStatusDTOSchema>

export const ProviderPersonDTOSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    contact: Type.Optional(PersonContactDTOSchema),
    customFields: Type.Optional(
      Type.Object({
        customFields: Type.Optional(Type.Array(CustomFieldDTOSchema)),
        empty: Type.Optional(Type.Boolean()),
      }),
    ),
    gender: Type.Optional(Type.Union([Type.Literal('FEMALE'), Type.Literal('MALE')])),
    id: Type.Optional(Type.Integer()),
    lastName: Type.Optional(Type.String()),
    motherTonguesIds: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    name: Type.Optional(Type.String()),
    positionId: Type.Optional(Type.Integer()),
    providerId: Type.Optional(Type.Integer()),
  },
  { ref: 'ProviderPersonDTO' },
)

export type ProviderPersonDTO = Static<typeof ProviderPersonDTOSchema>

export const ProviderDTOSchema = Type.Object(
  {
    billingAddress: Type.Optional(AddressDTOSchema),
    branchId: Type.Optional(Type.Integer()),
    competencies: Type.Optional(CompetenciesDTOSchema),
    contact: Type.Optional(ContactDTOSchema),
    correspondenceAddress: Type.Optional(AddressDTOSchema),
    customFields: Type.Optional(
      Type.Object({
        customFields: Type.Optional(Type.Array(CustomFieldDTOSchema)),
        empty: Type.Optional(Type.Boolean()),
      }),
    ),
    fullName: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    idNumber: Type.Optional(Type.String()),
    leadSourceId: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    notes: Type.Optional(Type.String()),
    persons: Type.Optional(Type.Array(ProviderPersonDTOSchema)),
    status: Type.Optional(
      Type.Union([
        Type.Literal('ACTIVE'),
        Type.Literal('INACTIVE'),
        Type.Literal('WAITING_FOR_APPROVAL'),
        Type.Literal('REJECTED'),
        Type.Literal('TOO_EXPENSIVE'),
        Type.Literal('INCOMPLETE_DATA'),
        Type.Literal('POTENTIAL'),
        Type.Literal('NOT_CONFIRMED'),
      ]),
    ),
  },
  { ref: 'ProviderDTO' },
)

export type ProviderDTO = Static<typeof ProviderDTOSchema>

export const ProviderInvoiceCreateDTOSchema = Type.Object(
  { jobsIds: Type.Optional(Type.Array(Type.Integer())) },
  { ref: 'ProviderInvoiceCreateDTO' },
)

export type ProviderInvoiceCreateDTO = Static<typeof ProviderInvoiceCreateDTOSchema>

export const ProviderInvoiceCreateResultDTOSchema = Type.Object(
  {
    invoiceUrl: Type.Optional(Type.String()),
    invoicesIds: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'ProviderInvoiceCreateResultDTO' },
)

export type ProviderInvoiceCreateResultDTO = Static<typeof ProviderInvoiceCreateResultDTOSchema>

export const ProviderInvoiceDatesDTOSchema = Type.Object(
  {
    draftDate: Type.Optional(TimeDTOSchema),
    finalDate: Type.Optional(TimeDTOSchema),
    invoiceUploadedDate: Type.Optional(TimeDTOSchema),
    paymentDueDate: Type.Optional(TimeDTOSchema),
  },
  { ref: 'ProviderInvoiceDatesDTO' },
)

export type ProviderInvoiceDatesDTO = Static<typeof ProviderInvoiceDatesDTOSchema>

export const ProviderInvoiceDTOSchema = Type.Object(
  {
    currencyId: Type.Optional(Type.Integer()),
    dates: Type.Optional(ProviderInvoiceDatesDTOSchema),
    draftNumber: Type.Optional(Type.String()),
    finalNumber: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    internalNumber: Type.Optional(Type.String()),
    jobsNetValue: Type.Optional(Type.Number()),
    notesFromProvider: Type.Optional(Type.String()),
    paymentStatus: Type.Optional(
      Type.Union([
        Type.Literal('NOT_PAID'),
        Type.Literal('FULLY_PAID'),
        Type.Literal('IRRECOVERABLE'),
        Type.Literal('PARTIALLY_PAID'),
      ]),
    ),
    providerId: Type.Optional(Type.Integer()),
    status: Type.Optional(
      Type.Union([
        Type.Literal('POSTPONED'),
        Type.Literal('TO_BE_SENT'),
        Type.Literal('SENT'),
        Type.Literal('CONFIRMED'),
        Type.Literal('BILL_CREATED'),
      ]),
    ),
    totalGross: Type.Optional(Type.Number()),
    totalGrossInWords: Type.Optional(Type.String()),
    totalNetto: Type.Optional(Type.Number()),
  },
  { ref: 'ProviderInvoiceDTO' },
)

export type ProviderInvoiceDTO = Static<typeof ProviderInvoiceDTOSchema>

export const QuoteCreateDTOSchema = Type.Object(
  {
    clientId: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    opportunityOfferId: Type.Optional(Type.Integer()),
    serviceId: Type.Optional(Type.Integer()),
  },
  { ref: 'QuoteCreateDTO' },
)

export type QuoteCreateDTO = Static<typeof QuoteCreateDTOSchema>

export const QuoteDatesDTOSchema = Type.Object(
  {
    createdOn: Type.Optional(TimeDTOSchema),
    deadline: Type.Optional(TimeDTOSchema),
    offerExpiry: Type.Optional(TimeDTOSchema),
    startDate: Type.Optional(TimeDTOSchema),
  },
  { ref: 'QuoteDatesDTO' },
)

export type QuoteDatesDTO = Static<typeof QuoteDatesDTOSchema>

export const QuoteDTOv1Schema = Type.Object(
  {
    automaticallyAcceptSentQuote: Type.Optional(Type.Boolean()),
    categoriesIds: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    contactPersonId: Type.Optional(Type.Integer()),
    customFields: Type.Optional(
      Type.Object({
        customFields: Type.Optional(Type.Array(CustomFieldDTOSchema)),
        empty: Type.Optional(Type.Boolean()),
      }),
    ),
    customerId: Type.Optional(Type.Integer()),
    dates: Type.Optional(QuoteDatesDTOSchema),
    finance: Type.Optional(FinanceDTOSchema),
    id: Type.Optional(Type.Integer()),
    idNumber: Type.Optional(Type.String()),
    instructions: Type.Optional(InstructionsDTOSchema),
    isClassicQuote: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    quoteId: Type.Optional(Type.String()),
    salesPersonId: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.String()),
    tasks: Type.Optional(Type.Array(TaskDTOSchema)),
  },
  { ref: 'QuoteDTOv1' },
)

export type QuoteDTOv1 = Static<typeof QuoteDTOv1Schema>

export const QuoteDTOv2Schema = Type.Object(
  {
    budgetCode: Type.Optional(Type.String()),
    businessDays: Type.Optional(Type.Integer()),
    categoryIds: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    clientDeadline: Type.Optional(Type.Integer()),
    clientId: Type.Optional(Type.Integer()),
    clientNotes: Type.Optional(Type.String()),
    clientReferenceNumber: Type.Optional(Type.String()),
    createdOn: Type.Optional(Type.Integer()),
    documents: Type.Optional(DocumentsDTOSchema),
    expectedDeliveryDate: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String()),
    instructionsForAllJobs: Type.Optional(Type.String()),
    internalNotes: Type.Optional(Type.String()),
    isClassicQuote: Type.Optional(Type.Boolean()),
    languages: Type.Optional(ProjectLanguagesDTOSchema),
    name: Type.Optional(Type.String()),
    origin: Type.Optional(Type.String()),
    people: Type.Optional(PeopleDTOSchema),
    quoteExpiry: Type.Optional(Type.Integer()),
    quoteId: Type.Optional(Type.String()),
    quoteIdNumber: Type.Optional(Type.String()),
    serviceId: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.String()),
    volume: Type.Optional(VolumeDTOSchema),
  },
  { ref: 'QuoteDTOv2' },
)

export type QuoteDTOv2 = Static<typeof QuoteDTOv2Schema>

export const ReceivableCreateDTOSchema = Type.Object(
  {
    calculationUnitId: Type.Optional(Type.Integer()),
    catLogFile: Type.Optional(FileDTOSchema),
    currencyId: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    ignoreMinimumCharge: Type.Optional(Type.Boolean()),
    invoiceId: Type.Optional(Type.String()),
    jobTypeId: Type.Optional(Type.Integer()),
    languageCombination: Type.Optional(ChargeLanguageCombinationDTOSchema),
    languageCombinationIdNumber: Type.Optional(Type.String()),
    minimumCharge: Type.Optional(Type.Number()),
    quantity: Type.Optional(Type.Number()),
    rate: Type.Optional(Type.Number()),
    rateOrigin: Type.Optional(
      Type.Union([
        Type.Literal('PRICE_PROFILE'),
        Type.Literal('PRICE_LIST'),
        Type.Literal('FILLED_MANUALLY'),
        Type.Literal('AUTOCALCULATED'),
      ]),
    ),
    taskId: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Number()),
    type: Type.Optional(Type.Union([Type.Literal('SIMPLE'), Type.Literal('CAT')])),
  },
  { ref: 'ReceivableCreateDTO' },
)

export type ReceivableCreateDTO = Static<typeof ReceivableCreateDTOSchema>

export const ReceivableDTOSchema = Type.Object(
  {
    calculationUnitId: Type.Optional(Type.Integer()),
    currencyId: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    ignoreMinimumCharge: Type.Optional(Type.Boolean()),
    invoiceId: Type.Optional(Type.String()),
    jobTypeId: Type.Optional(Type.Integer()),
    languageCombination: Type.Optional(ChargeLanguageCombinationDTOSchema),
    languageCombinationIdNumber: Type.Optional(Type.String()),
    minimumCharge: Type.Optional(Type.Number()),
    quantity: Type.Optional(Type.Number()),
    rate: Type.Optional(Type.Number()),
    rateOrigin: Type.Optional(
      Type.Union([
        Type.Literal('PRICE_PROFILE'),
        Type.Literal('PRICE_LIST'),
        Type.Literal('FILLED_MANUALLY'),
        Type.Literal('AUTOCALCULATED'),
      ]),
    ),
    taskId: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Number()),
    type: Type.Optional(Type.Union([Type.Literal('SIMPLE'), Type.Literal('CAT')])),
  },
  { ref: 'ReceivableDTO' },
)

export type ReceivableDTO = Static<typeof ReceivableDTOSchema>

export const ReportResultDTOSchema = Type.Object(
  { url: Type.Optional(Type.String()) },
  { ref: 'ReportResultDTO' },
)

export type ReportResultDTO = Static<typeof ReportResultDTOSchema>

export const SendRemindersRequestDTOSchema = Type.Object(
  { ids: Type.Optional(Type.Array(Type.Integer())) },
  { ref: 'SendRemindersRequestDTO' },
)

export type SendRemindersRequestDTO = Static<typeof SendRemindersRequestDTOSchema>

export const SendRemindersResponseDTOSchema = Type.Object(
  { numberOfSentEmails: Type.Optional(Type.Integer()) },
  { ref: 'SendRemindersResponseDTO' },
)

export type SendRemindersResponseDTO = Static<typeof SendRemindersResponseDTOSchema>

export const ServiceDTOSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'should this value be available on the XTRF selection lists' }),
    ),
    default: Type.Optional(
      Type.Boolean({ description: 'should this value be set by default in XTRF selection lists' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'internal identifier' })),
    name: Type.Optional(
      Type.String({ description: "localised name (formatted in the current user's locale)" }),
    ),
    preferred: Type.Optional(
      Type.Boolean({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      }),
    ),
  },
  { ref: 'ServiceDTO' },
)

export type ServiceDTO = Static<typeof ServiceDTOSchema>

export const SettingsDTOSchema = Type.Object(
  { local: Type.Optional(LocalSettingsDTOSchema), name: Type.Optional(Type.String()) },
  { ref: 'SettingsDTO' },
)

export type SettingsDTO = Static<typeof SettingsDTOSchema>

export const SmartContactsDTOSchema = Type.Object(
  {
    additionalIds: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    primaryId: Type.Optional(Type.Integer()),
  },
  { ref: 'SmartContactsDTO' },
)

export type SmartContactsDTO = Static<typeof SmartContactsDTOSchema>

export const SmartCustomFieldDTOSchema = Type.Object(
  { value: Type.Optional(Type.Object({})) },
  { ref: 'SmartCustomFieldDTO' },
)

export type SmartCustomFieldDTO = Static<typeof SmartCustomFieldDTOSchema>

export const SourceLanguageDTOSchema = Type.Object(
  { sourceLanguageId: Type.Optional(Type.Integer()) },
  { ref: 'SourceLanguageDTO' },
)

export type SourceLanguageDTO = Static<typeof SourceLanguageDTOSchema>

export const SpecializationDTOSchema = Type.Object(
  { specializationId: Type.Optional(Type.Integer()) },
  { ref: 'SpecializationDTO' },
)

export type SpecializationDTO = Static<typeof SpecializationDTOSchema>

export const StatusRequestDTOSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union([
        Type.Literal('POSTPONED'),
        Type.Literal('TO_BE_SENT'),
        Type.Literal('SENT'),
        Type.Literal('CONFIRMED'),
        Type.Literal('BILL_CREATED'),
      ]),
    ),
  },
  { ref: 'StatusRequestDTO' },
)

export type StatusRequestDTO = Static<typeof StatusRequestDTOSchema>

export const StringDTOSchema = Type.Object(
  { value: Type.Optional(Type.String()) },
  { ref: 'StringDTO' },
)

export type StringDTO = Static<typeof StringDTOSchema>

export const SubscriptionDTOSchema = Type.Object(
  {
    embed: Type.Optional(
      Type.String({ description: 'additional fields which should be embedded in the event' }),
    ),
    event: Type.Optional(Type.String({ description: 'event to which you want to subscribe' })),
    filter: Type.Optional(
      Type.String({ description: "filter expression in the form 'attribute=value'" }),
    ),
    url: Type.Optional(Type.String({ description: 'url that will be invoked by XTRF on event' })),
  },
  { ref: 'SubscriptionDTO' },
)

export type SubscriptionDTO = Static<typeof SubscriptionDTOSchema>

export const TargetLanguagesDTOSchema = Type.Object(
  { targetLanguageIds: Type.Optional(Type.Array(Type.Integer())) },
  { ref: 'TargetLanguagesDTO' },
)

export type TargetLanguagesDTO = Static<typeof TargetLanguagesDTOSchema>

export const TaskCreateDTOSchema = Type.Object(
  {
    clientTaskPONumber: Type.Optional(Type.String({ description: 'client task PO number' })),
    dates: Type.Optional(ProjectDatesDTOSchema),
    files: Type.Optional(Type.Array(TaskFileDTOSchema, { description: 'files' })),
    instructions: Type.Optional(InstructionsDTOSchema),
    languageCombination: Type.Optional(CommonLanguageCombinationDTOSchema),
    name: Type.Optional(Type.String({ description: 'name' })),
    people: Type.Optional(ClassicPeopleDTOSchema),
    specializationId: Type.Optional(Type.Integer({ description: 'specialization' })),
    workflowId: Type.Optional(Type.Integer({ description: 'workflow' })),
  },
  { ref: 'TaskCreateDTO' },
)

export type TaskCreateDTO = Static<typeof TaskCreateDTOSchema>

export const TaskFilesDTOSchema = Type.Object(
  {
    bundles: Type.Optional(Type.Record(Type.String(), Type.Array(FileDTOSchema))),
    inputFiles: Type.Optional(InputFilesDTOSchema),
    jobs: Type.Optional(Type.Array(JobDTOSchema)),
    outputFiles: Type.Optional(Type.Array(FileDTOSchema)),
  },
  { ref: 'TaskFilesDTO' },
)

export type TaskFilesDTO = Static<typeof TaskFilesDTOSchema>

export const TaskProgressDTOSchema = Type.Object(
  { phase: Type.Optional(Type.String()), status: Type.Optional(Type.String()) },
  { ref: 'TaskProgressDTO' },
)

export type TaskProgressDTO = Static<typeof TaskProgressDTOSchema>

export const TimeZoneDTOSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    offset: Type.Optional(Type.Integer()),
  },
  { ref: 'TimeZoneDTO' },
)

export type TimeZoneDTO = Static<typeof TimeZoneDTOSchema>

export const UrlResultDTOSchema = Type.Object(
  { url: Type.Optional(Type.String()) },
  { ref: 'UrlResultDTO' },
)

export type UrlResultDTO = Static<typeof UrlResultDTOSchema>

export const UserDTOSchema = Type.Object(
  {
    customFields: Type.Optional(
      Type.Object({
        customFields: Type.Optional(Type.Array(CustomFieldDTOSchema)),
        empty: Type.Optional(Type.Boolean()),
      }),
    ),
    email: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    gender: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    lastName: Type.Optional(Type.String()),
    login: Type.Optional(Type.String()),
    mobilePhone: Type.Optional(Type.String()),
    phone: Type.Optional(Type.String()),
    positionName: Type.Optional(Type.String()),
    timeZoneId: Type.Optional(Type.String()),
    userGroupName: Type.Optional(Type.String()),
  },
  { ref: 'UserDTO' },
)

export type UserDTO = Static<typeof UserDTOSchema>

export const VendorPriceProfileDTOSchema = Type.Object(
  { vendorPriceProfileId: Type.Optional(Type.Integer()) },
  { ref: 'VendorPriceProfileDTO' },
)

export type VendorPriceProfileDTO = Static<typeof VendorPriceProfileDTOSchema>

export const ViewBriefDTOSchema = Type.Object(
  {
    access: Type.Optional(AccessDTOSchema),
    current: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    lastModification: Type.Optional(LastModificationDTOSchema),
    mine: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    owner: Type.Optional(Type.String()),
  },
  { ref: 'ViewBriefDTO' },
)

export type ViewBriefDTO = Static<typeof ViewBriefDTOSchema>

export const ViewDTOSchema = Type.Object(
  {
    columns: Type.Optional(Type.Array(ColumnDTOSchema)),
    order: Type.Optional(OrderDTOSchema),
    permissions: Type.Optional(PermissionsDTOSchema),
    settings: Type.Optional(SettingsDTOSchema),
  },
  { ref: 'ViewDTO' },
)

export type ViewDTO = Static<typeof ViewDTOSchema>

export const ViewDetailsDTOSchema = Type.Object(
  {
    access: Type.Optional(AccessDTOSchema),
    actions: Type.Optional(Type.Array(ActionDTOSchema)),
    filter: Type.Optional(FilterDTOSchema),
    view: Type.Optional(ViewDTOSchema),
    viewId: Type.Optional(Type.Integer()),
  },
  { ref: 'ViewDetailsDTO' },
)

export type ViewDetailsDTO = Static<typeof ViewDetailsDTOSchema>

export const ViewWithIdDTOSchema = Type.Object(
  {
    columns: Type.Optional(Type.Array(ColumnDTOSchema)),
    order: Type.Optional(OrderDTOSchema),
    permissions: Type.Optional(PermissionsDTOSchema),
    settings: Type.Optional(SettingsDTOSchema),
    viewId: Type.Optional(Type.Integer()),
  },
  { ref: 'ViewWithIdDTO' },
)

export type ViewWithIdDTO = Static<typeof ViewWithIdDTOSchema>

export const ViewsBriefDTOSchema = Type.Object(
  { access: Type.Optional(AccessDTOSchema), list: Type.Optional(Type.Array(ViewBriefDTOSchema)) },
  { ref: 'ViewsBriefDTO' },
)

export type ViewsBriefDTO = Static<typeof ViewsBriefDTOSchema>

export const XAUTHACCESSTOKENSecurityScheme = {
  in: 'header',
  name: 'X-AUTH-ACCESS-TOKEN',
  type: 'apiKey',
}
