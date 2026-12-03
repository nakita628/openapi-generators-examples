import * as v from 'valibot'

export const AccessDTOSchema = v.pipe(
  v.partial(v.object({ change: v.boolean(), delete: v.boolean() })),
  v.metadata({ ref: 'AccessDTO' }),
)

export type AccessDTO = v.InferOutput<typeof AccessDTOSchema>

export const AccessTokenDTOSchema = v.pipe(
  v.partial(v.object({ token: v.string(), url: v.string() })),
  v.metadata({ ref: 'AccessTokenDTO' }),
)

export type AccessTokenDTO = v.InferOutput<typeof AccessTokenDTOSchema>

export const AccessTokenRequestDTOSchema = v.pipe(
  v.partial(v.object({ loginOrEmail: v.string() })),
  v.metadata({ ref: 'AccessTokenRequestDTO' }),
)

export type AccessTokenRequestDTO = v.InferOutput<typeof AccessTokenRequestDTOSchema>

export const ActionDTOSchema = v.pipe(
  v.partial(v.object({ header: v.string(), name: v.string() })),
  v.metadata({ ref: 'ActionDTO' }),
)

export type ActionDTO = v.InferOutput<typeof ActionDTOSchema>

export const ActionStartedDTOSchema = v.pipe(
  v.partial(v.object({ actionId: v.string(), resultUrl: v.string(), statusUrl: v.string() })),
  v.metadata({ ref: 'ActionStartedDTO' }),
)

export type ActionStartedDTO = v.InferOutput<typeof ActionStartedDTOSchema>

export const ActiveSubscriptionDTOSchema = v.pipe(
  v.partial(
    v.object({
      embed: v.pipe(
        v.string(),
        v.description('additional fields which should be embedded in the event'),
      ),
      event: v.pipe(v.string(), v.description('event to which you want to subscribe')),
      filter: v.pipe(v.string(), v.description("filter expression in the form 'attribute=value'")),
      subscriptionId: v.pipe(v.string(), v.description('subscription identifier')),
      url: v.pipe(v.string(), v.description('url that will be invoked by XTRF on event')),
    }),
  ),
  v.metadata({ ref: 'ActiveSubscriptionDTO' }),
)

export type ActiveSubscriptionDTO = v.InferOutput<typeof ActiveSubscriptionDTOSchema>

export const ExternalInfoSchema = v.pipe(
  v.partial(v.object({ steps: v.array(v.record(v.string(), v.string())) })),
  v.metadata({ ref: 'ExternalInfo' }),
)

export type ExternalInfo = v.InferOutput<typeof ExternalInfoSchema>

export const AddJobToProcessDTOSchema = v.pipe(
  v.partial(
    v.object({
      externalInfo: ExternalInfoSchema,
      externalProjectId: v.string(),
      previousStepNumber: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      stepTypeId: v.string(),
    }),
  ),
  v.metadata({ ref: 'AddJobToProcessDTO' }),
)

export type AddJobToProcessDTO = v.InferOutput<typeof AddJobToProcessDTOSchema>

export const AddressDTOSchema = v.pipe(
  v.partial(
    v.object({
      addressLine1: v.pipe(v.string(), v.description('first line of address')),
      addressLine2: v.pipe(v.string(), v.description('second line of address')),
      city: v.pipe(v.string(), v.description('city')),
      countryId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('country'),
      ),
      postalCode: v.pipe(v.string(), v.description('postal code')),
      provinceId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('province'),
      ),
      sameAsBillingAddress: v.pipe(
        v.boolean(),
        v.description('should billing address be used instead of this one'),
      ),
    }),
  ),
  v.metadata({ ref: 'AddressDTO' }),
)

export type AddressDTO = v.InferOutput<typeof AddressDTOSchema>

export const AssignVendorDTOSchema = v.pipe(
  v.partial(
    v.object({
      recalculateRates: v.boolean(),
      vendorPriceProfileId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'AssignVendorDTO' }),
)

export type AssignVendorDTO = v.InferOutput<typeof AssignVendorDTOSchema>

export const BigDecimalDTOSchema = v.pipe(
  v.partial(v.object({ value: v.number() })),
  v.metadata({ ref: 'BigDecimalDTO' }),
)

export type BigDecimalDTO = v.InferOutput<typeof BigDecimalDTOSchema>

export const ContentDispositionSchema = v.pipe(
  v.partial(
    v.object({
      creationDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      fileName: v.string(),
      modificationDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      parameters: v.record(v.string(), v.string()),
      readDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      size: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'ContentDisposition' }),
)

export type ContentDisposition = v.InferOutput<typeof ContentDispositionSchema>

export const MessageBodyWorkersSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'MessageBodyWorkers' }),
)

export type MessageBodyWorkers = v.InferOutput<typeof MessageBodyWorkersSchema>

export const ParameterizedHeaderSchema = v.pipe(
  v.partial(v.object({ parameters: v.record(v.string(), v.string()), value: v.string() })),
  v.metadata({ ref: 'ParameterizedHeader' }),
)

export type ParameterizedHeader = v.InferOutput<typeof ParameterizedHeaderSchema>

type BodyPartType = {
  contentDisposition?: v.InferOutput<typeof ContentDispositionSchema> | undefined
  entity?: { [key: string]: unknown } | undefined
  headers?: { empty?: boolean | undefined; [key: string]: string[] } | undefined
  mediaType?:
    | {
        parameters?: { [key: string]: string } | undefined
        subtype?: string | undefined
        type?: string | undefined
        wildcardSubtype?: boolean | undefined
        wildcardType?: boolean | undefined
      }
    | undefined
  messageBodyWorkers?: v.InferOutput<typeof MessageBodyWorkersSchema> | undefined
  parameterizedHeaders?:
    | {
        empty?: boolean | undefined
        [key: string]: v.InferOutput<typeof ParameterizedHeaderSchema>[]
      }
    | undefined
  parent?: v.InferOutput<typeof MultiPartSchema> | undefined
  providers?: { [key: string]: unknown } | undefined
}

export const BodyPartSchema: v.GenericSchema<BodyPartType> = v.pipe(
  v.partial(
    v.object({
      contentDisposition: ContentDispositionSchema,
      entity: v.object({}),
      headers: v.pipe(
        v.partial(v.looseObject({ empty: v.boolean() })),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['empty'].includes(key) || v.safeParse(v.array(v.string()), value).success,
          ),
        ),
      ),
      mediaType: v.partial(
        v.object({
          parameters: v.record(v.string(), v.string()),
          subtype: v.string(),
          type: v.string(),
          wildcardSubtype: v.boolean(),
          wildcardType: v.boolean(),
        }),
      ),
      messageBodyWorkers: MessageBodyWorkersSchema,
      parameterizedHeaders: v.pipe(
        v.partial(v.looseObject({ empty: v.boolean() })),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['empty'].includes(key) ||
              v.safeParse(v.array(ParameterizedHeaderSchema), value).success,
          ),
        ),
      ),
      parent: v.lazy(() => MultiPartSchema),
      providers: v.object({}),
    }),
  ),
  v.metadata({ ref: 'BodyPart' }),
)

export type BodyPart = v.InferOutput<typeof BodyPartSchema>

type MultiPartType = {
  bodyParts?: v.InferOutput<typeof BodyPartSchema>[] | undefined
  contentDisposition?: v.InferOutput<typeof ContentDispositionSchema> | undefined
  entity?: { [key: string]: unknown } | undefined
  headers?: { empty?: boolean | undefined; [key: string]: string[] } | undefined
  mediaType?:
    | {
        parameters?: { [key: string]: string } | undefined
        subtype?: string | undefined
        type?: string | undefined
        wildcardSubtype?: boolean | undefined
        wildcardType?: boolean | undefined
      }
    | undefined
  messageBodyWorkers?: v.InferOutput<typeof MessageBodyWorkersSchema> | undefined
  parameterizedHeaders?:
    | {
        empty?: boolean | undefined
        [key: string]: v.InferOutput<typeof ParameterizedHeaderSchema>[]
      }
    | undefined
  parent?: MultiPartType | undefined
  providers?: { [key: string]: unknown } | undefined
}

export const MultiPartSchema: v.GenericSchema<MultiPartType> = v.pipe(
  v.partial(
    v.object({
      bodyParts: v.array(v.lazy(() => BodyPartSchema)),
      contentDisposition: ContentDispositionSchema,
      entity: v.object({}),
      headers: v.pipe(
        v.partial(v.looseObject({ empty: v.boolean() })),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['empty'].includes(key) || v.safeParse(v.array(v.string()), value).success,
          ),
        ),
      ),
      mediaType: v.partial(
        v.object({
          parameters: v.record(v.string(), v.string()),
          subtype: v.string(),
          type: v.string(),
          wildcardSubtype: v.boolean(),
          wildcardType: v.boolean(),
        }),
      ),
      messageBodyWorkers: MessageBodyWorkersSchema,
      parameterizedHeaders: v.pipe(
        v.partial(v.looseObject({ empty: v.boolean() })),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['empty'].includes(key) ||
              v.safeParse(v.array(ParameterizedHeaderSchema), value).success,
          ),
        ),
      ),
      parent: v.lazy(() => MultiPartSchema),
      providers: v.object({}),
    }),
  ),
  v.metadata({ ref: 'MultiPart' }),
)

export type MultiPart = v.InferOutput<typeof MultiPartSchema>

export const CATToolProjectDTOSchema = v.pipe(
  v.partial(v.object({ projectCreatedInCatToolOrCreationIsQueued: v.boolean() })),
  v.metadata({ ref: 'CATToolProjectDTO' }),
)

export type CATToolProjectDTO = v.InferOutput<typeof CATToolProjectDTOSchema>

export const CalculationUnitDTOSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('should this value be available on the XTRF selection lists'),
      ),
      canBeUsedInCatAnalysis: v.boolean(),
      catQuantityConversionExpression: v.string(),
      default: v.pipe(
        v.boolean(),
        v.description('should this value be set by default in XTRF selection lists'),
      ),
      exchangeRatio: v.number(),
      fileStatsConversionExpression: v.string(),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('internal identifier'),
      ),
      jobTypeIds: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description("localised name (formatted in the current user's locale)"),
      ),
      preferred: v.pipe(
        v.boolean(),
        v.description(
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
        ),
      ),
      symbol: v.string(),
      timeToQuantityConversionExpression: v.string(),
      type: v.picklist(['TIME', 'VOLUME', 'PERCENT']),
    }),
  ),
  v.metadata({ ref: 'CalculationUnitDTO' }),
)

export type CalculationUnitDTO = v.InferOutput<typeof CalculationUnitDTOSchema>

export const CategoriesDTOSchema = v.pipe(
  v.partial(v.object({ empty: v.boolean() })),
  v.metadata({ ref: 'CategoriesDTO' }),
)

export type CategoriesDTO = v.InferOutput<typeof CategoriesDTOSchema>

export const CategoryDTOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        active: v.pipe(
          v.boolean(),
          v.description('should this value be available on the XTRF selection lists'),
        ),
        default: v.pipe(
          v.boolean(),
          v.description('should this value be set by default in XTRF selection lists'),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('internal identifier'),
        ),
        name: v.pipe(
          v.string(),
          v.description("localised name (formatted in the current user's locale)"),
        ),
        preferred: v.pipe(
          v.boolean(),
          v.description(
            'should this value be available on the top of XTRF selection lists, in the Preferred section',
          ),
        ),
        supportedClasses: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist([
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
                ]),
                v.description('set of types for which this category can be selected'),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('set of types for which this category can be selected'),
        ),
      }),
    ),
    v.description(
      'group of things (ie. customers or projects) similar in some way (ie. VIP customers)',
    ),
  ),
  v.metadata({ ref: 'CategoryDTO' }),
)

export type CategoryDTO = v.InferOutput<typeof CategoryDTOSchema>

export const ChargeLanguageCombinationDTOSchema = v.pipe(
  v.partial(
    v.object({
      sourceLanguageId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      targetLanguageId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'ChargeLanguageCombinationDTO' }),
)

export type ChargeLanguageCombinationDTO = v.InferOutput<typeof ChargeLanguageCombinationDTOSchema>

export const ChargeDTOSchema = v.pipe(
  v.partial(
    v.object({
      calculationUnitId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      currencyId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      description: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ignoreMinimumCharge: v.boolean(),
      invoiceId: v.string(),
      jobTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      languageCombination: ChargeLanguageCombinationDTOSchema,
      languageCombinationIdNumber: v.string(),
      minimumCharge: v.number(),
      rateOrigin: v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
      total: v.number(),
      type: v.picklist(['SIMPLE', 'CAT']),
    }),
  ),
  v.metadata({ ref: 'ChargeDTO' }),
)

export type ChargeDTO = v.InferOutput<typeof ChargeDTOSchema>

export const ContactsDTOSchema = v.pipe(
  v.partial(
    v.object({
      additionalIds: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      primaryId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      sendBackToId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'ContactsDTO' }),
)

export type ContactsDTO = v.InferOutput<typeof ContactsDTOSchema>

export const ResponsiblePersonsDTOSchema = v.pipe(
  v.partial(
    v.object({
      projectCoordinatorId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      projectManagerId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'ResponsiblePersonsDTO' }),
)

export type ResponsiblePersonsDTO = v.InferOutput<typeof ResponsiblePersonsDTOSchema>

export const ClassicPeopleDTOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customerContacts: ContactsDTOSchema,
        responsiblePersons: ResponsiblePersonsDTOSchema,
      }),
    ),
    v.description('people'),
  ),
  v.metadata({ ref: 'ClassicPeopleDTO' }),
)

export type ClassicPeopleDTO = v.InferOutput<typeof ClassicPeopleDTOSchema>

export const TimeDTOSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'TimeDTO' }),
)

export type TimeDTO = v.InferOutput<typeof TimeDTOSchema>

export const ProjectDatesDTOSchema = v.pipe(
  v.partial(
    v.object({
      actualDeliveryDate: TimeDTOSchema,
      actualStartDate: TimeDTOSchema,
      deadline: TimeDTOSchema,
      startDate: TimeDTOSchema,
    }),
  ),
  v.metadata({ ref: 'ProjectDatesDTO' }),
)

export type ProjectDatesDTO = v.InferOutput<typeof ProjectDatesDTOSchema>

export const TaskFileDTOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        category: v.pipe(
          v.picklist(['WORKFILE', 'TM', 'DICTIONARY', 'REF', 'LOG_FILE']),
          v.description('file category'),
        ),
        content: v.string(),
        name: v.string(),
        token: v.string(),
        url: v.string(),
      }),
    ),
    v.description('describes files; remember that either url, content or token should be filled'),
  ),
  v.metadata({ ref: 'TaskFileDTO' }),
)

export type TaskFileDTO = v.InferOutput<typeof TaskFileDTOSchema>

export const InstructionsDTOSchema = v.pipe(
  v.partial(
    v.object({
      forProvider: v.string(),
      fromCustomer: v.string(),
      internal: v.string(),
      notes: v.string(),
      paymentNoteForCustomer: v.string(),
      paymentNoteForVendor: v.string(),
    }),
  ),
  v.metadata({ ref: 'InstructionsDTO' }),
)

export type InstructionsDTO = v.InferOutput<typeof InstructionsDTOSchema>

export const ClassicProjectCreateDTOSchema = v.pipe(
  v.object({
    categoriesIds: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('list of language categories'),
          ),
        ),
        v.description('list of language categories'),
      ),
    ),
    customerId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    dates: v.optional(ProjectDatesDTOSchema),
    inputFiles: v.optional(v.pipe(v.array(TaskFileDTOSchema), v.description('input files'))),
    instructions: v.optional(InstructionsDTOSchema),
    name: v.optional(v.string()),
    people: v.optional(ClassicPeopleDTOSchema),
    serviceId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sourceLanguageId: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    specializationId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    targetLanguagesIds: v.optional(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ClassicProjectCreateDTO' }),
)

export type ClassicProjectCreateDTO = v.InferOutput<typeof ClassicProjectCreateDTOSchema>

export const JsonNodeSchema = v.pipe(v.object({}), v.metadata({ ref: 'JsonNode' }))

export type JsonNode = v.InferOutput<typeof JsonNodeSchema>

export const ColumnDTOSchema = v.pipe(
  v.partial(v.object({ name: v.string(), settings: JsonNodeSchema })),
  v.metadata({ ref: 'ColumnDTO' }),
)

export type ColumnDTO = v.InferOutput<typeof ColumnDTOSchema>

export const CommonLanguageCombinationDTOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sourceLanguageId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        targetLanguageId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    v.description('language combination (ie. PL -> EN)'),
  ),
  v.metadata({ ref: 'CommonLanguageCombinationDTO' }),
)

export type CommonLanguageCombinationDTO = v.InferOutput<typeof CommonLanguageCombinationDTOSchema>

export const CompetenciesDTOSchema = v.pipe(
  v.partial(v.object({ languageCombinations: v.array(CommonLanguageCombinationDTOSchema) })),
  v.metadata({ ref: 'CompetenciesDTO' }),
)

export type CompetenciesDTO = v.InferOutput<typeof CompetenciesDTOSchema>

export const CustomerContactEmailsDTOSchema = v.pipe(
  v.pipe(
    v.object({
      additional: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('additional e-mails addresses'))),
          v.description('additional e-mails addresses'),
        ),
      ),
      cc: v.optional(
        v.pipe(
          v.array(
            v.pipe(v.string(), v.description('e-mails which will be included in the CC list')),
          ),
          v.description('e-mails which will be included in the CC list'),
        ),
      ),
      primary: v.pipe(v.string(), v.description('primary e-mail')),
    }),
    v.description('emails'),
  ),
  v.metadata({ ref: 'CustomerContactEmailsDTO' }),
)

export type CustomerContactEmailsDTO = v.InferOutput<typeof CustomerContactEmailsDTOSchema>

export const ContactDTOSchema = v.pipe(
  v.partial(
    v.object({
      emails: CustomerContactEmailsDTOSchema,
      fax: v.pipe(v.string(), v.description('fax number')),
      phones: v.pipe(
        v.array(v.pipe(v.string(), v.description("phones' numbers"))),
        v.description("phones' numbers"),
      ),
      sms: v.pipe(
        v.string(),
        v.description('mobile phone for which SMS notifications will be sent (if configured)'),
      ),
      websites: v.pipe(
        v.array(v.pipe(v.string(), v.description('websites'))),
        v.description('websites'),
      ),
    }),
  ),
  v.metadata({ ref: 'ContactDTO' }),
)

export type ContactDTO = v.InferOutput<typeof ContactDTOSchema>

export const CountryDTOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        active: v.pipe(
          v.boolean(),
          v.description('should this value be available on the XTRF selection lists'),
        ),
        default: v.pipe(
          v.boolean(),
          v.description('should this value be set by default in XTRF selection lists'),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('internal identifier'),
        ),
        name: v.pipe(
          v.string(),
          v.description("localised name (formatted in the current user's locale)"),
        ),
        preferred: v.pipe(
          v.boolean(),
          v.description(
            'should this value be available on the top of XTRF selection lists, in the Preferred section',
          ),
        ),
        symbol: v.pipe(v.string(), v.description('specific symbol or abbreviation')),
      }),
    ),
    v.description('distinct entity in political geography (ie. Poland)'),
  ),
  v.metadata({ ref: 'CountryDTO' }),
)

export type CountryDTO = v.InferOutput<typeof CountryDTOSchema>

export const CurrencyDTOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        active: v.pipe(
          v.boolean(),
          v.description('should this value be available on the XTRF selection lists'),
        ),
        default: v.pipe(
          v.boolean(),
          v.description('should this value be set by default in XTRF selection lists'),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('internal identifier'),
        ),
        isoCode: v.pipe(
          v.string(),
          v.description('<a href="http://en.wikipedia.org/wiki/ISO_4217">ISO 4217 code</a>'),
        ),
        name: v.pipe(
          v.string(),
          v.description("localised name (formatted in the current user's locale)"),
        ),
        preferred: v.pipe(
          v.boolean(),
          v.description(
            'should this value be available on the top of XTRF selection lists, in the Preferred section',
          ),
        ),
        symbol: v.pipe(v.string(), v.description('specific symbol or abbreviation')),
      }),
    ),
    v.description('medium of money exchange (ie. euro or dollar)'),
  ),
  v.metadata({ ref: 'CurrencyDTO' }),
)

export type CurrencyDTO = v.InferOutput<typeof CurrencyDTOSchema>

export const CurrencyHistoryDTOSchema = v.pipe(
  v.partial(
    v.object({
      dateFrom: TimeDTOSchema,
      exchangeRate: v.string(),
      lastModification: TimeDTOSchema,
      originDetails: v.string(),
      publicationDate: TimeDTOSchema,
    }),
  ),
  v.metadata({ ref: 'CurrencyHistoryDTO' }),
)

export type CurrencyHistoryDTO = v.InferOutput<typeof CurrencyHistoryDTOSchema>

export const CustomFieldDTOSchema = v.pipe(
  v.partial(
    v.object({
      key: v.string(),
      name: v.string(),
      type: v.picklist([
        'TEXT',
        'DATE',
        'DATE_AND_TIME',
        'NUMBER',
        'CHECKBOX',
        'SELECTION',
        'MULTI_SELECTION',
      ]),
      value: v.object({}),
    }),
  ),
  v.metadata({ ref: 'CustomFieldDTO' }),
)

export type CustomFieldDTO = v.InferOutput<typeof CustomFieldDTOSchema>

export const CustomFieldsDTOSchema = v.pipe(
  v.partial(v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() })),
  v.metadata({ ref: 'CustomFieldsDTO' }),
)

export type CustomFieldsDTO = v.InferOutput<typeof CustomFieldsDTOSchema>

export const CustomerTaxNoDTOSchema = v.pipe(
  v.partial(
    v.object({
      number: v.pipe(v.string(), v.description('tax number')),
      type: v.pipe(
        v.string(),
        v.description('type (ie. NIP, VAT Reg No, P.IVA) or empty value if unknown'),
      ),
    }),
  ),
  v.metadata({ ref: 'CustomerTaxNoDTO' }),
)

export type CustomerTaxNoDTO = v.InferOutput<typeof CustomerTaxNoDTOSchema>

export const CustomerAccountingDTOSchema = v.pipe(
  v.partial(v.object({ taxNumbers: v.array(CustomerTaxNoDTOSchema) })),
  v.metadata({ ref: 'CustomerAccountingDTO' }),
)

export type CustomerAccountingDTO = v.InferOutput<typeof CustomerAccountingDTOSchema>

export const PersonContactEmailsDTOSchema = v.pipe(
  v.pipe(
    v.object({
      additional: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('additional e-mails addresses'))),
          v.description('additional e-mails addresses'),
        ),
      ),
      primary: v.pipe(v.string(), v.description('primary e-mail')),
    }),
    v.description('emails'),
  ),
  v.metadata({ ref: 'PersonContactEmailsDTO' }),
)

export type PersonContactEmailsDTO = v.InferOutput<typeof PersonContactEmailsDTOSchema>

export const PersonContactDTOSchema = v.pipe(
  v.partial(
    v.object({
      emails: PersonContactEmailsDTOSchema,
      fax: v.pipe(v.string(), v.description('fax number')),
      phones: v.pipe(
        v.array(v.pipe(v.string(), v.description("phones' numbers"))),
        v.description("phones' numbers"),
      ),
      sms: v.pipe(
        v.string(),
        v.description('mobile phone for which SMS notifications will be sent (if configured)'),
      ),
    }),
  ),
  v.metadata({ ref: 'PersonContactDTO' }),
)

export type PersonContactDTO = v.InferOutput<typeof PersonContactDTOSchema>

export const CustomerPersonDTOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        active: v.boolean(),
        contact: PersonContactDTOSchema,
        customFields: v.partial(
          v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() }),
        ),
        customerId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        firstProjectDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        firstQuoteDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        gender: v.picklist(['FEMALE', 'MALE']),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lastName: v.string(),
        lastProjectDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        lastQuoteDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        motherTonguesIds: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        name: v.string(),
        numberOfProjects: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        numberOfQuotes: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        positionId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    v.description('CustomerPerson'),
  ),
  v.metadata({ ref: 'CustomerPersonDTO' }),
)

export type CustomerPersonDTO = v.InferOutput<typeof CustomerPersonDTOSchema>

export const CustomerResponsiblePersonsDTOSchema = v.pipe(
  v.object({
    accountManagerId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('account manager'),
      ),
    ),
    projectCoordinatorId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('project coordinator'),
      ),
    ),
    projectManagerId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('project manager'),
    ),
    salesPersonId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('sales person'),
    ),
  }),
  v.metadata({ ref: 'CustomerResponsiblePersonsDTO' }),
)

export type CustomerResponsiblePersonsDTO = v.InferOutput<
  typeof CustomerResponsiblePersonsDTOSchema
>

export const CustomerDTOSchema = v.pipe(
  v.partial(
    v.object({
      accountOnCustomerServer: v.string(),
      accounting: CustomerAccountingDTOSchema,
      billingAddress: AddressDTOSchema,
      branchId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      categoriesIds: v.partial(v.object({ empty: v.boolean() })),
      clientFirstProjectDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      clientFirstQuoteDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      clientLastProjectDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      clientLastQuoteDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      clientNumberOfProjects: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      clientNumberOfQuotes: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      contact: ContactDTOSchema,
      contractNumber: v.string(),
      correspondenceAddress: AddressDTOSchema,
      customFields: v.partial(
        v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() }),
      ),
      fullName: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      idNumber: v.string(),
      industriesIds: v.partial(v.object({ empty: v.boolean() })),
      leadSourceId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      limitAccessToPeopleResponsible: v.boolean(),
      name: v.string(),
      notes: v.string(),
      persons: v.array(CustomerPersonDTOSchema),
      responsiblePersons: CustomerResponsiblePersonsDTOSchema,
      salesNotes: v.string(),
      status: v.picklist(['ACTIVE', 'INACTIVE', 'POTENTIAL']),
    }),
  ),
  v.metadata({ ref: 'CustomerDTO' }),
)

export type CustomerDTO = v.InferOutput<typeof CustomerDTOSchema>

export const CustomerDetailsDTOSchema = v.pipe(
  v.partial(
    v.object({
      addressLine: v.string(),
      city: v.string(),
      country: v.string(),
      countryId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      postalCode: v.string(),
      vatUE: v.string(),
    }),
  ),
  v.metadata({ ref: 'CustomerDetailsDTO' }),
)

export type CustomerDetailsDTO = v.InferOutput<typeof CustomerDetailsDTOSchema>

export const CustomerInvoiceCreateDTOSchema = v.pipe(
  v.partial(
    v.object({
      prepaymentsIds: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      tasksIds: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      type: v.picklist(['FINAL', 'DRAFT', 'CREDIT_NOTE']),
    }),
  ),
  v.metadata({ ref: 'CustomerInvoiceCreateDTO' }),
)

export type CustomerInvoiceCreateDTO = v.InferOutput<typeof CustomerInvoiceCreateDTOSchema>

export const CustomerInvoiceCreateResultDTOSchema = v.pipe(
  v.partial(
    v.object({
      invoiceUrl: v.string(),
      invoicesIds: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CustomerInvoiceCreateResultDTO' }),
)

export type CustomerInvoiceCreateResultDTO = v.InferOutput<
  typeof CustomerInvoiceCreateResultDTOSchema
>

export const CustomerInvoiceDatesDTOSchema = v.pipe(
  v.partial(
    v.object({
      draftDate: TimeDTOSchema,
      finalDate: TimeDTOSchema,
      invoiceDate: TimeDTOSchema,
      paymentDueDate: TimeDTOSchema,
    }),
  ),
  v.metadata({ ref: 'CustomerInvoiceDatesDTO' }),
)

export type CustomerInvoiceDatesDTO = v.InferOutput<typeof CustomerInvoiceDatesDTOSchema>

export const PaymentTermsDTOSchema = v.pipe(
  v.partial(v.object({ description: v.string(), name: v.string() })),
  v.metadata({ ref: 'PaymentTermsDTO' }),
)

export type PaymentTermsDTO = v.InferOutput<typeof PaymentTermsDTOSchema>

export const TaskFinanceDTOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        invoiceable: v.pipe(v.boolean(), v.description('is this task invoiceable or not')),
      }),
    ),
    v.description('finance'),
  ),
  v.metadata({ ref: 'TaskFinanceDTO' }),
)

export type TaskFinanceDTO = v.InferOutput<typeof TaskFinanceDTOSchema>

export const TaskJobsDTOSchema = v.pipe(
  v.partial(
    v.object({
      jobCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      jobIds: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TaskJobsDTO' }),
)

export type TaskJobsDTO = v.InferOutput<typeof TaskJobsDTOSchema>

export const TaskDTOSchema = v.pipe(
  v.partial(
    v.object({
      clientTaskPONumber: v.pipe(v.string(), v.description('client task PO number')),
      customFields: v.partial(
        v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() }),
      ),
      dates: ProjectDatesDTOSchema,
      finance: TaskFinanceDTOSchema,
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('internal identifier'),
      ),
      idNumber: v.pipe(v.string(), v.description('identifier')),
      instructions: InstructionsDTOSchema,
      jobs: TaskJobsDTOSchema,
      languageCombination: CommonLanguageCombinationDTOSchema,
      name: v.pipe(v.string(), v.description('name')),
      people: ClassicPeopleDTOSchema,
      projectId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("project's internal identifier"),
      ),
      quoteId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("quote's internal identifier"),
      ),
    }),
  ),
  v.metadata({ ref: 'TaskDTO' }),
)

export type TaskDTO = v.InferOutput<typeof TaskDTOSchema>

export const CustomerInvoiceDTOSchema = v.pipe(
  v.partial(
    v.object({
      currencyId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      customerDetails: CustomerDetailsDTOSchema,
      customerId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      dates: CustomerInvoiceDatesDTOSchema,
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      invoiceNumber: v.string(),
      paymentMethodId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      paymentTerms: PaymentTermsDTOSchema,
      status: v.picklist(['NOT_READY', 'READY', 'SENT']),
      tasks: v.array(TaskDTOSchema),
      tasksValue: v.number(),
      totalGross: v.number(),
      totalInWords: v.string(),
      totalNetto: v.number(),
      type: v.picklist(['FINAL', 'DRAFT', 'CREDIT_NOTE']),
      vatCalculationRule: v.picklist(['SUM_ITEMS', 'BY_NET_TOTAL']),
    }),
  ),
  v.metadata({ ref: 'CustomerInvoiceDTO' }),
)

export type CustomerInvoiceDTO = v.InferOutput<typeof CustomerInvoiceDTOSchema>

export const EventSchema = v.pipe(
  v.partial(
    v.object({
      raiseTime: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ writeOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventsQueueSchema = v.pipe(
  v.partial(
    v.object({ all: v.array(EventSchema), empty: v.boolean(), readyToBeDispatched: v.boolean() }),
  ),
  v.metadata({ ref: 'EventsQueue' }),
)

export type EventsQueue = v.InferOutput<typeof EventsQueueSchema>

export const IdentifierSchema = v.pipe(
  v.partial(
    v.object({
      compoundId: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'Identifier' }),
)

export type Identifier = v.InferOutput<typeof IdentifierSchema>

export const DictionaryEntitySchema = v.pipe(
  v.object({
    active: v.optional(v.boolean()),
    andClearEventsQueue: v.optional(EventsQueueSchema),
    auditDisplayName: v.optional(v.string()),
    auditPath: v.optional(v.string()),
    classNameKey: v.optional(v.string()),
    classSimpleName: v.optional(v.string()),
    compoundId: v.optional(v.string()),
    defaultEntity: v.optional(v.boolean()),
    displayName: v.optional(v.string()),
    entityMarkedAsNotSupposedToBePersisted: v.optional(v.boolean()),
    eventsQueueReadyToBeDispatched: v.optional(v.boolean()),
    id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    identifier: v.optional(IdentifierSchema),
    internalDescription: v.optional(v.string()),
    lastModificationDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    name: v.string(),
    packedCompoundId: v.optional(v.string()),
    preferedEntity: v.boolean(),
    preferred: v.optional(v.boolean()),
    version: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
  v.metadata({ ref: 'DictionaryEntity' }),
)

export type DictionaryEntity = v.InferOutput<typeof DictionaryEntitySchema>

export const DocumentsDTOSchema = v.pipe(
  v.partial(v.object({ projectConfirmationStatus: v.string() })),
  v.metadata({ ref: 'DocumentsDTO' }),
)

export type DocumentsDTO = v.InferOutput<typeof DocumentsDTOSchema>

export const DownloadDocumentsRequestDTOSchema = v.pipe(
  v.partial(
    v.object({
      ids: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'DownloadDocumentsRequestDTO' }),
)

export type DownloadDocumentsRequestDTO = v.InferOutput<typeof DownloadDocumentsRequestDTOSchema>

export const EntityWithNameDTOSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'EntityWithNameDTO' }),
)

export type EntityWithNameDTO = v.InferOutput<typeof EntityWithNameDTOSchema>

export const ExportRequestDTOSchema = v.pipe(
  v.partial(
    v.object({
      ids: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportRequestDTO' }),
)

export type ExportRequestDTO = v.InferOutput<typeof ExportRequestDTOSchema>

export const LanguageCombinationDtoSchema = v.pipe(
  v.partial(
    v.object({
      sourceLanguageId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      targetLanguageId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'LanguageCombinationDto' }),
)

export type LanguageCombinationDto = v.InferOutput<typeof LanguageCombinationDtoSchema>

export const ExternalFileDtoSchema = v.pipe(
  v.partial(
    v.object({
      category: v.string(),
      externalInfo: v.record(v.string(), v.string()),
      filename: v.string(),
      languageCombinationIds: v.array(LanguageCombinationDtoSchema),
      languageIds: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ExternalFileDto' }),
)

export type ExternalFileDto = v.InferOutput<typeof ExternalFileDtoSchema>

export const FileCategorizationDtoSchema = v.pipe(
  v.partial(
    v.object({
      category: v.string(),
      fileId: v.string(),
      languageCombinationIds: v.array(LanguageCombinationDtoSchema),
      languageIds: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'FileCategorizationDto' }),
)

export type FileCategorizationDto = v.InferOutput<typeof FileCategorizationDtoSchema>

export const FileCategorizationsDtoSchema = v.pipe(
  v.partial(v.object({ files: v.array(FileCategorizationDtoSchema) })),
  v.metadata({ ref: 'FileCategorizationsDto' }),
)

export type FileCategorizationsDto = v.InferOutput<typeof FileCategorizationsDtoSchema>

export const FileDTOSchema = v.pipe(
  v.partial(
    v.object({ content: v.string(), name: v.string(), token: v.string(), url: v.string() }),
  ),
  v.metadata({ ref: 'FileDTO' }),
)

export type FileDTO = v.InferOutput<typeof FileDTOSchema>

export const FileDtoSchema = v.pipe(
  v.partial(v.object({ fileId: v.string() })),
  v.metadata({ ref: 'FileDto' }),
)

export type FileDto = v.InferOutput<typeof FileDtoSchema>

export const FileLinkCategorizationDtoSchema = v.pipe(
  v.partial(
    v.object({
      category: v.string(),
      externalInfo: v.record(v.string(), v.string()),
      filename: v.string(),
      languageCombinationIds: v.array(LanguageCombinationDtoSchema),
      languageIds: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      toBeGenerated: v.boolean(),
      url: v.string(),
    }),
  ),
  v.metadata({ ref: 'FileLinkCategorizationDto' }),
)

export type FileLinkCategorizationDto = v.InferOutput<typeof FileLinkCategorizationDtoSchema>

export const FileLinkCategorizationsDtoSchema = v.pipe(
  v.partial(v.object({ fileLinks: v.array(FileLinkCategorizationDtoSchema) })),
  v.metadata({ ref: 'FileLinkCategorizationsDto' }),
)

export type FileLinkCategorizationsDto = v.InferOutput<typeof FileLinkCategorizationsDtoSchema>

export const FileMetadataDTOSchema = v.pipe(
  v.partial(
    v.object({
      categoryKey: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      lastModifiedOn: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      size: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'FileMetadataDTO' }),
)

export type FileMetadataDTO = v.InferOutput<typeof FileMetadataDTOSchema>

export const FileShareStatusDtoSchema = v.pipe(
  v.partial(v.object({ fileId: v.string(), message: v.string(), successful: v.boolean() })),
  v.metadata({ ref: 'FileShareStatusDto' }),
)

export type FileShareStatusDto = v.InferOutput<typeof FileShareStatusDtoSchema>

export const FileToUploadDtoSchema = v.pipe(
  v.partial(v.object({ file: v.file() })),
  v.metadata({ ref: 'FileToUploadDto' }),
)

export type FileToUploadDto = v.InferOutput<typeof FileToUploadDtoSchema>

export const FilesArchiveDtoSchema = v.pipe(
  v.partial(v.object({ archiveUrl: v.string() })),
  v.metadata({ ref: 'FilesArchiveDto' }),
)

export type FilesArchiveDto = v.InferOutput<typeof FilesArchiveDtoSchema>

export const FilesDtoSchema = v.pipe(
  v.partial(
    v.object({
      files: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  v.metadata({ ref: 'FilesDto' }),
)

export type FilesDto = v.InferOutput<typeof FilesDtoSchema>

export const FilesShareStatusDtoSchema = v.pipe(
  v.partial(
    v.object({
      statuses: v.pipe(
        v.array(FileShareStatusDtoSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  v.metadata({ ref: 'FilesShareStatusDto' }),
)

export type FilesShareStatusDto = v.InferOutput<typeof FilesShareStatusDtoSchema>

export const FilterDTOSchema = v.pipe(
  v.partial(v.object({ properties: v.array(v.object({})) })),
  v.metadata({ ref: 'FilterDTO' }),
)

export type FilterDTO = v.InferOutput<typeof FilterDTOSchema>

export const FilterPropertyDTOSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      settings: v.object({}),
      settingsPresent: v.boolean(),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'FilterPropertyDTO' }),
)

export type FilterPropertyDTO = v.InferOutput<typeof FilterPropertyDTOSchema>

export const FinanceDTOSchema = v.pipe(
  v.partial(
    v.object({
      ROI: v.number(),
      currencyId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      margin: v.number(),
      payables: v.array(ChargeDTOSchema),
      profit: v.number(),
      receivables: v.array(ChargeDTOSchema),
      totalAgreed: v.number(),
      totalCost: v.number(),
    }),
  ),
  v.metadata({ ref: 'FinanceDTO' }),
)

export type FinanceDTO = v.InferOutput<typeof FinanceDTOSchema>

export const FormDataContentDispositionSchema = v.pipe(
  v.partial(
    v.object({
      creationDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      fileName: v.string(),
      modificationDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      name: v.string(),
      parameters: v.record(v.string(), v.string()),
      readDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      size: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'FormDataContentDisposition' }),
)

export type FormDataContentDisposition = v.InferOutput<typeof FormDataContentDispositionSchema>

export const FormDataBodyPartSchema = v.pipe(
  v.partial(
    v.object({
      contentDisposition: ContentDispositionSchema,
      entity: v.object({}),
      formDataContentDisposition: FormDataContentDispositionSchema,
      headers: v.pipe(
        v.partial(v.looseObject({ empty: v.boolean() })),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['empty'].includes(key) || v.safeParse(v.array(v.string()), value).success,
          ),
        ),
      ),
      mediaType: v.partial(
        v.object({
          parameters: v.record(v.string(), v.string()),
          subtype: v.string(),
          type: v.string(),
          wildcardSubtype: v.boolean(),
          wildcardType: v.boolean(),
        }),
      ),
      messageBodyWorkers: MessageBodyWorkersSchema,
      name: v.string(),
      parameterizedHeaders: v.pipe(
        v.partial(v.looseObject({ empty: v.boolean() })),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['empty'].includes(key) ||
              v.safeParse(v.array(ParameterizedHeaderSchema), value).success,
          ),
        ),
      ),
      parent: MultiPartSchema,
      providers: v.object({}),
      simple: v.boolean(),
      value: v.string(),
    }),
  ),
  v.metadata({ ref: 'FormDataBodyPart' }),
)

export type FormDataBodyPart = v.InferOutput<typeof FormDataBodyPartSchema>

export const FormDataMultiPartSchema = v.pipe(
  v.partial(
    v.object({
      bodyParts: v.array(BodyPartSchema),
      contentDisposition: ContentDispositionSchema,
      entity: v.object({}),
      fields: v.record(v.string(), v.array(FormDataBodyPartSchema)),
      headers: v.pipe(
        v.partial(v.looseObject({ empty: v.boolean() })),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['empty'].includes(key) || v.safeParse(v.array(v.string()), value).success,
          ),
        ),
      ),
      mediaType: v.partial(
        v.object({
          parameters: v.record(v.string(), v.string()),
          subtype: v.string(),
          type: v.string(),
          wildcardSubtype: v.boolean(),
          wildcardType: v.boolean(),
        }),
      ),
      messageBodyWorkers: MessageBodyWorkersSchema,
      parameterizedHeaders: v.pipe(
        v.partial(v.looseObject({ empty: v.boolean() })),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['empty'].includes(key) ||
              v.safeParse(v.array(ParameterizedHeaderSchema), value).success,
          ),
        ),
      ),
      parent: MultiPartSchema,
      providers: v.object({}),
    }),
  ),
  v.metadata({ ref: 'FormDataMultiPart' }),
)

export type FormDataMultiPart = v.InferOutput<typeof FormDataMultiPartSchema>

export const ParameterSchema = v.pipe(
  v.partial(v.object({ type: v.string(), value: v.string() })),
  v.metadata({ ref: 'Parameter' }),
)

export type Parameter = v.InferOutput<typeof ParameterSchema>

export const GetLicenseResultSchema = v.pipe(
  v.partial(v.object({ clientId: v.string(), parameters: v.record(v.string(), ParameterSchema) })),
  v.metadata({ ref: 'GetLicenseResult' }),
)

export type GetLicenseResult = v.InferOutput<typeof GetLicenseResultSchema>

export const ImportRequestDTOSchema = v.pipe(
  v.partial(v.object({ fileToken: v.string() })),
  v.metadata({ ref: 'ImportRequestDTO' }),
)

export type ImportRequestDTO = v.InferOutput<typeof ImportRequestDTOSchema>

export const ImportResultDTOSchema = v.pipe(
  v.partial(
    v.object({
      currentSystemVersion: v.string(),
      importedReportsNames: v.array(v.string()),
      invalidReportsNames: v.array(v.string()),
      targetSystemVersion: v.string(),
    }),
  ),
  v.metadata({ ref: 'ImportResultDTO' }),
)

export type ImportResultDTO = v.InferOutput<typeof ImportResultDTOSchema>

export const IndustriesDTOSchema = v.pipe(
  v.partial(v.object({ empty: v.boolean() })),
  v.metadata({ ref: 'IndustriesDTO' }),
)

export type IndustriesDTO = v.InferOutput<typeof IndustriesDTOSchema>

export const IndustryDTOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        active: v.pipe(
          v.boolean(),
          v.description('should this value be available on the XTRF selection lists'),
        ),
        default: v.pipe(
          v.boolean(),
          v.description('should this value be set by default in XTRF selection lists'),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('internal identifier'),
        ),
        name: v.pipe(
          v.string(),
          v.description("localised name (formatted in the current user's locale)"),
        ),
        preferred: v.pipe(
          v.boolean(),
          v.description(
            'should this value be available on the top of XTRF selection lists, in the Preferred section',
          ),
        ),
      }),
    ),
    v.description('industry related with translation (ie. biotechnology)'),
  ),
  v.metadata({ ref: 'IndustryDTO' }),
)

export type IndustryDTO = v.InferOutput<typeof IndustryDTOSchema>

export const InputFilesDTOSchema = v.pipe(
  v.partial(
    v.object({
      logFiles: v.array(FileDTOSchema),
      referenceFiles: v.array(FileDTOSchema),
      terminology: v.array(FileDTOSchema),
      tm: v.array(FileDTOSchema),
      workFiles: v.array(FileDTOSchema),
    }),
  ),
  v.metadata({ ref: 'InputFilesDTO' }),
)

export type InputFilesDTO = v.InferOutput<typeof InputFilesDTOSchema>

export const InvitationStatisticsDTOSchema = v.pipe(
  v.partial(
    v.object({
      alreadyRegisteredPersonsCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      invitedPersonsCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      providersWithAlreadyRegisteredPersonCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      providersWithInvitedPersonCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      providersWithoutPersonCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'InvitationStatisticsDTO' }),
)

export type InvitationStatisticsDTO = v.InferOutput<typeof InvitationStatisticsDTOSchema>

export const JobCommunicationDtoSchema = v.pipe(
  v.partial(
    v.object({
      instructionsForAllJobs: v.string(),
      instructionsForJob: v.string(),
      noteFromVendor: v.string(),
    }),
  ),
  v.metadata({ ref: 'JobCommunicationDto' }),
)

export type JobCommunicationDto = v.InferOutput<typeof JobCommunicationDtoSchema>

export const JobFilesDTOSchema = v.pipe(
  v.partial(v.object({ inputFiles: v.array(FileDTOSchema), outputFiles: v.array(FileDTOSchema) })),
  v.metadata({ ref: 'JobFilesDTO' }),
)

export type JobFilesDTO = v.InferOutput<typeof JobFilesDTOSchema>

export const JobDTOSchema = v.pipe(
  v.partial(
    v.object({
      files: JobFilesDTOSchema,
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      idNumber: v.string(),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'JobDTO' }),
)

export type JobDTO = v.InferOutput<typeof JobDTOSchema>

export const JobDatesDtoSchema = v.pipe(
  v.partial(
    v.object({
      actualEndDate: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      actualStartDate: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      deadline: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      startDate: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'JobDatesDto' }),
)

export type JobDatesDto = v.InferOutput<typeof JobDatesDtoSchema>

export const JobDocumentsDtoSchema = v.pipe(
  v.partial(v.object({ purchaseOrderStatus: v.string() })),
  v.metadata({ ref: 'JobDocumentsDto' }),
)

export type JobDocumentsDto = v.InferOutput<typeof JobDocumentsDtoSchema>

export const JobFilesDtoSchema = v.pipe(
  v.partial(
    v.object({
      deliveredInJobFiles: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      sharedReferenceFiles: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      sharedWorkFiles: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  v.metadata({ ref: 'JobFilesDto' }),
)

export type JobFilesDto = v.InferOutput<typeof JobFilesDtoSchema>

export const JobLanguageCombinationDtoSchema = v.pipe(
  v.partial(
    v.object({
      sourceLanguageId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      specializationId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      targetLanguageId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'JobLanguageCombinationDto' }),
)

export type JobLanguageCombinationDto = v.InferOutput<typeof JobLanguageCombinationDtoSchema>

export const StepTypeSemanticsDtoSchema = v.pipe(
  v.partial(v.object({ canVerifyFiles: v.boolean(), isScripted: v.boolean() })),
  v.metadata({ ref: 'StepTypeSemanticsDto' }),
)

export type StepTypeSemanticsDto = v.InferOutput<typeof StepTypeSemanticsDtoSchema>

export const StepTypeDtoSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      jobTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      semantics: StepTypeSemanticsDtoSchema,
    }),
  ),
  v.metadata({ ref: 'StepTypeDto' }),
)

export type StepTypeDto = v.InferOutput<typeof StepTypeDtoSchema>

export const JobDtoSchema = v.pipe(
  v.partial(
    v.object({
      communication: JobCommunicationDtoSchema,
      dates: JobDatesDtoSchema,
      documents: JobDocumentsDtoSchema,
      files: JobFilesDtoSchema,
      id: v.string(),
      idNumber: v.string(),
      languages: v.array(JobLanguageCombinationDtoSchema),
      name: v.string(),
      status: v.string(),
      stepNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      stepType: StepTypeDtoSchema,
      vendorId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      vendorPriceProfileId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'JobDto' }),
)

export type JobDto = v.InferOutput<typeof JobDtoSchema>

export const JobStatusDTOSchema = v.pipe(
  v.partial(v.object({ externalId: v.string(), status: v.string() })),
  v.metadata({ ref: 'JobStatusDTO' }),
)

export type JobStatusDTO = v.InferOutput<typeof JobStatusDTOSchema>

export const JobTypeDTOSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('should this value be available on the XTRF selection lists'),
      ),
      calculationUnitIds: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      default: v.pipe(
        v.boolean(),
        v.description('should this value be set by default in XTRF selection lists'),
      ),
      filesNeeded: v.boolean(),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('internal identifier'),
      ),
      name: v.pipe(
        v.string(),
        v.description("localised name (formatted in the current user's locale)"),
      ),
      preferred: v.pipe(
        v.boolean(),
        v.description(
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
        ),
      ),
      providedByClient: v.boolean(),
      relationToLanguage: v.picklist([
        'LANGUAGE_COMBINATION_RELATED',
        'SOURCE_LANGUAGE_RELATED_ONLY',
        'TARGET_LANGUAGE_RELATED_ONLY',
        'LANGUAGE_INDEPENDENT',
      ]),
      vendorProductivity: v.number(),
      vendorProductivityCalculationUnitId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'JobTypeDTO' }),
)

export type JobTypeDTO = v.InferOutput<typeof JobTypeDTOSchema>

export const LanguageCombinationDTOSchema = v.pipe(
  v.partial(
    v.object({
      sourceLanguageId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      specializationId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      targetLanguageId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'LanguageCombinationDTO' }),
)

export type LanguageCombinationDTO = v.InferOutput<typeof LanguageCombinationDTOSchema>

export const LanguageDTOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        active: v.pipe(
          v.boolean(),
          v.description('should this value be available on the XTRF selection lists'),
        ),
        default: v.pipe(
          v.boolean(),
          v.description('should this value be set by default in XTRF selection lists'),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('internal identifier'),
        ),
        iso6391: v.pipe(
          v.string(),
          v.description(
            '<a href="http://en.wikipedia.org/wiki/List_of_ISO_639-1_codes">ISO 639-1 code</a>',
          ),
        ),
        iso6392: v.pipe(
          v.string(),
          v.description(
            '<a href="http://en.wikipedia.org/wiki/List_of_ISO_639-2_codes">ISO 639-2 code</a>',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description("localised name (formatted in the current user's locale)"),
        ),
        preferred: v.pipe(
          v.boolean(),
          v.description(
            'should this value be available on the top of XTRF selection lists, in the Preferred section',
          ),
        ),
        symbol: v.pipe(v.string(), v.description('specific symbol or abbreviation')),
      }),
    ),
    v.description('language (ie. Polish)'),
  ),
  v.metadata({ ref: 'LanguageDTO' }),
)

export type LanguageDTO = v.InferOutput<typeof LanguageDTOSchema>

export const LanguageRelationDtoSchema = v.pipe(
  v.partial(
    v.object({
      languageCombinations: v.array(LanguageCombinationDtoSchema),
      languages: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  v.metadata({ ref: 'LanguageRelationDto' }),
)

export type LanguageRelationDto = v.InferOutput<typeof LanguageRelationDtoSchema>

export const LanguageSpecializationDTOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        active: v.pipe(
          v.boolean(),
          v.description('should this value be available on the XTRF selection lists'),
        ),
        default: v.pipe(
          v.boolean(),
          v.description('should this value be set by default in XTRF selection lists'),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('internal identifier'),
        ),
        name: v.pipe(
          v.string(),
          v.description("localised name (formatted in the current user's locale)"),
        ),
        preferred: v.pipe(
          v.boolean(),
          v.description(
            'should this value be available on the top of XTRF selection lists, in the Preferred section',
          ),
        ),
      }),
    ),
    v.description('language specialization (ie. railways)'),
  ),
  v.metadata({ ref: 'LanguageSpecializationDTO' }),
)

export type LanguageSpecializationDTO = v.InferOutput<typeof LanguageSpecializationDTOSchema>

export const LastModificationDTOSchema = v.pipe(
  v.partial(v.object({ date: v.string(), modifier: v.string() })),
  v.metadata({ ref: 'LastModificationDTO' }),
)

export type LastModificationDTO = v.InferOutput<typeof LastModificationDTOSchema>

export const LeadSourceDTOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        active: v.pipe(
          v.boolean(),
          v.description('should this value be available on the XTRF selection lists'),
        ),
        availableForCustomer: v.pipe(
          v.boolean(),
          v.description('should be available for customer'),
        ),
        availableForProvider: v.pipe(
          v.boolean(),
          v.description('should be available for provider'),
        ),
        default: v.pipe(
          v.boolean(),
          v.description('should this value be set by default in XTRF selection lists'),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('internal identifier'),
        ),
        name: v.pipe(
          v.string(),
          v.description("localised name (formatted in the current user's locale)"),
        ),
        preferred: v.pipe(
          v.boolean(),
          v.description(
            'should this value be available on the top of XTRF selection lists, in the Preferred section',
          ),
        ),
      }),
    ),
    v.description('origin of a customer (ie. recomendation from another customer)'),
  ),
  v.metadata({ ref: 'LeadSourceDTO' }),
)

export type LeadSourceDTO = v.InferOutput<typeof LeadSourceDTOSchema>

export const LocalSettingsDTOSchema = v.pipe(
  v.partial(
    v.object({
      maxLinesInRow: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxRows: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'LocalSettingsDTO' }),
)

export type LocalSettingsDTO = v.InferOutput<typeof LocalSettingsDTOSchema>

export const LongDTOSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'LongDTO' }),
)

export type LongDTO = v.InferOutput<typeof LongDTOSchema>

export const MacroRequestDTOSchema = v.pipe(
  v.partial(
    v.object({
      async: v.pipe(
        v.boolean(),
        v.description(
          'indicates whether the macro should be executed asynchronously or synchronously (default: false)',
        ),
      ),
      ids: v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'list of internal identifiers of elements to be processed by the macro, can be empty for certain macros',
            ),
          ),
        ),
        v.description(
          'list of internal identifiers of elements to be processed by the macro, can be empty for certain macros',
        ),
      ),
      params: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.object({}),
            v.description(
              'map of custom key-value pairs that can optionally parametrize the macro execution',
            ),
          ),
        ),
        v.description(
          'map of custom key-value pairs that can optionally parametrize the macro execution',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MacroRequestDTO' }),
)

export type MacroRequestDTO = v.InferOutput<typeof MacroRequestDTOSchema>

export const PersonDepartmentDTOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        active: v.pipe(
          v.boolean(),
          v.description('should this value be available on the XTRF selection lists'),
        ),
        default: v.pipe(
          v.boolean(),
          v.description('should this value be set by default in XTRF selection lists'),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('internal identifier'),
        ),
        name: v.pipe(
          v.string(),
          v.description("localised name (formatted in the current user's locale)"),
        ),
        preferred: v.pipe(
          v.boolean(),
          v.description(
            'should this value be available on the top of XTRF selection lists, in the Preferred section',
          ),
        ),
      }),
    ),
    v.description("person's department (ie. human resources)"),
  ),
  v.metadata({ ref: 'PersonDepartmentDTO' }),
)

export type PersonDepartmentDTO = v.InferOutput<typeof PersonDepartmentDTOSchema>

export const PersonPositionDTOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        active: v.pipe(
          v.boolean(),
          v.description('should this value be available on the XTRF selection lists'),
        ),
        default: v.pipe(
          v.boolean(),
          v.description('should this value be set by default in XTRF selection lists'),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('internal identifier'),
        ),
        name: v.pipe(
          v.string(),
          v.description("localised name (formatted in the current user's locale)"),
        ),
        preferred: v.pipe(
          v.boolean(),
          v.description(
            'should this value be available on the top of XTRF selection lists, in the Preferred section',
          ),
        ),
      }),
    ),
    v.description("person's position (ie. proofreader)"),
  ),
  v.metadata({ ref: 'PersonPositionDTO' }),
)

export type PersonPositionDTO = v.InferOutput<typeof PersonPositionDTOSchema>

export const ProvinceDTOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        active: v.pipe(
          v.boolean(),
          v.description('should this value be available on the XTRF selection lists'),
        ),
        countryId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description("country's identifier"),
        ),
        default: v.pipe(
          v.boolean(),
          v.description('should this value be set by default in XTRF selection lists'),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('internal identifier'),
        ),
        name: v.pipe(
          v.string(),
          v.description("localised name (formatted in the current user's locale)"),
        ),
        preferred: v.pipe(
          v.boolean(),
          v.description(
            'should this value be available on the top of XTRF selection lists, in the Preferred section',
          ),
        ),
      }),
    ),
    v.description('territorial unit within a country (ie. Nebraska)'),
  ),
  v.metadata({ ref: 'ProvinceDTO' }),
)

export type ProvinceDTO = v.InferOutput<typeof ProvinceDTOSchema>

export const ManyValuesPerTypeDTOSchema = v.pipe(
  v.partial(
    v.object({
      calculationUnit: v.array(CalculationUnitDTOSchema),
      category: v.array(CategoryDTOSchema),
      country: v.array(CountryDTOSchema),
      currency: v.array(CurrencyDTOSchema),
      industry: v.array(IndustryDTOSchema),
      jobType: v.array(JobTypeDTOSchema),
      language: v.array(LanguageDTOSchema),
      leadSource: v.array(LeadSourceDTOSchema),
      personDepartment: v.array(PersonDepartmentDTOSchema),
      personPosition: v.array(PersonPositionDTOSchema),
      province: v.array(ProvinceDTOSchema),
      specialization: v.array(LanguageSpecializationDTOSchema),
    }),
  ),
  v.metadata({ ref: 'ManyValuesPerTypeDTO' }),
)

export type ManyValuesPerTypeDTO = v.InferOutput<typeof ManyValuesPerTypeDTOSchema>

export const OrderDTOSchema = v.pipe(
  v.partial(v.object({ column: v.string(), type: v.string() })),
  v.metadata({ ref: 'OrderDTO' }),
)

export type OrderDTO = v.InferOutput<typeof OrderDTOSchema>

export const PayableCreateDTOSchema = v.pipe(
  v.partial(
    v.object({
      calculationUnitId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      catLogFile: FileDTOSchema,
      currencyId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      description: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ignoreMinimumCharge: v.boolean(),
      invoiceId: v.string(),
      jobId: v.object({}),
      jobTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      languageCombination: ChargeLanguageCombinationDTOSchema,
      languageCombinationIdNumber: v.string(),
      minimumCharge: v.number(),
      quantity: v.number(),
      rate: v.number(),
      rateOrigin: v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
      total: v.number(),
      type: v.picklist(['SIMPLE', 'CAT']),
    }),
  ),
  v.metadata({ ref: 'PayableCreateDTO' }),
)

export type PayableCreateDTO = v.InferOutput<typeof PayableCreateDTOSchema>

export const PayableDTOSchema = v.pipe(
  v.partial(
    v.object({
      calculationUnitId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      currencyId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      description: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ignoreMinimumCharge: v.boolean(),
      invoiceId: v.string(),
      jobId: v.object({}),
      jobTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      languageCombination: ChargeLanguageCombinationDTOSchema,
      languageCombinationIdNumber: v.string(),
      minimumCharge: v.number(),
      quantity: v.number(),
      rate: v.number(),
      rateOrigin: v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
      total: v.number(),
      type: v.picklist(['SIMPLE', 'CAT']),
    }),
  ),
  v.metadata({ ref: 'PayableDTO' }),
)

export type PayableDTO = v.InferOutput<typeof PayableDTOSchema>

export const PaymentDTOSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.number(),
      notes: v.string(),
      paymentDate: TimeDTOSchema,
      paymentMethodId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentDTO' }),
)

export type PaymentDTO = v.InferOutput<typeof PaymentDTOSchema>

export const PeopleDTOSchema = v.pipe(
  v.partial(
    v.object({
      projectManagerId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'PeopleDTO' }),
)

export type PeopleDTO = v.InferOutput<typeof PeopleDTOSchema>

export const PermissionsDTOSchema = v.pipe(
  v.partial(
    v.object({
      sharedGroups: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  v.metadata({ ref: 'PermissionsDTO' }),
)

export type PermissionsDTO = v.InferOutput<typeof PermissionsDTOSchema>

export const PreferredRequestDTOSchema = v.pipe(
  v.partial(v.object({ preferred: v.boolean() })),
  v.metadata({ ref: 'PreferredRequestDTO' }),
)

export type PreferredRequestDTO = v.InferOutput<typeof PreferredRequestDTOSchema>

export const ProjectCreateDTOSchema = v.pipe(
  v.partial(
    v.object({
      clientId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      externalId: v.string(),
      name: v.string(),
      serviceId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'ProjectCreateDTO' }),
)

export type ProjectCreateDTO = v.InferOutput<typeof ProjectCreateDTOSchema>

export const ProjectDTOv1Schema = v.pipe(
  v.partial(
    v.object({
      categoriesIds: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      contactPersonId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      contacts: ContactsDTOSchema,
      customFields: v.partial(
        v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() }),
      ),
      customerId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      dates: ProjectDatesDTOSchema,
      finance: FinanceDTOSchema,
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      idNumber: v.string(),
      instructions: InstructionsDTOSchema,
      isClassicProject: v.boolean(),
      name: v.string(),
      projectId: v.string(),
      projectManagerId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      specializationId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      status: v.picklist(['REQUESTED_PROJECT', 'OPENED', 'CLOSED', 'CANCELLED', 'CLAIM']),
      tasks: v.array(TaskDTOSchema),
    }),
  ),
  v.metadata({ ref: 'ProjectDTOv1' }),
)

export type ProjectDTOv1 = v.InferOutput<typeof ProjectDTOv1Schema>

export const ProjectLanguagesDTOSchema = v.pipe(
  v.partial(
    v.object({
      languageCombinations: v.array(LanguageCombinationDTOSchema),
      sourceLanguageId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      specializationId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      targetLanguageIds: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ProjectLanguagesDTO' }),
)

export type ProjectLanguagesDTO = v.InferOutput<typeof ProjectLanguagesDTOSchema>

export const VolumeDTOSchema = v.pipe(
  v.partial(
    v.object({
      unitId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      value: v.number(),
    }),
  ),
  v.metadata({ ref: 'VolumeDTO' }),
)

export type VolumeDTO = v.InferOutput<typeof VolumeDTOSchema>

export const ProjectDTOv2Schema = v.pipe(
  v.partial(
    v.object({
      budgetCode: v.string(),
      categoryIds: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      clientDeadline: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      clientId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      clientNotes: v.string(),
      clientReferenceNumber: v.string(),
      documents: DocumentsDTOSchema,
      id: v.string(),
      instructionsForAllJobs: v.string(),
      internalNotes: v.string(),
      isClassicProject: v.boolean(),
      languages: ProjectLanguagesDTOSchema,
      name: v.string(),
      orderedOn: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      origin: v.string(),
      people: PeopleDTOSchema,
      projectId: v.string(),
      projectIdNumber: v.string(),
      quoteIdNumber: v.string(),
      serviceId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      status: v.string(),
      volume: VolumeDTOSchema,
    }),
  ),
  v.metadata({ ref: 'ProjectDTOv2' }),
)

export type ProjectDTOv2 = v.InferOutput<typeof ProjectDTOv2Schema>

export const ProjectFileAddedByDtoSchema = v.pipe(
  v.partial(
    v.object({
      userType: v.string(),
      vendorId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'ProjectFileAddedByDto' }),
)

export type ProjectFileAddedByDto = v.InferOutput<typeof ProjectFileAddedByDtoSchema>

export const RemoteCATToolReferencesDtoSchema = v.pipe(
  v.partial(
    v.object({ catResourceId: v.string(), catToolDocumentId: v.string(), editorUrl: v.string() }),
  ),
  v.metadata({ ref: 'RemoteCATToolReferencesDto' }),
)

export type RemoteCATToolReferencesDto = v.InferOutput<typeof RemoteCATToolReferencesDtoSchema>

export const ProjectFileDtoSchema = v.pipe(
  v.partial(
    v.object({
      addedBy: ProjectFileAddedByDtoSchema,
      addedInJob: v.string(),
      addedInLastStep: v.boolean(),
      addedInStep: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      categoryKey: v.string(),
      id: v.string(),
      isAccepted: v.boolean(),
      isLink: v.boolean(),
      isRemote: v.boolean(),
      languageRelation: LanguageRelationDtoSchema,
      lastModifiedOn: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      remoteCATToolReferences: RemoteCATToolReferencesDtoSchema,
      sharedWithJobs: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      size: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      url: v.string(),
    }),
  ),
  v.metadata({ ref: 'ProjectFileDto' }),
)

export type ProjectFileDto = v.InferOutput<typeof ProjectFileDtoSchema>

export const ProjectStatusDTOSchema = v.pipe(
  v.partial(v.object({ status: v.string() })),
  v.metadata({ ref: 'ProjectStatusDTO' }),
)

export type ProjectStatusDTO = v.InferOutput<typeof ProjectStatusDTOSchema>

export const ProviderPersonDTOSchema = v.pipe(
  v.partial(
    v.object({
      active: v.boolean(),
      contact: PersonContactDTOSchema,
      customFields: v.partial(
        v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() }),
      ),
      gender: v.picklist(['FEMALE', 'MALE']),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      lastName: v.string(),
      motherTonguesIds: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      name: v.string(),
      positionId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      providerId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'ProviderPersonDTO' }),
)

export type ProviderPersonDTO = v.InferOutput<typeof ProviderPersonDTOSchema>

export const ProviderDTOSchema = v.pipe(
  v.partial(
    v.object({
      billingAddress: AddressDTOSchema,
      branchId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      competencies: CompetenciesDTOSchema,
      contact: ContactDTOSchema,
      correspondenceAddress: AddressDTOSchema,
      customFields: v.partial(
        v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() }),
      ),
      fullName: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      idNumber: v.string(),
      leadSourceId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      notes: v.string(),
      persons: v.array(ProviderPersonDTOSchema),
      status: v.picklist([
        'ACTIVE',
        'INACTIVE',
        'WAITING_FOR_APPROVAL',
        'REJECTED',
        'TOO_EXPENSIVE',
        'INCOMPLETE_DATA',
        'POTENTIAL',
        'NOT_CONFIRMED',
      ]),
    }),
  ),
  v.metadata({ ref: 'ProviderDTO' }),
)

export type ProviderDTO = v.InferOutput<typeof ProviderDTOSchema>

export const ProviderInvoiceCreateDTOSchema = v.pipe(
  v.partial(
    v.object({
      jobsIds: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ProviderInvoiceCreateDTO' }),
)

export type ProviderInvoiceCreateDTO = v.InferOutput<typeof ProviderInvoiceCreateDTOSchema>

export const ProviderInvoiceCreateResultDTOSchema = v.pipe(
  v.partial(
    v.object({
      invoiceUrl: v.string(),
      invoicesIds: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ProviderInvoiceCreateResultDTO' }),
)

export type ProviderInvoiceCreateResultDTO = v.InferOutput<
  typeof ProviderInvoiceCreateResultDTOSchema
>

export const ProviderInvoiceDatesDTOSchema = v.pipe(
  v.partial(
    v.object({
      draftDate: TimeDTOSchema,
      finalDate: TimeDTOSchema,
      invoiceUploadedDate: TimeDTOSchema,
      paymentDueDate: TimeDTOSchema,
    }),
  ),
  v.metadata({ ref: 'ProviderInvoiceDatesDTO' }),
)

export type ProviderInvoiceDatesDTO = v.InferOutput<typeof ProviderInvoiceDatesDTOSchema>

export const ProviderInvoiceDTOSchema = v.pipe(
  v.partial(
    v.object({
      currencyId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      dates: ProviderInvoiceDatesDTOSchema,
      draftNumber: v.string(),
      finalNumber: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      internalNumber: v.string(),
      jobsNetValue: v.number(),
      notesFromProvider: v.string(),
      paymentStatus: v.picklist(['NOT_PAID', 'FULLY_PAID', 'IRRECOVERABLE', 'PARTIALLY_PAID']),
      providerId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      status: v.picklist(['POSTPONED', 'TO_BE_SENT', 'SENT', 'CONFIRMED', 'BILL_CREATED']),
      totalGross: v.number(),
      totalGrossInWords: v.string(),
      totalNetto: v.number(),
    }),
  ),
  v.metadata({ ref: 'ProviderInvoiceDTO' }),
)

export type ProviderInvoiceDTO = v.InferOutput<typeof ProviderInvoiceDTOSchema>

export const QuoteCreateDTOSchema = v.pipe(
  v.partial(
    v.object({
      clientId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      opportunityOfferId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      serviceId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'QuoteCreateDTO' }),
)

export type QuoteCreateDTO = v.InferOutput<typeof QuoteCreateDTOSchema>

export const QuoteDatesDTOSchema = v.pipe(
  v.partial(
    v.object({
      createdOn: TimeDTOSchema,
      deadline: TimeDTOSchema,
      offerExpiry: TimeDTOSchema,
      startDate: TimeDTOSchema,
    }),
  ),
  v.metadata({ ref: 'QuoteDatesDTO' }),
)

export type QuoteDatesDTO = v.InferOutput<typeof QuoteDatesDTOSchema>

export const QuoteDTOv1Schema = v.pipe(
  v.partial(
    v.object({
      automaticallyAcceptSentQuote: v.boolean(),
      categoriesIds: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      contactPersonId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      customFields: v.partial(
        v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() }),
      ),
      customerId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      dates: QuoteDatesDTOSchema,
      finance: FinanceDTOSchema,
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      idNumber: v.string(),
      instructions: InstructionsDTOSchema,
      isClassicQuote: v.boolean(),
      name: v.string(),
      quoteId: v.string(),
      salesPersonId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      status: v.string(),
      tasks: v.array(TaskDTOSchema),
    }),
  ),
  v.metadata({ ref: 'QuoteDTOv1' }),
)

export type QuoteDTOv1 = v.InferOutput<typeof QuoteDTOv1Schema>

export const QuoteDTOv2Schema = v.pipe(
  v.partial(
    v.object({
      budgetCode: v.string(),
      businessDays: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      categoryIds: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      clientDeadline: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      clientId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      clientNotes: v.string(),
      clientReferenceNumber: v.string(),
      createdOn: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      documents: DocumentsDTOSchema,
      expectedDeliveryDate: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.string(),
      instructionsForAllJobs: v.string(),
      internalNotes: v.string(),
      isClassicQuote: v.boolean(),
      languages: ProjectLanguagesDTOSchema,
      name: v.string(),
      origin: v.string(),
      people: PeopleDTOSchema,
      quoteExpiry: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      quoteId: v.string(),
      quoteIdNumber: v.string(),
      serviceId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      status: v.string(),
      volume: VolumeDTOSchema,
    }),
  ),
  v.metadata({ ref: 'QuoteDTOv2' }),
)

export type QuoteDTOv2 = v.InferOutput<typeof QuoteDTOv2Schema>

export const ReceivableCreateDTOSchema = v.pipe(
  v.partial(
    v.object({
      calculationUnitId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      catLogFile: FileDTOSchema,
      currencyId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      description: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ignoreMinimumCharge: v.boolean(),
      invoiceId: v.string(),
      jobTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      languageCombination: ChargeLanguageCombinationDTOSchema,
      languageCombinationIdNumber: v.string(),
      minimumCharge: v.number(),
      quantity: v.number(),
      rate: v.number(),
      rateOrigin: v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
      taskId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      total: v.number(),
      type: v.picklist(['SIMPLE', 'CAT']),
    }),
  ),
  v.metadata({ ref: 'ReceivableCreateDTO' }),
)

export type ReceivableCreateDTO = v.InferOutput<typeof ReceivableCreateDTOSchema>

export const ReceivableDTOSchema = v.pipe(
  v.partial(
    v.object({
      calculationUnitId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      currencyId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      description: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ignoreMinimumCharge: v.boolean(),
      invoiceId: v.string(),
      jobTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      languageCombination: ChargeLanguageCombinationDTOSchema,
      languageCombinationIdNumber: v.string(),
      minimumCharge: v.number(),
      quantity: v.number(),
      rate: v.number(),
      rateOrigin: v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
      taskId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      total: v.number(),
      type: v.picklist(['SIMPLE', 'CAT']),
    }),
  ),
  v.metadata({ ref: 'ReceivableDTO' }),
)

export type ReceivableDTO = v.InferOutput<typeof ReceivableDTOSchema>

export const ReportResultDTOSchema = v.pipe(
  v.partial(v.object({ url: v.string() })),
  v.metadata({ ref: 'ReportResultDTO' }),
)

export type ReportResultDTO = v.InferOutput<typeof ReportResultDTOSchema>

export const SendRemindersRequestDTOSchema = v.pipe(
  v.partial(
    v.object({
      ids: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SendRemindersRequestDTO' }),
)

export type SendRemindersRequestDTO = v.InferOutput<typeof SendRemindersRequestDTOSchema>

export const SendRemindersResponseDTOSchema = v.pipe(
  v.partial(
    v.object({
      numberOfSentEmails: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'SendRemindersResponseDTO' }),
)

export type SendRemindersResponseDTO = v.InferOutput<typeof SendRemindersResponseDTOSchema>

export const ServiceDTOSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('should this value be available on the XTRF selection lists'),
      ),
      default: v.pipe(
        v.boolean(),
        v.description('should this value be set by default in XTRF selection lists'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('internal identifier'),
      ),
      name: v.pipe(
        v.string(),
        v.description("localised name (formatted in the current user's locale)"),
      ),
      preferred: v.pipe(
        v.boolean(),
        v.description(
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceDTO' }),
)

export type ServiceDTO = v.InferOutput<typeof ServiceDTOSchema>

export const SettingsDTOSchema = v.pipe(
  v.partial(v.object({ local: LocalSettingsDTOSchema, name: v.string() })),
  v.metadata({ ref: 'SettingsDTO' }),
)

export type SettingsDTO = v.InferOutput<typeof SettingsDTOSchema>

export const SmartContactsDTOSchema = v.pipe(
  v.partial(
    v.object({
      additionalIds: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      primaryId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'SmartContactsDTO' }),
)

export type SmartContactsDTO = v.InferOutput<typeof SmartContactsDTOSchema>

export const SmartCustomFieldDTOSchema = v.pipe(
  v.partial(v.object({ value: v.object({}) })),
  v.metadata({ ref: 'SmartCustomFieldDTO' }),
)

export type SmartCustomFieldDTO = v.InferOutput<typeof SmartCustomFieldDTOSchema>

export const SourceLanguageDTOSchema = v.pipe(
  v.partial(
    v.object({
      sourceLanguageId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'SourceLanguageDTO' }),
)

export type SourceLanguageDTO = v.InferOutput<typeof SourceLanguageDTOSchema>

export const SpecializationDTOSchema = v.pipe(
  v.partial(
    v.object({
      specializationId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'SpecializationDTO' }),
)

export type SpecializationDTO = v.InferOutput<typeof SpecializationDTOSchema>

export const StatusRequestDTOSchema = v.pipe(
  v.partial(
    v.object({
      status: v.picklist(['POSTPONED', 'TO_BE_SENT', 'SENT', 'CONFIRMED', 'BILL_CREATED']),
    }),
  ),
  v.metadata({ ref: 'StatusRequestDTO' }),
)

export type StatusRequestDTO = v.InferOutput<typeof StatusRequestDTOSchema>

export const StringDTOSchema = v.pipe(
  v.partial(v.object({ value: v.string() })),
  v.metadata({ ref: 'StringDTO' }),
)

export type StringDTO = v.InferOutput<typeof StringDTOSchema>

export const SubscriptionDTOSchema = v.pipe(
  v.partial(
    v.object({
      embed: v.pipe(
        v.string(),
        v.description('additional fields which should be embedded in the event'),
      ),
      event: v.pipe(v.string(), v.description('event to which you want to subscribe')),
      filter: v.pipe(v.string(), v.description("filter expression in the form 'attribute=value'")),
      url: v.pipe(v.string(), v.description('url that will be invoked by XTRF on event')),
    }),
  ),
  v.metadata({ ref: 'SubscriptionDTO' }),
)

export type SubscriptionDTO = v.InferOutput<typeof SubscriptionDTOSchema>

export const TargetLanguagesDTOSchema = v.pipe(
  v.partial(
    v.object({
      targetLanguageIds: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TargetLanguagesDTO' }),
)

export type TargetLanguagesDTO = v.InferOutput<typeof TargetLanguagesDTOSchema>

export const TaskCreateDTOSchema = v.pipe(
  v.partial(
    v.object({
      clientTaskPONumber: v.pipe(v.string(), v.description('client task PO number')),
      dates: ProjectDatesDTOSchema,
      files: v.pipe(v.array(TaskFileDTOSchema), v.description('files')),
      instructions: InstructionsDTOSchema,
      languageCombination: CommonLanguageCombinationDTOSchema,
      name: v.pipe(v.string(), v.description('name')),
      people: ClassicPeopleDTOSchema,
      specializationId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('specialization'),
      ),
      workflowId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('workflow'),
      ),
    }),
  ),
  v.metadata({ ref: 'TaskCreateDTO' }),
)

export type TaskCreateDTO = v.InferOutput<typeof TaskCreateDTOSchema>

export const TaskFilesDTOSchema = v.pipe(
  v.partial(
    v.object({
      bundles: v.record(v.string(), v.array(FileDTOSchema)),
      inputFiles: InputFilesDTOSchema,
      jobs: v.array(JobDTOSchema),
      outputFiles: v.array(FileDTOSchema),
    }),
  ),
  v.metadata({ ref: 'TaskFilesDTO' }),
)

export type TaskFilesDTO = v.InferOutput<typeof TaskFilesDTOSchema>

export const TaskProgressDTOSchema = v.pipe(
  v.partial(v.object({ phase: v.string(), status: v.string() })),
  v.metadata({ ref: 'TaskProgressDTO' }),
)

export type TaskProgressDTO = v.InferOutput<typeof TaskProgressDTOSchema>

export const TimeZoneDTOSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.string(),
      id: v.string(),
      offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'TimeZoneDTO' }),
)

export type TimeZoneDTO = v.InferOutput<typeof TimeZoneDTOSchema>

export const UrlResultDTOSchema = v.pipe(
  v.partial(v.object({ url: v.string() })),
  v.metadata({ ref: 'UrlResultDTO' }),
)

export type UrlResultDTO = v.InferOutput<typeof UrlResultDTOSchema>

export const UserDTOSchema = v.pipe(
  v.partial(
    v.object({
      customFields: v.partial(
        v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() }),
      ),
      email: v.string(),
      firstName: v.string(),
      gender: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      lastName: v.string(),
      login: v.string(),
      mobilePhone: v.string(),
      phone: v.string(),
      positionName: v.string(),
      timeZoneId: v.string(),
      userGroupName: v.string(),
    }),
  ),
  v.metadata({ ref: 'UserDTO' }),
)

export type UserDTO = v.InferOutput<typeof UserDTOSchema>

export const VendorPriceProfileDTOSchema = v.pipe(
  v.partial(
    v.object({
      vendorPriceProfileId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'VendorPriceProfileDTO' }),
)

export type VendorPriceProfileDTO = v.InferOutput<typeof VendorPriceProfileDTOSchema>

export const ViewBriefDTOSchema = v.pipe(
  v.partial(
    v.object({
      access: AccessDTOSchema,
      current: v.boolean(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      lastModification: LastModificationDTOSchema,
      mine: v.boolean(),
      name: v.string(),
      owner: v.string(),
    }),
  ),
  v.metadata({ ref: 'ViewBriefDTO' }),
)

export type ViewBriefDTO = v.InferOutput<typeof ViewBriefDTOSchema>

export const ViewDTOSchema = v.pipe(
  v.partial(
    v.object({
      columns: v.array(ColumnDTOSchema),
      order: OrderDTOSchema,
      permissions: PermissionsDTOSchema,
      settings: SettingsDTOSchema,
    }),
  ),
  v.metadata({ ref: 'ViewDTO' }),
)

export type ViewDTO = v.InferOutput<typeof ViewDTOSchema>

export const ViewDetailsDTOSchema = v.pipe(
  v.partial(
    v.object({
      access: AccessDTOSchema,
      actions: v.array(ActionDTOSchema),
      filter: FilterDTOSchema,
      view: ViewDTOSchema,
      viewId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'ViewDetailsDTO' }),
)

export type ViewDetailsDTO = v.InferOutput<typeof ViewDetailsDTOSchema>

export const ViewWithIdDTOSchema = v.pipe(
  v.partial(
    v.object({
      columns: v.array(ColumnDTOSchema),
      order: OrderDTOSchema,
      permissions: PermissionsDTOSchema,
      settings: SettingsDTOSchema,
      viewId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'ViewWithIdDTO' }),
)

export type ViewWithIdDTO = v.InferOutput<typeof ViewWithIdDTOSchema>

export const ViewsBriefDTOSchema = v.pipe(
  v.partial(v.object({ access: AccessDTOSchema, list: v.array(ViewBriefDTOSchema) })),
  v.metadata({ ref: 'ViewsBriefDTO' }),
)

export type ViewsBriefDTO = v.InferOutput<typeof ViewsBriefDTOSchema>

export const XAUTHACCESSTOKENSecurityScheme = {
  in: 'header',
  name: 'X-AUTH-ACCESS-TOKEN',
  type: 'apiKey',
}
