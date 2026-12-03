import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccessDTOSchema = z.object({
  change: z.boolean().exactOptional(),
  delete: z.boolean().exactOptional(),
})

export type AccessDTO = z.infer<typeof AccessDTOSchema>

export const AccessTokenDTOSchema = z.object({
  token: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type AccessTokenDTO = z.infer<typeof AccessTokenDTOSchema>

export const AccessTokenRequestDTOSchema = z.object({ loginOrEmail: z.string().exactOptional() })

export type AccessTokenRequestDTO = z.infer<typeof AccessTokenRequestDTOSchema>

export const ActionDTOSchema = z.object({
  header: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type ActionDTO = z.infer<typeof ActionDTOSchema>

export const ActionStartedDTOSchema = z.object({
  actionId: z.string().exactOptional(),
  resultUrl: z.string().exactOptional(),
  statusUrl: z.string().exactOptional(),
})

export type ActionStartedDTO = z.infer<typeof ActionStartedDTOSchema>

export const ActiveSubscriptionDTOSchema = z.object({
  embed: z
    .string()
    .meta({ description: 'additional fields which should be embedded in the event' })
    .exactOptional(),
  event: z.string().meta({ description: 'event to which you want to subscribe' }).exactOptional(),
  filter: z
    .string()
    .meta({ description: "filter expression in the form 'attribute=value'" })
    .exactOptional(),
  subscriptionId: z.string().meta({ description: 'subscription identifier' }).exactOptional(),
  url: z
    .string()
    .meta({ description: 'url that will be invoked by XTRF on event' })
    .exactOptional(),
})

export type ActiveSubscriptionDTO = z.infer<typeof ActiveSubscriptionDTOSchema>

export const ExternalInfoSchema = z.object({
  steps: z.array(z.record(z.string(), z.string())).exactOptional(),
})

export type ExternalInfo = z.infer<typeof ExternalInfoSchema>

export const AddJobToProcessDTOSchema = z.object({
  externalInfo: ExternalInfoSchema.exactOptional(),
  externalProjectId: z.string().exactOptional(),
  previousStepNumber: z.int32().exactOptional(),
  stepTypeId: z.string().exactOptional(),
})

export type AddJobToProcessDTO = z.infer<typeof AddJobToProcessDTOSchema>

export const AddressDTOSchema = z.object({
  addressLine1: z.string().meta({ description: 'first line of address' }).exactOptional(),
  addressLine2: z.string().meta({ description: 'second line of address' }).exactOptional(),
  city: z.string().meta({ description: 'city' }).exactOptional(),
  countryId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'country' })
    .exactOptional(),
  postalCode: z.string().meta({ description: 'postal code' }).exactOptional(),
  provinceId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'province' })
    .exactOptional(),
  sameAsBillingAddress: z
    .boolean()
    .meta({ description: 'should billing address be used instead of this one' })
    .exactOptional(),
})

export type AddressDTO = z.infer<typeof AddressDTOSchema>

export const AssignVendorDTOSchema = z.object({
  recalculateRates: z.boolean().exactOptional(),
  vendorPriceProfileId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type AssignVendorDTO = z.infer<typeof AssignVendorDTOSchema>

export const BigDecimalDTOSchema = z.object({ value: z.number().exactOptional() })

export type BigDecimalDTO = z.infer<typeof BigDecimalDTOSchema>

export const ContentDispositionSchema = z.object({
  creationDate: z.iso.datetime({ offset: true }).exactOptional(),
  fileName: z.string().exactOptional(),
  modificationDate: z.iso.datetime({ offset: true }).exactOptional(),
  parameters: z.record(z.string(), z.string()).exactOptional(),
  readDate: z.iso.datetime({ offset: true }).exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: z.string().exactOptional(),
})

export type ContentDisposition = z.infer<typeof ContentDispositionSchema>

export const MessageBodyWorkersSchema = z.object({})

export type MessageBodyWorkers = z.infer<typeof MessageBodyWorkersSchema>

export const ParameterizedHeaderSchema = z.object({
  parameters: z.record(z.string(), z.string()).exactOptional(),
  value: z.string().exactOptional(),
})

export type ParameterizedHeader = z.infer<typeof ParameterizedHeaderSchema>

type BodyPartType = {
  contentDisposition?: z.infer<typeof ContentDispositionSchema>
  entity?: { [key: string]: unknown }
  headers?: { empty?: boolean; [key: string]: string[] }
  mediaType?: {
    parameters?: { [key: string]: string }
    subtype?: string
    type?: string
    wildcardSubtype?: boolean
    wildcardType?: boolean
  }
  messageBodyWorkers?: z.infer<typeof MessageBodyWorkersSchema>
  parameterizedHeaders?: {
    empty?: boolean
    [key: string]: z.infer<typeof ParameterizedHeaderSchema>[]
  }
  parent?: z.infer<typeof MultiPartSchema>
  providers?: { [key: string]: unknown }
}

export const BodyPartSchema: z.ZodType<BodyPartType> = z.object({
  contentDisposition: ContentDispositionSchema.exactOptional(),
  entity: z.object({}).exactOptional(),
  headers: z
    .looseObject({ empty: z.boolean().exactOptional() })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) => ['empty'].includes(key) || z.array(z.string()).safeParse(value).success,
      ),
    )
    .exactOptional(),
  mediaType: z
    .object({
      parameters: z.record(z.string(), z.string()).exactOptional(),
      subtype: z.string().exactOptional(),
      type: z.string().exactOptional(),
      wildcardSubtype: z.boolean().exactOptional(),
      wildcardType: z.boolean().exactOptional(),
    })
    .exactOptional(),
  messageBodyWorkers: MessageBodyWorkersSchema.exactOptional(),
  parameterizedHeaders: z
    .looseObject({ empty: z.boolean().exactOptional() })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) =>
          ['empty'].includes(key) || z.array(ParameterizedHeaderSchema).safeParse(value).success,
      ),
    )
    .exactOptional(),
  parent: z.lazy(() => MultiPartSchema).exactOptional(),
  providers: z.object({}).exactOptional(),
})

export type BodyPart = z.infer<typeof BodyPartSchema>

type MultiPartType = {
  bodyParts?: z.infer<typeof BodyPartSchema>[]
  contentDisposition?: z.infer<typeof ContentDispositionSchema>
  entity?: { [key: string]: unknown }
  headers?: { empty?: boolean; [key: string]: string[] }
  mediaType?: {
    parameters?: { [key: string]: string }
    subtype?: string
    type?: string
    wildcardSubtype?: boolean
    wildcardType?: boolean
  }
  messageBodyWorkers?: z.infer<typeof MessageBodyWorkersSchema>
  parameterizedHeaders?: {
    empty?: boolean
    [key: string]: z.infer<typeof ParameterizedHeaderSchema>[]
  }
  parent?: MultiPartType
  providers?: { [key: string]: unknown }
}

export const MultiPartSchema: z.ZodType<MultiPartType> = z.object({
  bodyParts: z.array(z.lazy(() => BodyPartSchema)).exactOptional(),
  contentDisposition: ContentDispositionSchema.exactOptional(),
  entity: z.object({}).exactOptional(),
  headers: z
    .looseObject({ empty: z.boolean().exactOptional() })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) => ['empty'].includes(key) || z.array(z.string()).safeParse(value).success,
      ),
    )
    .exactOptional(),
  mediaType: z
    .object({
      parameters: z.record(z.string(), z.string()).exactOptional(),
      subtype: z.string().exactOptional(),
      type: z.string().exactOptional(),
      wildcardSubtype: z.boolean().exactOptional(),
      wildcardType: z.boolean().exactOptional(),
    })
    .exactOptional(),
  messageBodyWorkers: MessageBodyWorkersSchema.exactOptional(),
  parameterizedHeaders: z
    .looseObject({ empty: z.boolean().exactOptional() })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) =>
          ['empty'].includes(key) || z.array(ParameterizedHeaderSchema).safeParse(value).success,
      ),
    )
    .exactOptional(),
  parent: z.lazy(() => MultiPartSchema).exactOptional(),
  providers: z.object({}).exactOptional(),
})

export type MultiPart = z.infer<typeof MultiPartSchema>

export const CATToolProjectDTOSchema = z.object({
  projectCreatedInCatToolOrCreationIsQueued: z.boolean().exactOptional(),
})

export type CATToolProjectDTO = z.infer<typeof CATToolProjectDTOSchema>

export const CalculationUnitDTOSchema = z.object({
  active: z
    .boolean()
    .meta({ description: 'should this value be available on the XTRF selection lists' })
    .exactOptional(),
  canBeUsedInCatAnalysis: z.boolean().exactOptional(),
  catQuantityConversionExpression: z.string().exactOptional(),
  default: z
    .boolean()
    .meta({ description: 'should this value be set by default in XTRF selection lists' })
    .exactOptional(),
  exchangeRatio: z.number().exactOptional(),
  fileStatsConversionExpression: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'internal identifier' })
    .exactOptional(),
  jobTypeIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  name: z
    .string()
    .meta({ description: "localised name (formatted in the current user's locale)" })
    .exactOptional(),
  preferred: z
    .boolean()
    .meta({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    })
    .exactOptional(),
  symbol: z.string().exactOptional(),
  timeToQuantityConversionExpression: z.string().exactOptional(),
  type: z.enum(['TIME', 'VOLUME', 'PERCENT']).exactOptional(),
})

export type CalculationUnitDTO = z.infer<typeof CalculationUnitDTOSchema>

export const CategoriesDTOSchema = z.object({ empty: z.boolean().exactOptional() })

export type CategoriesDTO = z.infer<typeof CategoriesDTOSchema>

export const CategoryDTOSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'should this value be available on the XTRF selection lists' })
      .exactOptional(),
    default: z
      .boolean()
      .meta({ description: 'should this value be set by default in XTRF selection lists' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'internal identifier' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "localised name (formatted in the current user's locale)" })
      .exactOptional(),
    preferred: z
      .boolean()
      .meta({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      })
      .exactOptional(),
    supportedClasses: z
      .array(
        z
          .enum([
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
          ])
          .meta({ description: 'set of types for which this category can be selected' }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'set of types for which this category can be selected' })
      .exactOptional(),
  })
  .meta({
    description:
      'group of things (ie. customers or projects) similar in some way (ie. VIP customers)',
  })

export type CategoryDTO = z.infer<typeof CategoryDTOSchema>

export const ChargeLanguageCombinationDTOSchema = z.object({
  sourceLanguageId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  targetLanguageId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ChargeLanguageCombinationDTO = z.infer<typeof ChargeLanguageCombinationDTOSchema>

export const ChargeDTOSchema = z.object({
  calculationUnitId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  currencyId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  ignoreMinimumCharge: z.boolean().exactOptional(),
  invoiceId: z.string().exactOptional(),
  jobTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  languageCombination: ChargeLanguageCombinationDTOSchema.exactOptional(),
  languageCombinationIdNumber: z.string().exactOptional(),
  minimumCharge: z.number().exactOptional(),
  rateOrigin: z
    .enum(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED'])
    .exactOptional(),
  total: z.number().exactOptional(),
  type: z.enum(['SIMPLE', 'CAT']).exactOptional(),
})

export type ChargeDTO = z.infer<typeof ChargeDTOSchema>

export const ContactsDTOSchema = z.object({
  additionalIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  primaryId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sendBackToId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ContactsDTO = z.infer<typeof ContactsDTOSchema>

export const ResponsiblePersonsDTOSchema = z.object({
  projectCoordinatorId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  projectManagerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ResponsiblePersonsDTO = z.infer<typeof ResponsiblePersonsDTOSchema>

export const ClassicPeopleDTOSchema = z
  .object({
    customerContacts: ContactsDTOSchema.exactOptional(),
    responsiblePersons: ResponsiblePersonsDTOSchema.exactOptional(),
  })
  .meta({ description: 'people' })

export type ClassicPeopleDTO = z.infer<typeof ClassicPeopleDTOSchema>

export const TimeDTOSchema = z.object({
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type TimeDTO = z.infer<typeof TimeDTOSchema>

export const ProjectDatesDTOSchema = z.object({
  actualDeliveryDate: TimeDTOSchema.exactOptional(),
  actualStartDate: TimeDTOSchema.exactOptional(),
  deadline: TimeDTOSchema.exactOptional(),
  startDate: TimeDTOSchema.exactOptional(),
})

export type ProjectDatesDTO = z.infer<typeof ProjectDatesDTOSchema>

export const TaskFileDTOSchema = z
  .object({
    category: z
      .enum(['WORKFILE', 'TM', 'DICTIONARY', 'REF', 'LOG_FILE'])
      .meta({ description: 'file category' })
      .exactOptional(),
    content: z.string().exactOptional(),
    name: z.string().exactOptional(),
    token: z.string().exactOptional(),
    url: z.string().exactOptional(),
  })
  .meta({
    description: 'describes files; remember that either url, content or token should be filled',
  })

export type TaskFileDTO = z.infer<typeof TaskFileDTOSchema>

export const InstructionsDTOSchema = z.object({
  forProvider: z.string().exactOptional(),
  fromCustomer: z.string().exactOptional(),
  internal: z.string().exactOptional(),
  notes: z.string().exactOptional(),
  paymentNoteForCustomer: z.string().exactOptional(),
  paymentNoteForVendor: z.string().exactOptional(),
})

export type InstructionsDTO = z.infer<typeof InstructionsDTOSchema>

export const ClassicProjectCreateDTOSchema = z.object({
  categoriesIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'list of language categories' }),
    )
    .meta({ description: 'list of language categories' })
    .exactOptional(),
  customerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  dates: ProjectDatesDTOSchema.exactOptional(),
  inputFiles: z.array(TaskFileDTOSchema).meta({ description: 'input files' }).exactOptional(),
  instructions: InstructionsDTOSchema.exactOptional(),
  name: z.string().exactOptional(),
  people: ClassicPeopleDTOSchema.exactOptional(),
  serviceId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  sourceLanguageId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  specializationId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  targetLanguagesIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type ClassicProjectCreateDTO = z.infer<typeof ClassicProjectCreateDTOSchema>

export const JsonNodeSchema = z.object({})

export type JsonNode = z.infer<typeof JsonNodeSchema>

export const ColumnDTOSchema = z.object({
  name: z.string().exactOptional(),
  settings: JsonNodeSchema.exactOptional(),
})

export type ColumnDTO = z.infer<typeof ColumnDTOSchema>

export const CommonLanguageCombinationDTOSchema = z
  .object({
    sourceLanguageId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    targetLanguageId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'language combination (ie. PL -> EN)' })

export type CommonLanguageCombinationDTO = z.infer<typeof CommonLanguageCombinationDTOSchema>

export const CompetenciesDTOSchema = z.object({
  languageCombinations: z.array(CommonLanguageCombinationDTOSchema).exactOptional(),
})

export type CompetenciesDTO = z.infer<typeof CompetenciesDTOSchema>

export const CustomerContactEmailsDTOSchema = z
  .object({
    additional: z
      .array(z.string().meta({ description: 'additional e-mails addresses' }))
      .meta({ description: 'additional e-mails addresses' })
      .exactOptional(),
    cc: z
      .array(z.string().meta({ description: 'e-mails which will be included in the CC list' }))
      .meta({ description: 'e-mails which will be included in the CC list' })
      .exactOptional(),
    primary: z.string().meta({ description: 'primary e-mail' }),
  })
  .meta({ description: 'emails' })

export type CustomerContactEmailsDTO = z.infer<typeof CustomerContactEmailsDTOSchema>

export const ContactDTOSchema = z.object({
  emails: CustomerContactEmailsDTOSchema.exactOptional(),
  fax: z.string().meta({ description: 'fax number' }).exactOptional(),
  phones: z
    .array(z.string().meta({ description: "phones' numbers" }))
    .meta({ description: "phones' numbers" })
    .exactOptional(),
  sms: z
    .string()
    .meta({ description: 'mobile phone for which SMS notifications will be sent (if configured)' })
    .exactOptional(),
  websites: z
    .array(z.string().meta({ description: 'websites' }))
    .meta({ description: 'websites' })
    .exactOptional(),
})

export type ContactDTO = z.infer<typeof ContactDTOSchema>

export const CountryDTOSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'should this value be available on the XTRF selection lists' })
      .exactOptional(),
    default: z
      .boolean()
      .meta({ description: 'should this value be set by default in XTRF selection lists' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'internal identifier' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "localised name (formatted in the current user's locale)" })
      .exactOptional(),
    preferred: z
      .boolean()
      .meta({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      })
      .exactOptional(),
    symbol: z.string().meta({ description: 'specific symbol or abbreviation' }).exactOptional(),
  })
  .meta({ description: 'distinct entity in political geography (ie. Poland)' })

export type CountryDTO = z.infer<typeof CountryDTOSchema>

export const CurrencyDTOSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'should this value be available on the XTRF selection lists' })
      .exactOptional(),
    default: z
      .boolean()
      .meta({ description: 'should this value be set by default in XTRF selection lists' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'internal identifier' })
      .exactOptional(),
    isoCode: z
      .string()
      .meta({ description: '<a href="http://en.wikipedia.org/wiki/ISO_4217">ISO 4217 code</a>' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "localised name (formatted in the current user's locale)" })
      .exactOptional(),
    preferred: z
      .boolean()
      .meta({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      })
      .exactOptional(),
    symbol: z.string().meta({ description: 'specific symbol or abbreviation' }).exactOptional(),
  })
  .meta({ description: 'medium of money exchange (ie. euro or dollar)' })

export type CurrencyDTO = z.infer<typeof CurrencyDTOSchema>

export const CurrencyHistoryDTOSchema = z.object({
  dateFrom: TimeDTOSchema.exactOptional(),
  exchangeRate: z.string().exactOptional(),
  lastModification: TimeDTOSchema.exactOptional(),
  originDetails: z.string().exactOptional(),
  publicationDate: TimeDTOSchema.exactOptional(),
})

export type CurrencyHistoryDTO = z.infer<typeof CurrencyHistoryDTOSchema>

export const CustomFieldDTOSchema = z.object({
  key: z.string().exactOptional(),
  name: z.string().exactOptional(),
  type: z
    .enum(['TEXT', 'DATE', 'DATE_AND_TIME', 'NUMBER', 'CHECKBOX', 'SELECTION', 'MULTI_SELECTION'])
    .exactOptional(),
  value: z.object({}).exactOptional(),
})

export type CustomFieldDTO = z.infer<typeof CustomFieldDTOSchema>

export const CustomFieldsDTOSchema = z.object({
  customFields: z.array(CustomFieldDTOSchema).exactOptional(),
  empty: z.boolean().exactOptional(),
})

export type CustomFieldsDTO = z.infer<typeof CustomFieldsDTOSchema>

export const CustomerTaxNoDTOSchema = z.object({
  number: z.string().meta({ description: 'tax number' }).exactOptional(),
  type: z
    .string()
    .meta({ description: 'type (ie. NIP, VAT Reg No, P.IVA) or empty value if unknown' })
    .exactOptional(),
})

export type CustomerTaxNoDTO = z.infer<typeof CustomerTaxNoDTOSchema>

export const CustomerAccountingDTOSchema = z.object({
  taxNumbers: z.array(CustomerTaxNoDTOSchema).exactOptional(),
})

export type CustomerAccountingDTO = z.infer<typeof CustomerAccountingDTOSchema>

export const PersonContactEmailsDTOSchema = z
  .object({
    additional: z
      .array(z.string().meta({ description: 'additional e-mails addresses' }))
      .meta({ description: 'additional e-mails addresses' })
      .exactOptional(),
    primary: z.string().meta({ description: 'primary e-mail' }),
  })
  .meta({ description: 'emails' })

export type PersonContactEmailsDTO = z.infer<typeof PersonContactEmailsDTOSchema>

export const PersonContactDTOSchema = z.object({
  emails: PersonContactEmailsDTOSchema.exactOptional(),
  fax: z.string().meta({ description: 'fax number' }).exactOptional(),
  phones: z
    .array(z.string().meta({ description: "phones' numbers" }))
    .meta({ description: "phones' numbers" })
    .exactOptional(),
  sms: z
    .string()
    .meta({ description: 'mobile phone for which SMS notifications will be sent (if configured)' })
    .exactOptional(),
})

export type PersonContactDTO = z.infer<typeof PersonContactDTOSchema>

export const CustomerPersonDTOSchema = z
  .object({
    active: z.boolean().exactOptional(),
    contact: PersonContactDTOSchema.exactOptional(),
    customFields: z
      .object({
        customFields: z.array(CustomFieldDTOSchema).exactOptional(),
        empty: z.boolean().exactOptional(),
      })
      .exactOptional(),
    customerId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    firstProjectDate: z.iso.datetime({ offset: true }).exactOptional(),
    firstQuoteDate: z.iso.datetime({ offset: true }).exactOptional(),
    gender: z.enum(['FEMALE', 'MALE']).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    lastName: z.string().exactOptional(),
    lastProjectDate: z.iso.datetime({ offset: true }).exactOptional(),
    lastQuoteDate: z.iso.datetime({ offset: true }).exactOptional(),
    motherTonguesIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    name: z.string().exactOptional(),
    numberOfProjects: z.int32().exactOptional(),
    numberOfQuotes: z.int32().exactOptional(),
    positionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'CustomerPerson' })

export type CustomerPersonDTO = z.infer<typeof CustomerPersonDTOSchema>

export const CustomerResponsiblePersonsDTOSchema = z.object({
  accountManagerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'account manager' })
    .exactOptional(),
  projectCoordinatorId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'project coordinator' })
    .exactOptional(),
  projectManagerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'project manager' }),
  salesPersonId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'sales person' }),
})

export type CustomerResponsiblePersonsDTO = z.infer<typeof CustomerResponsiblePersonsDTOSchema>

export const CustomerDTOSchema = z.object({
  accountOnCustomerServer: z.string().exactOptional(),
  accounting: CustomerAccountingDTOSchema.exactOptional(),
  billingAddress: AddressDTOSchema.exactOptional(),
  branchId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  categoriesIds: z.object({ empty: z.boolean().exactOptional() }).exactOptional(),
  clientFirstProjectDate: z.iso.datetime({ offset: true }).exactOptional(),
  clientFirstQuoteDate: z.iso.datetime({ offset: true }).exactOptional(),
  clientLastProjectDate: z.iso.datetime({ offset: true }).exactOptional(),
  clientLastQuoteDate: z.iso.datetime({ offset: true }).exactOptional(),
  clientNumberOfProjects: z.int32().exactOptional(),
  clientNumberOfQuotes: z.int32().exactOptional(),
  contact: ContactDTOSchema.exactOptional(),
  contractNumber: z.string().exactOptional(),
  correspondenceAddress: AddressDTOSchema.exactOptional(),
  customFields: z
    .object({
      customFields: z.array(CustomFieldDTOSchema).exactOptional(),
      empty: z.boolean().exactOptional(),
    })
    .exactOptional(),
  fullName: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  idNumber: z.string().exactOptional(),
  industriesIds: z.object({ empty: z.boolean().exactOptional() }).exactOptional(),
  leadSourceId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  limitAccessToPeopleResponsible: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  notes: z.string().exactOptional(),
  persons: z.array(CustomerPersonDTOSchema).exactOptional(),
  responsiblePersons: CustomerResponsiblePersonsDTOSchema.exactOptional(),
  salesNotes: z.string().exactOptional(),
  status: z.enum(['ACTIVE', 'INACTIVE', 'POTENTIAL']).exactOptional(),
})

export type CustomerDTO = z.infer<typeof CustomerDTOSchema>

export const CustomerDetailsDTOSchema = z.object({
  addressLine: z.string().exactOptional(),
  city: z.string().exactOptional(),
  country: z.string().exactOptional(),
  countryId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  postalCode: z.string().exactOptional(),
  vatUE: z.string().exactOptional(),
})

export type CustomerDetailsDTO = z.infer<typeof CustomerDetailsDTOSchema>

export const CustomerInvoiceCreateDTOSchema = z.object({
  prepaymentsIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  tasksIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  type: z.enum(['FINAL', 'DRAFT', 'CREDIT_NOTE']).exactOptional(),
})

export type CustomerInvoiceCreateDTO = z.infer<typeof CustomerInvoiceCreateDTOSchema>

export const CustomerInvoiceCreateResultDTOSchema = z.object({
  invoiceUrl: z.string().exactOptional(),
  invoicesIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type CustomerInvoiceCreateResultDTO = z.infer<typeof CustomerInvoiceCreateResultDTOSchema>

export const CustomerInvoiceDatesDTOSchema = z.object({
  draftDate: TimeDTOSchema.exactOptional(),
  finalDate: TimeDTOSchema.exactOptional(),
  invoiceDate: TimeDTOSchema.exactOptional(),
  paymentDueDate: TimeDTOSchema.exactOptional(),
})

export type CustomerInvoiceDatesDTO = z.infer<typeof CustomerInvoiceDatesDTOSchema>

export const PaymentTermsDTOSchema = z.object({
  description: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type PaymentTermsDTO = z.infer<typeof PaymentTermsDTOSchema>

export const TaskFinanceDTOSchema = z
  .object({
    invoiceable: z
      .boolean()
      .meta({ description: 'is this task invoiceable or not' })
      .exactOptional(),
  })
  .meta({ description: 'finance' })

export type TaskFinanceDTO = z.infer<typeof TaskFinanceDTOSchema>

export const TaskJobsDTOSchema = z.object({
  jobCount: z.int32().exactOptional(),
  jobIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type TaskJobsDTO = z.infer<typeof TaskJobsDTOSchema>

export const TaskDTOSchema = z.object({
  clientTaskPONumber: z.string().meta({ description: 'client task PO number' }).exactOptional(),
  customFields: z
    .object({
      customFields: z.array(CustomFieldDTOSchema).exactOptional(),
      empty: z.boolean().exactOptional(),
    })
    .exactOptional(),
  dates: ProjectDatesDTOSchema.exactOptional(),
  finance: TaskFinanceDTOSchema.exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'internal identifier' })
    .exactOptional(),
  idNumber: z.string().meta({ description: 'identifier' }).exactOptional(),
  instructions: InstructionsDTOSchema.exactOptional(),
  jobs: TaskJobsDTOSchema.exactOptional(),
  languageCombination: CommonLanguageCombinationDTOSchema.exactOptional(),
  name: z.string().meta({ description: 'name' }).exactOptional(),
  people: ClassicPeopleDTOSchema.exactOptional(),
  projectId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: "project's internal identifier" })
    .exactOptional(),
  quoteId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: "quote's internal identifier" })
    .exactOptional(),
})

export type TaskDTO = z.infer<typeof TaskDTOSchema>

export const CustomerInvoiceDTOSchema = z.object({
  currencyId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  customerDetails: CustomerDetailsDTOSchema.exactOptional(),
  customerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  dates: CustomerInvoiceDatesDTOSchema.exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  invoiceNumber: z.string().exactOptional(),
  paymentMethodId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  paymentTerms: PaymentTermsDTOSchema.exactOptional(),
  status: z.enum(['NOT_READY', 'READY', 'SENT']).exactOptional(),
  tasks: z.array(TaskDTOSchema).exactOptional(),
  tasksValue: z.number().exactOptional(),
  totalGross: z.number().exactOptional(),
  totalInWords: z.string().exactOptional(),
  totalNetto: z.number().exactOptional(),
  type: z.enum(['FINAL', 'DRAFT', 'CREDIT_NOTE']).exactOptional(),
  vatCalculationRule: z.enum(['SUM_ITEMS', 'BY_NET_TOTAL']).exactOptional(),
})

export type CustomerInvoiceDTO = z.infer<typeof CustomerInvoiceDTOSchema>

export const EventSchema = z.object({
  raiseTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ writeOnly: true })
    .exactOptional(),
})

export type Event = z.infer<typeof EventSchema>

export const EventsQueueSchema = z.object({
  all: z.array(EventSchema).exactOptional(),
  empty: z.boolean().exactOptional(),
  readyToBeDispatched: z.boolean().exactOptional(),
})

export type EventsQueue = z.infer<typeof EventsQueueSchema>

export const IdentifierSchema = z.object({
  compoundId: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type Identifier = z.infer<typeof IdentifierSchema>

export const DictionaryEntitySchema = z.object({
  active: z.boolean().exactOptional(),
  andClearEventsQueue: EventsQueueSchema.exactOptional(),
  auditDisplayName: z.string().exactOptional(),
  auditPath: z.string().exactOptional(),
  classNameKey: z.string().exactOptional(),
  classSimpleName: z.string().exactOptional(),
  compoundId: z.string().exactOptional(),
  defaultEntity: z.boolean().exactOptional(),
  displayName: z.string().exactOptional(),
  entityMarkedAsNotSupposedToBePersisted: z.boolean().exactOptional(),
  eventsQueueReadyToBeDispatched: z.boolean().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  identifier: IdentifierSchema.exactOptional(),
  internalDescription: z.string().exactOptional(),
  lastModificationDate: z.iso.datetime({ offset: true }).exactOptional(),
  name: z.string(),
  packedCompoundId: z.string().exactOptional(),
  preferedEntity: z.boolean(),
  preferred: z.boolean().exactOptional(),
  version: z.int32().exactOptional(),
})

export type DictionaryEntity = z.infer<typeof DictionaryEntitySchema>

export const DocumentsDTOSchema = z.object({
  projectConfirmationStatus: z.string().exactOptional(),
})

export type DocumentsDTO = z.infer<typeof DocumentsDTOSchema>

export const DownloadDocumentsRequestDTOSchema = z.object({
  ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type DownloadDocumentsRequestDTO = z.infer<typeof DownloadDocumentsRequestDTOSchema>

export const EntityWithNameDTOSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
})

export type EntityWithNameDTO = z.infer<typeof EntityWithNameDTOSchema>

export const ExportRequestDTOSchema = z.object({
  ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type ExportRequestDTO = z.infer<typeof ExportRequestDTOSchema>

export const LanguageCombinationDtoSchema = z.object({
  sourceLanguageId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  targetLanguageId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type LanguageCombinationDto = z.infer<typeof LanguageCombinationDtoSchema>

export const ExternalFileDtoSchema = z.object({
  category: z.string().exactOptional(),
  externalInfo: z.record(z.string(), z.string()).exactOptional(),
  filename: z.string().exactOptional(),
  languageCombinationIds: z.array(LanguageCombinationDtoSchema).exactOptional(),
  languageIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type ExternalFileDto = z.infer<typeof ExternalFileDtoSchema>

export const FileCategorizationDtoSchema = z.object({
  category: z.string().exactOptional(),
  fileId: z.string().exactOptional(),
  languageCombinationIds: z.array(LanguageCombinationDtoSchema).exactOptional(),
  languageIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type FileCategorizationDto = z.infer<typeof FileCategorizationDtoSchema>

export const FileCategorizationsDtoSchema = z.object({
  files: z.array(FileCategorizationDtoSchema).exactOptional(),
})

export type FileCategorizationsDto = z.infer<typeof FileCategorizationsDtoSchema>

export const FileDTOSchema = z.object({
  content: z.string().exactOptional(),
  name: z.string().exactOptional(),
  token: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type FileDTO = z.infer<typeof FileDTOSchema>

export const FileDtoSchema = z.object({ fileId: z.string().exactOptional() })

export type FileDto = z.infer<typeof FileDtoSchema>

export const FileLinkCategorizationDtoSchema = z.object({
  category: z.string().exactOptional(),
  externalInfo: z.record(z.string(), z.string()).exactOptional(),
  filename: z.string().exactOptional(),
  languageCombinationIds: z.array(LanguageCombinationDtoSchema).exactOptional(),
  languageIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  toBeGenerated: z.boolean().exactOptional(),
  url: z.string().exactOptional(),
})

export type FileLinkCategorizationDto = z.infer<typeof FileLinkCategorizationDtoSchema>

export const FileLinkCategorizationsDtoSchema = z.object({
  fileLinks: z.array(FileLinkCategorizationDtoSchema).exactOptional(),
})

export type FileLinkCategorizationsDto = z.infer<typeof FileLinkCategorizationsDtoSchema>

export const FileMetadataDTOSchema = z.object({
  categoryKey: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lastModifiedOn: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type FileMetadataDTO = z.infer<typeof FileMetadataDTOSchema>

export const FileShareStatusDtoSchema = z.object({
  fileId: z.string().exactOptional(),
  message: z.string().exactOptional(),
  successful: z.boolean().exactOptional(),
})

export type FileShareStatusDto = z.infer<typeof FileShareStatusDtoSchema>

export const FileToUploadDtoSchema = z.object({ file: z.file().exactOptional() })

export type FileToUploadDto = z.infer<typeof FileToUploadDtoSchema>

export const FilesArchiveDtoSchema = z.object({ archiveUrl: z.string().exactOptional() })

export type FilesArchiveDto = z.infer<typeof FilesArchiveDtoSchema>

export const FilesDtoSchema = z.object({
  files: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
})

export type FilesDto = z.infer<typeof FilesDtoSchema>

export const FilesShareStatusDtoSchema = z.object({
  statuses: z
    .array(FileShareStatusDtoSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
})

export type FilesShareStatusDto = z.infer<typeof FilesShareStatusDtoSchema>

export const FilterDTOSchema = z.object({ properties: z.array(z.object({})).exactOptional() })

export type FilterDTO = z.infer<typeof FilterDTOSchema>

export const FilterPropertyDTOSchema = z.object({
  name: z.string().exactOptional(),
  settings: z.object({}).exactOptional(),
  settingsPresent: z.boolean().exactOptional(),
  type: z.string().exactOptional(),
})

export type FilterPropertyDTO = z.infer<typeof FilterPropertyDTOSchema>

export const FinanceDTOSchema = z.object({
  ROI: z.number().exactOptional(),
  currencyId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  margin: z.number().exactOptional(),
  payables: z.array(ChargeDTOSchema).exactOptional(),
  profit: z.number().exactOptional(),
  receivables: z.array(ChargeDTOSchema).exactOptional(),
  totalAgreed: z.number().exactOptional(),
  totalCost: z.number().exactOptional(),
})

export type FinanceDTO = z.infer<typeof FinanceDTOSchema>

export const FormDataContentDispositionSchema = z.object({
  creationDate: z.iso.datetime({ offset: true }).exactOptional(),
  fileName: z.string().exactOptional(),
  modificationDate: z.iso.datetime({ offset: true }).exactOptional(),
  name: z.string().exactOptional(),
  parameters: z.record(z.string(), z.string()).exactOptional(),
  readDate: z.iso.datetime({ offset: true }).exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: z.string().exactOptional(),
})

export type FormDataContentDisposition = z.infer<typeof FormDataContentDispositionSchema>

export const FormDataBodyPartSchema = z.object({
  contentDisposition: ContentDispositionSchema.exactOptional(),
  entity: z.object({}).exactOptional(),
  formDataContentDisposition: FormDataContentDispositionSchema.exactOptional(),
  headers: z
    .looseObject({ empty: z.boolean().exactOptional() })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) => ['empty'].includes(key) || z.array(z.string()).safeParse(value).success,
      ),
    )
    .exactOptional(),
  mediaType: z
    .object({
      parameters: z.record(z.string(), z.string()).exactOptional(),
      subtype: z.string().exactOptional(),
      type: z.string().exactOptional(),
      wildcardSubtype: z.boolean().exactOptional(),
      wildcardType: z.boolean().exactOptional(),
    })
    .exactOptional(),
  messageBodyWorkers: MessageBodyWorkersSchema.exactOptional(),
  name: z.string().exactOptional(),
  parameterizedHeaders: z
    .looseObject({ empty: z.boolean().exactOptional() })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) =>
          ['empty'].includes(key) || z.array(ParameterizedHeaderSchema).safeParse(value).success,
      ),
    )
    .exactOptional(),
  parent: MultiPartSchema.exactOptional(),
  providers: z.object({}).exactOptional(),
  simple: z.boolean().exactOptional(),
  value: z.string().exactOptional(),
})

export type FormDataBodyPart = z.infer<typeof FormDataBodyPartSchema>

export const FormDataMultiPartSchema = z.object({
  bodyParts: z.array(BodyPartSchema).exactOptional(),
  contentDisposition: ContentDispositionSchema.exactOptional(),
  entity: z.object({}).exactOptional(),
  fields: z.record(z.string(), z.array(FormDataBodyPartSchema)).exactOptional(),
  headers: z
    .looseObject({ empty: z.boolean().exactOptional() })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) => ['empty'].includes(key) || z.array(z.string()).safeParse(value).success,
      ),
    )
    .exactOptional(),
  mediaType: z
    .object({
      parameters: z.record(z.string(), z.string()).exactOptional(),
      subtype: z.string().exactOptional(),
      type: z.string().exactOptional(),
      wildcardSubtype: z.boolean().exactOptional(),
      wildcardType: z.boolean().exactOptional(),
    })
    .exactOptional(),
  messageBodyWorkers: MessageBodyWorkersSchema.exactOptional(),
  parameterizedHeaders: z
    .looseObject({ empty: z.boolean().exactOptional() })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) =>
          ['empty'].includes(key) || z.array(ParameterizedHeaderSchema).safeParse(value).success,
      ),
    )
    .exactOptional(),
  parent: MultiPartSchema.exactOptional(),
  providers: z.object({}).exactOptional(),
})

export type FormDataMultiPart = z.infer<typeof FormDataMultiPartSchema>

export const ParameterSchema = z.object({
  type: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type Parameter = z.infer<typeof ParameterSchema>

export const GetLicenseResultSchema = z.object({
  clientId: z.string().exactOptional(),
  parameters: z.record(z.string(), ParameterSchema).exactOptional(),
})

export type GetLicenseResult = z.infer<typeof GetLicenseResultSchema>

export const ImportRequestDTOSchema = z.object({ fileToken: z.string().exactOptional() })

export type ImportRequestDTO = z.infer<typeof ImportRequestDTOSchema>

export const ImportResultDTOSchema = z.object({
  currentSystemVersion: z.string().exactOptional(),
  importedReportsNames: z.array(z.string()).exactOptional(),
  invalidReportsNames: z.array(z.string()).exactOptional(),
  targetSystemVersion: z.string().exactOptional(),
})

export type ImportResultDTO = z.infer<typeof ImportResultDTOSchema>

export const IndustriesDTOSchema = z.object({ empty: z.boolean().exactOptional() })

export type IndustriesDTO = z.infer<typeof IndustriesDTOSchema>

export const IndustryDTOSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'should this value be available on the XTRF selection lists' })
      .exactOptional(),
    default: z
      .boolean()
      .meta({ description: 'should this value be set by default in XTRF selection lists' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'internal identifier' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "localised name (formatted in the current user's locale)" })
      .exactOptional(),
    preferred: z
      .boolean()
      .meta({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      })
      .exactOptional(),
  })
  .meta({ description: 'industry related with translation (ie. biotechnology)' })

export type IndustryDTO = z.infer<typeof IndustryDTOSchema>

export const InputFilesDTOSchema = z.object({
  logFiles: z.array(FileDTOSchema).exactOptional(),
  referenceFiles: z.array(FileDTOSchema).exactOptional(),
  terminology: z.array(FileDTOSchema).exactOptional(),
  tm: z.array(FileDTOSchema).exactOptional(),
  workFiles: z.array(FileDTOSchema).exactOptional(),
})

export type InputFilesDTO = z.infer<typeof InputFilesDTOSchema>

export const InvitationStatisticsDTOSchema = z.object({
  alreadyRegisteredPersonsCount: z.int32().exactOptional(),
  invitedPersonsCount: z.int32().exactOptional(),
  providersWithAlreadyRegisteredPersonCount: z.int32().exactOptional(),
  providersWithInvitedPersonCount: z.int32().exactOptional(),
  providersWithoutPersonCount: z.int32().exactOptional(),
})

export type InvitationStatisticsDTO = z.infer<typeof InvitationStatisticsDTOSchema>

export const JobCommunicationDtoSchema = z.object({
  instructionsForAllJobs: z.string().exactOptional(),
  instructionsForJob: z.string().exactOptional(),
  noteFromVendor: z.string().exactOptional(),
})

export type JobCommunicationDto = z.infer<typeof JobCommunicationDtoSchema>

export const JobFilesDTOSchema = z.object({
  inputFiles: z.array(FileDTOSchema).exactOptional(),
  outputFiles: z.array(FileDTOSchema).exactOptional(),
})

export type JobFilesDTO = z.infer<typeof JobFilesDTOSchema>

export const JobDTOSchema = z.object({
  files: JobFilesDTOSchema.exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  idNumber: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type JobDTO = z.infer<typeof JobDTOSchema>

export const JobDatesDtoSchema = z.object({
  actualEndDate: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  actualStartDate: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  deadline: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  startDate: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type JobDatesDto = z.infer<typeof JobDatesDtoSchema>

export const JobDocumentsDtoSchema = z.object({ purchaseOrderStatus: z.string().exactOptional() })

export type JobDocumentsDto = z.infer<typeof JobDocumentsDtoSchema>

export const JobFilesDtoSchema = z.object({
  deliveredInJobFiles: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  sharedReferenceFiles: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  sharedWorkFiles: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
})

export type JobFilesDto = z.infer<typeof JobFilesDtoSchema>

export const JobLanguageCombinationDtoSchema = z.object({
  sourceLanguageId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  specializationId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  targetLanguageId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type JobLanguageCombinationDto = z.infer<typeof JobLanguageCombinationDtoSchema>

export const StepTypeSemanticsDtoSchema = z.object({
  canVerifyFiles: z.boolean().exactOptional(),
  isScripted: z.boolean().exactOptional(),
})

export type StepTypeSemanticsDto = z.infer<typeof StepTypeSemanticsDtoSchema>

export const StepTypeDtoSchema = z.object({
  id: z.string().exactOptional(),
  jobTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  semantics: StepTypeSemanticsDtoSchema.exactOptional(),
})

export type StepTypeDto = z.infer<typeof StepTypeDtoSchema>

export const JobDtoSchema = z.object({
  communication: JobCommunicationDtoSchema.exactOptional(),
  dates: JobDatesDtoSchema.exactOptional(),
  documents: JobDocumentsDtoSchema.exactOptional(),
  files: JobFilesDtoSchema.exactOptional(),
  id: z.string().exactOptional(),
  idNumber: z.string().exactOptional(),
  languages: z.array(JobLanguageCombinationDtoSchema).exactOptional(),
  name: z.string().exactOptional(),
  status: z.string().exactOptional(),
  stepNumber: z.int32().exactOptional(),
  stepType: StepTypeDtoSchema.exactOptional(),
  vendorId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  vendorPriceProfileId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type JobDto = z.infer<typeof JobDtoSchema>

export const JobStatusDTOSchema = z.object({
  externalId: z.string().exactOptional(),
  status: z.string().exactOptional(),
})

export type JobStatusDTO = z.infer<typeof JobStatusDTOSchema>

export const JobTypeDTOSchema = z.object({
  active: z
    .boolean()
    .meta({ description: 'should this value be available on the XTRF selection lists' })
    .exactOptional(),
  calculationUnitIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  default: z
    .boolean()
    .meta({ description: 'should this value be set by default in XTRF selection lists' })
    .exactOptional(),
  filesNeeded: z.boolean().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'internal identifier' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: "localised name (formatted in the current user's locale)" })
    .exactOptional(),
  preferred: z
    .boolean()
    .meta({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    })
    .exactOptional(),
  providedByClient: z.boolean().exactOptional(),
  relationToLanguage: z
    .enum([
      'LANGUAGE_COMBINATION_RELATED',
      'SOURCE_LANGUAGE_RELATED_ONLY',
      'TARGET_LANGUAGE_RELATED_ONLY',
      'LANGUAGE_INDEPENDENT',
    ])
    .exactOptional(),
  vendorProductivity: z.number().exactOptional(),
  vendorProductivityCalculationUnitId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type JobTypeDTO = z.infer<typeof JobTypeDTOSchema>

export const LanguageCombinationDTOSchema = z.object({
  sourceLanguageId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  specializationId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  targetLanguageId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type LanguageCombinationDTO = z.infer<typeof LanguageCombinationDTOSchema>

export const LanguageDTOSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'should this value be available on the XTRF selection lists' })
      .exactOptional(),
    default: z
      .boolean()
      .meta({ description: 'should this value be set by default in XTRF selection lists' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'internal identifier' })
      .exactOptional(),
    iso6391: z
      .string()
      .meta({
        description:
          '<a href="http://en.wikipedia.org/wiki/List_of_ISO_639-1_codes">ISO 639-1 code</a>',
      })
      .exactOptional(),
    iso6392: z
      .string()
      .meta({
        description:
          '<a href="http://en.wikipedia.org/wiki/List_of_ISO_639-2_codes">ISO 639-2 code</a>',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "localised name (formatted in the current user's locale)" })
      .exactOptional(),
    preferred: z
      .boolean()
      .meta({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      })
      .exactOptional(),
    symbol: z.string().meta({ description: 'specific symbol or abbreviation' }).exactOptional(),
  })
  .meta({ description: 'language (ie. Polish)' })

export type LanguageDTO = z.infer<typeof LanguageDTOSchema>

export const LanguageRelationDtoSchema = z.object({
  languageCombinations: z.array(LanguageCombinationDtoSchema).exactOptional(),
  languages: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
})

export type LanguageRelationDto = z.infer<typeof LanguageRelationDtoSchema>

export const LanguageSpecializationDTOSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'should this value be available on the XTRF selection lists' })
      .exactOptional(),
    default: z
      .boolean()
      .meta({ description: 'should this value be set by default in XTRF selection lists' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'internal identifier' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "localised name (formatted in the current user's locale)" })
      .exactOptional(),
    preferred: z
      .boolean()
      .meta({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      })
      .exactOptional(),
  })
  .meta({ description: 'language specialization (ie. railways)' })

export type LanguageSpecializationDTO = z.infer<typeof LanguageSpecializationDTOSchema>

export const LastModificationDTOSchema = z.object({
  date: z.string().exactOptional(),
  modifier: z.string().exactOptional(),
})

export type LastModificationDTO = z.infer<typeof LastModificationDTOSchema>

export const LeadSourceDTOSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'should this value be available on the XTRF selection lists' })
      .exactOptional(),
    availableForCustomer: z
      .boolean()
      .meta({ description: 'should be available for customer' })
      .exactOptional(),
    availableForProvider: z
      .boolean()
      .meta({ description: 'should be available for provider' })
      .exactOptional(),
    default: z
      .boolean()
      .meta({ description: 'should this value be set by default in XTRF selection lists' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'internal identifier' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "localised name (formatted in the current user's locale)" })
      .exactOptional(),
    preferred: z
      .boolean()
      .meta({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      })
      .exactOptional(),
  })
  .meta({ description: 'origin of a customer (ie. recomendation from another customer)' })

export type LeadSourceDTO = z.infer<typeof LeadSourceDTOSchema>

export const LocalSettingsDTOSchema = z.object({
  maxLinesInRow: z.int32().exactOptional(),
  maxRows: z.int32().exactOptional(),
})

export type LocalSettingsDTO = z.infer<typeof LocalSettingsDTOSchema>

export const LongDTOSchema = z.object({
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type LongDTO = z.infer<typeof LongDTOSchema>

export const MacroRequestDTOSchema = z.object({
  async: z
    .boolean()
    .meta({
      description:
        'indicates whether the macro should be executed asynchronously or synchronously (default: false)',
    })
    .exactOptional(),
  ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'list of internal identifiers of elements to be processed by the macro, can be empty for certain macros',
        }),
    )
    .meta({
      description:
        'list of internal identifiers of elements to be processed by the macro, can be empty for certain macros',
    })
    .exactOptional(),
  params: z
    .record(
      z.string(),
      z
        .object({})
        .meta({
          description:
            'map of custom key-value pairs that can optionally parametrize the macro execution',
        }),
    )
    .meta({
      description:
        'map of custom key-value pairs that can optionally parametrize the macro execution',
    })
    .exactOptional(),
})

export type MacroRequestDTO = z.infer<typeof MacroRequestDTOSchema>

export const PersonDepartmentDTOSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'should this value be available on the XTRF selection lists' })
      .exactOptional(),
    default: z
      .boolean()
      .meta({ description: 'should this value be set by default in XTRF selection lists' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'internal identifier' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "localised name (formatted in the current user's locale)" })
      .exactOptional(),
    preferred: z
      .boolean()
      .meta({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      })
      .exactOptional(),
  })
  .meta({ description: "person's department (ie. human resources)" })

export type PersonDepartmentDTO = z.infer<typeof PersonDepartmentDTOSchema>

export const PersonPositionDTOSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'should this value be available on the XTRF selection lists' })
      .exactOptional(),
    default: z
      .boolean()
      .meta({ description: 'should this value be set by default in XTRF selection lists' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'internal identifier' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "localised name (formatted in the current user's locale)" })
      .exactOptional(),
    preferred: z
      .boolean()
      .meta({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      })
      .exactOptional(),
  })
  .meta({ description: "person's position (ie. proofreader)" })

export type PersonPositionDTO = z.infer<typeof PersonPositionDTOSchema>

export const ProvinceDTOSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'should this value be available on the XTRF selection lists' })
      .exactOptional(),
    countryId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "country's identifier" })
      .exactOptional(),
    default: z
      .boolean()
      .meta({ description: 'should this value be set by default in XTRF selection lists' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'internal identifier' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "localised name (formatted in the current user's locale)" })
      .exactOptional(),
    preferred: z
      .boolean()
      .meta({
        description:
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
      })
      .exactOptional(),
  })
  .meta({ description: 'territorial unit within a country (ie. Nebraska)' })

export type ProvinceDTO = z.infer<typeof ProvinceDTOSchema>

export const ManyValuesPerTypeDTOSchema = z.object({
  calculationUnit: z.array(CalculationUnitDTOSchema).exactOptional(),
  category: z.array(CategoryDTOSchema).exactOptional(),
  country: z.array(CountryDTOSchema).exactOptional(),
  currency: z.array(CurrencyDTOSchema).exactOptional(),
  industry: z.array(IndustryDTOSchema).exactOptional(),
  jobType: z.array(JobTypeDTOSchema).exactOptional(),
  language: z.array(LanguageDTOSchema).exactOptional(),
  leadSource: z.array(LeadSourceDTOSchema).exactOptional(),
  personDepartment: z.array(PersonDepartmentDTOSchema).exactOptional(),
  personPosition: z.array(PersonPositionDTOSchema).exactOptional(),
  province: z.array(ProvinceDTOSchema).exactOptional(),
  specialization: z.array(LanguageSpecializationDTOSchema).exactOptional(),
})

export type ManyValuesPerTypeDTO = z.infer<typeof ManyValuesPerTypeDTOSchema>

export const OrderDTOSchema = z.object({
  column: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type OrderDTO = z.infer<typeof OrderDTOSchema>

export const PayableCreateDTOSchema = z.object({
  calculationUnitId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  catLogFile: FileDTOSchema.exactOptional(),
  currencyId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  ignoreMinimumCharge: z.boolean().exactOptional(),
  invoiceId: z.string().exactOptional(),
  jobId: z.object({}).exactOptional(),
  jobTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  languageCombination: ChargeLanguageCombinationDTOSchema.exactOptional(),
  languageCombinationIdNumber: z.string().exactOptional(),
  minimumCharge: z.number().exactOptional(),
  quantity: z.number().exactOptional(),
  rate: z.number().exactOptional(),
  rateOrigin: z
    .enum(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED'])
    .exactOptional(),
  total: z.number().exactOptional(),
  type: z.enum(['SIMPLE', 'CAT']).exactOptional(),
})

export type PayableCreateDTO = z.infer<typeof PayableCreateDTOSchema>

export const PayableDTOSchema = z.object({
  calculationUnitId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  currencyId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  ignoreMinimumCharge: z.boolean().exactOptional(),
  invoiceId: z.string().exactOptional(),
  jobId: z.object({}).exactOptional(),
  jobTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  languageCombination: ChargeLanguageCombinationDTOSchema.exactOptional(),
  languageCombinationIdNumber: z.string().exactOptional(),
  minimumCharge: z.number().exactOptional(),
  quantity: z.number().exactOptional(),
  rate: z.number().exactOptional(),
  rateOrigin: z
    .enum(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED'])
    .exactOptional(),
  total: z.number().exactOptional(),
  type: z.enum(['SIMPLE', 'CAT']).exactOptional(),
})

export type PayableDTO = z.infer<typeof PayableDTOSchema>

export const PaymentDTOSchema = z.object({
  amount: z.number().exactOptional(),
  notes: z.string().exactOptional(),
  paymentDate: TimeDTOSchema.exactOptional(),
  paymentMethodId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PaymentDTO = z.infer<typeof PaymentDTOSchema>

export const PeopleDTOSchema = z.object({
  projectManagerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PeopleDTO = z.infer<typeof PeopleDTOSchema>

export const PermissionsDTOSchema = z.object({
  sharedGroups: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
})

export type PermissionsDTO = z.infer<typeof PermissionsDTOSchema>

export const PreferredRequestDTOSchema = z.object({ preferred: z.boolean().exactOptional() })

export type PreferredRequestDTO = z.infer<typeof PreferredRequestDTOSchema>

export const ProjectCreateDTOSchema = z.object({
  clientId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  externalId: z.string().exactOptional(),
  name: z.string().exactOptional(),
  serviceId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ProjectCreateDTO = z.infer<typeof ProjectCreateDTOSchema>

export const ProjectDTOv1Schema = z.object({
  categoriesIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  contactPersonId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  contacts: ContactsDTOSchema.exactOptional(),
  customFields: z
    .object({
      customFields: z.array(CustomFieldDTOSchema).exactOptional(),
      empty: z.boolean().exactOptional(),
    })
    .exactOptional(),
  customerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  dates: ProjectDatesDTOSchema.exactOptional(),
  finance: FinanceDTOSchema.exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  idNumber: z.string().exactOptional(),
  instructions: InstructionsDTOSchema.exactOptional(),
  isClassicProject: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  projectId: z.string().exactOptional(),
  projectManagerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  specializationId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  status: z.enum(['REQUESTED_PROJECT', 'OPENED', 'CLOSED', 'CANCELLED', 'CLAIM']).exactOptional(),
  tasks: z.array(TaskDTOSchema).exactOptional(),
})

export type ProjectDTOv1 = z.infer<typeof ProjectDTOv1Schema>

export const ProjectLanguagesDTOSchema = z.object({
  languageCombinations: z.array(LanguageCombinationDTOSchema).exactOptional(),
  sourceLanguageId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  specializationId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  targetLanguageIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type ProjectLanguagesDTO = z.infer<typeof ProjectLanguagesDTOSchema>

export const VolumeDTOSchema = z.object({
  unitId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  value: z.number().exactOptional(),
})

export type VolumeDTO = z.infer<typeof VolumeDTOSchema>

export const ProjectDTOv2Schema = z.object({
  budgetCode: z.string().exactOptional(),
  categoryIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  clientDeadline: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  clientId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  clientNotes: z.string().exactOptional(),
  clientReferenceNumber: z.string().exactOptional(),
  documents: DocumentsDTOSchema.exactOptional(),
  id: z.string().exactOptional(),
  instructionsForAllJobs: z.string().exactOptional(),
  internalNotes: z.string().exactOptional(),
  isClassicProject: z.boolean().exactOptional(),
  languages: ProjectLanguagesDTOSchema.exactOptional(),
  name: z.string().exactOptional(),
  orderedOn: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  origin: z.string().exactOptional(),
  people: PeopleDTOSchema.exactOptional(),
  projectId: z.string().exactOptional(),
  projectIdNumber: z.string().exactOptional(),
  quoteIdNumber: z.string().exactOptional(),
  serviceId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  status: z.string().exactOptional(),
  volume: VolumeDTOSchema.exactOptional(),
})

export type ProjectDTOv2 = z.infer<typeof ProjectDTOv2Schema>

export const ProjectFileAddedByDtoSchema = z.object({
  userType: z.string().exactOptional(),
  vendorId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ProjectFileAddedByDto = z.infer<typeof ProjectFileAddedByDtoSchema>

export const RemoteCATToolReferencesDtoSchema = z.object({
  catResourceId: z.string().exactOptional(),
  catToolDocumentId: z.string().exactOptional(),
  editorUrl: z.string().exactOptional(),
})

export type RemoteCATToolReferencesDto = z.infer<typeof RemoteCATToolReferencesDtoSchema>

export const ProjectFileDtoSchema = z.object({
  addedBy: ProjectFileAddedByDtoSchema.exactOptional(),
  addedInJob: z.string().exactOptional(),
  addedInLastStep: z.boolean().exactOptional(),
  addedInStep: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  categoryKey: z.string().exactOptional(),
  id: z.string().exactOptional(),
  isAccepted: z.boolean().exactOptional(),
  isLink: z.boolean().exactOptional(),
  isRemote: z.boolean().exactOptional(),
  languageRelation: LanguageRelationDtoSchema.exactOptional(),
  lastModifiedOn: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  remoteCATToolReferences: RemoteCATToolReferencesDtoSchema.exactOptional(),
  sharedWithJobs: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  url: z.string().exactOptional(),
})

export type ProjectFileDto = z.infer<typeof ProjectFileDtoSchema>

export const ProjectStatusDTOSchema = z.object({ status: z.string().exactOptional() })

export type ProjectStatusDTO = z.infer<typeof ProjectStatusDTOSchema>

export const ProviderPersonDTOSchema = z.object({
  active: z.boolean().exactOptional(),
  contact: PersonContactDTOSchema.exactOptional(),
  customFields: z
    .object({
      customFields: z.array(CustomFieldDTOSchema).exactOptional(),
      empty: z.boolean().exactOptional(),
    })
    .exactOptional(),
  gender: z.enum(['FEMALE', 'MALE']).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lastName: z.string().exactOptional(),
  motherTonguesIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  name: z.string().exactOptional(),
  positionId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  providerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ProviderPersonDTO = z.infer<typeof ProviderPersonDTOSchema>

export const ProviderDTOSchema = z.object({
  billingAddress: AddressDTOSchema.exactOptional(),
  branchId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  competencies: CompetenciesDTOSchema.exactOptional(),
  contact: ContactDTOSchema.exactOptional(),
  correspondenceAddress: AddressDTOSchema.exactOptional(),
  customFields: z
    .object({
      customFields: z.array(CustomFieldDTOSchema).exactOptional(),
      empty: z.boolean().exactOptional(),
    })
    .exactOptional(),
  fullName: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  idNumber: z.string().exactOptional(),
  leadSourceId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  notes: z.string().exactOptional(),
  persons: z.array(ProviderPersonDTOSchema).exactOptional(),
  status: z
    .enum([
      'ACTIVE',
      'INACTIVE',
      'WAITING_FOR_APPROVAL',
      'REJECTED',
      'TOO_EXPENSIVE',
      'INCOMPLETE_DATA',
      'POTENTIAL',
      'NOT_CONFIRMED',
    ])
    .exactOptional(),
})

export type ProviderDTO = z.infer<typeof ProviderDTOSchema>

export const ProviderInvoiceCreateDTOSchema = z.object({
  jobsIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type ProviderInvoiceCreateDTO = z.infer<typeof ProviderInvoiceCreateDTOSchema>

export const ProviderInvoiceCreateResultDTOSchema = z.object({
  invoiceUrl: z.string().exactOptional(),
  invoicesIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type ProviderInvoiceCreateResultDTO = z.infer<typeof ProviderInvoiceCreateResultDTOSchema>

export const ProviderInvoiceDatesDTOSchema = z.object({
  draftDate: TimeDTOSchema.exactOptional(),
  finalDate: TimeDTOSchema.exactOptional(),
  invoiceUploadedDate: TimeDTOSchema.exactOptional(),
  paymentDueDate: TimeDTOSchema.exactOptional(),
})

export type ProviderInvoiceDatesDTO = z.infer<typeof ProviderInvoiceDatesDTOSchema>

export const ProviderInvoiceDTOSchema = z.object({
  currencyId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  dates: ProviderInvoiceDatesDTOSchema.exactOptional(),
  draftNumber: z.string().exactOptional(),
  finalNumber: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  internalNumber: z.string().exactOptional(),
  jobsNetValue: z.number().exactOptional(),
  notesFromProvider: z.string().exactOptional(),
  paymentStatus: z
    .enum(['NOT_PAID', 'FULLY_PAID', 'IRRECOVERABLE', 'PARTIALLY_PAID'])
    .exactOptional(),
  providerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  status: z.enum(['POSTPONED', 'TO_BE_SENT', 'SENT', 'CONFIRMED', 'BILL_CREATED']).exactOptional(),
  totalGross: z.number().exactOptional(),
  totalGrossInWords: z.string().exactOptional(),
  totalNetto: z.number().exactOptional(),
})

export type ProviderInvoiceDTO = z.infer<typeof ProviderInvoiceDTOSchema>

export const QuoteCreateDTOSchema = z.object({
  clientId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  opportunityOfferId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  serviceId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type QuoteCreateDTO = z.infer<typeof QuoteCreateDTOSchema>

export const QuoteDatesDTOSchema = z.object({
  createdOn: TimeDTOSchema.exactOptional(),
  deadline: TimeDTOSchema.exactOptional(),
  offerExpiry: TimeDTOSchema.exactOptional(),
  startDate: TimeDTOSchema.exactOptional(),
})

export type QuoteDatesDTO = z.infer<typeof QuoteDatesDTOSchema>

export const QuoteDTOv1Schema = z.object({
  automaticallyAcceptSentQuote: z.boolean().exactOptional(),
  categoriesIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  contactPersonId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  customFields: z
    .object({
      customFields: z.array(CustomFieldDTOSchema).exactOptional(),
      empty: z.boolean().exactOptional(),
    })
    .exactOptional(),
  customerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  dates: QuoteDatesDTOSchema.exactOptional(),
  finance: FinanceDTOSchema.exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  idNumber: z.string().exactOptional(),
  instructions: InstructionsDTOSchema.exactOptional(),
  isClassicQuote: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  quoteId: z.string().exactOptional(),
  salesPersonId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  status: z.string().exactOptional(),
  tasks: z.array(TaskDTOSchema).exactOptional(),
})

export type QuoteDTOv1 = z.infer<typeof QuoteDTOv1Schema>

export const QuoteDTOv2Schema = z.object({
  budgetCode: z.string().exactOptional(),
  businessDays: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  categoryIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  clientDeadline: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  clientId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  clientNotes: z.string().exactOptional(),
  clientReferenceNumber: z.string().exactOptional(),
  createdOn: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  documents: DocumentsDTOSchema.exactOptional(),
  expectedDeliveryDate: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z.string().exactOptional(),
  instructionsForAllJobs: z.string().exactOptional(),
  internalNotes: z.string().exactOptional(),
  isClassicQuote: z.boolean().exactOptional(),
  languages: ProjectLanguagesDTOSchema.exactOptional(),
  name: z.string().exactOptional(),
  origin: z.string().exactOptional(),
  people: PeopleDTOSchema.exactOptional(),
  quoteExpiry: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  quoteId: z.string().exactOptional(),
  quoteIdNumber: z.string().exactOptional(),
  serviceId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  status: z.string().exactOptional(),
  volume: VolumeDTOSchema.exactOptional(),
})

export type QuoteDTOv2 = z.infer<typeof QuoteDTOv2Schema>

export const ReceivableCreateDTOSchema = z.object({
  calculationUnitId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  catLogFile: FileDTOSchema.exactOptional(),
  currencyId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  ignoreMinimumCharge: z.boolean().exactOptional(),
  invoiceId: z.string().exactOptional(),
  jobTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  languageCombination: ChargeLanguageCombinationDTOSchema.exactOptional(),
  languageCombinationIdNumber: z.string().exactOptional(),
  minimumCharge: z.number().exactOptional(),
  quantity: z.number().exactOptional(),
  rate: z.number().exactOptional(),
  rateOrigin: z
    .enum(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED'])
    .exactOptional(),
  taskId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  total: z.number().exactOptional(),
  type: z.enum(['SIMPLE', 'CAT']).exactOptional(),
})

export type ReceivableCreateDTO = z.infer<typeof ReceivableCreateDTOSchema>

export const ReceivableDTOSchema = z.object({
  calculationUnitId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  currencyId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  ignoreMinimumCharge: z.boolean().exactOptional(),
  invoiceId: z.string().exactOptional(),
  jobTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  languageCombination: ChargeLanguageCombinationDTOSchema.exactOptional(),
  languageCombinationIdNumber: z.string().exactOptional(),
  minimumCharge: z.number().exactOptional(),
  quantity: z.number().exactOptional(),
  rate: z.number().exactOptional(),
  rateOrigin: z
    .enum(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED'])
    .exactOptional(),
  taskId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  total: z.number().exactOptional(),
  type: z.enum(['SIMPLE', 'CAT']).exactOptional(),
})

export type ReceivableDTO = z.infer<typeof ReceivableDTOSchema>

export const ReportResultDTOSchema = z.object({ url: z.string().exactOptional() })

export type ReportResultDTO = z.infer<typeof ReportResultDTOSchema>

export const SendRemindersRequestDTOSchema = z.object({
  ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type SendRemindersRequestDTO = z.infer<typeof SendRemindersRequestDTOSchema>

export const SendRemindersResponseDTOSchema = z.object({
  numberOfSentEmails: z.int32().exactOptional(),
})

export type SendRemindersResponseDTO = z.infer<typeof SendRemindersResponseDTOSchema>

export const ServiceDTOSchema = z.object({
  active: z
    .boolean()
    .meta({ description: 'should this value be available on the XTRF selection lists' })
    .exactOptional(),
  default: z
    .boolean()
    .meta({ description: 'should this value be set by default in XTRF selection lists' })
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'internal identifier' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: "localised name (formatted in the current user's locale)" })
    .exactOptional(),
  preferred: z
    .boolean()
    .meta({
      description:
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
    })
    .exactOptional(),
})

export type ServiceDTO = z.infer<typeof ServiceDTOSchema>

export const SettingsDTOSchema = z.object({
  local: LocalSettingsDTOSchema.exactOptional(),
  name: z.string().exactOptional(),
})

export type SettingsDTO = z.infer<typeof SettingsDTOSchema>

export const SmartContactsDTOSchema = z.object({
  additionalIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  primaryId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type SmartContactsDTO = z.infer<typeof SmartContactsDTOSchema>

export const SmartCustomFieldDTOSchema = z.object({ value: z.object({}).exactOptional() })

export type SmartCustomFieldDTO = z.infer<typeof SmartCustomFieldDTOSchema>

export const SourceLanguageDTOSchema = z.object({
  sourceLanguageId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type SourceLanguageDTO = z.infer<typeof SourceLanguageDTOSchema>

export const SpecializationDTOSchema = z.object({
  specializationId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type SpecializationDTO = z.infer<typeof SpecializationDTOSchema>

export const StatusRequestDTOSchema = z.object({
  status: z.enum(['POSTPONED', 'TO_BE_SENT', 'SENT', 'CONFIRMED', 'BILL_CREATED']).exactOptional(),
})

export type StatusRequestDTO = z.infer<typeof StatusRequestDTOSchema>

export const StringDTOSchema = z.object({ value: z.string().exactOptional() })

export type StringDTO = z.infer<typeof StringDTOSchema>

export const SubscriptionDTOSchema = z.object({
  embed: z
    .string()
    .meta({ description: 'additional fields which should be embedded in the event' })
    .exactOptional(),
  event: z.string().meta({ description: 'event to which you want to subscribe' }).exactOptional(),
  filter: z
    .string()
    .meta({ description: "filter expression in the form 'attribute=value'" })
    .exactOptional(),
  url: z
    .string()
    .meta({ description: 'url that will be invoked by XTRF on event' })
    .exactOptional(),
})

export type SubscriptionDTO = z.infer<typeof SubscriptionDTOSchema>

export const TargetLanguagesDTOSchema = z.object({
  targetLanguageIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type TargetLanguagesDTO = z.infer<typeof TargetLanguagesDTOSchema>

export const TaskCreateDTOSchema = z.object({
  clientTaskPONumber: z.string().meta({ description: 'client task PO number' }).exactOptional(),
  dates: ProjectDatesDTOSchema.exactOptional(),
  files: z.array(TaskFileDTOSchema).meta({ description: 'files' }).exactOptional(),
  instructions: InstructionsDTOSchema.exactOptional(),
  languageCombination: CommonLanguageCombinationDTOSchema.exactOptional(),
  name: z.string().meta({ description: 'name' }).exactOptional(),
  people: ClassicPeopleDTOSchema.exactOptional(),
  specializationId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'specialization' })
    .exactOptional(),
  workflowId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'workflow' })
    .exactOptional(),
})

export type TaskCreateDTO = z.infer<typeof TaskCreateDTOSchema>

export const TaskFilesDTOSchema = z.object({
  bundles: z.record(z.string(), z.array(FileDTOSchema)).exactOptional(),
  inputFiles: InputFilesDTOSchema.exactOptional(),
  jobs: z.array(JobDTOSchema).exactOptional(),
  outputFiles: z.array(FileDTOSchema).exactOptional(),
})

export type TaskFilesDTO = z.infer<typeof TaskFilesDTOSchema>

export const TaskProgressDTOSchema = z.object({
  phase: z.string().exactOptional(),
  status: z.string().exactOptional(),
})

export type TaskProgressDTO = z.infer<typeof TaskProgressDTOSchema>

export const TimeZoneDTOSchema = z.object({
  displayName: z.string().exactOptional(),
  id: z.string().exactOptional(),
  offset: z.int32().exactOptional(),
})

export type TimeZoneDTO = z.infer<typeof TimeZoneDTOSchema>

export const UrlResultDTOSchema = z.object({ url: z.string().exactOptional() })

export type UrlResultDTO = z.infer<typeof UrlResultDTOSchema>

export const UserDTOSchema = z.object({
  customFields: z
    .object({
      customFields: z.array(CustomFieldDTOSchema).exactOptional(),
      empty: z.boolean().exactOptional(),
    })
    .exactOptional(),
  email: z.string().exactOptional(),
  firstName: z.string().exactOptional(),
  gender: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lastName: z.string().exactOptional(),
  login: z.string().exactOptional(),
  mobilePhone: z.string().exactOptional(),
  phone: z.string().exactOptional(),
  positionName: z.string().exactOptional(),
  timeZoneId: z.string().exactOptional(),
  userGroupName: z.string().exactOptional(),
})

export type UserDTO = z.infer<typeof UserDTOSchema>

export const VendorPriceProfileDTOSchema = z.object({
  vendorPriceProfileId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type VendorPriceProfileDTO = z.infer<typeof VendorPriceProfileDTOSchema>

export const ViewBriefDTOSchema = z.object({
  access: AccessDTOSchema.exactOptional(),
  current: z.boolean().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lastModification: LastModificationDTOSchema.exactOptional(),
  mine: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  owner: z.string().exactOptional(),
})

export type ViewBriefDTO = z.infer<typeof ViewBriefDTOSchema>

export const ViewDTOSchema = z.object({
  columns: z.array(ColumnDTOSchema).exactOptional(),
  order: OrderDTOSchema.exactOptional(),
  permissions: PermissionsDTOSchema.exactOptional(),
  settings: SettingsDTOSchema.exactOptional(),
})

export type ViewDTO = z.infer<typeof ViewDTOSchema>

export const ViewDetailsDTOSchema = z.object({
  access: AccessDTOSchema.exactOptional(),
  actions: z.array(ActionDTOSchema).exactOptional(),
  filter: FilterDTOSchema.exactOptional(),
  view: ViewDTOSchema.exactOptional(),
  viewId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ViewDetailsDTO = z.infer<typeof ViewDetailsDTOSchema>

export const ViewWithIdDTOSchema = z.object({
  columns: z.array(ColumnDTOSchema).exactOptional(),
  order: OrderDTOSchema.exactOptional(),
  permissions: PermissionsDTOSchema.exactOptional(),
  settings: SettingsDTOSchema.exactOptional(),
  viewId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ViewWithIdDTO = z.infer<typeof ViewWithIdDTOSchema>

export const ViewsBriefDTOSchema = z.object({
  access: AccessDTOSchema.exactOptional(),
  list: z.array(ViewBriefDTOSchema).exactOptional(),
})

export type ViewsBriefDTO = z.infer<typeof ViewsBriefDTOSchema>

export const XAUTHACCESSTOKENSecurityScheme = {
  in: 'header',
  name: 'X-AUTH-ACCESS-TOKEN',
  type: 'apiKey',
}

export const getAccountingCustomersInvoicesHandler = defineHandler({
  query: z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
})

export const postAccountingCustomersInvoicesHandler = defineHandler({})

export const postAccountingCustomersInvoicesDocumentsHandler = defineHandler({})

export const getAccountingCustomersInvoicesIdsHandler = defineHandler({
  query: z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
})

export const postAccountingCustomersInvoicesSendRemindersHandler = defineHandler({})

export const getAccountingCustomersInvoicesInvoiceIdHandler = defineHandler({
  param: z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ embed: z.string().exactOptional() }),
})

export const deleteAccountingCustomersInvoicesInvoiceIdHandler = defineHandler({
  param: z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getAccountingCustomersInvoicesInvoiceIdDatesHandler = defineHandler({
  param: z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getAccountingCustomersInvoicesInvoiceIdDocumentHandler = defineHandler({
  param: z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) }),
})

export const postAccountingCustomersInvoicesInvoiceIdDuplicateHandler = defineHandler({
  param: z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) }),
})

export const postAccountingCustomersInvoicesInvoiceIdDuplicateProFormaHandler = defineHandler({
  param: z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getAccountingCustomersInvoicesInvoiceIdPaymentTermsHandler = defineHandler({
  param: z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getAccountingCustomersInvoicesInvoiceIdPaymentsHandler = defineHandler({
  param: z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) }),
})

export const postAccountingCustomersInvoicesInvoiceIdPaymentsHandler = defineHandler({
  param: z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) }),
})

export const postAccountingCustomersInvoicesInvoiceIdSendReminderHandler = defineHandler({
  param: z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) }),
})

export const deleteAccountingCustomersPaymentsPaymentIdHandler = defineHandler({
  param: z.object({ paymentId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getAccountingProvidersInvoicesHandler = defineHandler({
  query: z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
})

export const postAccountingProvidersInvoicesHandler = defineHandler({
  json: ProviderInvoiceCreateDTOSchema,
})

export const getAccountingProvidersInvoicesIdsHandler = defineHandler({
  query: z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
})

export const getAccountingProvidersInvoicesInvoiceIdHandler = defineHandler({
  param: z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) }),
})

export const deleteAccountingProvidersInvoicesInvoiceIdHandler = defineHandler({
  param: z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getAccountingProvidersInvoicesInvoiceIdDocumentHandler = defineHandler({
  param: z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getAccountingProvidersInvoicesInvoiceIdPaymentsHandler = defineHandler({
  param: z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) }),
})

export const postAccountingProvidersInvoicesInvoiceIdPaymentsHandler = defineHandler({
  param: z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) }),
})

export const postAccountingProvidersInvoicesInvoiceIdSendHandler = defineHandler({
  param: z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) }),
})

export const postAccountingProvidersInvoicesInvoiceIdStatusHandler = defineHandler({
  param: z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) }),
  json: StatusRequestDTOSchema,
})

export const deleteAccountingProvidersPaymentsPaymentIdHandler = defineHandler({
  param: z.object({ paymentId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getBrowserHandler = defineHandler({
  query: z.object({
    viewId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    additionalOrder: z.string().exactOptional(),
    useDeferredColumns: z.string().exactOptional(),
    maxRows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
  }),
})

export const getBrowserCsvHandler = defineHandler({
  query: z.object({
    viewId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    separator: z.string().exactOptional(),
    secondarySeparator: z.string().exactOptional(),
    additionalOrder: z.string().exactOptional(),
  }),
})

export const getBrowserViewsDetailsForClassNameHandler = defineHandler({
  param: z.object({ className: z.string() }),
  query: z.object({ placeName: z.string().default('default').exactOptional() }),
})

export const getBrowserViewsDetailsForClassNameViewIdHandler = defineHandler({
  param: z.object({ className: z.string(), viewId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ placeName: z.string().default('default').exactOptional() }),
})

export const postBrowserViewsDetailsForClassNameViewIdHandler = defineHandler({
  param: z.object({ className: z.string(), viewId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    'place name (denotes specific place in system with the table)': z
      .string()
      .default('default')
      .exactOptional(),
  }),
})

export const getBrowserViewsForClassNameHandler = defineHandler({
  param: z.object({ className: z.string() }),
  query: z.object({ placeName: z.string().default('default').exactOptional() }),
})

export const postBrowserViewsForClassNameHandler = defineHandler({
  param: z.object({ className: z.string() }),
})

export const getBrowserViewsViewIdHandler = defineHandler({
  param: z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putBrowserViewsViewIdHandler = defineHandler({
  param: z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }),
})

export const deleteBrowserViewsViewIdHandler = defineHandler({
  param: z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getBrowserViewsViewIdColumnsHandler = defineHandler({
  param: z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putBrowserViewsViewIdColumnsHandler = defineHandler({
  param: z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }),
})

export const deleteBrowserViewsViewIdColumnsColumnNameHandler = defineHandler({
  param: z.object({ viewId: z.coerce.bigint().pipe(z.int64()), columnName: z.string() }),
})

export const getBrowserViewsViewIdColumnsColumnNameSettingsHandler = defineHandler({
  param: z.object({ viewId: z.coerce.bigint().pipe(z.int64()), columnName: z.string() }),
})

export const putBrowserViewsViewIdColumnsColumnNameSettingsHandler = defineHandler({
  param: z.object({ viewId: z.coerce.bigint().pipe(z.int64()), columnName: z.string() }),
  json: z.object({}),
})

export const getBrowserViewsViewIdFilterHandler = defineHandler({
  param: z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putBrowserViewsViewIdFilterHandler = defineHandler({
  param: z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putBrowserViewsViewIdFilterFilterPropertyHandler = defineHandler({
  param: z.object({ viewId: z.coerce.bigint().pipe(z.int64()), filterProperty: z.string() }),
  json: FilterPropertyDTOSchema,
})

export const getBrowserViewsViewIdOrderHandler = defineHandler({
  param: z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putBrowserViewsViewIdOrderHandler = defineHandler({
  param: z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getBrowserViewsViewIdPermissionsHandler = defineHandler({
  param: z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putBrowserViewsViewIdPermissionsHandler = defineHandler({
  param: z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }),
  json: PermissionsDTOSchema,
})

export const getBrowserViewsViewIdSettingsHandler = defineHandler({
  param: z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putBrowserViewsViewIdSettingsHandler = defineHandler({
  param: z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }),
  json: SettingsDTOSchema,
})

export const getBrowserViewsViewIdSettingsLocalHandler = defineHandler({
  param: z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putBrowserViewsViewIdSettingsLocalHandler = defineHandler({
  param: z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }),
  json: LocalSettingsDTOSchema,
})

export const getCustomersHandler = defineHandler({
  query: z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
})

export const postCustomersHandler = defineHandler({ json: CustomerDTOSchema })

export const getCustomersIdsHandler = defineHandler({
  query: z.object({
    updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    nameEquals: z.string().exactOptional(),
    emailEquals: z.string().exactOptional(),
  }),
})

export const postCustomersPersonsHandler = defineHandler({})

export const postCustomersPersonsAccessTokenHandler = defineHandler({})

export const getCustomersPersonsIdsHandler = defineHandler({
  query: z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
})

export const getCustomersPersonsPersonIdHandler = defineHandler({
  param: z.object({ personId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putCustomersPersonsPersonIdHandler = defineHandler({
  param: z.object({ personId: z.coerce.bigint().pipe(z.int64()) }),
})

export const deleteCustomersPersonsPersonIdHandler = defineHandler({
  param: z.object({ personId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getCustomersPersonsPersonIdContactHandler = defineHandler({
  param: z.object({ personId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putCustomersPersonsPersonIdContactHandler = defineHandler({
  param: z.object({ personId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getCustomersPersonsPersonIdCustomFieldsHandler = defineHandler({
  param: z.object({ personId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putCustomersPersonsPersonIdCustomFieldsHandler = defineHandler({
  param: z.object({ personId: z.coerce.bigint().pipe(z.int64()) }),
})

export const deleteCustomersPriceListsPriceListIdHandler = defineHandler({
  param: z.object({ priceListId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getCustomersCustomerIdHandler = defineHandler({
  param: z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ embed: z.string().exactOptional() }),
})

export const putCustomersCustomerIdHandler = defineHandler({
  param: z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }),
  json: CustomerDTOSchema,
})

export const deleteCustomersCustomerIdHandler = defineHandler({
  param: z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getCustomersCustomerIdAddressHandler = defineHandler({
  param: z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putCustomersCustomerIdAddressHandler = defineHandler({
  param: z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }),
  json: AddressDTOSchema,
})

export const getCustomersCustomerIdCategoriesHandler = defineHandler({
  param: z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putCustomersCustomerIdCategoriesHandler = defineHandler({
  param: z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }),
  json: CategoriesDTOSchema,
})

export const getCustomersCustomerIdContactHandler = defineHandler({
  param: z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putCustomersCustomerIdContactHandler = defineHandler({
  param: z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }),
  json: ContactDTOSchema,
})

export const getCustomersCustomerIdCorrespondenceAddressHandler = defineHandler({
  param: z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putCustomersCustomerIdCorrespondenceAddressHandler = defineHandler({
  param: z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }),
  json: AddressDTOSchema,
})

export const getCustomersCustomerIdCustomFieldsHandler = defineHandler({
  param: z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putCustomersCustomerIdCustomFieldsHandler = defineHandler({
  param: z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }),
  json: CustomFieldsDTOSchema,
})

export const getCustomersCustomerIdCustomFieldsCustomFieldKeyHandler = defineHandler({
  param: z.object({ customerId: z.coerce.bigint().pipe(z.int64()), customFieldKey: z.string() }),
})

export const putCustomersCustomerIdCustomFieldsCustomFieldKeyHandler = defineHandler({
  param: z.object({ customerId: z.coerce.bigint().pipe(z.int64()), customFieldKey: z.string() }),
  json: CustomFieldDTOSchema,
})

export const getCustomersCustomerIdIndustriesHandler = defineHandler({
  param: z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putCustomersCustomerIdIndustriesHandler = defineHandler({
  param: z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }),
  json: CategoriesDTOSchema,
})

export const getDictionariesActiveHandler = defineHandler({})

export const getDictionariesAllHandler = defineHandler({})

export const getDictionariesCurrencyIsoCodeExchangeRateHandler = defineHandler({
  param: z.object({ isoCode: z.string() }),
})

export const postDictionariesCurrencyIsoCodeExchangeRateHandler = defineHandler({
  param: z.object({ isoCode: z.string() }),
  json: CurrencyHistoryDTOSchema,
})

export const getDictionariesTypeActiveHandler = defineHandler({
  param: z.object({ type: z.string() }),
  query: z.object({ nameEquals: z.string().exactOptional() }),
})

export const getDictionariesTypeAllHandler = defineHandler({
  param: z.object({ type: z.string() }),
  query: z.object({ nameEquals: z.string().exactOptional() }),
})

export const getDictionariesTypeIdHandler = defineHandler({
  param: z.object({ type: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
})

export const postFilesHandler = defineHandler({ form: FileToUploadDtoSchema })

export const getJobsJobIdHandler = defineHandler({ param: z.object({ jobId: z.string() }) })

export const putJobsJobIdDatesHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  json: JobDatesDtoSchema,
})

export const getJobsJobIdFilesHandler = defineHandler({ param: z.object({ jobId: z.string() }) })

export const postJobsJobIdFilesOutputHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
})

export const getJobsJobIdFilesFileIdHandler = defineHandler({
  param: z.object({ jobId: z.string(), fileId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putJobsJobIdInstructionsHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  json: InstructionsDTOSchema,
})

export const putJobsJobIdStatusHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  json: JobStatusDTOSchema,
})

export const putJobsJobIdVendorHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  json: AssignVendorDTOSchema,
})

export const getLicenseHandler = defineHandler({})

export const postLicenseRefreshHandler = defineHandler({})

export const postMacrosMacroIdRunHandler = defineHandler({
  param: z.object({ macroId: z.coerce.bigint().pipe(z.int64()) }),
})

export const postProjectsHandler = defineHandler({})

export const getProjectsFilesFileIdDownloadHandler = defineHandler({
  param: z.object({ fileId: z.string() }),
})

export const getProjectsIdsHandler = defineHandler({
  query: z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
})

export const getProjectsProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  query: z.object({ embed: z.string().exactOptional() }),
})

export const deleteProjectsProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const getProjectsProjectIdContactsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const putProjectsProjectIdContactsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: ContactsDTOSchema,
})

export const getProjectsProjectIdCustomFieldsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const putProjectsProjectIdCustomFieldsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: CustomFieldsDTOSchema,
})

export const getProjectsProjectIdDatesHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const putProjectsProjectIdDatesHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: ProjectDatesDTOSchema,
})

export const getProjectsProjectIdFinanceHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const postProjectsProjectIdFinancePayablesHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: PayableCreateDTOSchema,
})

export const putProjectsProjectIdFinancePayablesPayableIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), payableId: z.coerce.bigint().pipe(z.int64()) }),
  json: PayableDTOSchema,
})

export const deleteProjectsProjectIdFinancePayablesPayableIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), payableId: z.coerce.bigint().pipe(z.int64()) }),
})

export const postProjectsProjectIdFinanceReceivablesHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: ReceivableCreateDTOSchema,
})

export const putProjectsProjectIdFinanceReceivablesReceivableIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), receivableId: z.coerce.bigint().pipe(z.int64()) }),
  json: ReceivableDTOSchema,
})

export const deleteProjectsProjectIdFinanceReceivablesReceivableIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), receivableId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getProjectsProjectIdInstructionsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const putProjectsProjectIdInstructionsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: InstructionsDTOSchema,
})

export const postProjectsProjectIdLanguageCombinationsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: CommonLanguageCombinationDTOSchema,
})

export const postProjectsProjectIdTasksHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: TaskCreateDTOSchema,
})

export const getProvidersIdsHandler = defineHandler({
  query: z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
})

export const getProvidersPersonsIdsHandler = defineHandler({
  query: z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
})

export const getProvidersPersonsPersonIdHandler = defineHandler({
  param: z.object({ personId: z.coerce.bigint().pipe(z.int64()) }),
})

export const deleteProvidersPersonsPersonIdHandler = defineHandler({
  param: z.object({ personId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getProvidersPersonsPersonIdContactHandler = defineHandler({
  param: z.object({ personId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getProvidersPersonsPersonIdCustomFieldsHandler = defineHandler({
  param: z.object({ personId: z.coerce.bigint().pipe(z.int64()) }),
})

export const postProvidersPersonsPersonIdNotificationInvitationHandler = defineHandler({
  param: z.object({ personId: z.coerce.bigint().pipe(z.int64()) }),
})

export const deleteProvidersPriceListsPriceListIdHandler = defineHandler({
  param: z.object({ priceListId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getProvidersProviderIdHandler = defineHandler({
  param: z.object({ providerId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ embed: z.string().exactOptional() }),
})

export const deleteProvidersProviderIdHandler = defineHandler({
  param: z.object({ providerId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getProvidersProviderIdAddressHandler = defineHandler({
  param: z.object({ providerId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getProvidersProviderIdCompetenciesHandler = defineHandler({
  param: z.object({ providerId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getProvidersProviderIdContactHandler = defineHandler({
  param: z.object({ providerId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getProvidersProviderIdCorrespondenceAddressHandler = defineHandler({
  param: z.object({ providerId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getProvidersProviderIdCustomFieldsHandler = defineHandler({
  param: z.object({ providerId: z.coerce.bigint().pipe(z.int64()) }),
})

export const postProvidersProviderIdNotificationInvitationHandler = defineHandler({
  param: z.object({ providerId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getQuotesIdsHandler = defineHandler({
  query: z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
})

export const getQuotesQuoteIdHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  query: z.object({ embed: z.string().exactOptional() }),
})

export const deleteQuotesQuoteIdHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
})

export const postQuotesQuoteIdConfirmationSendHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
})

export const getQuotesQuoteIdCustomFieldsHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
})

export const putQuotesQuoteIdCustomFieldsHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: CustomFieldsDTOSchema,
})

export const getQuotesQuoteIdDatesHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
})

export const getQuotesQuoteIdFinanceHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
})

export const postQuotesQuoteIdFinancePayablesHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: PayableCreateDTOSchema,
})

export const putQuotesQuoteIdFinancePayablesPayableIdHandler = defineHandler({
  param: z.object({ quoteId: z.string(), payableId: z.coerce.bigint().pipe(z.int64()) }),
  json: PayableDTOSchema,
})

export const deleteQuotesQuoteIdFinancePayablesPayableIdHandler = defineHandler({
  param: z.object({ quoteId: z.string(), payableId: z.coerce.bigint().pipe(z.int64()) }),
})

export const postQuotesQuoteIdFinanceReceivablesHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: ReceivableCreateDTOSchema,
})

export const putQuotesQuoteIdFinanceReceivablesReceivableIdHandler = defineHandler({
  param: z.object({ quoteId: z.string(), receivableId: z.coerce.bigint().pipe(z.int64()) }),
  json: ReceivableDTOSchema,
})

export const deleteQuotesQuoteIdFinanceReceivablesReceivableIdHandler = defineHandler({
  param: z.object({ quoteId: z.string(), receivableId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getQuotesQuoteIdInstructionsHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
})

export const putQuotesQuoteIdInstructionsHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: InstructionsDTOSchema,
})

export const postQuotesQuoteIdLanguageCombinationsHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: CommonLanguageCombinationDTOSchema,
})

export const postQuotesQuoteIdStartHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
})

export const postQuotesQuoteIdTasksHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: TaskDTOSchema,
})

export const postReportsExportXmlHandler = defineHandler({})

export const postReportsImportXmlHandler = defineHandler({})

export const deleteReportsReportIdHandler = defineHandler({
  param: z.object({ reportId: z.coerce.bigint().pipe(z.int64()) }),
})

export const postReportsReportIdDuplicateHandler = defineHandler({
  param: z.object({ reportId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putReportsReportIdPreferredHandler = defineHandler({
  param: z.object({ reportId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getReportsReportIdResultCsvHandler = defineHandler({
  param: z.object({ reportId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getReportsReportIdResultPrinterFriendlyHandler = defineHandler({
  param: z.object({ reportId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getServicesActiveHandler = defineHandler({
  query: z.object({ nameEquals: z.string().exactOptional() }),
})

export const getServicesAllHandler = defineHandler({
  query: z.object({ nameEquals: z.string().exactOptional() }),
})

export const getSubscriptionHandler = defineHandler({})

export const postSubscriptionHandler = defineHandler({})

export const getSubscriptionSupportsHandler = defineHandler({})

export const deleteSubscriptionSubscriptionIdHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
})

export const deleteTasksTaskIdHandler = defineHandler({
  param: z.object({ taskId: z.string() }),
  query: z.object({
    removeFilesFromDisc: z.stringbool().exactOptional(),
    removeExternalProjects: z.stringbool().exactOptional(),
    forceJobsRemoval: z.stringbool().exactOptional(),
  }),
})

export const putTasksTaskIdClientTaskPONumberHandler = defineHandler({
  param: z.object({ taskId: z.string() }),
  json: StringDTOSchema,
})

export const getTasksTaskIdContactsHandler = defineHandler({
  param: z.object({ taskId: z.string() }),
})

export const putTasksTaskIdContactsHandler = defineHandler({
  param: z.object({ taskId: z.string() }),
  json: ContactsDTOSchema,
})

export const getTasksTaskIdCustomFieldsHandler = defineHandler({
  param: z.object({ taskId: z.string() }),
})

export const putTasksTaskIdCustomFieldsHandler = defineHandler({
  param: z.object({ taskId: z.string() }),
  json: CustomFieldsDTOSchema,
})

export const getTasksTaskIdDatesHandler = defineHandler({ param: z.object({ taskId: z.string() }) })

export const putTasksTaskIdDatesHandler = defineHandler({
  param: z.object({ taskId: z.string() }),
  json: ProjectDatesDTOSchema,
})

export const getTasksTaskIdFilesHandler = defineHandler({ param: z.object({ taskId: z.string() }) })

export const postTasksTaskIdFilesInputHandler = defineHandler({
  param: z.object({ taskId: z.string() }),
  json: FileDTOSchema,
})

export const getTasksTaskIdInstructionsHandler = defineHandler({
  param: z.object({ taskId: z.string() }),
})

export const putTasksTaskIdInstructionsHandler = defineHandler({
  param: z.object({ taskId: z.string() }),
  json: InstructionsDTOSchema,
})

export const putTasksTaskIdNameHandler = defineHandler({
  param: z.object({ taskId: z.string() }),
  json: StringDTOSchema,
})

export const getTasksTaskIdProgressHandler = defineHandler({
  param: z.object({ taskId: z.string() }),
})

export const postTasksTaskIdStartHandler = defineHandler({
  param: z.object({ taskId: z.string() }),
})

export const getUsersHandler = defineHandler({})

export const getUsersMeHandler = defineHandler({})

export const getUsersMeTimeZoneHandler = defineHandler({})

export const getUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  json: UserDTOSchema,
})

export const getUsersUserIdCustomFieldsHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putUsersUserIdCustomFieldsHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  json: CustomFieldsDTOSchema,
})

export const getUsersUserIdCustomFieldsCustomFieldKeyHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()), customFieldKey: z.string() }),
})

export const putUsersUserIdCustomFieldsCustomFieldKeyHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()), customFieldKey: z.string() }),
  json: CustomFieldDTOSchema,
})

export const putUsersUserIdPasswordHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
    newPassword: z.string().meta({ description: 'new password' }).exactOptional(),
    oldPassword: z.string().meta({ description: 'old password' }).exactOptional(),
  }),
})

export const getV2JobsForExternalIdHandler = defineHandler({
  query: z.object({
    externalProjectId: z.string().exactOptional(),
    externalId: z.string().exactOptional(),
  }),
})

export const getV2JobsJobIdHandler = defineHandler({ param: z.object({ jobId: z.string() }) })

export const putV2JobsJobIdDatesHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  json: JobDatesDtoSchema,
})

export const postV2JobsJobIdFilesAddExternalLinkHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  json: ExternalFileDtoSchema,
})

export const getV2JobsJobIdFilesDeliveredHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
})

export const putV2JobsJobIdFilesDeliveredAddHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  json: FileCategorizationsDtoSchema,
})

export const postV2JobsJobIdFilesDeliveredAddLinkHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  json: FileLinkCategorizationsDtoSchema,
})

export const postV2JobsJobIdFilesDeliveredUploadHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  form: FileToUploadDtoSchema,
})

export const getV2JobsJobIdFilesSharedReferenceFilesHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
})

export const putV2JobsJobIdFilesSharedReferenceFilesShareHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
})

export const getV2JobsJobIdFilesSharedWorkFilesHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
})

export const putV2JobsJobIdFilesSharedWorkFilesShareHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
})

export const putV2JobsJobIdFilesStopSharingHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
})

export const putV2JobsJobIdInstructionsHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  json: StringDTOSchema,
})

export const putV2JobsJobIdStatusHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  json: JobStatusDTOSchema,
})

export const putV2JobsJobIdVendorHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  json: VendorPriceProfileDTOSchema,
})

export const postV2ProjectsHandler = defineHandler({ json: ProjectCreateDTOSchema })

export const postV2ProjectsFilesArchiveHandler = defineHandler({ json: FilesDtoSchema })

export const getV2ProjectsFilesFileIdHandler = defineHandler({
  param: z.object({ fileId: z.string() }),
})

export const getV2ProjectsFilesFileIdDownloadFileNameHandler = defineHandler({
  param: z.object({ fileId: z.string(), fileName: z.string() }),
})

export const getV2ProjectsForExternalIdExternalProjectIdHandler = defineHandler({
  param: z.object({ externalProjectId: z.string() }),
})

export const getV2ProjectsProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const postV2ProjectsProjectIdAddJobHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const getV2ProjectsProjectIdCatToolProjectHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const getV2ProjectsProjectIdClientContactsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const putV2ProjectsProjectIdClientContactsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: SmartContactsDTOSchema,
})

export const putV2ProjectsProjectIdClientDeadlineHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: TimeDTOSchema,
})

export const putV2ProjectsProjectIdClientNotesHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: StringDTOSchema,
})

export const putV2ProjectsProjectIdClientReferenceNumberHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: StringDTOSchema,
})

export const getV2ProjectsProjectIdCustomFieldsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const putV2ProjectsProjectIdCustomFieldsKeyHandler = defineHandler({
  param: z.object({ projectId: z.string(), key: z.string() }),
  json: SmartCustomFieldDTOSchema,
})

export const getV2ProjectsProjectIdFilesHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const putV2ProjectsProjectIdFilesAddHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: FileCategorizationsDtoSchema,
})

export const postV2ProjectsProjectIdFilesAddExternalLinkHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: ExternalFileDtoSchema,
})

export const postV2ProjectsProjectIdFilesAddLinkHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: FileLinkCategorizationsDtoSchema,
})

export const getV2ProjectsProjectIdFilesDeliverableHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const postV2ProjectsProjectIdFilesUploadHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  form: FileToUploadDtoSchema,
})

export const getV2ProjectsProjectIdFinanceHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const postV2ProjectsProjectIdFinancePayablesHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: PayableCreateDTOSchema,
})

export const putV2ProjectsProjectIdFinancePayablesPayableIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), payableId: z.coerce.bigint().pipe(z.int64()) }),
  json: PayableDTOSchema,
})

export const deleteV2ProjectsProjectIdFinancePayablesPayableIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), payableId: z.coerce.bigint().pipe(z.int64()) }),
})

export const postV2ProjectsProjectIdFinanceReceivablesHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: ReceivableCreateDTOSchema,
})

export const putV2ProjectsProjectIdFinanceReceivablesReceivableIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), receivableId: z.coerce.bigint().pipe(z.int64()) }),
  json: ReceivableDTOSchema,
})

export const deleteV2ProjectsProjectIdFinanceReceivablesReceivableIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), receivableId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putV2ProjectsProjectIdInternalNotesHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: StringDTOSchema,
})

export const getV2ProjectsProjectIdJobsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const putV2ProjectsProjectIdOrderDateHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: TimeDTOSchema,
})

export const getV2ProjectsProjectIdProcessHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const putV2ProjectsProjectIdSourceLanguageHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: SourceLanguageDTOSchema,
})

export const putV2ProjectsProjectIdSpecializationHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: SpecializationDTOSchema,
})

export const putV2ProjectsProjectIdStatusHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: ProjectStatusDTOSchema,
})

export const putV2ProjectsProjectIdTargetLanguagesHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: TargetLanguagesDTOSchema,
})

export const putV2ProjectsProjectIdVendorInstructionsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: StringDTOSchema,
})

export const putV2ProjectsProjectIdVolumeHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: BigDecimalDTOSchema,
})

export const postV2QuotesHandler = defineHandler({ json: QuoteCreateDTOSchema })

export const postV2QuotesFilesArchiveHandler = defineHandler({})

export const getV2QuotesFilesFileIdHandler = defineHandler({
  param: z.object({ fileId: z.string() }),
})

export const getV2QuotesFilesFileIdDownloadFileNameHandler = defineHandler({
  param: z.object({ fileId: z.string(), fileName: z.string() }),
})

export const getV2QuotesQuoteIdHandler = defineHandler({ param: z.object({ quoteId: z.string() }) })

export const putV2QuotesQuoteIdBusinessDaysHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: z.int32(),
})

export const getV2QuotesQuoteIdClientContactsHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
})

export const putV2QuotesQuoteIdClientContactsHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
})

export const putV2QuotesQuoteIdClientNotesHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: StringDTOSchema,
})

export const putV2QuotesQuoteIdClientReferenceNumberHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: StringDTOSchema,
})

export const getV2QuotesQuoteIdCustomFieldsHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
})

export const putV2QuotesQuoteIdCustomFieldsKeyHandler = defineHandler({
  param: z.object({ quoteId: z.string(), key: z.string() }),
  json: SmartCustomFieldDTOSchema,
})

export const putV2QuotesQuoteIdExpectedDeliveryDateHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: TimeDTOSchema,
})

export const getV2QuotesQuoteIdFilesHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
})

export const putV2QuotesQuoteIdFilesAddHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: TimeDTOSchema,
})

export const postV2QuotesQuoteIdFilesUploadHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  form: FileToUploadDtoSchema,
})

export const getV2QuotesQuoteIdFinanceHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
})

export const postV2QuotesQuoteIdFinancePayablesHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: PayableCreateDTOSchema,
})

export const putV2QuotesQuoteIdFinancePayablesPayableIdHandler = defineHandler({
  param: z.object({ quoteId: z.string(), payableId: z.coerce.bigint().pipe(z.int64()) }),
  json: PayableDTOSchema,
})

export const deleteV2QuotesQuoteIdFinancePayablesPayableIdHandler = defineHandler({
  param: z.object({ quoteId: z.string(), payableId: z.coerce.bigint().pipe(z.int64()) }),
})

export const postV2QuotesQuoteIdFinanceReceivablesHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: ReceivableCreateDTOSchema,
})

export const putV2QuotesQuoteIdFinanceReceivablesReceivableIdHandler = defineHandler({
  param: z.object({ quoteId: z.string(), receivableId: z.coerce.bigint().pipe(z.int64()) }),
  json: ReceivableDTOSchema,
})

export const deleteV2QuotesQuoteIdFinanceReceivablesReceivableIdHandler = defineHandler({
  param: z.object({ quoteId: z.string(), receivableId: z.coerce.bigint().pipe(z.int64()) }),
})

export const putV2QuotesQuoteIdInternalNotesHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: StringDTOSchema,
})

export const getV2QuotesQuoteIdJobsHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
})

export const putV2QuotesQuoteIdQuoteExpiryHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: TimeDTOSchema,
})

export const putV2QuotesQuoteIdSourceLanguageHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: SourceLanguageDTOSchema,
})

export const putV2QuotesQuoteIdSpecializationHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: SpecializationDTOSchema,
})

export const putV2QuotesQuoteIdStatusHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: ProjectStatusDTOSchema,
})

export const putV2QuotesQuoteIdTargetLanguagesHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: TargetLanguagesDTOSchema,
})

export const putV2QuotesQuoteIdVendorInstructionsHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: StringDTOSchema,
})

export const putV2QuotesQuoteIdVolumeHandler = defineHandler({
  param: z.object({ quoteId: z.string() }),
  json: BigDecimalDTOSchema,
})
