import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
})
  .describe('The current billing period.')
  .configure({ ref: 'APIBillingPeriodUsageOut' })

export type APIBillingPeriodUsageOut = typeof APIBillingPeriodUsageOutSchema.infer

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
})
  .describe('The list of classifiers and versions.')
  .configure({ ref: 'APIClassifierOut' })

export type APIClassifierOut = typeof APIClassifierOutSchema.infer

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
}).configure({ ref: 'APIClassifierTaxonomyOut' })

export type APIClassifierTaxonomyOut = typeof APIClassifierTaxonomyOutSchema.infer

export const SoftwareVersionOutSchema = type({
  'softwareNameAndVersion?': type('string').describe('The software version'),
  'softwareVersion?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The software version major minor build',
    ),
  )
    .array()
    .describe('The software version major minor build'),
})
  .describe('The software version.')
  .configure({ ref: 'SoftwareVersionOut' })

export type SoftwareVersionOut = typeof SoftwareVersionOutSchema.infer

export const APIClassifiersStatusOutSchema = type({
  'classifiers?': type(APIClassifierOutSchema)
    .array()
    .describe('The list of classifiers and versions.'),
  'softwareVersion?': SoftwareVersionOutSchema,
}).configure({ ref: 'APIClassifiersStatusOut' })

export type APIClassifiersStatusOut = typeof APIClassifiersStatusOutSchema.infer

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
}).configure({ ref: 'APIKeyOut' })

export type APIKeyOut = typeof APIKeyOutSchema.infer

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
})
  .describe('Detailed usage as reported by the deduplicating API counter.')
  .configure({ ref: 'APICounterV2Out' })

export type APICounterV2Out = typeof APICounterV2OutSchema.infer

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
})
  .describe('The API Plan governing the subscription.')
  .configure({ ref: 'APIPlanSubscriptionOut' })

export type APIPlanSubscriptionOut = typeof APIPlanSubscriptionOutSchema.infer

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
}).configure({ ref: 'APIPeriodUsageOut' })

export type APIPeriodUsageOut = typeof APIPeriodUsageOutSchema.infer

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
})
  .describe('List of API Services')
  .configure({ ref: 'APIServiceOut' })

export type APIServiceOut = typeof APIServiceOutSchema.infer

export const APIServicesOutSchema = type({
  'apiServices?': type(APIServiceOutSchema).array().describe('List of API Services'),
}).configure({ ref: 'APIServicesOut' })

export type APIServicesOut = typeof APIServicesOutSchema.infer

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
}).configure({ ref: 'APIUsageAggregatedOut' })

export type APIUsageAggregatedOut = typeof APIUsageAggregatedOutSchema.infer

export const APIUsageHistoryOutSchema = type({
  'detailedUsage?': type(APICounterV2OutSchema)
    .array()
    .describe('Detailed usage as reported by the deduplicating API counter.'),
}).configure({ ref: 'APIUsageHistoryOut' })

export type APIUsageHistoryOut = typeof APIUsageHistoryOutSchema.infer

export const FirstLastNameGeoInSchema = type({
  'countryIso2?': 'string',
  'firstName?': 'string',
  'id?': 'string',
  'lastName?': 'string',
}).configure({ ref: 'FirstLastNameGeoIn' })

export type FirstLastNameGeoIn = typeof FirstLastNameGeoInSchema.infer

export const CorridorInSchema = type({
  'firstLastNameGeoFrom?': FirstLastNameGeoInSchema,
  'firstLastNameGeoTo?': FirstLastNameGeoInSchema,
  'id?': 'string',
})
  .describe(
    'Represent any transnational interaction between names (ex. remittance, communication, cross-border investment, airline travel',
  )
  .configure({ ref: 'CorridorIn' })

export type CorridorIn = typeof CorridorInSchema.infer

export const FactInSchema = type({ 'id?': 'string', 'name?': 'string' }).configure({
  ref: 'FactIn',
})

export type FactIn = typeof FactInSchema.infer

export const BatchCorridorInSchema = type({
  'corridorFromTo?': type(CorridorInSchema).array(),
  'facts?': type(FactInSchema).array(),
}).configure({ ref: 'BatchCorridorIn' })

export type BatchCorridorIn = typeof BatchCorridorInSchema.infer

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
})
  .describe(
    'Represents the output of inferring the LIKELY ethnicity from a personal name, given an country of residence.',
  )
  .configure({ ref: 'FirstLastNameDiasporaedOut' })

export type FirstLastNameDiasporaedOut = typeof FirstLastNameDiasporaedOutSchema.infer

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
})
  .describe('Represents the output of inferring the LIKELY gender from a personal name.')
  .configure({ ref: 'FirstLastNameGenderedOut' })

export type FirstLastNameGenderedOut = typeof FirstLastNameGenderedOutSchema.infer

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
})
  .describe('Represents the output of inferring the LIKELY country of Origin from a personal name.')
  .configure({ ref: 'FirstLastNameOriginedOut' })

export type FirstLastNameOriginedOut = typeof FirstLastNameOriginedOutSchema.infer

export const CorridorOutSchema = type({
  'FirstLastNameDiasporaedOut?': FirstLastNameDiasporaedOutSchema,
  'FirstLastNameGenderedOut?': FirstLastNameGenderedOutSchema,
  'FirstLastNameOriginedOut?': FirstLastNameOriginedOutSchema,
  'id?': 'string',
  'script?': 'string',
})
  .describe(
    'Represent multiple classifications for corridor sender and receiver (gender, country, origin, diaspora)',
  )
  .configure({ ref: 'CorridorOut' })

export type CorridorOut = typeof CorridorOutSchema.infer

export const BatchCorridorOutSchema = type({
  'corridorFromTo?': type(CorridorOutSchema).array().describe('Classified corridors'),
}).configure({ ref: 'BatchCorridorOut' })

export type BatchCorridorOut = typeof BatchCorridorOutSchema.infer

export const BatchFirstLastNameDiasporaedOutSchema = type({
  'personalNames?': type(FirstLastNameDiasporaedOutSchema)
    .array()
    .describe('Classified diaspora names'),
})
  .describe(
    'Represents the output of inferring the LIKELY ethnicity from a personal name, given an country of residence.',
  )
  .configure({ ref: 'BatchFirstLastNameDiasporaedOut' })

export type BatchFirstLastNameDiasporaedOut = typeof BatchFirstLastNameDiasporaedOutSchema.infer

export const FirstLastNameGenderInSchema = type({
  'firstName?': 'string',
  'gender?': type('string').describe('The known gender of the name'),
  'id?': 'string',
  'lastName?': 'string',
}).configure({ ref: 'FirstLastNameGenderIn' })

export type FirstLastNameGenderIn = typeof FirstLastNameGenderInSchema.infer

export const BatchFirstLastNameGenderInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNames?': type(FirstLastNameGenderInSchema).array(),
}).configure({ ref: 'BatchFirstLastNameGenderIn' })

export type BatchFirstLastNameGenderIn = typeof BatchFirstLastNameGenderInSchema.infer

export const BatchFirstLastNameGenderedOutSchema = type({
  'personalNames?': type(FirstLastNameGenderedOutSchema)
    .array()
    .describe('Classified genderized names'),
})
  .describe('Represents the output of inferring the LIKELY gender from a list of personal names.')
  .configure({ ref: 'BatchFirstLastNameGenderedOut' })

export type BatchFirstLastNameGenderedOut = typeof BatchFirstLastNameGenderedOutSchema.infer

export const BatchFirstLastNameGeoInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNames?': type(FirstLastNameGeoInSchema).array(),
}).configure({ ref: 'BatchFirstLastNameGeoIn' })

export type BatchFirstLastNameGeoIn = typeof BatchFirstLastNameGeoInSchema.infer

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
})
  .describe(
    'Represents the geographic name origin at a country subclassification level (usually regional or state level).',
  )
  .configure({ ref: 'FirstLastNameGeoSubclassificationOut' })

export type FirstLastNameGeoSubclassificationOut =
  typeof FirstLastNameGeoSubclassificationOutSchema.infer

export const BatchFirstLastNameGeoSubclassificationOutSchema = type({
  'personalNames?': type(FirstLastNameGeoSubclassificationOutSchema)
    .array()
    .describe('Classified names at sub country level (region or state)'),
})
  .describe(
    'Represents the output of inferring the LIKELY country subclassification (regional names).',
  )
  .configure({ ref: 'BatchFirstLastNameGeoSubclassificationOut' })

export type BatchFirstLastNameGeoSubclassificationOut =
  typeof BatchFirstLastNameGeoSubclassificationOutSchema.infer

export const FirstLastNameGeoZippedInSchema = type({
  'countryIso2?': 'string',
  'firstName?': 'string',
  'id?': 'string',
  'lastName?': 'string',
  'zipCode?': 'string',
}).configure({ ref: 'FirstLastNameGeoZippedIn' })

export type FirstLastNameGeoZippedIn = typeof FirstLastNameGeoZippedInSchema.infer

export const BatchFirstLastNameGeoZippedInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNames?': type(FirstLastNameGeoZippedInSchema).array(),
}).configure({ ref: 'BatchFirstLastNameGeoZippedIn' })

export type BatchFirstLastNameGeoZippedIn = typeof BatchFirstLastNameGeoZippedInSchema.infer

export const FirstLastNameInSchema = type({
  'firstName?': 'string',
  'id?': 'string',
  'lastName?': 'string',
}).configure({ ref: 'FirstLastNameIn' })

export type FirstLastNameIn = typeof FirstLastNameInSchema.infer

export const BatchFirstLastNameInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNames?': type(FirstLastNameInSchema).array(),
}).configure({ ref: 'BatchFirstLastNameIn' })

export type BatchFirstLastNameIn = typeof BatchFirstLastNameInSchema.infer

export const BatchFirstLastNameOriginedOutSchema = type({
  'personalNames?': type(FirstLastNameOriginedOutSchema)
    .array()
    .describe('Classified origined names'),
})
  .describe('Represents the output of inferring the LIKELY origin from a list of personal names.')
  .configure({ ref: 'BatchFirstLastNameOriginedOut' })

export type BatchFirstLastNameOriginedOut = typeof BatchFirstLastNameOriginedOutSchema.infer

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
})
  .describe(
    'Represents the output of inferring the LIKELY country and phone code from a personal name and phone number.',
  )
  .configure({ ref: 'FirstLastNamePhoneCodedOut' })

export type FirstLastNamePhoneCodedOut = typeof FirstLastNamePhoneCodedOutSchema.infer

export const BatchFirstLastNamePhoneCodedOutSchema = type({
  'personalNamesWithPhoneNumbers?': type(FirstLastNamePhoneCodedOutSchema)
    .array()
    .describe('Classified phone-coded names'),
})
  .describe(
    'Represents the output of inferring the LIKELY country and phone code of personal names+phones.',
  )
  .configure({ ref: 'BatchFirstLastNamePhoneCodedOut' })

export type BatchFirstLastNamePhoneCodedOut = typeof BatchFirstLastNamePhoneCodedOutSchema.infer

export const FirstLastNamePhoneNumberGeoInSchema = type({
  'countryIso2?': 'string',
  'countryIso2Alt?': 'string',
  'firstName?': 'string',
  'id?': 'string',
  'lastName?': 'string',
  'phoneNumber?': 'string',
}).configure({ ref: 'FirstLastNamePhoneNumberGeoIn' })

export type FirstLastNamePhoneNumberGeoIn = typeof FirstLastNamePhoneNumberGeoInSchema.infer

export const BatchFirstLastNamePhoneNumberGeoInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNamesWithPhoneNumbers?': type(FirstLastNamePhoneNumberGeoInSchema).array(),
}).configure({ ref: 'BatchFirstLastNamePhoneNumberGeoIn' })

export type BatchFirstLastNamePhoneNumberGeoIn =
  typeof BatchFirstLastNamePhoneNumberGeoInSchema.infer

export const FirstLastNamePhoneNumberInSchema = type({
  'firstName?': 'string',
  'id?': 'string',
  'lastName?': 'string',
  'phoneNumber?': 'string',
}).configure({ ref: 'FirstLastNamePhoneNumberIn' })

export type FirstLastNamePhoneNumberIn = typeof FirstLastNamePhoneNumberInSchema.infer

export const BatchFirstLastNamePhoneNumberInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNamesWithPhoneNumbers?': type(FirstLastNamePhoneNumberInSchema).array(),
}).configure({ ref: 'BatchFirstLastNamePhoneNumberIn' })

export type BatchFirstLastNamePhoneNumberIn = typeof BatchFirstLastNamePhoneNumberInSchema.infer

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
})
  .describe(
    "Represents the output of inferring the LIKELY US 'race/ethnicity' from a personal name, given US country of residence and (optionally) a ZIP5 code.",
  )
  .configure({ ref: 'FirstLastNameUSRaceEthnicityOut' })

export type FirstLastNameUSRaceEthnicityOut = typeof FirstLastNameUSRaceEthnicityOutSchema.infer

export const BatchFirstLastNameUSRaceEthnicityOutSchema = type({
  'personalNames?': type(FirstLastNameUSRaceEthnicityOutSchema)
    .array()
    .describe("Classified US 'race'/ethnicized names"),
})
  .describe(
    "Represents the output of inferring the LIKELY US 'race/ethnicity' from a personal name, given US country of residence and (optionally) a ZIP5 code.",
  )
  .configure({ ref: 'BatchFirstLastNameUSRaceEthnicityOut' })

export type BatchFirstLastNameUSRaceEthnicityOut =
  typeof BatchFirstLastNameUSRaceEthnicityOutSchema.infer

export const PersonalNameInSchema = type({ 'id?': 'string', 'name?': 'string' }).configure({
  ref: 'PersonalNameIn',
})

export type PersonalNameIn = typeof PersonalNameInSchema.infer

export const MatchPersonalFirstLastNameInSchema = type({
  'id?': 'string',
  'name1?': FirstLastNameInSchema,
  'name2?': PersonalNameInSchema,
}).configure({ ref: 'MatchPersonalFirstLastNameIn' })

export type MatchPersonalFirstLastNameIn = typeof MatchPersonalFirstLastNameInSchema.infer

export const BatchMatchPersonalFirstLastNameInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNames?': type(MatchPersonalFirstLastNameInSchema).array(),
}).configure({ ref: 'BatchMatchPersonalFirstLastNameIn' })

export type BatchMatchPersonalFirstLastNameIn = typeof BatchMatchPersonalFirstLastNameInSchema.infer

export const NameGeoInSchema = type({
  'countryIso2?': 'string',
  'id?': 'string',
  'name?': 'string',
}).configure({ ref: 'NameGeoIn' })

export type NameGeoIn = typeof NameGeoInSchema.infer

export const BatchNameGeoInSchema = type({
  'facts?': type(FactInSchema).array(),
  'properNouns?': type(NameGeoInSchema).array(),
}).configure({ ref: 'BatchNameGeoIn' })

export type BatchNameGeoIn = typeof BatchNameGeoInSchema.infer

export const NameInSchema = type({ 'id?': 'string', 'name?': 'string' }).configure({
  ref: 'NameIn',
})

export type NameIn = typeof NameInSchema.infer

export const BatchNameInSchema = type({
  'facts?': type(FactInSchema).array(),
  'properNouns?': type(NameInSchema).array(),
}).configure({ ref: 'BatchNameIn' })

export type BatchNameIn = typeof BatchNameInSchema.infer

export const NameMatchCandidateOutSchema = type({
  'candidateName?': type('string').describe('The name matching candidate name'),
  'predScoreFamilyName?': type('number').describe('The family name prediction score.'),
  'predScoreGivenName?': type('number').describe('The given name prediction score.'),
  'probability?': type('number').describe('The name matching estimated probability.'),
})
  .describe('The ordered list of name matching candidates')
  .configure({ ref: 'NameMatchCandidateOut' })

export type NameMatchCandidateOut = typeof NameMatchCandidateOutSchema.infer

export const NameMatchCandidatesOutSchema = type({
  'firstName?': type('string').describe('The first name (also known as given name)'),
  'id?': 'string',
  'lastName?': type('string').describe('The last name (also known as family name, or surname)'),
  'matchCandidates?': type(NameMatchCandidateOutSchema)
    .array()
    .describe('The ordered list of name matching candidates'),
  'orderOption?': type('string').describe('The option for ordering'),
  'script?': 'string',
})
  .describe('Classified matched names')
  .configure({ ref: 'NameMatchCandidatesOut' })

export type NameMatchCandidatesOut = typeof NameMatchCandidatesOutSchema.infer

export const BatchNameMatchCandidatesOutSchema = type({
  'namesAndMatchCandidates?': type(NameMatchCandidatesOutSchema)
    .array()
    .describe('Classified matched names'),
}).configure({ ref: 'BatchNameMatchCandidatesOut' })

export type BatchNameMatchCandidatesOut = typeof BatchNameMatchCandidatesOutSchema.infer

export const NameMatchedOutSchema = type({
  'id?': 'string',
  'matchStatus?': type("'Match' | 'Mismatch'").describe('The name matching status.'),
  'score?': 'number',
  'script?': 'string',
})
  .describe('Classified matched names')
  .configure({ ref: 'NameMatchedOut' })

export type NameMatchedOut = typeof NameMatchedOutSchema.infer

export const BatchNameMatchedOutSchema = type({
  'matchedNames?': type(NameMatchedOutSchema).array().describe('Classified matched names'),
}).configure({ ref: 'BatchNameMatchedOut' })

export type BatchNameMatchedOut = typeof BatchNameMatchedOutSchema.infer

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
})
  .describe('Caste group-coded names')
  .configure({ ref: 'PersonalNameCastegroupOut' })

export type PersonalNameCastegroupOut = typeof PersonalNameCastegroupOutSchema.infer

export const BatchPersonalNameCastegroupOutSchema = type({
  'personalNames?': type(PersonalNameCastegroupOutSchema)
    .array()
    .describe('Caste group-coded names'),
}).configure({ ref: 'BatchPersonalNameCastegroupOut' })

export type BatchPersonalNameCastegroupOut = typeof BatchPersonalNameCastegroupOutSchema.infer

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
})
  .describe('Classified genderized names')
  .configure({ ref: 'PersonalNameGenderedOut' })

export type PersonalNameGenderedOut = typeof PersonalNameGenderedOutSchema.infer

export const BatchPersonalNameGenderedOutSchema = type({
  'personalNames?': type(PersonalNameGenderedOutSchema)
    .array()
    .describe('Classified genderized names'),
}).configure({ ref: 'BatchPersonalNameGenderedOut' })

export type BatchPersonalNameGenderedOut = typeof BatchPersonalNameGenderedOutSchema.infer

export const PersonalNameGeoInSchema = type({
  'countryIso2?': 'string',
  'id?': 'string',
  'name?': 'string',
}).configure({ ref: 'PersonalNameGeoIn' })

export type PersonalNameGeoIn = typeof PersonalNameGeoInSchema.infer

export const BatchPersonalNameGeoInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNames?': type(PersonalNameGeoInSchema).array(),
}).configure({ ref: 'BatchPersonalNameGeoIn' })

export type BatchPersonalNameGeoIn = typeof BatchPersonalNameGeoInSchema.infer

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
})
  .describe('Classified geo names')
  .configure({ ref: 'PersonalNameGeoOut' })

export type PersonalNameGeoOut = typeof PersonalNameGeoOutSchema.infer

export const BatchPersonalNameGeoOutSchema = type({
  'personalNames?': type(PersonalNameGeoOutSchema).array().describe('Classified geo names'),
}).configure({ ref: 'BatchPersonalNameGeoOut' })

export type BatchPersonalNameGeoOut = typeof BatchPersonalNameGeoOutSchema.infer

export const PersonalNameGeoSubdivisionInSchema = type({
  'countryIso2?': 'string',
  'id?': 'string',
  'name?': 'string',
  'subdivisionIso?': 'string',
}).configure({ ref: 'PersonalNameGeoSubdivisionIn' })

export type PersonalNameGeoSubdivisionIn = typeof PersonalNameGeoSubdivisionInSchema.infer

export const BatchPersonalNameGeoSubdivisionInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNames?': type(PersonalNameGeoSubdivisionInSchema).array(),
}).configure({ ref: 'BatchPersonalNameGeoSubdivisionIn' })

export type BatchPersonalNameGeoSubdivisionIn = typeof BatchPersonalNameGeoSubdivisionInSchema.infer

export const BatchPersonalNameInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNames?': type(PersonalNameInSchema).array(),
}).configure({ ref: 'BatchPersonalNameIn' })

export type BatchPersonalNameIn = typeof BatchPersonalNameInSchema.infer

export const FirstLastNameOutSchema = type({
  'firstName?': type('string').describe('The first name (also known as given name)'),
  'id?': 'string',
  'lastName?': type('string').describe('The last name (also known as family name, or surname)'),
  'script?': 'string',
})
  .describe('First / last name structure corresponding to the most likely parsing.')
  .configure({ ref: 'FirstLastNameOut' })

export type FirstLastNameOut = typeof FirstLastNameOutSchema.infer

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
}).configure({ ref: 'PersonalNameParsedOut' })

export type PersonalNameParsedOut = typeof PersonalNameParsedOutSchema.infer

export const BatchPersonalNameParsedOutSchema = type({
  'personalNames?': type(PersonalNameParsedOutSchema).array().describe('Classified parsed names'),
}).configure({ ref: 'BatchPersonalNameParsedOut' })

export type BatchPersonalNameParsedOut = typeof BatchPersonalNameParsedOutSchema.infer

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
})
  .describe('religious-coded names')
  .configure({ ref: 'PersonalNameReligionedOut' })

export type PersonalNameReligionedOut = typeof PersonalNameReligionedOutSchema.infer

export const BatchPersonalNameReligionedOutSchema = type({
  'personalNames?': type(PersonalNameReligionedOutSchema).array().describe('religious-coded names'),
}).configure({ ref: 'BatchPersonalNameReligionedOut' })

export type BatchPersonalNameReligionedOut = typeof BatchPersonalNameReligionedOutSchema.infer

export const PersonalNameSubdivisionInSchema = type({
  'id?': 'string',
  'name?': 'string',
  'subdivisionIso?': 'string',
}).configure({ ref: 'PersonalNameSubdivisionIn' })

export type PersonalNameSubdivisionIn = typeof PersonalNameSubdivisionInSchema.infer

export const BatchPersonalNameSubdivisionInSchema = type({
  'facts?': type(FactInSchema).array(),
  'personalNames?': type(PersonalNameSubdivisionInSchema).array(),
}).configure({ ref: 'BatchPersonalNameSubdivisionIn' })

export type BatchPersonalNameSubdivisionIn = typeof BatchPersonalNameSubdivisionInSchema.infer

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
})
  .describe('Classified typed proper names')
  .configure({ ref: 'ProperNounCategorizedOut' })

export type ProperNounCategorizedOut = typeof ProperNounCategorizedOutSchema.infer

export const BatchProperNounCategorizedOutSchema = type({
  'properNouns?': type(ProperNounCategorizedOutSchema)
    .array()
    .describe('Classified typed proper names'),
})
  .describe(
    'Represents the output of inferring the common type (anthroponym, toponym, brand, etc.) from a list of proper names.',
  )
  .configure({ ref: 'BatchProperNounCategorizedOut' })

export type BatchProperNounCategorizedOut = typeof BatchProperNounCategorizedOutSchema.infer

export const FeedbackLoopOutSchema = type({
  'feedbackCredits?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of units recredited as per feedback loop successful classification'),
}).configure({ ref: 'FeedbackLoopOut' })

export type FeedbackLoopOut = typeof FeedbackLoopOutSchema.infer

export const RegionISOSchema = type({
  'countryFIPS?': 'string',
  'countryISO2?': 'string',
  'countryISO3?': 'string',
  'countryName?': 'string',
  'countryNumCode?': 'string',
  'region?': 'string',
  'subregion?': 'string',
  'topregion?': 'string',
})
  .describe('List of countries and regions')
  .configure({ ref: 'RegionISO' })

export type RegionISO = typeof RegionISOSchema.infer

export const RegionOutSchema = type({
  'countriesAndRegions?': type(RegionISOSchema).array().describe('List of countries and regions'),
}).configure({ ref: 'RegionOut' })

export type RegionOut = typeof RegionOutSchema.infer

export const ApiKeySecurityScheme = {
  description: 'api_key required',
  in: 'header',
  name: 'X-API-KEY',
  type: 'apiKey',
}
