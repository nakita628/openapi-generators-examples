import * as z from 'zod'

export const APIBillingPeriodUsageOutSchema = z
  .object({
    apiKey: z.string().meta({ description: 'User API Key.' }).exactOptional(),
    billingStatus: z
      .string()
      .meta({ description: 'Current period billing status ex OPEN.' })
      .exactOptional(),
    hardLimit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Current period hard limit (reaching the limit sends an email notification and blocks the API Key).',
      })
      .exactOptional(),
    periodEnded: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "Datetime when the the plan's current period endend." })
      .exactOptional(),
    periodStarted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "Datetime when the the plan's current period started." })
      .exactOptional(),
    softLimit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Current period soft limit (reaching the limit sends an email notification).',
      })
      .exactOptional(),
    stripeCurrentPeriodEnd: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "Datetime when the the plan's current period endend (in Stripe). Internal and Stripe periodicity should ~coincide.",
      })
      .exactOptional(),
    stripeCurrentPeriodStart: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "Datetime when the the plan's current period started (in Stripe). Internal and Stripe periodicity should ~coincide.",
      })
      .exactOptional(),
    subscriptionStarted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Datetime when the user subscribed to the plan.' })
      .exactOptional(),
    usage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Current period usage in units (NB some API endpoints use more than one unit).',
      })
      .exactOptional(),
  })
  .meta({ description: 'The current billing period.' })
  .meta({ ref: 'APIBillingPeriodUsageOut' })

export type APIBillingPeriodUsageOut = z.infer<typeof APIBillingPeriodUsageOutSchema>

export const APIClassifierOutSchema = z
  .object({
    classifierName: z.string().meta({ description: 'The classifier name' }).exactOptional(),
    learning: z
      .boolean()
      .meta({ description: 'True if the classifier is learning' })
      .exactOptional(),
    probabilityCalibrated: z
      .boolean()
      .meta({
        description:
          'True if the classifier has finished the initial learning and calibrated probabilities (meanwhile, during initial learning, probabilities will be equal to -1)',
      })
      .exactOptional(),
    serving: z
      .boolean()
      .meta({
        description:
          'True if the classifier is serving requests (has reached minimal learning, is not shutting down)',
      })
      .exactOptional(),
    shuttingDown: z
      .boolean()
      .meta({ description: 'True if the classifier is shutting down' })
      .exactOptional(),
  })
  .meta({ description: 'The list of classifiers and versions.' })
  .meta({ ref: 'APIClassifierOut' })

export type APIClassifierOut = z.infer<typeof APIClassifierOutSchema>

export const APIClassifierTaxonomyOutSchema = z
  .object({
    classifierName: z
      .string()
      .meta({
        description:
          'Name of the classifier as per apiStatus (corresponds also to the name of the service in apiServices)',
      })
      .exactOptional(),
    classifyingScripts: z
      .array(
        z.string().meta({ description: 'The scripts / alphabets this classifiers classifies to' }),
      )
      .meta({ description: 'The scripts / alphabets this classifiers classifies to' })
      .exactOptional(),
    taxonomyClasses: z
      .array(z.string().meta({ description: 'The taxonomy classes this classifier classifies to' }))
      .meta({ description: 'The taxonomy classes this classifier classifies to' })
      .exactOptional(),
  })
  .meta({ ref: 'APIClassifierTaxonomyOut' })

export type APIClassifierTaxonomyOut = z.infer<typeof APIClassifierTaxonomyOutSchema>

export const SoftwareVersionOutSchema = z
  .object({
    softwareNameAndVersion: z
      .string()
      .meta({ description: 'The software version' })
      .exactOptional(),
    softwareVersion: z
      .array(z.int32().meta({ description: 'The software version major minor build' }))
      .meta({ description: 'The software version major minor build' })
      .exactOptional(),
  })
  .meta({ description: 'The software version.' })
  .meta({ ref: 'SoftwareVersionOut' })

export type SoftwareVersionOut = z.infer<typeof SoftwareVersionOutSchema>

export const APIClassifiersStatusOutSchema = z
  .object({
    classifiers: z
      .array(APIClassifierOutSchema)
      .meta({ description: 'The list of classifiers and versions.' })
      .exactOptional(),
    softwareVersion: SoftwareVersionOutSchema.exactOptional(),
  })
  .meta({ ref: 'APIClassifiersStatusOut' })

export type APIClassifiersStatusOut = z.infer<typeof APIClassifiersStatusOutSchema>

export const APIKeyOutSchema = z
  .object({
    admin: z.boolean().meta({ description: 'The API Key has admin role.' }).exactOptional(),
    anonymized: z
      .boolean()
      .meta({
        description:
          "The API Key is anonymized (using SHA-252 digest for logging). Set learnable=false and anonymized=true for highest privacy (ie. to forget data as it's processed).",
      })
      .exactOptional(),
    apiKey: z.string().meta({ description: 'The user API Key.' }).exactOptional(),
    corporate: z
      .boolean()
      .meta({
        description:
          'The API Key has role corporate (ex SWIFT payments instead of Stripe payments).',
      })
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'The API Key is temporarily or permanently disabled.' })
      .exactOptional(),
    learnable: z
      .boolean()
      .meta({
        description:
          "The API Key is learnable (without assuming truthfulness) for machine learning. Set learnable=false and anonymized=true for highest privacy (ie. to forget data as it's processed).",
      })
      .exactOptional(),
    partner: z.boolean().meta({ description: 'The API Key has partner role.' }).exactOptional(),
    striped: z
      .boolean()
      .meta({ description: 'The API Key is associated to a valid Stripe account.' })
      .exactOptional(),
    userId: z.string().meta({ description: 'The user identifier.' }).exactOptional(),
    vetted: z
      .boolean()
      .meta({ description: 'The API Key is vetted (assumed truthful) for machine learning.' })
      .exactOptional(),
  })
  .meta({ ref: 'APIKeyOut' })

export type APIKeyOut = z.infer<typeof APIKeyOutSchema>

export const APICounterV2OutSchema = z
  .object({
    apiKey: APIKeyOutSchema.exactOptional(),
    apiService: z
      .string()
      .meta({ description: 'The apiService corresponds to the classifier name.' })
      .exactOptional(),
    createdDateTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The create datetime of the counter.' })
      .exactOptional(),
    hostAddress: z.string().meta({ description: 'The processing hostAddress.' }).exactOptional(),
    lastFlushedDateTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The flush datetime of the counter.' })
      .exactOptional(),
    lastUsedDateTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The last usage datetime of the counter.' })
      .exactOptional(),
    serviceFeaturesUsage: z
      .record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Usage of special features, such as Chinese, Japanese.' }),
      )
      .meta({ description: 'Usage of special features, such as Chinese, Japanese.' })
      .exactOptional(),
    totalUsage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The usage of the counter.' })
      .exactOptional(),
  })
  .meta({ description: 'Detailed usage as reported by the deduplicating API counter.' })
  .meta({ ref: 'APICounterV2Out' })

export type APICounterV2Out = z.infer<typeof APICounterV2OutSchema>

export const APIPlanSubscriptionOutSchema = z
  .object({
    apiKey: z.string().meta({ description: 'User API Key.' }).exactOptional(),
    currency: z.string().meta({ description: 'Current plan Currency for prices.' }).exactOptional(),
    currencyFactor: z
      .number()
      .meta({ description: 'For USD, GBP, EUR - the factor is 1.' })
      .exactOptional(),
    planBaseFeesKey: z
      .string()
      .meta({ description: 'Current plan key (as in Stripe product).' })
      .exactOptional(),
    planEnded: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Datetime when the user ended the plan.' })
      .exactOptional(),
    planName: z.string().meta({ description: 'Current plan name.' }).exactOptional(),
    planQuota: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Current plan quota in quantity of units (NB: some API use several units per name).',
      })
      .exactOptional(),
    planStarted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Datetime when the user subscribed to the current plan.' })
      .exactOptional(),
    planStatus: z.string().meta({ description: 'Plan status.' }).exactOptional(),
    price: z
      .number()
      .meta({
        description:
          'Current plan price for overages expressed in Currency (extra price per unit above the free quota).',
      })
      .exactOptional(),
    priceOverage: z
      .number()
      .meta({
        description:
          'Current plan price for overages expressed in Currency (extra price per unit above the free quota).',
      })
      .exactOptional(),
    priceOverageUSD: z
      .number()
      .meta({
        description:
          'Current plan price for overages expressed in USD (extra price per unit above the free quota).',
      })
      .exactOptional(),
    priceUSD: z
      .number()
      .meta({ description: 'Current plan monthly price expressed in USD (includes a free quota).' })
      .exactOptional(),
    priorPlanStarted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Datetime when the user subscribed to the prior plan.' })
      .exactOptional(),
    stripeCustomerId: z
      .string()
      .meta({ description: 'Stripe customer identifier.' })
      .exactOptional(),
    stripeStatus: z.string().meta({ description: 'Stripe status ex active.' }).exactOptional(),
    stripeSubscription: z
      .string()
      .meta({ description: 'Stripe subscription identifier.' })
      .exactOptional(),
    taxRate: z.number().meta({ description: 'Applicable tax rate for the plan.' }).exactOptional(),
    userId: z.string().meta({ description: 'Internal user identifier.' }).exactOptional(),
  })
  .meta({ description: 'The API Plan governing the subscription.' })
  .meta({ ref: 'APIPlanSubscriptionOut' })

export type APIPlanSubscriptionOut = z.infer<typeof APIPlanSubscriptionOutSchema>

export const APIPeriodUsageOutSchema = z
  .object({
    billingPeriod: APIBillingPeriodUsageOutSchema.exactOptional(),
    overageCurrency: z
      .string()
      .meta({ description: 'Currency of the overage amount.' })
      .exactOptional(),
    overageExclTax: z
      .number()
      .meta({ description: 'Overage amount including any tax.' })
      .exactOptional(),
    overageInclTax: z
      .number()
      .meta({ description: 'Overage amount including tax (if applicable).' })
      .exactOptional(),
    overageQuantity: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Quantity above monthly quota of the current subscritpion, in units.' })
      .exactOptional(),
    subscription: APIPlanSubscriptionOutSchema.exactOptional(),
  })
  .meta({ ref: 'APIPeriodUsageOut' })

export type APIPeriodUsageOut = z.infer<typeof APIPeriodUsageOutSchema>

export const APIServiceOutSchema = z
  .object({
    costInUnits: z
      .int32()
      .meta({
        description:
          'Indicates how many units per call this service costs (ex. the number of units per name)',
      })
      .exactOptional(),
    serviceGroup: z
      .string()
      .meta({
        description:
          'Groups together classifiers providing a similar service (ex. gender groups personalname_gender and personalfullname_gender)',
      })
      .exactOptional(),
    serviceName: z
      .string()
      .meta({
        description:
          'A service name corresponds to classifier name in apiStatus (ex. personalname_gender or personalfullname_gender)',
      })
      .exactOptional(),
  })
  .meta({ description: 'List of API Services' })
  .meta({ ref: 'APIServiceOut' })

export type APIServiceOut = z.infer<typeof APIServiceOutSchema>

export const APIServicesOutSchema = z
  .object({
    apiServices: z
      .array(APIServiceOutSchema)
      .meta({ description: 'List of API Services' })
      .exactOptional(),
  })
  .meta({ ref: 'APIServicesOut' })

export type APIServicesOut = z.infer<typeof APIServicesOutSchema>

export const APIUsageAggregatedOutSchema = z
  .object({
    colHeaders: z
      .array(z.string().meta({ description: 'apiServices as column headers ' }))
      .meta({ description: 'apiServices as column headers ' })
      .exactOptional(),
    data: z
      .array(
        z
          .array(
            z
              .int32()
              .meta({
                description: 'Data points : usage per DAY, WEEK or MONTH and per apiService',
              }),
          )
          .meta({ description: 'Data points : usage per DAY, WEEK or MONTH and per apiService' }),
      )
      .meta({ description: 'Data points : usage per DAY, WEEK or MONTH and per apiService' })
      .exactOptional(),
    historyTruncated: z
      .boolean()
      .meta({ description: 'If the history was truncaded due to data limit' })
      .exactOptional(),
    periodEnd: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'End datetime of the reporting period' })
      .exactOptional(),
    periodStart: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Start datetime of the reporting period' })
      .exactOptional(),
    rowHeaders: z
      .array(z.string().meta({ description: 'dates as row headers ' }))
      .meta({ description: 'dates as row headers ' })
      .exactOptional(),
    timeUnit: z
      .string()
      .meta({ description: 'Time unit is DAY, WEEK or MONTH depending on prior usage' })
      .exactOptional(),
    totalUsage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total usage in the current period' })
      .exactOptional(),
  })
  .meta({ ref: 'APIUsageAggregatedOut' })

export type APIUsageAggregatedOut = z.infer<typeof APIUsageAggregatedOutSchema>

export const APIUsageHistoryOutSchema = z
  .object({
    detailedUsage: z
      .array(APICounterV2OutSchema)
      .meta({ description: 'Detailed usage as reported by the deduplicating API counter.' })
      .exactOptional(),
  })
  .meta({ ref: 'APIUsageHistoryOut' })

export type APIUsageHistoryOut = z.infer<typeof APIUsageHistoryOutSchema>

export const FirstLastNameGeoInSchema = z
  .object({
    countryIso2: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    id: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
  })
  .meta({ ref: 'FirstLastNameGeoIn' })

export type FirstLastNameGeoIn = z.infer<typeof FirstLastNameGeoInSchema>

export const CorridorInSchema = z
  .object({
    firstLastNameGeoFrom: FirstLastNameGeoInSchema.exactOptional(),
    firstLastNameGeoTo: FirstLastNameGeoInSchema.exactOptional(),
    id: z.string().exactOptional(),
  })
  .meta({
    description:
      'Represent any transnational interaction between names (ex. remittance, communication, cross-border investment, airline travel',
  })
  .meta({ ref: 'CorridorIn' })

export type CorridorIn = z.infer<typeof CorridorInSchema>

export const FactInSchema = z
  .object({ id: z.string().exactOptional(), name: z.string().exactOptional() })
  .meta({ ref: 'FactIn' })

export type FactIn = z.infer<typeof FactInSchema>

export const BatchCorridorInSchema = z
  .object({
    corridorFromTo: z.array(CorridorInSchema).exactOptional(),
    facts: z.array(FactInSchema).exactOptional(),
  })
  .meta({ ref: 'BatchCorridorIn' })

export type BatchCorridorIn = z.infer<typeof BatchCorridorInSchema>

export const FirstLastNameDiasporaedOutSchema = z
  .object({
    countryIso2: z
      .string()
      .meta({ description: 'From input data, the countryIso2 of geographic context (US,CA etc.)' })
      .exactOptional(),
    ethnicitiesTop: z
      .array(z.string().meta({ description: 'List most likely ethnicities (top 10)' }))
      .meta({ description: 'List most likely ethnicities (top 10)' })
      .exactOptional(),
    ethnicity: z
      .string()
      .meta({ description: 'The most likely ethnicity', examples: ['Chinese'] })
      .exactOptional(),
    ethnicityAlt: z
      .string()
      .meta({ description: 'The second best alternative ethnicity', examples: ['Japanese'] })
      .exactOptional(),
    firstName: z
      .string()
      .meta({ description: 'The first name (also known as given name)' })
      .exactOptional(),
    id: z.string().exactOptional(),
    lastName: z
      .string()
      .meta({ description: 'The last name (also known as family name, or surname)' })
      .exactOptional(),
    lifted: z
      .boolean()
      .meta({
        description:
          'Indicates if the output ethnicity is based on machine learning only, or further lifted as a known fact by a country-specific rule. Let us know if you believe ethnicity is incorrect on a specific case where lifted is true.',
      })
      .exactOptional(),
    probabilityAltCalibrated: z
      .number()
      .min(-1)
      .max(1)
      .meta({
        description:
          'The calibrated probability for ethnicity OR ethnicityAlt to have been guessed correctly. -1 = still calibrating. ',
      })
      .exactOptional(),
    probabilityCalibrated: z
      .number()
      .min(-1)
      .max(1)
      .meta({
        description:
          'The calibrated probability for ethnicity to have been guessed correctly. -1 = still calibrating. ',
      })
      .exactOptional(),
    score: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description:
          'Compatibility to NamSor_v1 Diaspora score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      })
      .exactOptional(),
    script: z.string().exactOptional(),
  })
  .meta({
    description:
      'Represents the output of inferring the LIKELY ethnicity from a personal name, given an country of residence.',
  })
  .meta({ ref: 'FirstLastNameDiasporaedOut' })

export type FirstLastNameDiasporaedOut = z.infer<typeof FirstLastNameDiasporaedOutSchema>

export const FirstLastNameGenderedOutSchema = z
  .object({
    firstName: z
      .string()
      .meta({ description: 'The first name (also known as given name)' })
      .exactOptional(),
    genderScale: z
      .number()
      .min(-1)
      .max(1)
      .meta({ description: 'Compatibility to NamSor_v1 Gender Scale M[-1..U..+1]F value.' })
      .exactOptional(),
    id: z.string().exactOptional(),
    lastName: z
      .string()
      .meta({ description: 'The last name (also known as family name, or surname)' })
      .exactOptional(),
    likelyGender: z
      .enum(['male', 'female', 'unknown'])
      .meta({ description: 'Most likely gender' })
      .exactOptional(),
    probabilityCalibrated: z
      .number()
      .min(-1)
      .max(1)
      .meta({
        description:
          'The calibrated probability for inferred gender to have been guessed correctly. -1 = still calibrating. ',
      })
      .exactOptional(),
    score: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description:
          'Compatibility to NamSor_v1 Gender score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      })
      .exactOptional(),
    script: z.string().exactOptional(),
  })
  .meta({
    description: 'Represents the output of inferring the LIKELY gender from a personal name.',
  })
  .meta({ ref: 'FirstLastNameGenderedOut' })

export type FirstLastNameGenderedOut = z.infer<typeof FirstLastNameGenderedOutSchema>

export const FirstLastNameOriginedOutSchema = z
  .object({
    countriesOriginTop: z
      .array(z.string().meta({ description: 'List countries of Origin (top 10)' }))
      .meta({ description: 'List countries of Origin (top 10)' })
      .exactOptional(),
    countryOrigin: z
      .string()
      .meta({ description: 'Most likely country of Origin' })
      .exactOptional(),
    countryOriginAlt: z
      .string()
      .meta({ description: 'Second best alternative : country of Origin' })
      .exactOptional(),
    firstName: z
      .string()
      .meta({ description: 'The first name (also known as given name)' })
      .exactOptional(),
    id: z.string().exactOptional(),
    lastName: z
      .string()
      .meta({ description: 'The last name (also known as family name, or surname)' })
      .exactOptional(),
    probabilityAltCalibrated: z
      .number()
      .min(-1)
      .max(1)
      .meta({
        description:
          'The calibrated probability for countryOrigin OR countryOriginAlt to have been guessed correctly. -1 = still calibrating. ',
      })
      .exactOptional(),
    probabilityCalibrated: z
      .number()
      .min(-1)
      .max(1)
      .meta({
        description:
          'The calibrated probability for countryOrigin to have been guessed correctly. -1 = still calibrating. ',
      })
      .exactOptional(),
    regionOrigin: z
      .string()
      .meta({ description: 'Most likely region of Origin (based on countryOrigin ISO2 code)' })
      .exactOptional(),
    score: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description:
          'Compatibility to NamSor_v1 Origin score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      })
      .exactOptional(),
    script: z.string().exactOptional(),
    subRegionOrigin: z
      .string()
      .meta({ description: 'Most likely sub region of Origin (based on countryOrigin ISO2 code)' })
      .exactOptional(),
    topRegionOrigin: z
      .string()
      .meta({ description: 'Most likely top region of Origin (based on countryOrigin ISO2 code)' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output of inferring the LIKELY country of Origin from a personal name.',
  })
  .meta({ ref: 'FirstLastNameOriginedOut' })

export type FirstLastNameOriginedOut = z.infer<typeof FirstLastNameOriginedOutSchema>

export const CorridorOutSchema = z
  .object({
    FirstLastNameDiasporaedOut: FirstLastNameDiasporaedOutSchema.exactOptional(),
    FirstLastNameGenderedOut: FirstLastNameGenderedOutSchema.exactOptional(),
    FirstLastNameOriginedOut: FirstLastNameOriginedOutSchema.exactOptional(),
    id: z.string().exactOptional(),
    script: z.string().exactOptional(),
  })
  .meta({
    description:
      'Represent multiple classifications for corridor sender and receiver (gender, country, origin, diaspora)',
  })
  .meta({ ref: 'CorridorOut' })

export type CorridorOut = z.infer<typeof CorridorOutSchema>

export const BatchCorridorOutSchema = z
  .object({
    corridorFromTo: z
      .array(CorridorOutSchema)
      .meta({ description: 'Classified corridors' })
      .exactOptional(),
  })
  .meta({ ref: 'BatchCorridorOut' })

export type BatchCorridorOut = z.infer<typeof BatchCorridorOutSchema>

export const BatchFirstLastNameDiasporaedOutSchema = z
  .object({
    personalNames: z
      .array(FirstLastNameDiasporaedOutSchema)
      .meta({ description: 'Classified diaspora names' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output of inferring the LIKELY ethnicity from a personal name, given an country of residence.',
  })
  .meta({ ref: 'BatchFirstLastNameDiasporaedOut' })

export type BatchFirstLastNameDiasporaedOut = z.infer<typeof BatchFirstLastNameDiasporaedOutSchema>

export const FirstLastNameGenderInSchema = z
  .object({
    firstName: z.string().exactOptional(),
    gender: z.string().meta({ description: 'The known gender of the name' }).exactOptional(),
    id: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
  })
  .meta({ ref: 'FirstLastNameGenderIn' })

export type FirstLastNameGenderIn = z.infer<typeof FirstLastNameGenderInSchema>

export const BatchFirstLastNameGenderInSchema = z
  .object({
    facts: z.array(FactInSchema).exactOptional(),
    personalNames: z.array(FirstLastNameGenderInSchema).exactOptional(),
  })
  .meta({ ref: 'BatchFirstLastNameGenderIn' })

export type BatchFirstLastNameGenderIn = z.infer<typeof BatchFirstLastNameGenderInSchema>

export const BatchFirstLastNameGenderedOutSchema = z
  .object({
    personalNames: z
      .array(FirstLastNameGenderedOutSchema)
      .meta({ description: 'Classified genderized names' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output of inferring the LIKELY gender from a list of personal names.',
  })
  .meta({ ref: 'BatchFirstLastNameGenderedOut' })

export type BatchFirstLastNameGenderedOut = z.infer<typeof BatchFirstLastNameGenderedOutSchema>

export const BatchFirstLastNameGeoInSchema = z
  .object({
    facts: z.array(FactInSchema).exactOptional(),
    personalNames: z.array(FirstLastNameGeoInSchema).exactOptional(),
  })
  .meta({ ref: 'BatchFirstLastNameGeoIn' })

export type BatchFirstLastNameGeoIn = z.infer<typeof BatchFirstLastNameGeoInSchema>

export const FirstLastNameGeoSubclassificationOutSchema = z
  .object({
    countryIso2: z.string().meta({ description: 'The input country ISO2 code' }).exactOptional(),
    firstName: z
      .string()
      .meta({ description: 'The first name (also known as given name)' })
      .exactOptional(),
    id: z.string().exactOptional(),
    lastName: z
      .string()
      .meta({ description: 'The last name (also known as family name, or surname)' })
      .exactOptional(),
    probabilityAltCalibrated: z
      .number()
      .min(-1)
      .max(1)
      .meta({
        description:
          'The calibrated probability for subclassification OR subclassificationAlt to have been guessed correctly. -1 = still calibrating. ',
      })
      .exactOptional(),
    probabilityCalibrated: z
      .number()
      .min(-1)
      .max(1)
      .meta({
        description:
          'The calibrated probability for subclassification to have been guessed correctly. -1 = still calibrating. ',
      })
      .exactOptional(),
    score: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description:
          'Compatibility to NamSor_v1 Origin score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      })
      .exactOptional(),
    script: z.string().exactOptional(),
    subClassification: z
      .string()
      .meta({ description: 'Most likely subclassification ISO_3166-2 code' })
      .exactOptional(),
    subClassificationAlt: z
      .string()
      .meta({ description: 'Second best alternative : subclassification ISO_3166-2 code' })
      .exactOptional(),
    subclassificationTop: z
      .array(z.string().meta({ description: 'List subclassification ISO_3166-2 codes (top 10)' }))
      .meta({ description: 'List subclassification ISO_3166-2 codes (top 10)' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the geographic name origin at a country subclassification level (usually regional or state level).',
  })
  .meta({ ref: 'FirstLastNameGeoSubclassificationOut' })

export type FirstLastNameGeoSubclassificationOut = z.infer<
  typeof FirstLastNameGeoSubclassificationOutSchema
>

export const BatchFirstLastNameGeoSubclassificationOutSchema = z
  .object({
    personalNames: z
      .array(FirstLastNameGeoSubclassificationOutSchema)
      .meta({ description: 'Classified names at sub country level (region or state)' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output of inferring the LIKELY country subclassification (regional names).',
  })
  .meta({ ref: 'BatchFirstLastNameGeoSubclassificationOut' })

export type BatchFirstLastNameGeoSubclassificationOut = z.infer<
  typeof BatchFirstLastNameGeoSubclassificationOutSchema
>

export const FirstLastNameGeoZippedInSchema = z
  .object({
    countryIso2: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    id: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    zipCode: z.string().exactOptional(),
  })
  .meta({ ref: 'FirstLastNameGeoZippedIn' })

export type FirstLastNameGeoZippedIn = z.infer<typeof FirstLastNameGeoZippedInSchema>

export const BatchFirstLastNameGeoZippedInSchema = z
  .object({
    facts: z.array(FactInSchema).exactOptional(),
    personalNames: z.array(FirstLastNameGeoZippedInSchema).exactOptional(),
  })
  .meta({ ref: 'BatchFirstLastNameGeoZippedIn' })

export type BatchFirstLastNameGeoZippedIn = z.infer<typeof BatchFirstLastNameGeoZippedInSchema>

export const FirstLastNameInSchema = z
  .object({
    firstName: z.string().exactOptional(),
    id: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
  })
  .meta({ ref: 'FirstLastNameIn' })

export type FirstLastNameIn = z.infer<typeof FirstLastNameInSchema>

export const BatchFirstLastNameInSchema = z
  .object({
    facts: z.array(FactInSchema).exactOptional(),
    personalNames: z.array(FirstLastNameInSchema).exactOptional(),
  })
  .meta({ ref: 'BatchFirstLastNameIn' })

export type BatchFirstLastNameIn = z.infer<typeof BatchFirstLastNameInSchema>

export const BatchFirstLastNameOriginedOutSchema = z
  .object({
    personalNames: z
      .array(FirstLastNameOriginedOutSchema)
      .meta({ description: 'Classified origined names' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output of inferring the LIKELY origin from a list of personal names.',
  })
  .meta({ ref: 'BatchFirstLastNameOriginedOut' })

export type BatchFirstLastNameOriginedOut = z.infer<typeof BatchFirstLastNameOriginedOutSchema>

export const FirstLastNamePhoneCodedOutSchema = z
  .object({
    countryIso2: z.string().exactOptional(),
    firstName: z
      .string()
      .meta({ description: 'The first name (also known as given name)' })
      .exactOptional(),
    id: z.string().exactOptional(),
    internationalPhoneNumberVerified: z
      .string()
      .meta({ description: 'The normalized phone number, verified using libphonenumber.' })
      .exactOptional(),
    lastName: z
      .string()
      .meta({ description: 'The last name (also known as family name, or surname)' })
      .exactOptional(),
    originCountryIso2: z
      .string()
      .meta({ description: 'The likely country of origin of the name.' })
      .exactOptional(),
    originCountryIso2Alt: z
      .string()
      .meta({ description: 'The best alternative country of origin of the name.' })
      .exactOptional(),
    phoneCountryCode: z
      .int32()
      .meta({
        description: 'The phone country code of the phone number, verified using libphonenumber.',
      })
      .exactOptional(),
    phoneCountryCodeAlt: z
      .int32()
      .meta({ description: 'The best alternative phone country code of the phone number.' })
      .exactOptional(),
    phoneCountryIso2: z
      .string()
      .meta({ description: 'The likely country of the phone number.' })
      .exactOptional(),
    phoneCountryIso2Alt: z
      .string()
      .meta({ description: 'The best alternative country of the phone number.' })
      .exactOptional(),
    phoneCountryIso2Verified: z
      .string()
      .meta({ description: 'The phone ISO2 country code, verified using libphonenumber.' })
      .exactOptional(),
    phoneNumber: z.string().meta({ description: 'The input phone number.' }).exactOptional(),
    score: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      })
      .exactOptional(),
    script: z.string().exactOptional(),
    verified: z
      .boolean()
      .meta({
        description:
          'Indicates if the phone number could be positively verified using libphonenumber.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output of inferring the LIKELY country and phone code from a personal name and phone number.',
  })
  .meta({ ref: 'FirstLastNamePhoneCodedOut' })

export type FirstLastNamePhoneCodedOut = z.infer<typeof FirstLastNamePhoneCodedOutSchema>

export const BatchFirstLastNamePhoneCodedOutSchema = z
  .object({
    personalNamesWithPhoneNumbers: z
      .array(FirstLastNamePhoneCodedOutSchema)
      .meta({ description: 'Classified phone-coded names' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output of inferring the LIKELY country and phone code of personal names+phones.',
  })
  .meta({ ref: 'BatchFirstLastNamePhoneCodedOut' })

export type BatchFirstLastNamePhoneCodedOut = z.infer<typeof BatchFirstLastNamePhoneCodedOutSchema>

export const FirstLastNamePhoneNumberGeoInSchema = z
  .object({
    countryIso2: z.string().exactOptional(),
    countryIso2Alt: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    id: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    phoneNumber: z.string().exactOptional(),
  })
  .meta({ ref: 'FirstLastNamePhoneNumberGeoIn' })

export type FirstLastNamePhoneNumberGeoIn = z.infer<typeof FirstLastNamePhoneNumberGeoInSchema>

export const BatchFirstLastNamePhoneNumberGeoInSchema = z
  .object({
    facts: z.array(FactInSchema).exactOptional(),
    personalNamesWithPhoneNumbers: z.array(FirstLastNamePhoneNumberGeoInSchema).exactOptional(),
  })
  .meta({ ref: 'BatchFirstLastNamePhoneNumberGeoIn' })

export type BatchFirstLastNamePhoneNumberGeoIn = z.infer<
  typeof BatchFirstLastNamePhoneNumberGeoInSchema
>

export const FirstLastNamePhoneNumberInSchema = z
  .object({
    firstName: z.string().exactOptional(),
    id: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    phoneNumber: z.string().exactOptional(),
  })
  .meta({ ref: 'FirstLastNamePhoneNumberIn' })

export type FirstLastNamePhoneNumberIn = z.infer<typeof FirstLastNamePhoneNumberInSchema>

export const BatchFirstLastNamePhoneNumberInSchema = z
  .object({
    facts: z.array(FactInSchema).exactOptional(),
    personalNamesWithPhoneNumbers: z.array(FirstLastNamePhoneNumberInSchema).exactOptional(),
  })
  .meta({ ref: 'BatchFirstLastNamePhoneNumberIn' })

export type BatchFirstLastNamePhoneNumberIn = z.infer<typeof BatchFirstLastNamePhoneNumberInSchema>

export const FirstLastNameUSRaceEthnicityOutSchema = z
  .object({
    firstName: z
      .string()
      .meta({ description: 'The first name (also known as given name)' })
      .exactOptional(),
    id: z.string().exactOptional(),
    lastName: z
      .string()
      .meta({ description: 'The last name (also known as family name, or surname)' })
      .exactOptional(),
    probabilityAltCalibrated: z
      .number()
      .min(-1)
      .max(1)
      .meta({
        description:
          'The calibrated probability for raceEthnicity OR raceEthnicityAlt to have been guessed correctly. -1 = still calibrating. ',
      })
      .exactOptional(),
    probabilityCalibrated: z
      .number()
      .min(-1)
      .max(1)
      .meta({
        description:
          'The calibrated probability for raceEthnicity to have been guessed correctly. -1 = still calibrating. ',
      })
      .exactOptional(),
    raceEthnicitiesTop: z
      .array(z.string().meta({ description: "List 'race'/ethnicities" }))
      .meta({ description: "List 'race'/ethnicities" })
      .exactOptional(),
    raceEthnicity: z
      .enum(['W_NL', 'HL', 'A', 'B_NL', 'AI_AN', 'PI'])
      .meta({ description: "Most likely US 'race'/ethnicity" })
      .exactOptional(),
    raceEthnicityAlt: z
      .enum(['W_NL', 'HL', 'A', 'B_NL', 'AI_AN', 'PI'])
      .meta({ description: "Second most likely US 'race'/ethnicity" })
      .exactOptional(),
    score: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      })
      .exactOptional(),
    script: z.string().exactOptional(),
  })
  .meta({
    description:
      "Represents the output of inferring the LIKELY US 'race/ethnicity' from a personal name, given US country of residence and (optionally) a ZIP5 code.",
  })
  .meta({ ref: 'FirstLastNameUSRaceEthnicityOut' })

export type FirstLastNameUSRaceEthnicityOut = z.infer<typeof FirstLastNameUSRaceEthnicityOutSchema>

export const BatchFirstLastNameUSRaceEthnicityOutSchema = z
  .object({
    personalNames: z
      .array(FirstLastNameUSRaceEthnicityOutSchema)
      .meta({ description: "Classified US 'race'/ethnicized names" })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents the output of inferring the LIKELY US 'race/ethnicity' from a personal name, given US country of residence and (optionally) a ZIP5 code.",
  })
  .meta({ ref: 'BatchFirstLastNameUSRaceEthnicityOut' })

export type BatchFirstLastNameUSRaceEthnicityOut = z.infer<
  typeof BatchFirstLastNameUSRaceEthnicityOutSchema
>

export const PersonalNameInSchema = z
  .object({ id: z.string().exactOptional(), name: z.string().exactOptional() })
  .meta({ ref: 'PersonalNameIn' })

export type PersonalNameIn = z.infer<typeof PersonalNameInSchema>

export const MatchPersonalFirstLastNameInSchema = z
  .object({
    id: z.string().exactOptional(),
    name1: FirstLastNameInSchema.exactOptional(),
    name2: PersonalNameInSchema.exactOptional(),
  })
  .meta({ ref: 'MatchPersonalFirstLastNameIn' })

export type MatchPersonalFirstLastNameIn = z.infer<typeof MatchPersonalFirstLastNameInSchema>

export const BatchMatchPersonalFirstLastNameInSchema = z
  .object({
    facts: z.array(FactInSchema).exactOptional(),
    personalNames: z.array(MatchPersonalFirstLastNameInSchema).exactOptional(),
  })
  .meta({ ref: 'BatchMatchPersonalFirstLastNameIn' })

export type BatchMatchPersonalFirstLastNameIn = z.infer<
  typeof BatchMatchPersonalFirstLastNameInSchema
>

export const NameGeoInSchema = z
  .object({
    countryIso2: z.string().exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'NameGeoIn' })

export type NameGeoIn = z.infer<typeof NameGeoInSchema>

export const BatchNameGeoInSchema = z
  .object({
    facts: z.array(FactInSchema).exactOptional(),
    properNouns: z.array(NameGeoInSchema).exactOptional(),
  })
  .meta({ ref: 'BatchNameGeoIn' })

export type BatchNameGeoIn = z.infer<typeof BatchNameGeoInSchema>

export const NameInSchema = z
  .object({ id: z.string().exactOptional(), name: z.string().exactOptional() })
  .meta({ ref: 'NameIn' })

export type NameIn = z.infer<typeof NameInSchema>

export const BatchNameInSchema = z
  .object({
    facts: z.array(FactInSchema).exactOptional(),
    properNouns: z.array(NameInSchema).exactOptional(),
  })
  .meta({ ref: 'BatchNameIn' })

export type BatchNameIn = z.infer<typeof BatchNameInSchema>

export const NameMatchCandidateOutSchema = z
  .object({
    candidateName: z
      .string()
      .meta({ description: 'The name matching candidate name' })
      .exactOptional(),
    predScoreFamilyName: z
      .number()
      .meta({ description: 'The family name prediction score.' })
      .exactOptional(),
    predScoreGivenName: z
      .number()
      .meta({ description: 'The given name prediction score.' })
      .exactOptional(),
    probability: z
      .number()
      .meta({ description: 'The name matching estimated probability.' })
      .exactOptional(),
  })
  .meta({ description: 'The ordered list of name matching candidates' })
  .meta({ ref: 'NameMatchCandidateOut' })

export type NameMatchCandidateOut = z.infer<typeof NameMatchCandidateOutSchema>

export const NameMatchCandidatesOutSchema = z
  .object({
    firstName: z
      .string()
      .meta({ description: 'The first name (also known as given name)' })
      .exactOptional(),
    id: z.string().exactOptional(),
    lastName: z
      .string()
      .meta({ description: 'The last name (also known as family name, or surname)' })
      .exactOptional(),
    matchCandidates: z
      .array(NameMatchCandidateOutSchema)
      .meta({ description: 'The ordered list of name matching candidates' })
      .exactOptional(),
    orderOption: z.string().meta({ description: 'The option for ordering' }).exactOptional(),
    script: z.string().exactOptional(),
  })
  .meta({ description: 'Classified matched names' })
  .meta({ ref: 'NameMatchCandidatesOut' })

export type NameMatchCandidatesOut = z.infer<typeof NameMatchCandidatesOutSchema>

export const BatchNameMatchCandidatesOutSchema = z
  .object({
    namesAndMatchCandidates: z
      .array(NameMatchCandidatesOutSchema)
      .meta({ description: 'Classified matched names' })
      .exactOptional(),
  })
  .meta({ ref: 'BatchNameMatchCandidatesOut' })

export type BatchNameMatchCandidatesOut = z.infer<typeof BatchNameMatchCandidatesOutSchema>

export const NameMatchedOutSchema = z
  .object({
    id: z.string().exactOptional(),
    matchStatus: z
      .enum(['Match', 'Mismatch'])
      .meta({ description: 'The name matching status.' })
      .exactOptional(),
    score: z.number().exactOptional(),
    script: z.string().exactOptional(),
  })
  .meta({ description: 'Classified matched names' })
  .meta({ ref: 'NameMatchedOut' })

export type NameMatchedOut = z.infer<typeof NameMatchedOutSchema>

export const BatchNameMatchedOutSchema = z
  .object({
    matchedNames: z
      .array(NameMatchedOutSchema)
      .meta({ description: 'Classified matched names' })
      .exactOptional(),
  })
  .meta({ ref: 'BatchNameMatchedOut' })

export type BatchNameMatchedOut = z.infer<typeof BatchNameMatchedOutSchema>

export const PersonalNameCastegroupOutSchema = z
  .object({
    castegroup: z.string().meta({ description: 'Most likely caste group' }).exactOptional(),
    castegroupAlt: z
      .string()
      .meta({ description: 'Second best alternative : caste group ' })
      .exactOptional(),
    castegroupTop: z
      .array(z.string().meta({ description: 'List caste group (top 10)' }))
      .meta({ description: 'List caste group (top 10)' })
      .exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().meta({ description: 'The input name.' }).exactOptional(),
    probabilityAltCalibrated: z
      .number()
      .min(-1)
      .max(1)
      .meta({
        description:
          'The calibrated probability for country OR countryAlt to have been guessed correctly. -1 = still calibrating. ',
      })
      .exactOptional(),
    probabilityCalibrated: z
      .number()
      .min(-1)
      .max(1)
      .meta({
        description:
          'The calibrated probability for country to have been guessed correctly. -1 = still calibrating. ',
      })
      .exactOptional(),
    score: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      })
      .exactOptional(),
    script: z.string().exactOptional(),
  })
  .meta({ description: 'Caste group-coded names' })
  .meta({ ref: 'PersonalNameCastegroupOut' })

export type PersonalNameCastegroupOut = z.infer<typeof PersonalNameCastegroupOutSchema>

export const BatchPersonalNameCastegroupOutSchema = z
  .object({
    personalNames: z
      .array(PersonalNameCastegroupOutSchema)
      .meta({ description: 'Caste group-coded names' })
      .exactOptional(),
  })
  .meta({ ref: 'BatchPersonalNameCastegroupOut' })

export type BatchPersonalNameCastegroupOut = z.infer<typeof BatchPersonalNameCastegroupOutSchema>

export const PersonalNameGenderedOutSchema = z
  .object({
    genderScale: z
      .number()
      .min(-1)
      .max(1)
      .meta({ description: 'Compatibility to NamSor_v1 Gender Scale M[-1..U..+1]F value.' })
      .exactOptional(),
    id: z.string().exactOptional(),
    likelyGender: z
      .enum(['male', 'female', 'unknown'])
      .meta({ description: 'Most likely gender' })
      .exactOptional(),
    name: z.string().meta({ description: 'The input name' }).exactOptional(),
    probabilityCalibrated: z
      .number()
      .min(-1)
      .max(1)
      .meta({
        description:
          'The calibrated probability for inferred gender to have been guessed correctly. -1 = still calibrating. ',
      })
      .exactOptional(),
    score: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description:
          'Compatibility to NamSor_v1 Gender score value. Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      })
      .exactOptional(),
    script: z.string().exactOptional(),
  })
  .meta({ description: 'Classified genderized names' })
  .meta({ ref: 'PersonalNameGenderedOut' })

export type PersonalNameGenderedOut = z.infer<typeof PersonalNameGenderedOutSchema>

export const BatchPersonalNameGenderedOutSchema = z
  .object({
    personalNames: z
      .array(PersonalNameGenderedOutSchema)
      .meta({ description: 'Classified genderized names' })
      .exactOptional(),
  })
  .meta({ ref: 'BatchPersonalNameGenderedOut' })

export type BatchPersonalNameGenderedOut = z.infer<typeof BatchPersonalNameGenderedOutSchema>

export const PersonalNameGeoInSchema = z
  .object({
    countryIso2: z.string().exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'PersonalNameGeoIn' })

export type PersonalNameGeoIn = z.infer<typeof PersonalNameGeoInSchema>

export const BatchPersonalNameGeoInSchema = z
  .object({
    facts: z.array(FactInSchema).exactOptional(),
    personalNames: z.array(PersonalNameGeoInSchema).exactOptional(),
  })
  .meta({ ref: 'BatchPersonalNameGeoIn' })

export type BatchPersonalNameGeoIn = z.infer<typeof BatchPersonalNameGeoInSchema>

export const PersonalNameGeoOutSchema = z
  .object({
    countriesTop: z
      .array(z.string().meta({ description: 'List countries (top 10)' }))
      .meta({ description: 'List countries (top 10)' })
      .exactOptional(),
    country: z.string().meta({ description: 'Most likely country ' }).exactOptional(),
    countryAlt: z
      .string()
      .meta({ description: 'Second best alternative : country ' })
      .exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().meta({ description: 'The input name.' }).exactOptional(),
    probabilityAltCalibrated: z
      .number()
      .min(-1)
      .max(1)
      .meta({
        description:
          'The calibrated probability for country OR countryAlt to have been guessed correctly. -1 = still calibrating. ',
      })
      .exactOptional(),
    probabilityCalibrated: z
      .number()
      .min(-1)
      .max(1)
      .meta({
        description:
          'The calibrated probability for country to have been guessed correctly. -1 = still calibrating. ',
      })
      .exactOptional(),
    region: z
      .string()
      .meta({ description: 'Most likely region (based on country ISO2 code)' })
      .exactOptional(),
    score: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      })
      .exactOptional(),
    script: z.string().exactOptional(),
    subRegion: z
      .string()
      .meta({ description: 'Most likely sub region (based on country ISO2 code)' })
      .exactOptional(),
    topRegion: z
      .string()
      .meta({ description: 'Most likely top region (based on country ISO2 code)' })
      .exactOptional(),
  })
  .meta({ description: 'Classified geo names' })
  .meta({ ref: 'PersonalNameGeoOut' })

export type PersonalNameGeoOut = z.infer<typeof PersonalNameGeoOutSchema>

export const BatchPersonalNameGeoOutSchema = z
  .object({
    personalNames: z
      .array(PersonalNameGeoOutSchema)
      .meta({ description: 'Classified geo names' })
      .exactOptional(),
  })
  .meta({ ref: 'BatchPersonalNameGeoOut' })

export type BatchPersonalNameGeoOut = z.infer<typeof BatchPersonalNameGeoOutSchema>

export const PersonalNameGeoSubdivisionInSchema = z
  .object({
    countryIso2: z.string().exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    subdivisionIso: z.string().exactOptional(),
  })
  .meta({ ref: 'PersonalNameGeoSubdivisionIn' })

export type PersonalNameGeoSubdivisionIn = z.infer<typeof PersonalNameGeoSubdivisionInSchema>

export const BatchPersonalNameGeoSubdivisionInSchema = z
  .object({
    facts: z.array(FactInSchema).exactOptional(),
    personalNames: z.array(PersonalNameGeoSubdivisionInSchema).exactOptional(),
  })
  .meta({ ref: 'BatchPersonalNameGeoSubdivisionIn' })

export type BatchPersonalNameGeoSubdivisionIn = z.infer<
  typeof BatchPersonalNameGeoSubdivisionInSchema
>

export const BatchPersonalNameInSchema = z
  .object({
    facts: z.array(FactInSchema).exactOptional(),
    personalNames: z.array(PersonalNameInSchema).exactOptional(),
  })
  .meta({ ref: 'BatchPersonalNameIn' })

export type BatchPersonalNameIn = z.infer<typeof BatchPersonalNameInSchema>

export const FirstLastNameOutSchema = z
  .object({
    firstName: z
      .string()
      .meta({ description: 'The first name (also known as given name)' })
      .exactOptional(),
    id: z.string().exactOptional(),
    lastName: z
      .string()
      .meta({ description: 'The last name (also known as family name, or surname)' })
      .exactOptional(),
    script: z.string().exactOptional(),
  })
  .meta({ description: 'First / last name structure corresponding to the most likely parsing.' })
  .meta({ ref: 'FirstLastNameOut' })

export type FirstLastNameOut = z.infer<typeof FirstLastNameOutSchema>

export const PersonalNameParsedOutSchema = z
  .object({
    firstLastName: FirstLastNameOutSchema.exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().meta({ description: 'The input name' }).exactOptional(),
    nameParserType: z
      .enum([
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
      ])
      .meta({
        description:
          'Name parsing is addressed as a classification problem, for example FN1LN1 means a first then last name order.',
      })
      .exactOptional(),
    nameParserTypeAlt: z
      .enum([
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
      ])
      .meta({
        description:
          'Second best alternative parsing. Name parsing is addressed as a classification problem, for example FN1LN1 means a first then last name order.',
      })
      .exactOptional(),
    score: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      })
      .exactOptional(),
    script: z.string().exactOptional(),
  })
  .meta({ ref: 'PersonalNameParsedOut' })

export type PersonalNameParsedOut = z.infer<typeof PersonalNameParsedOutSchema>

export const BatchPersonalNameParsedOutSchema = z
  .object({
    personalNames: z
      .array(PersonalNameParsedOutSchema)
      .meta({ description: 'Classified parsed names' })
      .exactOptional(),
  })
  .meta({ ref: 'BatchPersonalNameParsedOut' })

export type BatchPersonalNameParsedOut = z.infer<typeof BatchPersonalNameParsedOutSchema>

export const PersonalNameReligionedOutSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().meta({ description: 'The input name.' }).exactOptional(),
    probabilityAltCalibrated: z
      .number()
      .min(-1)
      .max(1)
      .meta({
        description:
          'The calibrated probability for country OR countryAlt to have been guessed correctly. -1 = still calibrating. ',
      })
      .exactOptional(),
    probabilityCalibrated: z
      .number()
      .min(-1)
      .max(1)
      .meta({
        description:
          'The calibrated probability for country to have been guessed correctly. -1 = still calibrating. ',
      })
      .exactOptional(),
    religion: z.string().meta({ description: 'Most likely religion' }).exactOptional(),
    religionAlt: z
      .string()
      .meta({ description: 'Second best alternative : religion ' })
      .exactOptional(),
    religionsTop: z
      .array(z.string().meta({ description: 'List countries (top 10)' }))
      .meta({ description: 'List countries (top 10)' })
      .exactOptional(),
    score: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      })
      .exactOptional(),
    script: z.string().exactOptional(),
  })
  .meta({ description: 'religious-coded names' })
  .meta({ ref: 'PersonalNameReligionedOut' })

export type PersonalNameReligionedOut = z.infer<typeof PersonalNameReligionedOutSchema>

export const BatchPersonalNameReligionedOutSchema = z
  .object({
    personalNames: z
      .array(PersonalNameReligionedOutSchema)
      .meta({ description: 'religious-coded names' })
      .exactOptional(),
  })
  .meta({ ref: 'BatchPersonalNameReligionedOut' })

export type BatchPersonalNameReligionedOut = z.infer<typeof BatchPersonalNameReligionedOutSchema>

export const PersonalNameSubdivisionInSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    subdivisionIso: z.string().exactOptional(),
  })
  .meta({ ref: 'PersonalNameSubdivisionIn' })

export type PersonalNameSubdivisionIn = z.infer<typeof PersonalNameSubdivisionInSchema>

export const BatchPersonalNameSubdivisionInSchema = z
  .object({
    facts: z.array(FactInSchema).exactOptional(),
    personalNames: z.array(PersonalNameSubdivisionInSchema).exactOptional(),
  })
  .meta({ ref: 'BatchPersonalNameSubdivisionIn' })

export type BatchPersonalNameSubdivisionIn = z.infer<typeof BatchPersonalNameSubdivisionInSchema>

export const ProperNounCategorizedOutSchema = z
  .object({
    commonType: z
      .string()
      .meta({ description: 'The most likely common name type' })
      .exactOptional(),
    commonTypeAlt: z
      .string()
      .meta({ description: 'Best alternative for : The most likely common name type' })
      .exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().meta({ description: 'The input name' }).exactOptional(),
    score: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description:
          'Higher score is better, but score is not normalized. Use calibratedProbability if available. ',
      })
      .exactOptional(),
    script: z.string().exactOptional(),
  })
  .meta({ description: 'Classified typed proper names' })
  .meta({ ref: 'ProperNounCategorizedOut' })

export type ProperNounCategorizedOut = z.infer<typeof ProperNounCategorizedOutSchema>

export const BatchProperNounCategorizedOutSchema = z
  .object({
    properNouns: z
      .array(ProperNounCategorizedOutSchema)
      .meta({ description: 'Classified typed proper names' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output of inferring the common type (anthroponym, toponym, brand, etc.) from a list of proper names.',
  })
  .meta({ ref: 'BatchProperNounCategorizedOut' })

export type BatchProperNounCategorizedOut = z.infer<typeof BatchProperNounCategorizedOutSchema>

export const FeedbackLoopOutSchema = z
  .object({
    feedbackCredits: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of units recredited as per feedback loop successful classification',
      })
      .exactOptional(),
  })
  .meta({ ref: 'FeedbackLoopOut' })

export type FeedbackLoopOut = z.infer<typeof FeedbackLoopOutSchema>

export const RegionISOSchema = z
  .object({
    countryFIPS: z.string().exactOptional(),
    countryISO2: z.string().exactOptional(),
    countryISO3: z.string().exactOptional(),
    countryName: z.string().exactOptional(),
    countryNumCode: z.string().exactOptional(),
    region: z.string().exactOptional(),
    subregion: z.string().exactOptional(),
    topregion: z.string().exactOptional(),
  })
  .meta({ description: 'List of countries and regions' })
  .meta({ ref: 'RegionISO' })

export type RegionISO = z.infer<typeof RegionISOSchema>

export const RegionOutSchema = z
  .object({
    countriesAndRegions: z
      .array(RegionISOSchema)
      .meta({ description: 'List of countries and regions' })
      .exactOptional(),
  })
  .meta({ ref: 'RegionOut' })

export type RegionOut = z.infer<typeof RegionOutSchema>

export const ApiKeySecurityScheme = {
  description: 'api_key required',
  in: 'header',
  name: 'X-API-KEY',
  type: 'apiKey',
}
