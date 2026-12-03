import * as v from 'valibot'

export const APIBillingPeriodUsageOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'APIBillingPeriodUsageOut' }),
)

export type APIBillingPeriodUsageOut = v.InferOutput<typeof APIBillingPeriodUsageOutSchema>

export const APIClassifierOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'APIClassifierOut' }),
)

export type APIClassifierOut = v.InferOutput<typeof APIClassifierOutSchema>

export const APIClassifierTaxonomyOutSchema = v.pipe(
  v.partial(
    v.object({
      classifierName: v.pipe(
        v.string(),
        v.description(
          'Name of the classifier as per apiStatus (corresponds also to the name of the service in apiServices)',
        ),
      ),
      classifyingScripts: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('The scripts / alphabets this classifiers classifies to'),
          ),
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
  ),
  v.metadata({ ref: 'APIClassifierTaxonomyOut' }),
)

export type APIClassifierTaxonomyOut = v.InferOutput<typeof APIClassifierTaxonomyOutSchema>

export const SoftwareVersionOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SoftwareVersionOut' }),
)

export type SoftwareVersionOut = v.InferOutput<typeof SoftwareVersionOutSchema>

export const APIClassifiersStatusOutSchema = v.pipe(
  v.partial(
    v.object({
      classifiers: v.pipe(
        v.array(APIClassifierOutSchema),
        v.description('The list of classifiers and versions.'),
      ),
      softwareVersion: SoftwareVersionOutSchema,
    }),
  ),
  v.metadata({ ref: 'APIClassifiersStatusOut' }),
)

export type APIClassifiersStatusOut = v.InferOutput<typeof APIClassifiersStatusOutSchema>

export const APIKeyOutSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'APIKeyOut' }),
)

export type APIKeyOut = v.InferOutput<typeof APIKeyOutSchema>

export const APICounterV2OutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'APICounterV2Out' }),
)

export type APICounterV2Out = v.InferOutput<typeof APICounterV2OutSchema>

export const APIPlanSubscriptionOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'APIPlanSubscriptionOut' }),
)

export type APIPlanSubscriptionOut = v.InferOutput<typeof APIPlanSubscriptionOutSchema>

export const APIPeriodUsageOutSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'APIPeriodUsageOut' }),
)

export type APIPeriodUsageOut = v.InferOutput<typeof APIPeriodUsageOutSchema>

export const APIServiceOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'APIServiceOut' }),
)

export type APIServiceOut = v.InferOutput<typeof APIServiceOutSchema>

export const APIServicesOutSchema = v.pipe(
  v.partial(
    v.object({
      apiServices: v.pipe(v.array(APIServiceOutSchema), v.description('List of API Services')),
    }),
  ),
  v.metadata({ ref: 'APIServicesOut' }),
)

export type APIServicesOut = v.InferOutput<typeof APIServicesOutSchema>

export const APIUsageAggregatedOutSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'APIUsageAggregatedOut' }),
)

export type APIUsageAggregatedOut = v.InferOutput<typeof APIUsageAggregatedOutSchema>

export const APIUsageHistoryOutSchema = v.pipe(
  v.partial(
    v.object({
      detailedUsage: v.pipe(
        v.array(APICounterV2OutSchema),
        v.description('Detailed usage as reported by the deduplicating API counter.'),
      ),
    }),
  ),
  v.metadata({ ref: 'APIUsageHistoryOut' }),
)

export type APIUsageHistoryOut = v.InferOutput<typeof APIUsageHistoryOutSchema>

export const FirstLastNameGeoInSchema = v.pipe(
  v.partial(
    v.object({
      countryIso2: v.string(),
      firstName: v.string(),
      id: v.string(),
      lastName: v.string(),
    }),
  ),
  v.metadata({ ref: 'FirstLastNameGeoIn' }),
)

export type FirstLastNameGeoIn = v.InferOutput<typeof FirstLastNameGeoInSchema>

export const CorridorInSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CorridorIn' }),
)

export type CorridorIn = v.InferOutput<typeof CorridorInSchema>

export const FactInSchema = v.pipe(
  v.partial(v.object({ id: v.string(), name: v.string() })),
  v.metadata({ ref: 'FactIn' }),
)

export type FactIn = v.InferOutput<typeof FactInSchema>

export const BatchCorridorInSchema = v.pipe(
  v.partial(v.object({ corridorFromTo: v.array(CorridorInSchema), facts: v.array(FactInSchema) })),
  v.metadata({ ref: 'BatchCorridorIn' }),
)

export type BatchCorridorIn = v.InferOutput<typeof BatchCorridorInSchema>

export const FirstLastNameDiasporaedOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FirstLastNameDiasporaedOut' }),
)

export type FirstLastNameDiasporaedOut = v.InferOutput<typeof FirstLastNameDiasporaedOutSchema>

export const FirstLastNameGenderedOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FirstLastNameGenderedOut' }),
)

export type FirstLastNameGenderedOut = v.InferOutput<typeof FirstLastNameGenderedOutSchema>

export const FirstLastNameOriginedOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FirstLastNameOriginedOut' }),
)

export type FirstLastNameOriginedOut = v.InferOutput<typeof FirstLastNameOriginedOutSchema>

export const CorridorOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CorridorOut' }),
)

export type CorridorOut = v.InferOutput<typeof CorridorOutSchema>

export const BatchCorridorOutSchema = v.pipe(
  v.partial(
    v.object({
      corridorFromTo: v.pipe(v.array(CorridorOutSchema), v.description('Classified corridors')),
    }),
  ),
  v.metadata({ ref: 'BatchCorridorOut' }),
)

export type BatchCorridorOut = v.InferOutput<typeof BatchCorridorOutSchema>

export const BatchFirstLastNameDiasporaedOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchFirstLastNameDiasporaedOut' }),
)

export type BatchFirstLastNameDiasporaedOut = v.InferOutput<
  typeof BatchFirstLastNameDiasporaedOutSchema
>

export const FirstLastNameGenderInSchema = v.pipe(
  v.partial(
    v.object({
      firstName: v.string(),
      gender: v.pipe(v.string(), v.description('The known gender of the name')),
      id: v.string(),
      lastName: v.string(),
    }),
  ),
  v.metadata({ ref: 'FirstLastNameGenderIn' }),
)

export type FirstLastNameGenderIn = v.InferOutput<typeof FirstLastNameGenderInSchema>

export const BatchFirstLastNameGenderInSchema = v.pipe(
  v.partial(
    v.object({ facts: v.array(FactInSchema), personalNames: v.array(FirstLastNameGenderInSchema) }),
  ),
  v.metadata({ ref: 'BatchFirstLastNameGenderIn' }),
)

export type BatchFirstLastNameGenderIn = v.InferOutput<typeof BatchFirstLastNameGenderInSchema>

export const BatchFirstLastNameGenderedOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchFirstLastNameGenderedOut' }),
)

export type BatchFirstLastNameGenderedOut = v.InferOutput<
  typeof BatchFirstLastNameGenderedOutSchema
>

export const BatchFirstLastNameGeoInSchema = v.pipe(
  v.partial(
    v.object({ facts: v.array(FactInSchema), personalNames: v.array(FirstLastNameGeoInSchema) }),
  ),
  v.metadata({ ref: 'BatchFirstLastNameGeoIn' }),
)

export type BatchFirstLastNameGeoIn = v.InferOutput<typeof BatchFirstLastNameGeoInSchema>

export const FirstLastNameGeoSubclassificationOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FirstLastNameGeoSubclassificationOut' }),
)

export type FirstLastNameGeoSubclassificationOut = v.InferOutput<
  typeof FirstLastNameGeoSubclassificationOutSchema
>

export const BatchFirstLastNameGeoSubclassificationOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchFirstLastNameGeoSubclassificationOut' }),
)

export type BatchFirstLastNameGeoSubclassificationOut = v.InferOutput<
  typeof BatchFirstLastNameGeoSubclassificationOutSchema
>

export const FirstLastNameGeoZippedInSchema = v.pipe(
  v.partial(
    v.object({
      countryIso2: v.string(),
      firstName: v.string(),
      id: v.string(),
      lastName: v.string(),
      zipCode: v.string(),
    }),
  ),
  v.metadata({ ref: 'FirstLastNameGeoZippedIn' }),
)

export type FirstLastNameGeoZippedIn = v.InferOutput<typeof FirstLastNameGeoZippedInSchema>

export const BatchFirstLastNameGeoZippedInSchema = v.pipe(
  v.partial(
    v.object({
      facts: v.array(FactInSchema),
      personalNames: v.array(FirstLastNameGeoZippedInSchema),
    }),
  ),
  v.metadata({ ref: 'BatchFirstLastNameGeoZippedIn' }),
)

export type BatchFirstLastNameGeoZippedIn = v.InferOutput<
  typeof BatchFirstLastNameGeoZippedInSchema
>

export const FirstLastNameInSchema = v.pipe(
  v.partial(v.object({ firstName: v.string(), id: v.string(), lastName: v.string() })),
  v.metadata({ ref: 'FirstLastNameIn' }),
)

export type FirstLastNameIn = v.InferOutput<typeof FirstLastNameInSchema>

export const BatchFirstLastNameInSchema = v.pipe(
  v.partial(
    v.object({ facts: v.array(FactInSchema), personalNames: v.array(FirstLastNameInSchema) }),
  ),
  v.metadata({ ref: 'BatchFirstLastNameIn' }),
)

export type BatchFirstLastNameIn = v.InferOutput<typeof BatchFirstLastNameInSchema>

export const BatchFirstLastNameOriginedOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchFirstLastNameOriginedOut' }),
)

export type BatchFirstLastNameOriginedOut = v.InferOutput<
  typeof BatchFirstLastNameOriginedOutSchema
>

export const FirstLastNamePhoneCodedOutSchema = v.pipe(
  v.pipe(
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
          v.description(
            'The phone country code of the phone number, verified using libphonenumber.',
          ),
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
  ),
  v.metadata({ ref: 'FirstLastNamePhoneCodedOut' }),
)

export type FirstLastNamePhoneCodedOut = v.InferOutput<typeof FirstLastNamePhoneCodedOutSchema>

export const BatchFirstLastNamePhoneCodedOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchFirstLastNamePhoneCodedOut' }),
)

export type BatchFirstLastNamePhoneCodedOut = v.InferOutput<
  typeof BatchFirstLastNamePhoneCodedOutSchema
>

export const FirstLastNamePhoneNumberGeoInSchema = v.pipe(
  v.partial(
    v.object({
      countryIso2: v.string(),
      countryIso2Alt: v.string(),
      firstName: v.string(),
      id: v.string(),
      lastName: v.string(),
      phoneNumber: v.string(),
    }),
  ),
  v.metadata({ ref: 'FirstLastNamePhoneNumberGeoIn' }),
)

export type FirstLastNamePhoneNumberGeoIn = v.InferOutput<
  typeof FirstLastNamePhoneNumberGeoInSchema
>

export const BatchFirstLastNamePhoneNumberGeoInSchema = v.pipe(
  v.partial(
    v.object({
      facts: v.array(FactInSchema),
      personalNamesWithPhoneNumbers: v.array(FirstLastNamePhoneNumberGeoInSchema),
    }),
  ),
  v.metadata({ ref: 'BatchFirstLastNamePhoneNumberGeoIn' }),
)

export type BatchFirstLastNamePhoneNumberGeoIn = v.InferOutput<
  typeof BatchFirstLastNamePhoneNumberGeoInSchema
>

export const FirstLastNamePhoneNumberInSchema = v.pipe(
  v.partial(
    v.object({
      firstName: v.string(),
      id: v.string(),
      lastName: v.string(),
      phoneNumber: v.string(),
    }),
  ),
  v.metadata({ ref: 'FirstLastNamePhoneNumberIn' }),
)

export type FirstLastNamePhoneNumberIn = v.InferOutput<typeof FirstLastNamePhoneNumberInSchema>

export const BatchFirstLastNamePhoneNumberInSchema = v.pipe(
  v.partial(
    v.object({
      facts: v.array(FactInSchema),
      personalNamesWithPhoneNumbers: v.array(FirstLastNamePhoneNumberInSchema),
    }),
  ),
  v.metadata({ ref: 'BatchFirstLastNamePhoneNumberIn' }),
)

export type BatchFirstLastNamePhoneNumberIn = v.InferOutput<
  typeof BatchFirstLastNamePhoneNumberInSchema
>

export const FirstLastNameUSRaceEthnicityOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FirstLastNameUSRaceEthnicityOut' }),
)

export type FirstLastNameUSRaceEthnicityOut = v.InferOutput<
  typeof FirstLastNameUSRaceEthnicityOutSchema
>

export const BatchFirstLastNameUSRaceEthnicityOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchFirstLastNameUSRaceEthnicityOut' }),
)

export type BatchFirstLastNameUSRaceEthnicityOut = v.InferOutput<
  typeof BatchFirstLastNameUSRaceEthnicityOutSchema
>

export const PersonalNameInSchema = v.pipe(
  v.partial(v.object({ id: v.string(), name: v.string() })),
  v.metadata({ ref: 'PersonalNameIn' }),
)

export type PersonalNameIn = v.InferOutput<typeof PersonalNameInSchema>

export const MatchPersonalFirstLastNameInSchema = v.pipe(
  v.partial(
    v.object({ id: v.string(), name1: FirstLastNameInSchema, name2: PersonalNameInSchema }),
  ),
  v.metadata({ ref: 'MatchPersonalFirstLastNameIn' }),
)

export type MatchPersonalFirstLastNameIn = v.InferOutput<typeof MatchPersonalFirstLastNameInSchema>

export const BatchMatchPersonalFirstLastNameInSchema = v.pipe(
  v.partial(
    v.object({
      facts: v.array(FactInSchema),
      personalNames: v.array(MatchPersonalFirstLastNameInSchema),
    }),
  ),
  v.metadata({ ref: 'BatchMatchPersonalFirstLastNameIn' }),
)

export type BatchMatchPersonalFirstLastNameIn = v.InferOutput<
  typeof BatchMatchPersonalFirstLastNameInSchema
>

export const NameGeoInSchema = v.pipe(
  v.partial(v.object({ countryIso2: v.string(), id: v.string(), name: v.string() })),
  v.metadata({ ref: 'NameGeoIn' }),
)

export type NameGeoIn = v.InferOutput<typeof NameGeoInSchema>

export const BatchNameGeoInSchema = v.pipe(
  v.partial(v.object({ facts: v.array(FactInSchema), properNouns: v.array(NameGeoInSchema) })),
  v.metadata({ ref: 'BatchNameGeoIn' }),
)

export type BatchNameGeoIn = v.InferOutput<typeof BatchNameGeoInSchema>

export const NameInSchema = v.pipe(
  v.partial(v.object({ id: v.string(), name: v.string() })),
  v.metadata({ ref: 'NameIn' }),
)

export type NameIn = v.InferOutput<typeof NameInSchema>

export const BatchNameInSchema = v.pipe(
  v.partial(v.object({ facts: v.array(FactInSchema), properNouns: v.array(NameInSchema) })),
  v.metadata({ ref: 'BatchNameIn' }),
)

export type BatchNameIn = v.InferOutput<typeof BatchNameInSchema>

export const NameMatchCandidateOutSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        candidateName: v.pipe(v.string(), v.description('The name matching candidate name')),
        predScoreFamilyName: v.pipe(v.number(), v.description('The family name prediction score.')),
        predScoreGivenName: v.pipe(v.number(), v.description('The given name prediction score.')),
        probability: v.pipe(v.number(), v.description('The name matching estimated probability.')),
      }),
    ),
    v.description('The ordered list of name matching candidates'),
  ),
  v.metadata({ ref: 'NameMatchCandidateOut' }),
)

export type NameMatchCandidateOut = v.InferOutput<typeof NameMatchCandidateOutSchema>

export const NameMatchCandidatesOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'NameMatchCandidatesOut' }),
)

export type NameMatchCandidatesOut = v.InferOutput<typeof NameMatchCandidatesOutSchema>

export const BatchNameMatchCandidatesOutSchema = v.pipe(
  v.partial(
    v.object({
      namesAndMatchCandidates: v.pipe(
        v.array(NameMatchCandidatesOutSchema),
        v.description('Classified matched names'),
      ),
    }),
  ),
  v.metadata({ ref: 'BatchNameMatchCandidatesOut' }),
)

export type BatchNameMatchCandidatesOut = v.InferOutput<typeof BatchNameMatchCandidatesOutSchema>

export const NameMatchedOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'NameMatchedOut' }),
)

export type NameMatchedOut = v.InferOutput<typeof NameMatchedOutSchema>

export const BatchNameMatchedOutSchema = v.pipe(
  v.partial(
    v.object({
      matchedNames: v.pipe(
        v.array(NameMatchedOutSchema),
        v.description('Classified matched names'),
      ),
    }),
  ),
  v.metadata({ ref: 'BatchNameMatchedOut' }),
)

export type BatchNameMatchedOut = v.InferOutput<typeof BatchNameMatchedOutSchema>

export const PersonalNameCastegroupOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PersonalNameCastegroupOut' }),
)

export type PersonalNameCastegroupOut = v.InferOutput<typeof PersonalNameCastegroupOutSchema>

export const BatchPersonalNameCastegroupOutSchema = v.pipe(
  v.partial(
    v.object({
      personalNames: v.pipe(
        v.array(PersonalNameCastegroupOutSchema),
        v.description('Caste group-coded names'),
      ),
    }),
  ),
  v.metadata({ ref: 'BatchPersonalNameCastegroupOut' }),
)

export type BatchPersonalNameCastegroupOut = v.InferOutput<
  typeof BatchPersonalNameCastegroupOutSchema
>

export const PersonalNameGenderedOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PersonalNameGenderedOut' }),
)

export type PersonalNameGenderedOut = v.InferOutput<typeof PersonalNameGenderedOutSchema>

export const BatchPersonalNameGenderedOutSchema = v.pipe(
  v.partial(
    v.object({
      personalNames: v.pipe(
        v.array(PersonalNameGenderedOutSchema),
        v.description('Classified genderized names'),
      ),
    }),
  ),
  v.metadata({ ref: 'BatchPersonalNameGenderedOut' }),
)

export type BatchPersonalNameGenderedOut = v.InferOutput<typeof BatchPersonalNameGenderedOutSchema>

export const PersonalNameGeoInSchema = v.pipe(
  v.partial(v.object({ countryIso2: v.string(), id: v.string(), name: v.string() })),
  v.metadata({ ref: 'PersonalNameGeoIn' }),
)

export type PersonalNameGeoIn = v.InferOutput<typeof PersonalNameGeoInSchema>

export const BatchPersonalNameGeoInSchema = v.pipe(
  v.partial(
    v.object({ facts: v.array(FactInSchema), personalNames: v.array(PersonalNameGeoInSchema) }),
  ),
  v.metadata({ ref: 'BatchPersonalNameGeoIn' }),
)

export type BatchPersonalNameGeoIn = v.InferOutput<typeof BatchPersonalNameGeoInSchema>

export const PersonalNameGeoOutSchema = v.pipe(
  v.pipe(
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
        region: v.pipe(
          v.string(),
          v.description('Most likely region (based on country ISO2 code)'),
        ),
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
  ),
  v.metadata({ ref: 'PersonalNameGeoOut' }),
)

export type PersonalNameGeoOut = v.InferOutput<typeof PersonalNameGeoOutSchema>

export const BatchPersonalNameGeoOutSchema = v.pipe(
  v.partial(
    v.object({
      personalNames: v.pipe(
        v.array(PersonalNameGeoOutSchema),
        v.description('Classified geo names'),
      ),
    }),
  ),
  v.metadata({ ref: 'BatchPersonalNameGeoOut' }),
)

export type BatchPersonalNameGeoOut = v.InferOutput<typeof BatchPersonalNameGeoOutSchema>

export const PersonalNameGeoSubdivisionInSchema = v.pipe(
  v.partial(
    v.object({
      countryIso2: v.string(),
      id: v.string(),
      name: v.string(),
      subdivisionIso: v.string(),
    }),
  ),
  v.metadata({ ref: 'PersonalNameGeoSubdivisionIn' }),
)

export type PersonalNameGeoSubdivisionIn = v.InferOutput<typeof PersonalNameGeoSubdivisionInSchema>

export const BatchPersonalNameGeoSubdivisionInSchema = v.pipe(
  v.partial(
    v.object({
      facts: v.array(FactInSchema),
      personalNames: v.array(PersonalNameGeoSubdivisionInSchema),
    }),
  ),
  v.metadata({ ref: 'BatchPersonalNameGeoSubdivisionIn' }),
)

export type BatchPersonalNameGeoSubdivisionIn = v.InferOutput<
  typeof BatchPersonalNameGeoSubdivisionInSchema
>

export const BatchPersonalNameInSchema = v.pipe(
  v.partial(
    v.object({ facts: v.array(FactInSchema), personalNames: v.array(PersonalNameInSchema) }),
  ),
  v.metadata({ ref: 'BatchPersonalNameIn' }),
)

export type BatchPersonalNameIn = v.InferOutput<typeof BatchPersonalNameInSchema>

export const FirstLastNameOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FirstLastNameOut' }),
)

export type FirstLastNameOut = v.InferOutput<typeof FirstLastNameOutSchema>

export const PersonalNameParsedOutSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PersonalNameParsedOut' }),
)

export type PersonalNameParsedOut = v.InferOutput<typeof PersonalNameParsedOutSchema>

export const BatchPersonalNameParsedOutSchema = v.pipe(
  v.partial(
    v.object({
      personalNames: v.pipe(
        v.array(PersonalNameParsedOutSchema),
        v.description('Classified parsed names'),
      ),
    }),
  ),
  v.metadata({ ref: 'BatchPersonalNameParsedOut' }),
)

export type BatchPersonalNameParsedOut = v.InferOutput<typeof BatchPersonalNameParsedOutSchema>

export const PersonalNameReligionedOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PersonalNameReligionedOut' }),
)

export type PersonalNameReligionedOut = v.InferOutput<typeof PersonalNameReligionedOutSchema>

export const BatchPersonalNameReligionedOutSchema = v.pipe(
  v.partial(
    v.object({
      personalNames: v.pipe(
        v.array(PersonalNameReligionedOutSchema),
        v.description('religious-coded names'),
      ),
    }),
  ),
  v.metadata({ ref: 'BatchPersonalNameReligionedOut' }),
)

export type BatchPersonalNameReligionedOut = v.InferOutput<
  typeof BatchPersonalNameReligionedOutSchema
>

export const PersonalNameSubdivisionInSchema = v.pipe(
  v.partial(v.object({ id: v.string(), name: v.string(), subdivisionIso: v.string() })),
  v.metadata({ ref: 'PersonalNameSubdivisionIn' }),
)

export type PersonalNameSubdivisionIn = v.InferOutput<typeof PersonalNameSubdivisionInSchema>

export const BatchPersonalNameSubdivisionInSchema = v.pipe(
  v.partial(
    v.object({
      facts: v.array(FactInSchema),
      personalNames: v.array(PersonalNameSubdivisionInSchema),
    }),
  ),
  v.metadata({ ref: 'BatchPersonalNameSubdivisionIn' }),
)

export type BatchPersonalNameSubdivisionIn = v.InferOutput<
  typeof BatchPersonalNameSubdivisionInSchema
>

export const ProperNounCategorizedOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ProperNounCategorizedOut' }),
)

export type ProperNounCategorizedOut = v.InferOutput<typeof ProperNounCategorizedOutSchema>

export const BatchProperNounCategorizedOutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchProperNounCategorizedOut' }),
)

export type BatchProperNounCategorizedOut = v.InferOutput<
  typeof BatchProperNounCategorizedOutSchema
>

export const FeedbackLoopOutSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FeedbackLoopOut' }),
)

export type FeedbackLoopOut = v.InferOutput<typeof FeedbackLoopOutSchema>

export const RegionISOSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RegionISO' }),
)

export type RegionISO = v.InferOutput<typeof RegionISOSchema>

export const RegionOutSchema = v.pipe(
  v.partial(
    v.object({
      countriesAndRegions: v.pipe(
        v.array(RegionISOSchema),
        v.description('List of countries and regions'),
      ),
    }),
  ),
  v.metadata({ ref: 'RegionOut' }),
)

export type RegionOut = v.InferOutput<typeof RegionOutSchema>

export const ApiKeySecurityScheme = {
  description: 'api_key required',
  in: 'header',
  name: 'X-API-KEY',
  type: 'apiKey',
}
