import { type } from 'arktype'

export const APIBillingPeriodUsageOutSchema = type({
  'apiKey?': type('string').describe('User API Key.'),
  'billingStatus?': type('string').describe('Current period billing status ex OPEN.'),
  'hardLimit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Current period hard limit (reaching the limit sends an email notification and blocks the API Key).',
    ),
  'periodEnded?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("Datetime when the the plan's current period endend."),
  'periodStarted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("Datetime when the the plan's current period started."),
  'softLimit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Current period soft limit (reaching the limit sends an email notification).'),
  'stripeCurrentPeriodEnd?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "Datetime when the the plan's current period endend (in Stripe). Internal and Stripe periodicity should ~coincide.",
    ),
  'stripeCurrentPeriodStart?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "Datetime when the the plan's current period started (in Stripe). Internal and Stripe periodicity should ~coincide.",
    ),
  'subscriptionStarted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Datetime when the user subscribed to the plan.'),
  'usage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Current period usage in units (NB some API endpoints use more than one unit).'),
}).describe('The current billing period.')

export type APIBillingPeriodUsageOutSchema = typeof APIBillingPeriodUsageOutSchema.infer

export const APIClassifierOutSchema = type({
  'classifierName?': type('string').describe('The classifier name'),
  'learning?': type('boolean').describe('True if the classifier is learning'),
  'probabilityCalibrated?': type('boolean').describe(
    'True if the classifier has finished the initial learning and calibrated probabilities (meanwhile, during initial learning, probabilities will be equal to -1)',
  ),
  'serving?': type('boolean').describe(
    'True if the classifier is serving requests (has reached minimal learning, is not shutting down)',
  ),
  'shuttingDown?': type('boolean').describe('True if the classifier is shutting down'),
}).describe('The list of classifiers and versions.')

export type APIClassifierOutSchema = typeof APIClassifierOutSchema.infer

export const APIClassifierTaxonomyOutSchema = type({
  'classifierName?': type('string').describe(
    'Name of the classifier as per apiStatus (corresponds also to the name of the service in apiServices)',
  ),
  'classifyingScripts?': type(
    type('string').describe('The scripts / alphabets this classifiers classifies to'),
  )
    .array()
    .describe('The scripts / alphabets this classifiers classifies to'),
  'taxonomyClasses?': type(
    type('string').describe('The taxonomy classes this classifier classifies to'),
  )
    .array()
    .describe('The taxonomy classes this classifier classifies to'),
})

export type APIClassifierTaxonomyOutSchema = typeof APIClassifierTaxonomyOutSchema.infer

export const SoftwareVersionOutSchema = type({
  'softwareNameAndVersion?': type('string').describe('The software version'),
  'softwareVersion?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The software version major minor build',
    ),
  )
    .array()
    .describe('The software version major minor build'),
}).describe('The software version.')

export type SoftwareVersionOutSchema = typeof SoftwareVersionOutSchema.infer

export const APIClassifiersStatusOutSchema = type({
  'classifiers?': type(APIClassifierOutSchema)
    .array()
    .describe('The list of classifiers and versions.'),
  'softwareVersion?': SoftwareVersionOutSchema,
})

export type APIClassifiersStatusOutSchema = typeof APIClassifiersStatusOutSchema.infer

export const APIKeyOutSchema = type({
  'admin?': type('boolean').describe('The API Key has admin role.'),
  'anonymized?': type('boolean').describe(
    "The API Key is anonymized (using SHA-252 digest for logging). Set learnable=false and anonymized=true for highest privacy (ie. to forget data as it's processed).",
  ),
  'apiKey?': type('string').describe('The user API Key.'),
  'corporate?': type('boolean').describe(
    'The API Key has role corporate (ex SWIFT payments instead of Stripe payments).',
  ),
  'disabled?': type('boolean').describe('The API Key is temporarily or permanently disabled.'),
  'learnable?': type('boolean').describe(
    "The API Key is learnable (without assuming truthfulness) for machine learning. Set learnable=false and anonymized=true for highest privacy (ie. to forget data as it's processed).",
  ),
  'partner?': type('boolean').describe('The API Key has partner role.'),
  'striped?': type('boolean').describe('The API Key is associated to a valid Stripe account.'),
  'userId?': type('string').describe('The user identifier.'),
  'vetted?': type('boolean').describe(
    'The API Key is vetted (assumed truthful) for machine learning.',
  ),
})

export type APIKeyOutSchema = typeof APIKeyOutSchema.infer

export const APICounterV2OutSchema = type({
  'apiKey?': APIKeyOutSchema,
  'apiService?': type('string').describe('The apiService corresponds to the classifier name.'),
  'createdDateTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The create datetime of the counter.'),
  'hostAddress?': type('string').describe('The processing hostAddress.'),
  'lastFlushedDateTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The flush datetime of the counter.'),
  'lastUsedDateTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The last usage datetime of the counter.'),
  'serviceFeaturesUsage?': type({
    '[string]': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Usage of special features, such as Chinese, Japanese.'),
  }).describe('Usage of special features, such as Chinese, Japanese.'),
  'totalUsage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The usage of the counter.'),
}).describe('Detailed usage as reported by the deduplicating API counter.')

export type APICounterV2OutSchema = typeof APICounterV2OutSchema.infer

export const APIPlanSubscriptionOutSchema = type({
  'apiKey?': type('string').describe('User API Key.'),
  'currency?': type('string').describe('Current plan Currency for prices.'),
  'currencyFactor?': type('number').describe('For USD, GBP, EUR - the factor is 1.'),
  'planBaseFeesKey?': type('string').describe('Current plan key (as in Stripe product).'),
  'planEnded?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Datetime when the user ended the plan.'),
  'planName?': type('string').describe('Current plan name.'),
  'planQuota?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Current plan quota in quantity of units (NB: some API use several units per name).'),
  'planStarted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Datetime when the user subscribed to the current plan.'),
  'planStatus?': type('string').describe('Plan status.'),
  'price?': type('number').describe(
    'Current plan price for overages expressed in Currency (extra price per unit above the free quota).',
  ),
  'priceOverage?': type('number').describe(
    'Current plan price for overages expressed in Currency (extra price per unit above the free quota).',
  ),
  'priceOverageUSD?': type('number').describe(
    'Current plan price for overages expressed in USD (extra price per unit above the free quota).',
  ),
  'priceUSD?': type('number').describe(
    'Current plan monthly price expressed in USD (includes a free quota).',
  ),
  'priorPlanStarted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Datetime when the user subscribed to the prior plan.'),
  'stripeCustomerId?': type('string').describe('Stripe customer identifier.'),
  'stripeStatus?': type('string').describe('Stripe status ex active.'),
  'stripeSubscription?': type('string').describe('Stripe subscription identifier.'),
  'taxRate?': type('number').describe('Applicable tax rate for the plan.'),
  'userId?': type('string').describe('Internal user identifier.'),
}).describe('The API Plan governing the subscription.')

export type APIPlanSubscriptionOutSchema = typeof APIPlanSubscriptionOutSchema.infer

export const APIPeriodUsageOutSchema = type({
  'billingPeriod?': APIBillingPeriodUsageOutSchema,
  'overageCurrency?': type('string').describe('Currency of the overage amount.'),
  'overageExclTax?': type('number').describe('Overage amount including any tax.'),
  'overageInclTax?': type('number').describe('Overage amount including tax (if applicable).'),
  'overageQuantity?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Quantity above monthly quota of the current subscritpion, in units.'),
  'subscription?': APIPlanSubscriptionOutSchema,
})

export type APIPeriodUsageOutSchema = typeof APIPeriodUsageOutSchema.infer

export const APIServiceOutSchema = type({
  'costInUnits?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Indicates how many units per call this service costs (ex. the number of units per name)',
  ),
  'serviceGroup?': type('string').describe(
    'Groups together classifiers providing a similar service (ex. gender groups personalname_gender and personalfullname_gender)',
  ),
  'serviceName?': type('string').describe(
    'A service name corresponds to classifier name in apiStatus (ex. personalname_gender or personalfullname_gender)',
  ),
}).describe('List of API Services')

export type APIServiceOutSchema = typeof APIServiceOutSchema.infer

export const APIServicesOutSchema = type({
  'apiServices?': type(APIServiceOutSchema).array().describe('List of API Services'),
})

export type APIServicesOutSchema = typeof APIServicesOutSchema.infer

export const APIUsageAggregatedOutSchema = type({
  'colHeaders?': type(type('string').describe('apiServices as column headers '))
    .array()
    .describe('apiServices as column headers '),
  'data?': type(
    type(
      type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Data points : usage per DAY, WEEK or MONTH and per apiService',
      ),
    )
      .array()
      .describe('Data points : usage per DAY, WEEK or MONTH and per apiService'),
  )
    .array()
    .describe('Data points : usage per DAY, WEEK or MONTH and per apiService'),
  'historyTruncated?': type('boolean').describe('If the history was truncaded due to data limit'),
  'periodEnd?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('End datetime of the reporting period'),
  'periodStart?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Start datetime of the reporting period'),
  'rowHeaders?': type(type('string').describe('dates as row headers '))
    .array()
    .describe('dates as row headers '),
  'timeUnit?': type('string').describe('Time unit is DAY, WEEK or MONTH depending on prior usage'),
  'totalUsage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total usage in the current period'),
})

export type APIUsageAggregatedOutSchema = typeof APIUsageAggregatedOutSchema.infer

export const APIUsageHistoryOutSchema = type({
  'detailedUsage?': type(APICounterV2OutSchema)
    .array()
    .describe('Detailed usage as reported by the deduplicating API counter.'),
})

export type APIUsageHistoryOutSchema = typeof APIUsageHistoryOutSchema.infer

export const FirstLastNameGeoInSchema = type({
  'countryIso2?': 'string',
  'firstName?': 'string',
  'id?': 'string',
  'lastName?': 'string',
})

export type FirstLastNameGeoInSchema = typeof FirstLastNameGeoInSchema.infer

export const CorridorInSchema = type({
  'firstLastNameGeoFrom?': FirstLastNameGeoInSchema,
  'firstLastNameGeoTo?': FirstLastNameGeoInSchema,
  'id?': 'string',
}).describe(
  'Represent any transnational interaction between names (ex. remittance, communication, cross-border investment, airline travel',
)

export type CorridorInSchema = typeof CorridorInSchema.infer

export const FactInSchema = type({ 'id?': 'string', 'name?': 'string' })

export type FactInSchema = typeof FactInSchema.infer

export const BatchCorridorInSchema = type({
  'corridorFromTo?': type(CorridorInSchema).array(),
  'facts?': type(FactInSchema).array(),
})

export type BatchCorridorInSchema = typeof BatchCorridorInSchema.infer

export const FirstLastNameDiasporaedOutSchema = type({
  'countryIso2?': type('string').describe(
    'From input data, the countryIso2 of geographic context (US,CA etc.)',
  ),
  'ethnicitiesTop?': type(type('string').describe('List most likely ethnicities (top 10)'))
    .array()
    .describe('List most likely ethnicities (top 10)'),
  'ethnicity?': type('string').describe('The most likely ethnicity'),
  'ethnicityAlt?': type('string').describe('The second best alternative ethnicity'),
  'firstName?': type('string').describe('The first name (also known as given name)'),
  'id?': 'string',
  'lastName?': type('string').describe('The last name (also known as family name, or surname)'),
  'lifted?': type('boolean').describe(
    'Indicates if the output ethnicity is based on machine learning only, or further lifted as a known fact by a country-specific rule. Let us know if you believe ethnicity is incorrect on a specific case where lifted is true.',
  ),
  'probabilityAltCalibrated?': type('number >= -1 & number <= 1').describe(
    'The calibrated probability for ethnicity OR ethnicityAlt to have been guessed correctly. -1 = still calibrating. ',
  ),
  'probabilityCalibrated?': type('number >= -1 & number <= 1').describe(
    'The calibrated probability for ethnicity to have been guessed correctly. -1 = still calibrating. ',
  ),
  'score?': type('number >= 0 & number <= 100').describe(
    'Compatibility to NamSor_v1 Diaspora score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
  ),
  'script?': 'string',
}).describe(
  'Represents the output of inferring the LIKELY ethnicity from a personal name, given an country of residence.',
)

export type FirstLastNameDiasporaedOutSchema = typeof FirstLastNameDiasporaedOutSchema.infer

export const FirstLastNameGenderedOutSchema = type({
  'firstName?': type('string').describe('The first name (also known as given name)'),
  'genderScale?': type('number >= -1 & number <= 1').describe(
    'Compatibility to NamSor_v1 Gender Scale M[-1..U..+1]F value.',
  ),
  'id?': 'string',
  'lastName?': type('string').describe('The last name (also known as family name, or surname)'),
  'likelyGender?': type("'male' | 'female' | 'unknown'").describe('Most likely gender'),
  'probabilityCalibrated?': type('number >= -1 & number <= 1').describe(
    'The calibrated probability for inferred gender to have been guessed correctly. -1 = still calibrating. ',
  ),
  'score?': type('number >= 0 & number <= 100').describe(
    'Compatibility to NamSor_v1 Gender score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
  ),
  'script?': 'string',
}).describe('Represents the output of inferring the LIKELY gender from a personal name.')

export type FirstLastNameGenderedOutSchema = typeof FirstLastNameGenderedOutSchema.infer

export const FirstLastNameOriginedOutSchema = type({
  'countriesOriginTop?': type(type('string').describe('List countries of Origin (top 10)'))
    .array()
    .describe('List countries of Origin (top 10)'),
  'countryOrigin?': type('string').describe('Most likely country of Origin'),
  'countryOriginAlt?': type('string').describe('Second best alternative : country of Origin'),
  'firstName?': type('string').describe('The first name (also known as given name)'),
  'id?': 'string',
  'lastName?': type('string').describe('The last name (also known as family name, or surname)'),
  'probabilityAltCalibrated?': type('number >= -1 & number <= 1').describe(
    'The calibrated probability for countryOrigin OR countryOriginAlt to have been guessed correctly. -1 = still calibrating. ',
  ),
  'probabilityCalibrated?': type('number >= -1 & number <= 1').describe(
    'The calibrated probability for countryOrigin to have been guessed correctly. -1 = still calibrating. ',
  ),
  'regionOrigin?': type('string').describe(
    'Most likely region of Origin (based on countryOrigin ISO2 code)',
  ),
  'score?': type('number >= 0 & number <= 100').describe(
    'Compatibility to NamSor_v1 Origin score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
  ),
  'script?': 'string',
  'subRegionOrigin?': type('string').describe(
    'Most likely sub region of Origin (based on countryOrigin ISO2 code)',
  ),
  'topRegionOrigin?': type('string').describe(
    'Most likely top region of Origin (based on countryOrigin ISO2 code)',
  ),
}).describe('Represents the output of inferring the LIKELY country of Origin from a personal name.')

export type FirstLastNameOriginedOutSchema = typeof FirstLastNameOriginedOutSchema.infer

export const CorridorOutSchema = type({
  'FirstLastNameDiasporaedOut?': FirstLastNameDiasporaedOutSchema,
  'FirstLastNameGenderedOut?': FirstLastNameGenderedOutSchema,
  'FirstLastNameOriginedOut?': FirstLastNameOriginedOutSchema,
  'id?': 'string',
  'script?': 'string',
}).describe(
  'Represent multiple classifications for corridor sender and receiver (gender, country, origin, diaspora)',
)

export type CorridorOutSchema = typeof CorridorOutSchema.infer

export const BatchCorridorOutSchema = type({
  'corridorFromTo?': type(CorridorOutSchema).array().describe('Classified corridors'),
})

export type BatchCorridorOutSchema = typeof BatchCorridorOutSchema.infer

export const BatchFirstLastNameDiasporaedOutSchema = type({
  'personalNames?': type(FirstLastNameDiasporaedOutSchema)
    .array()
    .describe('Classified diaspora names'),
}).describe(
  'Represents the output of inferring the LIKELY ethnicity from a personal name, given an country of residence.',
)

export type BatchFirstLastNameDiasporaedOutSchema =
  typeof BatchFirstLastNameDiasporaedOutSchema.infer

export const FirstLastNameGenderInSchema = type({
  'firstName?': 'string',
  'gender?': type('string').describe('The known gender of the name'),
  'id?': 'string',
  'lastName?': 'string',
})

export type FirstLastNameGenderInSchema = typeof FirstLastNameGenderInSchema.infer

export const BatchFirstLastNameGenderInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNames?': type(FirstLastNameGenderInSchema).array(),
})

export type BatchFirstLastNameGenderInSchema = typeof BatchFirstLastNameGenderInSchema.infer

export const BatchFirstLastNameGenderedOutSchema = type({
  'personalNames?': type(FirstLastNameGenderedOutSchema)
    .array()
    .describe('Classified genderized names'),
}).describe('Represents the output of inferring the LIKELY gender from a list of personal names.')

export type BatchFirstLastNameGenderedOutSchema = typeof BatchFirstLastNameGenderedOutSchema.infer

export const BatchFirstLastNameGeoInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNames?': type(FirstLastNameGeoInSchema).array(),
})

export type BatchFirstLastNameGeoInSchema = typeof BatchFirstLastNameGeoInSchema.infer

export const FirstLastNameGeoSubclassificationOutSchema = type({
  'countryIso2?': type('string').describe('The input country ISO2 code'),
  'firstName?': type('string').describe('The first name (also known as given name)'),
  'id?': 'string',
  'lastName?': type('string').describe('The last name (also known as family name, or surname)'),
  'probabilityAltCalibrated?': type('number >= -1 & number <= 1').describe(
    'The calibrated probability for subclassification OR subclassificationAlt to have been guessed correctly. -1 = still calibrating. ',
  ),
  'probabilityCalibrated?': type('number >= -1 & number <= 1').describe(
    'The calibrated probability for subclassification to have been guessed correctly. -1 = still calibrating. ',
  ),
  'score?': type('number >= 0 & number <= 100').describe(
    'Compatibility to NamSor_v1 Origin score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
  ),
  'script?': 'string',
  'subClassification?': type('string').describe('Most likely subclassification ISO_3166-2 code'),
  'subClassificationAlt?': type('string').describe(
    'Second best alternative : subclassification ISO_3166-2 code',
  ),
  'subclassificationTop?': type(
    type('string').describe('List subclassification ISO_3166-2 codes (top 10)'),
  )
    .array()
    .describe('List subclassification ISO_3166-2 codes (top 10)'),
}).describe(
  'Represents the geographic name origin at a country subclassification level (usually regional or state level).',
)

export type FirstLastNameGeoSubclassificationOutSchema =
  typeof FirstLastNameGeoSubclassificationOutSchema.infer

export const BatchFirstLastNameGeoSubclassificationOutSchema = type({
  'personalNames?': type(FirstLastNameGeoSubclassificationOutSchema)
    .array()
    .describe('Classified names at sub country level (region or state)'),
}).describe(
  'Represents the output of inferring the LIKELY country subclassification (regional names).',
)

export type BatchFirstLastNameGeoSubclassificationOutSchema =
  typeof BatchFirstLastNameGeoSubclassificationOutSchema.infer

export const FirstLastNameGeoZippedInSchema = type({
  'countryIso2?': 'string',
  'firstName?': 'string',
  'id?': 'string',
  'lastName?': 'string',
  'zipCode?': 'string',
})

export type FirstLastNameGeoZippedInSchema = typeof FirstLastNameGeoZippedInSchema.infer

export const BatchFirstLastNameGeoZippedInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNames?': type(FirstLastNameGeoZippedInSchema).array(),
})

export type BatchFirstLastNameGeoZippedInSchema = typeof BatchFirstLastNameGeoZippedInSchema.infer

export const FirstLastNameInSchema = type({
  'firstName?': 'string',
  'id?': 'string',
  'lastName?': 'string',
})

export type FirstLastNameInSchema = typeof FirstLastNameInSchema.infer

export const BatchFirstLastNameInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNames?': type(FirstLastNameInSchema).array(),
})

export type BatchFirstLastNameInSchema = typeof BatchFirstLastNameInSchema.infer

export const BatchFirstLastNameOriginedOutSchema = type({
  'personalNames?': type(FirstLastNameOriginedOutSchema)
    .array()
    .describe('Classified origined names'),
}).describe('Represents the output of inferring the LIKELY origin from a list of personal names.')

export type BatchFirstLastNameOriginedOutSchema = typeof BatchFirstLastNameOriginedOutSchema.infer

export const FirstLastNamePhoneCodedOutSchema = type({
  'countryIso2?': 'string',
  'firstName?': type('string').describe('The first name (also known as given name)'),
  'id?': 'string',
  'internationalPhoneNumberVerified?': type('string').describe(
    'The normalized phone number, verified using libphonenumber.',
  ),
  'lastName?': type('string').describe('The last name (also known as family name, or surname)'),
  'originCountryIso2?': type('string').describe('The likely country of origin of the name.'),
  'originCountryIso2Alt?': type('string').describe(
    'The best alternative country of origin of the name.',
  ),
  'phoneCountryCode?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The phone country code of the phone number, verified using libphonenumber.'),
  'phoneCountryCodeAlt?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The best alternative phone country code of the phone number.'),
  'phoneCountryIso2?': type('string').describe('The likely country of the phone number.'),
  'phoneCountryIso2Alt?': type('string').describe(
    'The best alternative country of the phone number.',
  ),
  'phoneCountryIso2Verified?': type('string').describe(
    'The phone ISO2 country code, verified using libphonenumber.',
  ),
  'phoneNumber?': type('string').describe('The input phone number.'),
  'score?': type('number >= 0 & number <= 100').describe(
    'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
  ),
  'script?': 'string',
  'verified?': type('boolean').describe(
    'Indicates if the phone number could be positively verified using libphonenumber.',
  ),
}).describe(
  'Represents the output of inferring the LIKELY country and phone code from a personal name and phone number.',
)

export type FirstLastNamePhoneCodedOutSchema = typeof FirstLastNamePhoneCodedOutSchema.infer

export const BatchFirstLastNamePhoneCodedOutSchema = type({
  'personalNamesWithPhoneNumbers?': type(FirstLastNamePhoneCodedOutSchema)
    .array()
    .describe('Classified phone-coded names'),
}).describe(
  'Represents the output of inferring the LIKELY country and phone code of personal names+phones.',
)

export type BatchFirstLastNamePhoneCodedOutSchema =
  typeof BatchFirstLastNamePhoneCodedOutSchema.infer

export const FirstLastNamePhoneNumberGeoInSchema = type({
  'countryIso2?': 'string',
  'countryIso2Alt?': 'string',
  'firstName?': 'string',
  'id?': 'string',
  'lastName?': 'string',
  'phoneNumber?': 'string',
})

export type FirstLastNamePhoneNumberGeoInSchema = typeof FirstLastNamePhoneNumberGeoInSchema.infer

export const BatchFirstLastNamePhoneNumberGeoInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNamesWithPhoneNumbers?': type(FirstLastNamePhoneNumberGeoInSchema).array(),
})

export type BatchFirstLastNamePhoneNumberGeoInSchema =
  typeof BatchFirstLastNamePhoneNumberGeoInSchema.infer

export const FirstLastNamePhoneNumberInSchema = type({
  'firstName?': 'string',
  'id?': 'string',
  'lastName?': 'string',
  'phoneNumber?': 'string',
})

export type FirstLastNamePhoneNumberInSchema = typeof FirstLastNamePhoneNumberInSchema.infer

export const BatchFirstLastNamePhoneNumberInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNamesWithPhoneNumbers?': type(FirstLastNamePhoneNumberInSchema).array(),
})

export type BatchFirstLastNamePhoneNumberInSchema =
  typeof BatchFirstLastNamePhoneNumberInSchema.infer

export const FirstLastNameUSRaceEthnicityOutSchema = type({
  'firstName?': type('string').describe('The first name (also known as given name)'),
  'id?': 'string',
  'lastName?': type('string').describe('The last name (also known as family name, or surname)'),
  'probabilityAltCalibrated?': type('number >= -1 & number <= 1').describe(
    'The calibrated probability for raceEthnicity OR raceEthnicityAlt to have been guessed correctly. -1 = still calibrating. ',
  ),
  'probabilityCalibrated?': type('number >= -1 & number <= 1').describe(
    'The calibrated probability for raceEthnicity to have been guessed correctly. -1 = still calibrating. ',
  ),
  'raceEthnicitiesTop?': type(type('string').describe("List 'race'/ethnicities"))
    .array()
    .describe("List 'race'/ethnicities"),
  'raceEthnicity?': type("'W_NL' | 'HL' | 'A' | 'B_NL' | 'AI_AN' | 'PI'").describe(
    "Most likely US 'race'/ethnicity",
  ),
  'raceEthnicityAlt?': type("'W_NL' | 'HL' | 'A' | 'B_NL' | 'AI_AN' | 'PI'").describe(
    "Second most likely US 'race'/ethnicity",
  ),
  'score?': type('number >= 0 & number <= 100').describe(
    'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
  ),
  'script?': 'string',
}).describe(
  "Represents the output of inferring the LIKELY US 'race/ethnicity' from a personal name, given US country of residence and (optionally) a ZIP5 code.",
)

export type FirstLastNameUSRaceEthnicityOutSchema =
  typeof FirstLastNameUSRaceEthnicityOutSchema.infer

export const BatchFirstLastNameUSRaceEthnicityOutSchema = type({
  'personalNames?': type(FirstLastNameUSRaceEthnicityOutSchema)
    .array()
    .describe("Classified US 'race'/ethnicized names"),
}).describe(
  "Represents the output of inferring the LIKELY US 'race/ethnicity' from a personal name, given US country of residence and (optionally) a ZIP5 code.",
)

export type BatchFirstLastNameUSRaceEthnicityOutSchema =
  typeof BatchFirstLastNameUSRaceEthnicityOutSchema.infer

export const PersonalNameInSchema = type({ 'id?': 'string', 'name?': 'string' })

export type PersonalNameInSchema = typeof PersonalNameInSchema.infer

export const MatchPersonalFirstLastNameInSchema = type({
  'id?': 'string',
  'name1?': FirstLastNameInSchema,
  'name2?': PersonalNameInSchema,
})

export type MatchPersonalFirstLastNameInSchema = typeof MatchPersonalFirstLastNameInSchema.infer

export const BatchMatchPersonalFirstLastNameInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNames?': type(MatchPersonalFirstLastNameInSchema).array(),
})

export type BatchMatchPersonalFirstLastNameInSchema =
  typeof BatchMatchPersonalFirstLastNameInSchema.infer

export const NameGeoInSchema = type({
  'countryIso2?': 'string',
  'id?': 'string',
  'name?': 'string',
})

export type NameGeoInSchema = typeof NameGeoInSchema.infer

export const BatchNameGeoInSchema = type({
  'facts?': type(FactInSchema).array(),
  'properNouns?': type(NameGeoInSchema).array(),
})

export type BatchNameGeoInSchema = typeof BatchNameGeoInSchema.infer

export const NameInSchema = type({ 'id?': 'string', 'name?': 'string' })

export type NameInSchema = typeof NameInSchema.infer

export const BatchNameInSchema = type({
  'facts?': type(FactInSchema).array(),
  'properNouns?': type(NameInSchema).array(),
})

export type BatchNameInSchema = typeof BatchNameInSchema.infer

export const NameMatchCandidateOutSchema = type({
  'candidateName?': type('string').describe('The name matching candidate name'),
  'predScoreFamilyName?': type('number').describe('The family name prediction score.'),
  'predScoreGivenName?': type('number').describe('The given name prediction score.'),
  'probability?': type('number').describe('The name matching estimated probability.'),
}).describe('The ordered list of name matching candidates')

export type NameMatchCandidateOutSchema = typeof NameMatchCandidateOutSchema.infer

export const NameMatchCandidatesOutSchema = type({
  'firstName?': type('string').describe('The first name (also known as given name)'),
  'id?': 'string',
  'lastName?': type('string').describe('The last name (also known as family name, or surname)'),
  'matchCandidates?': type(NameMatchCandidateOutSchema)
    .array()
    .describe('The ordered list of name matching candidates'),
  'orderOption?': type('string').describe('The option for ordering'),
  'script?': 'string',
}).describe('Classified matched names')

export type NameMatchCandidatesOutSchema = typeof NameMatchCandidatesOutSchema.infer

export const BatchNameMatchCandidatesOutSchema = type({
  'namesAndMatchCandidates?': type(NameMatchCandidatesOutSchema)
    .array()
    .describe('Classified matched names'),
})

export type BatchNameMatchCandidatesOutSchema = typeof BatchNameMatchCandidatesOutSchema.infer

export const NameMatchedOutSchema = type({
  'id?': 'string',
  'matchStatus?': type("'Match' | 'Mismatch'").describe('The name matching status.'),
  'score?': 'number',
  'script?': 'string',
}).describe('Classified matched names')

export type NameMatchedOutSchema = typeof NameMatchedOutSchema.infer

export const BatchNameMatchedOutSchema = type({
  'matchedNames?': type(NameMatchedOutSchema).array().describe('Classified matched names'),
})

export type BatchNameMatchedOutSchema = typeof BatchNameMatchedOutSchema.infer

export const PersonalNameCastegroupOutSchema = type({
  'castegroup?': type('string').describe('Most likely caste group'),
  'castegroupAlt?': type('string').describe('Second best alternative : caste group '),
  'castegroupTop?': type(type('string').describe('List caste group (top 10)'))
    .array()
    .describe('List caste group (top 10)'),
  'id?': 'string',
  'name?': type('string').describe('The input name.'),
  'probabilityAltCalibrated?': type('number >= -1 & number <= 1').describe(
    'The calibrated probability for country OR countryAlt to have been guessed correctly. -1 = still calibrating. ',
  ),
  'probabilityCalibrated?': type('number >= -1 & number <= 1').describe(
    'The calibrated probability for country to have been guessed correctly. -1 = still calibrating. ',
  ),
  'score?': type('number >= 0 & number <= 100').describe(
    'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
  ),
  'script?': 'string',
}).describe('Caste group-coded names')

export type PersonalNameCastegroupOutSchema = typeof PersonalNameCastegroupOutSchema.infer

export const BatchPersonalNameCastegroupOutSchema = type({
  'personalNames?': type(PersonalNameCastegroupOutSchema)
    .array()
    .describe('Caste group-coded names'),
})

export type BatchPersonalNameCastegroupOutSchema = typeof BatchPersonalNameCastegroupOutSchema.infer

export const PersonalNameGenderedOutSchema = type({
  'genderScale?': type('number >= -1 & number <= 1').describe(
    'Compatibility to NamSor_v1 Gender Scale M[-1..U..+1]F value.',
  ),
  'id?': 'string',
  'likelyGender?': type("'male' | 'female' | 'unknown'").describe('Most likely gender'),
  'name?': type('string').describe('The input name'),
  'probabilityCalibrated?': type('number >= -1 & number <= 1').describe(
    'The calibrated probability for inferred gender to have been guessed correctly. -1 = still calibrating. ',
  ),
  'score?': type('number >= 0 & number <= 100').describe(
    'Compatibility to NamSor_v1 Gender score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
  ),
  'script?': 'string',
}).describe('Classified genderized names')

export type PersonalNameGenderedOutSchema = typeof PersonalNameGenderedOutSchema.infer

export const BatchPersonalNameGenderedOutSchema = type({
  'personalNames?': type(PersonalNameGenderedOutSchema)
    .array()
    .describe('Classified genderized names'),
})

export type BatchPersonalNameGenderedOutSchema = typeof BatchPersonalNameGenderedOutSchema.infer

export const PersonalNameGeoInSchema = type({
  'countryIso2?': 'string',
  'id?': 'string',
  'name?': 'string',
})

export type PersonalNameGeoInSchema = typeof PersonalNameGeoInSchema.infer

export const BatchPersonalNameGeoInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNames?': type(PersonalNameGeoInSchema).array(),
})

export type BatchPersonalNameGeoInSchema = typeof BatchPersonalNameGeoInSchema.infer

export const PersonalNameGeoOutSchema = type({
  'countriesTop?': type(type('string').describe('List countries (top 10)'))
    .array()
    .describe('List countries (top 10)'),
  'country?': type('string').describe('Most likely country '),
  'countryAlt?': type('string').describe('Second best alternative : country '),
  'id?': 'string',
  'name?': type('string').describe('The input name.'),
  'probabilityAltCalibrated?': type('number >= -1 & number <= 1').describe(
    'The calibrated probability for country OR countryAlt to have been guessed correctly. -1 = still calibrating. ',
  ),
  'probabilityCalibrated?': type('number >= -1 & number <= 1').describe(
    'The calibrated probability for country to have been guessed correctly. -1 = still calibrating. ',
  ),
  'region?': type('string').describe('Most likely region (based on country ISO2 code)'),
  'score?': type('number >= 0 & number <= 100').describe(
    'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
  ),
  'script?': 'string',
  'subRegion?': type('string').describe('Most likely sub region (based on country ISO2 code)'),
  'topRegion?': type('string').describe('Most likely top region (based on country ISO2 code)'),
}).describe('Classified geo names')

export type PersonalNameGeoOutSchema = typeof PersonalNameGeoOutSchema.infer

export const BatchPersonalNameGeoOutSchema = type({
  'personalNames?': type(PersonalNameGeoOutSchema).array().describe('Classified geo names'),
})

export type BatchPersonalNameGeoOutSchema = typeof BatchPersonalNameGeoOutSchema.infer

export const PersonalNameGeoSubdivisionInSchema = type({
  'countryIso2?': 'string',
  'id?': 'string',
  'name?': 'string',
  'subdivisionIso?': 'string',
})

export type PersonalNameGeoSubdivisionInSchema = typeof PersonalNameGeoSubdivisionInSchema.infer

export const BatchPersonalNameGeoSubdivisionInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNames?': type(PersonalNameGeoSubdivisionInSchema).array(),
})

export type BatchPersonalNameGeoSubdivisionInSchema =
  typeof BatchPersonalNameGeoSubdivisionInSchema.infer

export const BatchPersonalNameInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNames?': type(PersonalNameInSchema).array(),
})

export type BatchPersonalNameInSchema = typeof BatchPersonalNameInSchema.infer

export const FirstLastNameOutSchema = type({
  'firstName?': type('string').describe('The first name (also known as given name)'),
  'id?': 'string',
  'lastName?': type('string').describe('The last name (also known as family name, or surname)'),
  'script?': 'string',
}).describe('First / last name structure corresponding to the most likely parsing.')

export type FirstLastNameOutSchema = typeof FirstLastNameOutSchema.infer

export const PersonalNameParsedOutSchema = type({
  'firstLastName?': FirstLastNameOutSchema,
  'id?': 'string',
  'name?': type('string').describe('The input name'),
  'nameParserType?': type
    .enumerated(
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
    )
    .describe(
      'Name parsing is addressed as a classification problem, for example FN1LN1 means a first then last name order.',
    ),
  'nameParserTypeAlt?': type
    .enumerated(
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
    )
    .describe(
      'Second best alternative parsing. Name parsing is addressed as a classification problem, for example FN1LN1 means a first then last name order.',
    ),
  'score?': type('number >= 0 & number <= 100').describe(
    'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
  ),
  'script?': 'string',
})

export type PersonalNameParsedOutSchema = typeof PersonalNameParsedOutSchema.infer

export const BatchPersonalNameParsedOutSchema = type({
  'personalNames?': type(PersonalNameParsedOutSchema).array().describe('Classified parsed names'),
})

export type BatchPersonalNameParsedOutSchema = typeof BatchPersonalNameParsedOutSchema.infer

export const PersonalNameReligionedOutSchema = type({
  'id?': 'string',
  'name?': type('string').describe('The input name.'),
  'probabilityAltCalibrated?': type('number >= -1 & number <= 1').describe(
    'The calibrated probability for country OR countryAlt to have been guessed correctly. -1 = still calibrating. ',
  ),
  'probabilityCalibrated?': type('number >= -1 & number <= 1').describe(
    'The calibrated probability for country to have been guessed correctly. -1 = still calibrating. ',
  ),
  'religion?': type('string').describe('Most likely religion'),
  'religionAlt?': type('string').describe('Second best alternative : religion '),
  'religionsTop?': type(type('string').describe('List countries (top 10)'))
    .array()
    .describe('List countries (top 10)'),
  'score?': type('number >= 0 & number <= 100').describe(
    'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
  ),
  'script?': 'string',
}).describe('religious-coded names')

export type PersonalNameReligionedOutSchema = typeof PersonalNameReligionedOutSchema.infer

export const BatchPersonalNameReligionedOutSchema = type({
  'personalNames?': type(PersonalNameReligionedOutSchema).array().describe('religious-coded names'),
})

export type BatchPersonalNameReligionedOutSchema = typeof BatchPersonalNameReligionedOutSchema.infer

export const PersonalNameSubdivisionInSchema = type({
  'id?': 'string',
  'name?': 'string',
  'subdivisionIso?': 'string',
})

export type PersonalNameSubdivisionInSchema = typeof PersonalNameSubdivisionInSchema.infer

export const BatchPersonalNameSubdivisionInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNames?': type(PersonalNameSubdivisionInSchema).array(),
})

export type BatchPersonalNameSubdivisionInSchema = typeof BatchPersonalNameSubdivisionInSchema.infer

export const ProperNounCategorizedOutSchema = type({
  'commonType?': type('string').describe('The most likely common name type'),
  'commonTypeAlt?': type('string').describe(
    'Best alternative for : The most likely common name type',
  ),
  'id?': 'string',
  'name?': type('string').describe('The input name'),
  'score?': type('number >= 0 & number <= 100').describe(
    'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
  ),
  'script?': 'string',
}).describe('Classified typed proper names')

export type ProperNounCategorizedOutSchema = typeof ProperNounCategorizedOutSchema.infer

export const BatchProperNounCategorizedOutSchema = type({
  'properNouns?': type(ProperNounCategorizedOutSchema)
    .array()
    .describe('Classified typed proper names'),
}).describe(
  'Represents the output of inferring the common type (anthroponym, toponym, brand, etc.) from a list of proper names.',
)

export type BatchProperNounCategorizedOutSchema = typeof BatchProperNounCategorizedOutSchema.infer

export const FeedbackLoopOutSchema = type({
  'feedbackCredits?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of units recredited as per feedback loop successful classification'),
})

export type FeedbackLoopOutSchema = typeof FeedbackLoopOutSchema.infer

export const RegionISOSchema = type({
  'countryFIPS?': 'string',
  'countryISO2?': 'string',
  'countryISO3?': 'string',
  'countryName?': 'string',
  'countryNumCode?': 'string',
  'region?': 'string',
  'subregion?': 'string',
  'topregion?': 'string',
}).describe('List of countries and regions')

export type RegionISOSchema = typeof RegionISOSchema.infer

export const RegionOutSchema = type({
  'countriesAndRegions?': type(RegionISOSchema).array().describe('List of countries and regions'),
})

export type RegionOutSchema = typeof RegionOutSchema.infer
