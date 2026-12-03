import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const APIBillingPeriodUsageOutSchema = v.pipe(
  v.partial(
    v.object({
      apiKey: v.pipe(v.string(), v.description('User API Key.')),
      billingStatus: v.pipe(v.string(), v.description('Current period billing status ex OPEN.')),
      hardLimit: v.pipe(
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
          'Current period hard limit (reaching the limit sends an email notification and blocks the API Key).',
        ),
      ),
      periodEnded: v.pipe(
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
        v.description("Datetime when the the plan's current period endend."),
      ),
      periodStarted: v.pipe(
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
        v.description("Datetime when the the plan's current period started."),
      ),
      softLimit: v.pipe(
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
          'Current period soft limit (reaching the limit sends an email notification).',
        ),
      ),
      stripeCurrentPeriodEnd: v.pipe(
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
          "Datetime when the the plan's current period endend (in Stripe). Internal and Stripe periodicity should ~coincide.",
        ),
      ),
      stripeCurrentPeriodStart: v.pipe(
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
          "Datetime when the the plan's current period started (in Stripe). Internal and Stripe periodicity should ~coincide.",
        ),
      ),
      subscriptionStarted: v.pipe(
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
        v.description('Datetime when the user subscribed to the plan.'),
      ),
      usage: v.pipe(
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
          'Current period usage in units (NB some API endpoints use more than one unit).',
        ),
      ),
    }),
  ),
  v.description('The current billing period.'),
)

export type APIBillingPeriodUsageOut = v.InferOutput<typeof APIBillingPeriodUsageOutSchema>

export const APIClassifierOutSchema = v.pipe(
  v.partial(
    v.object({
      classifierName: v.pipe(v.string(), v.description('The classifier name')),
      learning: v.pipe(v.boolean(), v.description('True if the classifier is learning')),
      probabilityCalibrated: v.pipe(
        v.boolean(),
        v.description(
          'True if the classifier has finished the initial learning and calibrated probabilities (meanwhile, during initial learning, probabilities will be equal to -1)',
        ),
      ),
      serving: v.pipe(
        v.boolean(),
        v.description(
          'True if the classifier is serving requests (has reached minimal learning, is not shutting down)',
        ),
      ),
      shuttingDown: v.pipe(v.boolean(), v.description('True if the classifier is shutting down')),
    }),
  ),
  v.description('The list of classifiers and versions.'),
)

export type APIClassifierOut = v.InferOutput<typeof APIClassifierOutSchema>

export const APIClassifierTaxonomyOutSchema = v.partial(
  v.object({
    classifierName: v.pipe(
      v.string(),
      v.description(
        'Name of the classifier as per apiStatus (corresponds also to the name of the service in apiServices)',
      ),
    ),
    classifyingScripts: v.pipe(
      v.array(
        v.pipe(v.string(), v.description('The scripts / alphabets this classifiers classifies to')),
      ),
      v.description('The scripts / alphabets this classifiers classifies to'),
    ),
    taxonomyClasses: v.pipe(
      v.array(
        v.pipe(v.string(), v.description('The taxonomy classes this classifier classifies to')),
      ),
      v.description('The taxonomy classes this classifier classifies to'),
    ),
  }),
)

export type APIClassifierTaxonomyOut = v.InferOutput<typeof APIClassifierTaxonomyOutSchema>

export const SoftwareVersionOutSchema = v.pipe(
  v.partial(
    v.object({
      softwareNameAndVersion: v.pipe(v.string(), v.description('The software version')),
      softwareVersion: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The software version major minor build'),
          ),
        ),
        v.description('The software version major minor build'),
      ),
    }),
  ),
  v.description('The software version.'),
)

export type SoftwareVersionOut = v.InferOutput<typeof SoftwareVersionOutSchema>

export const APIClassifiersStatusOutSchema = v.partial(
  v.object({
    classifiers: v.pipe(
      v.array(APIClassifierOutSchema),
      v.description('The list of classifiers and versions.'),
    ),
    softwareVersion: SoftwareVersionOutSchema,
  }),
)

export type APIClassifiersStatusOut = v.InferOutput<typeof APIClassifiersStatusOutSchema>

export const APIKeyOutSchema = v.partial(
  v.object({
    admin: v.pipe(v.boolean(), v.description('The API Key has admin role.')),
    anonymized: v.pipe(
      v.boolean(),
      v.description(
        "The API Key is anonymized (using SHA-252 digest for logging). Set learnable=false and anonymized=true for highest privacy (ie. to forget data as it's processed).",
      ),
    ),
    apiKey: v.pipe(v.string(), v.description('The user API Key.')),
    corporate: v.pipe(
      v.boolean(),
      v.description(
        'The API Key has role corporate (ex SWIFT payments instead of Stripe payments).',
      ),
    ),
    disabled: v.pipe(
      v.boolean(),
      v.description('The API Key is temporarily or permanently disabled.'),
    ),
    learnable: v.pipe(
      v.boolean(),
      v.description(
        "The API Key is learnable (without assuming truthfulness) for machine learning. Set learnable=false and anonymized=true for highest privacy (ie. to forget data as it's processed).",
      ),
    ),
    partner: v.pipe(v.boolean(), v.description('The API Key has partner role.')),
    striped: v.pipe(
      v.boolean(),
      v.description('The API Key is associated to a valid Stripe account.'),
    ),
    userId: v.pipe(v.string(), v.description('The user identifier.')),
    vetted: v.pipe(
      v.boolean(),
      v.description('The API Key is vetted (assumed truthful) for machine learning.'),
    ),
  }),
)

export type APIKeyOut = v.InferOutput<typeof APIKeyOutSchema>

export const APICounterV2OutSchema = v.pipe(
  v.partial(
    v.object({
      apiKey: APIKeyOutSchema,
      apiService: v.pipe(
        v.string(),
        v.description('The apiService corresponds to the classifier name.'),
      ),
      createdDateTime: v.pipe(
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
        v.description('The create datetime of the counter.'),
      ),
      hostAddress: v.pipe(v.string(), v.description('The processing hostAddress.')),
      lastFlushedDateTime: v.pipe(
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
        v.description('The flush datetime of the counter.'),
      ),
      lastUsedDateTime: v.pipe(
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
        v.description('The last usage datetime of the counter.'),
      ),
      serviceFeaturesUsage: v.pipe(
        v.record(
          v.string(),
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
            v.description('Usage of special features, such as Chinese, Japanese.'),
          ),
        ),
        v.description('Usage of special features, such as Chinese, Japanese.'),
      ),
      totalUsage: v.pipe(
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
        v.description('The usage of the counter.'),
      ),
    }),
  ),
  v.description('Detailed usage as reported by the deduplicating API counter.'),
)

export type APICounterV2Out = v.InferOutput<typeof APICounterV2OutSchema>

export const APIPlanSubscriptionOutSchema = v.pipe(
  v.partial(
    v.object({
      apiKey: v.pipe(v.string(), v.description('User API Key.')),
      currency: v.pipe(v.string(), v.description('Current plan Currency for prices.')),
      currencyFactor: v.pipe(v.number(), v.description('For USD, GBP, EUR - the factor is 1.')),
      planBaseFeesKey: v.pipe(
        v.string(),
        v.description('Current plan key (as in Stripe product).'),
      ),
      planEnded: v.pipe(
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
        v.description('Datetime when the user ended the plan.'),
      ),
      planName: v.pipe(v.string(), v.description('Current plan name.')),
      planQuota: v.pipe(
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
          'Current plan quota in quantity of units (NB: some API use several units per name).',
        ),
      ),
      planStarted: v.pipe(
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
        v.description('Datetime when the user subscribed to the current plan.'),
      ),
      planStatus: v.pipe(v.string(), v.description('Plan status.')),
      price: v.pipe(
        v.number(),
        v.description(
          'Current plan price for overages expressed in Currency (extra price per unit above the free quota).',
        ),
      ),
      priceOverage: v.pipe(
        v.number(),
        v.description(
          'Current plan price for overages expressed in Currency (extra price per unit above the free quota).',
        ),
      ),
      priceOverageUSD: v.pipe(
        v.number(),
        v.description(
          'Current plan price for overages expressed in USD (extra price per unit above the free quota).',
        ),
      ),
      priceUSD: v.pipe(
        v.number(),
        v.description('Current plan monthly price expressed in USD (includes a free quota).'),
      ),
      priorPlanStarted: v.pipe(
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
        v.description('Datetime when the user subscribed to the prior plan.'),
      ),
      stripeCustomerId: v.pipe(v.string(), v.description('Stripe customer identifier.')),
      stripeStatus: v.pipe(v.string(), v.description('Stripe status ex active.')),
      stripeSubscription: v.pipe(v.string(), v.description('Stripe subscription identifier.')),
      taxRate: v.pipe(v.number(), v.description('Applicable tax rate for the plan.')),
      userId: v.pipe(v.string(), v.description('Internal user identifier.')),
    }),
  ),
  v.description('The API Plan governing the subscription.'),
)

export type APIPlanSubscriptionOut = v.InferOutput<typeof APIPlanSubscriptionOutSchema>

export const APIPeriodUsageOutSchema = v.partial(
  v.object({
    billingPeriod: APIBillingPeriodUsageOutSchema,
    overageCurrency: v.pipe(v.string(), v.description('Currency of the overage amount.')),
    overageExclTax: v.pipe(v.number(), v.description('Overage amount including any tax.')),
    overageInclTax: v.pipe(
      v.number(),
      v.description('Overage amount including tax (if applicable).'),
    ),
    overageQuantity: v.pipe(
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
      v.description('Quantity above monthly quota of the current subscritpion, in units.'),
    ),
    subscription: APIPlanSubscriptionOutSchema,
  }),
)

export type APIPeriodUsageOut = v.InferOutput<typeof APIPeriodUsageOutSchema>

export const APIServiceOutSchema = v.pipe(
  v.partial(
    v.object({
      costInUnits: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Indicates how many units per call this service costs (ex. the number of units per name)',
        ),
      ),
      serviceGroup: v.pipe(
        v.string(),
        v.description(
          'Groups together classifiers providing a similar service (ex. gender groups personalname_gender and personalfullname_gender)',
        ),
      ),
      serviceName: v.pipe(
        v.string(),
        v.description(
          'A service name corresponds to classifier name in apiStatus (ex. personalname_gender or personalfullname_gender)',
        ),
      ),
    }),
  ),
  v.description('List of API Services'),
)

export type APIServiceOut = v.InferOutput<typeof APIServiceOutSchema>

export const APIServicesOutSchema = v.partial(
  v.object({
    apiServices: v.pipe(v.array(APIServiceOutSchema), v.description('List of API Services')),
  }),
)

export type APIServicesOut = v.InferOutput<typeof APIServicesOutSchema>

export const APIUsageAggregatedOutSchema = v.partial(
  v.object({
    colHeaders: v.pipe(
      v.array(v.pipe(v.string(), v.description('apiServices as column headers '))),
      v.description('apiServices as column headers '),
    ),
    data: v.pipe(
      v.array(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Data points : usage per DAY, WEEK or MONTH and per apiService'),
            ),
          ),
          v.description('Data points : usage per DAY, WEEK or MONTH and per apiService'),
        ),
      ),
      v.description('Data points : usage per DAY, WEEK or MONTH and per apiService'),
    ),
    historyTruncated: v.pipe(
      v.boolean(),
      v.description('If the history was truncaded due to data limit'),
    ),
    periodEnd: v.pipe(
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
      v.description('End datetime of the reporting period'),
    ),
    periodStart: v.pipe(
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
      v.description('Start datetime of the reporting period'),
    ),
    rowHeaders: v.pipe(
      v.array(v.pipe(v.string(), v.description('dates as row headers '))),
      v.description('dates as row headers '),
    ),
    timeUnit: v.pipe(
      v.string(),
      v.description('Time unit is DAY, WEEK or MONTH depending on prior usage'),
    ),
    totalUsage: v.pipe(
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
      v.description('Total usage in the current period'),
    ),
  }),
)

export type APIUsageAggregatedOut = v.InferOutput<typeof APIUsageAggregatedOutSchema>

export const APIUsageHistoryOutSchema = v.partial(
  v.object({
    detailedUsage: v.pipe(
      v.array(APICounterV2OutSchema),
      v.description('Detailed usage as reported by the deduplicating API counter.'),
    ),
  }),
)

export type APIUsageHistoryOut = v.InferOutput<typeof APIUsageHistoryOutSchema>

export const FirstLastNameGeoInSchema = v.partial(
  v.object({
    countryIso2: v.string(),
    firstName: v.string(),
    id: v.string(),
    lastName: v.string(),
  }),
)

export type FirstLastNameGeoIn = v.InferOutput<typeof FirstLastNameGeoInSchema>

export const CorridorInSchema = v.pipe(
  v.partial(
    v.object({
      firstLastNameGeoFrom: FirstLastNameGeoInSchema,
      firstLastNameGeoTo: FirstLastNameGeoInSchema,
      id: v.string(),
    }),
  ),
  v.description(
    'Represent any transnational interaction between names (ex. remittance, communication, cross-border investment, airline travel',
  ),
)

export type CorridorIn = v.InferOutput<typeof CorridorInSchema>

export const FactInSchema = v.partial(v.object({ id: v.string(), name: v.string() }))

export type FactIn = v.InferOutput<typeof FactInSchema>

export const BatchCorridorInSchema = v.partial(
  v.object({ corridorFromTo: v.array(CorridorInSchema), facts: v.array(FactInSchema) }),
)

export type BatchCorridorIn = v.InferOutput<typeof BatchCorridorInSchema>

export const FirstLastNameDiasporaedOutSchema = v.pipe(
  v.partial(
    v.object({
      countryIso2: v.pipe(
        v.string(),
        v.description('From input data, the countryIso2 of geographic context (US,CA etc.)'),
      ),
      ethnicitiesTop: v.pipe(
        v.array(v.pipe(v.string(), v.description('List most likely ethnicities (top 10)'))),
        v.description('List most likely ethnicities (top 10)'),
      ),
      ethnicity: v.pipe(
        v.string(),
        v.description('The most likely ethnicity'),
        v.metadata({ examples: ['Chinese'] }),
      ),
      ethnicityAlt: v.pipe(
        v.string(),
        v.description('The second best alternative ethnicity'),
        v.metadata({ examples: ['Japanese'] }),
      ),
      firstName: v.pipe(v.string(), v.description('The first name (also known as given name)')),
      id: v.string(),
      lastName: v.pipe(
        v.string(),
        v.description('The last name (also known as family name, or surname)'),
      ),
      lifted: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the output ethnicity is based on machine learning only, or further lifted as a known fact by a country-specific rule. Let us know if you believe ethnicity is incorrect on a specific case where lifted is true.',
        ),
      ),
      probabilityAltCalibrated: v.pipe(
        v.pipe(v.number(), v.minValue(-1), v.maxValue(1)),
        v.description(
          'The calibrated probability for ethnicity OR ethnicityAlt to have been guessed correctly. -1 = still calibrating. ',
        ),
      ),
      probabilityCalibrated: v.pipe(
        v.pipe(v.number(), v.minValue(-1), v.maxValue(1)),
        v.description(
          'The calibrated probability for ethnicity to have been guessed correctly. -1 = still calibrating. ',
        ),
      ),
      score: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        v.description(
          'Compatibility to NamSor_v1 Diaspora score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
        ),
      ),
      script: v.string(),
    }),
  ),
  v.description(
    'Represents the output of inferring the LIKELY ethnicity from a personal name, given an country of residence.',
  ),
)

export type FirstLastNameDiasporaedOut = v.InferOutput<typeof FirstLastNameDiasporaedOutSchema>

export const FirstLastNameGenderedOutSchema = v.pipe(
  v.partial(
    v.object({
      firstName: v.pipe(v.string(), v.description('The first name (also known as given name)')),
      genderScale: v.pipe(
        v.pipe(v.number(), v.minValue(-1), v.maxValue(1)),
        v.description('Compatibility to NamSor_v1 Gender Scale M[-1..U..+1]F value.'),
      ),
      id: v.string(),
      lastName: v.pipe(
        v.string(),
        v.description('The last name (also known as family name, or surname)'),
      ),
      likelyGender: v.pipe(
        v.picklist(['male', 'female', 'unknown']),
        v.description('Most likely gender'),
      ),
      probabilityCalibrated: v.pipe(
        v.pipe(v.number(), v.minValue(-1), v.maxValue(1)),
        v.description(
          'The calibrated probability for inferred gender to have been guessed correctly. -1 = still calibrating. ',
        ),
      ),
      score: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        v.description(
          'Compatibility to NamSor_v1 Gender score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
        ),
      ),
      script: v.string(),
    }),
  ),
  v.description('Represents the output of inferring the LIKELY gender from a personal name.'),
)

export type FirstLastNameGenderedOut = v.InferOutput<typeof FirstLastNameGenderedOutSchema>

export const FirstLastNameOriginedOutSchema = v.pipe(
  v.partial(
    v.object({
      countriesOriginTop: v.pipe(
        v.array(v.pipe(v.string(), v.description('List countries of Origin (top 10)'))),
        v.description('List countries of Origin (top 10)'),
      ),
      countryOrigin: v.pipe(v.string(), v.description('Most likely country of Origin')),
      countryOriginAlt: v.pipe(
        v.string(),
        v.description('Second best alternative : country of Origin'),
      ),
      firstName: v.pipe(v.string(), v.description('The first name (also known as given name)')),
      id: v.string(),
      lastName: v.pipe(
        v.string(),
        v.description('The last name (also known as family name, or surname)'),
      ),
      probabilityAltCalibrated: v.pipe(
        v.pipe(v.number(), v.minValue(-1), v.maxValue(1)),
        v.description(
          'The calibrated probability for countryOrigin OR countryOriginAlt to have been guessed correctly. -1 = still calibrating. ',
        ),
      ),
      probabilityCalibrated: v.pipe(
        v.pipe(v.number(), v.minValue(-1), v.maxValue(1)),
        v.description(
          'The calibrated probability for countryOrigin to have been guessed correctly. -1 = still calibrating. ',
        ),
      ),
      regionOrigin: v.pipe(
        v.string(),
        v.description('Most likely region of Origin (based on countryOrigin ISO2 code)'),
      ),
      score: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        v.description(
          'Compatibility to NamSor_v1 Origin score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
        ),
      ),
      script: v.string(),
      subRegionOrigin: v.pipe(
        v.string(),
        v.description('Most likely sub region of Origin (based on countryOrigin ISO2 code)'),
      ),
      topRegionOrigin: v.pipe(
        v.string(),
        v.description('Most likely top region of Origin (based on countryOrigin ISO2 code)'),
      ),
    }),
  ),
  v.description(
    'Represents the output of inferring the LIKELY country of Origin from a personal name.',
  ),
)

export type FirstLastNameOriginedOut = v.InferOutput<typeof FirstLastNameOriginedOutSchema>

export const CorridorOutSchema = v.pipe(
  v.partial(
    v.object({
      FirstLastNameDiasporaedOut: FirstLastNameDiasporaedOutSchema,
      FirstLastNameGenderedOut: FirstLastNameGenderedOutSchema,
      FirstLastNameOriginedOut: FirstLastNameOriginedOutSchema,
      id: v.string(),
      script: v.string(),
    }),
  ),
  v.description(
    'Represent multiple classifications for corridor sender and receiver (gender, country, origin, diaspora)',
  ),
)

export type CorridorOut = v.InferOutput<typeof CorridorOutSchema>

export const BatchCorridorOutSchema = v.partial(
  v.object({
    corridorFromTo: v.pipe(v.array(CorridorOutSchema), v.description('Classified corridors')),
  }),
)

export type BatchCorridorOut = v.InferOutput<typeof BatchCorridorOutSchema>

export const BatchFirstLastNameDiasporaedOutSchema = v.pipe(
  v.partial(
    v.object({
      personalNames: v.pipe(
        v.array(FirstLastNameDiasporaedOutSchema),
        v.description('Classified diaspora names'),
      ),
    }),
  ),
  v.description(
    'Represents the output of inferring the LIKELY ethnicity from a personal name, given an country of residence.',
  ),
)

export type BatchFirstLastNameDiasporaedOut = v.InferOutput<
  typeof BatchFirstLastNameDiasporaedOutSchema
>

export const FirstLastNameGenderInSchema = v.partial(
  v.object({
    firstName: v.string(),
    gender: v.pipe(v.string(), v.description('The known gender of the name')),
    id: v.string(),
    lastName: v.string(),
  }),
)

export type FirstLastNameGenderIn = v.InferOutput<typeof FirstLastNameGenderInSchema>

export const BatchFirstLastNameGenderInSchema = v.partial(
  v.object({ facts: v.array(FactInSchema), personalNames: v.array(FirstLastNameGenderInSchema) }),
)

export type BatchFirstLastNameGenderIn = v.InferOutput<typeof BatchFirstLastNameGenderInSchema>

export const BatchFirstLastNameGenderedOutSchema = v.pipe(
  v.partial(
    v.object({
      personalNames: v.pipe(
        v.array(FirstLastNameGenderedOutSchema),
        v.description('Classified genderized names'),
      ),
    }),
  ),
  v.description(
    'Represents the output of inferring the LIKELY gender from a list of personal names.',
  ),
)

export type BatchFirstLastNameGenderedOut = v.InferOutput<
  typeof BatchFirstLastNameGenderedOutSchema
>

export const BatchFirstLastNameGeoInSchema = v.partial(
  v.object({ facts: v.array(FactInSchema), personalNames: v.array(FirstLastNameGeoInSchema) }),
)

export type BatchFirstLastNameGeoIn = v.InferOutput<typeof BatchFirstLastNameGeoInSchema>

export const FirstLastNameGeoSubclassificationOutSchema = v.pipe(
  v.partial(
    v.object({
      countryIso2: v.pipe(v.string(), v.description('The input country ISO2 code')),
      firstName: v.pipe(v.string(), v.description('The first name (also known as given name)')),
      id: v.string(),
      lastName: v.pipe(
        v.string(),
        v.description('The last name (also known as family name, or surname)'),
      ),
      probabilityAltCalibrated: v.pipe(
        v.pipe(v.number(), v.minValue(-1), v.maxValue(1)),
        v.description(
          'The calibrated probability for subclassification OR subclassificationAlt to have been guessed correctly. -1 = still calibrating. ',
        ),
      ),
      probabilityCalibrated: v.pipe(
        v.pipe(v.number(), v.minValue(-1), v.maxValue(1)),
        v.description(
          'The calibrated probability for subclassification to have been guessed correctly. -1 = still calibrating. ',
        ),
      ),
      score: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        v.description(
          'Compatibility to NamSor_v1 Origin score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
        ),
      ),
      script: v.string(),
      subClassification: v.pipe(
        v.string(),
        v.description('Most likely subclassification ISO_3166-2 code'),
      ),
      subClassificationAlt: v.pipe(
        v.string(),
        v.description('Second best alternative : subclassification ISO_3166-2 code'),
      ),
      subclassificationTop: v.pipe(
        v.array(
          v.pipe(v.string(), v.description('List subclassification ISO_3166-2 codes (top 10)')),
        ),
        v.description('List subclassification ISO_3166-2 codes (top 10)'),
      ),
    }),
  ),
  v.description(
    'Represents the geographic name origin at a country subclassification level (usually regional or state level).',
  ),
)

export type FirstLastNameGeoSubclassificationOut = v.InferOutput<
  typeof FirstLastNameGeoSubclassificationOutSchema
>

export const BatchFirstLastNameGeoSubclassificationOutSchema = v.pipe(
  v.partial(
    v.object({
      personalNames: v.pipe(
        v.array(FirstLastNameGeoSubclassificationOutSchema),
        v.description('Classified names at sub country level (region or state)'),
      ),
    }),
  ),
  v.description(
    'Represents the output of inferring the LIKELY country subclassification (regional names).',
  ),
)

export type BatchFirstLastNameGeoSubclassificationOut = v.InferOutput<
  typeof BatchFirstLastNameGeoSubclassificationOutSchema
>

export const FirstLastNameGeoZippedInSchema = v.partial(
  v.object({
    countryIso2: v.string(),
    firstName: v.string(),
    id: v.string(),
    lastName: v.string(),
    zipCode: v.string(),
  }),
)

export type FirstLastNameGeoZippedIn = v.InferOutput<typeof FirstLastNameGeoZippedInSchema>

export const BatchFirstLastNameGeoZippedInSchema = v.partial(
  v.object({
    facts: v.array(FactInSchema),
    personalNames: v.array(FirstLastNameGeoZippedInSchema),
  }),
)

export type BatchFirstLastNameGeoZippedIn = v.InferOutput<
  typeof BatchFirstLastNameGeoZippedInSchema
>

export const FirstLastNameInSchema = v.partial(
  v.object({ firstName: v.string(), id: v.string(), lastName: v.string() }),
)

export type FirstLastNameIn = v.InferOutput<typeof FirstLastNameInSchema>

export const BatchFirstLastNameInSchema = v.partial(
  v.object({ facts: v.array(FactInSchema), personalNames: v.array(FirstLastNameInSchema) }),
)

export type BatchFirstLastNameIn = v.InferOutput<typeof BatchFirstLastNameInSchema>

export const BatchFirstLastNameOriginedOutSchema = v.pipe(
  v.partial(
    v.object({
      personalNames: v.pipe(
        v.array(FirstLastNameOriginedOutSchema),
        v.description('Classified origined names'),
      ),
    }),
  ),
  v.description(
    'Represents the output of inferring the LIKELY origin from a list of personal names.',
  ),
)

export type BatchFirstLastNameOriginedOut = v.InferOutput<
  typeof BatchFirstLastNameOriginedOutSchema
>

export const FirstLastNamePhoneCodedOutSchema = v.pipe(
  v.partial(
    v.object({
      countryIso2: v.string(),
      firstName: v.pipe(v.string(), v.description('The first name (also known as given name)')),
      id: v.string(),
      internationalPhoneNumberVerified: v.pipe(
        v.string(),
        v.description('The normalized phone number, verified using libphonenumber.'),
      ),
      lastName: v.pipe(
        v.string(),
        v.description('The last name (also known as family name, or surname)'),
      ),
      originCountryIso2: v.pipe(
        v.string(),
        v.description('The likely country of origin of the name.'),
      ),
      originCountryIso2Alt: v.pipe(
        v.string(),
        v.description('The best alternative country of origin of the name.'),
      ),
      phoneCountryCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The phone country code of the phone number, verified using libphonenumber.'),
      ),
      phoneCountryCodeAlt: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The best alternative phone country code of the phone number.'),
      ),
      phoneCountryIso2: v.pipe(
        v.string(),
        v.description('The likely country of the phone number.'),
      ),
      phoneCountryIso2Alt: v.pipe(
        v.string(),
        v.description('The best alternative country of the phone number.'),
      ),
      phoneCountryIso2Verified: v.pipe(
        v.string(),
        v.description('The phone ISO2 country code, verified using libphonenumber.'),
      ),
      phoneNumber: v.pipe(v.string(), v.description('The input phone number.')),
      score: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        v.description(
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
        ),
      ),
      script: v.string(),
      verified: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the phone number could be positively verified using libphonenumber.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents the output of inferring the LIKELY country and phone code from a personal name and phone number.',
  ),
)

export type FirstLastNamePhoneCodedOut = v.InferOutput<typeof FirstLastNamePhoneCodedOutSchema>

export const BatchFirstLastNamePhoneCodedOutSchema = v.pipe(
  v.partial(
    v.object({
      personalNamesWithPhoneNumbers: v.pipe(
        v.array(FirstLastNamePhoneCodedOutSchema),
        v.description('Classified phone-coded names'),
      ),
    }),
  ),
  v.description(
    'Represents the output of inferring the LIKELY country and phone code of personal names+phones.',
  ),
)

export type BatchFirstLastNamePhoneCodedOut = v.InferOutput<
  typeof BatchFirstLastNamePhoneCodedOutSchema
>

export const FirstLastNamePhoneNumberGeoInSchema = v.partial(
  v.object({
    countryIso2: v.string(),
    countryIso2Alt: v.string(),
    firstName: v.string(),
    id: v.string(),
    lastName: v.string(),
    phoneNumber: v.string(),
  }),
)

export type FirstLastNamePhoneNumberGeoIn = v.InferOutput<
  typeof FirstLastNamePhoneNumberGeoInSchema
>

export const BatchFirstLastNamePhoneNumberGeoInSchema = v.partial(
  v.object({
    facts: v.array(FactInSchema),
    personalNamesWithPhoneNumbers: v.array(FirstLastNamePhoneNumberGeoInSchema),
  }),
)

export type BatchFirstLastNamePhoneNumberGeoIn = v.InferOutput<
  typeof BatchFirstLastNamePhoneNumberGeoInSchema
>

export const FirstLastNamePhoneNumberInSchema = v.partial(
  v.object({
    firstName: v.string(),
    id: v.string(),
    lastName: v.string(),
    phoneNumber: v.string(),
  }),
)

export type FirstLastNamePhoneNumberIn = v.InferOutput<typeof FirstLastNamePhoneNumberInSchema>

export const BatchFirstLastNamePhoneNumberInSchema = v.partial(
  v.object({
    facts: v.array(FactInSchema),
    personalNamesWithPhoneNumbers: v.array(FirstLastNamePhoneNumberInSchema),
  }),
)

export type BatchFirstLastNamePhoneNumberIn = v.InferOutput<
  typeof BatchFirstLastNamePhoneNumberInSchema
>

export const FirstLastNameUSRaceEthnicityOutSchema = v.pipe(
  v.partial(
    v.object({
      firstName: v.pipe(v.string(), v.description('The first name (also known as given name)')),
      id: v.string(),
      lastName: v.pipe(
        v.string(),
        v.description('The last name (also known as family name, or surname)'),
      ),
      probabilityAltCalibrated: v.pipe(
        v.pipe(v.number(), v.minValue(-1), v.maxValue(1)),
        v.description(
          'The calibrated probability for raceEthnicity OR raceEthnicityAlt to have been guessed correctly. -1 = still calibrating. ',
        ),
      ),
      probabilityCalibrated: v.pipe(
        v.pipe(v.number(), v.minValue(-1), v.maxValue(1)),
        v.description(
          'The calibrated probability for raceEthnicity to have been guessed correctly. -1 = still calibrating. ',
        ),
      ),
      raceEthnicitiesTop: v.pipe(
        v.array(v.pipe(v.string(), v.description("List 'race'/ethnicities"))),
        v.description("List 'race'/ethnicities"),
      ),
      raceEthnicity: v.pipe(
        v.picklist(['W_NL', 'HL', 'A', 'B_NL', 'AI_AN', 'PI']),
        v.description("Most likely US 'race'/ethnicity"),
      ),
      raceEthnicityAlt: v.pipe(
        v.picklist(['W_NL', 'HL', 'A', 'B_NL', 'AI_AN', 'PI']),
        v.description("Second most likely US 'race'/ethnicity"),
      ),
      score: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        v.description(
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
        ),
      ),
      script: v.string(),
    }),
  ),
  v.description(
    "Represents the output of inferring the LIKELY US 'race/ethnicity' from a personal name, given US country of residence and (optionally) a ZIP5 code.",
  ),
)

export type FirstLastNameUSRaceEthnicityOut = v.InferOutput<
  typeof FirstLastNameUSRaceEthnicityOutSchema
>

export const BatchFirstLastNameUSRaceEthnicityOutSchema = v.pipe(
  v.partial(
    v.object({
      personalNames: v.pipe(
        v.array(FirstLastNameUSRaceEthnicityOutSchema),
        v.description("Classified US 'race'/ethnicized names"),
      ),
    }),
  ),
  v.description(
    "Represents the output of inferring the LIKELY US 'race/ethnicity' from a personal name, given US country of residence and (optionally) a ZIP5 code.",
  ),
)

export type BatchFirstLastNameUSRaceEthnicityOut = v.InferOutput<
  typeof BatchFirstLastNameUSRaceEthnicityOutSchema
>

export const PersonalNameInSchema = v.partial(v.object({ id: v.string(), name: v.string() }))

export type PersonalNameIn = v.InferOutput<typeof PersonalNameInSchema>

export const MatchPersonalFirstLastNameInSchema = v.partial(
  v.object({ id: v.string(), name1: FirstLastNameInSchema, name2: PersonalNameInSchema }),
)

export type MatchPersonalFirstLastNameIn = v.InferOutput<typeof MatchPersonalFirstLastNameInSchema>

export const BatchMatchPersonalFirstLastNameInSchema = v.partial(
  v.object({
    facts: v.array(FactInSchema),
    personalNames: v.array(MatchPersonalFirstLastNameInSchema),
  }),
)

export type BatchMatchPersonalFirstLastNameIn = v.InferOutput<
  typeof BatchMatchPersonalFirstLastNameInSchema
>

export const NameGeoInSchema = v.partial(
  v.object({ countryIso2: v.string(), id: v.string(), name: v.string() }),
)

export type NameGeoIn = v.InferOutput<typeof NameGeoInSchema>

export const BatchNameGeoInSchema = v.partial(
  v.object({ facts: v.array(FactInSchema), properNouns: v.array(NameGeoInSchema) }),
)

export type BatchNameGeoIn = v.InferOutput<typeof BatchNameGeoInSchema>

export const NameInSchema = v.partial(v.object({ id: v.string(), name: v.string() }))

export type NameIn = v.InferOutput<typeof NameInSchema>

export const BatchNameInSchema = v.partial(
  v.object({ facts: v.array(FactInSchema), properNouns: v.array(NameInSchema) }),
)

export type BatchNameIn = v.InferOutput<typeof BatchNameInSchema>

export const NameMatchCandidateOutSchema = v.pipe(
  v.partial(
    v.object({
      candidateName: v.pipe(v.string(), v.description('The name matching candidate name')),
      predScoreFamilyName: v.pipe(v.number(), v.description('The family name prediction score.')),
      predScoreGivenName: v.pipe(v.number(), v.description('The given name prediction score.')),
      probability: v.pipe(v.number(), v.description('The name matching estimated probability.')),
    }),
  ),
  v.description('The ordered list of name matching candidates'),
)

export type NameMatchCandidateOut = v.InferOutput<typeof NameMatchCandidateOutSchema>

export const NameMatchCandidatesOutSchema = v.pipe(
  v.partial(
    v.object({
      firstName: v.pipe(v.string(), v.description('The first name (also known as given name)')),
      id: v.string(),
      lastName: v.pipe(
        v.string(),
        v.description('The last name (also known as family name, or surname)'),
      ),
      matchCandidates: v.pipe(
        v.array(NameMatchCandidateOutSchema),
        v.description('The ordered list of name matching candidates'),
      ),
      orderOption: v.pipe(v.string(), v.description('The option for ordering')),
      script: v.string(),
    }),
  ),
  v.description('Classified matched names'),
)

export type NameMatchCandidatesOut = v.InferOutput<typeof NameMatchCandidatesOutSchema>

export const BatchNameMatchCandidatesOutSchema = v.partial(
  v.object({
    namesAndMatchCandidates: v.pipe(
      v.array(NameMatchCandidatesOutSchema),
      v.description('Classified matched names'),
    ),
  }),
)

export type BatchNameMatchCandidatesOut = v.InferOutput<typeof BatchNameMatchCandidatesOutSchema>

export const NameMatchedOutSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      matchStatus: v.pipe(
        v.picklist(['Match', 'Mismatch']),
        v.description('The name matching status.'),
      ),
      score: v.number(),
      script: v.string(),
    }),
  ),
  v.description('Classified matched names'),
)

export type NameMatchedOut = v.InferOutput<typeof NameMatchedOutSchema>

export const BatchNameMatchedOutSchema = v.partial(
  v.object({
    matchedNames: v.pipe(v.array(NameMatchedOutSchema), v.description('Classified matched names')),
  }),
)

export type BatchNameMatchedOut = v.InferOutput<typeof BatchNameMatchedOutSchema>

export const PersonalNameCastegroupOutSchema = v.pipe(
  v.partial(
    v.object({
      castegroup: v.pipe(v.string(), v.description('Most likely caste group')),
      castegroupAlt: v.pipe(v.string(), v.description('Second best alternative : caste group ')),
      castegroupTop: v.pipe(
        v.array(v.pipe(v.string(), v.description('List caste group (top 10)'))),
        v.description('List caste group (top 10)'),
      ),
      id: v.string(),
      name: v.pipe(v.string(), v.description('The input name.')),
      probabilityAltCalibrated: v.pipe(
        v.pipe(v.number(), v.minValue(-1), v.maxValue(1)),
        v.description(
          'The calibrated probability for country OR countryAlt to have been guessed correctly. -1 = still calibrating. ',
        ),
      ),
      probabilityCalibrated: v.pipe(
        v.pipe(v.number(), v.minValue(-1), v.maxValue(1)),
        v.description(
          'The calibrated probability for country to have been guessed correctly. -1 = still calibrating. ',
        ),
      ),
      score: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        v.description(
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
        ),
      ),
      script: v.string(),
    }),
  ),
  v.description('Caste group-coded names'),
)

export type PersonalNameCastegroupOut = v.InferOutput<typeof PersonalNameCastegroupOutSchema>

export const BatchPersonalNameCastegroupOutSchema = v.partial(
  v.object({
    personalNames: v.pipe(
      v.array(PersonalNameCastegroupOutSchema),
      v.description('Caste group-coded names'),
    ),
  }),
)

export type BatchPersonalNameCastegroupOut = v.InferOutput<
  typeof BatchPersonalNameCastegroupOutSchema
>

export const PersonalNameGenderedOutSchema = v.pipe(
  v.partial(
    v.object({
      genderScale: v.pipe(
        v.pipe(v.number(), v.minValue(-1), v.maxValue(1)),
        v.description('Compatibility to NamSor_v1 Gender Scale M[-1..U..+1]F value.'),
      ),
      id: v.string(),
      likelyGender: v.pipe(
        v.picklist(['male', 'female', 'unknown']),
        v.description('Most likely gender'),
      ),
      name: v.pipe(v.string(), v.description('The input name')),
      probabilityCalibrated: v.pipe(
        v.pipe(v.number(), v.minValue(-1), v.maxValue(1)),
        v.description(
          'The calibrated probability for inferred gender to have been guessed correctly. -1 = still calibrating. ',
        ),
      ),
      score: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        v.description(
          'Compatibility to NamSor_v1 Gender score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
        ),
      ),
      script: v.string(),
    }),
  ),
  v.description('Classified genderized names'),
)

export type PersonalNameGenderedOut = v.InferOutput<typeof PersonalNameGenderedOutSchema>

export const BatchPersonalNameGenderedOutSchema = v.partial(
  v.object({
    personalNames: v.pipe(
      v.array(PersonalNameGenderedOutSchema),
      v.description('Classified genderized names'),
    ),
  }),
)

export type BatchPersonalNameGenderedOut = v.InferOutput<typeof BatchPersonalNameGenderedOutSchema>

export const PersonalNameGeoInSchema = v.partial(
  v.object({ countryIso2: v.string(), id: v.string(), name: v.string() }),
)

export type PersonalNameGeoIn = v.InferOutput<typeof PersonalNameGeoInSchema>

export const BatchPersonalNameGeoInSchema = v.partial(
  v.object({ facts: v.array(FactInSchema), personalNames: v.array(PersonalNameGeoInSchema) }),
)

export type BatchPersonalNameGeoIn = v.InferOutput<typeof BatchPersonalNameGeoInSchema>

export const PersonalNameGeoOutSchema = v.pipe(
  v.partial(
    v.object({
      countriesTop: v.pipe(
        v.array(v.pipe(v.string(), v.description('List countries (top 10)'))),
        v.description('List countries (top 10)'),
      ),
      country: v.pipe(v.string(), v.description('Most likely country ')),
      countryAlt: v.pipe(v.string(), v.description('Second best alternative : country ')),
      id: v.string(),
      name: v.pipe(v.string(), v.description('The input name.')),
      probabilityAltCalibrated: v.pipe(
        v.pipe(v.number(), v.minValue(-1), v.maxValue(1)),
        v.description(
          'The calibrated probability for country OR countryAlt to have been guessed correctly. -1 = still calibrating. ',
        ),
      ),
      probabilityCalibrated: v.pipe(
        v.pipe(v.number(), v.minValue(-1), v.maxValue(1)),
        v.description(
          'The calibrated probability for country to have been guessed correctly. -1 = still calibrating. ',
        ),
      ),
      region: v.pipe(v.string(), v.description('Most likely region (based on country ISO2 code)')),
      score: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        v.description(
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
        ),
      ),
      script: v.string(),
      subRegion: v.pipe(
        v.string(),
        v.description('Most likely sub region (based on country ISO2 code)'),
      ),
      topRegion: v.pipe(
        v.string(),
        v.description('Most likely top region (based on country ISO2 code)'),
      ),
    }),
  ),
  v.description('Classified geo names'),
)

export type PersonalNameGeoOut = v.InferOutput<typeof PersonalNameGeoOutSchema>

export const BatchPersonalNameGeoOutSchema = v.partial(
  v.object({
    personalNames: v.pipe(v.array(PersonalNameGeoOutSchema), v.description('Classified geo names')),
  }),
)

export type BatchPersonalNameGeoOut = v.InferOutput<typeof BatchPersonalNameGeoOutSchema>

export const PersonalNameGeoSubdivisionInSchema = v.partial(
  v.object({
    countryIso2: v.string(),
    id: v.string(),
    name: v.string(),
    subdivisionIso: v.string(),
  }),
)

export type PersonalNameGeoSubdivisionIn = v.InferOutput<typeof PersonalNameGeoSubdivisionInSchema>

export const BatchPersonalNameGeoSubdivisionInSchema = v.partial(
  v.object({
    facts: v.array(FactInSchema),
    personalNames: v.array(PersonalNameGeoSubdivisionInSchema),
  }),
)

export type BatchPersonalNameGeoSubdivisionIn = v.InferOutput<
  typeof BatchPersonalNameGeoSubdivisionInSchema
>

export const BatchPersonalNameInSchema = v.partial(
  v.object({ facts: v.array(FactInSchema), personalNames: v.array(PersonalNameInSchema) }),
)

export type BatchPersonalNameIn = v.InferOutput<typeof BatchPersonalNameInSchema>

export const FirstLastNameOutSchema = v.pipe(
  v.partial(
    v.object({
      firstName: v.pipe(v.string(), v.description('The first name (also known as given name)')),
      id: v.string(),
      lastName: v.pipe(
        v.string(),
        v.description('The last name (also known as family name, or surname)'),
      ),
      script: v.string(),
    }),
  ),
  v.description('First / last name structure corresponding to the most likely parsing.'),
)

export type FirstLastNameOut = v.InferOutput<typeof FirstLastNameOutSchema>

export const PersonalNameParsedOutSchema = v.partial(
  v.object({
    firstLastName: FirstLastNameOutSchema,
    id: v.string(),
    name: v.pipe(v.string(), v.description('The input name')),
    nameParserType: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'Name parsing is addressed as a classification problem, for example FN1LN1 means a first then last name order.',
      ),
    ),
    nameParserTypeAlt: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'Second best alternative parsing. Name parsing is addressed as a classification problem, for example FN1LN1 means a first then last name order.',
      ),
    ),
    score: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
      v.description(
        'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      ),
    ),
    script: v.string(),
  }),
)

export type PersonalNameParsedOut = v.InferOutput<typeof PersonalNameParsedOutSchema>

export const BatchPersonalNameParsedOutSchema = v.partial(
  v.object({
    personalNames: v.pipe(
      v.array(PersonalNameParsedOutSchema),
      v.description('Classified parsed names'),
    ),
  }),
)

export type BatchPersonalNameParsedOut = v.InferOutput<typeof BatchPersonalNameParsedOutSchema>

export const PersonalNameReligionedOutSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.pipe(v.string(), v.description('The input name.')),
      probabilityAltCalibrated: v.pipe(
        v.pipe(v.number(), v.minValue(-1), v.maxValue(1)),
        v.description(
          'The calibrated probability for country OR countryAlt to have been guessed correctly. -1 = still calibrating. ',
        ),
      ),
      probabilityCalibrated: v.pipe(
        v.pipe(v.number(), v.minValue(-1), v.maxValue(1)),
        v.description(
          'The calibrated probability for country to have been guessed correctly. -1 = still calibrating. ',
        ),
      ),
      religion: v.pipe(v.string(), v.description('Most likely religion')),
      religionAlt: v.pipe(v.string(), v.description('Second best alternative : religion ')),
      religionsTop: v.pipe(
        v.array(v.pipe(v.string(), v.description('List countries (top 10)'))),
        v.description('List countries (top 10)'),
      ),
      score: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        v.description(
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
        ),
      ),
      script: v.string(),
    }),
  ),
  v.description('religious-coded names'),
)

export type PersonalNameReligionedOut = v.InferOutput<typeof PersonalNameReligionedOutSchema>

export const BatchPersonalNameReligionedOutSchema = v.partial(
  v.object({
    personalNames: v.pipe(
      v.array(PersonalNameReligionedOutSchema),
      v.description('religious-coded names'),
    ),
  }),
)

export type BatchPersonalNameReligionedOut = v.InferOutput<
  typeof BatchPersonalNameReligionedOutSchema
>

export const PersonalNameSubdivisionInSchema = v.partial(
  v.object({ id: v.string(), name: v.string(), subdivisionIso: v.string() }),
)

export type PersonalNameSubdivisionIn = v.InferOutput<typeof PersonalNameSubdivisionInSchema>

export const BatchPersonalNameSubdivisionInSchema = v.partial(
  v.object({
    facts: v.array(FactInSchema),
    personalNames: v.array(PersonalNameSubdivisionInSchema),
  }),
)

export type BatchPersonalNameSubdivisionIn = v.InferOutput<
  typeof BatchPersonalNameSubdivisionInSchema
>

export const ProperNounCategorizedOutSchema = v.pipe(
  v.partial(
    v.object({
      commonType: v.pipe(v.string(), v.description('The most likely common name type')),
      commonTypeAlt: v.pipe(
        v.string(),
        v.description('Best alternative for : The most likely common name type'),
      ),
      id: v.string(),
      name: v.pipe(v.string(), v.description('The input name')),
      score: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        v.description(
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
        ),
      ),
      script: v.string(),
    }),
  ),
  v.description('Classified typed proper names'),
)

export type ProperNounCategorizedOut = v.InferOutput<typeof ProperNounCategorizedOutSchema>

export const BatchProperNounCategorizedOutSchema = v.pipe(
  v.partial(
    v.object({
      properNouns: v.pipe(
        v.array(ProperNounCategorizedOutSchema),
        v.description('Classified typed proper names'),
      ),
    }),
  ),
  v.description(
    'Represents the output of inferring the common type (anthroponym, toponym, brand, etc.) from a list of proper names.',
  ),
)

export type BatchProperNounCategorizedOut = v.InferOutput<
  typeof BatchProperNounCategorizedOutSchema
>

export const FeedbackLoopOutSchema = v.partial(
  v.object({
    feedbackCredits: v.pipe(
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
      v.description('Number of units recredited as per feedback loop successful classification'),
    ),
  }),
)

export type FeedbackLoopOut = v.InferOutput<typeof FeedbackLoopOutSchema>

export const RegionISOSchema = v.pipe(
  v.partial(
    v.object({
      countryFIPS: v.string(),
      countryISO2: v.string(),
      countryISO3: v.string(),
      countryName: v.string(),
      countryNumCode: v.string(),
      region: v.string(),
      subregion: v.string(),
      topregion: v.string(),
    }),
  ),
  v.description('List of countries and regions'),
)

export type RegionISO = v.InferOutput<typeof RegionISOSchema>

export const RegionOutSchema = v.partial(
  v.object({
    countriesAndRegions: v.pipe(
      v.array(RegionISOSchema),
      v.description('List of countries and regions'),
    ),
  }),
)

export type RegionOut = v.InferOutput<typeof RegionOutSchema>

export const ApiKeySecurityScheme = {
  description: 'api_key required',
  in: 'header',
  name: 'X-API-KEY',
  type: 'apiKey',
}

export const getApi2JsonAnonymizeSourceAnonymizedTokenHandler = defineHandler({
  param: v.object({
    source: v.string(),
    anonymized: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    token: v.string(),
  }),
  response: APIKeyOutSchema,
})

export const getApi2JsonApiKeyInfoHandler = defineHandler({ response: APIKeyOutSchema })

export const getApi2JsonApiServicesHandler = defineHandler({ response: APIServicesOutSchema })

export const getApi2JsonApiStatusHandler = defineHandler({
  response: APIClassifiersStatusOutSchema,
})

export const getApi2JsonApiUsageHandler = defineHandler({ response: APIPeriodUsageOutSchema })

export const getApi2JsonApiUsageHistoryHandler = defineHandler({
  response: APIUsageHistoryOutSchema,
})

export const getApi2JsonApiUsageHistoryAggregateHandler = defineHandler({
  response: APIUsageAggregatedOutSchema,
})

export const getApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFullHandler =
  defineHandler({
    param: v.object({ subDivisionIso31662: v.string(), personalNameFull: v.string() }),
    response: PersonalNameCastegroupOutSchema,
  })

export const postApi2JsonCastegroupIndianFullBatchHandler = defineHandler({
  json: BatchPersonalNameSubdivisionInSchema,
  response: BatchPersonalNameCastegroupOutSchema,
})

export const getApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatinHandler =
  defineHandler({
    param: v.object({ chineseSurnameLatin: v.string(), chineseGivenNameLatin: v.string() }),
    response: NameMatchCandidatesOutSchema,
  })

export const postApi2JsonChineseNameCandidatesBatchHandler = defineHandler({
  json: BatchFirstLastNameInSchema,
  response: BatchNameMatchCandidatesOutSchema,
})

export const postApi2JsonChineseNameCandidatesGenderBatchHandler = defineHandler({
  json: BatchFirstLastNameGenderInSchema,
  response: BatchNameMatchCandidatesOutSchema,
})

export const getApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGenderHandler =
  defineHandler({
    param: v.object({
      chineseSurnameLatin: v.string(),
      chineseGivenNameLatin: v.string(),
      knownGender: v.string(),
    }),
    response: NameMatchCandidatesOutSchema,
  })

export const getApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseNameHandler =
  defineHandler({
    param: v.object({
      chineseSurnameLatin: v.string(),
      chineseGivenNameLatin: v.string(),
      chineseName: v.string(),
    }),
    response: NameMatchedOutSchema,
  })

export const postApi2JsonChineseNameMatchBatchHandler = defineHandler({
  json: BatchMatchPersonalFirstLastNameInSchema,
  response: BatchNameMatchedOutSchema,
})

export const getApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameToHandler =
  defineHandler({
    param: v.object({
      countryIso2From: v.string(),
      firstNameFrom: v.string(),
      lastNameFrom: v.string(),
      countryIso2To: v.string(),
      firstNameTo: v.string(),
      lastNameTo: v.string(),
    }),
    response: CorridorOutSchema,
  })

export const postApi2JsonCorridorBatchHandler = defineHandler({
  json: BatchCorridorInSchema,
  response: BatchCorridorOutSchema,
})

export const getApi2JsonCountryPersonalNameFullHandler = defineHandler({
  param: v.object({ personalNameFull: v.string() }),
  response: PersonalNameGeoOutSchema,
})

export const postApi2JsonCountryBatchHandler = defineHandler({
  json: BatchPersonalNameInSchema,
  response: BatchPersonalNameGeoOutSchema,
})

export const getApi2JsonDiasporaCountryIso2FirstNameLastNameHandler = defineHandler({
  param: v.object({ countryIso2: v.string(), firstName: v.string(), lastName: v.string() }),
  response: FirstLastNameDiasporaedOutSchema,
})

export const postApi2JsonDiasporaBatchHandler = defineHandler({
  json: BatchFirstLastNameGeoInSchema,
  response: BatchFirstLastNameDiasporaedOutSchema,
})

export const getApi2JsonGenderFirstNameHandler = defineHandler({
  param: v.object({ firstName: v.string() }),
  response: FirstLastNameGenderedOutSchema,
})

export const getApi2JsonGenderFirstNameLastNameHandler = defineHandler({
  param: v.object({ firstName: v.string(), lastName: v.string() }),
  response: FirstLastNameGenderedOutSchema,
})

export const postApi2JsonGenderBatchHandler = defineHandler({
  json: BatchFirstLastNameInSchema,
  response: BatchFirstLastNameGenderedOutSchema,
})

export const getApi2JsonGenderChineseNameChineseNameHandler = defineHandler({
  param: v.object({ chineseName: v.string() }),
  response: PersonalNameGenderedOutSchema,
})

export const postApi2JsonGenderChineseNameBatchHandler = defineHandler({
  json: BatchPersonalNameInSchema,
  response: BatchPersonalNameGenderedOutSchema,
})

export const getApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatinHandler =
  defineHandler({
    param: v.object({ chineseSurnameLatin: v.string(), chineseGivenNameLatin: v.string() }),
    response: FirstLastNameGenderedOutSchema,
  })

export const postApi2JsonGenderChineseNamePinyinBatchHandler = defineHandler({
  json: BatchFirstLastNameInSchema,
  response: BatchFirstLastNameGenderedOutSchema,
})

export const getApi2JsonGenderFullFullNameHandler = defineHandler({
  param: v.object({ fullName: v.string() }),
  response: PersonalNameGenderedOutSchema,
})

export const postApi2JsonGenderFullBatchHandler = defineHandler({
  json: BatchPersonalNameInSchema,
  response: BatchPersonalNameGenderedOutSchema,
})

export const getApi2JsonGenderFullGeoFullNameCountryIso2Handler = defineHandler({
  param: v.object({ fullName: v.string(), countryIso2: v.string() }),
  response: PersonalNameGenderedOutSchema,
})

export const postApi2JsonGenderFullGeoBatchHandler = defineHandler({
  json: BatchPersonalNameGeoInSchema,
  response: BatchPersonalNameGenderedOutSchema,
})

export const getApi2JsonGenderGeoFirstNameLastNameCountryIso2Handler = defineHandler({
  param: v.object({ firstName: v.string(), lastName: v.string(), countryIso2: v.string() }),
  response: FirstLastNameGenderedOutSchema,
})

export const postApi2JsonGenderGeoBatchHandler = defineHandler({
  json: BatchFirstLastNameGeoInSchema,
  response: BatchFirstLastNameGenderedOutSchema,
})

export const getApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenNameHandler = defineHandler({
  param: v.object({ japaneseSurname: v.string(), japaneseGivenName: v.string() }),
  response: FirstLastNameGenderedOutSchema,
})

export const postApi2JsonGenderJapaneseNameBatchHandler = defineHandler({
  json: BatchFirstLastNameInSchema,
  response: BatchFirstLastNameGenderedOutSchema,
})

export const getApi2JsonGenderJapaneseNameFullJapaneseNameHandler = defineHandler({
  param: v.object({ japaneseName: v.string() }),
  response: PersonalNameGenderedOutSchema,
})

export const postApi2JsonGenderJapaneseNameFullBatchHandler = defineHandler({
  json: BatchPersonalNameInSchema,
  response: BatchPersonalNameGenderedOutSchema,
})

export const postApi2JsonJapaneseNameGenderKanjiCandidatesBatchHandler = defineHandler({
  json: BatchFirstLastNameGenderInSchema,
  response: BatchNameMatchCandidatesOutSchema,
})

export const getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinHandler =
  defineHandler({
    param: v.object({ japaneseSurnameLatin: v.string(), japaneseGivenNameLatin: v.string() }),
    response: NameMatchCandidatesOutSchema,
  })

export const getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGenderHandler =
  defineHandler({
    param: v.object({
      japaneseSurnameLatin: v.string(),
      japaneseGivenNameLatin: v.string(),
      knownGender: v.string(),
    }),
    response: NameMatchCandidatesOutSchema,
  })

export const postApi2JsonJapaneseNameKanjiCandidatesBatchHandler = defineHandler({
  json: BatchFirstLastNameInSchema,
  response: BatchNameMatchCandidatesOutSchema,
})

export const getApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanjiHandler =
  defineHandler({
    param: v.object({ japaneseSurnameKanji: v.string(), japaneseGivenNameKanji: v.string() }),
    response: NameMatchCandidatesOutSchema,
  })

export const postApi2JsonJapaneseNameLatinCandidatesBatchHandler = defineHandler({
  json: BatchFirstLastNameInSchema,
  response: BatchNameMatchCandidatesOutSchema,
})

export const getApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameHandler =
  defineHandler({
    param: v.object({
      japaneseSurnameLatin: v.string(),
      japaneseGivenNameLatin: v.string(),
      japaneseName: v.string(),
    }),
    response: NameMatchedOutSchema,
  })

export const postApi2JsonJapaneseNameMatchBatchHandler = defineHandler({
  json: BatchMatchPersonalFirstLastNameInSchema,
  response: BatchNameMatchedOutSchema,
})

export const getApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameHandler =
  defineHandler({
    param: v.object({
      japaneseSurnameLatin: v.string(),
      japaneseGivenNameLatin: v.string(),
      japaneseName: v.string(),
    }),
    response: FeedbackLoopOutSchema,
  })

export const getApi2JsonLearnableSourceLearnableTokenHandler = defineHandler({
  param: v.object({
    source: v.string(),
    learnable: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    token: v.string(),
  }),
  response: APIKeyOutSchema,
})

export const getApi2JsonNameTypeProperNounHandler = defineHandler({
  param: v.object({ properNoun: v.string() }),
  response: ProperNounCategorizedOutSchema,
})

export const postApi2JsonNameTypeBatchHandler = defineHandler({
  json: BatchNameInSchema,
  response: BatchProperNounCategorizedOutSchema,
})

export const getApi2JsonNameTypeGeoProperNounCountryIso2Handler = defineHandler({
  param: v.object({ properNoun: v.string(), countryIso2: v.string() }),
  response: ProperNounCategorizedOutSchema,
})

export const postApi2JsonNameTypeGeoBatchHandler = defineHandler({
  json: BatchNameGeoInSchema,
  response: BatchProperNounCategorizedOutSchema,
})

export const getApi2JsonOriginFirstNameLastNameHandler = defineHandler({
  param: v.object({ firstName: v.string(), lastName: v.string() }),
  response: FirstLastNameOriginedOutSchema,
})

export const postApi2JsonOriginBatchHandler = defineHandler({
  json: BatchFirstLastNameInSchema,
  response: BatchFirstLastNameOriginedOutSchema,
})

export const getApi2JsonParseChineseNameChineseNameHandler = defineHandler({
  param: v.object({ chineseName: v.string() }),
  response: PersonalNameParsedOutSchema,
})

export const postApi2JsonParseChineseNameBatchHandler = defineHandler({
  json: BatchPersonalNameInSchema,
  response: BatchPersonalNameParsedOutSchema,
})

export const getApi2JsonParseJapaneseNameJapaneseNameHandler = defineHandler({
  param: v.object({ japaneseName: v.string() }),
  response: PersonalNameParsedOutSchema,
})

export const postApi2JsonParseJapaneseNameBatchHandler = defineHandler({
  json: BatchPersonalNameInSchema,
  response: BatchPersonalNameParsedOutSchema,
})

export const getApi2JsonParseNameNameFullHandler = defineHandler({
  param: v.object({ nameFull: v.string() }),
  response: PersonalNameParsedOutSchema,
})

export const getApi2JsonParseNameNameFullCountryIso2Handler = defineHandler({
  param: v.object({ nameFull: v.string(), countryIso2: v.string() }),
  response: PersonalNameParsedOutSchema,
})

export const postApi2JsonParseNameBatchHandler = defineHandler({
  json: BatchPersonalNameInSchema,
  response: BatchPersonalNameParsedOutSchema,
})

export const postApi2JsonParseNameGeoBatchHandler = defineHandler({
  json: BatchPersonalNameGeoInSchema,
  response: BatchPersonalNameParsedOutSchema,
})

export const getApi2JsonPhoneCodeFirstNameLastNamePhoneNumberHandler = defineHandler({
  param: v.object({ firstName: v.string(), lastName: v.string(), phoneNumber: v.string() }),
  response: FirstLastNamePhoneCodedOutSchema,
})

export const postApi2JsonPhoneCodeBatchHandler = defineHandler({
  json: BatchFirstLastNamePhoneNumberInSchema,
  response: BatchFirstLastNamePhoneCodedOutSchema,
})

export const getApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2Handler = defineHandler({
  param: v.object({
    firstName: v.string(),
    lastName: v.string(),
    phoneNumber: v.string(),
    countryIso2: v.string(),
  }),
  response: FirstLastNamePhoneCodedOutSchema,
})

export const postApi2JsonPhoneCodeGeoBatchHandler = defineHandler({
  json: BatchFirstLastNamePhoneNumberGeoInSchema,
  response: BatchFirstLastNamePhoneCodedOutSchema,
})

export const getApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2Handler =
  defineHandler({
    param: v.object({
      firstName: v.string(),
      lastName: v.string(),
      phoneNumber: v.string(),
      phoneNumberE164: v.string(),
      countryIso2: v.string(),
    }),
    response: FirstLastNamePhoneCodedOutSchema,
  })

export const getApi2JsonPinyinChineseNameChineseNameHandler = defineHandler({
  param: v.object({ chineseName: v.string() }),
  response: PersonalNameParsedOutSchema,
})

export const postApi2JsonPinyinChineseNameBatchHandler = defineHandler({
  json: BatchPersonalNameInSchema,
  response: BatchPersonalNameParsedOutSchema,
})

export const getApi2JsonRegionsHandler = defineHandler({ response: RegionOutSchema })

export const getApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFullHandler =
  defineHandler({
    param: v.object({
      countryIso2: v.string(),
      subDivisionIso31662: v.string(),
      personalNameFull: v.string(),
    }),
    response: PersonalNameReligionedOutSchema,
  })

export const postApi2JsonReligionFullBatchHandler = defineHandler({
  json: BatchPersonalNameGeoSubdivisionInSchema,
  response: BatchPersonalNameReligionedOutSchema,
})

export const getApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFullHandler =
  defineHandler({
    param: v.object({ subDivisionIso31662: v.string(), personalNameFull: v.string() }),
    response: PersonalNameReligionedOutSchema,
  })

export const postApi2JsonReligionIndianFullBatchHandler = defineHandler({
  json: BatchPersonalNameSubdivisionInSchema,
  response: BatchPersonalNameReligionedOutSchema,
})

export const getApi2JsonSoftwareVersionHandler = defineHandler({
  response: SoftwareVersionOutSchema,
})

export const getApi2JsonSubclassificationCountryIso2FirstNameLastNameHandler = defineHandler({
  param: v.object({ countryIso2: v.string(), firstName: v.string(), lastName: v.string() }),
  response: FirstLastNameGeoSubclassificationOutSchema,
})

export const postApi2JsonSubclassificationBatchHandler = defineHandler({
  json: BatchFirstLastNameGeoInSchema,
  response: BatchFirstLastNameGeoSubclassificationOutSchema,
})

export const getApi2JsonSubclassificationIndianFirstNameLastNameHandler = defineHandler({
  param: v.object({ firstName: v.string(), lastName: v.string() }),
  response: FirstLastNameGeoSubclassificationOutSchema,
})

export const postApi2JsonSubclassificationIndianBatchHandler = defineHandler({
  json: BatchFirstLastNameGeoInSchema,
  response: BatchFirstLastNameGeoSubclassificationOutSchema,
})

export const getApi2JsonTaxonomyClassesClassifierNameHandler = defineHandler({
  param: v.object({ classifierName: v.string() }),
  response: APIClassifierTaxonomyOutSchema,
})

export const getApi2JsonUsRaceEthnicityFirstNameLastNameHandler = defineHandler({
  param: v.object({ firstName: v.string(), lastName: v.string() }),
  response: FirstLastNameUSRaceEthnicityOutSchema,
})

export const postApi2JsonUsRaceEthnicityBatchHandler = defineHandler({
  json: BatchFirstLastNameGeoInSchema,
  response: BatchFirstLastNameUSRaceEthnicityOutSchema,
})

export const getApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5CodeHandler = defineHandler({
  param: v.object({ firstName: v.string(), lastName: v.string(), zip5Code: v.string() }),
  response: FirstLastNameUSRaceEthnicityOutSchema,
})

export const postApi2JsonUsZipRaceEthnicityBatchHandler = defineHandler({
  json: BatchFirstLastNameGeoZippedInSchema,
  response: BatchFirstLastNameUSRaceEthnicityOutSchema,
})
