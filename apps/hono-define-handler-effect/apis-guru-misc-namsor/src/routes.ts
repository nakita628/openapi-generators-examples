import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const APIBillingPeriodUsageOutSchema = Schema.Struct({
  apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'User API Key.' })),
  billingStatus: Schema.optionalKey(
    Schema.String.annotate({ description: 'Current period billing status ex OPEN.' }),
  ),
  hardLimit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Current period hard limit (reaching the limit sends an email notification and blocks the API Key).',
      }),
  ),
  periodEnded: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: "Datetime when the the plan's current period endend." }),
  ),
  periodStarted: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: "Datetime when the the plan's current period started." }),
  ),
  softLimit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Current period soft limit (reaching the limit sends an email notification).',
      }),
  ),
  stripeCurrentPeriodEnd: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          "Datetime when the the plan's current period endend (in Stripe). Internal and Stripe periodicity should ~coincide.",
      }),
  ),
  stripeCurrentPeriodStart: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          "Datetime when the the plan's current period started (in Stripe). Internal and Stripe periodicity should ~coincide.",
      }),
  ),
  subscriptionStarted: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Datetime when the user subscribed to the plan.' }),
  ),
  usage: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Current period usage in units (NB some API endpoints use more than one unit).',
      }),
  ),
}).annotate({ description: 'The current billing period.' })

export type APIBillingPeriodUsageOut = Schema.Schema.Type<typeof APIBillingPeriodUsageOutSchema>

export const APIClassifierOutSchema = Schema.Struct({
  classifierName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The classifier name' }),
  ),
  learning: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the classifier is learning' }),
  ),
  probabilityCalibrated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the classifier has finished the initial learning and calibrated probabilities (meanwhile, during initial learning, probabilities will be equal to -1)',
    }),
  ),
  serving: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the classifier is serving requests (has reached minimal learning, is not shutting down)',
    }),
  ),
  shuttingDown: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the classifier is shutting down' }),
  ),
}).annotate({ description: 'The list of classifiers and versions.' })

export type APIClassifierOut = Schema.Schema.Type<typeof APIClassifierOutSchema>

export const APIClassifierTaxonomyOutSchema = Schema.Struct({
  classifierName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the classifier as per apiStatus (corresponds also to the name of the service in apiServices)',
    }),
  ),
  classifyingScripts: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'The scripts / alphabets this classifiers classifies to',
      }),
    ).annotate({ description: 'The scripts / alphabets this classifiers classifies to' }),
  ),
  taxonomyClasses: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'The taxonomy classes this classifier classifies to' }),
    ).annotate({ description: 'The taxonomy classes this classifier classifies to' }),
  ),
})

export type APIClassifierTaxonomyOut = Schema.Schema.Type<typeof APIClassifierTaxonomyOutSchema>

export const SoftwareVersionOutSchema = Schema.Struct({
  softwareNameAndVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The software version' }),
  ),
  softwareVersion: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The software version major minor build',
      }),
    ).annotate({ description: 'The software version major minor build' }),
  ),
}).annotate({ description: 'The software version.' })

export type SoftwareVersionOut = Schema.Schema.Type<typeof SoftwareVersionOutSchema>

export const APIClassifiersStatusOutSchema = Schema.Struct({
  classifiers: Schema.optionalKey(
    Schema.Array(APIClassifierOutSchema).annotate({
      description: 'The list of classifiers and versions.',
    }),
  ),
  softwareVersion: Schema.optionalKey(SoftwareVersionOutSchema),
})

export type APIClassifiersStatusOut = Schema.Schema.Type<typeof APIClassifiersStatusOutSchema>

export const APIKeyOutSchema = Schema.Struct({
  admin: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The API Key has admin role.' }),
  ),
  anonymized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The API Key is anonymized (using SHA-252 digest for logging). Set learnable=false and anonymized=true for highest privacy (ie. to forget data as it's processed).",
    }),
  ),
  apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'The user API Key.' })),
  corporate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The API Key has role corporate (ex SWIFT payments instead of Stripe payments).',
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The API Key is temporarily or permanently disabled.' }),
  ),
  learnable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The API Key is learnable (without assuming truthfulness) for machine learning. Set learnable=false and anonymized=true for highest privacy (ie. to forget data as it's processed).",
    }),
  ),
  partner: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The API Key has partner role.' }),
  ),
  striped: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The API Key is associated to a valid Stripe account.',
    }),
  ),
  userId: Schema.optionalKey(Schema.String.annotate({ description: 'The user identifier.' })),
  vetted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The API Key is vetted (assumed truthful) for machine learning.',
    }),
  ),
})

export type APIKeyOut = Schema.Schema.Type<typeof APIKeyOutSchema>

export const APICounterV2OutSchema = Schema.Struct({
  apiKey: Schema.optionalKey(APIKeyOutSchema),
  apiService: Schema.optionalKey(
    Schema.String.annotate({ description: 'The apiService corresponds to the classifier name.' }),
  ),
  createdDateTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The create datetime of the counter.' }),
  ),
  hostAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'The processing hostAddress.' }),
  ),
  lastFlushedDateTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The flush datetime of the counter.' }),
  ),
  lastUsedDateTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The last usage datetime of the counter.' }),
  ),
  serviceFeaturesUsage: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Usage of special features, such as Chinese, Japanese.' }),
    ).annotate({ description: 'Usage of special features, such as Chinese, Japanese.' }),
  ),
  totalUsage: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The usage of the counter.' }),
  ),
}).annotate({ description: 'Detailed usage as reported by the deduplicating API counter.' })

export type APICounterV2Out = Schema.Schema.Type<typeof APICounterV2OutSchema>

export const APIPlanSubscriptionOutSchema = Schema.Struct({
  apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'User API Key.' })),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Current plan Currency for prices.' }),
  ),
  currencyFactor: Schema.optionalKey(
    Schema.Number.annotate({ description: 'For USD, GBP, EUR - the factor is 1.' }),
  ),
  planBaseFeesKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Current plan key (as in Stripe product).' }),
  ),
  planEnded: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Datetime when the user ended the plan.' }),
  ),
  planName: Schema.optionalKey(Schema.String.annotate({ description: 'Current plan name.' })),
  planQuota: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Current plan quota in quantity of units (NB: some API use several units per name).',
      }),
  ),
  planStarted: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Datetime when the user subscribed to the current plan.' }),
  ),
  planStatus: Schema.optionalKey(Schema.String.annotate({ description: 'Plan status.' })),
  price: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Current plan price for overages expressed in Currency (extra price per unit above the free quota).',
    }),
  ),
  priceOverage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Current plan price for overages expressed in Currency (extra price per unit above the free quota).',
    }),
  ),
  priceOverageUSD: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Current plan price for overages expressed in USD (extra price per unit above the free quota).',
    }),
  ),
  priceUSD: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current plan monthly price expressed in USD (includes a free quota).',
    }),
  ),
  priorPlanStarted: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Datetime when the user subscribed to the prior plan.' }),
  ),
  stripeCustomerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stripe customer identifier.' }),
  ),
  stripeStatus: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stripe status ex active.' }),
  ),
  stripeSubscription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stripe subscription identifier.' }),
  ),
  taxRate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Applicable tax rate for the plan.' }),
  ),
  userId: Schema.optionalKey(Schema.String.annotate({ description: 'Internal user identifier.' })),
}).annotate({ description: 'The API Plan governing the subscription.' })

export type APIPlanSubscriptionOut = Schema.Schema.Type<typeof APIPlanSubscriptionOutSchema>

export const APIPeriodUsageOutSchema = Schema.Struct({
  billingPeriod: Schema.optionalKey(APIBillingPeriodUsageOutSchema),
  overageCurrency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Currency of the overage amount.' }),
  ),
  overageExclTax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Overage amount including any tax.' }),
  ),
  overageInclTax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Overage amount including tax (if applicable).' }),
  ),
  overageQuantity: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Quantity above monthly quota of the current subscritpion, in units.',
      }),
  ),
  subscription: Schema.optionalKey(APIPlanSubscriptionOutSchema),
})

export type APIPeriodUsageOut = Schema.Schema.Type<typeof APIPeriodUsageOutSchema>

export const APIServiceOutSchema = Schema.Struct({
  costInUnits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Indicates how many units per call this service costs (ex. the number of units per name)',
    }),
  ),
  serviceGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Groups together classifiers providing a similar service (ex. gender groups personalname_gender and personalfullname_gender)',
    }),
  ),
  serviceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A service name corresponds to classifier name in apiStatus (ex. personalname_gender or personalfullname_gender)',
    }),
  ),
}).annotate({ description: 'List of API Services' })

export type APIServiceOut = Schema.Schema.Type<typeof APIServiceOutSchema>

export const APIServicesOutSchema = Schema.Struct({
  apiServices: Schema.optionalKey(
    Schema.Array(APIServiceOutSchema).annotate({ description: 'List of API Services' }),
  ),
})

export type APIServicesOut = Schema.Schema.Type<typeof APIServicesOutSchema>

export const APIUsageAggregatedOutSchema = Schema.Struct({
  colHeaders: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'apiServices as column headers ' }),
    ).annotate({ description: 'apiServices as column headers ' }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Array(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Data points : usage per DAY, WEEK or MONTH and per apiService',
        }),
      ).annotate({ description: 'Data points : usage per DAY, WEEK or MONTH and per apiService' }),
    ).annotate({ description: 'Data points : usage per DAY, WEEK or MONTH and per apiService' }),
  ),
  historyTruncated: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If the history was truncaded due to data limit' }),
  ),
  periodEnd: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'End datetime of the reporting period' }),
  ),
  periodStart: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Start datetime of the reporting period' }),
  ),
  rowHeaders: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'dates as row headers ' })).annotate({
      description: 'dates as row headers ',
    }),
  ),
  timeUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time unit is DAY, WEEK or MONTH depending on prior usage',
    }),
  ),
  totalUsage: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total usage in the current period' }),
  ),
})

export type APIUsageAggregatedOut = Schema.Schema.Type<typeof APIUsageAggregatedOutSchema>

export const APIUsageHistoryOutSchema = Schema.Struct({
  detailedUsage: Schema.optionalKey(
    Schema.Array(APICounterV2OutSchema).annotate({
      description: 'Detailed usage as reported by the deduplicating API counter.',
    }),
  ),
})

export type APIUsageHistoryOut = Schema.Schema.Type<typeof APIUsageHistoryOutSchema>

export const FirstLastNameGeoInSchema = Schema.Struct({
  countryIso2: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
})

export type FirstLastNameGeoIn = Schema.Schema.Type<typeof FirstLastNameGeoInSchema>

export const CorridorInSchema = Schema.Struct({
  firstLastNameGeoFrom: Schema.optionalKey(FirstLastNameGeoInSchema),
  firstLastNameGeoTo: Schema.optionalKey(FirstLastNameGeoInSchema),
  id: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Represent any transnational interaction between names (ex. remittance, communication, cross-border investment, airline travel',
})

export type CorridorIn = Schema.Schema.Type<typeof CorridorInSchema>

export const FactInSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type FactIn = Schema.Schema.Type<typeof FactInSchema>

export const BatchCorridorInSchema = Schema.Struct({
  corridorFromTo: Schema.optionalKey(Schema.Array(CorridorInSchema)),
  facts: Schema.optionalKey(Schema.Array(FactInSchema)),
})

export type BatchCorridorIn = Schema.Schema.Type<typeof BatchCorridorInSchema>

export const FirstLastNameDiasporaedOutSchema = Schema.Struct({
  countryIso2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'From input data, the countryIso2 of geographic context (US,CA etc.)',
    }),
  ),
  ethnicitiesTop: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'List most likely ethnicities (top 10)' }),
    ).annotate({ description: 'List most likely ethnicities (top 10)' }),
  ),
  ethnicity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The most likely ethnicity',
      jsonSchemaExamples: ['Chinese'],
    }),
  ),
  ethnicityAlt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The second best alternative ethnicity',
      jsonSchemaExamples: ['Japanese'],
    }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first name (also known as given name)' }),
  ),
  id: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name (also known as family name, or surname)',
    }),
  ),
  lifted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the output ethnicity is based on machine learning only, or further lifted as a known fact by a country-specific rule. Let us know if you believe ethnicity is incorrect on a specific case where lifted is true.',
    }),
  ),
  probabilityAltCalibrated: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        'The calibrated probability for ethnicity OR ethnicityAlt to have been guessed correctly. -1 = still calibrating. ',
    }),
  ),
  probabilityCalibrated: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        'The calibrated probability for ethnicity to have been guessed correctly. -1 = still calibrating. ',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)).annotate(
      {
        description:
          'Compatibility to NamSor_v1 Diaspora score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      },
    ),
  ),
  script: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Represents the output of inferring the LIKELY ethnicity from a personal name, given an country of residence.',
})

export type FirstLastNameDiasporaedOut = Schema.Schema.Type<typeof FirstLastNameDiasporaedOutSchema>

export const FirstLastNameGenderedOutSchema = Schema.Struct({
  firstName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first name (also known as given name)' }),
  ),
  genderScale: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)).annotate({
      description: 'Compatibility to NamSor_v1 Gender Scale M[-1..U..+1]F value.',
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name (also known as family name, or surname)',
    }),
  ),
  likelyGender: Schema.optionalKey(
    Schema.Literals(['male', 'female', 'unknown']).annotate({ description: 'Most likely gender' }),
  ),
  probabilityCalibrated: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        'The calibrated probability for inferred gender to have been guessed correctly. -1 = still calibrating. ',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)).annotate(
      {
        description:
          'Compatibility to NamSor_v1 Gender score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      },
    ),
  ),
  script: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Represents the output of inferring the LIKELY gender from a personal name.',
})

export type FirstLastNameGenderedOut = Schema.Schema.Type<typeof FirstLastNameGenderedOutSchema>

export const FirstLastNameOriginedOutSchema = Schema.Struct({
  countriesOriginTop: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'List countries of Origin (top 10)' }),
    ).annotate({ description: 'List countries of Origin (top 10)' }),
  ),
  countryOrigin: Schema.optionalKey(
    Schema.String.annotate({ description: 'Most likely country of Origin' }),
  ),
  countryOriginAlt: Schema.optionalKey(
    Schema.String.annotate({ description: 'Second best alternative : country of Origin' }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first name (also known as given name)' }),
  ),
  id: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name (also known as family name, or surname)',
    }),
  ),
  probabilityAltCalibrated: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        'The calibrated probability for countryOrigin OR countryOriginAlt to have been guessed correctly. -1 = still calibrating. ',
    }),
  ),
  probabilityCalibrated: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        'The calibrated probability for countryOrigin to have been guessed correctly. -1 = still calibrating. ',
    }),
  ),
  regionOrigin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Most likely region of Origin (based on countryOrigin ISO2 code)',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)).annotate(
      {
        description:
          'Compatibility to NamSor_v1 Origin score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      },
    ),
  ),
  script: Schema.optionalKey(Schema.String),
  subRegionOrigin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Most likely sub region of Origin (based on countryOrigin ISO2 code)',
    }),
  ),
  topRegionOrigin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Most likely top region of Origin (based on countryOrigin ISO2 code)',
    }),
  ),
}).annotate({
  description:
    'Represents the output of inferring the LIKELY country of Origin from a personal name.',
})

export type FirstLastNameOriginedOut = Schema.Schema.Type<typeof FirstLastNameOriginedOutSchema>

export const CorridorOutSchema = Schema.Struct({
  FirstLastNameDiasporaedOut: Schema.optionalKey(FirstLastNameDiasporaedOutSchema),
  FirstLastNameGenderedOut: Schema.optionalKey(FirstLastNameGenderedOutSchema),
  FirstLastNameOriginedOut: Schema.optionalKey(FirstLastNameOriginedOutSchema),
  id: Schema.optionalKey(Schema.String),
  script: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Represent multiple classifications for corridor sender and receiver (gender, country, origin, diaspora)',
})

export type CorridorOut = Schema.Schema.Type<typeof CorridorOutSchema>

export const BatchCorridorOutSchema = Schema.Struct({
  corridorFromTo: Schema.optionalKey(
    Schema.Array(CorridorOutSchema).annotate({ description: 'Classified corridors' }),
  ),
})

export type BatchCorridorOut = Schema.Schema.Type<typeof BatchCorridorOutSchema>

export const BatchFirstLastNameDiasporaedOutSchema = Schema.Struct({
  personalNames: Schema.optionalKey(
    Schema.Array(FirstLastNameDiasporaedOutSchema).annotate({
      description: 'Classified diaspora names',
    }),
  ),
}).annotate({
  description:
    'Represents the output of inferring the LIKELY ethnicity from a personal name, given an country of residence.',
})

export type BatchFirstLastNameDiasporaedOut = Schema.Schema.Type<
  typeof BatchFirstLastNameDiasporaedOutSchema
>

export const FirstLastNameGenderInSchema = Schema.Struct({
  firstName: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(
    Schema.String.annotate({ description: 'The known gender of the name' }),
  ),
  id: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
})

export type FirstLastNameGenderIn = Schema.Schema.Type<typeof FirstLastNameGenderInSchema>

export const BatchFirstLastNameGenderInSchema = Schema.Struct({
  facts: Schema.optionalKey(Schema.Array(FactInSchema)),
  personalNames: Schema.optionalKey(Schema.Array(FirstLastNameGenderInSchema)),
})

export type BatchFirstLastNameGenderIn = Schema.Schema.Type<typeof BatchFirstLastNameGenderInSchema>

export const BatchFirstLastNameGenderedOutSchema = Schema.Struct({
  personalNames: Schema.optionalKey(
    Schema.Array(FirstLastNameGenderedOutSchema).annotate({
      description: 'Classified genderized names',
    }),
  ),
}).annotate({
  description:
    'Represents the output of inferring the LIKELY gender from a list of personal names.',
})

export type BatchFirstLastNameGenderedOut = Schema.Schema.Type<
  typeof BatchFirstLastNameGenderedOutSchema
>

export const BatchFirstLastNameGeoInSchema = Schema.Struct({
  facts: Schema.optionalKey(Schema.Array(FactInSchema)),
  personalNames: Schema.optionalKey(Schema.Array(FirstLastNameGeoInSchema)),
})

export type BatchFirstLastNameGeoIn = Schema.Schema.Type<typeof BatchFirstLastNameGeoInSchema>

export const FirstLastNameGeoSubclassificationOutSchema = Schema.Struct({
  countryIso2: Schema.optionalKey(
    Schema.String.annotate({ description: 'The input country ISO2 code' }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first name (also known as given name)' }),
  ),
  id: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name (also known as family name, or surname)',
    }),
  ),
  probabilityAltCalibrated: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        'The calibrated probability for subclassification OR subclassificationAlt to have been guessed correctly. -1 = still calibrating. ',
    }),
  ),
  probabilityCalibrated: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        'The calibrated probability for subclassification to have been guessed correctly. -1 = still calibrating. ',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)).annotate(
      {
        description:
          'Compatibility to NamSor_v1 Origin score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      },
    ),
  ),
  script: Schema.optionalKey(Schema.String),
  subClassification: Schema.optionalKey(
    Schema.String.annotate({ description: 'Most likely subclassification ISO_3166-2 code' }),
  ),
  subClassificationAlt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Second best alternative : subclassification ISO_3166-2 code',
    }),
  ),
  subclassificationTop: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'List subclassification ISO_3166-2 codes (top 10)' }),
    ).annotate({ description: 'List subclassification ISO_3166-2 codes (top 10)' }),
  ),
}).annotate({
  description:
    'Represents the geographic name origin at a country subclassification level (usually regional or state level).',
})

export type FirstLastNameGeoSubclassificationOut = Schema.Schema.Type<
  typeof FirstLastNameGeoSubclassificationOutSchema
>

export const BatchFirstLastNameGeoSubclassificationOutSchema = Schema.Struct({
  personalNames: Schema.optionalKey(
    Schema.Array(FirstLastNameGeoSubclassificationOutSchema).annotate({
      description: 'Classified names at sub country level (region or state)',
    }),
  ),
}).annotate({
  description:
    'Represents the output of inferring the LIKELY country subclassification (regional names).',
})

export type BatchFirstLastNameGeoSubclassificationOut = Schema.Schema.Type<
  typeof BatchFirstLastNameGeoSubclassificationOutSchema
>

export const FirstLastNameGeoZippedInSchema = Schema.Struct({
  countryIso2: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  zipCode: Schema.optionalKey(Schema.String),
})

export type FirstLastNameGeoZippedIn = Schema.Schema.Type<typeof FirstLastNameGeoZippedInSchema>

export const BatchFirstLastNameGeoZippedInSchema = Schema.Struct({
  facts: Schema.optionalKey(Schema.Array(FactInSchema)),
  personalNames: Schema.optionalKey(Schema.Array(FirstLastNameGeoZippedInSchema)),
})

export type BatchFirstLastNameGeoZippedIn = Schema.Schema.Type<
  typeof BatchFirstLastNameGeoZippedInSchema
>

export const FirstLastNameInSchema = Schema.Struct({
  firstName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
})

export type FirstLastNameIn = Schema.Schema.Type<typeof FirstLastNameInSchema>

export const BatchFirstLastNameInSchema = Schema.Struct({
  facts: Schema.optionalKey(Schema.Array(FactInSchema)),
  personalNames: Schema.optionalKey(Schema.Array(FirstLastNameInSchema)),
})

export type BatchFirstLastNameIn = Schema.Schema.Type<typeof BatchFirstLastNameInSchema>

export const BatchFirstLastNameOriginedOutSchema = Schema.Struct({
  personalNames: Schema.optionalKey(
    Schema.Array(FirstLastNameOriginedOutSchema).annotate({
      description: 'Classified origined names',
    }),
  ),
}).annotate({
  description:
    'Represents the output of inferring the LIKELY origin from a list of personal names.',
})

export type BatchFirstLastNameOriginedOut = Schema.Schema.Type<
  typeof BatchFirstLastNameOriginedOutSchema
>

export const FirstLastNamePhoneCodedOutSchema = Schema.Struct({
  countryIso2: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first name (also known as given name)' }),
  ),
  id: Schema.optionalKey(Schema.String),
  internationalPhoneNumberVerified: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The normalized phone number, verified using libphonenumber.',
    }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name (also known as family name, or surname)',
    }),
  ),
  originCountryIso2: Schema.optionalKey(
    Schema.String.annotate({ description: 'The likely country of origin of the name.' }),
  ),
  originCountryIso2Alt: Schema.optionalKey(
    Schema.String.annotate({ description: 'The best alternative country of origin of the name.' }),
  ),
  phoneCountryCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The phone country code of the phone number, verified using libphonenumber.',
    }),
  ),
  phoneCountryCodeAlt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The best alternative phone country code of the phone number.',
    }),
  ),
  phoneCountryIso2: Schema.optionalKey(
    Schema.String.annotate({ description: 'The likely country of the phone number.' }),
  ),
  phoneCountryIso2Alt: Schema.optionalKey(
    Schema.String.annotate({ description: 'The best alternative country of the phone number.' }),
  ),
  phoneCountryIso2Verified: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone ISO2 country code, verified using libphonenumber.',
    }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The input phone number.' }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)).annotate(
      {
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      },
    ),
  ),
  script: Schema.optionalKey(Schema.String),
  verified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the phone number could be positively verified using libphonenumber.',
    }),
  ),
}).annotate({
  description:
    'Represents the output of inferring the LIKELY country and phone code from a personal name and phone number.',
})

export type FirstLastNamePhoneCodedOut = Schema.Schema.Type<typeof FirstLastNamePhoneCodedOutSchema>

export const BatchFirstLastNamePhoneCodedOutSchema = Schema.Struct({
  personalNamesWithPhoneNumbers: Schema.optionalKey(
    Schema.Array(FirstLastNamePhoneCodedOutSchema).annotate({
      description: 'Classified phone-coded names',
    }),
  ),
}).annotate({
  description:
    'Represents the output of inferring the LIKELY country and phone code of personal names+phones.',
})

export type BatchFirstLastNamePhoneCodedOut = Schema.Schema.Type<
  typeof BatchFirstLastNamePhoneCodedOutSchema
>

export const FirstLastNamePhoneNumberGeoInSchema = Schema.Struct({
  countryIso2: Schema.optionalKey(Schema.String),
  countryIso2Alt: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  phoneNumber: Schema.optionalKey(Schema.String),
})

export type FirstLastNamePhoneNumberGeoIn = Schema.Schema.Type<
  typeof FirstLastNamePhoneNumberGeoInSchema
>

export const BatchFirstLastNamePhoneNumberGeoInSchema = Schema.Struct({
  facts: Schema.optionalKey(Schema.Array(FactInSchema)),
  personalNamesWithPhoneNumbers: Schema.optionalKey(
    Schema.Array(FirstLastNamePhoneNumberGeoInSchema),
  ),
})

export type BatchFirstLastNamePhoneNumberGeoIn = Schema.Schema.Type<
  typeof BatchFirstLastNamePhoneNumberGeoInSchema
>

export const FirstLastNamePhoneNumberInSchema = Schema.Struct({
  firstName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  phoneNumber: Schema.optionalKey(Schema.String),
})

export type FirstLastNamePhoneNumberIn = Schema.Schema.Type<typeof FirstLastNamePhoneNumberInSchema>

export const BatchFirstLastNamePhoneNumberInSchema = Schema.Struct({
  facts: Schema.optionalKey(Schema.Array(FactInSchema)),
  personalNamesWithPhoneNumbers: Schema.optionalKey(Schema.Array(FirstLastNamePhoneNumberInSchema)),
})

export type BatchFirstLastNamePhoneNumberIn = Schema.Schema.Type<
  typeof BatchFirstLastNamePhoneNumberInSchema
>

export const FirstLastNameUSRaceEthnicityOutSchema = Schema.Struct({
  firstName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first name (also known as given name)' }),
  ),
  id: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name (also known as family name, or surname)',
    }),
  ),
  probabilityAltCalibrated: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        'The calibrated probability for raceEthnicity OR raceEthnicityAlt to have been guessed correctly. -1 = still calibrating. ',
    }),
  ),
  probabilityCalibrated: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        'The calibrated probability for raceEthnicity to have been guessed correctly. -1 = still calibrating. ',
    }),
  ),
  raceEthnicitiesTop: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: "List 'race'/ethnicities" })).annotate({
      description: "List 'race'/ethnicities",
    }),
  ),
  raceEthnicity: Schema.optionalKey(
    Schema.Literals(['W_NL', 'HL', 'A', 'B_NL', 'AI_AN', 'PI']).annotate({
      description: "Most likely US 'race'/ethnicity",
    }),
  ),
  raceEthnicityAlt: Schema.optionalKey(
    Schema.Literals(['W_NL', 'HL', 'A', 'B_NL', 'AI_AN', 'PI']).annotate({
      description: "Second most likely US 'race'/ethnicity",
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)).annotate(
      {
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      },
    ),
  ),
  script: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    "Represents the output of inferring the LIKELY US 'race/ethnicity' from a personal name, given US country of residence and (optionally) a ZIP5 code.",
})

export type FirstLastNameUSRaceEthnicityOut = Schema.Schema.Type<
  typeof FirstLastNameUSRaceEthnicityOutSchema
>

export const BatchFirstLastNameUSRaceEthnicityOutSchema = Schema.Struct({
  personalNames: Schema.optionalKey(
    Schema.Array(FirstLastNameUSRaceEthnicityOutSchema).annotate({
      description: "Classified US 'race'/ethnicized names",
    }),
  ),
}).annotate({
  description:
    "Represents the output of inferring the LIKELY US 'race/ethnicity' from a personal name, given US country of residence and (optionally) a ZIP5 code.",
})

export type BatchFirstLastNameUSRaceEthnicityOut = Schema.Schema.Type<
  typeof BatchFirstLastNameUSRaceEthnicityOutSchema
>

export const PersonalNameInSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type PersonalNameIn = Schema.Schema.Type<typeof PersonalNameInSchema>

export const MatchPersonalFirstLastNameInSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name1: Schema.optionalKey(FirstLastNameInSchema),
  name2: Schema.optionalKey(PersonalNameInSchema),
})

export type MatchPersonalFirstLastNameIn = Schema.Schema.Type<
  typeof MatchPersonalFirstLastNameInSchema
>

export const BatchMatchPersonalFirstLastNameInSchema = Schema.Struct({
  facts: Schema.optionalKey(Schema.Array(FactInSchema)),
  personalNames: Schema.optionalKey(Schema.Array(MatchPersonalFirstLastNameInSchema)),
})

export type BatchMatchPersonalFirstLastNameIn = Schema.Schema.Type<
  typeof BatchMatchPersonalFirstLastNameInSchema
>

export const NameGeoInSchema = Schema.Struct({
  countryIso2: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type NameGeoIn = Schema.Schema.Type<typeof NameGeoInSchema>

export const BatchNameGeoInSchema = Schema.Struct({
  facts: Schema.optionalKey(Schema.Array(FactInSchema)),
  properNouns: Schema.optionalKey(Schema.Array(NameGeoInSchema)),
})

export type BatchNameGeoIn = Schema.Schema.Type<typeof BatchNameGeoInSchema>

export const NameInSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type NameIn = Schema.Schema.Type<typeof NameInSchema>

export const BatchNameInSchema = Schema.Struct({
  facts: Schema.optionalKey(Schema.Array(FactInSchema)),
  properNouns: Schema.optionalKey(Schema.Array(NameInSchema)),
})

export type BatchNameIn = Schema.Schema.Type<typeof BatchNameInSchema>

export const NameMatchCandidateOutSchema = Schema.Struct({
  candidateName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name matching candidate name' }),
  ),
  predScoreFamilyName: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The family name prediction score.' }),
  ),
  predScoreGivenName: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The given name prediction score.' }),
  ),
  probability: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The name matching estimated probability.' }),
  ),
}).annotate({ description: 'The ordered list of name matching candidates' })

export type NameMatchCandidateOut = Schema.Schema.Type<typeof NameMatchCandidateOutSchema>

export const NameMatchCandidatesOutSchema = Schema.Struct({
  firstName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first name (also known as given name)' }),
  ),
  id: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name (also known as family name, or surname)',
    }),
  ),
  matchCandidates: Schema.optionalKey(
    Schema.Array(NameMatchCandidateOutSchema).annotate({
      description: 'The ordered list of name matching candidates',
    }),
  ),
  orderOption: Schema.optionalKey(
    Schema.String.annotate({ description: 'The option for ordering' }),
  ),
  script: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Classified matched names' })

export type NameMatchCandidatesOut = Schema.Schema.Type<typeof NameMatchCandidatesOutSchema>

export const BatchNameMatchCandidatesOutSchema = Schema.Struct({
  namesAndMatchCandidates: Schema.optionalKey(
    Schema.Array(NameMatchCandidatesOutSchema).annotate({
      description: 'Classified matched names',
    }),
  ),
})

export type BatchNameMatchCandidatesOut = Schema.Schema.Type<
  typeof BatchNameMatchCandidatesOutSchema
>

export const NameMatchedOutSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  matchStatus: Schema.optionalKey(
    Schema.Literals(['Match', 'Mismatch']).annotate({ description: 'The name matching status.' }),
  ),
  score: Schema.optionalKey(Schema.Number),
  script: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Classified matched names' })

export type NameMatchedOut = Schema.Schema.Type<typeof NameMatchedOutSchema>

export const BatchNameMatchedOutSchema = Schema.Struct({
  matchedNames: Schema.optionalKey(
    Schema.Array(NameMatchedOutSchema).annotate({ description: 'Classified matched names' }),
  ),
})

export type BatchNameMatchedOut = Schema.Schema.Type<typeof BatchNameMatchedOutSchema>

export const PersonalNameCastegroupOutSchema = Schema.Struct({
  castegroup: Schema.optionalKey(
    Schema.String.annotate({ description: 'Most likely caste group' }),
  ),
  castegroupAlt: Schema.optionalKey(
    Schema.String.annotate({ description: 'Second best alternative : caste group ' }),
  ),
  castegroupTop: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'List caste group (top 10)' })).annotate({
      description: 'List caste group (top 10)',
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The input name.' })),
  probabilityAltCalibrated: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        'The calibrated probability for country OR countryAlt to have been guessed correctly. -1 = still calibrating. ',
    }),
  ),
  probabilityCalibrated: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        'The calibrated probability for country to have been guessed correctly. -1 = still calibrating. ',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)).annotate(
      {
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      },
    ),
  ),
  script: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Caste group-coded names' })

export type PersonalNameCastegroupOut = Schema.Schema.Type<typeof PersonalNameCastegroupOutSchema>

export const BatchPersonalNameCastegroupOutSchema = Schema.Struct({
  personalNames: Schema.optionalKey(
    Schema.Array(PersonalNameCastegroupOutSchema).annotate({
      description: 'Caste group-coded names',
    }),
  ),
})

export type BatchPersonalNameCastegroupOut = Schema.Schema.Type<
  typeof BatchPersonalNameCastegroupOutSchema
>

export const PersonalNameGenderedOutSchema = Schema.Struct({
  genderScale: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)).annotate({
      description: 'Compatibility to NamSor_v1 Gender Scale M[-1..U..+1]F value.',
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  likelyGender: Schema.optionalKey(
    Schema.Literals(['male', 'female', 'unknown']).annotate({ description: 'Most likely gender' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The input name' })),
  probabilityCalibrated: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        'The calibrated probability for inferred gender to have been guessed correctly. -1 = still calibrating. ',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)).annotate(
      {
        description:
          'Compatibility to NamSor_v1 Gender score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      },
    ),
  ),
  script: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Classified genderized names' })

export type PersonalNameGenderedOut = Schema.Schema.Type<typeof PersonalNameGenderedOutSchema>

export const BatchPersonalNameGenderedOutSchema = Schema.Struct({
  personalNames: Schema.optionalKey(
    Schema.Array(PersonalNameGenderedOutSchema).annotate({
      description: 'Classified genderized names',
    }),
  ),
})

export type BatchPersonalNameGenderedOut = Schema.Schema.Type<
  typeof BatchPersonalNameGenderedOutSchema
>

export const PersonalNameGeoInSchema = Schema.Struct({
  countryIso2: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type PersonalNameGeoIn = Schema.Schema.Type<typeof PersonalNameGeoInSchema>

export const BatchPersonalNameGeoInSchema = Schema.Struct({
  facts: Schema.optionalKey(Schema.Array(FactInSchema)),
  personalNames: Schema.optionalKey(Schema.Array(PersonalNameGeoInSchema)),
})

export type BatchPersonalNameGeoIn = Schema.Schema.Type<typeof BatchPersonalNameGeoInSchema>

export const PersonalNameGeoOutSchema = Schema.Struct({
  countriesTop: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'List countries (top 10)' })).annotate({
      description: 'List countries (top 10)',
    }),
  ),
  country: Schema.optionalKey(Schema.String.annotate({ description: 'Most likely country ' })),
  countryAlt: Schema.optionalKey(
    Schema.String.annotate({ description: 'Second best alternative : country ' }),
  ),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The input name.' })),
  probabilityAltCalibrated: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        'The calibrated probability for country OR countryAlt to have been guessed correctly. -1 = still calibrating. ',
    }),
  ),
  probabilityCalibrated: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        'The calibrated probability for country to have been guessed correctly. -1 = still calibrating. ',
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({ description: 'Most likely region (based on country ISO2 code)' }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)).annotate(
      {
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      },
    ),
  ),
  script: Schema.optionalKey(Schema.String),
  subRegion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Most likely sub region (based on country ISO2 code)' }),
  ),
  topRegion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Most likely top region (based on country ISO2 code)' }),
  ),
}).annotate({ description: 'Classified geo names' })

export type PersonalNameGeoOut = Schema.Schema.Type<typeof PersonalNameGeoOutSchema>

export const BatchPersonalNameGeoOutSchema = Schema.Struct({
  personalNames: Schema.optionalKey(
    Schema.Array(PersonalNameGeoOutSchema).annotate({ description: 'Classified geo names' }),
  ),
})

export type BatchPersonalNameGeoOut = Schema.Schema.Type<typeof BatchPersonalNameGeoOutSchema>

export const PersonalNameGeoSubdivisionInSchema = Schema.Struct({
  countryIso2: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  subdivisionIso: Schema.optionalKey(Schema.String),
})

export type PersonalNameGeoSubdivisionIn = Schema.Schema.Type<
  typeof PersonalNameGeoSubdivisionInSchema
>

export const BatchPersonalNameGeoSubdivisionInSchema = Schema.Struct({
  facts: Schema.optionalKey(Schema.Array(FactInSchema)),
  personalNames: Schema.optionalKey(Schema.Array(PersonalNameGeoSubdivisionInSchema)),
})

export type BatchPersonalNameGeoSubdivisionIn = Schema.Schema.Type<
  typeof BatchPersonalNameGeoSubdivisionInSchema
>

export const BatchPersonalNameInSchema = Schema.Struct({
  facts: Schema.optionalKey(Schema.Array(FactInSchema)),
  personalNames: Schema.optionalKey(Schema.Array(PersonalNameInSchema)),
})

export type BatchPersonalNameIn = Schema.Schema.Type<typeof BatchPersonalNameInSchema>

export const FirstLastNameOutSchema = Schema.Struct({
  firstName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first name (also known as given name)' }),
  ),
  id: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name (also known as family name, or surname)',
    }),
  ),
  script: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'First / last name structure corresponding to the most likely parsing.',
})

export type FirstLastNameOut = Schema.Schema.Type<typeof FirstLastNameOutSchema>

export const PersonalNameParsedOutSchema = Schema.Struct({
  firstLastName: Schema.optionalKey(FirstLastNameOutSchema),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The input name' })),
  nameParserType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Name parsing is addressed as a classification problem, for example FN1LN1 means a first then last name order.',
    }),
  ),
  nameParserTypeAlt: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Second best alternative parsing. Name parsing is addressed as a classification problem, for example FN1LN1 means a first then last name order.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)).annotate(
      {
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      },
    ),
  ),
  script: Schema.optionalKey(Schema.String),
})

export type PersonalNameParsedOut = Schema.Schema.Type<typeof PersonalNameParsedOutSchema>

export const BatchPersonalNameParsedOutSchema = Schema.Struct({
  personalNames: Schema.optionalKey(
    Schema.Array(PersonalNameParsedOutSchema).annotate({ description: 'Classified parsed names' }),
  ),
})

export type BatchPersonalNameParsedOut = Schema.Schema.Type<typeof BatchPersonalNameParsedOutSchema>

export const PersonalNameReligionedOutSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The input name.' })),
  probabilityAltCalibrated: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        'The calibrated probability for country OR countryAlt to have been guessed correctly. -1 = still calibrating. ',
    }),
  ),
  probabilityCalibrated: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        'The calibrated probability for country to have been guessed correctly. -1 = still calibrating. ',
    }),
  ),
  religion: Schema.optionalKey(Schema.String.annotate({ description: 'Most likely religion' })),
  religionAlt: Schema.optionalKey(
    Schema.String.annotate({ description: 'Second best alternative : religion ' }),
  ),
  religionsTop: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'List countries (top 10)' })).annotate({
      description: 'List countries (top 10)',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)).annotate(
      {
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      },
    ),
  ),
  script: Schema.optionalKey(Schema.String),
}).annotate({ description: 'religious-coded names' })

export type PersonalNameReligionedOut = Schema.Schema.Type<typeof PersonalNameReligionedOutSchema>

export const BatchPersonalNameReligionedOutSchema = Schema.Struct({
  personalNames: Schema.optionalKey(
    Schema.Array(PersonalNameReligionedOutSchema).annotate({
      description: 'religious-coded names',
    }),
  ),
})

export type BatchPersonalNameReligionedOut = Schema.Schema.Type<
  typeof BatchPersonalNameReligionedOutSchema
>

export const PersonalNameSubdivisionInSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  subdivisionIso: Schema.optionalKey(Schema.String),
})

export type PersonalNameSubdivisionIn = Schema.Schema.Type<typeof PersonalNameSubdivisionInSchema>

export const BatchPersonalNameSubdivisionInSchema = Schema.Struct({
  facts: Schema.optionalKey(Schema.Array(FactInSchema)),
  personalNames: Schema.optionalKey(Schema.Array(PersonalNameSubdivisionInSchema)),
})

export type BatchPersonalNameSubdivisionIn = Schema.Schema.Type<
  typeof BatchPersonalNameSubdivisionInSchema
>

export const ProperNounCategorizedOutSchema = Schema.Struct({
  commonType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The most likely common name type' }),
  ),
  commonTypeAlt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Best alternative for : The most likely common name type',
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The input name' })),
  score: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)).annotate(
      {
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      },
    ),
  ),
  script: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Classified typed proper names' })

export type ProperNounCategorizedOut = Schema.Schema.Type<typeof ProperNounCategorizedOutSchema>

export const BatchProperNounCategorizedOutSchema = Schema.Struct({
  properNouns: Schema.optionalKey(
    Schema.Array(ProperNounCategorizedOutSchema).annotate({
      description: 'Classified typed proper names',
    }),
  ),
}).annotate({
  description:
    'Represents the output of inferring the common type (anthroponym, toponym, brand, etc.) from a list of proper names.',
})

export type BatchProperNounCategorizedOut = Schema.Schema.Type<
  typeof BatchProperNounCategorizedOutSchema
>

export const FeedbackLoopOutSchema = Schema.Struct({
  feedbackCredits: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of units recredited as per feedback loop successful classification',
      }),
  ),
})

export type FeedbackLoopOut = Schema.Schema.Type<typeof FeedbackLoopOutSchema>

export const RegionISOSchema = Schema.Struct({
  countryFIPS: Schema.optionalKey(Schema.String),
  countryISO2: Schema.optionalKey(Schema.String),
  countryISO3: Schema.optionalKey(Schema.String),
  countryName: Schema.optionalKey(Schema.String),
  countryNumCode: Schema.optionalKey(Schema.String),
  region: Schema.optionalKey(Schema.String),
  subregion: Schema.optionalKey(Schema.String),
  topregion: Schema.optionalKey(Schema.String),
}).annotate({ description: 'List of countries and regions' })

export type RegionISO = Schema.Schema.Type<typeof RegionISOSchema>

export const RegionOutSchema = Schema.Struct({
  countriesAndRegions: Schema.optionalKey(
    Schema.Array(RegionISOSchema).annotate({ description: 'List of countries and regions' }),
  ),
})

export type RegionOut = Schema.Schema.Type<typeof RegionOutSchema>

export const ApiKeySecurityScheme = {
  description: 'api_key required',
  in: 'header',
  name: 'X-API-KEY',
  type: 'apiKey',
}

export const getApi2JsonAnonymizeSourceAnonymizedTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source: Schema.String,
      anonymized: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      token: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(APIKeyOutSchema),
})

export const getApi2JsonApiKeyInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(APIKeyOutSchema),
})

export const getApi2JsonApiServicesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(APIServicesOutSchema),
})

export const getApi2JsonApiStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(APIClassifiersStatusOutSchema),
})

export const getApi2JsonApiUsageHandler = defineHandler({
  response: Schema.toStandardSchemaV1(APIPeriodUsageOutSchema),
})

export const getApi2JsonApiUsageHistoryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(APIUsageHistoryOutSchema),
})

export const getApi2JsonApiUsageHistoryAggregateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(APIUsageAggregatedOutSchema),
})

export const getApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFullHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ subDivisionIso31662: Schema.String, personalNameFull: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(PersonalNameCastegroupOutSchema),
  })

export const postApi2JsonCastegroupIndianFullBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchPersonalNameSubdivisionInSchema),
  response: Schema.toStandardSchemaV1(BatchPersonalNameCastegroupOutSchema),
})

export const getApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatinHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ chineseSurnameLatin: Schema.String, chineseGivenNameLatin: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(NameMatchCandidatesOutSchema),
  })

export const postApi2JsonChineseNameCandidatesBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchFirstLastNameInSchema),
  response: Schema.toStandardSchemaV1(BatchNameMatchCandidatesOutSchema),
})

export const postApi2JsonChineseNameCandidatesGenderBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchFirstLastNameGenderInSchema),
  response: Schema.toStandardSchemaV1(BatchNameMatchCandidatesOutSchema),
})

export const getApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGenderHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        chineseSurnameLatin: Schema.String,
        chineseGivenNameLatin: Schema.String,
        knownGender: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(NameMatchCandidatesOutSchema),
  })

export const getApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        chineseSurnameLatin: Schema.String,
        chineseGivenNameLatin: Schema.String,
        chineseName: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(NameMatchedOutSchema),
  })

export const postApi2JsonChineseNameMatchBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchMatchPersonalFirstLastNameInSchema),
  response: Schema.toStandardSchemaV1(BatchNameMatchedOutSchema),
})

export const getApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameToHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        countryIso2From: Schema.String,
        firstNameFrom: Schema.String,
        lastNameFrom: Schema.String,
        countryIso2To: Schema.String,
        firstNameTo: Schema.String,
        lastNameTo: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(CorridorOutSchema),
  })

export const postApi2JsonCorridorBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchCorridorInSchema),
  response: Schema.toStandardSchemaV1(BatchCorridorOutSchema),
})

export const getApi2JsonCountryPersonalNameFullHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ personalNameFull: Schema.String })),
  response: Schema.toStandardSchemaV1(PersonalNameGeoOutSchema),
})

export const postApi2JsonCountryBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchPersonalNameInSchema),
  response: Schema.toStandardSchemaV1(BatchPersonalNameGeoOutSchema),
})

export const getApi2JsonDiasporaCountryIso2FirstNameLastNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      countryIso2: Schema.String,
      firstName: Schema.String,
      lastName: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(FirstLastNameDiasporaedOutSchema),
})

export const postApi2JsonDiasporaBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchFirstLastNameGeoInSchema),
  response: Schema.toStandardSchemaV1(BatchFirstLastNameDiasporaedOutSchema),
})

export const getApi2JsonGenderFirstNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ firstName: Schema.String })),
  response: Schema.toStandardSchemaV1(FirstLastNameGenderedOutSchema),
})

export const getApi2JsonGenderFirstNameLastNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ firstName: Schema.String, lastName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(FirstLastNameGenderedOutSchema),
})

export const postApi2JsonGenderBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchFirstLastNameInSchema),
  response: Schema.toStandardSchemaV1(BatchFirstLastNameGenderedOutSchema),
})

export const getApi2JsonGenderChineseNameChineseNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ chineseName: Schema.String })),
  response: Schema.toStandardSchemaV1(PersonalNameGenderedOutSchema),
})

export const postApi2JsonGenderChineseNameBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchPersonalNameInSchema),
  response: Schema.toStandardSchemaV1(BatchPersonalNameGenderedOutSchema),
})

export const getApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatinHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ chineseSurnameLatin: Schema.String, chineseGivenNameLatin: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(FirstLastNameGenderedOutSchema),
  })

export const postApi2JsonGenderChineseNamePinyinBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchFirstLastNameInSchema),
  response: Schema.toStandardSchemaV1(BatchFirstLastNameGenderedOutSchema),
})

export const getApi2JsonGenderFullFullNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fullName: Schema.String })),
  response: Schema.toStandardSchemaV1(PersonalNameGenderedOutSchema),
})

export const postApi2JsonGenderFullBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchPersonalNameInSchema),
  response: Schema.toStandardSchemaV1(BatchPersonalNameGenderedOutSchema),
})

export const getApi2JsonGenderFullGeoFullNameCountryIso2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fullName: Schema.String, countryIso2: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PersonalNameGenderedOutSchema),
})

export const postApi2JsonGenderFullGeoBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchPersonalNameGeoInSchema),
  response: Schema.toStandardSchemaV1(BatchPersonalNameGenderedOutSchema),
})

export const getApi2JsonGenderGeoFirstNameLastNameCountryIso2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      firstName: Schema.String,
      lastName: Schema.String,
      countryIso2: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(FirstLastNameGenderedOutSchema),
})

export const postApi2JsonGenderGeoBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchFirstLastNameGeoInSchema),
  response: Schema.toStandardSchemaV1(BatchFirstLastNameGenderedOutSchema),
})

export const getApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ japaneseSurname: Schema.String, japaneseGivenName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(FirstLastNameGenderedOutSchema),
})

export const postApi2JsonGenderJapaneseNameBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchFirstLastNameInSchema),
  response: Schema.toStandardSchemaV1(BatchFirstLastNameGenderedOutSchema),
})

export const getApi2JsonGenderJapaneseNameFullJapaneseNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ japaneseName: Schema.String })),
  response: Schema.toStandardSchemaV1(PersonalNameGenderedOutSchema),
})

export const postApi2JsonGenderJapaneseNameFullBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchPersonalNameInSchema),
  response: Schema.toStandardSchemaV1(BatchPersonalNameGenderedOutSchema),
})

export const postApi2JsonJapaneseNameGenderKanjiCandidatesBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchFirstLastNameGenderInSchema),
  response: Schema.toStandardSchemaV1(BatchNameMatchCandidatesOutSchema),
})

export const getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ japaneseSurnameLatin: Schema.String, japaneseGivenNameLatin: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(NameMatchCandidatesOutSchema),
  })

export const getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGenderHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        japaneseSurnameLatin: Schema.String,
        japaneseGivenNameLatin: Schema.String,
        knownGender: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(NameMatchCandidatesOutSchema),
  })

export const postApi2JsonJapaneseNameKanjiCandidatesBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchFirstLastNameInSchema),
  response: Schema.toStandardSchemaV1(BatchNameMatchCandidatesOutSchema),
})

export const getApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanjiHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ japaneseSurnameKanji: Schema.String, japaneseGivenNameKanji: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(NameMatchCandidatesOutSchema),
  })

export const postApi2JsonJapaneseNameLatinCandidatesBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchFirstLastNameInSchema),
  response: Schema.toStandardSchemaV1(BatchNameMatchCandidatesOutSchema),
})

export const getApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        japaneseSurnameLatin: Schema.String,
        japaneseGivenNameLatin: Schema.String,
        japaneseName: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(NameMatchedOutSchema),
  })

export const postApi2JsonJapaneseNameMatchBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchMatchPersonalFirstLastNameInSchema),
  response: Schema.toStandardSchemaV1(BatchNameMatchedOutSchema),
})

export const getApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        japaneseSurnameLatin: Schema.String,
        japaneseGivenNameLatin: Schema.String,
        japaneseName: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(FeedbackLoopOutSchema),
  })

export const getApi2JsonLearnableSourceLearnableTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source: Schema.String,
      learnable: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      token: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(APIKeyOutSchema),
})

export const getApi2JsonNameTypeProperNounHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ properNoun: Schema.String })),
  response: Schema.toStandardSchemaV1(ProperNounCategorizedOutSchema),
})

export const postApi2JsonNameTypeBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchNameInSchema),
  response: Schema.toStandardSchemaV1(BatchProperNounCategorizedOutSchema),
})

export const getApi2JsonNameTypeGeoProperNounCountryIso2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ properNoun: Schema.String, countryIso2: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ProperNounCategorizedOutSchema),
})

export const postApi2JsonNameTypeGeoBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchNameGeoInSchema),
  response: Schema.toStandardSchemaV1(BatchProperNounCategorizedOutSchema),
})

export const getApi2JsonOriginFirstNameLastNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ firstName: Schema.String, lastName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(FirstLastNameOriginedOutSchema),
})

export const postApi2JsonOriginBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchFirstLastNameInSchema),
  response: Schema.toStandardSchemaV1(BatchFirstLastNameOriginedOutSchema),
})

export const getApi2JsonParseChineseNameChineseNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ chineseName: Schema.String })),
  response: Schema.toStandardSchemaV1(PersonalNameParsedOutSchema),
})

export const postApi2JsonParseChineseNameBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchPersonalNameInSchema),
  response: Schema.toStandardSchemaV1(BatchPersonalNameParsedOutSchema),
})

export const getApi2JsonParseJapaneseNameJapaneseNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ japaneseName: Schema.String })),
  response: Schema.toStandardSchemaV1(PersonalNameParsedOutSchema),
})

export const postApi2JsonParseJapaneseNameBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchPersonalNameInSchema),
  response: Schema.toStandardSchemaV1(BatchPersonalNameParsedOutSchema),
})

export const getApi2JsonParseNameNameFullHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ nameFull: Schema.String })),
  response: Schema.toStandardSchemaV1(PersonalNameParsedOutSchema),
})

export const getApi2JsonParseNameNameFullCountryIso2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ nameFull: Schema.String, countryIso2: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PersonalNameParsedOutSchema),
})

export const postApi2JsonParseNameBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchPersonalNameInSchema),
  response: Schema.toStandardSchemaV1(BatchPersonalNameParsedOutSchema),
})

export const postApi2JsonParseNameGeoBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchPersonalNameGeoInSchema),
  response: Schema.toStandardSchemaV1(BatchPersonalNameParsedOutSchema),
})

export const getApi2JsonPhoneCodeFirstNameLastNamePhoneNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      firstName: Schema.String,
      lastName: Schema.String,
      phoneNumber: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(FirstLastNamePhoneCodedOutSchema),
})

export const postApi2JsonPhoneCodeBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchFirstLastNamePhoneNumberInSchema),
  response: Schema.toStandardSchemaV1(BatchFirstLastNamePhoneCodedOutSchema),
})

export const getApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      firstName: Schema.String,
      lastName: Schema.String,
      phoneNumber: Schema.String,
      countryIso2: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(FirstLastNamePhoneCodedOutSchema),
})

export const postApi2JsonPhoneCodeGeoBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchFirstLastNamePhoneNumberGeoInSchema),
  response: Schema.toStandardSchemaV1(BatchFirstLastNamePhoneCodedOutSchema),
})

export const getApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2Handler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        firstName: Schema.String,
        lastName: Schema.String,
        phoneNumber: Schema.String,
        phoneNumberE164: Schema.String,
        countryIso2: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(FirstLastNamePhoneCodedOutSchema),
  })

export const getApi2JsonPinyinChineseNameChineseNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ chineseName: Schema.String })),
  response: Schema.toStandardSchemaV1(PersonalNameParsedOutSchema),
})

export const postApi2JsonPinyinChineseNameBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchPersonalNameInSchema),
  response: Schema.toStandardSchemaV1(BatchPersonalNameParsedOutSchema),
})

export const getApi2JsonRegionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(RegionOutSchema),
})

export const getApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFullHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        countryIso2: Schema.String,
        subDivisionIso31662: Schema.String,
        personalNameFull: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(PersonalNameReligionedOutSchema),
  })

export const postApi2JsonReligionFullBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchPersonalNameGeoSubdivisionInSchema),
  response: Schema.toStandardSchemaV1(BatchPersonalNameReligionedOutSchema),
})

export const getApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFullHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ subDivisionIso31662: Schema.String, personalNameFull: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(PersonalNameReligionedOutSchema),
  })

export const postApi2JsonReligionIndianFullBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchPersonalNameSubdivisionInSchema),
  response: Schema.toStandardSchemaV1(BatchPersonalNameReligionedOutSchema),
})

export const getApi2JsonSoftwareVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SoftwareVersionOutSchema),
})

export const getApi2JsonSubclassificationCountryIso2FirstNameLastNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      countryIso2: Schema.String,
      firstName: Schema.String,
      lastName: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(FirstLastNameGeoSubclassificationOutSchema),
})

export const postApi2JsonSubclassificationBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchFirstLastNameGeoInSchema),
  response: Schema.toStandardSchemaV1(BatchFirstLastNameGeoSubclassificationOutSchema),
})

export const getApi2JsonSubclassificationIndianFirstNameLastNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ firstName: Schema.String, lastName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(FirstLastNameGeoSubclassificationOutSchema),
})

export const postApi2JsonSubclassificationIndianBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchFirstLastNameGeoInSchema),
  response: Schema.toStandardSchemaV1(BatchFirstLastNameGeoSubclassificationOutSchema),
})

export const getApi2JsonTaxonomyClassesClassifierNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ classifierName: Schema.String })),
  response: Schema.toStandardSchemaV1(APIClassifierTaxonomyOutSchema),
})

export const getApi2JsonUsRaceEthnicityFirstNameLastNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ firstName: Schema.String, lastName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(FirstLastNameUSRaceEthnicityOutSchema),
})

export const postApi2JsonUsRaceEthnicityBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchFirstLastNameGeoInSchema),
  response: Schema.toStandardSchemaV1(BatchFirstLastNameUSRaceEthnicityOutSchema),
})

export const getApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5CodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ firstName: Schema.String, lastName: Schema.String, zip5Code: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(FirstLastNameUSRaceEthnicityOutSchema),
})

export const postApi2JsonUsZipRaceEthnicityBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchFirstLastNameGeoZippedInSchema),
  response: Schema.toStandardSchemaV1(BatchFirstLastNameUSRaceEthnicityOutSchema),
})
