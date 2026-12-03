import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ExchangeRateCreateRequestSchema = z
  .object({
    conversionRate: z
      .number()
      .meta({
        description:
          'The conversion rate between the to and from currency code of this exchange rate.',
        examples: [null],
      }),
    effectiveAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the exchange rate is in effect.', examples: [null] })
      .exactOptional(),
    fromCurrencyCode: z
      .enum([
        'AED',
        'AFN',
        'ALL',
        'AMD',
        'ANG',
        'AOA',
        'ARS',
        'AUD',
        'AWG',
        'AZN',
        'BAM',
        'BBD',
        'BDT',
        'BGN',
        'BHD',
        'BIF',
        'BMD',
        'BND',
        'BOB',
        'BOV',
        'BRL',
        'BSD',
        'BTN',
        'BWP',
        'BYN',
        'BZD',
        'CAD',
        'CDF',
        'CHE',
        'CHF',
        'CHW',
        'CLF',
        'CLP',
        'CNY',
        'COP',
        'COU',
        'CRC',
        'CUC',
        'CUP',
        'CVE',
        'CZK',
        'DJF',
        'DKK',
        'DOP',
        'DZD',
        'EGP',
        'ERN',
        'ETB',
        'EUR',
        'FJD',
        'FKP',
        'GBP',
        'GEL',
        'GHS',
        'GIP',
        'GMD',
        'GNF',
        'GTQ',
        'GYD',
        'HKD',
        'HNL',
        'HRK',
        'HTG',
        'HUF',
        'IDR',
        'ILS',
        'INR',
        'IQD',
        'IRR',
        'ISK',
        'JMD',
        'JOD',
        'JPY',
        'KES',
        'KGS',
        'KHR',
        'KMF',
        'KPW',
        'KRW',
        'KWD',
        'KYD',
        'KZT',
        'LAK',
        'LBP',
        'LKR',
        'LRD',
        'LSL',
        'LYD',
        'MAD',
        'MDL',
        'MGA',
        'MKD',
        'MMK',
        'MNT',
        'MOP',
        'MRU',
        'MUR',
        'MVR',
        'MWK',
        'MXN',
        'MXV',
        'MYR',
        'MZN',
        'NAD',
        'NGN',
        'NIO',
        'NOK',
        'NPR',
        'NZD',
        'OMR',
        'PAB',
        'PEN',
        'PGK',
        'PHP',
        'PKR',
        'PLN',
        'PYG',
        'QAR',
        'RON',
        'RSD',
        'RUB',
        'RWF',
        'SAR',
        'SBD',
        'SCR',
        'SDG',
        'SEK',
        'SGD',
        'SHP',
        'SLL',
        'SOS',
        'SRD',
        'SSP',
        'STN',
        'SVC',
        'SYP',
        'SZL',
        'THB',
        'TJS',
        'TMT',
        'TND',
        'TOP',
        'TRY',
        'TTD',
        'TWD',
        'TZS',
        'UAH',
        'UGX',
        'USD',
        'USN',
        'UYI',
        'UYU',
        'UZS',
        'VEF',
        'VND',
        'VUV',
        'WST',
        'XAF',
        'XAG',
        'XAU',
        'XBA',
        'XBB',
        'XBC',
        'XBD',
        'XCD',
        'XDR',
        'XOF',
        'XPD',
        'XPF',
        'XPT',
        'XSU',
        'XUA',
        'YER',
        'ZAR',
        'ZMW',
        'ZWL',
      ])
      .meta({
        description:
          'This represents the three-letter currency code (such as USD for US Dollar) of the currency you want to convert from.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExchangeRateCreateRequest = z.infer<typeof ExchangeRateCreateRequestSchema>

export const BatchInputExchangeRateCreateRequestSchema = z
  .object({
    inputs: z
      .array(ExchangeRateCreateRequestSchema)
      .meta({
        description:
          'An array of ExchangeRateCreateRequest objects, each representing the details required to create a single exchange rate. This includes properties like fromCurrencyCode, conversionRate, and effectiveAt.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputExchangeRateCreateRequest = z.infer<
  typeof BatchInputExchangeRateCreateRequestSchema
>

export const ExchangeRateUpdateRequestSchema = z
  .object({
    conversionRate: z
      .number()
      .meta({
        description:
          'The updated conversion rate between the to and from currency code of this exchange rate.',
        examples: [null],
      }),
    effectiveAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the exchange rate will be in effect.', examples: [null] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'A unique identifier for the exchange rate being updated',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExchangeRateUpdateRequest = z.infer<typeof ExchangeRateUpdateRequestSchema>

export const BatchInputExchangeRateUpdateRequestSchema = z
  .object({
    inputs: z
      .array(ExchangeRateUpdateRequestSchema)
      .meta({
        description:
          'An array of ExchangeRateUpdateRequest objects, each representing an individual exchange rate update. This array is required and contains the details of each exchange rate to be updated, including the conversion rate and the effective date.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputExchangeRateUpdateRequest = z.infer<
  typeof BatchInputExchangeRateUpdateRequestSchema
>

export const PublicObjectIdSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'A unique identifier for the exchange rate', examples: [null] }),
  })
  .meta({ description: 'Contains the Id of a Public Object', examples: [null] })

export type PublicObjectId = z.infer<typeof PublicObjectIdSchema>

export const BatchInputPublicObjectIdSchema = z
  .object({
    inputs: z
      .array(PublicObjectIdSchema)
      .meta({
        description:
          'An array of PublicObjectId objects. Each object contains an ID string representing a unique identifier for a public object. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputPublicObjectId = z.infer<typeof BatchInputPublicObjectIdSchema>

export const ExchangeRateSchema = z
  .object({
    conversionRate: z
      .number()
      .meta({
        description:
          'The conversion rate between the to and from currency code of this exchange rate.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the exchange rate was created.', examples: [null] }),
    effectiveAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the exchange rate is in effect.', examples: [null] }),
    fromCurrencyCode: z
      .enum([
        'AED',
        'AFN',
        'ALL',
        'AMD',
        'ANG',
        'AOA',
        'ARS',
        'AUD',
        'AWG',
        'AZN',
        'BAM',
        'BBD',
        'BDT',
        'BGN',
        'BHD',
        'BIF',
        'BMD',
        'BND',
        'BOB',
        'BOV',
        'BRL',
        'BSD',
        'BTN',
        'BWP',
        'BYN',
        'BZD',
        'CAD',
        'CDF',
        'CHE',
        'CHF',
        'CHW',
        'CLF',
        'CLP',
        'CNY',
        'COP',
        'COU',
        'CRC',
        'CUC',
        'CUP',
        'CVE',
        'CZK',
        'DJF',
        'DKK',
        'DOP',
        'DZD',
        'EGP',
        'ERN',
        'ETB',
        'EUR',
        'FJD',
        'FKP',
        'GBP',
        'GEL',
        'GHS',
        'GIP',
        'GMD',
        'GNF',
        'GTQ',
        'GYD',
        'HKD',
        'HNL',
        'HRK',
        'HTG',
        'HUF',
        'IDR',
        'ILS',
        'INR',
        'IQD',
        'IRR',
        'ISK',
        'JMD',
        'JOD',
        'JPY',
        'KES',
        'KGS',
        'KHR',
        'KMF',
        'KPW',
        'KRW',
        'KWD',
        'KYD',
        'KZT',
        'LAK',
        'LBP',
        'LKR',
        'LRD',
        'LSL',
        'LYD',
        'MAD',
        'MDL',
        'MGA',
        'MKD',
        'MMK',
        'MNT',
        'MOP',
        'MRU',
        'MUR',
        'MVR',
        'MWK',
        'MXN',
        'MXV',
        'MYR',
        'MZN',
        'NAD',
        'NGN',
        'NIO',
        'NOK',
        'NPR',
        'NZD',
        'OMR',
        'PAB',
        'PEN',
        'PGK',
        'PHP',
        'PKR',
        'PLN',
        'PYG',
        'QAR',
        'RON',
        'RSD',
        'RUB',
        'RWF',
        'SAR',
        'SBD',
        'SCR',
        'SDG',
        'SEK',
        'SGD',
        'SHP',
        'SLL',
        'SOS',
        'SRD',
        'SSP',
        'STN',
        'SVC',
        'SYP',
        'SZL',
        'THB',
        'TJS',
        'TMT',
        'TND',
        'TOP',
        'TRY',
        'TTD',
        'TWD',
        'TZS',
        'UAH',
        'UGX',
        'USD',
        'USN',
        'UYI',
        'UYU',
        'UZS',
        'VEF',
        'VND',
        'VUV',
        'WST',
        'XAF',
        'XAG',
        'XAU',
        'XBA',
        'XBB',
        'XBC',
        'XBD',
        'XCD',
        'XDR',
        'XOF',
        'XPD',
        'XPF',
        'XPT',
        'XSU',
        'XUA',
        'YER',
        'ZAR',
        'ZMW',
        'ZWL',
      ])
      .meta({
        description:
          'This represents the three-letter currency code (such as USD for US Dollar) of the currency you are converting from.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'A unique identifier for the exchange rate', examples: [null] }),
    toCurrencyCode: z
      .enum([
        'AED',
        'AFN',
        'ALL',
        'AMD',
        'ANG',
        'AOA',
        'ARS',
        'AUD',
        'AWG',
        'AZN',
        'BAM',
        'BBD',
        'BDT',
        'BGN',
        'BHD',
        'BIF',
        'BMD',
        'BND',
        'BOB',
        'BOV',
        'BRL',
        'BSD',
        'BTN',
        'BWP',
        'BYN',
        'BZD',
        'CAD',
        'CDF',
        'CHE',
        'CHF',
        'CHW',
        'CLF',
        'CLP',
        'CNY',
        'COP',
        'COU',
        'CRC',
        'CUC',
        'CUP',
        'CVE',
        'CZK',
        'DJF',
        'DKK',
        'DOP',
        'DZD',
        'EGP',
        'ERN',
        'ETB',
        'EUR',
        'FJD',
        'FKP',
        'GBP',
        'GEL',
        'GHS',
        'GIP',
        'GMD',
        'GNF',
        'GTQ',
        'GYD',
        'HKD',
        'HNL',
        'HRK',
        'HTG',
        'HUF',
        'IDR',
        'ILS',
        'INR',
        'IQD',
        'IRR',
        'ISK',
        'JMD',
        'JOD',
        'JPY',
        'KES',
        'KGS',
        'KHR',
        'KMF',
        'KPW',
        'KRW',
        'KWD',
        'KYD',
        'KZT',
        'LAK',
        'LBP',
        'LKR',
        'LRD',
        'LSL',
        'LYD',
        'MAD',
        'MDL',
        'MGA',
        'MKD',
        'MMK',
        'MNT',
        'MOP',
        'MRU',
        'MUR',
        'MVR',
        'MWK',
        'MXN',
        'MXV',
        'MYR',
        'MZN',
        'NAD',
        'NGN',
        'NIO',
        'NOK',
        'NPR',
        'NZD',
        'OMR',
        'PAB',
        'PEN',
        'PGK',
        'PHP',
        'PKR',
        'PLN',
        'PYG',
        'QAR',
        'RON',
        'RSD',
        'RUB',
        'RWF',
        'SAR',
        'SBD',
        'SCR',
        'SDG',
        'SEK',
        'SGD',
        'SHP',
        'SLL',
        'SOS',
        'SRD',
        'SSP',
        'STN',
        'SVC',
        'SYP',
        'SZL',
        'THB',
        'TJS',
        'TMT',
        'TND',
        'TOP',
        'TRY',
        'TTD',
        'TWD',
        'TZS',
        'UAH',
        'UGX',
        'USD',
        'USN',
        'UYI',
        'UYU',
        'UZS',
        'VEF',
        'VND',
        'VUV',
        'WST',
        'XAF',
        'XAG',
        'XAU',
        'XBA',
        'XBB',
        'XBC',
        'XBD',
        'XCD',
        'XDR',
        'XOF',
        'XPD',
        'XPF',
        'XPT',
        'XSU',
        'XUA',
        'YER',
        'ZAR',
        'ZMW',
        'ZWL',
      ])
      .meta({
        description:
          'This represents the three-letter currency code (such as USD for US Dollar) of the currency you are converting to.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the exchange rate was last updated.', examples: [null] }),
    visibleInUI: z
      .boolean()
      .meta({
        description:
          'This indicates if the exchange rate is shown in the MultiCurrency settings page.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExchangeRate = z.infer<typeof ExchangeRateSchema>

export const BatchResponseExchangeRateSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The datetime the response was completed', examples: [null] }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({ description: 'The link to the next page with exchange rates.', examples: [null] })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The datetime the of the request.', examples: [null] })
      .exactOptional(),
    results: z
      .array(ExchangeRateSchema)
      .meta({
        description:
          'An array of exchange rate objects that represent the results of the batch operation.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The datetime the of the request.', examples: [null] }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description: 'The current status of the response (e.g. COMPLETED)',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponseExchangeRate = z.infer<typeof BatchResponseExchangeRateSchema>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const StandardErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The main category of the error.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Additional context-specific information related to the error.',
        examples: [null],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'The detailed error objects.', examples: [null] }),
    id: z
      .string()
      .meta({ description: 'A unique ID for the error instance.', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'URLs linking to documentation or resources associated with the error.',
        examples: [null],
      }),
    message: z
      .string()
      .meta({
        description: 'A human-readable string describing the error and possible remediation steps.',
        examples: [null],
      }),
    status: z
      .string()
      .meta({ description: 'The HTTP status code associated with the error.', examples: [null] }),
    subCategory: z
      .object({})
      .meta({
        description: 'A more specific error category within each main category.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ description: 'Ye olde error', examples: [null] })

export type StandardError = z.infer<typeof StandardErrorSchema>

export const BatchResponseExchangeRateWithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The datetime the response was completed', examples: [null] }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of standard error objects detailing any errors encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({ description: 'The link to the next page with exchange rates.', examples: [null] })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({ description: 'The number of errors associated to the request.', examples: [null] })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The datetime the of the request.', examples: [null] })
      .exactOptional(),
    results: z
      .array(ExchangeRateSchema)
      .meta({
        description:
          'An array of exchange rate objects representing the successful results of the batch operation.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The datetime the of the request.', examples: [null] }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description: 'The current status of the response (e.g. COMPLETED)',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponseExchangeRateWithErrors = z.infer<
  typeof BatchResponseExchangeRateWithErrorsSchema
>

export const CentralExchangeRatesInformationSchema = z
  .object({
    centralExchangeRatesEnabled: z
      .boolean()
      .meta({
        description: 'Indicates if central exchange rates is enabled for the portal or not.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CentralExchangeRatesInformation = z.infer<typeof CentralExchangeRatesInformationSchema>

export const CurrencyCodeInfoSchema = z
  .object({
    currencyCode: z
      .string()
      .meta({
        description: 'The three-letter code representing a specific currency (ex. USD).',
        examples: [null],
      }),
    currencyName: z
      .string()
      .meta({ description: 'The full name of the currency (ex. US Dollar).', examples: [null] }),
  })
  .meta({ examples: [null] })

export type CurrencyCodeInfo = z.infer<typeof CurrencyCodeInfoSchema>

export const CollectionResponseCurrencyCodeInfoNoPagingSchema = z
  .object({
    results: z
      .array(CurrencyCodeInfoSchema)
      .meta({
        description:
          'An array of currency code information objects, each containing details about a specific currency code and its name.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseCurrencyCodeInfoNoPaging = z.infer<
  typeof CollectionResponseCurrencyCodeInfoNoPagingSchema
>

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description: 'A paging cursor token for retrieving subsequent pages.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A URL that can be used to retrieve the next page results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPage = z.infer<typeof NextPageSchema>

export const ForwardPagingSchema = z
  .object({ next: NextPageSchema.exactOptional() })
  .meta({
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  })

export type ForwardPaging = z.infer<typeof ForwardPagingSchema>

export const CollectionResponseExchangeRateForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(ExchangeRateSchema)
      .meta({
        description:
          'An array of exchange rate objects, each representing a specific currency conversion rate.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseExchangeRateForwardPaging = z.infer<
  typeof CollectionResponseExchangeRateForwardPagingSchema
>

export const CollectionResponseExchangeRateNoPagingSchema = z
  .object({
    results: z
      .array(ExchangeRateSchema)
      .meta({
        description:
          'An array of exchange rate objects, each representing the conversion rate details between two currencies.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseExchangeRateNoPaging = z.infer<
  typeof CollectionResponseExchangeRateNoPagingSchema
>

export const CompanyCurrencySchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the company currency was created.', examples: [null] }),
    id: z
      .string()
      .meta({ description: 'The currency code for the company currency', examples: [null] }),
  })
  .meta({ examples: [null] })

export type CompanyCurrency = z.infer<typeof CompanyCurrencySchema>

export const CompanyCurrencyUpdateRequestSchema = z
  .object({
    currencyCode: z
      .enum([
        'AED',
        'AFN',
        'ALL',
        'AMD',
        'ANG',
        'AOA',
        'ARS',
        'AUD',
        'AWG',
        'AZN',
        'BAM',
        'BBD',
        'BDT',
        'BGN',
        'BHD',
        'BIF',
        'BMD',
        'BND',
        'BOB',
        'BOV',
        'BRL',
        'BSD',
        'BTN',
        'BWP',
        'BYN',
        'BZD',
        'CAD',
        'CDF',
        'CHE',
        'CHF',
        'CHW',
        'CLF',
        'CLP',
        'CNY',
        'COP',
        'COU',
        'CRC',
        'CUC',
        'CUP',
        'CVE',
        'CZK',
        'DJF',
        'DKK',
        'DOP',
        'DZD',
        'EGP',
        'ERN',
        'ETB',
        'EUR',
        'FJD',
        'FKP',
        'GBP',
        'GEL',
        'GHS',
        'GIP',
        'GMD',
        'GNF',
        'GTQ',
        'GYD',
        'HKD',
        'HNL',
        'HRK',
        'HTG',
        'HUF',
        'IDR',
        'ILS',
        'INR',
        'IQD',
        'IRR',
        'ISK',
        'JMD',
        'JOD',
        'JPY',
        'KES',
        'KGS',
        'KHR',
        'KMF',
        'KPW',
        'KRW',
        'KWD',
        'KYD',
        'KZT',
        'LAK',
        'LBP',
        'LKR',
        'LRD',
        'LSL',
        'LYD',
        'MAD',
        'MDL',
        'MGA',
        'MKD',
        'MMK',
        'MNT',
        'MOP',
        'MRU',
        'MUR',
        'MVR',
        'MWK',
        'MXN',
        'MXV',
        'MYR',
        'MZN',
        'NAD',
        'NGN',
        'NIO',
        'NOK',
        'NPR',
        'NZD',
        'OMR',
        'PAB',
        'PEN',
        'PGK',
        'PHP',
        'PKR',
        'PLN',
        'PYG',
        'QAR',
        'RON',
        'RSD',
        'RUB',
        'RWF',
        'SAR',
        'SBD',
        'SCR',
        'SDG',
        'SEK',
        'SGD',
        'SHP',
        'SLL',
        'SOS',
        'SRD',
        'SSP',
        'STN',
        'SVC',
        'SYP',
        'SZL',
        'THB',
        'TJS',
        'TMT',
        'TND',
        'TOP',
        'TRY',
        'TTD',
        'TWD',
        'TZS',
        'UAH',
        'UGX',
        'USD',
        'USN',
        'UYI',
        'UYU',
        'UZS',
        'VEF',
        'VND',
        'VUV',
        'WST',
        'XAF',
        'XAG',
        'XAU',
        'XBA',
        'XBB',
        'XBC',
        'XBD',
        'XCD',
        'XDR',
        'XOF',
        'XPD',
        'XPF',
        'XPT',
        'XSU',
        'XUA',
        'YER',
        'ZAR',
        'ZMW',
        'ZWL',
      ])
      .meta({
        description: 'The three-letter code representing a specific currency (ex. USD).',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CompanyCurrencyUpdateRequest = z.infer<typeof CompanyCurrencyUpdateRequestSchema>

export const CurrencyCreateRequestSchema = z
  .object({
    currencyCode: z
      .enum([
        'AED',
        'AFN',
        'ALL',
        'AMD',
        'ANG',
        'AOA',
        'ARS',
        'AUD',
        'AWG',
        'AZN',
        'BAM',
        'BBD',
        'BDT',
        'BGN',
        'BHD',
        'BIF',
        'BMD',
        'BND',
        'BOB',
        'BOV',
        'BRL',
        'BSD',
        'BTN',
        'BWP',
        'BYN',
        'BZD',
        'CAD',
        'CDF',
        'CHE',
        'CHF',
        'CHW',
        'CLF',
        'CLP',
        'CNY',
        'COP',
        'COU',
        'CRC',
        'CUC',
        'CUP',
        'CVE',
        'CZK',
        'DJF',
        'DKK',
        'DOP',
        'DZD',
        'EGP',
        'ERN',
        'ETB',
        'EUR',
        'FJD',
        'FKP',
        'GBP',
        'GEL',
        'GHS',
        'GIP',
        'GMD',
        'GNF',
        'GTQ',
        'GYD',
        'HKD',
        'HNL',
        'HRK',
        'HTG',
        'HUF',
        'IDR',
        'ILS',
        'INR',
        'IQD',
        'IRR',
        'ISK',
        'JMD',
        'JOD',
        'JPY',
        'KES',
        'KGS',
        'KHR',
        'KMF',
        'KPW',
        'KRW',
        'KWD',
        'KYD',
        'KZT',
        'LAK',
        'LBP',
        'LKR',
        'LRD',
        'LSL',
        'LYD',
        'MAD',
        'MDL',
        'MGA',
        'MKD',
        'MMK',
        'MNT',
        'MOP',
        'MRU',
        'MUR',
        'MVR',
        'MWK',
        'MXN',
        'MXV',
        'MYR',
        'MZN',
        'NAD',
        'NGN',
        'NIO',
        'NOK',
        'NPR',
        'NZD',
        'OMR',
        'PAB',
        'PEN',
        'PGK',
        'PHP',
        'PKR',
        'PLN',
        'PYG',
        'QAR',
        'RON',
        'RSD',
        'RUB',
        'RWF',
        'SAR',
        'SBD',
        'SCR',
        'SDG',
        'SEK',
        'SGD',
        'SHP',
        'SLL',
        'SOS',
        'SRD',
        'SSP',
        'STN',
        'SVC',
        'SYP',
        'SZL',
        'THB',
        'TJS',
        'TMT',
        'TND',
        'TOP',
        'TRY',
        'TTD',
        'TWD',
        'TZS',
        'UAH',
        'UGX',
        'USD',
        'USN',
        'UYI',
        'UYU',
        'UZS',
        'VEF',
        'VND',
        'VUV',
        'WST',
        'XAF',
        'XAG',
        'XAU',
        'XBA',
        'XBB',
        'XBC',
        'XBD',
        'XCD',
        'XDR',
        'XOF',
        'XPD',
        'XPF',
        'XPT',
        'XSU',
        'XUA',
        'YER',
        'ZAR',
        'ZMW',
        'ZWL',
      ])
      .meta({
        description:
          'The currency code being added to the HubSpot portal for use with central exchange rates.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CurrencyCreateRequest = z.infer<typeof CurrencyCreateRequestSchema>

export const CurrencyPairUpdateSchema = z
  .object({
    fromCurrencyCode: z
      .enum([
        'AED',
        'AFN',
        'ALL',
        'AMD',
        'ANG',
        'AOA',
        'ARS',
        'AUD',
        'AWG',
        'AZN',
        'BAM',
        'BBD',
        'BDT',
        'BGN',
        'BHD',
        'BIF',
        'BMD',
        'BND',
        'BOB',
        'BOV',
        'BRL',
        'BSD',
        'BTN',
        'BWP',
        'BYN',
        'BZD',
        'CAD',
        'CDF',
        'CHE',
        'CHF',
        'CHW',
        'CLF',
        'CLP',
        'CNY',
        'COP',
        'COU',
        'CRC',
        'CUC',
        'CUP',
        'CVE',
        'CZK',
        'DJF',
        'DKK',
        'DOP',
        'DZD',
        'EGP',
        'ERN',
        'ETB',
        'EUR',
        'FJD',
        'FKP',
        'GBP',
        'GEL',
        'GHS',
        'GIP',
        'GMD',
        'GNF',
        'GTQ',
        'GYD',
        'HKD',
        'HNL',
        'HRK',
        'HTG',
        'HUF',
        'IDR',
        'ILS',
        'INR',
        'IQD',
        'IRR',
        'ISK',
        'JMD',
        'JOD',
        'JPY',
        'KES',
        'KGS',
        'KHR',
        'KMF',
        'KPW',
        'KRW',
        'KWD',
        'KYD',
        'KZT',
        'LAK',
        'LBP',
        'LKR',
        'LRD',
        'LSL',
        'LYD',
        'MAD',
        'MDL',
        'MGA',
        'MKD',
        'MMK',
        'MNT',
        'MOP',
        'MRU',
        'MUR',
        'MVR',
        'MWK',
        'MXN',
        'MXV',
        'MYR',
        'MZN',
        'NAD',
        'NGN',
        'NIO',
        'NOK',
        'NPR',
        'NZD',
        'OMR',
        'PAB',
        'PEN',
        'PGK',
        'PHP',
        'PKR',
        'PLN',
        'PYG',
        'QAR',
        'RON',
        'RSD',
        'RUB',
        'RWF',
        'SAR',
        'SBD',
        'SCR',
        'SDG',
        'SEK',
        'SGD',
        'SHP',
        'SLL',
        'SOS',
        'SRD',
        'SSP',
        'STN',
        'SVC',
        'SYP',
        'SZL',
        'THB',
        'TJS',
        'TMT',
        'TND',
        'TOP',
        'TRY',
        'TTD',
        'TWD',
        'TZS',
        'UAH',
        'UGX',
        'USD',
        'USN',
        'UYI',
        'UYU',
        'UZS',
        'VEF',
        'VND',
        'VUV',
        'WST',
        'XAF',
        'XAG',
        'XAU',
        'XBA',
        'XBB',
        'XBC',
        'XBD',
        'XCD',
        'XDR',
        'XOF',
        'XPD',
        'XPF',
        'XPT',
        'XSU',
        'XUA',
        'YER',
        'ZAR',
        'ZMW',
        'ZWL',
      ])
      .meta({
        description:
          'This represents the three-letter currency code (such as USD for US Dollar) of the currency you want to convert from.',
        examples: [null],
      }),
    toCurrencyCode: z
      .enum([
        'AED',
        'AFN',
        'ALL',
        'AMD',
        'ANG',
        'AOA',
        'ARS',
        'AUD',
        'AWG',
        'AZN',
        'BAM',
        'BBD',
        'BDT',
        'BGN',
        'BHD',
        'BIF',
        'BMD',
        'BND',
        'BOB',
        'BOV',
        'BRL',
        'BSD',
        'BTN',
        'BWP',
        'BYN',
        'BZD',
        'CAD',
        'CDF',
        'CHE',
        'CHF',
        'CHW',
        'CLF',
        'CLP',
        'CNY',
        'COP',
        'COU',
        'CRC',
        'CUC',
        'CUP',
        'CVE',
        'CZK',
        'DJF',
        'DKK',
        'DOP',
        'DZD',
        'EGP',
        'ERN',
        'ETB',
        'EUR',
        'FJD',
        'FKP',
        'GBP',
        'GEL',
        'GHS',
        'GIP',
        'GMD',
        'GNF',
        'GTQ',
        'GYD',
        'HKD',
        'HNL',
        'HRK',
        'HTG',
        'HUF',
        'IDR',
        'ILS',
        'INR',
        'IQD',
        'IRR',
        'ISK',
        'JMD',
        'JOD',
        'JPY',
        'KES',
        'KGS',
        'KHR',
        'KMF',
        'KPW',
        'KRW',
        'KWD',
        'KYD',
        'KZT',
        'LAK',
        'LBP',
        'LKR',
        'LRD',
        'LSL',
        'LYD',
        'MAD',
        'MDL',
        'MGA',
        'MKD',
        'MMK',
        'MNT',
        'MOP',
        'MRU',
        'MUR',
        'MVR',
        'MWK',
        'MXN',
        'MXV',
        'MYR',
        'MZN',
        'NAD',
        'NGN',
        'NIO',
        'NOK',
        'NPR',
        'NZD',
        'OMR',
        'PAB',
        'PEN',
        'PGK',
        'PHP',
        'PKR',
        'PLN',
        'PYG',
        'QAR',
        'RON',
        'RSD',
        'RUB',
        'RWF',
        'SAR',
        'SBD',
        'SCR',
        'SDG',
        'SEK',
        'SGD',
        'SHP',
        'SLL',
        'SOS',
        'SRD',
        'SSP',
        'STN',
        'SVC',
        'SYP',
        'SZL',
        'THB',
        'TJS',
        'TMT',
        'TND',
        'TOP',
        'TRY',
        'TTD',
        'TWD',
        'TZS',
        'UAH',
        'UGX',
        'USD',
        'USN',
        'UYI',
        'UYU',
        'UZS',
        'VEF',
        'VND',
        'VUV',
        'WST',
        'XAF',
        'XAG',
        'XAU',
        'XBA',
        'XBB',
        'XBC',
        'XBD',
        'XCD',
        'XDR',
        'XOF',
        'XPD',
        'XPF',
        'XPT',
        'XSU',
        'XUA',
        'YER',
        'ZAR',
        'ZMW',
        'ZWL',
      ])
      .meta({
        description:
          'This represents the three-letter currency code (such as USD for US Dollar) of the currency you want to convert to.',
        examples: [null],
      }),
    visibleInUI: z
      .boolean()
      .meta({
        description:
          'This indicates if the currency pair is shown in the MultiCurrency settings page. Setting this to false will remove the currency pair from the settings page.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CurrencyPairUpdate = z.infer<typeof CurrencyPairUpdateSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  })

export type Error = z.infer<typeof ErrorSchema>

export const ExchangeRateMultiplierSchema = z
  .object({
    conversionRate: z
      .number()
      .meta({
        description:
          'The updated conversion rate between the to and from currency code of this exchange rate.',
        examples: [null],
      }),
    effectiveAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the exchange rate is in effect.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ExchangeRateMultiplier = z.infer<typeof ExchangeRateMultiplierSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'cpq.quotes.read': '',
        'cpq.quotes.write': '',
        'crm.objects.quotes.read': '',
        'crm.objects.quotes.write': '',
        'settings.currencies.read': '',
        'settings.currencies.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'cpq.quotes.read': { portal: ['public'], user: ['public'], developer: false },
    'cpq.quotes.write': { portal: ['public'], user: ['public'], developer: false },
    'crm.objects.quotes.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.quotes.write': { portal: ['public', 'private'], developer: false },
    'settings.currencies.read': { portal: ['public', 'private'], developer: false },
    'settings.currencies.write': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const postSettingsCurrencies202609CentralFxRatesAddCurrencyHandler = defineHandler({
  json: CurrencyCreateRequestSchema,
  response: ExchangeRateSchema,
})

export const getSettingsCurrencies202609CentralFxRatesInformationHandler = defineHandler({
  response: CentralExchangeRatesInformationSchema,
})

export const getSettingsCurrencies202609CentralFxRatesUnsupportedCurrenciesHandler = defineHandler({
  response: CollectionResponseCurrencyCodeInfoNoPagingSchema,
})

export const getSettingsCurrencies202609CodesHandler = defineHandler({
  response: CollectionResponseCurrencyCodeInfoNoPagingSchema,
})

export const getSettingsCurrencies202609CompanyCurrencyHandler = defineHandler({
  response: CompanyCurrencySchema,
})

export const putSettingsCurrencies202609CompanyCurrencyHandler = defineHandler({
  json: CompanyCurrencyUpdateRequestSchema,
  response: CompanyCurrencySchema,
})

export const getSettingsCurrencies202609ExchangeRatesHandler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    fromCurrencyCode: z
      .enum([
        'AED',
        'AFN',
        'ALL',
        'AMD',
        'ANG',
        'AOA',
        'ARS',
        'AUD',
        'AWG',
        'AZN',
        'BAM',
        'BBD',
        'BDT',
        'BGN',
        'BHD',
        'BIF',
        'BMD',
        'BND',
        'BOB',
        'BOV',
        'BRL',
        'BSD',
        'BTN',
        'BWP',
        'BYN',
        'BZD',
        'CAD',
        'CDF',
        'CHE',
        'CHF',
        'CHW',
        'CLF',
        'CLP',
        'CNY',
        'COP',
        'COU',
        'CRC',
        'CUC',
        'CUP',
        'CVE',
        'CZK',
        'DJF',
        'DKK',
        'DOP',
        'DZD',
        'EGP',
        'ERN',
        'ETB',
        'EUR',
        'FJD',
        'FKP',
        'GBP',
        'GEL',
        'GHS',
        'GIP',
        'GMD',
        'GNF',
        'GTQ',
        'GYD',
        'HKD',
        'HNL',
        'HRK',
        'HTG',
        'HUF',
        'IDR',
        'ILS',
        'INR',
        'IQD',
        'IRR',
        'ISK',
        'JMD',
        'JOD',
        'JPY',
        'KES',
        'KGS',
        'KHR',
        'KMF',
        'KPW',
        'KRW',
        'KWD',
        'KYD',
        'KZT',
        'LAK',
        'LBP',
        'LKR',
        'LRD',
        'LSL',
        'LYD',
        'MAD',
        'MDL',
        'MGA',
        'MKD',
        'MMK',
        'MNT',
        'MOP',
        'MRU',
        'MUR',
        'MVR',
        'MWK',
        'MXN',
        'MXV',
        'MYR',
        'MZN',
        'NAD',
        'NGN',
        'NIO',
        'NOK',
        'NPR',
        'NZD',
        'OMR',
        'PAB',
        'PEN',
        'PGK',
        'PHP',
        'PKR',
        'PLN',
        'PYG',
        'QAR',
        'RON',
        'RSD',
        'RUB',
        'RWF',
        'SAR',
        'SBD',
        'SCR',
        'SDG',
        'SEK',
        'SGD',
        'SHP',
        'SLL',
        'SOS',
        'SRD',
        'SSP',
        'STN',
        'SVC',
        'SYP',
        'SZL',
        'THB',
        'TJS',
        'TMT',
        'TND',
        'TOP',
        'TRY',
        'TTD',
        'TWD',
        'TZS',
        'UAH',
        'UGX',
        'USD',
        'USN',
        'UYI',
        'UYU',
        'UZS',
        'VEF',
        'VND',
        'VUV',
        'WST',
        'XAF',
        'XAG',
        'XAU',
        'XBA',
        'XBB',
        'XBC',
        'XBD',
        'XCD',
        'XDR',
        'XOF',
        'XPD',
        'XPF',
        'XPT',
        'XSU',
        'XUA',
        'YER',
        'ZAR',
        'ZMW',
        'ZWL',
      ])
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .meta({ examples: [null] })
      .exactOptional(),
    toCurrencyCode: z
      .enum([
        'AED',
        'AFN',
        'ALL',
        'AMD',
        'ANG',
        'AOA',
        'ARS',
        'AUD',
        'AWG',
        'AZN',
        'BAM',
        'BBD',
        'BDT',
        'BGN',
        'BHD',
        'BIF',
        'BMD',
        'BND',
        'BOB',
        'BOV',
        'BRL',
        'BSD',
        'BTN',
        'BWP',
        'BYN',
        'BZD',
        'CAD',
        'CDF',
        'CHE',
        'CHF',
        'CHW',
        'CLF',
        'CLP',
        'CNY',
        'COP',
        'COU',
        'CRC',
        'CUC',
        'CUP',
        'CVE',
        'CZK',
        'DJF',
        'DKK',
        'DOP',
        'DZD',
        'EGP',
        'ERN',
        'ETB',
        'EUR',
        'FJD',
        'FKP',
        'GBP',
        'GEL',
        'GHS',
        'GIP',
        'GMD',
        'GNF',
        'GTQ',
        'GYD',
        'HKD',
        'HNL',
        'HRK',
        'HTG',
        'HUF',
        'IDR',
        'ILS',
        'INR',
        'IQD',
        'IRR',
        'ISK',
        'JMD',
        'JOD',
        'JPY',
        'KES',
        'KGS',
        'KHR',
        'KMF',
        'KPW',
        'KRW',
        'KWD',
        'KYD',
        'KZT',
        'LAK',
        'LBP',
        'LKR',
        'LRD',
        'LSL',
        'LYD',
        'MAD',
        'MDL',
        'MGA',
        'MKD',
        'MMK',
        'MNT',
        'MOP',
        'MRU',
        'MUR',
        'MVR',
        'MWK',
        'MXN',
        'MXV',
        'MYR',
        'MZN',
        'NAD',
        'NGN',
        'NIO',
        'NOK',
        'NPR',
        'NZD',
        'OMR',
        'PAB',
        'PEN',
        'PGK',
        'PHP',
        'PKR',
        'PLN',
        'PYG',
        'QAR',
        'RON',
        'RSD',
        'RUB',
        'RWF',
        'SAR',
        'SBD',
        'SCR',
        'SDG',
        'SEK',
        'SGD',
        'SHP',
        'SLL',
        'SOS',
        'SRD',
        'SSP',
        'STN',
        'SVC',
        'SYP',
        'SZL',
        'THB',
        'TJS',
        'TMT',
        'TND',
        'TOP',
        'TRY',
        'TTD',
        'TWD',
        'TZS',
        'UAH',
        'UGX',
        'USD',
        'USN',
        'UYI',
        'UYU',
        'UZS',
        'VEF',
        'VND',
        'VUV',
        'WST',
        'XAF',
        'XAG',
        'XAU',
        'XBA',
        'XBB',
        'XBC',
        'XBD',
        'XCD',
        'XDR',
        'XOF',
        'XPD',
        'XPF',
        'XPT',
        'XSU',
        'XUA',
        'YER',
        'ZAR',
        'ZMW',
        'ZWL',
      ])
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseExchangeRateForwardPagingSchema,
})

export const postSettingsCurrencies202609ExchangeRatesHandler = defineHandler({
  json: ExchangeRateCreateRequestSchema,
  response: ExchangeRateSchema,
})

export const postSettingsCurrencies202609ExchangeRatesBatchCreateHandler = defineHandler({
  json: BatchInputExchangeRateCreateRequestSchema,
  response: z.union([BatchResponseExchangeRateSchema, BatchResponseExchangeRateWithErrorsSchema]),
})

export const postSettingsCurrencies202609ExchangeRatesBatchReadHandler = defineHandler({
  json: BatchInputPublicObjectIdSchema,
  response: z.union([BatchResponseExchangeRateSchema, BatchResponseExchangeRateWithErrorsSchema]),
})

export const postSettingsCurrencies202609ExchangeRatesBatchUpdateHandler = defineHandler({
  json: BatchInputExchangeRateUpdateRequestSchema,
  response: z.union([BatchResponseExchangeRateSchema, BatchResponseExchangeRateWithErrorsSchema]),
})

export const getSettingsCurrencies202609ExchangeRatesCurrentHandler = defineHandler({
  response: CollectionResponseExchangeRateNoPagingSchema,
})

export const postSettingsCurrencies202609ExchangeRatesUpdateVisibilityHandler = defineHandler({
  json: CurrencyPairUpdateSchema,
})

export const getSettingsCurrencies202609ExchangeRatesExchangeRateIdHandler = defineHandler({
  param: z.object({ exchangeRateId: z.string().meta({ examples: [null] }) }),
  response: ExchangeRateSchema,
})

export const patchSettingsCurrencies202609ExchangeRatesExchangeRateIdHandler = defineHandler({
  param: z.object({ exchangeRateId: z.string().meta({ examples: [null] }) }),
  json: ExchangeRateMultiplierSchema,
  response: ExchangeRateSchema,
})
