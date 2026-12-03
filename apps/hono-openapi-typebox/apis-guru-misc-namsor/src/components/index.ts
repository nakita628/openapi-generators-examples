import { Type, type Static } from 'typebox'

export const APIBillingPeriodUsageOutSchema = Type.Object(
  {
    apiKey: Type.Optional(Type.String({ description: 'User API Key.' })),
    billingStatus: Type.Optional(
      Type.String({ description: 'Current period billing status ex OPEN.' }),
    ),
    hardLimit: Type.Optional(
      Type.Integer({
        description:
          'Current period hard limit (reaching the limit sends an email notification and blocks the API Key).',
      }),
    ),
    periodEnded: Type.Optional(
      Type.Integer({ description: "Datetime when the the plan's current period endend." }),
    ),
    periodStarted: Type.Optional(
      Type.Integer({ description: "Datetime when the the plan's current period started." }),
    ),
    softLimit: Type.Optional(
      Type.Integer({
        description: 'Current period soft limit (reaching the limit sends an email notification).',
      }),
    ),
    stripeCurrentPeriodEnd: Type.Optional(
      Type.Integer({
        description:
          "Datetime when the the plan's current period endend (in Stripe). Internal and Stripe periodicity should ~coincide.",
      }),
    ),
    stripeCurrentPeriodStart: Type.Optional(
      Type.Integer({
        description:
          "Datetime when the the plan's current period started (in Stripe). Internal and Stripe periodicity should ~coincide.",
      }),
    ),
    subscriptionStarted: Type.Optional(
      Type.Integer({ description: 'Datetime when the user subscribed to the plan.' }),
    ),
    usage: Type.Optional(
      Type.Integer({
        description:
          'Current period usage in units (NB some API endpoints use more than one unit).',
      }),
    ),
  },
  { ref: 'APIBillingPeriodUsageOut', description: 'The current billing period.' },
)

export type APIBillingPeriodUsageOut = Static<typeof APIBillingPeriodUsageOutSchema>

export const APIClassifierOutSchema = Type.Object(
  {
    classifierName: Type.Optional(Type.String({ description: 'The classifier name' })),
    learning: Type.Optional(Type.Boolean({ description: 'True if the classifier is learning' })),
    probabilityCalibrated: Type.Optional(
      Type.Boolean({
        description:
          'True if the classifier has finished the initial learning and calibrated probabilities (meanwhile, during initial learning, probabilities will be equal to -1)',
      }),
    ),
    serving: Type.Optional(
      Type.Boolean({
        description:
          'True if the classifier is serving requests (has reached minimal learning, is not shutting down)',
      }),
    ),
    shuttingDown: Type.Optional(
      Type.Boolean({ description: 'True if the classifier is shutting down' }),
    ),
  },
  { ref: 'APIClassifierOut', description: 'The list of classifiers and versions.' },
)

export type APIClassifierOut = Static<typeof APIClassifierOutSchema>

export const APIClassifierTaxonomyOutSchema = Type.Object(
  {
    classifierName: Type.Optional(
      Type.String({
        description:
          'Name of the classifier as per apiStatus (corresponds also to the name of the service in apiServices)',
      }),
    ),
    classifyingScripts: Type.Optional(
      Type.Array(
        Type.String({ description: 'The scripts / alphabets this classifiers classifies to' }),
        { description: 'The scripts / alphabets this classifiers classifies to' },
      ),
    ),
    taxonomyClasses: Type.Optional(
      Type.Array(
        Type.String({ description: 'The taxonomy classes this classifier classifies to' }),
        { description: 'The taxonomy classes this classifier classifies to' },
      ),
    ),
  },
  { ref: 'APIClassifierTaxonomyOut' },
)

export type APIClassifierTaxonomyOut = Static<typeof APIClassifierTaxonomyOutSchema>

export const SoftwareVersionOutSchema = Type.Object(
  {
    softwareNameAndVersion: Type.Optional(Type.String({ description: 'The software version' })),
    softwareVersion: Type.Optional(
      Type.Array(Type.Integer({ description: 'The software version major minor build' }), {
        description: 'The software version major minor build',
      }),
    ),
  },
  { ref: 'SoftwareVersionOut', description: 'The software version.' },
)

export type SoftwareVersionOut = Static<typeof SoftwareVersionOutSchema>

export const APIClassifiersStatusOutSchema = Type.Object(
  {
    classifiers: Type.Optional(
      Type.Array(APIClassifierOutSchema, { description: 'The list of classifiers and versions.' }),
    ),
    softwareVersion: Type.Optional(SoftwareVersionOutSchema),
  },
  { ref: 'APIClassifiersStatusOut' },
)

export type APIClassifiersStatusOut = Static<typeof APIClassifiersStatusOutSchema>

export const APIKeyOutSchema = Type.Object(
  {
    admin: Type.Optional(Type.Boolean({ description: 'The API Key has admin role.' })),
    anonymized: Type.Optional(
      Type.Boolean({
        description:
          "The API Key is anonymized (using SHA-252 digest for logging). Set learnable=false and anonymized=true for highest privacy (ie. to forget data as it's processed).",
      }),
    ),
    apiKey: Type.Optional(Type.String({ description: 'The user API Key.' })),
    corporate: Type.Optional(
      Type.Boolean({
        description:
          'The API Key has role corporate (ex SWIFT payments instead of Stripe payments).',
      }),
    ),
    disabled: Type.Optional(
      Type.Boolean({ description: 'The API Key is temporarily or permanently disabled.' }),
    ),
    learnable: Type.Optional(
      Type.Boolean({
        description:
          "The API Key is learnable (without assuming truthfulness) for machine learning. Set learnable=false and anonymized=true for highest privacy (ie. to forget data as it's processed).",
      }),
    ),
    partner: Type.Optional(Type.Boolean({ description: 'The API Key has partner role.' })),
    striped: Type.Optional(
      Type.Boolean({ description: 'The API Key is associated to a valid Stripe account.' }),
    ),
    userId: Type.Optional(Type.String({ description: 'The user identifier.' })),
    vetted: Type.Optional(
      Type.Boolean({
        description: 'The API Key is vetted (assumed truthful) for machine learning.',
      }),
    ),
  },
  { ref: 'APIKeyOut' },
)

export type APIKeyOut = Static<typeof APIKeyOutSchema>

export const APICounterV2OutSchema = Type.Object(
  {
    apiKey: Type.Optional(APIKeyOutSchema),
    apiService: Type.Optional(
      Type.String({ description: 'The apiService corresponds to the classifier name.' }),
    ),
    createdDateTime: Type.Optional(
      Type.Integer({ description: 'The create datetime of the counter.' }),
    ),
    hostAddress: Type.Optional(Type.String({ description: 'The processing hostAddress.' })),
    lastFlushedDateTime: Type.Optional(
      Type.Integer({ description: 'The flush datetime of the counter.' }),
    ),
    lastUsedDateTime: Type.Optional(
      Type.Integer({ description: 'The last usage datetime of the counter.' }),
    ),
    serviceFeaturesUsage: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Integer({ description: 'Usage of special features, such as Chinese, Japanese.' }),
        { description: 'Usage of special features, such as Chinese, Japanese.' },
      ),
    ),
    totalUsage: Type.Optional(Type.Integer({ description: 'The usage of the counter.' })),
  },
  {
    ref: 'APICounterV2Out',
    description: 'Detailed usage as reported by the deduplicating API counter.',
  },
)

export type APICounterV2Out = Static<typeof APICounterV2OutSchema>

export const APIPlanSubscriptionOutSchema = Type.Object(
  {
    apiKey: Type.Optional(Type.String({ description: 'User API Key.' })),
    currency: Type.Optional(Type.String({ description: 'Current plan Currency for prices.' })),
    currencyFactor: Type.Optional(
      Type.Number({ description: 'For USD, GBP, EUR - the factor is 1.' }),
    ),
    planBaseFeesKey: Type.Optional(
      Type.String({ description: 'Current plan key (as in Stripe product).' }),
    ),
    planEnded: Type.Optional(
      Type.Integer({ description: 'Datetime when the user ended the plan.' }),
    ),
    planName: Type.Optional(Type.String({ description: 'Current plan name.' })),
    planQuota: Type.Optional(
      Type.Integer({
        description:
          'Current plan quota in quantity of units (NB: some API use several units per name).',
      }),
    ),
    planStarted: Type.Optional(
      Type.Integer({ description: 'Datetime when the user subscribed to the current plan.' }),
    ),
    planStatus: Type.Optional(Type.String({ description: 'Plan status.' })),
    price: Type.Optional(
      Type.Number({
        description:
          'Current plan price for overages expressed in Currency (extra price per unit above the free quota).',
      }),
    ),
    priceOverage: Type.Optional(
      Type.Number({
        description:
          'Current plan price for overages expressed in Currency (extra price per unit above the free quota).',
      }),
    ),
    priceOverageUSD: Type.Optional(
      Type.Number({
        description:
          'Current plan price for overages expressed in USD (extra price per unit above the free quota).',
      }),
    ),
    priceUSD: Type.Optional(
      Type.Number({
        description: 'Current plan monthly price expressed in USD (includes a free quota).',
      }),
    ),
    priorPlanStarted: Type.Optional(
      Type.Integer({ description: 'Datetime when the user subscribed to the prior plan.' }),
    ),
    stripeCustomerId: Type.Optional(Type.String({ description: 'Stripe customer identifier.' })),
    stripeStatus: Type.Optional(Type.String({ description: 'Stripe status ex active.' })),
    stripeSubscription: Type.Optional(
      Type.String({ description: 'Stripe subscription identifier.' }),
    ),
    taxRate: Type.Optional(Type.Number({ description: 'Applicable tax rate for the plan.' })),
    userId: Type.Optional(Type.String({ description: 'Internal user identifier.' })),
  },
  { ref: 'APIPlanSubscriptionOut', description: 'The API Plan governing the subscription.' },
)

export type APIPlanSubscriptionOut = Static<typeof APIPlanSubscriptionOutSchema>

export const APIPeriodUsageOutSchema = Type.Object(
  {
    billingPeriod: Type.Optional(APIBillingPeriodUsageOutSchema),
    overageCurrency: Type.Optional(Type.String({ description: 'Currency of the overage amount.' })),
    overageExclTax: Type.Optional(
      Type.Number({ description: 'Overage amount including any tax.' }),
    ),
    overageInclTax: Type.Optional(
      Type.Number({ description: 'Overage amount including tax (if applicable).' }),
    ),
    overageQuantity: Type.Optional(
      Type.Integer({
        description: 'Quantity above monthly quota of the current subscritpion, in units.',
      }),
    ),
    subscription: Type.Optional(APIPlanSubscriptionOutSchema),
  },
  { ref: 'APIPeriodUsageOut' },
)

export type APIPeriodUsageOut = Static<typeof APIPeriodUsageOutSchema>

export const APIServiceOutSchema = Type.Object(
  {
    costInUnits: Type.Optional(
      Type.Integer({
        description:
          'Indicates how many units per call this service costs (ex. the number of units per name)',
      }),
    ),
    serviceGroup: Type.Optional(
      Type.String({
        description:
          'Groups together classifiers providing a similar service (ex. gender groups personalname_gender and personalfullname_gender)',
      }),
    ),
    serviceName: Type.Optional(
      Type.String({
        description:
          'A service name corresponds to classifier name in apiStatus (ex. personalname_gender or personalfullname_gender)',
      }),
    ),
  },
  { ref: 'APIServiceOut', description: 'List of API Services' },
)

export type APIServiceOut = Static<typeof APIServiceOutSchema>

export const APIServicesOutSchema = Type.Object(
  {
    apiServices: Type.Optional(
      Type.Array(APIServiceOutSchema, { description: 'List of API Services' }),
    ),
  },
  { ref: 'APIServicesOut' },
)

export type APIServicesOut = Static<typeof APIServicesOutSchema>

export const APIUsageAggregatedOutSchema = Type.Object(
  {
    colHeaders: Type.Optional(
      Type.Array(Type.String({ description: 'apiServices as column headers ' }), {
        description: 'apiServices as column headers ',
      }),
    ),
    data: Type.Optional(
      Type.Array(
        Type.Array(
          Type.Integer({
            description: 'Data points : usage per DAY, WEEK or MONTH and per apiService',
          }),
          { description: 'Data points : usage per DAY, WEEK or MONTH and per apiService' },
        ),
        { description: 'Data points : usage per DAY, WEEK or MONTH and per apiService' },
      ),
    ),
    historyTruncated: Type.Optional(
      Type.Boolean({ description: 'If the history was truncaded due to data limit' }),
    ),
    periodEnd: Type.Optional(Type.Integer({ description: 'End datetime of the reporting period' })),
    periodStart: Type.Optional(
      Type.Integer({ description: 'Start datetime of the reporting period' }),
    ),
    rowHeaders: Type.Optional(
      Type.Array(Type.String({ description: 'dates as row headers ' }), {
        description: 'dates as row headers ',
      }),
    ),
    timeUnit: Type.Optional(
      Type.String({ description: 'Time unit is DAY, WEEK or MONTH depending on prior usage' }),
    ),
    totalUsage: Type.Optional(Type.Integer({ description: 'Total usage in the current period' })),
  },
  { ref: 'APIUsageAggregatedOut' },
)

export type APIUsageAggregatedOut = Static<typeof APIUsageAggregatedOutSchema>

export const APIUsageHistoryOutSchema = Type.Object(
  {
    detailedUsage: Type.Optional(
      Type.Array(APICounterV2OutSchema, {
        description: 'Detailed usage as reported by the deduplicating API counter.',
      }),
    ),
  },
  { ref: 'APIUsageHistoryOut' },
)

export type APIUsageHistoryOut = Static<typeof APIUsageHistoryOutSchema>

export const FirstLastNameGeoInSchema = Type.Object(
  {
    countryIso2: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
  },
  { ref: 'FirstLastNameGeoIn' },
)

export type FirstLastNameGeoIn = Static<typeof FirstLastNameGeoInSchema>

export const CorridorInSchema = Type.Object(
  {
    firstLastNameGeoFrom: Type.Optional(FirstLastNameGeoInSchema),
    firstLastNameGeoTo: Type.Optional(FirstLastNameGeoInSchema),
    id: Type.Optional(Type.String()),
  },
  {
    ref: 'CorridorIn',
    description:
      'Represent any transnational interaction between names (ex. remittance, communication, cross-border investment, airline travel',
  },
)

export type CorridorIn = Static<typeof CorridorInSchema>

export const FactInSchema = Type.Object(
  { id: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'FactIn' },
)

export type FactIn = Static<typeof FactInSchema>

export const BatchCorridorInSchema = Type.Object(
  {
    corridorFromTo: Type.Optional(Type.Array(CorridorInSchema)),
    facts: Type.Optional(Type.Array(FactInSchema)),
  },
  { ref: 'BatchCorridorIn' },
)

export type BatchCorridorIn = Static<typeof BatchCorridorInSchema>

export const FirstLastNameDiasporaedOutSchema = Type.Object(
  {
    countryIso2: Type.Optional(
      Type.String({
        description: 'From input data, the countryIso2 of geographic context (US,CA etc.)',
      }),
    ),
    ethnicitiesTop: Type.Optional(
      Type.Array(Type.String({ description: 'List most likely ethnicities (top 10)' }), {
        description: 'List most likely ethnicities (top 10)',
      }),
    ),
    ethnicity: Type.Optional(
      Type.String({ description: 'The most likely ethnicity', examples: ['Chinese'] }),
    ),
    ethnicityAlt: Type.Optional(
      Type.String({ description: 'The second best alternative ethnicity', examples: ['Japanese'] }),
    ),
    firstName: Type.Optional(
      Type.String({ description: 'The first name (also known as given name)' }),
    ),
    id: Type.Optional(Type.String()),
    lastName: Type.Optional(
      Type.String({ description: 'The last name (also known as family name, or surname)' }),
    ),
    lifted: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the output ethnicity is based on machine learning only, or further lifted as a known fact by a country-specific rule. Let us know if you believe ethnicity is incorrect on a specific case where lifted is true.',
      }),
    ),
    probabilityAltCalibrated: Type.Optional(
      Type.Number({
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for ethnicity OR ethnicityAlt to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    probabilityCalibrated: Type.Optional(
      Type.Number({
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for ethnicity to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    score: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 100,
        description:
          'Compatibility to NamSor_v1 Diaspora score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: Type.Optional(Type.String()),
  },
  {
    ref: 'FirstLastNameDiasporaedOut',
    description:
      'Represents the output of inferring the LIKELY ethnicity from a personal name, given an country of residence.',
  },
)

export type FirstLastNameDiasporaedOut = Static<typeof FirstLastNameDiasporaedOutSchema>

export const FirstLastNameGenderedOutSchema = Type.Object(
  {
    firstName: Type.Optional(
      Type.String({ description: 'The first name (also known as given name)' }),
    ),
    genderScale: Type.Optional(
      Type.Number({
        minimum: -1,
        maximum: 1,
        description: 'Compatibility to NamSor_v1 Gender Scale M[-1..U..+1]F value.',
      }),
    ),
    id: Type.Optional(Type.String()),
    lastName: Type.Optional(
      Type.String({ description: 'The last name (also known as family name, or surname)' }),
    ),
    likelyGender: Type.Optional(
      Type.Union([Type.Literal('male'), Type.Literal('female'), Type.Literal('unknown')], {
        description: 'Most likely gender',
      }),
    ),
    probabilityCalibrated: Type.Optional(
      Type.Number({
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for inferred gender to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    score: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 100,
        description:
          'Compatibility to NamSor_v1 Gender score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: Type.Optional(Type.String()),
  },
  {
    ref: 'FirstLastNameGenderedOut',
    description: 'Represents the output of inferring the LIKELY gender from a personal name.',
  },
)

export type FirstLastNameGenderedOut = Static<typeof FirstLastNameGenderedOutSchema>

export const FirstLastNameOriginedOutSchema = Type.Object(
  {
    countriesOriginTop: Type.Optional(
      Type.Array(Type.String({ description: 'List countries of Origin (top 10)' }), {
        description: 'List countries of Origin (top 10)',
      }),
    ),
    countryOrigin: Type.Optional(Type.String({ description: 'Most likely country of Origin' })),
    countryOriginAlt: Type.Optional(
      Type.String({ description: 'Second best alternative : country of Origin' }),
    ),
    firstName: Type.Optional(
      Type.String({ description: 'The first name (also known as given name)' }),
    ),
    id: Type.Optional(Type.String()),
    lastName: Type.Optional(
      Type.String({ description: 'The last name (also known as family name, or surname)' }),
    ),
    probabilityAltCalibrated: Type.Optional(
      Type.Number({
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for countryOrigin OR countryOriginAlt to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    probabilityCalibrated: Type.Optional(
      Type.Number({
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for countryOrigin to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    regionOrigin: Type.Optional(
      Type.String({
        description: 'Most likely region of Origin (based on countryOrigin ISO2 code)',
      }),
    ),
    score: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 100,
        description:
          'Compatibility to NamSor_v1 Origin score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: Type.Optional(Type.String()),
    subRegionOrigin: Type.Optional(
      Type.String({
        description: 'Most likely sub region of Origin (based on countryOrigin ISO2 code)',
      }),
    ),
    topRegionOrigin: Type.Optional(
      Type.String({
        description: 'Most likely top region of Origin (based on countryOrigin ISO2 code)',
      }),
    ),
  },
  {
    ref: 'FirstLastNameOriginedOut',
    description:
      'Represents the output of inferring the LIKELY country of Origin from a personal name.',
  },
)

export type FirstLastNameOriginedOut = Static<typeof FirstLastNameOriginedOutSchema>

export const CorridorOutSchema = Type.Object(
  {
    FirstLastNameDiasporaedOut: Type.Optional(FirstLastNameDiasporaedOutSchema),
    FirstLastNameGenderedOut: Type.Optional(FirstLastNameGenderedOutSchema),
    FirstLastNameOriginedOut: Type.Optional(FirstLastNameOriginedOutSchema),
    id: Type.Optional(Type.String()),
    script: Type.Optional(Type.String()),
  },
  {
    ref: 'CorridorOut',
    description:
      'Represent multiple classifications for corridor sender and receiver (gender, country, origin, diaspora)',
  },
)

export type CorridorOut = Static<typeof CorridorOutSchema>

export const BatchCorridorOutSchema = Type.Object(
  {
    corridorFromTo: Type.Optional(
      Type.Array(CorridorOutSchema, { description: 'Classified corridors' }),
    ),
  },
  { ref: 'BatchCorridorOut' },
)

export type BatchCorridorOut = Static<typeof BatchCorridorOutSchema>

export const BatchFirstLastNameDiasporaedOutSchema = Type.Object(
  {
    personalNames: Type.Optional(
      Type.Array(FirstLastNameDiasporaedOutSchema, { description: 'Classified diaspora names' }),
    ),
  },
  {
    ref: 'BatchFirstLastNameDiasporaedOut',
    description:
      'Represents the output of inferring the LIKELY ethnicity from a personal name, given an country of residence.',
  },
)

export type BatchFirstLastNameDiasporaedOut = Static<typeof BatchFirstLastNameDiasporaedOutSchema>

export const FirstLastNameGenderInSchema = Type.Object(
  {
    firstName: Type.Optional(Type.String()),
    gender: Type.Optional(Type.String({ description: 'The known gender of the name' })),
    id: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
  },
  { ref: 'FirstLastNameGenderIn' },
)

export type FirstLastNameGenderIn = Static<typeof FirstLastNameGenderInSchema>

export const BatchFirstLastNameGenderInSchema = Type.Object(
  {
    facts: Type.Optional(Type.Array(FactInSchema)),
    personalNames: Type.Optional(Type.Array(FirstLastNameGenderInSchema)),
  },
  { ref: 'BatchFirstLastNameGenderIn' },
)

export type BatchFirstLastNameGenderIn = Static<typeof BatchFirstLastNameGenderInSchema>

export const BatchFirstLastNameGenderedOutSchema = Type.Object(
  {
    personalNames: Type.Optional(
      Type.Array(FirstLastNameGenderedOutSchema, { description: 'Classified genderized names' }),
    ),
  },
  {
    ref: 'BatchFirstLastNameGenderedOut',
    description:
      'Represents the output of inferring the LIKELY gender from a list of personal names.',
  },
)

export type BatchFirstLastNameGenderedOut = Static<typeof BatchFirstLastNameGenderedOutSchema>

export const BatchFirstLastNameGeoInSchema = Type.Object(
  {
    facts: Type.Optional(Type.Array(FactInSchema)),
    personalNames: Type.Optional(Type.Array(FirstLastNameGeoInSchema)),
  },
  { ref: 'BatchFirstLastNameGeoIn' },
)

export type BatchFirstLastNameGeoIn = Static<typeof BatchFirstLastNameGeoInSchema>

export const FirstLastNameGeoSubclassificationOutSchema = Type.Object(
  {
    countryIso2: Type.Optional(Type.String({ description: 'The input country ISO2 code' })),
    firstName: Type.Optional(
      Type.String({ description: 'The first name (also known as given name)' }),
    ),
    id: Type.Optional(Type.String()),
    lastName: Type.Optional(
      Type.String({ description: 'The last name (also known as family name, or surname)' }),
    ),
    probabilityAltCalibrated: Type.Optional(
      Type.Number({
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for subclassification OR subclassificationAlt to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    probabilityCalibrated: Type.Optional(
      Type.Number({
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for subclassification to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    score: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 100,
        description:
          'Compatibility to NamSor_v1 Origin score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: Type.Optional(Type.String()),
    subClassification: Type.Optional(
      Type.String({ description: 'Most likely subclassification ISO_3166-2 code' }),
    ),
    subClassificationAlt: Type.Optional(
      Type.String({ description: 'Second best alternative : subclassification ISO_3166-2 code' }),
    ),
    subclassificationTop: Type.Optional(
      Type.Array(Type.String({ description: 'List subclassification ISO_3166-2 codes (top 10)' }), {
        description: 'List subclassification ISO_3166-2 codes (top 10)',
      }),
    ),
  },
  {
    ref: 'FirstLastNameGeoSubclassificationOut',
    description:
      'Represents the geographic name origin at a country subclassification level (usually regional or state level).',
  },
)

export type FirstLastNameGeoSubclassificationOut = Static<
  typeof FirstLastNameGeoSubclassificationOutSchema
>

export const BatchFirstLastNameGeoSubclassificationOutSchema = Type.Object(
  {
    personalNames: Type.Optional(
      Type.Array(FirstLastNameGeoSubclassificationOutSchema, {
        description: 'Classified names at sub country level (region or state)',
      }),
    ),
  },
  {
    ref: 'BatchFirstLastNameGeoSubclassificationOut',
    description:
      'Represents the output of inferring the LIKELY country subclassification (regional names).',
  },
)

export type BatchFirstLastNameGeoSubclassificationOut = Static<
  typeof BatchFirstLastNameGeoSubclassificationOutSchema
>

export const FirstLastNameGeoZippedInSchema = Type.Object(
  {
    countryIso2: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    zipCode: Type.Optional(Type.String()),
  },
  { ref: 'FirstLastNameGeoZippedIn' },
)

export type FirstLastNameGeoZippedIn = Static<typeof FirstLastNameGeoZippedInSchema>

export const BatchFirstLastNameGeoZippedInSchema = Type.Object(
  {
    facts: Type.Optional(Type.Array(FactInSchema)),
    personalNames: Type.Optional(Type.Array(FirstLastNameGeoZippedInSchema)),
  },
  { ref: 'BatchFirstLastNameGeoZippedIn' },
)

export type BatchFirstLastNameGeoZippedIn = Static<typeof BatchFirstLastNameGeoZippedInSchema>

export const FirstLastNameInSchema = Type.Object(
  {
    firstName: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
  },
  { ref: 'FirstLastNameIn' },
)

export type FirstLastNameIn = Static<typeof FirstLastNameInSchema>

export const BatchFirstLastNameInSchema = Type.Object(
  {
    facts: Type.Optional(Type.Array(FactInSchema)),
    personalNames: Type.Optional(Type.Array(FirstLastNameInSchema)),
  },
  { ref: 'BatchFirstLastNameIn' },
)

export type BatchFirstLastNameIn = Static<typeof BatchFirstLastNameInSchema>

export const BatchFirstLastNameOriginedOutSchema = Type.Object(
  {
    personalNames: Type.Optional(
      Type.Array(FirstLastNameOriginedOutSchema, { description: 'Classified origined names' }),
    ),
  },
  {
    ref: 'BatchFirstLastNameOriginedOut',
    description:
      'Represents the output of inferring the LIKELY origin from a list of personal names.',
  },
)

export type BatchFirstLastNameOriginedOut = Static<typeof BatchFirstLastNameOriginedOutSchema>

export const FirstLastNamePhoneCodedOutSchema = Type.Object(
  {
    countryIso2: Type.Optional(Type.String()),
    firstName: Type.Optional(
      Type.String({ description: 'The first name (also known as given name)' }),
    ),
    id: Type.Optional(Type.String()),
    internationalPhoneNumberVerified: Type.Optional(
      Type.String({ description: 'The normalized phone number, verified using libphonenumber.' }),
    ),
    lastName: Type.Optional(
      Type.String({ description: 'The last name (also known as family name, or surname)' }),
    ),
    originCountryIso2: Type.Optional(
      Type.String({ description: 'The likely country of origin of the name.' }),
    ),
    originCountryIso2Alt: Type.Optional(
      Type.String({ description: 'The best alternative country of origin of the name.' }),
    ),
    phoneCountryCode: Type.Optional(
      Type.Integer({
        description: 'The phone country code of the phone number, verified using libphonenumber.',
      }),
    ),
    phoneCountryCodeAlt: Type.Optional(
      Type.Integer({ description: 'The best alternative phone country code of the phone number.' }),
    ),
    phoneCountryIso2: Type.Optional(
      Type.String({ description: 'The likely country of the phone number.' }),
    ),
    phoneCountryIso2Alt: Type.Optional(
      Type.String({ description: 'The best alternative country of the phone number.' }),
    ),
    phoneCountryIso2Verified: Type.Optional(
      Type.String({ description: 'The phone ISO2 country code, verified using libphonenumber.' }),
    ),
    phoneNumber: Type.Optional(Type.String({ description: 'The input phone number.' })),
    score: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 100,
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: Type.Optional(Type.String()),
    verified: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the phone number could be positively verified using libphonenumber.',
      }),
    ),
  },
  {
    ref: 'FirstLastNamePhoneCodedOut',
    description:
      'Represents the output of inferring the LIKELY country and phone code from a personal name and phone number.',
  },
)

export type FirstLastNamePhoneCodedOut = Static<typeof FirstLastNamePhoneCodedOutSchema>

export const BatchFirstLastNamePhoneCodedOutSchema = Type.Object(
  {
    personalNamesWithPhoneNumbers: Type.Optional(
      Type.Array(FirstLastNamePhoneCodedOutSchema, { description: 'Classified phone-coded names' }),
    ),
  },
  {
    ref: 'BatchFirstLastNamePhoneCodedOut',
    description:
      'Represents the output of inferring the LIKELY country and phone code of personal names+phones.',
  },
)

export type BatchFirstLastNamePhoneCodedOut = Static<typeof BatchFirstLastNamePhoneCodedOutSchema>

export const FirstLastNamePhoneNumberGeoInSchema = Type.Object(
  {
    countryIso2: Type.Optional(Type.String()),
    countryIso2Alt: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    phoneNumber: Type.Optional(Type.String()),
  },
  { ref: 'FirstLastNamePhoneNumberGeoIn' },
)

export type FirstLastNamePhoneNumberGeoIn = Static<typeof FirstLastNamePhoneNumberGeoInSchema>

export const BatchFirstLastNamePhoneNumberGeoInSchema = Type.Object(
  {
    facts: Type.Optional(Type.Array(FactInSchema)),
    personalNamesWithPhoneNumbers: Type.Optional(Type.Array(FirstLastNamePhoneNumberGeoInSchema)),
  },
  { ref: 'BatchFirstLastNamePhoneNumberGeoIn' },
)

export type BatchFirstLastNamePhoneNumberGeoIn = Static<
  typeof BatchFirstLastNamePhoneNumberGeoInSchema
>

export const FirstLastNamePhoneNumberInSchema = Type.Object(
  {
    firstName: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    phoneNumber: Type.Optional(Type.String()),
  },
  { ref: 'FirstLastNamePhoneNumberIn' },
)

export type FirstLastNamePhoneNumberIn = Static<typeof FirstLastNamePhoneNumberInSchema>

export const BatchFirstLastNamePhoneNumberInSchema = Type.Object(
  {
    facts: Type.Optional(Type.Array(FactInSchema)),
    personalNamesWithPhoneNumbers: Type.Optional(Type.Array(FirstLastNamePhoneNumberInSchema)),
  },
  { ref: 'BatchFirstLastNamePhoneNumberIn' },
)

export type BatchFirstLastNamePhoneNumberIn = Static<typeof BatchFirstLastNamePhoneNumberInSchema>

export const FirstLastNameUSRaceEthnicityOutSchema = Type.Object(
  {
    firstName: Type.Optional(
      Type.String({ description: 'The first name (also known as given name)' }),
    ),
    id: Type.Optional(Type.String()),
    lastName: Type.Optional(
      Type.String({ description: 'The last name (also known as family name, or surname)' }),
    ),
    probabilityAltCalibrated: Type.Optional(
      Type.Number({
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for raceEthnicity OR raceEthnicityAlt to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    probabilityCalibrated: Type.Optional(
      Type.Number({
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for raceEthnicity to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    raceEthnicitiesTop: Type.Optional(
      Type.Array(Type.String({ description: "List 'race'/ethnicities" }), {
        description: "List 'race'/ethnicities",
      }),
    ),
    raceEthnicity: Type.Optional(
      Type.Union(
        [
          Type.Literal('W_NL'),
          Type.Literal('HL'),
          Type.Literal('A'),
          Type.Literal('B_NL'),
          Type.Literal('AI_AN'),
          Type.Literal('PI'),
        ],
        { description: "Most likely US 'race'/ethnicity" },
      ),
    ),
    raceEthnicityAlt: Type.Optional(
      Type.Union(
        [
          Type.Literal('W_NL'),
          Type.Literal('HL'),
          Type.Literal('A'),
          Type.Literal('B_NL'),
          Type.Literal('AI_AN'),
          Type.Literal('PI'),
        ],
        { description: "Second most likely US 'race'/ethnicity" },
      ),
    ),
    score: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 100,
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: Type.Optional(Type.String()),
  },
  {
    ref: 'FirstLastNameUSRaceEthnicityOut',
    description:
      "Represents the output of inferring the LIKELY US 'race/ethnicity' from a personal name, given US country of residence and (optionally) a ZIP5 code.",
  },
)

export type FirstLastNameUSRaceEthnicityOut = Static<typeof FirstLastNameUSRaceEthnicityOutSchema>

export const BatchFirstLastNameUSRaceEthnicityOutSchema = Type.Object(
  {
    personalNames: Type.Optional(
      Type.Array(FirstLastNameUSRaceEthnicityOutSchema, {
        description: "Classified US 'race'/ethnicized names",
      }),
    ),
  },
  {
    ref: 'BatchFirstLastNameUSRaceEthnicityOut',
    description:
      "Represents the output of inferring the LIKELY US 'race/ethnicity' from a personal name, given US country of residence and (optionally) a ZIP5 code.",
  },
)

export type BatchFirstLastNameUSRaceEthnicityOut = Static<
  typeof BatchFirstLastNameUSRaceEthnicityOutSchema
>

export const PersonalNameInSchema = Type.Object(
  { id: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'PersonalNameIn' },
)

export type PersonalNameIn = Static<typeof PersonalNameInSchema>

export const MatchPersonalFirstLastNameInSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name1: Type.Optional(FirstLastNameInSchema),
    name2: Type.Optional(PersonalNameInSchema),
  },
  { ref: 'MatchPersonalFirstLastNameIn' },
)

export type MatchPersonalFirstLastNameIn = Static<typeof MatchPersonalFirstLastNameInSchema>

export const BatchMatchPersonalFirstLastNameInSchema = Type.Object(
  {
    facts: Type.Optional(Type.Array(FactInSchema)),
    personalNames: Type.Optional(Type.Array(MatchPersonalFirstLastNameInSchema)),
  },
  { ref: 'BatchMatchPersonalFirstLastNameIn' },
)

export type BatchMatchPersonalFirstLastNameIn = Static<
  typeof BatchMatchPersonalFirstLastNameInSchema
>

export const NameGeoInSchema = Type.Object(
  {
    countryIso2: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'NameGeoIn' },
)

export type NameGeoIn = Static<typeof NameGeoInSchema>

export const BatchNameGeoInSchema = Type.Object(
  {
    facts: Type.Optional(Type.Array(FactInSchema)),
    properNouns: Type.Optional(Type.Array(NameGeoInSchema)),
  },
  { ref: 'BatchNameGeoIn' },
)

export type BatchNameGeoIn = Static<typeof BatchNameGeoInSchema>

export const NameInSchema = Type.Object(
  { id: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'NameIn' },
)

export type NameIn = Static<typeof NameInSchema>

export const BatchNameInSchema = Type.Object(
  {
    facts: Type.Optional(Type.Array(FactInSchema)),
    properNouns: Type.Optional(Type.Array(NameInSchema)),
  },
  { ref: 'BatchNameIn' },
)

export type BatchNameIn = Static<typeof BatchNameInSchema>

export const NameMatchCandidateOutSchema = Type.Object(
  {
    candidateName: Type.Optional(Type.String({ description: 'The name matching candidate name' })),
    predScoreFamilyName: Type.Optional(
      Type.Number({ description: 'The family name prediction score.' }),
    ),
    predScoreGivenName: Type.Optional(
      Type.Number({ description: 'The given name prediction score.' }),
    ),
    probability: Type.Optional(
      Type.Number({ description: 'The name matching estimated probability.' }),
    ),
  },
  { ref: 'NameMatchCandidateOut', description: 'The ordered list of name matching candidates' },
)

export type NameMatchCandidateOut = Static<typeof NameMatchCandidateOutSchema>

export const NameMatchCandidatesOutSchema = Type.Object(
  {
    firstName: Type.Optional(
      Type.String({ description: 'The first name (also known as given name)' }),
    ),
    id: Type.Optional(Type.String()),
    lastName: Type.Optional(
      Type.String({ description: 'The last name (also known as family name, or surname)' }),
    ),
    matchCandidates: Type.Optional(
      Type.Array(NameMatchCandidateOutSchema, {
        description: 'The ordered list of name matching candidates',
      }),
    ),
    orderOption: Type.Optional(Type.String({ description: 'The option for ordering' })),
    script: Type.Optional(Type.String()),
  },
  { ref: 'NameMatchCandidatesOut', description: 'Classified matched names' },
)

export type NameMatchCandidatesOut = Static<typeof NameMatchCandidatesOutSchema>

export const BatchNameMatchCandidatesOutSchema = Type.Object(
  {
    namesAndMatchCandidates: Type.Optional(
      Type.Array(NameMatchCandidatesOutSchema, { description: 'Classified matched names' }),
    ),
  },
  { ref: 'BatchNameMatchCandidatesOut' },
)

export type BatchNameMatchCandidatesOut = Static<typeof BatchNameMatchCandidatesOutSchema>

export const NameMatchedOutSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    matchStatus: Type.Optional(
      Type.Union([Type.Literal('Match'), Type.Literal('Mismatch')], {
        description: 'The name matching status.',
      }),
    ),
    score: Type.Optional(Type.Number()),
    script: Type.Optional(Type.String()),
  },
  { ref: 'NameMatchedOut', description: 'Classified matched names' },
)

export type NameMatchedOut = Static<typeof NameMatchedOutSchema>

export const BatchNameMatchedOutSchema = Type.Object(
  {
    matchedNames: Type.Optional(
      Type.Array(NameMatchedOutSchema, { description: 'Classified matched names' }),
    ),
  },
  { ref: 'BatchNameMatchedOut' },
)

export type BatchNameMatchedOut = Static<typeof BatchNameMatchedOutSchema>

export const PersonalNameCastegroupOutSchema = Type.Object(
  {
    castegroup: Type.Optional(Type.String({ description: 'Most likely caste group' })),
    castegroupAlt: Type.Optional(
      Type.String({ description: 'Second best alternative : caste group ' }),
    ),
    castegroupTop: Type.Optional(
      Type.Array(Type.String({ description: 'List caste group (top 10)' }), {
        description: 'List caste group (top 10)',
      }),
    ),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String({ description: 'The input name.' })),
    probabilityAltCalibrated: Type.Optional(
      Type.Number({
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for country OR countryAlt to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    probabilityCalibrated: Type.Optional(
      Type.Number({
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for country to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    score: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 100,
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: Type.Optional(Type.String()),
  },
  { ref: 'PersonalNameCastegroupOut', description: 'Caste group-coded names' },
)

export type PersonalNameCastegroupOut = Static<typeof PersonalNameCastegroupOutSchema>

export const BatchPersonalNameCastegroupOutSchema = Type.Object(
  {
    personalNames: Type.Optional(
      Type.Array(PersonalNameCastegroupOutSchema, { description: 'Caste group-coded names' }),
    ),
  },
  { ref: 'BatchPersonalNameCastegroupOut' },
)

export type BatchPersonalNameCastegroupOut = Static<typeof BatchPersonalNameCastegroupOutSchema>

export const PersonalNameGenderedOutSchema = Type.Object(
  {
    genderScale: Type.Optional(
      Type.Number({
        minimum: -1,
        maximum: 1,
        description: 'Compatibility to NamSor_v1 Gender Scale M[-1..U..+1]F value.',
      }),
    ),
    id: Type.Optional(Type.String()),
    likelyGender: Type.Optional(
      Type.Union([Type.Literal('male'), Type.Literal('female'), Type.Literal('unknown')], {
        description: 'Most likely gender',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The input name' })),
    probabilityCalibrated: Type.Optional(
      Type.Number({
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for inferred gender to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    score: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 100,
        description:
          'Compatibility to NamSor_v1 Gender score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: Type.Optional(Type.String()),
  },
  { ref: 'PersonalNameGenderedOut', description: 'Classified genderized names' },
)

export type PersonalNameGenderedOut = Static<typeof PersonalNameGenderedOutSchema>

export const BatchPersonalNameGenderedOutSchema = Type.Object(
  {
    personalNames: Type.Optional(
      Type.Array(PersonalNameGenderedOutSchema, { description: 'Classified genderized names' }),
    ),
  },
  { ref: 'BatchPersonalNameGenderedOut' },
)

export type BatchPersonalNameGenderedOut = Static<typeof BatchPersonalNameGenderedOutSchema>

export const PersonalNameGeoInSchema = Type.Object(
  {
    countryIso2: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'PersonalNameGeoIn' },
)

export type PersonalNameGeoIn = Static<typeof PersonalNameGeoInSchema>

export const BatchPersonalNameGeoInSchema = Type.Object(
  {
    facts: Type.Optional(Type.Array(FactInSchema)),
    personalNames: Type.Optional(Type.Array(PersonalNameGeoInSchema)),
  },
  { ref: 'BatchPersonalNameGeoIn' },
)

export type BatchPersonalNameGeoIn = Static<typeof BatchPersonalNameGeoInSchema>

export const PersonalNameGeoOutSchema = Type.Object(
  {
    countriesTop: Type.Optional(
      Type.Array(Type.String({ description: 'List countries (top 10)' }), {
        description: 'List countries (top 10)',
      }),
    ),
    country: Type.Optional(Type.String({ description: 'Most likely country ' })),
    countryAlt: Type.Optional(Type.String({ description: 'Second best alternative : country ' })),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String({ description: 'The input name.' })),
    probabilityAltCalibrated: Type.Optional(
      Type.Number({
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for country OR countryAlt to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    probabilityCalibrated: Type.Optional(
      Type.Number({
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for country to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    region: Type.Optional(
      Type.String({ description: 'Most likely region (based on country ISO2 code)' }),
    ),
    score: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 100,
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: Type.Optional(Type.String()),
    subRegion: Type.Optional(
      Type.String({ description: 'Most likely sub region (based on country ISO2 code)' }),
    ),
    topRegion: Type.Optional(
      Type.String({ description: 'Most likely top region (based on country ISO2 code)' }),
    ),
  },
  { ref: 'PersonalNameGeoOut', description: 'Classified geo names' },
)

export type PersonalNameGeoOut = Static<typeof PersonalNameGeoOutSchema>

export const BatchPersonalNameGeoOutSchema = Type.Object(
  {
    personalNames: Type.Optional(
      Type.Array(PersonalNameGeoOutSchema, { description: 'Classified geo names' }),
    ),
  },
  { ref: 'BatchPersonalNameGeoOut' },
)

export type BatchPersonalNameGeoOut = Static<typeof BatchPersonalNameGeoOutSchema>

export const PersonalNameGeoSubdivisionInSchema = Type.Object(
  {
    countryIso2: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    subdivisionIso: Type.Optional(Type.String()),
  },
  { ref: 'PersonalNameGeoSubdivisionIn' },
)

export type PersonalNameGeoSubdivisionIn = Static<typeof PersonalNameGeoSubdivisionInSchema>

export const BatchPersonalNameGeoSubdivisionInSchema = Type.Object(
  {
    facts: Type.Optional(Type.Array(FactInSchema)),
    personalNames: Type.Optional(Type.Array(PersonalNameGeoSubdivisionInSchema)),
  },
  { ref: 'BatchPersonalNameGeoSubdivisionIn' },
)

export type BatchPersonalNameGeoSubdivisionIn = Static<
  typeof BatchPersonalNameGeoSubdivisionInSchema
>

export const BatchPersonalNameInSchema = Type.Object(
  {
    facts: Type.Optional(Type.Array(FactInSchema)),
    personalNames: Type.Optional(Type.Array(PersonalNameInSchema)),
  },
  { ref: 'BatchPersonalNameIn' },
)

export type BatchPersonalNameIn = Static<typeof BatchPersonalNameInSchema>

export const FirstLastNameOutSchema = Type.Object(
  {
    firstName: Type.Optional(
      Type.String({ description: 'The first name (also known as given name)' }),
    ),
    id: Type.Optional(Type.String()),
    lastName: Type.Optional(
      Type.String({ description: 'The last name (also known as family name, or surname)' }),
    ),
    script: Type.Optional(Type.String()),
  },
  {
    ref: 'FirstLastNameOut',
    description: 'First / last name structure corresponding to the most likely parsing.',
  },
)

export type FirstLastNameOut = Static<typeof FirstLastNameOutSchema>

export const PersonalNameParsedOutSchema = Type.Object(
  {
    firstLastName: Type.Optional(FirstLastNameOutSchema),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String({ description: 'The input name' })),
    nameParserType: Type.Optional(
      Type.Union(
        [
          Type.Literal('FN1LN1'),
          Type.Literal('LN1FN1'),
          Type.Literal('FN1LN2'),
          Type.Literal('LN2FN1'),
          Type.Literal('FN1LNx'),
          Type.Literal('LNxFN1'),
          Type.Literal('FN2LN1'),
          Type.Literal('LN1FN2'),
          Type.Literal('FN2LN2'),
          Type.Literal('LN2FN2'),
          Type.Literal('FN2LNx'),
          Type.Literal('LNxFN2'),
          Type.Literal('FNxLN1'),
          Type.Literal('LN1FNx'),
          Type.Literal('FNxLN2'),
          Type.Literal('LN2FNx'),
          Type.Literal('FNxLNx'),
          Type.Literal('LNxFNx'),
        ],
        {
          description:
            'Name parsing is addressed as a classification problem, for example FN1LN1 means a first then last name order.',
        },
      ),
    ),
    nameParserTypeAlt: Type.Optional(
      Type.Union(
        [
          Type.Literal('FN1LN1'),
          Type.Literal('LN1FN1'),
          Type.Literal('FN1LN2'),
          Type.Literal('LN2FN1'),
          Type.Literal('FN1LNx'),
          Type.Literal('LNxFN1'),
          Type.Literal('FN2LN1'),
          Type.Literal('LN1FN2'),
          Type.Literal('FN2LN2'),
          Type.Literal('LN2FN2'),
          Type.Literal('FN2LNx'),
          Type.Literal('LNxFN2'),
          Type.Literal('FNxLN1'),
          Type.Literal('LN1FNx'),
          Type.Literal('FNxLN2'),
          Type.Literal('LN2FNx'),
          Type.Literal('FNxLNx'),
          Type.Literal('LNxFNx'),
        ],
        {
          description:
            'Second best alternative parsing. Name parsing is addressed as a classification problem, for example FN1LN1 means a first then last name order.',
        },
      ),
    ),
    score: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 100,
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: Type.Optional(Type.String()),
  },
  { ref: 'PersonalNameParsedOut' },
)

export type PersonalNameParsedOut = Static<typeof PersonalNameParsedOutSchema>

export const BatchPersonalNameParsedOutSchema = Type.Object(
  {
    personalNames: Type.Optional(
      Type.Array(PersonalNameParsedOutSchema, { description: 'Classified parsed names' }),
    ),
  },
  { ref: 'BatchPersonalNameParsedOut' },
)

export type BatchPersonalNameParsedOut = Static<typeof BatchPersonalNameParsedOutSchema>

export const PersonalNameReligionedOutSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String({ description: 'The input name.' })),
    probabilityAltCalibrated: Type.Optional(
      Type.Number({
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for country OR countryAlt to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    probabilityCalibrated: Type.Optional(
      Type.Number({
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for country to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    religion: Type.Optional(Type.String({ description: 'Most likely religion' })),
    religionAlt: Type.Optional(Type.String({ description: 'Second best alternative : religion ' })),
    religionsTop: Type.Optional(
      Type.Array(Type.String({ description: 'List countries (top 10)' }), {
        description: 'List countries (top 10)',
      }),
    ),
    score: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 100,
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: Type.Optional(Type.String()),
  },
  { ref: 'PersonalNameReligionedOut', description: 'religious-coded names' },
)

export type PersonalNameReligionedOut = Static<typeof PersonalNameReligionedOutSchema>

export const BatchPersonalNameReligionedOutSchema = Type.Object(
  {
    personalNames: Type.Optional(
      Type.Array(PersonalNameReligionedOutSchema, { description: 'religious-coded names' }),
    ),
  },
  { ref: 'BatchPersonalNameReligionedOut' },
)

export type BatchPersonalNameReligionedOut = Static<typeof BatchPersonalNameReligionedOutSchema>

export const PersonalNameSubdivisionInSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    subdivisionIso: Type.Optional(Type.String()),
  },
  { ref: 'PersonalNameSubdivisionIn' },
)

export type PersonalNameSubdivisionIn = Static<typeof PersonalNameSubdivisionInSchema>

export const BatchPersonalNameSubdivisionInSchema = Type.Object(
  {
    facts: Type.Optional(Type.Array(FactInSchema)),
    personalNames: Type.Optional(Type.Array(PersonalNameSubdivisionInSchema)),
  },
  { ref: 'BatchPersonalNameSubdivisionIn' },
)

export type BatchPersonalNameSubdivisionIn = Static<typeof BatchPersonalNameSubdivisionInSchema>

export const ProperNounCategorizedOutSchema = Type.Object(
  {
    commonType: Type.Optional(Type.String({ description: 'The most likely common name type' })),
    commonTypeAlt: Type.Optional(
      Type.String({ description: 'Best alternative for : The most likely common name type' }),
    ),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String({ description: 'The input name' })),
    score: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 100,
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: Type.Optional(Type.String()),
  },
  { ref: 'ProperNounCategorizedOut', description: 'Classified typed proper names' },
)

export type ProperNounCategorizedOut = Static<typeof ProperNounCategorizedOutSchema>

export const BatchProperNounCategorizedOutSchema = Type.Object(
  {
    properNouns: Type.Optional(
      Type.Array(ProperNounCategorizedOutSchema, { description: 'Classified typed proper names' }),
    ),
  },
  {
    ref: 'BatchProperNounCategorizedOut',
    description:
      'Represents the output of inferring the common type (anthroponym, toponym, brand, etc.) from a list of proper names.',
  },
)

export type BatchProperNounCategorizedOut = Static<typeof BatchProperNounCategorizedOutSchema>

export const FeedbackLoopOutSchema = Type.Object(
  {
    feedbackCredits: Type.Optional(
      Type.Integer({
        description: 'Number of units recredited as per feedback loop successful classification',
      }),
    ),
  },
  { ref: 'FeedbackLoopOut' },
)

export type FeedbackLoopOut = Static<typeof FeedbackLoopOutSchema>

export const RegionISOSchema = Type.Object(
  {
    countryFIPS: Type.Optional(Type.String()),
    countryISO2: Type.Optional(Type.String()),
    countryISO3: Type.Optional(Type.String()),
    countryName: Type.Optional(Type.String()),
    countryNumCode: Type.Optional(Type.String()),
    region: Type.Optional(Type.String()),
    subregion: Type.Optional(Type.String()),
    topregion: Type.Optional(Type.String()),
  },
  { ref: 'RegionISO', description: 'List of countries and regions' },
)

export type RegionISO = Static<typeof RegionISOSchema>

export const RegionOutSchema = Type.Object(
  {
    countriesAndRegions: Type.Optional(
      Type.Array(RegionISOSchema, { description: 'List of countries and regions' }),
    ),
  },
  { ref: 'RegionOut' },
)

export type RegionOut = Static<typeof RegionOutSchema>

export const ApiKeySecurityScheme = {
  description: 'api_key required',
  in: 'header',
  name: 'X-API-KEY',
  type: 'apiKey',
}
