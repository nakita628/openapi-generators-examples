import { t } from 'elysia'

export const APIBillingPeriodUsageOutSchema = t.Object(
  {
    apiKey: t.Optional(t.String({ description: 'User API Key.' })),
    billingStatus: t.Optional(t.String({ description: 'Current period billing status ex OPEN.' })),
    hardLimit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Current period hard limit (reaching the limit sends an email notification and blocks the API Key).',
      }),
    ),
    periodEnded: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: "Datetime when the the plan's current period endend.",
      }),
    ),
    periodStarted: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: "Datetime when the the plan's current period started.",
      }),
    ),
    softLimit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Current period soft limit (reaching the limit sends an email notification).',
      }),
    ),
    stripeCurrentPeriodEnd: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "Datetime when the the plan's current period endend (in Stripe). Internal and Stripe periodicity should ~coincide.",
      }),
    ),
    stripeCurrentPeriodStart: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "Datetime when the the plan's current period started (in Stripe). Internal and Stripe periodicity should ~coincide.",
      }),
    ),
    subscriptionStarted: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Datetime when the user subscribed to the plan.',
      }),
    ),
    usage: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Current period usage in units (NB some API endpoints use more than one unit).',
      }),
    ),
  },
  { description: 'The current billing period.' },
)

export const APIClassifierOutSchema = t.Object(
  {
    classifierName: t.Optional(t.String({ description: 'The classifier name' })),
    learning: t.Optional(t.Boolean({ description: 'True if the classifier is learning' })),
    probabilityCalibrated: t.Optional(
      t.Boolean({
        description:
          'True if the classifier has finished the initial learning and calibrated probabilities (meanwhile, during initial learning, probabilities will be equal to -1)',
      }),
    ),
    serving: t.Optional(
      t.Boolean({
        description:
          'True if the classifier is serving requests (has reached minimal learning, is not shutting down)',
      }),
    ),
    shuttingDown: t.Optional(t.Boolean({ description: 'True if the classifier is shutting down' })),
  },
  { description: 'The list of classifiers and versions.' },
)

export const APIClassifierTaxonomyOutSchema = t.Object({
  classifierName: t.Optional(
    t.String({
      description:
        'Name of the classifier as per apiStatus (corresponds also to the name of the service in apiServices)',
    }),
  ),
  classifyingScripts: t.Optional(
    t.Array(t.String({ description: 'The scripts / alphabets this classifiers classifies to' }), {
      description: 'The scripts / alphabets this classifiers classifies to',
    }),
  ),
  taxonomyClasses: t.Optional(
    t.Array(t.String({ description: 'The taxonomy classes this classifier classifies to' }), {
      description: 'The taxonomy classes this classifier classifies to',
    }),
  ),
})

export const SoftwareVersionOutSchema = t.Object(
  {
    softwareNameAndVersion: t.Optional(t.String({ description: 'The software version' })),
    softwareVersion: t.Optional(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The software version major minor build',
        }),
        { description: 'The software version major minor build' },
      ),
    ),
  },
  { description: 'The software version.' },
)

export const APIClassifiersStatusOutSchema = t.Object({
  classifiers: t.Optional(
    t.Array(APIClassifierOutSchema, { description: 'The list of classifiers and versions.' }),
  ),
  softwareVersion: t.Optional(SoftwareVersionOutSchema),
})

export const APIKeyOutSchema = t.Object({
  admin: t.Optional(t.Boolean({ description: 'The API Key has admin role.' })),
  anonymized: t.Optional(
    t.Boolean({
      description:
        "The API Key is anonymized (using SHA-252 digest for logging). Set learnable=false and anonymized=true for highest privacy (ie. to forget data as it's processed).",
    }),
  ),
  apiKey: t.Optional(t.String({ description: 'The user API Key.' })),
  corporate: t.Optional(
    t.Boolean({
      description: 'The API Key has role corporate (ex SWIFT payments instead of Stripe payments).',
    }),
  ),
  disabled: t.Optional(
    t.Boolean({ description: 'The API Key is temporarily or permanently disabled.' }),
  ),
  learnable: t.Optional(
    t.Boolean({
      description:
        "The API Key is learnable (without assuming truthfulness) for machine learning. Set learnable=false and anonymized=true for highest privacy (ie. to forget data as it's processed).",
    }),
  ),
  partner: t.Optional(t.Boolean({ description: 'The API Key has partner role.' })),
  striped: t.Optional(
    t.Boolean({ description: 'The API Key is associated to a valid Stripe account.' }),
  ),
  userId: t.Optional(t.String({ description: 'The user identifier.' })),
  vetted: t.Optional(
    t.Boolean({ description: 'The API Key is vetted (assumed truthful) for machine learning.' }),
  ),
})

export const APICounterV2OutSchema = t.Object(
  {
    apiKey: t.Optional(APIKeyOutSchema),
    apiService: t.Optional(
      t.String({ description: 'The apiService corresponds to the classifier name.' }),
    ),
    createdDateTime: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The create datetime of the counter.',
      }),
    ),
    hostAddress: t.Optional(t.String({ description: 'The processing hostAddress.' })),
    lastFlushedDateTime: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The flush datetime of the counter.',
      }),
    ),
    lastUsedDateTime: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The last usage datetime of the counter.',
      }),
    ),
    serviceFeaturesUsage: t.Optional(
      t.Record(
        t.String(),
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Usage of special features, such as Chinese, Japanese.',
        }),
        { description: 'Usage of special features, such as Chinese, Japanese.' },
      ),
    ),
    totalUsage: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The usage of the counter.',
      }),
    ),
  },
  { description: 'Detailed usage as reported by the deduplicating API counter.' },
)

export const APIPlanSubscriptionOutSchema = t.Object(
  {
    apiKey: t.Optional(t.String({ description: 'User API Key.' })),
    currency: t.Optional(t.String({ description: 'Current plan Currency for prices.' })),
    currencyFactor: t.Optional(
      t.Number({ format: 'double', description: 'For USD, GBP, EUR - the factor is 1.' }),
    ),
    planBaseFeesKey: t.Optional(
      t.String({ description: 'Current plan key (as in Stripe product).' }),
    ),
    planEnded: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Datetime when the user ended the plan.',
      }),
    ),
    planName: t.Optional(t.String({ description: 'Current plan name.' })),
    planQuota: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Current plan quota in quantity of units (NB: some API use several units per name).',
      }),
    ),
    planStarted: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Datetime when the user subscribed to the current plan.',
      }),
    ),
    planStatus: t.Optional(t.String({ description: 'Plan status.' })),
    price: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Current plan price for overages expressed in Currency (extra price per unit above the free quota).',
      }),
    ),
    priceOverage: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Current plan price for overages expressed in Currency (extra price per unit above the free quota).',
      }),
    ),
    priceOverageUSD: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Current plan price for overages expressed in USD (extra price per unit above the free quota).',
      }),
    ),
    priceUSD: t.Optional(
      t.Number({
        format: 'double',
        description: 'Current plan monthly price expressed in USD (includes a free quota).',
      }),
    ),
    priorPlanStarted: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Datetime when the user subscribed to the prior plan.',
      }),
    ),
    stripeCustomerId: t.Optional(t.String({ description: 'Stripe customer identifier.' })),
    stripeStatus: t.Optional(t.String({ description: 'Stripe status ex active.' })),
    stripeSubscription: t.Optional(t.String({ description: 'Stripe subscription identifier.' })),
    taxRate: t.Optional(
      t.Number({ format: 'double', description: 'Applicable tax rate for the plan.' }),
    ),
    userId: t.Optional(t.String({ description: 'Internal user identifier.' })),
  },
  { description: 'The API Plan governing the subscription.' },
)

export const APIPeriodUsageOutSchema = t.Object({
  billingPeriod: t.Optional(APIBillingPeriodUsageOutSchema),
  overageCurrency: t.Optional(t.String({ description: 'Currency of the overage amount.' })),
  overageExclTax: t.Optional(
    t.Number({ format: 'double', description: 'Overage amount including any tax.' }),
  ),
  overageInclTax: t.Optional(
    t.Number({ format: 'double', description: 'Overage amount including tax (if applicable).' }),
  ),
  overageQuantity: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Quantity above monthly quota of the current subscritpion, in units.',
    }),
  ),
  subscription: t.Optional(APIPlanSubscriptionOutSchema),
})

export const APIServiceOutSchema = t.Object(
  {
    costInUnits: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Indicates how many units per call this service costs (ex. the number of units per name)',
      }),
    ),
    serviceGroup: t.Optional(
      t.String({
        description:
          'Groups together classifiers providing a similar service (ex. gender groups personalname_gender and personalfullname_gender)',
      }),
    ),
    serviceName: t.Optional(
      t.String({
        description:
          'A service name corresponds to classifier name in apiStatus (ex. personalname_gender or personalfullname_gender)',
      }),
    ),
  },
  { description: 'List of API Services' },
)

export const APIServicesOutSchema = t.Object({
  apiServices: t.Optional(t.Array(APIServiceOutSchema, { description: 'List of API Services' })),
})

export const APIUsageAggregatedOutSchema = t.Object({
  colHeaders: t.Optional(
    t.Array(t.String({ description: 'apiServices as column headers ' }), {
      description: 'apiServices as column headers ',
    }),
  ),
  data: t.Optional(
    t.Array(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Data points : usage per DAY, WEEK or MONTH and per apiService',
        }),
        { description: 'Data points : usage per DAY, WEEK or MONTH and per apiService' },
      ),
      { description: 'Data points : usage per DAY, WEEK or MONTH and per apiService' },
    ),
  ),
  historyTruncated: t.Optional(
    t.Boolean({ description: 'If the history was truncaded due to data limit' }),
  ),
  periodEnd: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'End datetime of the reporting period',
    }),
  ),
  periodStart: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Start datetime of the reporting period',
    }),
  ),
  rowHeaders: t.Optional(
    t.Array(t.String({ description: 'dates as row headers ' }), {
      description: 'dates as row headers ',
    }),
  ),
  timeUnit: t.Optional(
    t.String({ description: 'Time unit is DAY, WEEK or MONTH depending on prior usage' }),
  ),
  totalUsage: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total usage in the current period',
    }),
  ),
})

export const APIUsageHistoryOutSchema = t.Object({
  detailedUsage: t.Optional(
    t.Array(APICounterV2OutSchema, {
      description: 'Detailed usage as reported by the deduplicating API counter.',
    }),
  ),
})

export const FirstLastNameGeoInSchema = t.Object({
  countryIso2: t.Optional(t.String()),
  firstName: t.Optional(t.String()),
  id: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
})

export const CorridorInSchema = t.Object(
  {
    firstLastNameGeoFrom: t.Optional(FirstLastNameGeoInSchema),
    firstLastNameGeoTo: t.Optional(FirstLastNameGeoInSchema),
    id: t.Optional(t.String()),
  },
  {
    description:
      'Represent any transnational interaction between names (ex. remittance, communication, cross-border investment, airline travel',
  },
)

export const FactInSchema = t.Object({ id: t.Optional(t.String()), name: t.Optional(t.String()) })

export const BatchCorridorInSchema = t.Object({
  corridorFromTo: t.Optional(t.Array(CorridorInSchema)),
  facts: t.Optional(t.Array(FactInSchema)),
})

export const FirstLastNameDiasporaedOutSchema = t.Object(
  {
    countryIso2: t.Optional(
      t.String({
        description: 'From input data, the countryIso2 of geographic context (US,CA etc.)',
      }),
    ),
    ethnicitiesTop: t.Optional(
      t.Array(t.String({ description: 'List most likely ethnicities (top 10)' }), {
        description: 'List most likely ethnicities (top 10)',
      }),
    ),
    ethnicity: t.Optional(
      t.String({ example: 'Chinese', description: 'The most likely ethnicity' }),
    ),
    ethnicityAlt: t.Optional(
      t.String({ example: 'Japanese', description: 'The second best alternative ethnicity' }),
    ),
    firstName: t.Optional(t.String({ description: 'The first name (also known as given name)' })),
    id: t.Optional(t.String()),
    lastName: t.Optional(
      t.String({ description: 'The last name (also known as family name, or surname)' }),
    ),
    lifted: t.Optional(
      t.Boolean({
        description:
          'Indicates if the output ethnicity is based on machine learning only, or further lifted as a known fact by a country-specific rule. Let us know if you believe ethnicity is incorrect on a specific case where lifted is true.',
      }),
    ),
    probabilityAltCalibrated: t.Optional(
      t.Number({
        format: 'double',
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for ethnicity OR ethnicityAlt to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    probabilityCalibrated: t.Optional(
      t.Number({
        format: 'double',
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for ethnicity to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 100,
        description:
          'Compatibility to NamSor_v1 Diaspora score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: t.Optional(t.String()),
  },
  {
    description:
      'Represents the output of inferring the LIKELY ethnicity from a personal name, given an country of residence.',
  },
)

export const FirstLastNameGenderedOutSchema = t.Object(
  {
    firstName: t.Optional(t.String({ description: 'The first name (also known as given name)' })),
    genderScale: t.Optional(
      t.Number({
        format: 'double',
        minimum: -1,
        maximum: 1,
        description: 'Compatibility to NamSor_v1 Gender Scale M[-1..U..+1]F value.',
      }),
    ),
    id: t.Optional(t.String()),
    lastName: t.Optional(
      t.String({ description: 'The last name (also known as family name, or surname)' }),
    ),
    likelyGender: t.Optional(
      t.UnionEnum(['male', 'female', 'unknown'], {
        description: 'Most likely gender',
        default: undefined,
      }),
    ),
    probabilityCalibrated: t.Optional(
      t.Number({
        format: 'double',
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for inferred gender to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 100,
        description:
          'Compatibility to NamSor_v1 Gender score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: t.Optional(t.String()),
  },
  { description: 'Represents the output of inferring the LIKELY gender from a personal name.' },
)

export const FirstLastNameOriginedOutSchema = t.Object(
  {
    countriesOriginTop: t.Optional(
      t.Array(t.String({ description: 'List countries of Origin (top 10)' }), {
        description: 'List countries of Origin (top 10)',
      }),
    ),
    countryOrigin: t.Optional(t.String({ description: 'Most likely country of Origin' })),
    countryOriginAlt: t.Optional(
      t.String({ description: 'Second best alternative : country of Origin' }),
    ),
    firstName: t.Optional(t.String({ description: 'The first name (also known as given name)' })),
    id: t.Optional(t.String()),
    lastName: t.Optional(
      t.String({ description: 'The last name (also known as family name, or surname)' }),
    ),
    probabilityAltCalibrated: t.Optional(
      t.Number({
        format: 'double',
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for countryOrigin OR countryOriginAlt to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    probabilityCalibrated: t.Optional(
      t.Number({
        format: 'double',
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for countryOrigin to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    regionOrigin: t.Optional(
      t.String({ description: 'Most likely region of Origin (based on countryOrigin ISO2 code)' }),
    ),
    score: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 100,
        description:
          'Compatibility to NamSor_v1 Origin score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: t.Optional(t.String()),
    subRegionOrigin: t.Optional(
      t.String({
        description: 'Most likely sub region of Origin (based on countryOrigin ISO2 code)',
      }),
    ),
    topRegionOrigin: t.Optional(
      t.String({
        description: 'Most likely top region of Origin (based on countryOrigin ISO2 code)',
      }),
    ),
  },
  {
    description:
      'Represents the output of inferring the LIKELY country of Origin from a personal name.',
  },
)

export const CorridorOutSchema = t.Object(
  {
    FirstLastNameDiasporaedOut: t.Optional(FirstLastNameDiasporaedOutSchema),
    FirstLastNameGenderedOut: t.Optional(FirstLastNameGenderedOutSchema),
    FirstLastNameOriginedOut: t.Optional(FirstLastNameOriginedOutSchema),
    id: t.Optional(t.String()),
    script: t.Optional(t.String()),
  },
  {
    description:
      'Represent multiple classifications for corridor sender and receiver (gender, country, origin, diaspora)',
  },
)

export const BatchCorridorOutSchema = t.Object({
  corridorFromTo: t.Optional(t.Array(CorridorOutSchema, { description: 'Classified corridors' })),
})

export const BatchFirstLastNameDiasporaedOutSchema = t.Object(
  {
    personalNames: t.Optional(
      t.Array(FirstLastNameDiasporaedOutSchema, { description: 'Classified diaspora names' }),
    ),
  },
  {
    description:
      'Represents the output of inferring the LIKELY ethnicity from a personal name, given an country of residence.',
  },
)

export const FirstLastNameGenderInSchema = t.Object({
  firstName: t.Optional(t.String()),
  gender: t.Optional(t.String({ description: 'The known gender of the name' })),
  id: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
})

export const BatchFirstLastNameGenderInSchema = t.Object({
  facts: t.Optional(t.Array(FactInSchema)),
  personalNames: t.Optional(t.Array(FirstLastNameGenderInSchema)),
})

export const BatchFirstLastNameGenderedOutSchema = t.Object(
  {
    personalNames: t.Optional(
      t.Array(FirstLastNameGenderedOutSchema, { description: 'Classified genderized names' }),
    ),
  },
  {
    description:
      'Represents the output of inferring the LIKELY gender from a list of personal names.',
  },
)

export const BatchFirstLastNameGeoInSchema = t.Object({
  facts: t.Optional(t.Array(FactInSchema)),
  personalNames: t.Optional(t.Array(FirstLastNameGeoInSchema)),
})

export const FirstLastNameGeoSubclassificationOutSchema = t.Object(
  {
    countryIso2: t.Optional(t.String({ description: 'The input country ISO2 code' })),
    firstName: t.Optional(t.String({ description: 'The first name (also known as given name)' })),
    id: t.Optional(t.String()),
    lastName: t.Optional(
      t.String({ description: 'The last name (also known as family name, or surname)' }),
    ),
    probabilityAltCalibrated: t.Optional(
      t.Number({
        format: 'double',
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for subclassification OR subclassificationAlt to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    probabilityCalibrated: t.Optional(
      t.Number({
        format: 'double',
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for subclassification to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 100,
        description:
          'Compatibility to NamSor_v1 Origin score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: t.Optional(t.String()),
    subClassification: t.Optional(
      t.String({ description: 'Most likely subclassification ISO_3166-2 code' }),
    ),
    subClassificationAlt: t.Optional(
      t.String({ description: 'Second best alternative : subclassification ISO_3166-2 code' }),
    ),
    subclassificationTop: t.Optional(
      t.Array(t.String({ description: 'List subclassification ISO_3166-2 codes (top 10)' }), {
        description: 'List subclassification ISO_3166-2 codes (top 10)',
      }),
    ),
  },
  {
    description:
      'Represents the geographic name origin at a country subclassification level (usually regional or state level).',
  },
)

export const BatchFirstLastNameGeoSubclassificationOutSchema = t.Object(
  {
    personalNames: t.Optional(
      t.Array(FirstLastNameGeoSubclassificationOutSchema, {
        description: 'Classified names at sub country level (region or state)',
      }),
    ),
  },
  {
    description:
      'Represents the output of inferring the LIKELY country subclassification (regional names).',
  },
)

export const FirstLastNameGeoZippedInSchema = t.Object({
  countryIso2: t.Optional(t.String()),
  firstName: t.Optional(t.String()),
  id: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
  zipCode: t.Optional(t.String()),
})

export const BatchFirstLastNameGeoZippedInSchema = t.Object({
  facts: t.Optional(t.Array(FactInSchema)),
  personalNames: t.Optional(t.Array(FirstLastNameGeoZippedInSchema)),
})

export const FirstLastNameInSchema = t.Object({
  firstName: t.Optional(t.String()),
  id: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
})

export const BatchFirstLastNameInSchema = t.Object({
  facts: t.Optional(t.Array(FactInSchema)),
  personalNames: t.Optional(t.Array(FirstLastNameInSchema)),
})

export const BatchFirstLastNameOriginedOutSchema = t.Object(
  {
    personalNames: t.Optional(
      t.Array(FirstLastNameOriginedOutSchema, { description: 'Classified origined names' }),
    ),
  },
  {
    description:
      'Represents the output of inferring the LIKELY origin from a list of personal names.',
  },
)

export const FirstLastNamePhoneCodedOutSchema = t.Object(
  {
    countryIso2: t.Optional(t.String()),
    firstName: t.Optional(t.String({ description: 'The first name (also known as given name)' })),
    id: t.Optional(t.String()),
    internationalPhoneNumberVerified: t.Optional(
      t.String({ description: 'The normalized phone number, verified using libphonenumber.' }),
    ),
    lastName: t.Optional(
      t.String({ description: 'The last name (also known as family name, or surname)' }),
    ),
    originCountryIso2: t.Optional(
      t.String({ description: 'The likely country of origin of the name.' }),
    ),
    originCountryIso2Alt: t.Optional(
      t.String({ description: 'The best alternative country of origin of the name.' }),
    ),
    phoneCountryCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The phone country code of the phone number, verified using libphonenumber.',
      }),
    ),
    phoneCountryCodeAlt: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The best alternative phone country code of the phone number.',
      }),
    ),
    phoneCountryIso2: t.Optional(
      t.String({ description: 'The likely country of the phone number.' }),
    ),
    phoneCountryIso2Alt: t.Optional(
      t.String({ description: 'The best alternative country of the phone number.' }),
    ),
    phoneCountryIso2Verified: t.Optional(
      t.String({ description: 'The phone ISO2 country code, verified using libphonenumber.' }),
    ),
    phoneNumber: t.Optional(t.String({ description: 'The input phone number.' })),
    score: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 100,
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: t.Optional(t.String()),
    verified: t.Optional(
      t.Boolean({
        description:
          'Indicates if the phone number could be positively verified using libphonenumber.',
      }),
    ),
  },
  {
    description:
      'Represents the output of inferring the LIKELY country and phone code from a personal name and phone number.',
  },
)

export const BatchFirstLastNamePhoneCodedOutSchema = t.Object(
  {
    personalNamesWithPhoneNumbers: t.Optional(
      t.Array(FirstLastNamePhoneCodedOutSchema, { description: 'Classified phone-coded names' }),
    ),
  },
  {
    description:
      'Represents the output of inferring the LIKELY country and phone code of personal names+phones.',
  },
)

export const FirstLastNamePhoneNumberGeoInSchema = t.Object({
  countryIso2: t.Optional(t.String()),
  countryIso2Alt: t.Optional(t.String()),
  firstName: t.Optional(t.String()),
  id: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
  phoneNumber: t.Optional(t.String()),
})

export const BatchFirstLastNamePhoneNumberGeoInSchema = t.Object({
  facts: t.Optional(t.Array(FactInSchema)),
  personalNamesWithPhoneNumbers: t.Optional(t.Array(FirstLastNamePhoneNumberGeoInSchema)),
})

export const FirstLastNamePhoneNumberInSchema = t.Object({
  firstName: t.Optional(t.String()),
  id: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
  phoneNumber: t.Optional(t.String()),
})

export const BatchFirstLastNamePhoneNumberInSchema = t.Object({
  facts: t.Optional(t.Array(FactInSchema)),
  personalNamesWithPhoneNumbers: t.Optional(t.Array(FirstLastNamePhoneNumberInSchema)),
})

export const FirstLastNameUSRaceEthnicityOutSchema = t.Object(
  {
    firstName: t.Optional(t.String({ description: 'The first name (also known as given name)' })),
    id: t.Optional(t.String()),
    lastName: t.Optional(
      t.String({ description: 'The last name (also known as family name, or surname)' }),
    ),
    probabilityAltCalibrated: t.Optional(
      t.Number({
        format: 'double',
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for raceEthnicity OR raceEthnicityAlt to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    probabilityCalibrated: t.Optional(
      t.Number({
        format: 'double',
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for raceEthnicity to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    raceEthnicitiesTop: t.Optional(
      t.Array(t.String({ description: "List 'race'/ethnicities" }), {
        description: "List 'race'/ethnicities",
      }),
    ),
    raceEthnicity: t.Optional(
      t.UnionEnum(['W_NL', 'HL', 'A', 'B_NL', 'AI_AN', 'PI'], {
        description: "Most likely US 'race'/ethnicity",
        default: undefined,
      }),
    ),
    raceEthnicityAlt: t.Optional(
      t.UnionEnum(['W_NL', 'HL', 'A', 'B_NL', 'AI_AN', 'PI'], {
        description: "Second most likely US 'race'/ethnicity",
        default: undefined,
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 100,
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: t.Optional(t.String()),
  },
  {
    description:
      "Represents the output of inferring the LIKELY US 'race/ethnicity' from a personal name, given US country of residence and (optionally) a ZIP5 code.",
  },
)

export const BatchFirstLastNameUSRaceEthnicityOutSchema = t.Object(
  {
    personalNames: t.Optional(
      t.Array(FirstLastNameUSRaceEthnicityOutSchema, {
        description: "Classified US 'race'/ethnicized names",
      }),
    ),
  },
  {
    description:
      "Represents the output of inferring the LIKELY US 'race/ethnicity' from a personal name, given US country of residence and (optionally) a ZIP5 code.",
  },
)

export const PersonalNameInSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const MatchPersonalFirstLastNameInSchema = t.Object({
  id: t.Optional(t.String()),
  name1: t.Optional(FirstLastNameInSchema),
  name2: t.Optional(PersonalNameInSchema),
})

export const BatchMatchPersonalFirstLastNameInSchema = t.Object({
  facts: t.Optional(t.Array(FactInSchema)),
  personalNames: t.Optional(t.Array(MatchPersonalFirstLastNameInSchema)),
})

export const NameGeoInSchema = t.Object({
  countryIso2: t.Optional(t.String()),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const BatchNameGeoInSchema = t.Object({
  facts: t.Optional(t.Array(FactInSchema)),
  properNouns: t.Optional(t.Array(NameGeoInSchema)),
})

export const NameInSchema = t.Object({ id: t.Optional(t.String()), name: t.Optional(t.String()) })

export const BatchNameInSchema = t.Object({
  facts: t.Optional(t.Array(FactInSchema)),
  properNouns: t.Optional(t.Array(NameInSchema)),
})

export const NameMatchCandidateOutSchema = t.Object(
  {
    candidateName: t.Optional(t.String({ description: 'The name matching candidate name' })),
    predScoreFamilyName: t.Optional(
      t.Number({ format: 'double', description: 'The family name prediction score.' }),
    ),
    predScoreGivenName: t.Optional(
      t.Number({ format: 'double', description: 'The given name prediction score.' }),
    ),
    probability: t.Optional(
      t.Number({ format: 'double', description: 'The name matching estimated probability.' }),
    ),
  },
  { description: 'The ordered list of name matching candidates' },
)

export const NameMatchCandidatesOutSchema = t.Object(
  {
    firstName: t.Optional(t.String({ description: 'The first name (also known as given name)' })),
    id: t.Optional(t.String()),
    lastName: t.Optional(
      t.String({ description: 'The last name (also known as family name, or surname)' }),
    ),
    matchCandidates: t.Optional(
      t.Array(NameMatchCandidateOutSchema, {
        description: 'The ordered list of name matching candidates',
      }),
    ),
    orderOption: t.Optional(t.String({ description: 'The option for ordering' })),
    script: t.Optional(t.String()),
  },
  { description: 'Classified matched names' },
)

export const BatchNameMatchCandidatesOutSchema = t.Object({
  namesAndMatchCandidates: t.Optional(
    t.Array(NameMatchCandidatesOutSchema, { description: 'Classified matched names' }),
  ),
})

export const NameMatchedOutSchema = t.Object(
  {
    id: t.Optional(t.String()),
    matchStatus: t.Optional(
      t.UnionEnum(['Match', 'Mismatch'], {
        description: 'The name matching status.',
        default: undefined,
      }),
    ),
    score: t.Optional(t.Number({ format: 'double' })),
    script: t.Optional(t.String()),
  },
  { description: 'Classified matched names' },
)

export const BatchNameMatchedOutSchema = t.Object({
  matchedNames: t.Optional(
    t.Array(NameMatchedOutSchema, { description: 'Classified matched names' }),
  ),
})

export const PersonalNameCastegroupOutSchema = t.Object(
  {
    castegroup: t.Optional(t.String({ description: 'Most likely caste group' })),
    castegroupAlt: t.Optional(t.String({ description: 'Second best alternative : caste group ' })),
    castegroupTop: t.Optional(
      t.Array(t.String({ description: 'List caste group (top 10)' }), {
        description: 'List caste group (top 10)',
      }),
    ),
    id: t.Optional(t.String()),
    name: t.Optional(t.String({ description: 'The input name.' })),
    probabilityAltCalibrated: t.Optional(
      t.Number({
        format: 'double',
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for country OR countryAlt to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    probabilityCalibrated: t.Optional(
      t.Number({
        format: 'double',
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for country to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 100,
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: t.Optional(t.String()),
  },
  { description: 'Caste group-coded names' },
)

export const BatchPersonalNameCastegroupOutSchema = t.Object({
  personalNames: t.Optional(
    t.Array(PersonalNameCastegroupOutSchema, { description: 'Caste group-coded names' }),
  ),
})

export const PersonalNameGenderedOutSchema = t.Object(
  {
    genderScale: t.Optional(
      t.Number({
        format: 'double',
        minimum: -1,
        maximum: 1,
        description: 'Compatibility to NamSor_v1 Gender Scale M[-1..U..+1]F value.',
      }),
    ),
    id: t.Optional(t.String()),
    likelyGender: t.Optional(
      t.UnionEnum(['male', 'female', 'unknown'], {
        description: 'Most likely gender',
        default: undefined,
      }),
    ),
    name: t.Optional(t.String({ description: 'The input name' })),
    probabilityCalibrated: t.Optional(
      t.Number({
        format: 'double',
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for inferred gender to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 100,
        description:
          'Compatibility to NamSor_v1 Gender score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: t.Optional(t.String()),
  },
  { description: 'Classified genderized names' },
)

export const BatchPersonalNameGenderedOutSchema = t.Object({
  personalNames: t.Optional(
    t.Array(PersonalNameGenderedOutSchema, { description: 'Classified genderized names' }),
  ),
})

export const PersonalNameGeoInSchema = t.Object({
  countryIso2: t.Optional(t.String()),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const BatchPersonalNameGeoInSchema = t.Object({
  facts: t.Optional(t.Array(FactInSchema)),
  personalNames: t.Optional(t.Array(PersonalNameGeoInSchema)),
})

export const PersonalNameGeoOutSchema = t.Object(
  {
    countriesTop: t.Optional(
      t.Array(t.String({ description: 'List countries (top 10)' }), {
        description: 'List countries (top 10)',
      }),
    ),
    country: t.Optional(t.String({ description: 'Most likely country ' })),
    countryAlt: t.Optional(t.String({ description: 'Second best alternative : country ' })),
    id: t.Optional(t.String()),
    name: t.Optional(t.String({ description: 'The input name.' })),
    probabilityAltCalibrated: t.Optional(
      t.Number({
        format: 'double',
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for country OR countryAlt to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    probabilityCalibrated: t.Optional(
      t.Number({
        format: 'double',
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for country to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    region: t.Optional(
      t.String({ description: 'Most likely region (based on country ISO2 code)' }),
    ),
    score: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 100,
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: t.Optional(t.String()),
    subRegion: t.Optional(
      t.String({ description: 'Most likely sub region (based on country ISO2 code)' }),
    ),
    topRegion: t.Optional(
      t.String({ description: 'Most likely top region (based on country ISO2 code)' }),
    ),
  },
  { description: 'Classified geo names' },
)

export const BatchPersonalNameGeoOutSchema = t.Object({
  personalNames: t.Optional(
    t.Array(PersonalNameGeoOutSchema, { description: 'Classified geo names' }),
  ),
})

export const PersonalNameGeoSubdivisionInSchema = t.Object({
  countryIso2: t.Optional(t.String()),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  subdivisionIso: t.Optional(t.String()),
})

export const BatchPersonalNameGeoSubdivisionInSchema = t.Object({
  facts: t.Optional(t.Array(FactInSchema)),
  personalNames: t.Optional(t.Array(PersonalNameGeoSubdivisionInSchema)),
})

export const BatchPersonalNameInSchema = t.Object({
  facts: t.Optional(t.Array(FactInSchema)),
  personalNames: t.Optional(t.Array(PersonalNameInSchema)),
})

export const FirstLastNameOutSchema = t.Object(
  {
    firstName: t.Optional(t.String({ description: 'The first name (also known as given name)' })),
    id: t.Optional(t.String()),
    lastName: t.Optional(
      t.String({ description: 'The last name (also known as family name, or surname)' }),
    ),
    script: t.Optional(t.String()),
  },
  { description: 'First / last name structure corresponding to the most likely parsing.' },
)

export const PersonalNameParsedOutSchema = t.Object({
  firstLastName: t.Optional(FirstLastNameOutSchema),
  id: t.Optional(t.String()),
  name: t.Optional(t.String({ description: 'The input name' })),
  nameParserType: t.Optional(
    t.UnionEnum(
      [
        'FN1LN1',
        'LN1FN1',
        'FN1LN2',
        'LN2FN1',
        'FN1LNx',
        'LNxFN1',
        'FN2LN1',
        'LN1FN2',
        'FN2LN2',
        'LN2FN2',
        'FN2LNx',
        'LNxFN2',
        'FNxLN1',
        'LN1FNx',
        'FNxLN2',
        'LN2FNx',
        'FNxLNx',
        'LNxFNx',
      ],
      {
        description:
          'Name parsing is addressed as a classification problem, for example FN1LN1 means a first then last name order.',
        default: undefined,
      },
    ),
  ),
  nameParserTypeAlt: t.Optional(
    t.UnionEnum(
      [
        'FN1LN1',
        'LN1FN1',
        'FN1LN2',
        'LN2FN1',
        'FN1LNx',
        'LNxFN1',
        'FN2LN1',
        'LN1FN2',
        'FN2LN2',
        'LN2FN2',
        'FN2LNx',
        'LNxFN2',
        'FNxLN1',
        'LN1FNx',
        'FNxLN2',
        'LN2FNx',
        'FNxLNx',
        'LNxFNx',
      ],
      {
        description:
          'Second best alternative parsing. Name parsing is addressed as a classification problem, for example FN1LN1 means a first then last name order.',
        default: undefined,
      },
    ),
  ),
  score: t.Optional(
    t.Number({
      format: 'double',
      minimum: 0,
      maximum: 100,
      description:
        'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
    }),
  ),
  script: t.Optional(t.String()),
})

export const BatchPersonalNameParsedOutSchema = t.Object({
  personalNames: t.Optional(
    t.Array(PersonalNameParsedOutSchema, { description: 'Classified parsed names' }),
  ),
})

export const PersonalNameReligionedOutSchema = t.Object(
  {
    id: t.Optional(t.String()),
    name: t.Optional(t.String({ description: 'The input name.' })),
    probabilityAltCalibrated: t.Optional(
      t.Number({
        format: 'double',
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for country OR countryAlt to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    probabilityCalibrated: t.Optional(
      t.Number({
        format: 'double',
        minimum: -1,
        maximum: 1,
        description:
          'The calibrated probability for country to have been guessed correctly. -1 = still calibrating. ',
      }),
    ),
    religion: t.Optional(t.String({ description: 'Most likely religion' })),
    religionAlt: t.Optional(t.String({ description: 'Second best alternative : religion ' })),
    religionsTop: t.Optional(
      t.Array(t.String({ description: 'List countries (top 10)' }), {
        description: 'List countries (top 10)',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 100,
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: t.Optional(t.String()),
  },
  { description: 'religious-coded names' },
)

export const BatchPersonalNameReligionedOutSchema = t.Object({
  personalNames: t.Optional(
    t.Array(PersonalNameReligionedOutSchema, { description: 'religious-coded names' }),
  ),
})

export const PersonalNameSubdivisionInSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  subdivisionIso: t.Optional(t.String()),
})

export const BatchPersonalNameSubdivisionInSchema = t.Object({
  facts: t.Optional(t.Array(FactInSchema)),
  personalNames: t.Optional(t.Array(PersonalNameSubdivisionInSchema)),
})

export const ProperNounCategorizedOutSchema = t.Object(
  {
    commonType: t.Optional(t.String({ description: 'The most likely common name type' })),
    commonTypeAlt: t.Optional(
      t.String({ description: 'Best alternative for : The most likely common name type' }),
    ),
    id: t.Optional(t.String()),
    name: t.Optional(t.String({ description: 'The input name' })),
    score: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 100,
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      }),
    ),
    script: t.Optional(t.String()),
  },
  { description: 'Classified typed proper names' },
)

export const BatchProperNounCategorizedOutSchema = t.Object(
  {
    properNouns: t.Optional(
      t.Array(ProperNounCategorizedOutSchema, { description: 'Classified typed proper names' }),
    ),
  },
  {
    description:
      'Represents the output of inferring the common type (anthroponym, toponym, brand, etc.) from a list of proper names.',
  },
)

export const FeedbackLoopOutSchema = t.Object({
  feedbackCredits: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of units recredited as per feedback loop successful classification',
    }),
  ),
})

export const RegionISOSchema = t.Object(
  {
    countryFIPS: t.Optional(t.String()),
    countryISO2: t.Optional(t.String()),
    countryISO3: t.Optional(t.String()),
    countryName: t.Optional(t.String()),
    countryNumCode: t.Optional(t.String()),
    region: t.Optional(t.String()),
    subregion: t.Optional(t.String()),
    topregion: t.Optional(t.String()),
  },
  { description: 'List of countries and regions' },
)

export const RegionOutSchema = t.Object({
  countriesAndRegions: t.Optional(
    t.Array(RegionISOSchema, { description: 'List of countries and regions' }),
  ),
})
