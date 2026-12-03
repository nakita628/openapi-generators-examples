import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BeezUPCommonProductColumnFilterOperatorNameSchema = z
  .string()
  .meta({ description: 'Indicate the operator you want to make on the columnId' })

export type BeezUPCommonProductColumnFilterOperatorName = z.infer<
  typeof BeezUPCommonProductColumnFilterOperatorNameSchema
>

export const BeezUPCommonAdditionalProductFiltersValueSchema = z
  .object({
    operatorName: BeezUPCommonProductColumnFilterOperatorNameSchema.exactOptional(),
    values: z
      .array(z.string())
      .meta({
        description:
          'Must be null if the operator is "IsNull" or "IsNotNull".\nCan contains multiple value in case of "InList" operator. Otherwise a single value is expected.\n',
        examples: [['My value']],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      { '672644c7-5bd0-4e25-88c1-1f732bda5e4c': { operatorName: 'GreaterTo', values: ['100'] } },
    ],
  })

export type BeezUPCommonAdditionalProductFiltersValue = z.infer<
  typeof BeezUPCommonAdditionalProductFiltersValueSchema
>

export const BeezUPCommonAdditionalProductFiltersSchema = z
  .record(z.string(), BeezUPCommonAdditionalProductFiltersValueSchema)
  .meta({
    description:
      "Describe a filter on a product's column.\nThe key is the column identifier of your catalog or a custom column.\n",
  })

export type BeezUPCommonAdditionalProductFilters = z.infer<
  typeof BeezUPCommonAdditionalProductFiltersSchema
>

export const BeezUPCommonApiSettingsStatusSchema = z
  .enum(['warning', 'success', 'failed'])
  .meta({ examples: ['success'] })

export type BeezUPCommonApiSettingsStatus = z.infer<typeof BeezUPCommonApiSettingsStatusSchema>

export const BeezUPCommonBeezUPColumnNameSchema = z
  .string()
  .meta({ description: 'The BeezUP column name', examples: ['CategoryFirstLevel'] })

export type BeezUPCommonBeezUPColumnName = z.infer<typeof BeezUPCommonBeezUPColumnNameSchema>

export const BeezUPCommonCatalogCategoryFilterSchema = z.object({
  categoryPath: z
    .array(z.string())
    .meta({
      description: 'Indicates on which catalog category path you want to make the filter',
      examples: [['Maison', 'Chambre']],
    })
    .exactOptional(),
})

export type BeezUPCommonCatalogCategoryFilter = z.infer<
  typeof BeezUPCommonCatalogCategoryFilterSchema
>

export const BeezUPCommonCatalogCategoryIdSchema = z
  .guid()
  .meta({
    description: 'The catalog category identifier',
    examples: ['81a058a6-0451-4b79-84ef-94c58d0ed4ac'],
  })

export type BeezUPCommonCatalogCategoryId = z.infer<typeof BeezUPCommonCatalogCategoryIdSchema>

export const BeezUPCommonCatalogCategoryPathSchema = z
  .array(z.string())
  .meta({
    description: 'The catalog category path',
    examples: [['Vêtements', 'Femmes', 'Chaussures']],
  })

export type BeezUPCommonCatalogCategoryPath = z.infer<typeof BeezUPCommonCatalogCategoryPathSchema>

export const BeezUPCommonCatalogColumnIdSchema = z
  .guid()
  .meta({
    description: 'The catalog column identifier (catalog or custom column)',
    examples: ['bea7c21e-948b-4ac3-9ffd-4396e62c4163'],
  })

export type BeezUPCommonCatalogColumnId = z.infer<typeof BeezUPCommonCatalogColumnIdSchema>

export const BeezUPCommonCatalogColumnUserNameSchema = z
  .string()
  .meta({
    description: 'The catalog column named by the user (catalog or custom column)',
    examples: ['My title'],
  })

export type BeezUPCommonCatalogColumnUserName = z.infer<
  typeof BeezUPCommonCatalogColumnUserNameSchema
>

export const BeezUPCommonChannelIdSchema = z
  .guid()
  .meta({
    description: 'The channel identifier',
    examples: ['2dc136a7-0d3d-4cc9-a825-a28a42c53e28'],
  })

export type BeezUPCommonChannelId = z.infer<typeof BeezUPCommonChannelIdSchema>

export const BeezUPCommonHttpUrlSchema = z
  .string()
  .regex(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)
  .meta({
    description:
      'The URL <a href="https://en.wikipedia.org/wiki/URL">https://en.wikipedia.org/wiki/URL</a>',
    examples: ['http://www.mydomain.com'],
  })

export type BeezUPCommonHttpUrl = z.infer<typeof BeezUPCommonHttpUrlSchema>

export const BeezUPCommonChannelNameSchema = z
  .string()
  .meta({ description: 'The channel name', examples: ['Amazon FRA'] })

export type BeezUPCommonChannelName = z.infer<typeof BeezUPCommonChannelNameSchema>

export const BeezUPCommonChannelBasicInfoSchema = z
  .object({
    channelId: BeezUPCommonChannelIdSchema,
    channelImageUrl: BeezUPCommonHttpUrlSchema,
    channelName: BeezUPCommonChannelNameSchema,
  })
  .meta({ description: 'The basic info related to a channel' })

export type BeezUPCommonChannelBasicInfo = z.infer<typeof BeezUPCommonChannelBasicInfoSchema>

export const BeezUPCommonChannelCatalogIdSchema = z
  .guid()
  .meta({
    description: 'The channel catalog identifier',
    examples: ['6d6b04de-406b-4539-8e7e-bf3e8da5dfb0'],
  })

export type BeezUPCommonChannelCatalogId = z.infer<typeof BeezUPCommonChannelCatalogIdSchema>

export const BeezUPCommonChannelCategoryFilterSchema = z.object({
  categoryPath: z
    .array(z.string())
    .meta({
      description: 'Indicates on which channel category path you want to make the filter',
      examples: [['Home', 'Bedroom']],
    })
    .exactOptional(),
})

export type BeezUPCommonChannelCategoryFilter = z.infer<
  typeof BeezUPCommonChannelCategoryFilterSchema
>

export const BeezUPCommonChannelCategoryIdSchema = z
  .guid()
  .meta({ examples: ['24f508da-a069-4467-b9d3-15baebe9bac7'] })

export type BeezUPCommonChannelCategoryId = z.infer<typeof BeezUPCommonChannelCategoryIdSchema>

export const BeezUPCommonChannelCategoryPathSchema = z
  .array(z.string())
  .meta({ description: 'The channel category path', examples: [['Clothing', 'Women', 'Shoes']] })

export type BeezUPCommonChannelCategoryPath = z.infer<typeof BeezUPCommonChannelCategoryPathSchema>

export const BeezUPCommonChannelColumnIdSchema = z
  .guid()
  .meta({
    description: 'The channel column identifier',
    examples: ['8a76f06a-fefc-4c0d-bcfe-b210f1482977'],
  })

export type BeezUPCommonChannelColumnId = z.infer<typeof BeezUPCommonChannelColumnIdSchema>

export const BeezUPCommonChannelColumnNameSchema = z
  .string()
  .meta({ description: 'The channel column name', examples: ['NAME'] })

export type BeezUPCommonChannelColumnName = z.infer<typeof BeezUPCommonChannelColumnNameSchema>

export const BeezUPCommonColumnDataTypeSchema = z
  .enum([
    'String',
    'Url',
    'Text',
    'Decimal',
    'DateTime',
    'Int',
    'SpecialInt',
    'InStock',
    'Unknown',
    'ImageUrl',
  ])
  .default('String')
  .meta({
    description: 'Data type of the column, will be used for parsing and for consolidation proces',
    examples: ['String'],
  })

export type BeezUPCommonColumnDataType = z.infer<typeof BeezUPCommonColumnDataTypeSchema>

export const BeezUPCommonColumnImportanceSchema = z
  .enum(['Required', 'Recommended', 'Optional'])
  .default('Optional')
  .meta({ description: 'Importance of the column', examples: ['Required'] })

export type BeezUPCommonColumnImportance = z.infer<typeof BeezUPCommonColumnImportanceSchema>

export const BeezUPCommonCountryIsoCodeAlpha3Schema = z
  .string()
  .meta({
    description:
      'The country iso code alpha 3 <a href="https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3">(ISO 3166-1_alpha-3)</a>',
    examples: ['FRA'],
  })

export type BeezUPCommonCountryIsoCodeAlpha3 = z.infer<
  typeof BeezUPCommonCountryIsoCodeAlpha3Schema
>

export const BeezUPCommonCurrencyCodeSchema = z
  .string()
  .meta({
    description:
      'The currency code <a href="https://en.wikipedia.org/wiki/ISO_4217">(ISO 4217)</a>\n',
    examples: ['EUR'],
  })

export type BeezUPCommonCurrencyCode = z.infer<typeof BeezUPCommonCurrencyCodeSchema>

export const BeezUPCommonDocUrlSchema = z
  .url()
  .meta({
    description: 'The documentation related to this operation.',
    examples: ['https://api-docs.beezup.com/#operation/EnableChannelCatalog'],
  })

export type BeezUPCommonDocUrl = z.infer<typeof BeezUPCommonDocUrlSchema>

export const BeezUPCommonEmailSchema = z
  .email()
  .regex(/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/)
  .meta({ description: 'The email', examples: ['paulsimon@mysupercompany.com'] })

export type BeezUPCommonEmail = z.infer<typeof BeezUPCommonEmailSchema>

export const BeezUPCommonUserErrorMessageSchema = z.object({
  arguments: z
    .array(
      z.object({
        name: z
          .string()
          .meta({
            description: 'The key of the parameter',
            examples: ['currentCatalogImportationId'],
          }),
        value: z
          .object({})
          .meta({ description: 'The value of the parameter. Depending to the type.' }),
      }),
    )
    .meta({ description: 'a dictionary string/object' })
    .exactOptional(),
  code: z
    .string()
    .meta({
      description: "the error code. The error code can be a pattern containing the argument's name",
      examples: ['CatalogImportationAlreadyInProgress(ExecutionId currentCatalogImportationId)'],
    }),
  cultureName: z
    .string()
    .meta({
      description: 'If the error is translated, the culture name will be indicated',
      examples: ['en'],
    })
    .exactOptional(),
  docUrl: BeezUPCommonDocUrlSchema.exactOptional(),
  message: z
    .string()
    .meta({
      description: 'The error message',
      examples: [
        'There is already an importation in progress: b24d0dd8-a561-478a-9b26-34f573f03527\n',
      ],
    }),
})

export type BeezUPCommonUserErrorMessage = z.infer<typeof BeezUPCommonUserErrorMessageSchema>

export const BeezUPCommonErrorResponseMessageSchema = z.object({
  errors: z.array(BeezUPCommonUserErrorMessageSchema),
})

export type BeezUPCommonErrorResponseMessage = z.infer<
  typeof BeezUPCommonErrorResponseMessageSchema
>

export const BeezUPCommonExceptionDetailSchema = z.object({
  helpLink: z.string().exactOptional(),
  message: z.string().exactOptional(),
  stackTrace: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type BeezUPCommonExceptionDetail = z.infer<typeof BeezUPCommonExceptionDetailSchema>

export const BeezUPCommonErrorSummarySchema = z.object({
  errorArguments: z.record(z.string(), z.string()).exactOptional(),
  errorCode: z.string().exactOptional(),
  errorGuid: z.uuid().exactOptional(),
  errorMessage: z.string().exactOptional(),
  exceptionDetail: BeezUPCommonExceptionDetailSchema.exactOptional(),
  objectName: z.string().exactOptional(),
  propertyName: z.string().exactOptional(),
  propertyValue: z.string().exactOptional(),
  source: z.string().exactOptional(),
  technicalErrorMessage: z.string().exactOptional(),
  utcDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type BeezUPCommonErrorSummary = z.infer<typeof BeezUPCommonErrorSummarySchema>

export const BeezUPCommonHrefSchema = z
  .string()
  .meta({
    description: 'Indicate the relative uri for this link',
    examples: ['/v2/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}'],
  })

export type BeezUPCommonHref = z.infer<typeof BeezUPCommonHrefSchema>

export const BeezUPCommonHttpMethodSchema = z
  .enum(['GET', 'POST', 'PATCH', 'DELETE', 'PUT', 'HEAD'])
  .default('GET')
  .meta({ description: 'Indicate the http method to use on this link', examples: ['GET'] })

export type BeezUPCommonHttpMethod = z.infer<typeof BeezUPCommonHttpMethodSchema>

export const BeezUPCommonInfoSummarySchema = z.object({
  informationArguments: z.record(z.string(), z.string()).exactOptional(),
  informationCode: z.string().exactOptional(),
  informationMessage: z.string().exactOptional(),
  objectName: z.string().exactOptional(),
  propertyName: z.string().exactOptional(),
  propertyValue: z.string().exactOptional(),
})

export type BeezUPCommonInfoSummary = z.infer<typeof BeezUPCommonInfoSummarySchema>

export const BeezUPCommonSuccessSummarySchema = z.object({
  objectName: z.string().exactOptional(),
  propertyName: z.string().exactOptional(),
  propertyValue: z.string().exactOptional(),
  successArguments: z.record(z.string(), z.string()).exactOptional(),
  successCode: z.string().exactOptional(),
  successMessage: z.string().exactOptional(),
})

export type BeezUPCommonSuccessSummary = z.infer<typeof BeezUPCommonSuccessSummarySchema>

export const BeezUPCommonWarningSummarySchema = z.object({
  technicalErrorMessage: z.string().exactOptional(),
  warningArguments: z.record(z.string(), z.string()).exactOptional(),
  warningCode: z.string().exactOptional(),
  warningMessage: z.string().exactOptional(),
})

export type BeezUPCommonWarningSummary = z.infer<typeof BeezUPCommonWarningSummarySchema>

export const BeezUPCommonInfoSummariesSchema = z.object({
  errors: z.array(BeezUPCommonErrorSummarySchema).exactOptional(),
  informations: z.array(BeezUPCommonInfoSummarySchema).exactOptional(),
  successes: z.array(BeezUPCommonSuccessSummarySchema).exactOptional(),
  warnings: z.array(BeezUPCommonWarningSummarySchema).exactOptional(),
})

export type BeezUPCommonInfoSummaries = z.infer<typeof BeezUPCommonInfoSummariesSchema>

export const BeezUPCommonLOVLink3Schema = z
  .object({
    href: z
      .url()
      .meta({
        description: 'Indicate the uri to the list of value',
        examples: ['/v2/public/Go2CultureName'],
      }),
    method: BeezUPCommonHttpMethodSchema.exactOptional(),
  })
  .meta({ description: 'Describe the way you have to follow to get access to the LOV' })

export type BeezUPCommonLOVLink3 = z.infer<typeof BeezUPCommonLOVLink3Schema>

export const BeezUPCommonOperationIdSchema = z
  .string()
  .meta({ description: 'The operationId to call.', examples: ['GetOrder'] })

export type BeezUPCommonOperationId = z.infer<typeof BeezUPCommonOperationIdSchema>

export const BeezUPCommonParameterInSchema = z
  .enum(['path', 'header', 'query', 'body'])
  .meta({
    description:
      '* path: if the parameter must be pass in the path uri\n* header: if the parameter must be passed in http header\n* query: if the parameter must be passed in querystring\n* body: if the paramter must be passed in the body\n',
    examples: ['path'],
  })

export type BeezUPCommonParameterIn = z.infer<typeof BeezUPCommonParameterInSchema>

export const BeezUPCommonParameterTypeSchema = z
  .enum(['string', 'integer', 'number', 'boolean', 'object', 'array', 'date', 'date-time'])
  .default('string')
  .meta({ description: 'The value type of the parameter', examples: ['string'] })

export type BeezUPCommonParameterType = z.infer<typeof BeezUPCommonParameterTypeSchema>

export const BeezUPCommonLinkParameterProperty3Schema = z.object({
  description: z
    .string()
    .meta({ description: 'description of the parameter', examples: ['the store identifier'] })
    .exactOptional(),
  label: z
    .string()
    .meta({
      description:
        'The label corresponding to the link parameter property. This label is automatically translated based on the Accept-Language http header.',
      examples: ['The translated label'],
    })
    .exactOptional(),
  lovLink: BeezUPCommonLOVLink3Schema.exactOptional(),
  lovRequired: z
    .boolean()
    .meta({
      description:
        "If true, you MUST use indicate a value from the list of values otherwise it's a freetext",
      examples: ['true'],
    })
    .exactOptional(),
  required: z
    .boolean()
    .meta({ examples: ['true'] })
    .exactOptional(),
  schema: z
    .string()
    .meta({ description: 'schema of the parameter', examples: ['orderListRequest'] })
    .exactOptional(),
  type: BeezUPCommonParameterTypeSchema,
  value: z
    .object({})
    .meta({
      description: 'The value of the parameter. It can be an integer a string or an object.',
    })
    .exactOptional(),
})

export type BeezUPCommonLinkParameterProperty3 = z.infer<
  typeof BeezUPCommonLinkParameterProperty3Schema
>

export const BeezUPCommonLinkParameter3Schema = z.object({
  description: z
    .string()
    .meta({ description: 'description of the parameter', examples: ['the store identifier'] })
    .exactOptional(),
  in: BeezUPCommonParameterInSchema,
  label: z
    .string()
    .meta({
      description:
        'The label corresponding to the link parameter. This label is automatically translated based on the Accept-Language http header.',
      examples: ['The translated label'],
    })
    .exactOptional(),
  lovLink: BeezUPCommonLOVLink3Schema.exactOptional(),
  lovRequired: z
    .boolean()
    .meta({
      description:
        "If true, you MUST indicate a value from the list of values otherwise it's a freetext",
      examples: ['true'],
    })
    .exactOptional(),
  properties: z
    .record(z.string(), BeezUPCommonLinkParameterProperty3Schema)
    .meta({
      description:
        'If the parameter is an object with flexible properties (additionProperties/dictionary), we will describe the properties of the object.',
      examples: [{ shipOrder: { type: 'string' } }],
    })
    .exactOptional(),
  required: z
    .boolean()
    .default(false)
    .meta({ examples: ['true'] })
    .exactOptional(),
  schema: z
    .string()
    .meta({ description: 'schema of the parameter', examples: ['orderListRequest'] })
    .exactOptional(),
  type: BeezUPCommonParameterTypeSchema.exactOptional(),
  value: z
    .object({})
    .meta({
      description: 'The value of the parameter. It can be an integer a string or an object.',
    })
    .exactOptional(),
})

export type BeezUPCommonLinkParameter3 = z.infer<typeof BeezUPCommonLinkParameter3Schema>

export const BeezUPCommonLink3Schema = z.object({
  allOptionalParamsProvided: z
    .boolean()
    .meta({ description: 'indicates whether all optionals params have been provided' })
    .exactOptional(),
  allRequiredParamsProvided: z
    .boolean()
    .meta({ description: 'indicates whether all required params have been provided' })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'The description of the link', examples: ['This is a description link'] })
    .exactOptional(),
  docUrl: BeezUPCommonDocUrlSchema.exactOptional(),
  href: BeezUPCommonHrefSchema,
  info: BeezUPCommonInfoSummariesSchema.exactOptional(),
  label: z
    .string()
    .meta({
      description:
        'The label corresponding to the link. This label is automatically translated based on the Accept-Language http header.',
      examples: ['The translated label'],
    })
    .exactOptional(),
  method: BeezUPCommonHttpMethodSchema.exactOptional(),
  operationId: BeezUPCommonOperationIdSchema.exactOptional(),
  parameters: z.record(z.string(), BeezUPCommonLinkParameter3Schema).exactOptional(),
  urlTemplated: z
    .boolean()
    .meta({ description: 'indicates whether the href is templated or not' })
    .exactOptional(),
})

export type BeezUPCommonLink3 = z.infer<typeof BeezUPCommonLink3Schema>

export const BeezUPCommonListOfValueItemSchema = z
  .object({
    codeIdentifier: z.string().meta({ examples: ['FRA'] }),
    intIdentifier: z.int32().meta({ examples: ['1'] }),
    position: z
      .int32()
      .meta({ examples: ['1'] })
      .exactOptional(),
    translationText: z
      .string()
      .meta({ examples: ['France'] })
      .exactOptional(),
  })
  .meta({ description: 'This object is used by LOV apis' })

export type BeezUPCommonListOfValueItem = z.infer<typeof BeezUPCommonListOfValueItemSchema>

export const BeezUPCommonMarketplaceAccountIdSchema = z
  .int32()
  .meta({
    description:
      'The marketplace account identifier in BeezUP. This account identifier is based on your api settings.',
    examples: ['1234'],
  })

export type BeezUPCommonMarketplaceAccountId = z.infer<
  typeof BeezUPCommonMarketplaceAccountIdSchema
>

export const BeezUPCommonMarketplaceBusinessCodeSchema = z
  .string()
  .meta({
    description:
      'In an marketplace technical code like CDiscount you can have several marketplaces like GO SPORT, etc. We identify them by a business code.',
    examples: ['GOSPORT'],
  })

export type BeezUPCommonMarketplaceBusinessCode = z.infer<
  typeof BeezUPCommonMarketplaceBusinessCodeSchema
>

export const BeezUPCommonMarketplaceTechnicalCodeSchema = z
  .string()
  .meta({ description: 'The technical code of the marketplace.', examples: ['Amazon'] })

export type BeezUPCommonMarketplaceTechnicalCode = z.infer<
  typeof BeezUPCommonMarketplaceTechnicalCodeSchema
>

export const BeezUPCommonPageNumberSchema = z
  .int32()
  .min(1)
  .default(1)
  .meta({ description: 'Indicates the page number', examples: ['1'] })

export type BeezUPCommonPageNumber = z.infer<typeof BeezUPCommonPageNumberSchema>

export const BeezUPCommonPageSizeSchema = z
  .int32()
  .min(25)
  .max(100)
  .default(100)
  .meta({ description: 'Indicate the item count per page', examples: ['100'] })

export type BeezUPCommonPageSize = z.infer<typeof BeezUPCommonPageSizeSchema>

export const BeezUPCommonPaginationResultLinksSchema = z
  .object({
    first: BeezUPCommonLink3Schema,
    last: BeezUPCommonLink3Schema,
    next: BeezUPCommonLink3Schema.exactOptional(),
    previous: BeezUPCommonLink3Schema.exactOptional(),
  })
  .meta({ description: "The navigation links 'first', 'last', 'next', 'previous'" })

export type BeezUPCommonPaginationResultLinks = z.infer<
  typeof BeezUPCommonPaginationResultLinksSchema
>

export const BeezUPCommonPaginationResultSchema = z
  .object({
    entryCount: z
      .int()
      .min(0)
      .meta({ description: 'The entry count currently returned', examples: ['25'] }),
    links: BeezUPCommonPaginationResultLinksSchema,
    pageCount: z
      .int()
      .min(0)
      .meta({ description: 'The page count', examples: ['38'] }),
    totalEntryCount: z
      .int()
      .min(0)
      .meta({ description: 'The total entry count', examples: ['943'] }),
  })
  .meta({
    examples: [
      {
        entryCount: '25',
        links: {
          first: {
            href: '/v2/user/marketplaces/orders/list/full',
            method: 'POST',
            parameters: [
              {
                in: 'body',
                name: 'request',
                schema: 'orderListRequest',
                type: 'object',
                value: {
                  beginPeriodUtcDate: '2014-08-25T07:32:31.584Z',
                  endPeriodUtcDate: '2014-09-24T07:32:31.584Z',
                  pageNumber: '1',
                  pageSize: '25',
                },
              },
            ],
          },
          last: {
            href: '/v2/user/marketplaces/orders/list/full',
            method: 'POST',
            parameters: [
              {
                in: 'body',
                name: 'request',
                schema: 'orderListRequest',
                type: 'object',
                value: {
                  beginPeriodUtcDate: '2014-08-25T07:32:31.584Z',
                  endPeriodUtcDate: '2014-09-24T07:32:31.584Z',
                  pageNumber: '38',
                  pageSize: '25',
                },
              },
            ],
          },
          next: {
            href: '/v2/user/marketplaces/orders/list/full',
            method: 'POST',
            parameters: [
              {
                in: 'body',
                name: 'request',
                schema: 'orderListRequest',
                type: 'object',
                value: {
                  beginPeriodUtcDate: '2014-08-25T07:32:31.584Z',
                  endPeriodUtcDate: '2014-09-24T07:32:31.584Z',
                  pageNumber: '2',
                  pageSize: '25',
                },
              },
            ],
          },
        },
        pageCount: '38',
        totalEntryCount: '943',
      },
    ],
  })

export type BeezUPCommonPaginationResult = z.infer<typeof BeezUPCommonPaginationResultSchema>

export const BeezUPCommonProductBasicInfoSchema = z
  .object({
    productExists: z
      .boolean()
      .meta({
        description: 'Indicates if the product still exists in your catalog',
        examples: ['true'],
      }),
    productId: z
      .guid()
      .meta({
        description: 'The product identifier',
        examples: ['00000000-0000-0000-0000-000000000000'],
      }),
    productImageUrl: z
      .url()
      .meta({
        description: 'The product image Url',
        examples: [
          'http://i2.cdscdn.com/pdt2/3/9/0/1/550x550/hai6901018043390/rw/haier-b20fwrss-refrigerateur-americain.jpg',
        ],
      })
      .exactOptional(),
    productSku: z.string().meta({ description: 'The product SKU', examples: ['SKU1234'] }),
    productTitle: z
      .string()
      .meta({ description: 'The product tile', examples: ['My supert product'] }),
  })
  .meta({ description: 'The basic information related to a product' })

export type BeezUPCommonProductBasicInfo = z.infer<typeof BeezUPCommonProductBasicInfoSchema>

export const BeezUPCommonProductIdSchema = z
  .guid()
  .meta({
    description: 'The product identifier',
    examples: ['578419df-1bbf-41a6-96fa-862e42182b67'],
  })

export type BeezUPCommonProductId = z.infer<typeof BeezUPCommonProductIdSchema>

export const BeezUPCommonStoreIdSchema = z
  .guid()
  .meta({ description: 'The store identifier', examples: ['64f43358-63a1-47f7-97ec-0301fc39956b'] })

export type BeezUPCommonStoreId = z.infer<typeof BeezUPCommonStoreIdSchema>

export const BeezUPCommonUserIdSchema = z
  .guid()
  .meta({ description: 'The user identifier', examples: ['8a7fbdec-9e71-472e-9974-27d5c1d57cf8'] })

export type BeezUPCommonUserId = z.infer<typeof BeezUPCommonUserIdSchema>

export const HttpMethodSchema = z
  .enum(['GET', 'POST', 'PATCH', 'DELETE', 'PUT', 'HEAD'])
  .default('GET')
  .meta({ description: 'Indicate the http method to use on this link', examples: ['GET'] })

export type HttpMethod = z.infer<typeof HttpMethodSchema>

export const LOVLink3Schema = z
  .object({
    href: z
      .url()
      .meta({
        description: 'Indicate the uri to the list of value',
        examples: ['/merchant/lov/v1/Go2CultureName'],
      }),
    method: HttpMethodSchema.exactOptional(),
  })
  .meta({ description: 'Describe the way you have to follow to get access to the LOV' })

export type LOVLink3 = z.infer<typeof LOVLink3Schema>

export const AccountIdSchema = z
  .int32()
  .meta({
    description:
      'The marketplace account identifier in BeezUP. This account identifier is based on your api settings.',
    examples: ['1234'],
  })

export type AccountId = z.infer<typeof AccountIdSchema>

export const AccountingEmailsSchema = z
  .array(BeezUPCommonEmailSchema)
  .meta({
    description: 'Your company accounting emails',
    examples: [['myaccountemail@mysupercompany.com']],
  })

export type AccountingEmails = z.infer<typeof AccountingEmailsSchema>

export const AddressSchema = z
  .string()
  .meta({ description: 'Your address', examples: ['21 jump street'] })

export type Address = z.infer<typeof AddressSchema>

export const CitySchema = z
  .string()
  .meta({ description: 'Your address city', examples: ['New-York'] })

export type City = z.infer<typeof CitySchema>

export const CompanySchema = z
  .string()
  .meta({ description: 'Your company name', examples: ['My super company'] })

export type Company = z.infer<typeof CompanySchema>

export const PostalCodeSchema = z
  .string()
  .meta({ description: 'Your address postal code', examples: ['13014'] })

export type PostalCode = z.infer<typeof PostalCodeSchema>

export const VatNumberSchema = z
  .string()
  .meta({
    description:
      'Your company VATNumber. Used for french company. This number is checked with official web service before being saved.',
    examples: ['1234567890'],
  })

export type VatNumber = z.infer<typeof VatNumberSchema>

export const CompanyInfoSchema = z.object({
  accountingEmails: AccountingEmailsSchema.exactOptional(),
  address: AddressSchema,
  city: CitySchema,
  company: CompanySchema,
  countryIsoCodeAlpha3: BeezUPCommonCountryIsoCodeAlpha3Schema,
  postalCode: PostalCodeSchema,
  vatNumber: VatNumberSchema.exactOptional(),
})

export type CompanyInfo = z.infer<typeof CompanyInfoSchema>

export const LinksActivateUserAccountLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/customer/account/activate', method: 'POST' }] }),
)

export type LinksActivateUserAccountLink = z.infer<typeof LinksActivateUserAccountLinkSchema>

export const LinksChangeEmailLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/customer/account/changeEmail', method: 'POST' }] }),
)

export type LinksChangeEmailLink = z.infer<typeof LinksChangeEmailLinkSchema>

export const LinksChangePasswordLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({ examples: [{ href: '/v2/user/customer/account/changePassword', method: 'POST' }] }),
)

export type LinksChangePasswordLink = z.infer<typeof LinksChangePasswordLinkSchema>

export const LinksGetCreditCardInfoLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/customer/account/creditCardInfo', method: 'GET' }] }),
)

export type LinksGetCreditCardInfoLink = z.infer<typeof LinksGetCreditCardInfoLinkSchema>

export const LinksGetProfilePictureInfoLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({ examples: [{ href: '/v2/user/customer/account/profilePictureInfo', method: 'GET' }] }),
)

export type LinksGetProfilePictureInfoLink = z.infer<typeof LinksGetProfilePictureInfoLinkSchema>

export const LinksSaveCompanyInfoLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/customer/account/companyInfo', method: 'PUT' }] }),
)

export type LinksSaveCompanyInfoLink = z.infer<typeof LinksSaveCompanyInfoLinkSchema>

export const LinksSaveCreditCardInfoLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/customer/account/creditCardInfo', method: 'PUT' }] }),
)

export type LinksSaveCreditCardInfoLink = z.infer<typeof LinksSaveCreditCardInfoLinkSchema>

export const LinksSavePersonalInfoLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/customer/account/personalInfo', method: 'PUT' }] }),
)

export type LinksSavePersonalInfoLink = z.infer<typeof LinksSavePersonalInfoLinkSchema>

export const LinksSaveProfilePictureInfoLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({ examples: [{ href: '/v2/user/customer/account/profilePictureInfo', method: 'PUT' }] }),
)

export type LinksSaveProfilePictureInfoLink = z.infer<typeof LinksSaveProfilePictureInfoLinkSchema>

export const LinksGetUserAccountInfoLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/customer/account', method: 'GET' }] }),
)

export type LinksGetUserAccountInfoLink = z.infer<typeof LinksGetUserAccountInfoLinkSchema>

export const AccountInfoLinksSchema = z
  .object({
    activateUserAccount: LinksActivateUserAccountLinkSchema.exactOptional(),
    changeEmail: LinksChangeEmailLinkSchema,
    changePassword: LinksChangePasswordLinkSchema,
    getCreditCardInfo: LinksGetCreditCardInfoLinkSchema,
    getProfilePictureInfo: LinksGetProfilePictureInfoLinkSchema,
    saveCompanyInfo: LinksSaveCompanyInfoLinkSchema,
    saveCreditCardInfo: LinksSaveCreditCardInfoLinkSchema,
    savePersonalInfo: LinksSavePersonalInfoLinkSchema,
    saveProfilePictureInfo: LinksSaveProfilePictureInfoLinkSchema,
    self: LinksGetUserAccountInfoLinkSchema,
  })
  .meta({ description: 'The different actions you can make on this account' })

export type AccountInfoLinks = z.infer<typeof AccountInfoLinksSchema>

export const BeezUPTimeZoneIdSchema = z
  .int32()
  .meta({
    description: 'The time zone identifier based on the list of values /v2/user/lov/BeezUPTimeZone',
    examples: ['79'],
  })

export type BeezUPTimeZoneId = z.infer<typeof BeezUPTimeZoneIdSchema>

export const FirstNameSchema = z
  .string()
  .meta({ description: 'Your first name', examples: ['Paul'] })

export type FirstName = z.infer<typeof FirstNameSchema>

export const LastNameSchema = z
  .string()
  .meta({ description: 'Your last name', examples: ['Simon'] })

export type LastName = z.infer<typeof LastNameSchema>

export const PhoneNumberSchema = z
  .string()
  .meta({ description: 'Your phone number', examples: ['5551234'] })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const WhatIDoSchema = z
  .string()
  .meta({ description: 'Your role in your company', examples: ["I'm the Manager on this company"] })

export type WhatIDo = z.infer<typeof WhatIDoSchema>

export const PersonalInfoSchema = z.object({
  beezUPTimeZoneId: BeezUPTimeZoneIdSchema,
  firstName: FirstNameSchema,
  lastName: LastNameSchema,
  phoneNumber: PhoneNumberSchema,
  whatIDo: WhatIDoSchema.exactOptional(),
})

export type PersonalInfo = z.infer<typeof PersonalInfoSchema>

export const ProfilePictureUrlSchema = z
  .string()
  .regex(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)
  .meta({
    description: 'Indicate the url of your picture profil',
    examples: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Marlon_Brando_%28cropped%29.jpg/220px-Marlon_Brando_%28cropped%29.jpg',
    ],
  })

export type ProfilePictureUrl = z.infer<typeof ProfilePictureUrlSchema>

export const AccountStatusSchema = z
  .enum(['Active', 'SystemBlocked', 'UserBlocked', 'NotActivated'])
  .meta({
    description:
      'The account status\n* Active:  When the account is active\n* SystemBlocked:  When all stores on the account are blocked by the system\n* UserBlocked: When all stores on the account are blocked on GO not on the system\n* NotActivated: When the email is not verified\n',
    examples: ['Active'],
  })

export type AccountStatus = z.infer<typeof AccountStatusSchema>

export const AccountInfoSchema = z.object({
  commercialOwnerEmail: BeezUPCommonEmailSchema.exactOptional(),
  companyInfo: CompanyInfoSchema.exactOptional(),
  email: BeezUPCommonEmailSchema,
  info: BeezUPCommonInfoSummariesSchema.exactOptional(),
  links: AccountInfoLinksSchema,
  personalInfo: PersonalInfoSchema.exactOptional(),
  profilePictureUrl: ProfilePictureUrlSchema.exactOptional(),
  status: AccountStatusSchema,
  userId: BeezUPCommonUserIdSchema,
})

export type AccountInfo = z.infer<typeof AccountInfoSchema>

export const LinksGetPublicationsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [{ href: '/v2/user/marketplaces/channelcatalogs/publications/Amazon/123/history' }],
    }),
)

export type LinksGetPublicationsLink = z.infer<typeof LinksGetPublicationsLinkSchema>

export const AccountPublicationsLinksSchema = z.object({ self: LinksGetPublicationsLinkSchema })

export type AccountPublicationsLinks = z.infer<typeof AccountPublicationsLinksSchema>

export const FeedTypeSchema = z
  .enum(['Products', 'Inventory', 'Pricing', 'Images', 'Relationships', 'Unpublish', 'Offers'])
  .meta({ description: 'The Feed Type', examples: ['Offers'] })

export type FeedType = z.infer<typeof FeedTypeSchema>

export const PublicationFeedReportingSchema = z
  .object({
    completed: z
      .boolean()
      .meta({ description: 'Indicates if the publication is completed or not', examples: ['true'] })
      .exactOptional(),
    endUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The feed publication end time (UTC timezone)',
        examples: ['2016-02-13T12:02:00Z'],
      })
      .exactOptional(),
    errorMessage: z
      .string()
      .meta({ description: 'The error message', examples: [''] })
      .exactOptional(),
    exportedProducts: z
      .int32()
      .meta({ description: 'The product count downloaded from BeezUP Export', examples: ['10142'] })
      .exactOptional(),
    failedItems: z
      .int32()
      .meta({
        description: 'The item count (products or offers) the marketplace flagged as failed',
        examples: ['1'],
      })
      .exactOptional(),
    feedType: FeedTypeSchema,
    htmlReportGenerationErrorMessage: z
      .string()
      .meta({
        description: 'The error message if the Html Report generation failed',
        examples: ['Example error message'],
      })
      .exactOptional(),
    htmlReportUrl: z
      .url()
      .meta({
        description: 'The Url for the Html Report generated',
        examples: ['http://www.myreporthtml.com'],
      })
      .exactOptional(),
    processingStatus: z.string().meta({ description: 'The processing status', examples: ['Done'] }),
    publishedItems: z
      .int32()
      .meta({
        description: 'The item count (products or offers) the marketplace flagged as successful',
        examples: ['10041'],
      })
      .exactOptional(),
    publishedItemsWithWarning: z
      .int32()
      .meta({
        description:
          'The item count (products or offers) the marketplace flagged as successful with warnings',
        examples: ['123'],
      })
      .exactOptional(),
    startUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The feed publication start time (UTC timezone)',
        examples: ['2016-02-13T12:01:11Z'],
      }),
    transmittedItems: z
      .int32()
      .meta({
        description: 'The item count (products or offers) sent to the marketplace',
        examples: ['10042'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Publication feed reporting' })

export type PublicationFeedReporting = z.infer<typeof PublicationFeedReportingSchema>

export const PublicationTypeSchema = z
  .enum(['PublishProducts', 'PublishOffers', 'Unpublish'])
  .meta({ description: 'The Publication Type', examples: ['PublishOffers'] })

export type PublicationType = z.infer<typeof PublicationTypeSchema>

export const PublicationReportingSchema = z
  .object({
    feeds: z
      .array(PublicationFeedReportingSchema)
      .meta({
        description: 'The feeds that were published',
        examples: [
          [
            {
              endUtcDate: '2016-02-13T12:02:00Z',
              errorMessage: '',
              exportedProducts: '10142',
              failedItems: '1',
              feedType: 'Offers',
              htmlReportGenerationErrorMessage: '',
              htmlReportUrl: 'http://www.myreporthtml.com',
              processingStatus: 'Done',
              publishedItems: '10041',
              publishedItemsWithWarning: '123',
              startUtcDate: '2016-02-13T12:01:11Z',
              transmittedItems: '10042',
            },
          ],
        ],
      }),
    publicationType: PublicationTypeSchema,
  })
  .meta({ description: 'Model for a publication reporting, can have multiple feeds' })

export type PublicationReporting = z.infer<typeof PublicationReportingSchema>

export const AccountPublicationsSchema = z
  .object({
    links: AccountPublicationsLinksSchema,
    publications: z.array(PublicationReportingSchema).meta({
      description: 'The recent publications for the requested account',
      examples: [
        [
          {
            feeds: [
              {
                endUtcDate: '2016-02-13T12:02:00Z',
                errorMessage: '',
                exportedProducts: '10142',
                failedItems: '1',
                feedType: 'Offers',
                htmlReportGenerationErrorMessage: '',
                htmlReportUrl: 'http://www.myreporthtml.com',
                processingStatus: 'Done',
                publishedItems: '10041',
                publishedItemsWithWarning: '123',
                startUtcDate: '2016-02-13T12:01:11Z',
                transmittedItems: '10042',
              },
              {
                endUtcDate: '2016-02-13T12:02:00Z',
                errorMessage: '',
                exportedProducts: '10142',
                failedItems: '1',
                feedType: 'Inventory',
                htmlReportGenerationErrorMessage: '',
                htmlReportUrl: 'http://www.myreporthtml.com',
                processingStatus: 'Done',
                publishedItems: '10041',
                publishedItemsWithWarning: '123',
                startUtcDate: '2016-02-13T12:01:11Z',
                transmittedItems: '10042',
              },
              {
                errorMessage: '',
                exportedProducts: '10142',
                failedItems: '1',
                feedType: 'Pricing',
                htmlReportGenerationErrorMessage: '',
                htmlReportUrl: 'http://www.myreporthtml.com',
                processingStatus: 'InProgress',
                publishedItems: '10041',
                publishedItemsWithWarning: '123',
                startUtcDate: '2016-02-13T12:01:11Z',
                transmittedItems: '10042',
              },
            ],
            publicationType: 'PublishOffers',
          },
          {
            feeds: [
              {
                endUtcDate: '2016-02-13T12:02:00Z',
                errorMessage: '',
                exportedProducts: '10142',
                failedItems: '1',
                feedType: 'Product',
                htmlReportGenerationErrorMessage: '',
                htmlReportUrl: 'http://www.myreporthtml.com',
                processingStatus: 'Done',
                publishedItems: '10041',
                publishedItemsWithWarning: '123',
                startUtcDate: '2016-02-13T12:01:11Z',
                transmittedItems: '10042',
              },
              {
                endUtcDate: '2016-02-13T12:02:00Z',
                errorMessage: '',
                exportedProducts: '10142',
                failedItems: '1',
                feedType: 'Inventory',
                htmlReportGenerationErrorMessage: '',
                htmlReportUrl: 'http://www.myreporthtml.com',
                processingStatus: 'Done',
                publishedItems: '10041',
                publishedItemsWithWarning: '123',
                startUtcDate: '2016-02-13T12:01:11Z',
                transmittedItems: '10042',
              },
              {
                errorMessage: '',
                exportedProducts: '10142',
                failedItems: '1',
                feedType: 'Pricing',
                htmlReportGenerationErrorMessage: '',
                htmlReportUrl: 'http://www.myreporthtml.com',
                processingStatus: 'InProgress',
                publishedItems: '10041',
                publishedItemsWithWarning: '123',
                startUtcDate: '2016-02-13T12:01:11Z',
                transmittedItems: '10042',
              },
            ],
            publicationType: 'PublishProducts',
          },
        ],
      ],
    }),
  })
  .meta({ description: 'The publication history for an account' })

export type AccountPublications = z.infer<typeof AccountPublicationsSchema>

export const AccountSynchronizationSchema = z.object({
  accountId: AccountIdSchema,
  completedHarvestSynchroUtcDate: z.iso.datetime({ offset: true }).exactOptional(),
  marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
  marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
})

export type AccountSynchronization = z.infer<typeof AccountSynchronizationSchema>

export const AccountSynchronizationListSchema = z.object({
  accountSynchronizations: z.array(AccountSynchronizationSchema).exactOptional(),
})

export type AccountSynchronizationList = z.infer<typeof AccountSynchronizationListSchema>

export const ActivateSubscriptionRequestSchema = z.object({
  recoverBeginPeriodOrderLastModificationUtcDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'If set, the date must be in the past the subscription will recover existing orders using the begin period order last modification date. If not set then you will receive new/updated orders in real-time.',
    })
    .exactOptional(),
  recoverEndPeriodOrderLastModificationUtcDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'If end period set, first the date must be in the past, the subscription will recover existing orders using the begin and the end period order last modification date. \nIf end period is not set and the begin period is set, then you will recover existing orders from the past using the begin period last modification date and after than you will continue to receive new/updated orders in real-time.\nIf begin/end period are not set then you will receive new/updated orders in real-time.\nREMARK: The begin period is required if the end period is fulfilled.\nREMARK: If the end period is order last modification date is indicated then once we have push all orders to your target url the subscription will be desactivated.',
    })
    .exactOptional(),
})

export type ActivateSubscriptionRequest = z.infer<typeof ActivateSubscriptionRequestSchema>

export const AddChannelCatalogRequestSchema = z.object({
  channelId: BeezUPCommonChannelIdSchema,
  storeId: BeezUPCommonStoreIdSchema,
})

export type AddChannelCatalogRequest = z.infer<typeof AddChannelCatalogRequestSchema>

export const AnalyticsProductColumnFilterOperatorNameSchema = z
  .string()
  .meta({ description: 'Indicate the operator you want to apply on the columnId' })

export type AnalyticsProductColumnFilterOperatorName = z.infer<
  typeof AnalyticsProductColumnFilterOperatorNameSchema
>

export const AnalyticsProductColumnFilterSchema = z
  .object({
    operatorName: AnalyticsProductColumnFilterOperatorNameSchema,
    values: z
      .array(z.string())
      .meta({
        description:
          'Must be null if the operator is "IsNull" or "IsNotNull".\nCan contains multiple value in case of "InList" operator. Otherwise a single value is expected.\n',
        examples: [['My value']],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        '672644c7-5bd0-4e25-88c1-1f732bda5e4c': {
          operatorName: 'NumericalGreaterThan',
          values: ['100'],
        },
      },
    ],
  })

export type AnalyticsProductColumnFilter = z.infer<typeof AnalyticsProductColumnFilterSchema>

export const AdditionalAnalyticsProductColumnFiltersSchema = z
  .record(z.string(), AnalyticsProductColumnFilterSchema)
  .meta({
    description:
      "Describes a filter on a product's column.\nThe key is the column identifier of your catalog or a custom column.\n",
  })

export type AdditionalAnalyticsProductColumnFilters = z.infer<
  typeof AdditionalAnalyticsProductColumnFiltersSchema
>

export const AlertEnabledSchema = z
  .boolean()
  .meta({ description: 'Is the alert enable ?', examples: ['true'] })

export type AlertEnabled = z.infer<typeof AlertEnabledSchema>

export const AlertIdSchema = z.int32().meta({ description: 'Alert identifier', examples: ['8'] })

export type AlertId = z.infer<typeof AlertIdSchema>

export const AlertNameSchema = z
  .string()
  .meta({ description: 'The alert name', examples: ['NoImportSinceXDays'] })

export type AlertName = z.infer<typeof AlertNameSchema>

export const AlertPropertyIdSchema = z
  .int32()
  .meta({ description: 'The property identifier of the alert', examples: ['2'] })

export type AlertPropertyId = z.infer<typeof AlertPropertyIdSchema>

export const AlertPropertyValueSchema = z
  .string()
  .meta({ description: 'The property value', examples: ['2'] })

export type AlertPropertyValue = z.infer<typeof AlertPropertyValueSchema>

export const LinksAnalyticsIndexLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/analytics', method: 'GET' }] }),
)

export type LinksAnalyticsIndexLink = z.infer<typeof LinksAnalyticsIndexLinkSchema>

export const LinksGetTrackingStatusLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/analytics/tracking/status', method: 'GET' }] }),
)

export type LinksGetTrackingStatusLink = z.infer<typeof LinksGetTrackingStatusLinkSchema>

export const AnalyticsIndexLinksSchema = z.object({
  self: LinksAnalyticsIndexLinkSchema,
  trackingStatus: LinksGetTrackingStatusLinkSchema.exactOptional(),
})

export type AnalyticsIndexLinks = z.infer<typeof AnalyticsIndexLinksSchema>

export const AnalyticsIndexLovLinksSchema = z.object({
  analyticsNumericalProductColumnFilterOperatorNameLov: BeezUPCommonLOVLink3Schema.exactOptional(),
  analyticsProductColumnFilterOperatorNameLov: BeezUPCommonLOVLink3Schema.exactOptional(),
  analyticsStringProductColumnFilterOperatorNameLov: BeezUPCommonLOVLink3Schema.exactOptional(),
  performanceIndicatorFilterOperatorNameLov: BeezUPCommonLOVLink3Schema.exactOptional(),
  performanceIndicatorFormulaOperatorNameLov: BeezUPCommonLOVLink3Schema.exactOptional(),
  performanceIndicatorFormulaParameterTypeLov: BeezUPCommonLOVLink3Schema.exactOptional(),
  performanceIndicatorTypeForReportsByCategoryLov: BeezUPCommonLOVLink3Schema.exactOptional(),
  performanceIndicatorTypeForReportsByChannelLov: BeezUPCommonLOVLink3Schema.exactOptional(),
  performanceIndicatorTypeForReportsByProductLov: BeezUPCommonLOVLink3Schema.exactOptional(),
  performanceIndicatorTypeLov: BeezUPCommonLOVLink3Schema.exactOptional(),
  storeOptimisationRuleExecutionStatusLov: BeezUPCommonLOVLink3Schema.exactOptional(),
})

export type AnalyticsIndexLovLinks = z.infer<typeof AnalyticsIndexLovLinksSchema>

export const LinksOptimiseLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/optimisations/enable',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              schema: 'optimiseRequest',
              type: 'object',
              value: {
                advancedFilters: {
                  globalmarginPercent: '10',
                  linkClickToOrderMaxDay: '5',
                  linkClickToOrderType: 'OnClickDate',
                  marginType: 'Global',
                  onlyDirectSales: 'true',
                  onlyPaymentValidatedOrders: 'true',
                  performanceIndicatorFormula: {
                    firstParameter: 'Cost',
                    operatorName: 'Multiply',
                    secondParamter: 'ROI',
                    thirdParameter: '100',
                  },
                },
                analyticsProductColumnFilters: {
                  additionalAnalyticsProductColumnFilters: [
                    {
                      columnId: '672644c7-5bd0-4e25-88c1-1f732bda5e4c',
                      operatorName: 'NumericalGreaterThan',
                      values: ['100'],
                    },
                  ],
                  sku: 'M1234',
                  title: 'Refrigérateur',
                },
                beginPeriodUtcDate: '2006-11-20T00:00:00Z',
                categoryFilter: { categoryPath: ['Home', 'Bedroom'] },
                channelId: '2dc136a7-0d3d-4cc9-a825-a28a42c53e28',
                endPeriodUtcDate: '2006-12-20T00:00:00Z',
                pageNumber: '1',
                pageSize: '100',
                performanceIndicatorFilters: [
                  { operatorName: 'Equals', performanceIndicator: 'Cost', value: '10' },
                ],
                productState: 'All',
              },
            },
          },
        },
      ],
    }),
)

export type LinksOptimiseLink = z.infer<typeof LinksOptimiseLinkSchema>

export const LinksOptimiseAllLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/optimisations/all/enable',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              schema: 'optimiseAllRequest',
              type: 'object',
              value: {
                advancedFilters: {
                  globalmarginPercent: '10',
                  linkClickToOrderMaxDay: '5',
                  linkClickToOrderType: 'OnClickDate',
                  marginType: 'Global',
                  onlyDirectSales: 'true',
                  onlyPaymentValidatedOrders: 'true',
                  performanceIndicatorFormula: {
                    firstParameter: 'Cost',
                    operatorName: 'Multiply',
                    secondParamter: 'ROI',
                    thirdParameter: '100',
                  },
                },
                analyticsProductColumnFilters: {
                  additionalAnalyticsProductColumnFilters: [
                    {
                      columnId: '672644c7-5bd0-4e25-88c1-1f732bda5e4c',
                      operatorName: 'NumericalGreaterThan',
                      values: ['100'],
                    },
                  ],
                  sku: 'M1234',
                  title: 'Refrigérateur',
                },
                beginPeriodUtcDate: '2006-11-20T00:00:00Z',
                categoryFilter: { categoryPath: ['Home', 'Bedroom'] },
                channelId: '2dc136a7-0d3d-4cc9-a825-a28a42c53e28',
                endPeriodUtcDate: '2006-12-20T00:00:00Z',
                performanceIndicatorFilters: [
                  { operatorName: 'Equals', performanceIndicator: 'Cost', value: '10' },
                ],
                productState: 'All',
              },
            },
          },
        },
      ],
    }),
)

export type LinksOptimiseAllLink = z.infer<typeof LinksOptimiseAllLinkSchema>

export const LinksOptimiseByCategoryLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/optimisations/byCategory/4c376178-25b4-4656-a86e-e3bd3a25b139/enable',
          method: 'POST',
          parameters: {
            request: { in: 'body', type: '​array', value: ['a2d38563-50f0-43f1-be2b-b16e7ec4f007'] },
          },
        },
      ],
    }),
)

export type LinksOptimiseByCategoryLink = z.infer<typeof LinksOptimiseByCategoryLinkSchema>

export const LinksOptimiseByChannelLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/optimisations/byChannel/a2d38563-50f0-43f1-be2b-b16e7ec4f007/enable',
          method: 'POST',
        },
      ],
    }),
)

export type LinksOptimiseByChannelLink = z.infer<typeof LinksOptimiseByChannelLinkSchema>

export const LinksOptimiseByProductLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/optimisations/byProduct/6d469a54-8426-4855-abc2-9e062e2056b9/enable',
          method: 'POST',
          parameters: {
            request: { in: 'body', type: '​array', value: ['a2d38563-50f0-43f1-be2b-b16e7ec4f007'] },
          },
        },
      ],
    }),
)

export type LinksOptimiseByProductLink = z.infer<typeof LinksOptimiseByProductLinkSchema>

export const LinksGetStoreReportByCategoryLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/bycategory',
          method: 'POST',
          parameters: {
            request: { in: 'body', schema: 'reportByCategoryRequest', type: 'object' },
          },
        },
      ],
    }),
)

export type LinksGetStoreReportByCategoryLink = z.infer<
  typeof LinksGetStoreReportByCategoryLinkSchema
>

export const LinksGetStoreReportByChannelLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/bychannel',
          method: 'POST',
          parameters: { request: { in: 'body', schema: 'reportByChannelRequest', type: 'object' } },
        },
      ],
    }),
)

export type LinksGetStoreReportByChannelLink = z.infer<
  typeof LinksGetStoreReportByChannelLinkSchema
>

export const LinksGetStoreReportByDayLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/byday',
          method: 'POST',
          parameters: { request: { in: 'body', schema: 'reportByDayRequest', type: 'object' } },
        },
      ],
    }),
)

export type LinksGetStoreReportByDayLink = z.infer<typeof LinksGetStoreReportByDayLinkSchema>

export const LinksGetStoreReportByProductLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/byproduct',
          method: 'POST',
          parameters: { request: { in: 'body', schema: 'reportByProductRequest', type: 'object' } },
        },
      ],
    }),
)

export type LinksGetStoreReportByProductLink = z.infer<
  typeof LinksGetStoreReportByProductLinkSchema
>

export const LinksGetReportFiltersLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/filters',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetReportFiltersLink = z.infer<typeof LinksGetReportFiltersLinkSchema>

export const LinksGetRulesLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        { href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules', method: 'GET' },
      ],
    }),
)

export type LinksGetRulesLink = z.infer<typeof LinksGetRulesLinkSchema>

export const LinksGetStoreTrackedClicksLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/tracking/clicks',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetStoreTrackedClicksLink = z.infer<typeof LinksGetStoreTrackedClicksLinkSchema>

export const LinksGetStoreTrackedExternalOrdersLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/tracking/externalorders',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetStoreTrackedExternalOrdersLink = z.infer<
  typeof LinksGetStoreTrackedExternalOrdersLinkSchema
>

export const LinksGetStoreTrackedOrdersLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/tracking/orders',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetStoreTrackedOrdersLink = z.infer<typeof LinksGetStoreTrackedOrdersLinkSchema>

export const LinksGetStoreTrackingStatusLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/tracking/status',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetStoreTrackingStatusLink = z.infer<typeof LinksGetStoreTrackingStatusLinkSchema>

export const AnalyticsStoreIndexLinksSchema = z.object({
  optimise: LinksOptimiseLinkSchema.exactOptional(),
  optimiseAll: LinksOptimiseAllLinkSchema.exactOptional(),
  optimiseByCategory: LinksOptimiseByCategoryLinkSchema.exactOptional(),
  optimiseByChannel: LinksOptimiseByChannelLinkSchema.exactOptional(),
  optimiseByProduct: LinksOptimiseByProductLinkSchema.exactOptional(),
  reportByCategory: LinksGetStoreReportByCategoryLinkSchema.exactOptional(),
  reportByChannel: LinksGetStoreReportByChannelLinkSchema.exactOptional(),
  reportByDay: LinksGetStoreReportByDayLinkSchema.exactOptional(),
  reportByProduct: LinksGetStoreReportByProductLinkSchema.exactOptional(),
  reportFilters: LinksGetReportFiltersLinkSchema,
  rules: LinksGetRulesLinkSchema.exactOptional(),
  self: LinksAnalyticsIndexLinkSchema,
  trackedClicks: LinksGetStoreTrackedClicksLinkSchema,
  trackedExternalOrders: LinksGetStoreTrackedExternalOrdersLinkSchema.exactOptional(),
  trackedOrders: LinksGetStoreTrackedOrdersLinkSchema,
  trackingStatus: LinksGetStoreTrackingStatusLinkSchema,
})

export type AnalyticsStoreIndexLinks = z.infer<typeof AnalyticsStoreIndexLinksSchema>

export const AnalyticsStoreIndexSchema = z.object({ links: AnalyticsStoreIndexLinksSchema })

export type AnalyticsStoreIndex = z.infer<typeof AnalyticsStoreIndexSchema>

export const AnalyticsIndexSchema = z
  .object({
    links: AnalyticsIndexLinksSchema,
    lovLinks: AnalyticsIndexLovLinksSchema.exactOptional(),
    stores: z.array(AnalyticsStoreIndexSchema),
  })
  .meta({ description: 'The Analytics API operation index.' })

export type AnalyticsIndex = z.infer<typeof AnalyticsIndexSchema>

export const AnalyticsProductColumnFiltersSchema = z.object({
  additionalAnalyticsProductColumnFilters:
    AdditionalAnalyticsProductColumnFiltersSchema.exactOptional(),
  sku: z
    .string()
    .meta({ description: 'The product sku filter', examples: ['M1234'] })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'The product title filter', examples: ['Refrigérateur'] })
    .exactOptional(),
})

export type AnalyticsProductColumnFilters = z.infer<typeof AnalyticsProductColumnFiltersSchema>

export const ApiCredentialSchema = z
  .object({
    primaryToken: z
      .string()
      .meta({
        description: 'The primary token to be used in the next call in the user scope API',
        examples: ['3b22980d8d1143c6ba7adf4e55b9a153'],
      })
      .exactOptional(),
    productName: z
      .string()
      .meta({ description: 'The product name related to this credential', examples: ['UserAPI'] })
      .exactOptional(),
    secondaryToken: z
      .string()
      .meta({
        description:
          'The secondary token. Could be usefull if you want to share your access with someone else.',
        examples: ['162ae17fd52044c38cce3388ea5b0c91'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Your api credential' })

export type ApiCredential = z.infer<typeof ApiCredentialSchema>

export const ApiCredentialsSchema = z.object({
  credentials: z
    .array(ApiCredentialSchema)
    .meta({
      description: 'Your API credential list',
      examples: [
        [
          {
            primaryToken: '3b22980d8d1143c6ba7adf4e55b9a153',
            productName: 'UserApi',
            secondaryToken: '162ae17fd52044c38cce3388ea5b0c91',
          },
        ],
      ],
    })
    .exactOptional(),
})

export type ApiCredentials = z.infer<typeof ApiCredentialsSchema>

export const CompareOptionsSchema = z
  .enum([
    'None',
    'IgnoreCase',
    'IgnoreNonSpace',
    'IgnoreSymbols',
    'OrdinalIgnoreCase',
    'StringSort',
    'Ordinal',
  ])
  .default('None')
  .meta({
    description: 'Indicate how the product sku are compared for the duplication check.',
    examples: ['IgnoreCase'],
  })

export type CompareOptions = z.infer<typeof CompareOptionsSchema>

export const DuplicateProductValueStrategySchema = z
  .enum([
    'None',
    'SkipAllDuplicateProducts',
    'KeepFirstDuplicateProductOnly',
    'FailImportationIfAnyDuplicateProduct',
  ])
  .default('None')
  .meta({
    description: 'Indicate the duplicate product sku strategy.',
    examples: ['KeepFirstDuplicateProductOnly'],
  })

export type DuplicateProductValueStrategy = z.infer<typeof DuplicateProductValueStrategySchema>

export const DuplicateProductValueConfigurationSchema = z
  .object({ compareOptions: CompareOptionsSchema, strategy: DuplicateProductValueStrategySchema })
  .meta({ description: 'Describe how you want to manage the duplication of the product value' })

export type DuplicateProductValueConfiguration = z.infer<
  typeof DuplicateProductValueConfigurationSchema
>

export const CompressionFormatStrategySchema = z
  .enum(['None', 'Zip', 'TarGz', 'Gzip', 'Bzip2', 'Rar'])
  .meta({ description: 'Indicate the compression type', examples: ['None'] })

export type CompressionFormatStrategy = z.infer<typeof CompressionFormatStrategySchema>

export const CredentialSchema = z
  .object({
    password: z
      .string()
      .meta({ description: 'The password', examples: ['MyPassword'] })
      .exactOptional(),
    userName: z.string().meta({ description: 'The user name', examples: ['MyLogin'] }),
  })
  .meta({ description: 'Provides the credentials' })

export type Credential = z.infer<typeof CredentialSchema>

export const DownloadCatalogStrategySchema = z
  .enum(['SimpleUri', 'FtpLatest', 'Sftp', 'SftpLatest', 'Ftps', 'FtpsLatest', 'Local'])
  .meta({
    description: 'Indicate the download strategy (simple uri, ftps, ftplatest file, etc...)',
    examples: ['SimpleUri'],
  })

export type DownloadCatalogStrategy = z.infer<typeof DownloadCatalogStrategySchema>

export const InputFileFetchConfigurationSchema = z
  .object({
    compressedRelativePath: z
      .string()
      .meta({
        description: 'Indicate the relative path in the compressed file',
        examples: ['folder/file.xxx'],
      })
      .exactOptional(),
    compressionFormatStrategy: CompressionFormatStrategySchema.exactOptional(),
    credential: CredentialSchema.exactOptional(),
    downloadCatalogStrategy: DownloadCatalogStrategySchema,
    downloadTimeout: z
      .int32()
      .default(30)
      .meta({ description: 'Indicate the download time out in second', examples: ['360'] })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description: 'Indicate the Uri of the file. (http, https, ftp, ftps, sftp are allowed)',
        examples: ['http://www.mywebsite.com/mycatalog.csv'],
      }),
  })
  .meta({ description: 'Describe the way to download the file' })

export type InputFileFetchConfiguration = z.infer<typeof InputFileFetchConfigurationSchema>

export const CsvSeparatorSchema = z
  .string()
  .default(';')
  .meta({
    description: 'Indicate the separator of the values in the CSV file. Generally ";"',
    examples: [';'],
  })

export type CsvSeparator = z.infer<typeof CsvSeparatorSchema>

export const InputFileReadCsvConfigurationSchema = z
  .object({
    csvSeparator: CsvSeparatorSchema,
    csvTextQualifier: z
      .string()
      .default('"')
      .meta({
        description: 'Indicate the text qualifier of the CSV file. Generally the value is "',
        examples: ['"'],
      })
      .exactOptional(),
    hasHeaderRecord: z
      .boolean()
      .default(true)
      .meta({
        description: 'Indicate if the csv file contains the column name at the first row',
        examples: ['true'],
      }),
    ignoreHeaderRecord: z
      .boolean()
      .default(false)
      .meta({
        description: 'Indicate if the importation should not use the csv column name from the file',
        examples: ['true'],
      }),
  })
  .meta({ description: 'The CSV file description' })

export type InputFileReadCsvConfiguration = z.infer<typeof InputFileReadCsvConfigurationSchema>

export const FileFormatStrategySchema = z
  .enum(['Unknown', 'Csv', 'Xml', 'Json'])
  .meta({ description: 'CSV or XML', examples: ['Csv'] })

export type FileFormatStrategy = z.infer<typeof FileFormatStrategySchema>

export const InputFileReadXmlConfigurationSchema = z
  .object({
    flattenXmlChildElements: z
      .boolean()
      .meta({
        description:
          'Indicate if the children xml nodes should be flatten with there parent to take in account the sub node values.',
        examples: ['true'],
      }),
    useXmlAttributes: z
      .boolean()
      .meta({
        description:
          'Indicate if the importation should take in account the attribute in the xml nodes.',
        examples: ['true'],
      }),
  })
  .meta({ description: 'The XML file description' })

export type InputFileReadXmlConfiguration = z.infer<typeof InputFileReadXmlConfigurationSchema>

export const InputFileReadConfigurationSchema = z
  .object({
    csvFileReadProperties: InputFileReadCsvConfigurationSchema.exactOptional(),
    cultureName: z
      .string()
      .default('')
      .meta({
        description:
          'The culture name of the file.  (i.e. fr-FR). If null then Invariant culture will be used.',
        examples: ['fr-FR'],
      })
      .exactOptional(),
    encodingTypeName: z
      .string()
      .default('UTF-8')
      .meta({ description: 'The encoding type. UTF-8 by default.', examples: ['UTF-8'] })
      .exactOptional(),
    format: FileFormatStrategySchema,
    xmlFileReadProperties: InputFileReadXmlConfigurationSchema.exactOptional(),
  })
  .meta({
    description:
      'Describe how to read the file. If FileFormatStrategy is CSV, csvFileReadProperties is required. Otherwise the xmlFileReadProperties is required.\n',
  })

export type InputFileReadConfiguration = z.infer<typeof InputFileReadConfigurationSchema>

export const InputFileConfigurationSchema = z
  .object({
    fetch: InputFileFetchConfigurationSchema,
    fileNumber: z
      .int32()
      .min(1)
      .meta({ description: 'The file number starting by 1', examples: ['1'] }),
    read: InputFileReadConfigurationSchema,
  })
  .meta({ description: 'Describe how to get and read a file' })

export type InputFileConfiguration = z.infer<typeof InputFileConfigurationSchema>

export const InputConfigurationSchema = z
  .object({
    files: z
      .array(InputFileConfigurationSchema)
      .min(1)
      .meta({ description: 'The list of files to get and read' }),
    transformFileUrl: z
      .url()
      .meta({
        description: 'Can be null. Use to transform multiple files with an XSLT file.',
        examples: ['http://beezupblob.com/Mytransformation.xslt'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Describe the input configuration' })

export type InputConfiguration = z.infer<typeof InputConfigurationSchema>

export const SchedulingTypeSchema = z
  .enum(['Schedule', 'Interval'])
  .default('Interval')
  .meta({
    description:
      'Indicate the scheduling type. Schedule or Interval. We recommand you to use interval for a better reporting.',
    examples: ['Schedule'],
  })

export type SchedulingType = z.infer<typeof SchedulingTypeSchema>

export const AutoImportConfigurationSchema = z.object({
  duplicateProductConfiguration: DuplicateProductValueConfigurationSchema,
  input: InputConfigurationSchema,
  inputConfiguredByUserId: BeezUPCommonUserIdSchema,
  pauseStatusChangedByUserId: BeezUPCommonUserIdSchema.exactOptional(),
  pauseStatusChangedUtcDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Indicate when the pause status has changed in UTC date.',
      examples: ['2017-04-01T13:21:42Z'],
    })
    .exactOptional(),
  paused: z
    .boolean()
    .default(false)
    .meta({ description: 'Indicate if the auto import is in pause or not.', examples: ['false'] }),
  scheduledByUserId: BeezUPCommonUserIdSchema.exactOptional(),
  schedulingLocalTimeZoneName: z
    .string()
    .default('Romance Standard Time')
    .meta({
      description:
        'Indicate the time zone name of the scheduling. If the scheduling type is "Schedule"',
      examples: ['Romance Standard Time'],
    })
    .exactOptional(),
  schedulingType: SchedulingTypeSchema,
  schedulingValue: z
    .array(z.string())
    .min(1)
    .meta({
      description:
        'Indicate the scheduling value. If the scheduling type is Interval then the value will be a duration otherwise the values will be the time.',
      examples: [['21:00:00', '23:00:00', '08:30:00']],
    }),
})

export type AutoImportConfiguration = z.infer<typeof AutoImportConfigurationSchema>

export const LinksImportationActivateAutoImportLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport/activate',
          method: 'POST',
        },
      ],
    }),
)

export type LinksImportationActivateAutoImportLink = z.infer<
  typeof LinksImportationActivateAutoImportLinkSchema
>

export const LinksAutoPauseAutoImportLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport/pause',
          method: 'POST',
        },
      ],
    }),
)

export type LinksAutoPauseAutoImportLink = z.infer<typeof LinksAutoPauseAutoImportLinkSchema>

export const LinksAutoResumeAutoImportLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport/resume',
          method: 'POST',
        },
      ],
    }),
)

export type LinksAutoResumeAutoImportLink = z.infer<typeof LinksAutoResumeAutoImportLinkSchema>

export const LinksAutoScheduleAutoImportLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport/scheduling/schedules',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'scheduleAutoImportRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
)

export type LinksAutoScheduleAutoImportLink = z.infer<typeof LinksAutoScheduleAutoImportLinkSchema>

export const LinksAutoConfigureAutoImportIntervalLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport/scheduling/interval',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'configureAutoImportIntervalRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
)

export type LinksAutoConfigureAutoImportIntervalLink = z.infer<
  typeof LinksAutoConfigureAutoImportIntervalLinkSchema
>

export const LinksAutoGetAutoImportConfigurationLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport',
          method: 'GET',
        },
      ],
    }),
)

export type LinksAutoGetAutoImportConfigurationLink = z.infer<
  typeof LinksAutoGetAutoImportConfigurationLinkSchema
>

export const LinksAutoStartAutoImportLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/autoImport/start',
          method: 'POST',
        },
      ],
    }),
)

export type LinksAutoStartAutoImportLink = z.infer<typeof LinksAutoStartAutoImportLinkSchema>

export const AutoImportConfigurationLinksSchema = z.object({
  activate: LinksImportationActivateAutoImportLinkSchema.exactOptional(),
  pause: LinksAutoPauseAutoImportLinkSchema.exactOptional(),
  resume: LinksAutoResumeAutoImportLinkSchema.exactOptional(),
  schedule: LinksAutoScheduleAutoImportLinkSchema.exactOptional(),
  scheduleInterval: LinksAutoConfigureAutoImportIntervalLinkSchema.exactOptional(),
  self: LinksAutoGetAutoImportConfigurationLinkSchema,
  start: LinksAutoStartAutoImportLinkSchema.exactOptional(),
})

export type AutoImportConfigurationLinks = z.infer<typeof AutoImportConfigurationLinksSchema>

export const AutomaticTransitionSchema = z.object({
  accountId: AccountIdSchema,
  enabled: z.boolean().meta({ examples: ['false'] }),
  marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
  orderStatusTransitionId: z.int32().meta({ examples: ['1234'] }),
})

export type AutomaticTransition = z.infer<typeof AutomaticTransitionSchema>

export const BeezUPOrderStatusSchema = z
  .string()
  .meta({
    description: 'BeezUP order status. Unified for all marketplaces.',
    examples: ['Shipped'],
  })

export type BeezUPOrderStatus = z.infer<typeof BeezUPOrderStatusSchema>

export const BusinessOperationTypeSchema = z.string().meta({ examples: ['ShipOrder'] })

export type BusinessOperationType = z.infer<typeof BusinessOperationTypeSchema>

export const LinksConfigureAutomaticTransitionsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/autoTransitions',
          method: 'POST',
          parameters: {
            request: { in: 'body', request: 'true', schema: 'configureAutomaticTransitionRequest' },
          },
        },
      ],
    }),
)

export type LinksConfigureAutomaticTransitionsLink = z.infer<
  typeof LinksConfigureAutomaticTransitionsLinkSchema
>

export const AutomaticTransitionInfoLinksSchema = z.object({
  configure: LinksConfigureAutomaticTransitionsLinkSchema,
})

export type AutomaticTransitionInfoLinks = z.infer<typeof AutomaticTransitionInfoLinksSchema>

export const AutomaticTransitionInfoSchema = z.intersection(
  AutomaticTransitionSchema,
  z
    .looseObject({
      beezUPOrderStatus: BeezUPOrderStatusSchema,
      businessOperationType: BusinessOperationTypeSchema,
      links: AutomaticTransitionInfoLinksSchema.exactOptional(),
      marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
    })
    .refine((val) =>
      ['marketplaceTechnicalCode', 'accountId', 'orderStatusTransitionId', 'enabled'].every(
        (key) => key in val,
      ),
    ),
)

export type AutomaticTransitionInfo = z.infer<typeof AutomaticTransitionInfoSchema>

export const LinksGetAutomaticTransitionsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({ examples: [{ href: '/v2/user/marketplaces/orders/autoTransitions', method: 'GET' }] }),
)

export type LinksGetAutomaticTransitionsLink = z.infer<
  typeof LinksGetAutomaticTransitionsLinkSchema
>

export const AutomaticTransitionInfoListLinksSchema = z.object({
  configure: LinksConfigureAutomaticTransitionsLinkSchema,
  self: LinksGetAutomaticTransitionsLinkSchema,
})

export type AutomaticTransitionInfoListLinks = z.infer<
  typeof AutomaticTransitionInfoListLinksSchema
>

export const AutomaticTransitionInfoListSchema = z.object({
  automaticTransitionInfos: z.array(AutomaticTransitionInfoSchema).exactOptional(),
  links: AutomaticTransitionInfoListLinksSchema,
})

export type AutomaticTransitionInfoList = z.infer<typeof AutomaticTransitionInfoListSchema>

export const BeezUPOrderIdSchema = z
  .uuid()
  .meta({
    description: 'The BeezUP Order identifier',
    examples: ['00000000000000000000000000000000000000000000000'],
  })

export type BeezUPOrderId = z.infer<typeof BeezUPOrderIdSchema>

export const OrderIdentifierSchema = z.object({
  accountId: AccountIdSchema,
  beezUPOrderId: BeezUPOrderIdSchema,
  marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
})

export type OrderIdentifier = z.infer<typeof OrderIdentifierSchema>

export const OrderOperationResponseSchema = z
  .object({
    errors: z
      .array(BeezUPCommonUserErrorMessageSchema)
      .meta({ description: 'The error list' })
      .exactOptional(),
    order: OrderIdentifierSchema,
    status: z
      .int()
      .meta({
        description: 'Indicates the http status corresponding to the individual operation',
        examples: ['204'],
      }),
    success: z
      .boolean()
      .meta({ description: 'Indicates if the operation succeed or not', examples: ['true'] }),
  })
  .meta({ description: 'The response given by the batch operation for an order' })

export type OrderOperationResponse = z.infer<typeof OrderOperationResponseSchema>

export const BatchOrderOperationResponseSchema = z
  .object({ operations: z.array(OrderOperationResponseSchema) })
  .meta({ description: 'The response given by the batch operation' })

export type BatchOrderOperationResponse = z.infer<typeof BatchOrderOperationResponseSchema>

export const CanBeTruncatedSchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      'If the size of the value is greater than the limit we can truncate the value instead of failing...',
    examples: ['false'],
  })

export type CanBeTruncated = z.infer<typeof CanBeTruncatedSchema>

export const DisplayGroupNameSchema = z
  .string()
  .meta({
    description: 'Indicate the display group name where the column must be putted',
    examples: ['Category'],
  })

export type DisplayGroupName = z.infer<typeof DisplayGroupNameSchema>

export const BeezUPColumnConfigurationSchema = z
  .object({
    beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
    canBeTruncated: CanBeTruncatedSchema.exactOptional(),
    columnDataType: BeezUPCommonColumnDataTypeSchema.exactOptional(),
    columnImportance: BeezUPCommonColumnImportanceSchema,
    description: z
      .string()
      .meta({
        description: 'Describe the BeezUP column',
        examples: ['Use for big text, like description'],
      })
      .exactOptional(),
    displayGroupName: DisplayGroupNameSchema,
    unique: z
      .boolean()
      .default(false)
      .meta({
        description:
          '/!\\ ONLY AVAILABLE ON CATALOG COLUMN NOT ON CUSTOM COLUMNS!!\r\nIf true, an error happen at the second occurence of the same value for this column\r\nThis information will be used during the importation process and later for mapping proposal',
        examples: ['false'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Describe a BeezUP column' })

export type BeezUPColumnConfiguration = z.infer<typeof BeezUPColumnConfigurationSchema>

export const BeezUPMarketplaceAccountIdSchema = z
  .int32()
  .meta({
    description:
      'The marketplace account identifier in BeezUP. This account identifier is based on your api settings.',
    examples: ['1234'],
  })

export type BeezUPMarketplaceAccountId = z.infer<typeof BeezUPMarketplaceAccountIdSchema>

export const BeezUPMarketplaceBusinessCodeSchema = z
  .string()
  .meta({
    description:
      'In an marketplace technical code like CDiscount you can have several marketplaces like GO SPORT, etc. We identify them by a business code.',
    examples: ['GOSPORT'],
  })

export type BeezUPMarketplaceBusinessCode = z.infer<typeof BeezUPMarketplaceBusinessCodeSchema>

export const BeezUPMarketplaceTechnicalCodeSchema = z
  .string()
  .meta({ description: 'The technical code of the marketplace.', examples: ['Amazon'] })

export type BeezUPMarketplaceTechnicalCode = z.infer<typeof BeezUPMarketplaceTechnicalCodeSchema>

export const BeezUPOrderUUIDSchema = z.string().meta({ description: 'beezUPOrderUUID' })

export type BeezUPOrderUUID = z.infer<typeof BeezUPOrderUUIDSchema>

export const BillingPeriodSchema = z.object({
  billingPeriodInMonth: z
    .int32()
    .meta({ description: 'The billing period in month', examples: ['12'] }),
  discountPercentage: z
    .number()
    .meta({
      description: 'The discount percentage related to this billing period',
      examples: ['20.0'],
    }),
})

export type BillingPeriod = z.infer<typeof BillingPeriodSchema>

export const BillingPeriodInMonthSchema = z
  .int32()
  .min(1)
  .meta({
    description: 'Can be null. The billing period in month based on /billingPeriods',
    examples: ['12'],
  })

export type BillingPeriodInMonth = z.infer<typeof BillingPeriodInMonthSchema>

export const LinksGetBillingPeriodsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/customer/billingPeriods', method: 'GET' }] }),
)

export type LinksGetBillingPeriodsLink = z.infer<typeof LinksGetBillingPeriodsLinkSchema>

export const BillingPeriodListLinksSchema = z.object({
  self: LinksGetBillingPeriodsLinkSchema.exactOptional(),
})

export type BillingPeriodListLinks = z.infer<typeof BillingPeriodListLinksSchema>

export const BillingPeriodListSchema = z.object({
  billingPeriods: z
    .array(BillingPeriodSchema)
    .meta({
      description: 'The billing period list',
      examples: [[{ billingPeriodInMonth: '12', discountPercentage: '20' }]],
    }),
  links: BillingPeriodListLinksSchema,
})

export type BillingPeriodList = z.infer<typeof BillingPeriodListSchema>

export const BonusTypeSchema = z.enum([
  'OnlinePaymentMethodBonus',
  'PreviousInvoiceProrataBonus',
  'PreviousContractBonus',
])

export type BonusType = z.infer<typeof BonusTypeSchema>

export const BonusInfoSchema = z.object({
  amount: z.number().meta({ examples: ['12.34'] }),
  bonusType: BonusTypeSchema,
})

export type BonusInfo = z.infer<typeof BonusInfoSchema>

export const CardNumberSchema = z
  .string()
  .meta({ description: 'Card number', examples: ['1234567890091234'] })

export type CardNumber = z.infer<typeof CardNumberSchema>

export const CardVerificationCodeSchema = z
  .string()
  .meta({ description: 'Card Verification Code', examples: ['123'] })

export type CardVerificationCode = z.infer<typeof CardVerificationCodeSchema>

export const CatalogColumnNameSchema = z
  .string()
  .meta({ description: 'The catalog column name', examples: ['SKU'] })

export type CatalogColumnName = z.infer<typeof CatalogColumnNameSchema>

export const ColumnCultureNameSchema = z
  .string()
  .meta({
    description:
      'If non null, culture used to parse the value to the storage type of this column\\r\\n will be used for parsing and for consolidation proces',
    examples: ['fr-FR'],
  })

export type ColumnCultureName = z.infer<typeof ColumnCultureNameSchema>

export const ColumnFormatSchema = z
  .string()
  .meta({
    description:
      'If non null, format used to parse the value to the storage type of this column\\r\\n will be used for parsing and for consolidation proces',
    examples: ['MM/dd/yyyy'],
  })

export type ColumnFormat = z.infer<typeof ColumnFormatSchema>

export const ColumnConfigurationSchema = z
  .object({
    beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema.exactOptional(),
    canBeTruncated: CanBeTruncatedSchema.exactOptional(),
    columnCultureName: ColumnCultureNameSchema.exactOptional(),
    columnDataType: BeezUPCommonColumnDataTypeSchema,
    columnFormat: ColumnFormatSchema.exactOptional(),
    columnImportance: BeezUPCommonColumnImportanceSchema,
    displayGroupName: DisplayGroupNameSchema.exactOptional(),
  })
  .meta({
    description:
      'Indicates the configuration applied on the column (catalog or custom) during the importation process.',
  })

export type ColumnConfiguration = z.infer<typeof ColumnConfigurationSchema>

export const ColumnIdSchema = z
  .guid()
  .meta({
    description: 'The catalog column identifier',
    examples: ['8f6671d6-a9bc-4de0-a0c4-4643b0c3f871'],
  })

export type ColumnId = z.infer<typeof ColumnIdSchema>

export const LinksCatalogChangeCatalogColumnUserNameLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/catalogColumns/b45c1999-e089-4bb1-a219-80a7a50a6f53/rename',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'changeUserColumnNameRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
)

export type LinksCatalogChangeCatalogColumnUserNameLink = z.infer<
  typeof LinksCatalogChangeCatalogColumnUserNameLinkSchema
>

export const CatalogColumnLinksSchema = z.object({
  rename: LinksCatalogChangeCatalogColumnUserNameLinkSchema.exactOptional(),
})

export type CatalogColumnLinks = z.infer<typeof CatalogColumnLinksSchema>

export const UserColumNameSchema = z
  .string()
  .meta({ description: 'Column named by the user', examples: ['My SKU'] })

export type UserColumName = z.infer<typeof UserColumNameSchema>

export const CatalogColumnSchema = z
  .object({
    catalogColumnName: CatalogColumnNameSchema,
    configuration: ColumnConfigurationSchema,
    duplicateProductValueConfiguration: DuplicateProductValueConfigurationSchema.exactOptional(),
    id: ColumnIdSchema,
    ignored: z
      .boolean()
      .default(false)
      .meta({
        description:
          'IF true, the product values of this column will be not taken in account during the importation process',
      })
      .exactOptional(),
    links: CatalogColumnLinksSchema,
    userColumName: UserColumNameSchema,
  })
  .meta({
    description: 'The catalog column configuration',
    examples: [
      {
        catalogColumnName: 'SKU',
        configuration: {
          beezUPColumnName: 'CategoryFirstLevel',
          canBeTruncated: 'false',
          columnCultureName: 'fr-FR',
          columnDataType: 'String',
          columnFormat: 'MM/dd/yyyy',
          columnImportance: 'Required',
          displayGroupName: 'Category',
        },
        duplicateProductValueConfiguration: {
          compareOptions: 'IgnoreCase',
          strategy: 'KeepFirstDuplicateProductOnly',
        },
        id: '8a76f06a-fefc-4c0d-bcfe-b210f1482977',
        ignored: 'true',
        userColumName: 'My SKU',
      },
    ],
  })

export type CatalogColumn = z.infer<typeof CatalogColumnSchema>

export const CatalogColumnListSchema = z.object({ catalogColumns: z.array(CatalogColumnSchema) })

export type CatalogColumnList = z.infer<typeof CatalogColumnListSchema>

export const LinksCatalogGetBeezUPColumnsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/catalogs/beezupColumns', method: 'GET' }] }),
)

export type LinksCatalogGetBeezUPColumnsLink = z.infer<
  typeof LinksCatalogGetBeezUPColumnsLinkSchema
>

export const LinksCatalogIndexLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/catalogs', method: 'GET' }] }),
)

export type LinksCatalogIndexLink = z.infer<typeof LinksCatalogIndexLinkSchema>

export const CatalogIndexLinksSchema = z.object({
  beezUPColumns: LinksCatalogGetBeezUPColumnsLinkSchema,
  self: LinksCatalogIndexLinkSchema,
})

export type CatalogIndexLinks = z.infer<typeof CatalogIndexLinksSchema>

export const CatalogIndexLOVLinksSchema = z.object({
  beezUPColumnDataTypeLov: BeezUPCommonLOVLink3Schema,
  beezUPColumnDisplayGroupLov: BeezUPCommonLOVLink3Schema,
  beezUPColumnImportanceLov: BeezUPCommonLOVLink3Schema,
  beezUPColumnLov: BeezUPCommonLOVLink3Schema,
  compareOptionLov: BeezUPCommonLOVLink3Schema,
  duplicateProductValueStrategyLov: BeezUPCommonLOVLink3Schema,
})

export type CatalogIndexLOVLinks = z.infer<typeof CatalogIndexLOVLinksSchema>

export const LinksCatalogGetCatalogColumnsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/catalogColumns',
          method: 'GET',
        },
      ],
    }),
)

export type LinksCatalogGetCatalogColumnsLink = z.infer<
  typeof LinksCatalogGetCatalogColumnsLinkSchema
>

export const LinksCatalogGetCategoriesLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/categories',
          method: 'GET',
        },
      ],
    }),
)

export type LinksCatalogGetCategoriesLink = z.infer<typeof LinksCatalogGetCategoriesLinkSchema>

export const LinksCatalogComputeExpressionLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/customColumns/computeExpression',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'computeExpressionRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
)

export type LinksCatalogComputeExpressionLink = z.infer<
  typeof LinksCatalogComputeExpressionLinkSchema
>

export const LinksCatalogGetCustomColumnsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/customColumns',
          method: 'GET',
        },
      ],
    }),
)

export type LinksCatalogGetCustomColumnsLink = z.infer<
  typeof LinksCatalogGetCustomColumnsLinkSchema
>

export const LinksImportationGetReportingsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations',
          method: 'GET',
        },
      ],
    }),
)

export type LinksImportationGetReportingsLink = z.infer<
  typeof LinksImportationGetReportingsLinkSchema
>

export const LinksImportationGetManualUpdateLastInputConfigLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/inputConfiguration',
          method: 'GET',
        },
      ],
    }),
)

export type LinksImportationGetManualUpdateLastInputConfigLink = z.infer<
  typeof LinksImportationGetManualUpdateLastInputConfigLinkSchema
>

export const LinksCatalogGetProductsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/products/list',
          method: 'POST',
          parameters: {
            request: { in: 'body', required: true, schema: 'getProductsRequest', type: 'object' },
          },
        },
      ],
    }),
)

export type LinksCatalogGetProductsLink = z.infer<typeof LinksCatalogGetProductsLinkSchema>

export const LinksCatalogGetRandomProductsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/products/random',
          method: 'GET',
        },
      ],
    }),
)

export type LinksCatalogGetRandomProductsLink = z.infer<
  typeof LinksCatalogGetRandomProductsLinkSchema
>

export const LinksCatalogStoreIndexLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [{ href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3', method: 'GET' }],
    }),
)

export type LinksCatalogStoreIndexLink = z.infer<typeof LinksCatalogStoreIndexLinkSchema>

export const LinksImportationStartManualUpdateLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/start',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'startManualImportRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
)

export type LinksImportationStartManualUpdateLink = z.infer<
  typeof LinksImportationStartManualUpdateLinkSchema
>

export const CatalogStoreIndexLinksSchema = z.object({
  autoImportInfo: LinksAutoGetAutoImportConfigurationLinkSchema.exactOptional(),
  catalogColumns: LinksCatalogGetCatalogColumnsLinkSchema.exactOptional(),
  categories: LinksCatalogGetCategoriesLinkSchema.exactOptional(),
  computeExpression: LinksCatalogComputeExpressionLinkSchema.exactOptional(),
  customColumns: LinksCatalogGetCustomColumnsLinkSchema.exactOptional(),
  importations: LinksImportationGetReportingsLinkSchema.exactOptional(),
  inputConfiguration: LinksImportationGetManualUpdateLastInputConfigLinkSchema.exactOptional(),
  products: LinksCatalogGetProductsLinkSchema.exactOptional(),
  randomProducts: LinksCatalogGetRandomProductsLinkSchema.exactOptional(),
  self: LinksCatalogStoreIndexLinkSchema,
  startImportation: LinksImportationStartManualUpdateLinkSchema.exactOptional(),
})

export type CatalogStoreIndexLinks = z.infer<typeof CatalogStoreIndexLinksSchema>

export const CatalogStoreStatusSchema = z
  .enum(['OK', 'Failed', 'Outdated'])
  .meta({
    description:
      'Indicates the status of the catalog store.\n* OK: If the latest importation is a success!\n* Failed: If the latest importation has failed !\n* Outdated: If the latest succeed importation is later than 1 day.\n',
    examples: ['OK'],
  })

export type CatalogStoreStatus = z.infer<typeof CatalogStoreStatusSchema>

export const CatalogStoreIndexSchema = z.object({
  links: CatalogStoreIndexLinksSchema,
  status: CatalogStoreStatusSchema,
})

export type CatalogStoreIndex = z.infer<typeof CatalogStoreIndexSchema>

export const CatalogStoreIndexListSchema = z.object({
  links: z
    .record(z.string(), CatalogStoreIndexSchema)
    .meta({ description: 'The key is the store identifier.' })
    .exactOptional(),
})

export type CatalogStoreIndexList = z.infer<typeof CatalogStoreIndexListSchema>

export const CatalogIndexSchema = z.object({
  links: CatalogIndexLinksSchema,
  lovLinks: CatalogIndexLOVLinksSchema,
  storeLinks: CatalogStoreIndexListSchema.exactOptional(),
})

export type CatalogIndex = z.infer<typeof CatalogIndexSchema>

export const CategorySchema = z
  .object({
    categoryId: BeezUPCommonCatalogCategoryIdSchema.exactOptional(),
    categoryPath: BeezUPCommonCatalogCategoryPathSchema,
    selfProductCount: z
      .int32()
      .meta({ description: 'The product count related to this category', examples: ['101'] }),
    totalProductCount: z
      .int32()
      .meta({
        description: 'The total product count related to this category and his sub categories',
        examples: ['101'],
      }),
  })
  .meta({ description: 'The catalog category' })

export type Category = z.infer<typeof CategorySchema>

export const CategoryListSchema = z
  .object({ categories: z.array(CategorySchema).meta({ description: 'The category list' }) })
  .meta({ description: 'The object which contains the category list' })

export type CategoryList = z.infer<typeof CategoryListSchema>

export const CategoryMappingStatusSchema = z
  .enum(['warning', 'success', 'failed'])
  .meta({ examples: ['success'] })

export type CategoryMappingStatus = z.infer<typeof CategoryMappingStatusSchema>

export const CategoryMappingStateSchema = z
  .object({
    status: CategoryMappingStatusSchema.exactOptional(),
    uncategorizedProductCount: z
      .int32()
      .meta({ description: 'Indicates the uncategorized product count', examples: ['101'] })
      .exactOptional(),
    withoutCategoryCostProductCount: z
      .int32()
      .meta({
        description: 'Indicates the count of products without cost defined',
        examples: ['42'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The category mapping state of the channel catalog' })

export type CategoryMappingState = z.infer<typeof CategoryMappingStateSchema>

export const EncryptedBlocklyExpressionSchema = z
  .string()
  .meta({
    description: 'The encrypted XML Blockly representation of the expression',
    examples: ['apokpoa,opz,sixsoisiosnoisn'],
  })

export type EncryptedBlocklyExpression = z.infer<typeof EncryptedBlocklyExpressionSchema>

export const EncryptedExpressionSchema = z
  .string()
  .meta({
    description: 'The encrypted excel expression of the column',
    examples: ['uziushdczaniodnndonisodndsiondsoidsndoin'],
  })

export type EncryptedExpression = z.infer<typeof EncryptedExpressionSchema>

export const ChangeCustomColumnExpressionRequestSchema = z
  .object({
    encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
    encryptedExpression: EncryptedExpressionSchema,
  })
  .meta({ description: 'The request message to change the custom column expression' })

export type ChangeCustomColumnExpressionRequest = z.infer<
  typeof ChangeCustomColumnExpressionRequestSchema
>

export const ChangeCustomColumnRequestSchema = z
  .object({
    encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
    encryptedExpression: EncryptedExpressionSchema,
    userColumName: UserColumNameSchema,
  })
  .meta({ description: 'The message request to change a custom column expression an user name' })

export type ChangeCustomColumnRequest = z.infer<typeof ChangeCustomColumnRequestSchema>

export const ChangeEmailRequestSchema = z.object({ newEmail: BeezUPCommonEmailSchema })

export type ChangeEmailRequest = z.infer<typeof ChangeEmailRequestSchema>

export const ChangeOrderRequestSchema = z
  .record(z.string(), z.string())
  .meta({
    description:
      'All properties with the prefix order_ are translated in the list of values /user/lov#OrderMetaInfoPosted',
    examples: [
      {
        order_Shipping_CarrierName: 'La poste',
        order_Shipping_EstimatedDeliveryDate: '2014-09-24T09:58:00Z',
        order_Shipping_FulfillmentDate: '2014-09-23T09:58:00Z',
        order_Shipping_ShipperTrackingNumber: '1H01845163783',
        order_Shipping_ShippingUrl: 'https://trackingpackage.com?number=1H01845163783',
      },
    ],
  })

export type ChangeOrderRequest = z.infer<typeof ChangeOrderRequestSchema>

export const EtagSchema = z
  .string()
  .meta({
    description:
      'ETag value to identify the order.\\\nThis information is required for the operation GetOrder and ChangeOrder.\\\nFor more details go to this link: http://tools.ietf.org/html/rfc7232#section-2.3\n',
    examples: ['"ca071a4580129f932a03971968ffef69"'],
  })

export type Etag = z.infer<typeof EtagSchema>

export const OrderIdentifierWithETagSchema = z.intersection(
  OrderIdentifierSchema,
  z
    .looseObject({ etag: EtagSchema })
    .refine((val) =>
      ['marketplaceTechnicalCode', 'accountId', 'beezUPOrderId'].every((key) => key in val),
    ),
)

export type OrderIdentifierWithETag = z.infer<typeof OrderIdentifierWithETagSchema>

export const ChangeOrderListRequestItemSchema = z
  .object({
    changeOrderRequest: ChangeOrderRequestSchema.exactOptional(),
    order: OrderIdentifierWithETagSchema,
  })
  .meta({ description: 'Contains the order identifier and the change order request' })

export type ChangeOrderListRequestItem = z.infer<typeof ChangeOrderListRequestItemSchema>

export const ChangeOrderListRequestSchema = z
  .object({
    changeOrders: z
      .array(ChangeOrderListRequestItemSchema)
      .meta({ description: 'The change order operations' }),
  })
  .meta({
    description: 'Contains all change order operations you want to make.  (max 100 items per call)',
  })

export type ChangeOrderListRequest = z.infer<typeof ChangeOrderListRequestSchema>

export const ChangeOrderListRequestItemV2Schema = z
  .object({
    changeOrderRequest: ChangeOrderRequestSchema.exactOptional(),
    order: OrderIdentifierSchema,
  })
  .meta({ description: 'Contains the order identifier and the change order request' })

export type ChangeOrderListRequestItemV2 = z.infer<typeof ChangeOrderListRequestItemV2Schema>

export const ChangeOrderListRequestV2Schema = z
  .object({
    changeOrders: z
      .array(ChangeOrderListRequestItemV2Schema)
      .meta({ description: 'The change order operations' }),
  })
  .meta({
    description: 'Contains all change order operations you want to make.  (max 100 items per call)',
  })

export type ChangeOrderListRequestV2 = z.infer<typeof ChangeOrderListRequestV2Schema>

export const ExecutionUUIDSchema = z
  .uuid()
  .meta({
    description: 'The execution identifier',
    examples: ['8D4176FA78D5A7Fffa91e9edc694ec5858be9a1b109507c'],
  })

export type ExecutionUUID = z.infer<typeof ExecutionUUIDSchema>

export const SourceTypeSchema = z
  .enum(['Api', 'Go'])
  .meta({ description: 'Indicates the origin of the operation', examples: ['Api'] })

export type SourceType = z.infer<typeof SourceTypeSchema>

export const ChangeOrderReportingSchema = z
  .object({
    changeOrderType: BusinessOperationTypeSchema.exactOptional(),
    creationUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The creation UTC date of the execution',
        examples: ['2017-04-01T13:10:03Z'],
      })
      .exactOptional(),
    details: z.record(z.string(), z.object({})).exactOptional(),
    errorMessage: z
      .string()
      .meta({
        description: 'The error message during the execution',
        examples: ['This is an error message'],
      })
      .exactOptional(),
    executionUUID: ExecutionUUIDSchema.exactOptional(),
    ipAddress: z
      .string()
      .meta({ description: 'The IP address who request this operation', examples: ['127.0.0.1'] })
      .exactOptional(),
    lastUpdateUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The last update UTC date of the execution',
        examples: ['2017-04-01T13:10:05Z'],
      })
      .exactOptional(),
    processingStatus: z
      .string()
      .meta({ description: 'The processing status of the execution', examples: ['Done'] })
      .exactOptional(),
    sourceType: SourceTypeSchema.exactOptional(),
    sourceUserId: BeezUPCommonUserIdSchema.exactOptional(),
    sourceUserName: z
      .string()
      .meta({ examples: ['Guillaume Tell'] })
      .exactOptional(),
    testMode: z
      .boolean()
      .meta({ description: 'This operation was a test', examples: ['false'] })
      .exactOptional(),
  })
  .meta({ description: 'The reporting related to a change order operation' })

export type ChangeOrderReporting = z.infer<typeof ChangeOrderReportingSchema>

export const ChangePasswordRequestSchema = z.object({
  newPassword: z
    .string()
    .meta({
      description:
        'Your new password. Which must respect the same constraints as the user registeration',
    }),
  oldPassword: z.string().meta({ description: 'Your current password' }),
})

export type ChangePasswordRequest = z.infer<typeof ChangePasswordRequestSchema>

export const ChangeUserColumnNameRequestSchema = z
  .object({ userColumName: UserColumNameSchema })
  .meta({ description: 'The message request for the change user column name' })

export type ChangeUserColumnNameRequest = z.infer<typeof ChangeUserColumnNameRequestSchema>

export const ChannelCatalogCategoryMappingSettingsSchema = z.object({
  categoryMappingDisabledByMerchant: z
    .boolean()
    .meta({
      description:
        "Optional parameter. Indicates that you have decided to do not map your categories with the channel's categories.",
      examples: ['false'],
    })
    .exactOptional(),
})

export type ChannelCatalogCategoryMappingSettings = z.infer<
  typeof ChannelCatalogCategoryMappingSettingsSchema
>

export const ChannelCategorySettingsSchema = z.object({
  mappingLeafRequired: z
    .boolean()
    .meta({
      description: 'Indicates if the category mapping is required on category path leaf or not',
      examples: ['true'],
    })
    .exactOptional(),
  mappingRequired: z
    .boolean()
    .meta({
      description:
        'Indicates if the category mapping is required, otherwise you can map the categories but it will not block the publication of your catalog',
      examples: ['true'],
    })
    .exactOptional(),
})

export type ChannelCategorySettings = z.infer<typeof ChannelCategorySettingsSchema>

export const CostTypeSchema = z
  .enum(['CPC_Global', 'CPA_Global', 'CPC_ByCategory', 'CPA_ByCategory', 'Fixed_Global'])
  .meta({
    description:
      'CPC means cost per click.\nCPA means cost per action.\nYou can have CPC/CPA with a global cost value.\nYou can have CPC/CPA by category the cost value MUST be null\nYou can have global fixed price.\n',
    examples: ['Fixed_Global'],
  })

export type CostType = z.infer<typeof CostTypeSchema>

export const ChannelCostSettingsSchema = z
  .object({
    costType: CostTypeSchema,
    globalCostValue: z
      .number()
      .meta({
        description: 'In case of global cost type, you have to indicate the cost value.',
        examples: ['10.21'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Indicate the default configuration of the cost on this channel.' })

export type ChannelCostSettings = z.infer<typeof ChannelCostSettingsSchema>

export const ChannelCatalogColumnMappingSchema = z
  .object({
    catalogColumnId: BeezUPCommonCatalogColumnIdSchema.exactOptional(),
    channelCategoryPath: BeezUPCommonChannelCategoryPathSchema.exactOptional(),
    channelColumnId: BeezUPCommonChannelColumnIdSchema,
  })
  .meta({
    description:
      'Represent a mapping between a channel column (considering channel category mapping) and a catalog column',
  })

export type ChannelCatalogColumnMapping = z.infer<typeof ChannelCatalogColumnMappingSchema>

export const ChannelCatalogColumnMappingWithNameSchema = z.intersection(
  ChannelCatalogColumnMappingSchema,
  z
    .looseObject({
      catalogBeezUPColumnName: BeezUPCommonBeezUPColumnNameSchema.exactOptional(),
      catalogColumnName: BeezUPCommonCatalogColumnUserNameSchema.exactOptional(),
      channelBeezUPColumnName: BeezUPCommonBeezUPColumnNameSchema.exactOptional(),
      channelColumnName: BeezUPCommonChannelColumnNameSchema,
    })
    .refine((val) => ['channelColumnId'].every((key) => key in val)),
)

export type ChannelCatalogColumnMappingWithName = z.infer<
  typeof ChannelCatalogColumnMappingWithNameSchema
>

export const ChannelCatalogColumnMappingListWithNameSchema = z
  .array(ChannelCatalogColumnMappingWithNameSchema)
  .meta({ description: 'The column mapping list between a channel and a catalog' })

export type ChannelCatalogColumnMappingListWithName = z.infer<
  typeof ChannelCatalogColumnMappingListWithNameSchema
>

export const CostSettingsSchema = z
  .object({
    costType: CostTypeSchema,
    globalCostValue: z
      .number()
      .meta({
        description: 'In case of global cost type, you have to indicate the cost value.',
        examples: ['10.21'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'If this property is not indicated please force the user to configure the cost settings.\nDefines the cost type you have on this channel with the cost value.\n',
  })

export type CostSettings = z.infer<typeof CostSettingsSchema>

export const ExclusionFilterNameSchema = z
  .string()
  .meta({ description: 'The exclusion filter name', examples: ['Exclude sony products'] })

export type ExclusionFilterName = z.infer<typeof ExclusionFilterNameSchema>

export const FilterOperatorNameSchema = z
  .string()
  .meta({ description: 'The exclusion filter operator name', examples: ['Contains'] })

export type FilterOperatorName = z.infer<typeof FilterOperatorNameSchema>

export const ExclusionFilterSchema = z
  .object({
    channelColumnId: BeezUPCommonChannelColumnIdSchema,
    enabled: z
      .boolean()
      .meta({ description: 'indicates if the filter is currently enable.', examples: ['true'] }),
    groupId: z
      .guid()
      .meta({
        description:
          'Indicate the filter\'s group. All filters in the same group means an "AND" operation in the filter group',
        examples: ['d9833f4b-718a-436f-bab5-89da3d21bf60'],
      }),
    name: ExclusionFilterNameSchema,
    operatorName: FilterOperatorNameSchema,
    position: z
      .int32()
      .min(1)
      .meta({ description: 'The position of the exclusion filter', examples: ['1'] }),
    positionInGroup: z
      .int32()
      .min(1)
      .meta({
        description:
          'Indicate the filter group position. This information is used for the UI purpose and must be unique in the filter group.',
        examples: ['1'],
      }),
    value: z
      .string()
      .max(4000)
      .meta({
        description: 'The value indicate by the user when the filter operation requires it.',
        examples: ['sony'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The exclusion filter' })

export type ExclusionFilter = z.infer<typeof ExclusionFilterSchema>

export const ExclusionFiltersSchema = z
  .array(ExclusionFilterSchema)
  .meta({ description: 'The exclusion filter list' })

export type ExclusionFilters = z.infer<typeof ExclusionFiltersSchema>

export const GeneralSettingsSchema = z
  .object({
    acceptToPublishInfo: z
      .boolean()
      .meta({
        description:
          'If true then you authorize disclosure of my statistics generated from clicks and sales',
        examples: ['true'],
      }),
    activeBeezUPTracking: z
      .boolean()
      .default(true)
      .meta({
        description: 'Activate BeezUP tracking for my statistics (checked by default)',
        examples: ['true'],
      }),
    doNotExportOutOfStockProducts: z
      .boolean()
      .meta({
        description:
          'Do not export "out of stock" products. Note: this option is not taken into account by the counter.\n',
        examples: ['true'],
      }),
  })
  .meta({ description: 'Represents the general settings of your channel catalog' })

export type GeneralSettings = z.infer<typeof GeneralSettingsSchema>

export const LinksGetChannelCatalogCategoriesLinkSchema = z.intersection(
  z.intersection(
    BeezUPCommonLink3Schema,
    z
      .any()
      .meta({
        description: 'If you did not configure the cost settings this link will not be displayed.',
      }),
  ),
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/categories',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetChannelCatalogCategoriesLink = z.infer<
  typeof LinksGetChannelCatalogCategoriesLinkSchema
>

export const ExternalLinksGetChannelInfoLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [{ href: '/v2/user/channels/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0', method: 'GET' }],
    }),
)

export type ExternalLinksGetChannelInfoLink = z.infer<typeof ExternalLinksGetChannelInfoLinkSchema>

export const LinksConfigureChannelCatalogColumnMappingsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/columnMappings',
          method: 'PUT',
        },
      ],
    }),
)

export type LinksConfigureChannelCatalogColumnMappingsLink = z.infer<
  typeof LinksConfigureChannelCatalogColumnMappingsLinkSchema
>

export const LinksConfigureChannelCatalogCostSettingsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/settings/cost',
          method: 'POST',
        },
      ],
    }),
)

export type LinksConfigureChannelCatalogCostSettingsLink = z.infer<
  typeof LinksConfigureChannelCatalogCostSettingsLinkSchema
>

export const LinksConfigureChannelCatalogGeneralSettingsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/settings/general',
          method: 'POST',
        },
      ],
    }),
)

export type LinksConfigureChannelCatalogGeneralSettingsLink = z.infer<
  typeof LinksConfigureChannelCatalogGeneralSettingsLinkSchema
>

export const LinksDeleteChannelCatalogLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        { href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0', method: 'DELETE' },
      ],
    }),
)

export type LinksDeleteChannelCatalogLink = z.infer<typeof LinksDeleteChannelCatalogLinkSchema>

export const LinksDisableChannelCatalogLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/disable',
          method: 'POST',
        },
      ],
    }),
)

export type LinksDisableChannelCatalogLink = z.infer<typeof LinksDisableChannelCatalogLinkSchema>

export const LinksDisableChannelCatalogCategoryMappingLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/categories/disableMapping',
          method: 'POST',
        },
      ],
    }),
)

export type LinksDisableChannelCatalogCategoryMappingLink = z.infer<
  typeof LinksDisableChannelCatalogCategoryMappingLinkSchema
>

export const LinksEnableChannelCatalogLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/enable',
          method: 'POST',
        },
      ],
    }),
)

export type LinksEnableChannelCatalogLink = z.infer<typeof LinksEnableChannelCatalogLinkSchema>

export const LinksGetChannelCatalogExclusionFiltersLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exclusionFilters',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetChannelCatalogExclusionFiltersLink = z.infer<
  typeof LinksGetChannelCatalogExclusionFiltersLinkSchema
>

export const LinksGetChannelCatalogExportationCacheInfoLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exportations/cache',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetChannelCatalogExportationCacheInfoLink = z.infer<
  typeof LinksGetChannelCatalogExportationCacheInfoLinkSchema
>

export const ExternalLinksGetChannelCatalogMarketplaceSettingsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/marketplaces/channelcatatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/settings',
          method: 'GET',
        },
      ],
    }),
)

export type ExternalLinksGetChannelCatalogMarketplaceSettingsLink = z.infer<
  typeof ExternalLinksGetChannelCatalogMarketplaceSettingsLinkSchema
>

export const LinksGetChannelCatalogProductInfoListLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products',
          method: 'POST',
        },
      ],
    }),
)

export type LinksGetChannelCatalogProductInfoListLink = z.infer<
  typeof LinksGetChannelCatalogProductInfoListLinkSchema
>

export const LinksReenableChannelCatalogCategoryMappingLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/categories/reenableMapping',
          method: 'POST',
        },
      ],
    }),
)

export type LinksReenableChannelCatalogCategoryMappingLink = z.infer<
  typeof LinksReenableChannelCatalogCategoryMappingLinkSchema
>

export const LinksGetChannelCatalogLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        { href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0', method: 'GET' },
      ],
    }),
)

export type LinksGetChannelCatalogLink = z.infer<typeof LinksGetChannelCatalogLinkSchema>

export const ChannelCatalogLinksSchema = z
  .object({
    categoryMappings: LinksGetChannelCatalogCategoriesLinkSchema.exactOptional(),
    channelInfo: ExternalLinksGetChannelInfoLinkSchema.exactOptional(),
    configureColumnMappings: LinksConfigureChannelCatalogColumnMappingsLinkSchema.exactOptional(),
    configureCostSettings: LinksConfigureChannelCatalogCostSettingsLinkSchema.exactOptional(),
    configureGeneralSettings: LinksConfigureChannelCatalogGeneralSettingsLinkSchema.exactOptional(),
    delete: LinksDeleteChannelCatalogLinkSchema.exactOptional(),
    disable: LinksDisableChannelCatalogLinkSchema.exactOptional(),
    disableCategoryMappings: LinksDisableChannelCatalogCategoryMappingLinkSchema.exactOptional(),
    enable: LinksEnableChannelCatalogLinkSchema.exactOptional(),
    exclusionFilters: LinksGetChannelCatalogExclusionFiltersLinkSchema.exactOptional(),
    exportationCacheInfo: LinksGetChannelCatalogExportationCacheInfoLinkSchema.exactOptional(),
    marketplaceSettings:
      ExternalLinksGetChannelCatalogMarketplaceSettingsLinkSchema.exactOptional(),
    products: LinksGetChannelCatalogProductInfoListLinkSchema.exactOptional(),
    reenableCategoryMappings: LinksReenableChannelCatalogCategoryMappingLinkSchema.exactOptional(),
    self: LinksGetChannelCatalogLinkSchema,
  })
  .meta({ description: 'Indicates the actions you can do on a channel catalog' })

export type ChannelCatalogLinks = z.infer<typeof ChannelCatalogLinksSchema>

export const ColumnMappingStatusSchema = z
  .enum(['warning', 'success', 'failed'])
  .meta({ examples: ['success'] })

export type ColumnMappingStatus = z.infer<typeof ColumnMappingStatusSchema>

export const ChannelCatalogStateSchema = z
  .object({
    apiSettingsStatus: BeezUPCommonApiSettingsStatusSchema.exactOptional(),
    categoryMappingState: CategoryMappingStateSchema,
    columnMappingStatus: ColumnMappingStatusSchema,
    exportedProductCount: z.int32().meta({ examples: ['101'] }),
  })
  .meta({ description: 'Channel Catalog State' })

export type ChannelCatalogState = z.infer<typeof ChannelCatalogStateSchema>

export const ChannelCatalogSchema = z.intersection(
  BeezUPCommonChannelBasicInfoSchema,
  z
    .looseObject({
      categoryMappingSettings: ChannelCatalogCategoryMappingSettingsSchema.exactOptional(),
      channelCatalogId: BeezUPCommonChannelCatalogIdSchema,
      channelCategorySettings: ChannelCategorySettingsSchema,
      channelCostSettings: ChannelCostSettingsSchema,
      columnMappings: ChannelCatalogColumnMappingListWithNameSchema.exactOptional(),
      costSettings: CostSettingsSchema.exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'Indicates if the channel catalog is enable', examples: ['true'] }),
      exclusionFilters: ExclusionFiltersSchema.exactOptional(),
      exportUrl: BeezUPCommonHttpUrlSchema.exactOptional(),
      generalSettings: GeneralSettingsSchema,
      isMarketplace: z
        .boolean()
        .meta({
          description: 'Indicates if this channel catalog is related to a marketplace',
          examples: ['true'],
        }),
      links: ChannelCatalogLinksSchema,
      state: ChannelCatalogStateSchema,
      storeId: BeezUPCommonStoreIdSchema,
      types: z
        .array(z.string())
        .meta({
          description: 'The channel type list related to the channel',
          examples: [['Marketplace']],
        }),
    })
    .refine((val) => ['channelId', 'channelName', 'channelImageUrl'].every((key) => key in val))
    .meta({ description: 'The channel catalog' }),
)

export type ChannelCatalog = z.infer<typeof ChannelCatalogSchema>

export const ChannelCatalogCategoryCostValueSchema = z
  .number()
  .meta({
    description:
      'In case of CPC_ByCategory or CPA_ByCategory cost type, you have to indicate the cost value.',
    examples: ['10.21'],
  })

export type ChannelCatalogCategoryCostValue = z.infer<typeof ChannelCatalogCategoryCostValueSchema>

export const ChannelCatalogCategoryConfigurationSchema = z
  .object({
    autoMapNewSubCategories: z
      .boolean()
      .meta({
        description:
          'Great feature! In case of mapping to parent catalog category, you can ask to automatically map new sub catalog category in the next importation to this channel category path.',
        examples: ['true'],
      }),
    catalogCategoryPath: BeezUPCommonCatalogCategoryPathSchema,
    channelCategoryPath: BeezUPCommonChannelCategoryPathSchema.exactOptional(),
    costValue: ChannelCatalogCategoryCostValueSchema.exactOptional(),
  })
  .meta({
    description:
      'Represent a mapping between a catalog category path and a channel category path.\nThe cost on this mapping can be applied.\n',
  })

export type ChannelCatalogCategoryConfiguration = z.infer<
  typeof ChannelCatalogCategoryConfigurationSchema
>

export const LinksConfigureChannelCatalogCategoryLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/category/configure',
          method: 'POST',
        },
      ],
    }),
)

export type LinksConfigureChannelCatalogCategoryLink = z.infer<
  typeof LinksConfigureChannelCatalogCategoryLinkSchema
>

export const ChannelCatalogCategoryMappingInfoLinksSchema = z.object({
  configureCategories: LinksConfigureChannelCatalogCategoryLinkSchema.exactOptional(),
})

export type ChannelCatalogCategoryMappingInfoLinks = z.infer<
  typeof ChannelCatalogCategoryMappingInfoLinksSchema
>

export const ChannelCatalogCategoryConfigurationInfoSchema = z
  .object({
    catalogCategoryPath: BeezUPCommonCatalogCategoryPathSchema,
    channelCategoryPath: BeezUPCommonChannelCategoryPathSchema.exactOptional(),
    costValue: ChannelCatalogCategoryCostValueSchema.exactOptional(),
    links: ChannelCatalogCategoryMappingInfoLinksSchema,
  })
  .meta({ description: 'For all catalog categories the current mapping applied' })

export type ChannelCatalogCategoryConfigurationInfo = z.infer<
  typeof ChannelCatalogCategoryConfigurationInfoSchema
>

export const CostStatusSchema = z
  .enum(['required', 'optional', 'notConfigurable'])
  .meta({ examples: ['required'] })

export type CostStatus = z.infer<typeof CostStatusSchema>

export const ChannelCatalogCategoryMappingsLinksSchema = z
  .object({
    disable: LinksDisableChannelCatalogCategoryMappingLinkSchema.exactOptional(),
    reenable: LinksReenableChannelCatalogCategoryMappingLinkSchema.exactOptional(),
    self: LinksGetChannelCatalogCategoriesLinkSchema,
  })
  .meta({ description: 'The action you can do on the category mappings' })

export type ChannelCatalogCategoryMappingsLinks = z.infer<
  typeof ChannelCatalogCategoryMappingsLinksSchema
>

export const MappingStatusSchema = z
  .enum(['required', 'optional', 'notConfigurable'])
  .meta({ examples: ['required'] })

export type MappingStatus = z.infer<typeof MappingStatusSchema>

export const ChannelCatalogCategoryConfigurationListSchema = z.object({
  channelCatalogCategoryConfigurations: z.array(ChannelCatalogCategoryConfigurationInfoSchema),
  costStatus: CostStatusSchema,
  links: ChannelCatalogCategoryMappingsLinksSchema,
  mappingStatus: MappingStatusSchema,
})

export type ChannelCatalogCategoryConfigurationList = z.infer<
  typeof ChannelCatalogCategoryConfigurationListSchema
>

export const ChannelCatalogColumnMappingListSchema = z
  .array(ChannelCatalogColumnMappingSchema)
  .meta({ description: 'The column mapping list between a channel and a catalog' })

export type ChannelCatalogColumnMappingList = z.infer<typeof ChannelCatalogColumnMappingListSchema>

export const ChannelCatalogExportCacheInfoSchema = z.object({
  cacheStatus: z
    .string()
    .meta({ description: 'The cache status', examples: ['ReadyForGeneration'] }),
  expirationUtcDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The expiration UTC date of the cache',
      examples: ['2014-08-25T08:02:31.584Z'],
    })
    .exactOptional(),
  feedUrl: z
    .string()
    .meta({ description: 'The feed url', examples: ['https://www.scootmotoshop.com/feed.xml'] })
    .exactOptional(),
  lastContentChangeUtcDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The last content change UTC date',
      examples: ['2014-08-25T07:30:31.584Z'],
    })
    .exactOptional(),
  lastUpdateUtcDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The last update UTC date of the cache',
      examples: ['2014-08-25T07:32:31.584Z'],
    })
    .exactOptional(),
})

export type ChannelCatalogExportCacheInfo = z.infer<typeof ChannelCatalogExportCacheInfoSchema>

export const LinksClearChannelCatalogExportationCacheLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exportations/cache/clear',
          method: 'POST',
        },
      ],
    }),
)

export type LinksClearChannelCatalogExportationCacheLink = z.infer<
  typeof LinksClearChannelCatalogExportationCacheLinkSchema
>

export const ChannelCatalogExportCacheInfoResponseLinksSchema = z.object({
  clear: LinksClearChannelCatalogExportationCacheLinkSchema.exactOptional(),
  self: LinksGetChannelCatalogExportationCacheInfoLinkSchema,
})

export type ChannelCatalogExportCacheInfoResponseLinks = z.infer<
  typeof ChannelCatalogExportCacheInfoResponseLinksSchema
>

export const ChannelCatalogExportCacheInfoResponseSchema = z.object({
  cacheInfo: ChannelCatalogExportCacheInfoSchema,
  links: ChannelCatalogExportCacheInfoResponseLinksSchema,
})

export type ChannelCatalogExportCacheInfoResponse = z.infer<
  typeof ChannelCatalogExportCacheInfoResponseSchema
>

export const ChannelCatalogExportationReportingSchema = z.object({
  cacheStatus: z
    .string()
    .meta({ description: 'The cache status during the exportation', examples: ['Available'] })
    .exactOptional(),
  clientIpAddress: z
    .string()
    .meta({
      description: 'The IP address of the client who requests this exportation',
      examples: ['42.101.42.101'],
    }),
  clientUserAgent: z
    .string()
    .meta({
      description: 'The http header User-Agent sent by the client who requests this operation',
      examples: ['Wget/1.13.4 (linux-gnu)'],
    }),
  exportationDuration: z
    .string()
    .regex(
      /(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])/,
    )
    .meta({
      description: "The exportation duration. \\\n'00:01:00' measn 1 minute.\n",
      examples: ['00:01:00'],
    })
    .exactOptional(),
  exportationUtcDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The exportation UTC date', examples: ['2014-08-25T07:32:31.584Z'] }),
  exportedProductCount: z
    .int32()
    .meta({
      description: 'The exportated product count during this exportation',
      examples: ['10142'],
    })
    .exactOptional(),
})

export type ChannelCatalogExportationReporting = z.infer<
  typeof ChannelCatalogExportationReportingSchema
>

export const LinksGetChannelCatalogExportationHistoryLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exportations/history',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetChannelCatalogExportationHistoryLink = z.infer<
  typeof LinksGetChannelCatalogExportationHistoryLinkSchema
>

export const ChannelCatalogExportationHistoryLinksSchema = z.object({
  self: LinksGetChannelCatalogExportationHistoryLinkSchema.exactOptional(),
})

export type ChannelCatalogExportationHistoryLinks = z.infer<
  typeof ChannelCatalogExportationHistoryLinksSchema
>

export const ChannelCatalogExportationHistorySchema = z.object({
  exportations: z.array(ChannelCatalogExportationReportingSchema),
  links: ChannelCatalogExportationHistoryLinksSchema,
  paginationResult: BeezUPCommonPaginationResultSchema.exactOptional(),
})

export type ChannelCatalogExportationHistory = z.infer<
  typeof ChannelCatalogExportationHistorySchema
>

export const LinksAddChannelCatalogLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/channelCatalogs', method: 'POST' }] }),
)

export type LinksAddChannelCatalogLink = z.infer<typeof LinksAddChannelCatalogLinkSchema>

export const ExternalLinksCatalogGetBeezUPColumnsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/catalogs/beezUPColumns', method: 'GET' }] }),
)

export type ExternalLinksCatalogGetBeezUPColumnsLink = z.infer<
  typeof ExternalLinksCatalogGetBeezUPColumnsLinkSchema
>

export const LinksGetChannelCatalogFilterOperatorsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/channelCatalogs/filterOperators', method: 'GET' }] }),
)

export type LinksGetChannelCatalogFilterOperatorsLink = z.infer<
  typeof LinksGetChannelCatalogFilterOperatorsLinkSchema
>

export const LinksGetChannelCatalogsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/channelCatalogs', method: 'GET' }] }),
)

export type LinksGetChannelCatalogsLink = z.infer<typeof LinksGetChannelCatalogsLinkSchema>

export const ChannelCatalogListLinksSchema = z
  .object({
    add: LinksAddChannelCatalogLinkSchema.exactOptional(),
    beezUPColumns: ExternalLinksCatalogGetBeezUPColumnsLinkSchema.exactOptional(),
    filterOperators: LinksGetChannelCatalogFilterOperatorsLinkSchema.exactOptional(),
    self: LinksGetChannelCatalogsLinkSchema.exactOptional(),
  })
  .meta({
    description:
      'Indicates how global actions you can do like how to create a channel catalog, exclusion filter operators, etc...\n',
  })

export type ChannelCatalogListLinks = z.infer<typeof ChannelCatalogListLinksSchema>

export const ChannelCatalogListLovLinksSchema = z.object({
  channelCatalogExclusionFilterOperatorLov: BeezUPCommonLOVLink3Schema.exactOptional(),
  channelCatalogExportCacheStatusLov: BeezUPCommonLOVLink3Schema.exactOptional(),
})

export type ChannelCatalogListLovLinks = z.infer<typeof ChannelCatalogListLovLinksSchema>

export const ChannelCatalogListSchema = z
  .object({
    channelCatalogs: z
      .record(z.string(), ChannelCatalogSchema)
      .meta({ description: 'The channel catalog list. The key is the channel catalog identifier' })
      .exactOptional(),
    links: ChannelCatalogListLinksSchema.exactOptional(),
    lovLinks: ChannelCatalogListLovLinksSchema.exactOptional(),
  })
  .meta({ description: 'This is the index of the channel catalog API' })

export type ChannelCatalogList = z.infer<typeof ChannelCatalogListSchema>

export const ChannelCatalogMarketplacePropertyDiscriminatorTypeSchema = z
  .enum([
    'channelCatalogMarketplaceStringProperty',
    'channelCatalogMarketplaceIntegerProperty',
    'channelCatalogMarketplaceBooleanProperty',
    'channelCatalogMarketplaceNumberProperty',
  ])
  .meta({ examples: ['string'] })

export type ChannelCatalogMarketplacePropertyDiscriminatorType = z.infer<
  typeof ChannelCatalogMarketplacePropertyDiscriminatorTypeSchema
>

export const ChannelCatalogMarketplacePropertyNameSchema = z
  .string()
  .meta({ description: 'Channel catalog marketplace property name', examples: ['PaypalAddress'] })

export type ChannelCatalogMarketplacePropertyName = z.infer<
  typeof ChannelCatalogMarketplacePropertyNameSchema
>

export const TypeSchema = z
  .enum(['string', 'integer', 'boolean', 'number'])
  .meta({ description: 'The Data Type', examples: ['string'] })

export type Type = z.infer<typeof TypeSchema>

export const ChannelCatalogMarketplacePropertySchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Indicate the description of the property',
        examples: ['If true allows to retireve one marketplace country only'],
      })
      .exactOptional(),
    discriminatorType: ChannelCatalogMarketplacePropertyDiscriminatorTypeSchema,
    info: BeezUPCommonInfoSummariesSchema.exactOptional(),
    lovLink: BeezUPCommonLOVLink3Schema.exactOptional(),
    lovRequired: z
      .boolean()
      .default(false)
      .meta({
        description: 'Indicates if the property value must be in the list of value.',
        examples: ['true'],
      })
      .exactOptional(),
    maxItems: z
      .int32()
      .min(1)
      .default(1)
      .meta({
        description: 'Indicates the maximum item count of the property value',
        examples: ['2'],
      })
      .exactOptional(),
    maxLength: z
      .int32()
      .min(1)
      .meta({ description: 'Indicates the maximum size of the property value', examples: ['500'] })
      .exactOptional(),
    minItems: z
      .int32()
      .min(0)
      .default(1)
      .meta({
        description: 'Indicates the minimum item count of the property value.',
        examples: ['1'],
      })
      .exactOptional(),
    minLength: z
      .int32()
      .min(0)
      .default(0)
      .meta({ description: 'Indicates the minimum size of the property value', examples: ['1'] })
      .exactOptional(),
    name: ChannelCatalogMarketplacePropertyNameSchema,
    offerIdRequired: z
      .int()
      .meta({
        description: 'Indicates the offer identifier required to configure this property.',
        examples: ['10'],
      })
      .exactOptional(),
    pattern: z
      .string()
      .meta({
        description:
          'Channel catalog marketplace setting value format validation regular expression',
        examples: [
          '(?:[a-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&\'*+/=?^_`{|}~-]+)*|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])',
        ],
      })
      .exactOptional(),
    position: z
      .int()
      .min(1)
      .meta({
        description: 'Indicate the position of the property in the display group',
        examples: ['1'],
      }),
    readOnly: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicate if the value cannot be changed. This is used for example for ebay token that should not be changed.',
        examples: ['false'],
      }),
    required: z
      .boolean()
      .default(false)
      .meta({ description: 'Indicate if the property is required or not', examples: ['true'] }),
    type: TypeSchema,
    visible: z
      .boolean()
      .default(true)
      .meta({
        description: 'Indicates if this property should be displayed in the configuration page.',
        examples: ['true'],
      }),
  })
  .meta({ description: 'Model for fetching a channel catalog marketplace property' })

export type ChannelCatalogMarketplaceProperty = z.infer<
  typeof ChannelCatalogMarketplacePropertySchema
>

export const ChannelCatalogMarketplaceBooleanPropertySchema = z.intersection(
  ChannelCatalogMarketplacePropertySchema,
  z.object({
    default: z
      .boolean()
      .meta({ description: 'Indicate the default values of the property', examples: ['false'] })
      .exactOptional(),
  }),
)

export type ChannelCatalogMarketplaceBooleanProperty = z.infer<
  typeof ChannelCatalogMarketplaceBooleanPropertySchema
>

export const ChannelCatalogMarketplaceSettingDiscriminatorTypeSchema = z
  .enum([
    'channelCatalogMarketplaceStringSetting',
    'channelCatalogMarketplaceIntegerSetting',
    'channelCatalogMarketplaceBooleanSetting',
    'channelCatalogMarketplaceNumberSetting',
  ])
  .meta({ examples: ['string'] })

export type ChannelCatalogMarketplaceSettingDiscriminatorType = z.infer<
  typeof ChannelCatalogMarketplaceSettingDiscriminatorTypeSchema
>

export const ChannelCatalogMarketplaceSettingSchema = z
  .object({
    discriminatorType: ChannelCatalogMarketplaceSettingDiscriminatorTypeSchema,
    name: ChannelCatalogMarketplacePropertyNameSchema,
  })
  .meta({ description: 'Model for fetching a channel catalog marketplace setting' })

export type ChannelCatalogMarketplaceSetting = z.infer<
  typeof ChannelCatalogMarketplaceSettingSchema
>

export const ChannelCatalogMarketplaceBooleanSettingSchema = z.intersection(
  ChannelCatalogMarketplaceSettingSchema,
  z.object({
    value: z
      .boolean()
      .meta({ description: 'Channel catalog marketplace property values', examples: ['false'] })
      .exactOptional(),
  }),
)

export type ChannelCatalogMarketplaceBooleanSetting = z.infer<
  typeof ChannelCatalogMarketplaceBooleanSettingSchema
>

export const ChannelCatalogMarketplaceIntegerPropertySchema = z.intersection(
  ChannelCatalogMarketplacePropertySchema,
  z.object({
    default: z
      .array(z.int())
      .meta({ description: 'Indicate the default values of the property', examples: [['201']] })
      .exactOptional(),
  }),
)

export type ChannelCatalogMarketplaceIntegerProperty = z.infer<
  typeof ChannelCatalogMarketplaceIntegerPropertySchema
>

export const ChannelCatalogMarketplaceIntegerSettingSchema = z.intersection(
  ChannelCatalogMarketplaceSettingSchema,
  z.object({
    values: z
      .array(z.int())
      .meta({ description: 'Channel catalog marketplace property values', examples: [['201']] })
      .exactOptional(),
  }),
)

export type ChannelCatalogMarketplaceIntegerSetting = z.infer<
  typeof ChannelCatalogMarketplaceIntegerSettingSchema
>

export const ChannelCatalogMarketplaceNumberPropertySchema = z.intersection(
  ChannelCatalogMarketplacePropertySchema,
  z.object({
    default: z
      .array(z.number())
      .meta({ description: 'Indicate the default values of the property', examples: [['201.69']] })
      .exactOptional(),
  }),
)

export type ChannelCatalogMarketplaceNumberProperty = z.infer<
  typeof ChannelCatalogMarketplaceNumberPropertySchema
>

export const ChannelCatalogMarketplaceNumberSettingSchema = z.intersection(
  ChannelCatalogMarketplaceSettingSchema,
  z.object({
    values: z
      .array(z.number())
      .meta({ description: 'Channel catalog marketplace property values', examples: [['201.69']] })
      .exactOptional(),
  }),
)

export type ChannelCatalogMarketplaceNumberSetting = z.infer<
  typeof ChannelCatalogMarketplaceNumberSettingSchema
>

export const ExternalLinksGetExternalConfigurationPageLinkSchema = BeezUPCommonLink3Schema

export type ExternalLinksGetExternalConfigurationPageLink = z.infer<
  typeof ExternalLinksGetExternalConfigurationPageLinkSchema
>

export const LinksGetChannelCatalogMarketplacePropertiesLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/marketplaces/channelcatatalogs/6a90fcfd-24c7-422e-a65f-aadb1725bbfe/properties',
        },
      ],
    }),
)

export type LinksGetChannelCatalogMarketplacePropertiesLink = z.infer<
  typeof LinksGetChannelCatalogMarketplacePropertiesLinkSchema
>

export const LinksGetChannelCatalogMarketplaceSettingsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/marketplaces/channelcatatalogs/6a90fcfd-24c7-422e-a65f-aadb1725bbfe/settings',
        },
      ],
    }),
)

export type LinksGetChannelCatalogMarketplaceSettingsLink = z.infer<
  typeof LinksGetChannelCatalogMarketplaceSettingsLinkSchema
>

export const ChannelCatalogMarketplacePropertiesLinksSchema = z.object({
  externalConfigurationPage: ExternalLinksGetExternalConfigurationPageLinkSchema.exactOptional(),
  self: LinksGetChannelCatalogMarketplacePropertiesLinkSchema,
  settings: LinksGetChannelCatalogMarketplaceSettingsLinkSchema.exactOptional(),
})

export type ChannelCatalogMarketplacePropertiesLinks = z.infer<
  typeof ChannelCatalogMarketplacePropertiesLinksSchema
>

export const ChannelCatalogMarketplacePropertyGroupSchema = z.object({
  name: z
    .string()
    .meta({
      description: 'Indicate the code identifier of the group',
      examples: ['AccountInformations'],
    }),
  position: z
    .int()
    .min(1)
    .meta({ description: 'Indicate the position of the group', examples: ['1'] }),
  properties: z.array(ChannelCatalogMarketplacePropertySchema).meta({
    examples: [
      [
        {
          name: 'EbayToken',
          position: '1',
          readOnly: 'true',
          values: [
            'AgAAAA**AQAAAA**aAAAAA**2VFhVg**nY+sHZ2PrBmdj6wVnY+sEZ2PrA2dj6AElISgCJaLpwWdj6x9nY+seQ**OEsBAA**AAMAAA**jzsVAMwj1dPBsyCEp0Fuj/toSBrfZF2JpKKDrrXIirMzgvgbsyxnA2h1wl7WjFD+TfdCmaBq3CAFLOog/433G5gsse1DLTT6uXFajdiHnPVfnL7QtKIpQEIwL8ZO5Tx1dGl0XQLsU7knPwbGHn5X6Z3JzXrCGvvpw2+MIzDNhasYlqPfOEr8Lct5dcsIIdhXl/qgrzALe5++v76/XjaXvP6eic3uCWBEXBiXC1uisjEtOqaNIPkFaiICBaXsQUzVZdM68bQatBg5bwf6hxvqOyNJRw4pttGStovcXXjL+aszw7ejbxLv1lJ6qeTMj5oRwTPl0AzBAejcY+DTBrLEmgdzrvWHLvMOa1ijGOGzVodBoDGimiqadCPQpAVZr0e7HvQIVbOlbmKpuCUFJ4RPCv0NxpkCm1/nxZWeS9H8gd/SfLf9Chgd115dcKzgxFBoSh7myJcw+MRM7szPQ2Pwv980dTRyHvbI8XR4OieYvXmU4H7Nl51N8B3qkjYFkdcp6J06eqs4dO68lDNdWZfXHkjwI3dY6umDUp4y82IdQl8IykPty3/DZfUAfqafgiAwMHZvXjewp5HhPjDi2zgf+5EcDlvf6rNMzjsghjdWUQi4WldDk+LXgkos6jswIQaNPdpW1D4KyPYWtGYknx0Xzzuc6WmBoVwGFalgMvCWWI9Gs2w6PG5GqB9zm1Fnr3svtPbNYPQ6q3VQpkKL2SWQXy383O1cp6ZMLI9GwZe0FnrqCxb/wc4XJUVw2RoR3qiX',
          ],
        },
        {
          name: 'PaypalAddress',
          pattern:
            '(?:[a-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&\'*+/=?^_`{|}~-]+)*|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])',
          position: '2',
          required: true,
          'x-pattern':
            '(?:[a-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&\'*+/=?^_`{|}~-]+)*|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])',
        },
      ],
    ],
  }),
})

export type ChannelCatalogMarketplacePropertyGroup = z.infer<
  typeof ChannelCatalogMarketplacePropertyGroupSchema
>

export const ChannelCatalogMarketplacePropertiesSchema = z.object({
  info: BeezUPCommonInfoSummariesSchema.exactOptional(),
  links: ChannelCatalogMarketplacePropertiesLinksSchema,
  propertyGroups: z.array(ChannelCatalogMarketplacePropertyGroupSchema).meta({
    description: 'The groups settings with constraints',
    examples: [
      [
        {
          name: 'AccountInformations',
          position: '1',
          properties: [
            {
              name: 'EbayToken',
              position: '1',
              readOnly: 'true',
              values: [
                'AgAAAA**AQAAAA**aAAAAA**2VFhVg**nY+sHZ2PrBmdj6wVnY+sEZ2PrA2dj6AElISgCJaLpwWdj6x9nY+seQ**OEsBAA**AAMAAA**jzsVAMwj1dPBsyCEp0Fuj/toSBrfZF2JpKKDrrXIirMzgvgbsyxnA2h1wl7WjFD+TfdCmaBq3CAFLOog/433G5gsse1DLTT6uXFajdiHnPVfnL7QtKIpQEIwL8ZO5Tx1dGl0XQLsU7knPwbGHn5X6Z3JzXrCGvvpw2+MIzDNhasYlqPfOEr8Lct5dcsIIdhXl/qgrzALe5++v76/XjaXvP6eic3uCWBEXBiXC1uisjEtOqaNIPkFaiICBaXsQUzVZdM68bQatBg5bwf6hxvqOyNJRw4pttGStovcXXjL+aszw7ejbxLv1lJ6qeTMj5oRwTPl0AzBAejcY+DTBrLEmgdzrvWHLvMOa1ijGOGzVodBoDGimiqadCPQpAVZr0e7HvQIVbOlbmKpuCUFJ4RPCv0NxpkCm1/nxZWeS9H8gd/SfLf9Chgd115dcKzgxFBoSh7myJcw+MRM7szPQ2Pwv980dTRyHvbI8XR4OieYvXmU4H7Nl51N8B3qkjYFkdcp6J06eqs4dO68lDNdWZfXHkjwI3dY6umDUp4y82IdQl8IykPty3/DZfUAfqafgiAwMHZvXjewp5HhPjDi2zgf+5EcDlvf6rNMzjsghjdWUQi4WldDk+LXgkos6jswIQaNPdpW1D4KyPYWtGYknx0Xzzuc6WmBoVwGFalgMvCWWI9Gs2w6PG5GqB9zm1Fnr3svtPbNYPQ6q3VQpkKL2SWQXy383O1cp6ZMLI9GwZe0FnrqCxb/wc4XJUVw2RoR3qiX',
              ],
            },
            {
              name: 'PayPalEmailAddress',
              pattern:
                '(?:[a-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&\'*+/=?^_`{|}~-]+)*|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])',
              position: '2',
              required: true,
              'x-pattern':
                '(?:[a-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&\'*+/=?^_`{|}~-]+)*|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])',
            },
          ],
        },
        {
          displayGroupCode: 'AnnounceTitle',
          displayGroupPosition: '2',
          properties: [
            { name: 'Postalcode', position: '1', required: true },
            {
              lovLink: { href: '/v2/user/lov/Country_eBay' },
              lovRequired: 'true',
              name: 'Country',
              position: '2',
              required: true,
            },
            {
              lovLink: { href: '/v2/user/lov/ReturnsWithinDuration_eBay' },
              lovRequired: 'true',
              name: 'ReturnsWithinOption',
              position: '3',
              required: true,
            },
            {
              lovLink: { href: '/v2/user/lov/FRA_ShippingService_eBay' },
              lovRequired: 'true',
              name: 'ShippingService',
              position: '4',
              required: true,
            },
            {
              lovLink: { href: '/v2/user/lov/Currency_eBay' },
              lovRequired: 'true',
              name: 'Currency',
              position: '5',
              required: true,
            },
            {
              lovLink: { href: '/v2/user/lov/PaymentMethods_eBay' },
              lovRequired: 'true',
              maxItems: 2,
              minItems: 1,
              name: 'PaymentMethods',
              position: '6',
              required: true,
            },
          ],
        },
        {
          displayGroupCode: 'SalesConditions',
          displayGroupPosition: '3',
          properties: [
            {
              lovLink: { href: '/v2/user/lov/ReturnsAcceptedOption_eBay' },
              lovRequired: 'true',
              name: 'ReturnsAcceptedOption',
              position: '1',
              required: true,
            },
            {
              lovLink: { href: '/v2/user/lov/ShippingCostPaidByOption_eBay' },
              lovRequired: 'true',
              name: 'ShippingCostPaidByOption',
              position: '2',
              required: true,
            },
            {
              lovLink: { href: '/v2/user/lov/RefundOption_eBay' },
              lovRequired: 'true',
              name: 'RefundOption',
              position: '3',
              required: true,
            },
            {
              lovLink: { href: '/v2/user/lov/ReturnsWithinDuration_eBay' },
              lovRequired: 'true',
              name: 'ReturnsWithinOption',
              position: '4',
              required: true,
            },
            { maxLength: 5000, name: 'ReturnDescription', position: '5', required: false },
          ],
        },
        {
          displayGroupCode: 'HTML',
          displayGroupPosition: '4',
          properties: [{ maxLength: 50000, name: 'Template_HTML', position: '1', required: false }],
        },
        {
          displayGroupCode: 'OrdersRetrievalOptions',
          displayGroupPosition: '5',
          properties: [
            {
              description: 'If true allows to retireve one marketplace country only',
              name: 'RetrieveOnlyOneCountry',
              position: '1',
              required: false,
              type: 'boolean',
            },
          ],
        },
      ],
    ],
  }),
})

export type ChannelCatalogMarketplaceProperties = z.infer<
  typeof ChannelCatalogMarketplacePropertiesSchema
>

export const ChannelCatalogMarketplaceSettingArraySchema = z
  .array(ChannelCatalogMarketplaceSettingSchema)
  .meta({
    examples: [
      [
        { name: 'Country', values: ['FR'] },
        { name: 'Currency', values: ['EUR'] },
        { name: 'ListingDuration', values: ['GTC'] },
        { name: 'PaymentMethods', values: ['CCAccepted'] },
        { name: 'PayPalEmailAddress', values: ['pascal@ixeoline.com'] },
        { name: 'PostalCode', values: ['69630'] },
        { name: 'RefundOption', values: ['MoneyBackOrExchange'] },
        { name: 'ReturnsAcceptedOption', values: ['ReturnsAccepted'] },
        { name: 'ReturnsWithinOption', values: ['Days_10'] },
        { name: 'ShippingCostPaidByOption', values: ['Buyer'] },
        { name: 'ShippingService', values: ['FR_ColiposteColissimo'] },
      ],
    ],
  })

export type ChannelCatalogMarketplaceSettingArray = z.infer<
  typeof ChannelCatalogMarketplaceSettingArraySchema
>

export const LinksSetChannelCatalogMarketplaceSettingsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/marketplaces/channelcatatalogs/6a90fcfd-24c7-422e-a65f-aadb1725bbfe/settings',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              schema: 'setChannelCatalogMarketplaceSettingsRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
)

export type LinksSetChannelCatalogMarketplaceSettingsLink = z.infer<
  typeof LinksSetChannelCatalogMarketplaceSettingsLinkSchema
>

export const ChannelCatalogMarketplaceSettingsLinksSchema = z.object({
  save: LinksSetChannelCatalogMarketplaceSettingsLinkSchema,
  self: LinksGetChannelCatalogMarketplaceSettingsLinkSchema,
})

export type ChannelCatalogMarketplaceSettingsLinks = z.infer<
  typeof ChannelCatalogMarketplaceSettingsLinksSchema
>

export const ChannelCatalogMarketplaceSettingsSchema = z
  .object({
    links: ChannelCatalogMarketplaceSettingsLinksSchema,
    settings: z.array(ChannelCatalogMarketplaceSettingSchema).meta({
      examples: [
        [
          { name: 'Country', values: ['FR'] },
          { name: 'Currency', values: ['EUR'] },
          { name: 'ListingDuration', values: ['GTC'] },
          { name: 'PaymentMethods', values: ['CCAccepted'] },
          { name: 'PayPalEmailAddress', values: ['pascal@ixeoline.com'] },
          { name: 'PostalCode', values: ['69630'] },
          { name: 'RefundOption', values: ['MoneyBackOrExchange'] },
          { name: 'ReturnsAcceptedOption', values: ['ReturnsAccepted'] },
          { name: 'ReturnsWithinOption', values: ['Days_10'] },
          { name: 'ShippingCostPaidByOption', values: ['Buyer'] },
          { name: 'ShippingService', values: ['FR_ColiposteColissimo'] },
        ],
      ],
    }),
  })
  .meta({ description: 'The channel catalog marketplace settings' })

export type ChannelCatalogMarketplaceSettings = z.infer<
  typeof ChannelCatalogMarketplaceSettingsSchema
>

export const ChannelCatalogMarketplaceStringPropertySchema = z.intersection(
  ChannelCatalogMarketplacePropertySchema,
  z.object({
    default: z
      .array(z.string())
      .meta({
        description: 'Indicate the default values of the property',
        examples: [['My default value']],
      })
      .exactOptional(),
  }),
)

export type ChannelCatalogMarketplaceStringProperty = z.infer<
  typeof ChannelCatalogMarketplaceStringPropertySchema
>

export const ChannelCatalogMarketplaceStringSettingSchema = z.intersection(
  ChannelCatalogMarketplaceSettingSchema,
  z.object({
    values: z
      .array(z.string())
      .meta({
        description: 'Channel catalog marketplace property values',
        examples: [['myemail@mydomain.com']],
      })
      .exactOptional(),
  }),
)

export type ChannelCatalogMarketplaceStringSetting = z.infer<
  typeof ChannelCatalogMarketplaceStringSettingSchema
>

export const ChannelCatalogProductByChannelCatalogRequestSchema = z.object({
  channelCatalogIds: z
    .array(BeezUPCommonChannelCatalogIdSchema)
    .meta({ description: 'The list of channel catalog identifier' }),
  productId: BeezUPCommonProductIdSchema,
  storeId: BeezUPCommonStoreIdSchema,
})

export type ChannelCatalogProductByChannelCatalogRequest = z.infer<
  typeof ChannelCatalogProductByChannelCatalogRequestSchema
>

export const LinksDisableChannelCatalogProductLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67/disable',
          method: 'POST',
        },
      ],
    }),
)

export type LinksDisableChannelCatalogProductLink = z.infer<
  typeof LinksDisableChannelCatalogProductLinkSchema
>

export const LinksOverrideChannelCatalogProductValuesLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67/overrides',
          method: 'POST',
        },
      ],
    }),
)

export type LinksOverrideChannelCatalogProductValuesLink = z.infer<
  typeof LinksOverrideChannelCatalogProductValuesLinkSchema
>

export const LinksReenableChannelCatalogProductLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67/reenable',
          method: 'POST',
        },
      ],
    }),
)

export type LinksReenableChannelCatalogProductLink = z.infer<
  typeof LinksReenableChannelCatalogProductLinkSchema
>

export const LinksGetChannelCatalogProductInfoLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetChannelCatalogProductInfoLink = z.infer<
  typeof LinksGetChannelCatalogProductInfoLinkSchema
>

export const ChannelCatalogProductInfoLinksSchema = z
  .object({
    disable: LinksDisableChannelCatalogProductLinkSchema.exactOptional(),
    override: LinksOverrideChannelCatalogProductValuesLinkSchema,
    reenable: LinksReenableChannelCatalogProductLinkSchema.exactOptional(),
    self: LinksGetChannelCatalogProductInfoLinkSchema,
  })
  .meta({ description: 'Indicates the differents actions you can do on a channel product' })

export type ChannelCatalogProductInfoLinks = z.infer<typeof ChannelCatalogProductInfoLinksSchema>

export const ProductOverrideWithCatalogValueSchema = z.object({
  catalogValue: z
    .string()
    .meta({ description: 'The catalog product value', examples: ['Sony'] })
    .exactOptional(),
  override: z
    .string()
    .meta({ description: 'The overridden product value', examples: ['Sony bravia'] }),
})

export type ProductOverrideWithCatalogValue = z.infer<typeof ProductOverrideWithCatalogValueSchema>

export const ProductOverridesWithCatalogValuesSchema = z
  .record(z.string(), ProductOverrideWithCatalogValueSchema)
  .meta({
    description: 'The key is the channel column identifier',
    examples: [
      {
        '0EA21509-1141-57BD-B679-371BC98B2ADA': {
          catalogValue: 'http://www.toto.com/thing/images/cache/ldldld.jpg',
          override: 'http://www.blalbla.nl/images/cache/ldldld.jpg',
        },
        '2A77749D-0AAB-5245-89B5-6A1A4E06DACA': {
          catalogValue: 'http://www.toto.com/thing/images/cache/dldldl.jpg',
          override: 'http://www.blalbla.nl/images/cache/dldldl.jpg',
        },
        '54B3B3CB-5CA5-5471-9DAE-5310C032059A': {
          catalogValue: 'http://www.toto.com/thing/cache/dlmdl.jpg',
          override: 'http://www.blalbla.nl/images/cache/dlmdl.jpg',
        },
        '57F70E81-E4F2-5034-BC65-E1D5C48EBEDA': { catalogValue: 'Sony', override: 'Sony bravia' },
        '8a76f06a-fefc-4c0d-bcfe-b210f1482977': { catalogValue: 'x235', override: '3563' },
        'B7B79A0B-A8DE-54DA-964C-E2704DF3738A': {
          catalogValue: 'x_ezlSHBELNL56',
          override: 'SHBELNL56',
        },
      },
    ],
  })

export type ProductOverridesWithCatalogValues = z.infer<
  typeof ProductOverridesWithCatalogValuesSchema
>

export const ChannelCatalogProductInfoSchema = z.intersection(
  BeezUPCommonProductBasicInfoSchema,
  z
    .looseObject({
      disabled: z
        .boolean()
        .default(false)
        .meta({
          description: 'Indicates if the product has been disabled or not',
          examples: ['false'],
        }),
      excluded: z
        .boolean()
        .default(false)
        .meta({
          description: 'Indicates if the product has been excluded by a exclusion filter',
          examples: ['true'],
        }),
      excludedBy: z
        .array(ExclusionFilterNameSchema)
        .meta({ examples: [['Exclude sony products']] })
        .exactOptional(),
      links: ChannelCatalogProductInfoLinksSchema,
      overrides: ProductOverridesWithCatalogValuesSchema,
      uncategorized: z
        .boolean()
        .meta({
          description:
            "Indicates if the product's category has been NOT mapped to a channel category",
          examples: ['true'],
        }),
    })
    .refine((val) => ['productId', 'productExists'].every((key) => key in val))
    .meta({ description: 'The channel catalog product information' }),
)

export type ChannelCatalogProductInfo = z.infer<typeof ChannelCatalogProductInfoSchema>

export const ChannelCatalogProductByChannelCatalogResponseSchema = z.object({
  channelCatalogs: z
    .record(z.string(), ChannelCatalogProductInfoSchema)
    .meta({
      description:
        'The channel catalog product by channel catalog. The key is the channel catalog identifier',
    })
    .exactOptional(),
})

export type ChannelCatalogProductByChannelCatalogResponse = z.infer<
  typeof ChannelCatalogProductByChannelCatalogResponseSchema
>

export const ChannelCatalogProductFiltersSchema = z.object({
  additionalProductFilters: BeezUPCommonAdditionalProductFiltersSchema.exactOptional(),
  catalogEans: z
    .array(z.string())
    .meta({ description: 'The catalog product EAN filter (multiple values)' })
    .exactOptional(),
  catalogMpns: z
    .array(z.string())
    .meta({ description: 'The catalog product MPN filter (multiple values)' })
    .exactOptional(),
  catalogSkus: z
    .array(z.string())
    .meta({ description: 'The catalog product SKU filter (multiple values)' })
    .exactOptional(),
  channelEans: z
    .array(z.string())
    .meta({ description: 'The channel product EAN filter (multiple values)' })
    .exactOptional(),
  channelMpns: z
    .array(z.string())
    .meta({ description: 'The channel product MPN filter (multiple values)' })
    .exactOptional(),
  channelSkus: z
    .array(z.string())
    .meta({ description: 'The channel product SKU filter (multiple values)' })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'The product title filter', examples: ['Refrigérateur'] })
    .exactOptional(),
})

export type ChannelCatalogProductFilters = z.infer<typeof ChannelCatalogProductFiltersSchema>

export const LinksExportChannelCatalogProductInfoListLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/export',
          method: 'POST',
          parameters: { format: { in: 'query', required: true, type: 'string', value: 'csv' } },
        },
      ],
    }),
)

export type LinksExportChannelCatalogProductInfoListLink = z.infer<
  typeof LinksExportChannelCatalogProductInfoListLinkSchema
>

export const ChannelCatalogProductInfoListLinksSchema = z.object({
  export: LinksExportChannelCatalogProductInfoListLinkSchema.exactOptional(),
  self: LinksGetChannelCatalogProductInfoListLinkSchema,
})

export type ChannelCatalogProductInfoListLinks = z.infer<
  typeof ChannelCatalogProductInfoListLinksSchema
>

export const ChannelCatalogProductInfoListSchema = z
  .object({
    links: ChannelCatalogProductInfoListLinksSchema,
    paginationResult: BeezUPCommonPaginationResultSchema,
    productInfos: z.array(ChannelCatalogProductInfoSchema),
  })
  .meta({ description: 'The channel catalog product info list' })

export type ChannelCatalogProductInfoList = z.infer<typeof ChannelCatalogProductInfoListSchema>

export const ChannelCatalogProductsCountersSchema = z
  .object({
    disabledProductCountExcludingUncategorized: z
      .int32()
      .meta({
        description:
          'Disabled product count EXCLUDING uncategorized products on existing products.',
        examples: ['150'],
      })
      .exactOptional(),
    disabledProductCountIncludingUncategorized: z
      .int32()
      .meta({
        description:
          'Disabled product count INCLUDING uncategorized products on existing products.',
        examples: ['169'],
      })
      .exactOptional(),
    excludedProductCountExcludingUncategorizedAndDisabled: z
      .int32()
      .meta({
        description:
          'Excluded product count EXCLUDING uncategorized products AND disabled products on existing products.',
        examples: ['50'],
      })
      .exactOptional(),
    excludedProductCountIncludingUncategorizedAndDisabled: z
      .int32()
      .meta({
        description:
          'Excluded product count INCLUDING uncategorized products AND disabled products on existing products.',
        examples: ['66'],
      })
      .exactOptional(),
    existingProductCount: z
      .int32()
      .meta({
        description: 'Imported product count currently in your catalog.',
        examples: ['1000'],
      })
      .exactOptional(),
    uncategorizedProductCount: z
      .int32()
      .meta({
        description: 'Product count WITHOUT category mapped on existing products.',
        examples: ['250'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'The channel catalog products counters. For each counter you will have a count.',
  })

export type ChannelCatalogProductsCounters = z.infer<typeof ChannelCatalogProductsCountersSchema>

export const ChannelCategoryChannelCodeSchema = z
  .string()
  .meta({ description: 'The channel category channel code identifier', examples: ['1342'] })

export type ChannelCategoryChannelCode = z.infer<typeof ChannelCategoryChannelCodeSchema>

export const ChannelColumnDescriptionSchema = z
  .string()
  .meta({
    description: 'The channel column description',
    examples: [
      'Please enter the base prices (price per unit) according to <a href="http://www.gesetze-im-internet.de/pangv/__2.html">Article PAngV</a>',
    ],
  })

export type ChannelColumnDescription = z.infer<typeof ChannelColumnDescriptionSchema>

export const ChannelColumnConfigurationSchema = z
  .object({
    beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema.exactOptional(),
    columnDataType: BeezUPCommonColumnDataTypeSchema,
    columnImportance: BeezUPCommonColumnImportanceSchema,
  })
  .meta({
    description:
      'The channel column configuration. The BeezUP Column Name is optional. If the BeezUP column is mapped we will indicate the data type and column importance of the BeezUP column.',
  })

export type ChannelColumnConfiguration = z.infer<typeof ChannelColumnConfigurationSchema>

export const ChannelColumnRestrictedValuesSchema = z
  .record(z.string(), z.string())
  .meta({
    description:
      'The restricted values. The key will be the restricted value identifier (format:guid) and the value will be the restriced value\n',
  })

export type ChannelColumnRestrictedValues = z.infer<typeof ChannelColumnRestrictedValuesSchema>

export const ChannelColumnShowInMappingSchema = z
  .boolean()
  .meta({
    description: 'Indicates if this column must shown in the mapping page or not',
    examples: ['true'],
  })

export type ChannelColumnShowInMapping = z.infer<typeof ChannelColumnShowInMappingSchema>

export const ChannelCategoryColumnOverrideSchema = z.object({
  channelColumnDescription: ChannelColumnDescriptionSchema.exactOptional(),
  channelColumnId: BeezUPCommonChannelColumnIdSchema,
  channelColumnName: BeezUPCommonChannelColumnNameSchema,
  configuration: ChannelColumnConfigurationSchema,
  restrictedValues: ChannelColumnRestrictedValuesSchema.exactOptional(),
  showInMapping: ChannelColumnShowInMappingSchema,
})

export type ChannelCategoryColumnOverride = z.infer<typeof ChannelCategoryColumnOverrideSchema>

export const ChannelCategoryColumnOverridesSchema = z
  .record(z.string(), ChannelCategoryColumnOverrideSchema)
  .meta({ description: 'The channel category column overrides' })

export type ChannelCategoryColumnOverrides = z.infer<typeof ChannelCategoryColumnOverridesSchema>

export const ChannelCategoryDefaultCostSchema = z
  .number()
  .meta({ description: 'The default cost on this channel category', examples: ['10.42'] })

export type ChannelCategoryDefaultCost = z.infer<typeof ChannelCategoryDefaultCostSchema>

export const ChannelCategoryLevelSchema = z
  .int32()
  .min(1)
  .max(9)
  .meta({ description: 'The channel category level starting from 1', examples: ['3'] })

export type ChannelCategoryLevel = z.infer<typeof ChannelCategoryLevelSchema>

export const ChannelCategorySchema = z
  .object({
    channelCategoryChannelCode: ChannelCategoryChannelCodeSchema.exactOptional(),
    channelCategoryColumnOverrides: ChannelCategoryColumnOverridesSchema.exactOptional(),
    channelCategoryDefaultCost: ChannelCategoryDefaultCostSchema.exactOptional(),
    channelCategoryId: BeezUPCommonChannelCategoryIdSchema,
    channelCategoryLevel: ChannelCategoryLevelSchema,
    channelCategoryPath: BeezUPCommonChannelCategoryPathSchema,
  })
  .meta({ description: 'The channel category' })

export type ChannelCategory = z.infer<typeof ChannelCategorySchema>

export const ChannelColumnSchema = z
  .object({
    channelColumnDescription: ChannelColumnDescriptionSchema.exactOptional(),
    channelColumnId: BeezUPCommonChannelColumnIdSchema,
    channelColumnName: BeezUPCommonChannelColumnNameSchema,
    configuration: ChannelColumnConfigurationSchema,
    position: z
      .int()
      .meta({ description: 'The position of the column starting from 1', examples: ['1'] }),
    restrictedValues: ChannelColumnRestrictedValuesSchema.exactOptional(),
    showInMapping: ChannelColumnShowInMappingSchema,
  })
  .meta({ description: 'The channel column' })

export type ChannelColumn = z.infer<typeof ChannelColumnSchema>

export const ChannelFirstLevelCategorySchema = z
  .object({
    channelCategoryChannelCode: ChannelCategoryChannelCodeSchema.exactOptional(),
    channelCategoryColumnOverrides: ChannelCategoryColumnOverridesSchema.exactOptional(),
    channelCategoryDefaultCost: ChannelCategoryDefaultCostSchema.exactOptional(),
    channelCategoryId: BeezUPCommonChannelCategoryIdSchema,
    channelCategoryLevel: ChannelCategoryLevelSchema,
    channelCategoryName: z
      .string()
      .meta({ description: 'The channel category name', examples: ['Clothing'] }),
    subCategories: z.array(ChannelCategorySchema).exactOptional(),
  })
  .meta({ description: 'The first level category with his sub categories' })

export type ChannelFirstLevelCategory = z.infer<typeof ChannelFirstLevelCategorySchema>

export const LinksGetChannelInfoLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [{ href: '/v2/user/channels/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0', method: 'GET' }],
    }),
)

export type LinksGetChannelInfoLink = z.infer<typeof LinksGetChannelInfoLinkSchema>

export const ChannelHeaderLinksSchema = z
  .object({ self: LinksGetChannelInfoLinkSchema.exactOptional() })
  .meta({ description: 'The links related to an available channel' })

export type ChannelHeaderLinks = z.infer<typeof ChannelHeaderLinksSchema>

export const ChannelHeaderSchema = z
  .object({
    channelId: BeezUPCommonChannelIdSchema,
    channelLogoUrl: BeezUPCommonHttpUrlSchema,
    channelName: BeezUPCommonChannelNameSchema,
    links: ChannelHeaderLinksSchema,
    types: z
      .array(z.string())
      .meta({ description: 'The type list related to a channel', examples: [['Marketplace']] }),
  })
  .meta({ description: 'The available channel' })

export type ChannelHeader = z.infer<typeof ChannelHeaderSchema>

export const ChannelInfoSchema = z.object({
  beezUPOffer: z
    .string()
    .meta({ description: 'Indicate the BeezUP offer', examples: ['First month free'] })
    .exactOptional(),
  channelDescription: z
    .string()
    .meta({
      description: 'Indicae a description to the channel',
      examples: [
        'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Mollitia dolorum, animi voluptatibus maiores, assumenda maxime illum, labore quae quas ducimus laudantium provident veritatis doloremque dignissimos eum. Error magni illum autem.',
      ],
    })
    .exactOptional(),
  channelId: BeezUPCommonChannelIdSchema,
  channelLogoUrl: BeezUPCommonHttpUrlSchema.exactOptional(),
  channelName: BeezUPCommonChannelNameSchema,
  details: z
    .object({
      businessModel: z
        .string()
        .meta({ description: 'The business model of the channel', examples: ['CPC'] })
        .exactOptional(),
      category: z
        .string()
        .meta({ description: 'The channel category', examples: ['NULL'] })
        .exactOptional(),
      channelType: z
        .string()
        .meta({ description: 'The channel type', examples: ['Comparator'] })
        .exactOptional(),
      costs: z
        .string()
        .meta({
          description: "The cost's description of the channel",
          examples: ['CPC variation from 0.10€ to 0.20€'],
        })
        .exactOptional(),
      homeUrl: z
        .url()
        .meta({
          description: 'The home url of the channel',
          examples: ['http://www.achetezfacile.com'],
        })
        .exactOptional(),
      subscriptionLink: z
        .string()
        .meta({
          description: 'The subscription link to the channel',
          examples: ['By Email at : stephanie.gregis@m6.fr\n'],
        })
        .exactOptional(),
      trackingType: z
        .string()
        .meta({ description: 'The tracking type', examples: ['Redirect'] })
        .exactOptional(),
    })
    .exactOptional(),
  keyNumbers: z
    .object({
      categories: z
        .string()
        .meta({ description: 'The estimated category count of the channel', examples: ['NC'] })
        .exactOptional(),
      products: z
        .string()
        .meta({ description: 'The estimated product count of the channel', examples: ['1M'] })
        .exactOptional(),
      stores: z
        .string()
        .meta({ description: 'The estimated store count of the channel', examples: ['3000'] })
        .exactOptional(),
      viewsPerMonth: z
        .string()
        .meta({
          description: 'The estimated view count per month of the channel',
          examples: ['3M'],
        })
        .exactOptional(),
    })
    .exactOptional(),
  salesContact: z
    .object({
      email: z
        .email()
        .meta({
          description: 'Indicate the sales contact email',
          examples: ['stephanie.gregis@m6.fr'],
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Indicate the BeezUP offer', examples: ['Stéphanie Gregis'] })
        .exactOptional(),
      phoneNumber: z
        .string()
        .meta({ description: 'The sales contact phone number', examples: ['0033 6 08 87 85 45'] })
        .exactOptional(),
    })
    .exactOptional(),
  technicalContact: z
    .object({
      email: z
        .string()
        .meta({ description: 'The technical contact email', examples: ['pierre.guedon@m6.fr'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The technical contact name', examples: ['Pierre Guédon'] })
        .exactOptional(),
      phoneNumber: z
        .string()
        .meta({ description: 'The technical contact phone number', examples: ['NC'] })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ChannelInfo = z.infer<typeof ChannelInfoSchema>

export const ChannelRootCategorySchema = z
  .object({ firstLevelCategories: z.array(ChannelFirstLevelCategorySchema) })
  .meta({ description: 'Get channel first level category list' })

export type ChannelRootCategory = z.infer<typeof ChannelRootCategorySchema>

export const ClearMerchantOrderInfoListRequestSchema = z.object({
  orders: z
    .array(OrderIdentifierSchema)
    .min(1)
    .max(100)
    .refine((val) => new Set(val).size === val.length)
    .meta({
      examples: [
        [
          { accountId: '1234', beezUPOrderId: '0', marketplaceTechnicalCode: 'Amazon' },
          { accountId: '5678', beezUPOrderId: '0', marketplaceTechnicalCode: 'Amazon' },
          { accountId: '9876', beezUPOrderId: '0', marketplaceTechnicalCode: 'Ebay' },
        ],
      ],
    }),
})

export type ClearMerchantOrderInfoListRequest = z.infer<
  typeof ClearMerchantOrderInfoListRequestSchema
>

export const ClickIncludedAndAdditionalClickPriceSchema = z.object({
  additionalClickPrice: z
    .number()
    .meta({ description: 'The additional click price' })
    .exactOptional(),
  clickIncluded: z.int32().meta({ description: 'The click included' }).exactOptional(),
})

export type ClickIncludedAndAdditionalClickPrice = z.infer<
  typeof ClickIncludedAndAdditionalClickPriceSchema
>

export const ClickIncludedAndVariablePriceSchema = z.object({
  clickIncluded: z.int32().meta({ description: 'Click included' }).exactOptional(),
  variablePrice: z
    .number()
    .meta({ description: 'The pricing applied for this range' })
    .exactOptional(),
})

export type ClickIncludedAndVariablePrice = z.infer<typeof ClickIncludedAndVariablePriceSchema>

export const ProductValuesSchema = z
  .record(z.string(), z.string())
  .meta({
    description: 'The key is the column identifier',
    examples: [
      {
        '012929c0-e78b-462a-a96e-25c061575385':
          'http://media.conforama.fr/Medias/500000/80000/5000/500/10/G_585511_A.jpg',
        '46602e10-bc45-4944-a440-63d5f7ece1f8': '42',
        '68082b11-4ffd-4bec-964a-465a471c7d37': 'SKU1234',
        'b6d74510-41ce-42ec-947a-0bdf62e9beee': 'Refrigerateur',
        'ba270fa0-8482-46be-905a-cae4ca746b92':
          'http://www.conforama.fr/gros-electromenager/encastrable/refrigerateur-encastrable/refrigerateur-combine-161-litres-far-r5115s/p/585511',
      },
    ],
  })

export type ProductValues = z.infer<typeof ProductValuesSchema>

export const ComputeExpressionRequestSchema = z
  .object({ encryptedExpression: EncryptedExpressionSchema, productValues: ProductValuesSchema })
  .meta({
    description:
      'The request message to compute an expression based on the provided product values',
  })

export type ComputeExpressionRequest = z.infer<typeof ComputeExpressionRequestSchema>

export const ConfigureAutoImportIntervalRequestSchema = z
  .object({
    interval: z
      .string()
      .regex(
        /(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])/,
      )
      .meta({
        description: 'Indicate the interval in time span. (i.e. "04:00:00" for every 4 hours)',
        examples: ['04:00:00'],
      }),
  })
  .meta({ description: 'The message request to configure the auto import interval' })

export type ConfigureAutoImportIntervalRequest = z.infer<
  typeof ConfigureAutoImportIntervalRequestSchema
>

export const ConfigureAutomaticTransitionRequestSchema = z.object({
  automaticTransitions: z.array(AutomaticTransitionSchema),
})

export type ConfigureAutomaticTransitionRequest = z.infer<
  typeof ConfigureAutomaticTransitionRequestSchema
>

export const ConfigureCatalogColumnCatalogRequestSchema = z
  .object({ catalogColumn: CatalogColumnSchema })
  .meta({ description: 'The request to configure a catalog column' })

export type ConfigureCatalogColumnCatalogRequest = z.infer<
  typeof ConfigureCatalogColumnCatalogRequestSchema
>

export const ConfigureCategoryRequestSchema = z
  .object({
    channelCatalogCategories: z.array(ChannelCatalogCategoryConfigurationSchema),
    overrideSubCategoryMappings: z
      .boolean()
      .meta({
        description:
          'Great feature! In case of mapping to parent channel category, you can ask to override the mapping of all sub channel category to this catalog category path',
        examples: ['true'],
      }),
  })
  .meta({
    description:
      'The request message to make a mapping between catalog category path and a channel category path',
  })

export type ConfigureCategoryRequest = z.infer<typeof ConfigureCategoryRequestSchema>

export const ConsumptionAvailabilityStatusSchema = z
  .enum(['Available', 'Degraded', 'Unavailable'])
  .meta({ description: 'The subscription consumption status' })

export type ConsumptionAvailabilityStatus = z.infer<typeof ConsumptionAvailabilityStatusSchema>

export const ContractBillingPeriodInfoSchema = z
  .object({
    amountBillingPeriodDiscount: z
      .number()
      .meta({
        description: 'The amount discounted related to the billing period',
        examples: ['20.0'],
      })
      .exactOptional(),
    billingPeriodInMonth: BillingPeriodInMonthSchema.exactOptional(),
    billingPeriodPercentDiscount: z
      .number()
      .meta({
        description: 'The discount percent related to the billing period',
        examples: ['10.0'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Describe the billing period information related to the offer.' })

export type ContractBillingPeriodInfo = z.infer<typeof ContractBillingPeriodInfoSchema>

export const ContractBonusInfoSchema = z
  .object({ bonuses: z.array(BonusInfoSchema) })
  .meta({ description: 'Describe the bonus information related to your current contract.' })

export type ContractBonusInfo = z.infer<typeof ContractBonusInfoSchema>

export const ContractClickInfoSchema = z
  .object({
    additionalClickPrice: z
      .number()
      .meta({ description: 'The addition click price in the offer', examples: ['0.001'] })
      .exactOptional(),
    clickIncluded: z
      .int32()
      .meta({ description: 'The click included in the offer', examples: ['5000'] })
      .exactOptional(),
    initialOfferClickIncluded: z
      .int32()
      .meta({ description: 'The click included in your current contract', examples: ['5000'] })
      .exactOptional(),
  })
  .meta({ description: 'Describe the click information related to the offer.' })

export type ContractClickInfo = z.infer<typeof ContractClickInfoSchema>

export const CouponOfferCodeSchema = z
  .guid()
  .meta({
    description: 'Your special coupon offer identifier',
    examples: ['04efc310-bc25-4710-a83a-faf200284fe5'],
  })

export type CouponOfferCode = z.infer<typeof CouponOfferCodeSchema>

export const PaymentMethodSchema = z
  .enum(['Transfer', 'Debit', 'Paypal', 'Check', 'CreditNote', 'Loss', 'OnlinePayment'])
  .default('OnlinePayment')
  .meta({ description: 'Payment method' })

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>

export const FixedAndVariableClickModelInfoSchema = z
  .object({
    clickIncludedAndAdditionalClickPrices: z.array(ClickIncludedAndAdditionalClickPriceSchema),
  })
  .meta({
    description: 'Internal usage: Old offer type. Describe the fix and variable model information',
  })

export type FixedAndVariableClickModelInfo = z.infer<typeof FixedAndVariableClickModelInfoSchema>

export const OfferIdSchema = z
  .int32()
  .min(1)
  .meta({
    description: 'The offer id based on /offers. Not a free offer of course.',
    examples: ['1'],
  })

export type OfferId = z.infer<typeof OfferIdSchema>

export const VariableModelInfoSchema = z
  .object({
    clickIncludedAndVariablePrices: z
      .array(ClickIncludedAndVariablePriceSchema)
      .meta({ description: 'Click included with variable pricing information' }),
    overflowClickCount: z.int32().meta({ description: 'The overflow click count' }),
    overflowClickPrice: z.number().meta({ description: 'The overflow click price' }),
  })
  .meta({
    description: 'Internal usage: Old offer type. Describe the fix and variable model information',
  })

export type VariableModelInfo = z.infer<typeof VariableModelInfoSchema>

export const ContractCommitmentInfoSchema = z
  .object({
    commercialCreatorUserId: z
      .guid()
      .meta({
        description: 'The commercial that is responsible of the creation of your account',
        examples: ['6e07814d-26a9-494b-91b2-e5ed0b9aba8c'],
      })
      .exactOptional(),
    commercialUserId: z
      .guid()
      .meta({
        description: 'Your current commercial user id',
        examples: ['0ddc2b79-10fe-4071-8161-42faa897082f'],
      })
      .exactOptional(),
    commitmentCalculatedFinishDate: z.iso
      .date()
      .meta({
        description: 'The commitment end date related to the offer',
        examples: ['2017-06-02'],
      })
      .exactOptional(),
    commitmentPeriodInMonth: z
      .int32()
      .meta({ description: 'The commitment period in month related to the offer', examples: ['1'] })
      .exactOptional(),
    contractType: z
      .int32()
      .meta({
        description: 'Internal usage: Old offer type. Your contract type',
        examples: ['1234'],
      })
      .exactOptional(),
    couponOfferCode: CouponOfferCodeSchema.exactOptional(),
    currentContractId: z
      .guid()
      .meta({
        description: 'Your current contract id',
        examples: ['dce56457-aa23-478d-8d76-b56eb9be799f'],
      })
      .exactOptional(),
    currentContractTerminationDate: z.iso
      .date()
      .meta({ description: 'The current contract termination date', examples: ['2017-06-02'] })
      .exactOptional(),
    currentCustomerPaymentMethod: PaymentMethodSchema.exactOptional(),
    fixedAndVariableClickInfo: FixedAndVariableClickModelInfoSchema.exactOptional(),
    isCustomerWantsToTerminateHisContract: z
      .boolean()
      .meta({
        description: "If true, this means you want to leave us and that's sad... :'-(",
        examples: ['false'],
      })
      .exactOptional(),
    isModelMustBeTransmittedInNewContract: z
      .boolean()
      .meta({
        description:
          'Internal usage: Old offer type. Is the current contract model needs to be converted into a new contract type',
        examples: ['false'],
      })
      .exactOptional(),
    minBillingPeriodInMonths: z
      .int32()
      .meta({
        description: 'The minimum billing period in month authorized for this offer.',
        examples: ['1'],
      })
      .exactOptional(),
    model: z
      .string()
      .meta({
        description: 'Interal usage: Old offer type. The model description',
        examples: ['BLABLA'],
      })
      .exactOptional(),
    newContractStartDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The start date related to the offer',
        examples: ['2017-05-01T13:02:24'],
      })
      .exactOptional(),
    offerId: OfferIdSchema.exactOptional(),
    offerName: z
      .string()
      .meta({ description: 'The offer Name', examples: ['Premium'] })
      .exactOptional(),
    paymentDelayInDays: z
      .int32()
      .meta({ description: 'The payment delay in days related to the offer', examples: ['1'] })
      .exactOptional(),
    paymentMethodAuthorized: PaymentMethodSchema.exactOptional(),
    requestedPaymentMethod: PaymentMethodSchema.exactOptional(),
    trialPeriodFinishDate: z.iso
      .date()
      .meta({ description: 'The trial period end date related to the offer' })
      .exactOptional(),
    trialPeriodInMonth: z
      .int32()
      .meta({ description: 'The trial period in month related to the offer', examples: ['0'] })
      .exactOptional(),
    variableModelInfo: VariableModelInfoSchema.exactOptional(),
  })
  .meta({ description: 'Describe the commitment information related to the offer.' })

export type ContractCommitmentInfo = z.infer<typeof ContractCommitmentInfoSchema>

export const PromotionalCodeValiditySchema = z
  .enum(['None', 'Valid', 'Invalid', 'ExpiredOrInactive'])
  .meta({ description: 'Indicate the validaty of the discount', examples: ['Valid'] })

export type PromotionalCodeValidity = z.infer<typeof PromotionalCodeValiditySchema>

export const ContractDiscountInfoSchema = z
  .object({
    amountCodePromoDiscount: z
      .number()
      .meta({ description: 'The discount amount', examples: ['101.42'] })
      .exactOptional(),
    amountCodePromoDiscountPerMonth: z
      .number()
      .meta({ description: 'The amount discounted per month', examples: ['101.42'] })
      .exactOptional(),
    couponDiscountCode: z
      .string()
      .meta({ description: 'The discount code', examples: ['I-LOVE-BEEZUP'] })
      .exactOptional(),
    couponDiscountId: z
      .int32()
      .meta({ description: 'Internal use: The discount id', examples: ['1'] })
      .exactOptional(),
    customerHasActualDiscount: z
      .boolean()
      .meta({
        description: 'Do you have currently a discount on your contract ?',
        examples: ['true'],
      })
      .exactOptional(),
    discountDurationInMonth: z
      .int32()
      .meta({ description: 'Duration of the discount in month', examples: ['1'] })
      .exactOptional(),
    isCouponDiscountLinkedToCouponOffer: z
      .boolean()
      .meta({ description: 'Is this discount is related to a coupon offer', examples: ['true'] })
      .exactOptional(),
    percentDiscount: z
      .number()
      .meta({ description: 'Percentage of the discount', examples: ['20.0'] })
      .exactOptional(),
    promotionalCodeValidity: PromotionalCodeValiditySchema.exactOptional(),
  })
  .meta({ description: 'Describe the discount information related to the offer.' })

export type ContractDiscountInfo = z.infer<typeof ContractDiscountInfoSchema>

export const ContractIdSchema = z
  .guid()
  .meta({
    description: 'Your contract identifier',
    examples: ['7098487a-86f6-4322-b8a5-b67f7363b3e7'],
  })

export type ContractId = z.infer<typeof ContractIdSchema>

export const StoreCountSchema = z
  .int32()
  .min(1)
  .meta({ description: 'The store count you want to have in your contract.', examples: ['1'] })

export type StoreCount = z.infer<typeof StoreCountSchema>

export const ContractInfoSchema = z
  .object({
    additionalClickPrice: z
      .number()
      .meta({ description: 'Additional click price' })
      .exactOptional(),
    billingPeriodInMonth: z
      .int32()
      .meta({ description: 'The billing period in month' })
      .exactOptional(),
    billingPeriodPercentDiscount: z
      .number()
      .meta({ description: 'The percent discount related to the billing period' })
      .exactOptional(),
    clickIncluded: z.int32().meta({ description: 'The click included' }).exactOptional(),
    commitmentCalculatedFinishUtcDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The calculated end date of commitment' })
      .exactOptional(),
    commitmentPeriodInMonth: z
      .int32()
      .meta({ description: 'The commitment period in month' })
      .exactOptional(),
    contractId: ContractIdSchema.exactOptional(),
    currencyCode: BeezUPCommonCurrencyCodeSchema.exactOptional(),
    discountDurationInMonth: z
      .int32()
      .meta({ description: 'The discount duration in month' })
      .exactOptional(),
    discountEndUtcDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end of your discount' })
      .exactOptional(),
    fixedAndVariableClickInfo: FixedAndVariableClickModelInfoSchema.exactOptional(),
    fixedPrice: z
      .number()
      .meta({ description: 'The fixed price of your contract' })
      .exactOptional(),
    ipUserCreation: z
      .string()
      .meta({ description: 'The IP of the user who creates the contract' })
      .exactOptional(),
    ipUserModification: z
      .string()
      .meta({ description: 'The IP of the user who modified the contract' })
      .exactOptional(),
    isCommitmentRenewalAutomatically: z
      .boolean()
      .meta({ description: 'Is commitment is automatically renewed' })
      .exactOptional(),
    isModifiableContract: z
      .boolean()
      .meta({ description: 'Is the contract is modifiable ?' })
      .exactOptional(),
    offerId: OfferIdSchema.exactOptional(),
    offerName: z.string().meta({ description: 'The offer name based on /offers' }).exactOptional(),
    percentDiscount: z
      .number()
      .meta({ description: 'The percent of the discount' })
      .exactOptional(),
    startUtcDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The start date of your contract' })
      .exactOptional(),
    storeCount: StoreCountSchema.exactOptional(),
    trialPeriodInMonth: z
      .int32()
      .meta({ description: 'The trial period in month' })
      .exactOptional(),
    variableModelInfo: VariableModelInfoSchema.exactOptional(),
  })
  .meta({ description: 'Describe the conditions of a contract' })

export type ContractInfo = z.infer<typeof ContractInfoSchema>

export const ContractMoneyInfoSchema = z
  .object({
    amountExcludingTaxesAndExcludingCodePromoDiscountIncludingBillingPeriodDiscount: z
      .number()
      .meta({
        description:
          'The amount excluding taxes and excluding code promo discount including billing period discount.',
      })
      .exactOptional(),
    amountExcludingTaxesAndExcludingDiscounts: z
      .number()
      .meta({ description: 'The amount excluding taxes and excluding discounts.' })
      .exactOptional(),
    amountExcludingTaxesIncludingDiscounts: z
      .number()
      .meta({ description: 'The amount excluding taxes including discounts.' })
      .exactOptional(),
    amountExcludingTaxesIncludingDiscountsPerMonth: z
      .number()
      .meta({ description: 'The amount excluding taxes including discounts per month.' })
      .exactOptional(),
    amountIncludingTaxesExcludingDiscountIncludingBillingPeriodDiscount: z
      .number()
      .meta({
        description:
          'The amount including taxes excluding discount including billing period discount.',
      })
      .exactOptional(),
    amountIncludingTaxesIncludingDiscounts: z
      .number()
      .meta({ description: 'The amount including taxes including discounts.' })
      .exactOptional(),
    amountTaxesExcludingDiscountIncludingBillingPeriodDiscount: z
      .number()
      .meta({ description: 'The taxes excluding discount including billing period discount.' })
      .exactOptional(),
    amountTaxesIncludingDiscounts: z
      .number()
      .meta({ description: 'Taxes including discounts.' })
      .exactOptional(),
    currencyCode: BeezUPCommonCurrencyCodeSchema.exactOptional(),
    initialOfferFixedPrice: z
      .number()
      .meta({ description: 'The initial offer fixed price.' })
      .exactOptional(),
    vatPercent: z.number().meta({ description: 'The VAT percent.' }).exactOptional(),
  })
  .meta({ description: 'Describe the pricing information related to the offer.' })

export type ContractMoneyInfo = z.infer<typeof ContractMoneyInfoSchema>

export const ContractStoreInfoSchema = z
  .object({
    additionalStorePrice: z
      .number()
      .meta({ description: 'The additional store price.' })
      .exactOptional(),
    maxStoreCount: z
      .int32()
      .meta({ description: 'The maximum store count related to the offer.' })
      .exactOptional(),
    minStoreCount: z
      .int32()
      .meta({ description: 'The minimum store count related to the offer.' })
      .exactOptional(),
    ownedStoreCount: z.int32().meta({ description: 'The owned store count.' }).exactOptional(),
    storeCount: StoreCountSchema.exactOptional(),
    storeIncluded: z
      .int32()
      .meta({ description: 'The store count included in the offer.' })
      .exactOptional(),
  })
  .meta({ description: 'Describe the store information related to the offer.' })

export type ContractStoreInfo = z.infer<typeof ContractStoreInfoSchema>

export const ContractTerminationReasonSchema = z
  .string()
  .meta({
    description: 'The termination reason, if your current contract is scheduled to be terminated.',
    examples: ["I'm crazy, I want to leave your splendid service..."],
  })

export type ContractTerminationReason = z.infer<typeof ContractTerminationReasonSchema>

export const ContractTerminationReasonTypeSchema = z
  .int32()
  .meta({
    description:
      'The contract termination reason type identifier, if your current contract is scheduled to be terminated. The value is based on the list of values /user/lov/ContractTerminationReason',
    examples: ['1'],
  })

export type ContractTerminationReasonType = z.infer<typeof ContractTerminationReasonTypeSchema>

export const LinksTerminateCurrentContractLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        { href: '/v2/user/customer/contracts/current/disableAutoRenewal', method: 'POST' },
      ],
    }),
)

export type LinksTerminateCurrentContractLink = z.infer<
  typeof LinksTerminateCurrentContractLinkSchema
>

export const LinksReactivateCurrentContractLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        { href: '/v2/user/customer/contracts/current/reenableAutoRenewal', method: 'POST' },
      ],
    }),
)

export type LinksReactivateCurrentContractLink = z.infer<
  typeof LinksReactivateCurrentContractLinkSchema
>

export const CurrentContractInfoLinksSchema = z.object({
  disable: LinksTerminateCurrentContractLinkSchema.exactOptional(),
  reenable: LinksReactivateCurrentContractLinkSchema.exactOptional(),
})

export type CurrentContractInfoLinks = z.infer<typeof CurrentContractInfoLinksSchema>

export const CurrentContractInfoSchema = z.intersection(
  ContractInfoSchema,
  z
    .object({ links: CurrentContractInfoLinksSchema })
    .meta({ description: 'Get the conditions of your current contract' }),
)

export type CurrentContractInfo = z.infer<typeof CurrentContractInfoSchema>

export const LinksCreateContractLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/customer/contracts',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              type: 'object',
              value: {
                billingPeriodInMonth: '12',
                couponDiscountCode: 'I-LOVE-BEEZUP',
                couponOfferCode: '04efc310-bc25-4710-a83a-faf200284fe5',
                offerId: '1',
                storeCount: '1',
              },
            },
          },
        },
      ],
    }),
)

export type LinksCreateContractLink = z.infer<typeof LinksCreateContractLinkSchema>

export const LinksGetContractsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/customer/contracts', method: 'GET' }] }),
)

export type LinksGetContractsLink = z.infer<typeof LinksGetContractsLinkSchema>

export const ContractsLinksSchema = z.object({
  create: LinksCreateContractLinkSchema.exactOptional(),
  self: LinksGetContractsLinkSchema.exactOptional(),
})

export type ContractsLinks = z.infer<typeof ContractsLinksSchema>

export const LinksDeleteNextContractLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/customer/contracts/next', method: 'DELETE' }] }),
)

export type LinksDeleteNextContractLink = z.infer<typeof LinksDeleteNextContractLinkSchema>

export const NextContractInfoLinksSchema = z.object({
  delete: LinksDeleteNextContractLinkSchema.exactOptional(),
})

export type NextContractInfoLinks = z.infer<typeof NextContractInfoLinksSchema>

export const NextContractInfoSchema = z.intersection(
  ContractInfoSchema,
  z
    .object({ links: NextContractInfoLinksSchema })
    .meta({ description: 'Get the conditions of your next contract' }),
)

export type NextContractInfo = z.infer<typeof NextContractInfoSchema>

export const ContractsSchema = z.object({
  current: CurrentContractInfoSchema.exactOptional(),
  links: ContractsLinksSchema,
  next: NextContractInfoSchema.exactOptional(),
})

export type Contracts = z.infer<typeof ContractsSchema>

export const CopyOptimisationRequestSchema = z
  .object({
    channelIdSource: BeezUPCommonChannelIdSchema,
    channelIdTarget: BeezUPCommonChannelIdSchema,
    keepExistingOptimisation: z
      .boolean()
      .meta({ description: 'If true the existing optimisation will be kept', examples: ['false'] }),
  })
  .meta({ description: 'Copy the optimisation between 2 channels' })

export type CopyOptimisationRequest = z.infer<typeof CopyOptimisationRequestSchema>

export const CopyOptimisationResponseSchema = z
  .object({
    catalogProductCount: z
      .int()
      .meta({ description: 'The catalog product count', examples: ['101'] }),
    channel: BeezUPCommonChannelBasicInfoSchema,
    enabledProductCount: z
      .int()
      .meta({ description: 'The enabled product count', examples: ['101'] }),
  })
  .meta({ description: 'Products optimisatisation copied' })

export type CopyOptimisationResponse = z.infer<typeof CopyOptimisationResponseSchema>

export const CouponDiscountCodeSchema = z
  .string()
  .meta({ description: 'The coupon discount code', examples: ['I-LOVE-BEEZUP'] })

export type CouponDiscountCode = z.infer<typeof CouponDiscountCodeSchema>

export const OfferRequestSchema = z.object({
  billingPeriodInMonth: BillingPeriodInMonthSchema,
  couponDiscountCode: CouponDiscountCodeSchema.exactOptional(),
  couponOfferCode: CouponOfferCodeSchema.exactOptional(),
  offerId: OfferIdSchema,
  storeCount: StoreCountSchema,
})

export type OfferRequest = z.infer<typeof OfferRequestSchema>

export const CreateContractSchema = OfferRequestSchema

export type CreateContract = z.infer<typeof CreateContractSchema>

export const CreateContractResponseLinksSchema = z.object({
  contracts: LinksGetContractsLinkSchema.exactOptional(),
  self: LinksCreateContractLinkSchema.exactOptional(),
})

export type CreateContractResponseLinks = z.infer<typeof CreateContractResponseLinksSchema>

export const CreateContractResponseSchema = z.object({
  info: BeezUPCommonInfoSummariesSchema.exactOptional(),
  links: CreateContractResponseLinksSchema.exactOptional(),
})

export type CreateContractResponse = z.infer<typeof CreateContractResponseSchema>

export const CreateCustomColumnRequestSchema = z
  .object({
    displayGroupName: DisplayGroupNameSchema,
    encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
    encryptedExpression: EncryptedExpressionSchema,
    userColumnName: UserColumNameSchema,
  })
  .meta({ description: 'The request message to create a custom column' })

export type CreateCustomColumnRequest = z.infer<typeof CreateCustomColumnRequestSchema>

export const OptimisationActionNameSchema = z
  .enum(['reenable', 'disable'])
  .meta({ description: 'The optimisation action', examples: ['reenable'] })

export type OptimisationActionName = z.infer<typeof OptimisationActionNameSchema>

export const CreateRuleRequestSchema = z.object({
  endUtcDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The end validity utc date of the rule',
      examples: ['2017-09-30T10:42:40.001Z'],
    })
    .exactOptional(),
  optimisationActionName: OptimisationActionNameSchema,
  reportFilterId: z
    .guid()
    .meta({
      description: 'The report filter to use for the rule',
      examples: ['fb19c53c-2f63-4262-9d94-2d7faa500acd'],
    }),
  ruleName: z.string().meta({ description: 'The name of the rule', examples: ['My rule'] }),
  startUtcDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The start validity utc date of the rule',
      examples: ['2016-08-29T09:12:33.001Z'],
    })
    .exactOptional(),
})

export type CreateRuleRequest = z.infer<typeof CreateRuleRequestSchema>

export const StoreCountryIsoCodeAlpha3Schema = z
  .string()
  .meta({
    description: 'The country iso code alpha 3 based on the list of values /user/lov/StoreCountry',
    examples: ['DEU'],
  })

export type StoreCountryIsoCodeAlpha3 = z.infer<typeof StoreCountryIsoCodeAlpha3Schema>

export const StoreNameSchema = z
  .string()
  .meta({ description: 'The store name. Must be unique.', examples: ['My Store'] })

export type StoreName = z.infer<typeof StoreNameSchema>

export const StoreSectorSchema = z
  .string()
  .meta({
    description: "The store's sector based on the list of values /user/lov/ParamSector",
    examples: ['ANIMALERIE'],
  })

export type StoreSector = z.infer<typeof StoreSectorSchema>

export const StoreSectorsSchema = z
  .array(StoreSectorSchema)
  .meta({
    description: "The store's sectors based on the list of values /user/lov/ParamSector",
    examples: [['ANIMALERIE', 'AUTOMOTO']],
  })

export type StoreSectors = z.infer<typeof StoreSectorsSchema>

export const StoreUrlSchema = z
  .string()
  .regex(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)
  .meta({ description: 'The url of your store', examples: ['http://www.mystore.com'] })

export type StoreUrl = z.infer<typeof StoreUrlSchema>

export const CreateStoreRequestSchema = z
  .object({
    countryIsoCodeAlpha3: StoreCountryIsoCodeAlpha3Schema,
    id: BeezUPCommonStoreIdSchema.exactOptional(),
    name: StoreNameSchema,
    sectors: StoreSectorsSchema,
    url: StoreUrlSchema,
  })
  .meta({
    description:
      'The request to create a store. The store identifier is optional, if null it will be automatically computed.',
  })

export type CreateStoreRequest = z.infer<typeof CreateStoreRequestSchema>

export const SubscriptionMerchantApplicationNameSchema = z
  .string()
  .meta({ description: 'The name of your application', examples: ['MyApp'] })

export type SubscriptionMerchantApplicationName = z.infer<
  typeof SubscriptionMerchantApplicationNameSchema
>

export const SubscriptionMerchantApplicationVersionSchema = z
  .string()
  .default('1.0')
  .meta({ description: 'The version of your application', examples: ['1.0'] })

export type SubscriptionMerchantApplicationVersion = z.infer<
  typeof SubscriptionMerchantApplicationVersionSchema
>

export const EmailSchema = z
  .email()
  .regex(/^(.+)@(.+)$/)
  .meta({ description: 'The email', examples: ['paulsimon@mysupercompany.com'] })

export type Email = z.infer<typeof EmailSchema>

export const SubscriptionNameSchema = z
  .string()
  .meta({ description: 'The subscription name you want to use', examples: ['MySubscriptionName'] })

export type SubscriptionName = z.infer<typeof SubscriptionNameSchema>

export const HttpUrlSchema = z
  .string()
  .regex(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)
  .meta({
    description:
      'The URL <a href="https://en.wikipedia.org/wiki/URL">https://en.wikipedia.org/wiki/URL</a>',
    examples: ['http://www.mydomain.com'],
  })

export type HttpUrl = z.infer<typeof HttpUrlSchema>

export const CreateSubscriptionRequestSchema = z.object({
  merchantApplicationName: SubscriptionMerchantApplicationNameSchema,
  merchantApplicationVersion: SubscriptionMerchantApplicationVersionSchema,
  merchantEmailAlert: EmailSchema.exactOptional(),
  name: SubscriptionNameSchema,
  targetUrl: HttpUrlSchema,
})

export type CreateSubscriptionRequest = z.infer<typeof CreateSubscriptionRequestSchema>

export const ExpirationMonthSchema = z
  .int32()
  .min(1)
  .max(12)
  .meta({ description: 'Expiration Month', examples: ['12'] })

export type ExpirationMonth = z.infer<typeof ExpirationMonthSchema>

export const ExpirationYearSchema = z
  .int32()
  .min(2017)
  .max(9000)
  .meta({ description: 'Expiration Year', examples: ['2017'] })

export type ExpirationYear = z.infer<typeof ExpirationYearSchema>

export const CreditCardInfoSchema = z.object({
  cardNumber: CardNumberSchema,
  cardVerificationCode: CardVerificationCodeSchema,
  expirationMonth: ExpirationMonthSchema,
  expirationYear: ExpirationYearSchema,
})

export type CreditCardInfo = z.infer<typeof CreditCardInfoSchema>

export const CreditCardInfoWithCardTypeSchema = z.object({
  cardNumber: CardNumberSchema,
  cardType: z
    .string()
    .meta({
      description: 'Your credit card type. Example: VISA, MasterCard, etc...',
      examples: ['VISA'],
    }),
  expirationMonth: ExpirationMonthSchema,
  expirationYear: ExpirationYearSchema,
})

export type CreditCardInfoWithCardType = z.infer<typeof CreditCardInfoWithCardTypeSchema>

export const CreditCardInfoResponseLinksSchema = z
  .object({
    saveCreditCardInfo: LinksSaveCreditCardInfoLinkSchema,
    self: LinksGetCreditCardInfoLinkSchema,
  })
  .meta({ description: 'The different actions you can make on this offer' })

export type CreditCardInfoResponseLinks = z.infer<typeof CreditCardInfoResponseLinksSchema>

export const CreditCardInfoResponseSchema = z.object({
  creditCardInfo: CreditCardInfoWithCardTypeSchema.exactOptional(),
  currentPaymentMethod: PaymentMethodSchema,
  info: BeezUPCommonInfoSummariesSchema.exactOptional(),
  links: CreditCardInfoResponseLinksSchema,
})

export type CreditCardInfoResponse = z.infer<typeof CreditCardInfoResponseSchema>

export const CultureNameSchema = z
  .string()
  .meta({
    description: 'If the error is translated, the culture name will be indicated',
    examples: ['en'],
  })

export type CultureName = z.infer<typeof CultureNameSchema>

export const CurrencyCodeSchema = z
  .string()
  .regex(/^[A-Z]{3}$/)
  .meta({
    description:
      'The currency code <a href="https://en.wikipedia.org/wiki/ISO_4217">(ISO 4217)</a>\n',
    examples: ['EUR'],
  })

export type CurrencyCode = z.infer<typeof CurrencyCodeSchema>

export const LinksCatalogDeleteCustomColumnLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb',
          method: 'DELETE',
        },
      ],
    }),
)

export type LinksCatalogDeleteCustomColumnLink = z.infer<
  typeof LinksCatalogDeleteCustomColumnLinkSchema
>

export const LinksCatalogGetCustomColumnExpressionLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb/expression',
          method: 'GET',
        },
      ],
    }),
)

export type LinksCatalogGetCustomColumnExpressionLink = z.infer<
  typeof LinksCatalogGetCustomColumnExpressionLinkSchema
>

export const LinksCatalogChangeCustomColumnUserNameLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb/rename',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'changeUserColumnNameRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
)

export type LinksCatalogChangeCustomColumnUserNameLink = z.infer<
  typeof LinksCatalogChangeCustomColumnUserNameLinkSchema
>

export const LinksCatalogSaveCustomColumnLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/customColumns/{columnId}',
          method: 'POST',
          parameters: {
            columnId: { in: 'path', required: true, type: 'string' },
            request: {
              in: 'body',
              required: true,
              schema: 'createCustomColumnRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
)

export type LinksCatalogSaveCustomColumnLink = z.infer<
  typeof LinksCatalogSaveCustomColumnLinkSchema
>

export const LinksCatalogChangeCustomColumnExpressionLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb/expression',
          method: 'PUT',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'changeCustomColumnExpressionRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
)

export type LinksCatalogChangeCustomColumnExpressionLink = z.infer<
  typeof LinksCatalogChangeCustomColumnExpressionLinkSchema
>

export const CustomColumnLinksSchema = z.object({
  delete: LinksCatalogDeleteCustomColumnLinkSchema,
  expression: LinksCatalogGetCustomColumnExpressionLinkSchema,
  rename: LinksCatalogChangeCustomColumnUserNameLinkSchema,
  save: LinksCatalogSaveCustomColumnLinkSchema,
  saveExpression: LinksCatalogChangeCustomColumnExpressionLinkSchema,
})

export type CustomColumnLinks = z.infer<typeof CustomColumnLinksSchema>

export const CustomColumnSchema = z
  .object({
    catalogColumnDependencies: z.array(CatalogColumnNameSchema).exactOptional(),
    configuration: ColumnConfigurationSchema,
    id: ColumnIdSchema,
    links: CustomColumnLinksSchema,
    userColumName: UserColumNameSchema,
  })
  .meta({ description: 'The custom column configuration' })

export type CustomColumn = z.infer<typeof CustomColumnSchema>

export const CustomColumnListLinksSchema = z.object({
  add: LinksCatalogSaveCustomColumnLinkSchema.exactOptional(),
  self: LinksCatalogGetCustomColumnsLinkSchema,
})

export type CustomColumnListLinks = z.infer<typeof CustomColumnListLinksSchema>

export const CustomColumnListSchema = z.object({
  customColumns: z.array(CustomColumnSchema),
  links: CustomColumnListLinksSchema,
})

export type CustomColumnList = z.infer<typeof CustomColumnListSchema>

export const LinksGetFriendInfoLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/customer/friends/{userId}',
          method: 'GET',
          parameters: { userId: { in: 'path', required: true, type: 'string' } },
        },
      ],
    }),
)

export type LinksGetFriendInfoLink = z.infer<typeof LinksGetFriendInfoLinkSchema>

export const LinksGetOfferLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/customer/offers',
          method: 'POST',
          parameters: {
            request: { in: 'body', required: true, schema: 'offerRequest', type: 'object' },
          },
        },
      ],
    }),
)

export type LinksGetOfferLink = z.infer<typeof LinksGetOfferLinkSchema>

export const LinksGetInvoicesLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/customer/invoices', method: 'GET' }] }),
)

export type LinksGetInvoicesLink = z.infer<typeof LinksGetInvoicesLinkSchema>

export const LinksLogoutLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/customer/security/logout', method: 'POST' }] }),
)

export type LinksLogoutLink = z.infer<typeof LinksLogoutLinkSchema>

export const LinksGetCustomerIndexLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/customer', method: 'GET' }] }),
)

export type LinksGetCustomerIndexLink = z.infer<typeof LinksGetCustomerIndexLinkSchema>

export const LinksGetStandardOffersLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/customer/offers', method: 'GET' }] }),
)

export type LinksGetStandardOffersLink = z.infer<typeof LinksGetStandardOffersLinkSchema>

export const LinksGetStoresLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/customer/stores', method: 'GET' }] }),
)

export type LinksGetStoresLink = z.infer<typeof LinksGetStoresLinkSchema>

export const CustomerIndexLinksSchema = z
  .object({
    accountInfo: LinksGetUserAccountInfoLinkSchema,
    billingPeriods: LinksGetBillingPeriodsLinkSchema,
    contracts: LinksGetContractsLinkSchema.exactOptional(),
    friendInfo: LinksGetFriendInfoLinkSchema,
    getOffer: LinksGetOfferLinkSchema.exactOptional(),
    invoices: LinksGetInvoicesLinkSchema.exactOptional(),
    logout: LinksLogoutLinkSchema.exactOptional(),
    self: LinksGetCustomerIndexLinkSchema,
    standardOffers: LinksGetStandardOffersLinkSchema,
    stores: LinksGetStoresLinkSchema.exactOptional(),
  })
  .meta({ description: 'Gives you want you can do on this API' })

export type CustomerIndexLinks = z.infer<typeof CustomerIndexLinksSchema>

export const CustomerIndexLovLinksSchema = z.object({
  activeOfferLov: BeezUPCommonLOVLink3Schema.exactOptional(),
  beezUPTimeZoneLov: BeezUPCommonLOVLink3Schema.exactOptional(),
  contractTerminationReasonLov: BeezUPCommonLOVLink3Schema.exactOptional(),
  countryLov: BeezUPCommonLOVLink3Schema.exactOptional(),
  customerStatusLov: BeezUPCommonLOVLink3Schema.exactOptional(),
  invoicePaymentStatusLov: BeezUPCommonLOVLink3Schema.exactOptional(),
  offerLov: BeezUPCommonLOVLink3Schema.exactOptional(),
  storeCountryLov: BeezUPCommonLOVLink3Schema.exactOptional(),
  storeSectorLov: BeezUPCommonLOVLink3Schema.exactOptional(),
})

export type CustomerIndexLovLinks = z.infer<typeof CustomerIndexLovLinksSchema>

export const CustomerIndexSchema = z
  .object({ links: CustomerIndexLinksSchema, lovLinks: CustomerIndexLovLinksSchema })
  .meta({ description: 'The index of the customer API' })

export type CustomerIndex = z.infer<typeof CustomerIndexSchema>

export const DateSearchTypeSchema = z
  .enum(['Modification', 'Purchase', 'MarketPlaceModification'])
  .default('Modification')
  .meta({ description: 'Indicates on which date you want to make the filter' })

export type DateSearchType = z.infer<typeof DateSearchTypeSchema>

export const LinksImportationConfigureCatalogColumnLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns/b45c1999-e089-4bb1-a219-80a7a50a6f53',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'configureCatalogColumnCatalogRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
)

export type LinksImportationConfigureCatalogColumnLink = z.infer<
  typeof LinksImportationConfigureCatalogColumnLinkSchema
>

export const LinksImportationIgnoreColumnLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns/b45c1999-e089-4bb1-a219-80a7a50a6f53/ignore',
          method: 'POST',
        },
      ],
    }),
)

export type LinksImportationIgnoreColumnLink = z.infer<
  typeof LinksImportationIgnoreColumnLinkSchema
>

export const LinksImportationMapCatalogColumnLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns/b45c1999-e089-4bb1-a219-80a7a50a6f53/map',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'mapBeezUPColumnRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
)

export type LinksImportationMapCatalogColumnLink = z.infer<
  typeof LinksImportationMapCatalogColumnLinkSchema
>

export const LinksImportationReattendColumnLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns/b45c1999-e089-4bb1-a219-80a7a50a6f53/reattend',
          method: 'POST',
        },
      ],
    }),
)

export type LinksImportationReattendColumnLink = z.infer<
  typeof LinksImportationReattendColumnLinkSchema
>

export const LinksImportationUnmapCatalogColumnLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns/b45c1999-e089-4bb1-a219-80a7a50a6f53/map',
          method: 'POST',
        },
      ],
    }),
)

export type LinksImportationUnmapCatalogColumnLink = z.infer<
  typeof LinksImportationUnmapCatalogColumnLinkSchema
>

export const DetectedCatalogColumnLinksSchema = z.object({
  configure: LinksImportationConfigureCatalogColumnLinkSchema.exactOptional(),
  ignore: LinksImportationIgnoreColumnLinkSchema.exactOptional(),
  map: LinksImportationMapCatalogColumnLinkSchema.exactOptional(),
  reattend: LinksImportationReattendColumnLinkSchema.exactOptional(),
  unmap: LinksImportationUnmapCatalogColumnLinkSchema.exactOptional(),
})

export type DetectedCatalogColumnLinks = z.infer<typeof DetectedCatalogColumnLinksSchema>

export const DetectedCatalogColumnSchema = z.intersection(
  CatalogColumnSchema,
  z
    .looseObject({ links: DetectedCatalogColumnLinksSchema })
    .refine((val) => ['id', 'catalogColumnName'].every((key) => key in val))
    .meta({ description: 'The catalog column detected during the first parsing step' }),
)

export type DetectedCatalogColumn = z.infer<typeof DetectedCatalogColumnSchema>

export const LinksImportationGetDetectedCatalogColumnsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/catalogColumns',
          method: 'GET',
        },
      ],
    }),
)

export type LinksImportationGetDetectedCatalogColumnsLink = z.infer<
  typeof LinksImportationGetDetectedCatalogColumnsLinkSchema
>

export const DetectedCatalogColumnListLinksSchema = z.object({
  self: LinksImportationGetDetectedCatalogColumnsLinkSchema,
})

export type DetectedCatalogColumnListLinks = z.infer<typeof DetectedCatalogColumnListLinksSchema>

export const DetectedCatalogColumnListSchema = z
  .object({
    detectedCatalogColumns: z
      .array(DetectedCatalogColumnSchema)
      .meta({ description: 'Contains all deteted catalog columns' })
      .exactOptional(),
    links: DetectedCatalogColumnListLinksSchema,
  })
  .meta({ description: 'The list of detected catalog column' })

export type DetectedCatalogColumnList = z.infer<typeof DetectedCatalogColumnListSchema>

export const DocUrlSchema = z
  .url()
  .meta({
    description: 'The documentation related to this operation.',
    examples: ['https://api-docs.imn.io/#operation/EnableChannelCatalog'],
  })

export type DocUrl = z.infer<typeof DocUrlSchema>

export const ErrorCodeSchema = z.string().meta({ description: 'Error Code' })

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const UserErrorMessageArgumentsSchema = z
  .record(z.string(), z.object({}))
  .meta({ description: 'a dictionary string/object' })

export type UserErrorMessageArguments = z.infer<typeof UserErrorMessageArgumentsSchema>

export const UserErrorMessageSchema = z.object({
  arguments: UserErrorMessageArgumentsSchema.exactOptional(),
  code: ErrorCodeSchema,
  cultureName: CultureNameSchema.exactOptional(),
  docUrl: DocUrlSchema.exactOptional(),
  message: z
    .string()
    .meta({
      description: 'The error message',
      examples: [
        'There is already an importation in progress: b24d0dd8-a561-478a-9b26-34f573f03527\n',
      ],
    }),
})

export type UserErrorMessage = z.infer<typeof UserErrorMessageSchema>

export const ErrorResponseMessageSchema = z.object({ errors: z.array(UserErrorMessageSchema) })

export type ErrorResponseMessage = z.infer<typeof ErrorResponseMessageSchema>

export const ErrorResponseMessagePaymentRequiredLinksSchema = z.object({
  offer: LinksGetOfferLinkSchema,
})

export type ErrorResponseMessagePaymentRequiredLinks = z.infer<
  typeof ErrorResponseMessagePaymentRequiredLinksSchema
>

export const ErrorResponseMessagePaymentRequiredSchema = z.intersection(
  BeezUPCommonErrorResponseMessageSchema,
  z
    .looseObject({ links: ErrorResponseMessagePaymentRequiredLinksSchema })
    .refine((val) => ['errors'].every((key) => key in val)),
)

export type ErrorResponseMessagePaymentRequired = z.infer<
  typeof ErrorResponseMessagePaymentRequiredSchema
>

export const ExceptionDetailSchema = z.object({
  helpLink: z.string().exactOptional(),
  message: z.string().exactOptional(),
  stackTrace: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type ExceptionDetail = z.infer<typeof ExceptionDetailSchema>

export const ErrorSummarySchema = z.object({
  errorArguments: z.record(z.string(), z.string()).exactOptional(),
  errorCode: z.string().exactOptional(),
  errorGuid: z.uuid().exactOptional(),
  errorMessage: z.string().exactOptional(),
  exceptionDetail: ExceptionDetailSchema.exactOptional(),
  objectName: z.string().exactOptional(),
  propertyName: z.string().exactOptional(),
  propertyValue: z.string().exactOptional(),
  source: z.string().exactOptional(),
  technicalErrorMessage: z.string().exactOptional(),
  utcDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type ErrorSummary = z.infer<typeof ErrorSummarySchema>

export const ExchangedMessagesItemSchema = z.object({
  operationName: z.string(),
  requestUri: z.url().exactOptional(),
  requestUtcDate: z.iso.datetime({ offset: true }).exactOptional(),
  responseUri: z.url().exactOptional(),
  responseUtcDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type ExchangedMessagesItem = z.infer<typeof ExchangedMessagesItemSchema>

export const LinksConfigureChannelCatalogExclusionFiltersLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exclusionFilters',
          method: 'PUT',
        },
      ],
    }),
)

export type LinksConfigureChannelCatalogExclusionFiltersLink = z.infer<
  typeof LinksConfigureChannelCatalogExclusionFiltersLinkSchema
>

export const ExclusionFiltersResponseLinksSchema = z.object({
  configure: LinksConfigureChannelCatalogExclusionFiltersLinkSchema.exactOptional(),
  self: LinksGetChannelCatalogExclusionFiltersLinkSchema,
})

export type ExclusionFiltersResponseLinks = z.infer<typeof ExclusionFiltersResponseLinksSchema>

export const ExclusionFiltersResponseSchema = z.object({
  exclusionFilters: ExclusionFiltersSchema.exactOptional(),
  links: ExclusionFiltersResponseLinksSchema,
})

export type ExclusionFiltersResponse = z.infer<typeof ExclusionFiltersResponseSchema>

export const ExecutionIdSchema = z
  .guid()
  .meta({
    description: 'The execution identifier of the catalog importation',
    examples: ['bf3bc288-604c-4267-925e-66b1a15dca75'],
  })

export type ExecutionId = z.infer<typeof ExecutionIdSchema>

export const ExportOrderListFormatSchema = z
  .literal('csv')
  .default('csv')
  .meta({ description: 'The type of the file to export', examples: ['csv'] })

export type ExportOrderListFormat = z.infer<typeof ExportOrderListFormatSchema>

export const InvoiceAvailabilityTypeSchema = z
  .string()
  .meta({ description: 'Indicates on which invoice availability to filter', examples: ['All'] })

export type InvoiceAvailabilityType = z.infer<typeof InvoiceAvailabilityTypeSchema>

export const MarketplaceOrderIdSchema = z
  .string()
  .meta({ description: 'The order marketplace identifier', examples: ['AMAZON12345'] })

export type MarketplaceOrderId = z.infer<typeof MarketplaceOrderIdSchema>

export const OrderMerchantInfoSynchronizationStatusSchema = z
  .string()
  .meta({
    description: 'Indicates on which order merchant info synchronization status to filter',
    examples: ['All'],
  })

export type OrderMerchantInfoSynchronizationStatus = z.infer<
  typeof OrderMerchantInfoSynchronizationStatusSchema
>

export const OrderBuyerNameSchema = z
  .string()
  .meta({ description: 'Buyer full name', examples: ['Monroe'] })

export type OrderBuyerName = z.infer<typeof OrderBuyerNameSchema>

export const OrderMerchantOrderIdSchema = z
  .string()
  .meta({ description: 'The order merchant identifier', examples: ['MyOrderMerchantId'] })

export type OrderMerchantOrderId = z.infer<typeof OrderMerchantOrderIdSchema>

export const OrderListRequestWithoutPaginationSchema = z.object({
  accountIds: z
    .array(AccountIdSchema)
    .meta({ description: 'Account Id list', examples: [['12345']] })
    .exactOptional(),
  beezUPOrderStatuses: z
    .array(BeezUPOrderStatusSchema)
    .meta({ examples: [['InProgress']] })
    .exactOptional(),
  beginPeriodUtcDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The begin period you want to make the search. \\\nThe period MUST not be greater than 62 days.\nThe begin period MUST be lower than the end period.\n',
      examples: ['2017-03-01T13:10:01Z'],
    }),
  dateSearchType: DateSearchTypeSchema.exactOptional(),
  endPeriodUtcDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The end period of you search. \\\nThe period MUST not be greater than 62 days. \\\nThe end period MUST be greater than the begin period.\nThe end period MUST be lower to the current date.\n',
      examples: ['2017-04-01T13:10:01Z'],
    }),
  invoiceAvailabilityType: InvoiceAvailabilityTypeSchema.exactOptional(),
  marketplaceBusinessCodes: z
    .array(BeezUPCommonMarketplaceBusinessCodeSchema)
    .meta({ examples: [['PRICEMINISTER']] })
    .exactOptional(),
  marketplaceOrderIds: z
    .array(MarketplaceOrderIdSchema)
    .meta({ examples: [['AmazonOrderId1234']] })
    .exactOptional(),
  marketplaceTechnicalCodes: z
    .array(BeezUPCommonMarketplaceTechnicalCodeSchema)
    .meta({ examples: [['PriceMinister']] })
    .exactOptional(),
  orderMerchantInfoSynchronizationStatus:
    OrderMerchantInfoSynchronizationStatusSchema.exactOptional(),
  order_Buyer_Name: OrderBuyerNameSchema.exactOptional(),
  order_MerchantOrderIds: z
    .array(OrderMerchantOrderIdSchema)
    .meta({ description: 'Merchant order id list', examples: [['MyOrderId1234']] })
    .exactOptional(),
  storeIds: z
    .array(BeezUPCommonStoreIdSchema)
    .meta({ description: 'Store Id list' })
    .exactOptional(),
})

export type OrderListRequestWithoutPagination = z.infer<
  typeof OrderListRequestWithoutPaginationSchema
>

export const ExportOrderListRequestSchema = z
  .object({
    format: ExportOrderListFormatSchema.exactOptional(),
    orderListRequestWithoutPagination: OrderListRequestWithoutPaginationSchema,
    storeId: BeezUPCommonStoreIdSchema,
  })
  .meta({
    description:
      'The message request to export order list. The store identifier is requested to regroup the exportations.',
  })

export type ExportOrderListRequest = z.infer<typeof ExportOrderListRequestSchema>

export const FilterOperatorDataTypeSchema = z
  .enum(['string', 'number'])
  .default('string')
  .meta({ description: 'Data type of the operator', examples: ['string'] })

export type FilterOperatorDataType = z.infer<typeof FilterOperatorDataTypeSchema>

export const FilterOperatorSchema = z
  .object({
    expectedChannelColumnDataType: FilterOperatorDataTypeSchema.exactOptional(),
    expectedValueDataType: FilterOperatorDataTypeSchema.exactOptional(),
    name: FilterOperatorNameSchema.exactOptional(),
    valueRequired: z
      .boolean()
      .meta({ description: 'This operator requires a value', examples: ['true'] })
      .exactOptional(),
  })
  .meta({ description: 'The filter operator' })

export type FilterOperator = z.infer<typeof FilterOperatorSchema>

export const FooterContentHtmlSchema = z
  .string()
  .max(1000)
  .meta({ description: 'Footer Content HTML' })

export type FooterContentHtml = z.infer<typeof FooterContentHtmlSchema>

export const FriendCountryIsoCodeAlpha3Schema = z
  .string()
  .meta({ description: "Your friend's user country iso code alpha 3", examples: ['USA'] })

export type FriendCountryIsoCodeAlpha3 = z.infer<typeof FriendCountryIsoCodeAlpha3Schema>

export const FriendEmailSchema = z
  .email()
  .regex(/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/)
  .meta({ description: "Your friend's user email", examples: ['humphray.bogart@yahoo.ma'] })

export type FriendEmail = z.infer<typeof FriendEmailSchema>

export const FriendProfilePictureUrlSchema = z
  .string()
  .regex(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)
  .meta({
    description: "Your friend's user profile picture url",
    examples: [
      'https://www.biography.com/.image/c_fill,cs_srgb,dpr_1.0,g_face,h_300,q_80,w_300/MTE4MDAzNDEwNDU3MjMyOTEw/humphrey-bogart-9217486-1-402.jpg',
    ],
  })

export type FriendProfilePictureUrl = z.infer<typeof FriendProfilePictureUrlSchema>

export const FunctionalitySchema = z.object({
  code: z.string().meta({ description: 'The functionality code', examples: ['MARKETMANA'] }),
  order: z
    .int32()
    .meta({
      description: 'UI purpose: Indicate the position of the functionality',
      examples: ['1'],
    }),
})

export type Functionality = z.infer<typeof FunctionalitySchema>

export const FunctionalityRightInfoSchema = z
  .object({
    functionalityCode: z
      .string()
      .meta({ description: 'The functionality code', examples: ['COMPAMANA'] }),
    maxValueInterger: z
      .int()
      .meta({
        description: 'The max value for this functionality code considering your rights',
        examples: ['10'],
      })
      .exactOptional(),
    unlimited: z
      .boolean()
      .meta({ description: 'If you can use this functionality unlimitedly', examples: ['true'] })
      .exactOptional(),
  })
  .meta({ description: 'Describe the rights for a functionality' })

export type FunctionalityRightInfo = z.infer<typeof FunctionalityRightInfoSchema>

export const MarketplaceAccountIdSchema = z
  .int()
  .meta({ description: 'Marketplace Account Identifier', examples: ['50'] })

export type MarketplaceAccountId = z.infer<typeof MarketplaceAccountIdSchema>

export const InvoiceSequenceNumberSchema = z
  .int()
  .min(0)
  .meta({ description: 'Invoice Sequence Number', examples: ['879'] })

export type InvoiceSequenceNumber = z.infer<typeof InvoiceSequenceNumberSchema>

export const MarketplaceTechnicalCodeSchema = z
  .string()
  .meta({ description: 'Marketplace Technical Code', examples: ['CDISCOUNT'] })

export type MarketplaceTechnicalCode = z.infer<typeof MarketplaceTechnicalCodeSchema>

export const GenerateBatchOrderInvoiceRequestItemSchema = z.object({
  accountId: MarketplaceAccountIdSchema,
  beezUPOrderUUID: BeezUPOrderUUIDSchema,
  invoiceSequenceNumber: InvoiceSequenceNumberSchema,
  marketplaceTechnicalCode: MarketplaceTechnicalCodeSchema,
})

export type GenerateBatchOrderInvoiceRequestItem = z.infer<
  typeof GenerateBatchOrderInvoiceRequestItemSchema
>

export const GenerateBatchOrderInvoiceErrorResponseItemDetailSchema = z.object({
  errorMessage: UserErrorMessageSchema.exactOptional(),
  request: GenerateBatchOrderInvoiceRequestItemSchema.exactOptional(),
})

export type GenerateBatchOrderInvoiceErrorResponseItemDetail = z.infer<
  typeof GenerateBatchOrderInvoiceErrorResponseItemDetailSchema
>

export const GenerateBatchOrderInvoiceErrorResponseItemDetailsSchema = z.array(
  GenerateBatchOrderInvoiceErrorResponseItemDetailSchema,
)

export type GenerateBatchOrderInvoiceErrorResponseItemDetails = z.infer<
  typeof GenerateBatchOrderInvoiceErrorResponseItemDetailsSchema
>

export const GenerateBatchOrderInvoiceErrorResponseItemSchema = z.object({
  count: z.int(),
  errorType: z.string(),
  errors: GenerateBatchOrderInvoiceErrorResponseItemDetailsSchema,
})

export type GenerateBatchOrderInvoiceErrorResponseItem = z.infer<
  typeof GenerateBatchOrderInvoiceErrorResponseItemSchema
>

export const GenerateBatchOrderInvoiceRequestSchema = z.array(
  GenerateBatchOrderInvoiceRequestItemSchema,
)

export type GenerateBatchOrderInvoiceRequest = z.infer<
  typeof GenerateBatchOrderInvoiceRequestSchema
>

export const InvoiceLocationSchema = z.string()

export type InvoiceLocation = z.infer<typeof InvoiceLocationSchema>

export const GenerateOrderInvoiceResponseSchema = z.object({
  accountId: MarketplaceAccountIdSchema,
  beezUPOrderUUID: BeezUPOrderUUIDSchema,
  invoiceLocation: InvoiceLocationSchema.exactOptional(),
  invoiceSequenceNumber: InvoiceSequenceNumberSchema.exactOptional(),
  marketplaceTechnicalCode: MarketplaceTechnicalCodeSchema,
})

export type GenerateOrderInvoiceResponse = z.infer<typeof GenerateOrderInvoiceResponseSchema>

export const GenerateBatchOrderInvoiceResponseSchema = z.array(GenerateOrderInvoiceResponseSchema)

export type GenerateBatchOrderInvoiceResponse = z.infer<
  typeof GenerateBatchOrderInvoiceResponseSchema
>

export const GenerateOrderInvoiceRequestSchema = z.object({
  invoiceSequenceNumber: InvoiceSequenceNumberSchema.exactOptional(),
})

export type GenerateOrderInvoiceRequest = z.infer<typeof GenerateOrderInvoiceRequestSchema>

export const ProductSetVisibilityCriteriaLogicTypeSchema = z
  .enum(['funnel', 'cumulative'])
  .meta({
    description:
      'Indicate how you want to combine the filters:\n* funnel: You will get the products which meet at least one of the product set criterion. The criteria are applied in the following order:\n  - categorization\n  - exclusion filters\n  - deactivations\n* cumulative: You will get the products which have all the product set criteria\n',
  })

export type ProductSetVisibilityCriteriaLogicType = z.infer<
  typeof ProductSetVisibilityCriteriaLogicTypeSchema
>

export const ProductSetVisibilityCriteriaSchema = z.object({
  disabled: z
    .boolean()
    .meta({
      description: 'Search disabled products. If null the filter will not be taken in account.',
      examples: ['false'],
    })
    .exactOptional(),
  excluded: z
    .boolean()
    .meta({
      description:
        'Search excluded products by at least an exclusion filter. If null the filter will not be taken in account.',
      examples: ['false'],
    })
    .exactOptional(),
  exist: z
    .boolean()
    .meta({
      description:
        'If false, search for products absent from the current catalog. If true, search for products currently in the catalog. If null the filter will not be taken in account.',
      examples: ['true'],
    })
    .exactOptional(),
  logic: ProductSetVisibilityCriteriaLogicTypeSchema,
  uncategorized: z
    .boolean()
    .meta({
      description:
        'Search product WITHOUT category mapped with the channel. If null the filter will not be taken in account.',
      examples: ['false'],
    })
    .exactOptional(),
})

export type ProductSetVisibilityCriteria = z.infer<typeof ProductSetVisibilityCriteriaSchema>

export const GetChannelCatalogProductInfoListRequestSchema = z.object({
  catalogCategoryFilter: BeezUPCommonCatalogCategoryFilterSchema.exactOptional(),
  channelCategoryFilter: BeezUPCommonChannelCategoryFilterSchema.exactOptional(),
  criteria: ProductSetVisibilityCriteriaSchema,
  overridden: z
    .boolean()
    .meta({
      description: 'Search overridden products. If null the filter will not be taken in account.',
      examples: ['true'],
    })
    .exactOptional(),
  pageNumber: z
    .int32()
    .min(1)
    .meta({ examples: ['1'] }),
  pageSize: z
    .int32()
    .min(100)
    .meta({ examples: ['100'] }),
  productFilters: ChannelCatalogProductFiltersSchema.exactOptional(),
})

export type GetChannelCatalogProductInfoListRequest = z.infer<
  typeof GetChannelCatalogProductInfoListRequestSchema
>

export const GetImportationProductsReportRequestErrorCodeSchema = z
  .object({
    errorCode: ErrorCodeSchema.exactOptional(),
    userColumnName: UserColumNameSchema.exactOptional(),
  })
  .meta({ description: 'Get Importation Products Report Request Error Codes' })

export type GetImportationProductsReportRequestErrorCode = z.infer<
  typeof GetImportationProductsReportRequestErrorCodeSchema
>

export const GetImportationProductsReportRequestErrorCodesSchema = z
  .array(GetImportationProductsReportRequestErrorCodeSchema)
  .meta({ description: 'Get Importation Products Report Request Error Codes' })

export type GetImportationProductsReportRequestErrorCodes = z.infer<
  typeof GetImportationProductsReportRequestErrorCodesSchema
>

export const GetImportationProductsReportRequestSchema = z
  .object({
    ean: z.string().meta({ description: 'Filter by EAN (equals)' }).exactOptional(),
    errorCodes: GetImportationProductsReportRequestErrorCodesSchema.exactOptional(),
    mpn: z.string().meta({ description: 'Filter by MPN (equals)' }).exactOptional(),
    pageNumber: BeezUPCommonPageNumberSchema,
    pageSize: BeezUPCommonPageSizeSchema,
    sku: z.string().meta({ description: 'Filter by Sku (equals)' }).exactOptional(),
    title: z.string().meta({ description: 'Filter by Title (StartsWith)' }).exactOptional(),
  })
  .meta({ description: 'Get Importation Products Report Request' })

export type GetImportationProductsReportRequest = z.infer<
  typeof GetImportationProductsReportRequestSchema
>

export const ProductErrorCodeSchema = z.object({
  beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema.exactOptional(),
  errorCode: ErrorCodeSchema.exactOptional(),
  errorMessage: z.string().exactOptional(),
  userColumName: UserColumNameSchema.exactOptional(),
})

export type ProductErrorCode = z.infer<typeof ProductErrorCodeSchema>

export const ProductErrorCodesSchema = z.array(ProductErrorCodeSchema)

export type ProductErrorCodes = z.infer<typeof ProductErrorCodesSchema>

export const SkuSchema = z
  .string()
  .max(50)
  .meta({
    description:
      'The Stock Keeping Unit (SKU), i.e. a merchant-specific identifier for a product or service, or the product to which the offer refers. http://schema.org/sku',
  })

export type Sku = z.infer<typeof SkuSchema>

export const ProductErrorSchema = z.object({
  ean: z.string().exactOptional(),
  errors: ProductErrorCodesSchema,
  lineNumber: z.int(),
  mpn: z.string().exactOptional(),
  sku: SkuSchema.exactOptional(),
  title: z.string().exactOptional(),
})

export type ProductError = z.infer<typeof ProductErrorSchema>

export const ProductErrorsSchema = z
  .array(ProductErrorSchema)
  .meta({ description: 'Product Errors' })

export type ProductErrors = z.infer<typeof ProductErrorsSchema>

export const GetImportationProductsReportResponseSchema = z
  .object({
    paginationResult: BeezUPCommonPaginationResultSchema,
    productErrors: ProductErrorsSchema.exactOptional(),
  })
  .meta({ description: 'Get Importation Products Report Response' })

export type GetImportationProductsReportResponse = z.infer<
  typeof GetImportationProductsReportResponseSchema
>

export const GetImportationReportResponseDiffSchema = z.object({
  createdCount: z.int(),
  deletedCount: z.int(),
  unchangedCount: z.int().exactOptional(),
  updatedCount: z.int(),
})

export type GetImportationReportResponseDiff = z.infer<
  typeof GetImportationReportResponseDiffSchema
>

export const GetImportationReportResponseErrorSchema = z.object({
  beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema.exactOptional(),
  errorCode: ErrorCodeSchema,
  productCount: z.int(),
  userColumName: UserColumNameSchema,
})

export type GetImportationReportResponseError = z.infer<
  typeof GetImportationReportResponseErrorSchema
>

export const GetImportationReportResponseErrorsSchema = z.array(
  GetImportationReportResponseErrorSchema,
)

export type GetImportationReportResponseErrors = z.infer<
  typeof GetImportationReportResponseErrorsSchema
>

export const GetImportationReportResponseImportationInfoSchema = z.object({
  beginUtcDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start date of the importation', examples: ['2017-04-01T13:01:01Z'] }),
  endUtcDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start date of the importation', examples: ['2017-04-01T13:01:01Z'] }),
  inputConfiguration: InputFileConfigurationSchema,
  userId: BeezUPCommonUserIdSchema,
})

export type GetImportationReportResponseImportationInfo = z.infer<
  typeof GetImportationReportResponseImportationInfoSchema
>

export const GetImportationReportResponseProductMetricsSchema = z.object({
  activeCount: z.int(),
  detectedCount: z.int(),
  duplicatedCount: z.int(),
  failedCount: z.int(),
})

export type GetImportationReportResponseProductMetrics = z.infer<
  typeof GetImportationReportResponseProductMetricsSchema
>

export const GetImportationReportResponseSchema = z
  .object({
    categories: GetImportationReportResponseDiffSchema.exactOptional(),
    columns: GetImportationReportResponseDiffSchema.exactOptional(),
    errors: GetImportationReportResponseErrorsSchema,
    executionId: ExecutionIdSchema,
    importationInfo: GetImportationReportResponseImportationInfoSchema,
    productMetrics: GetImportationReportResponseProductMetricsSchema.exactOptional(),
    products: GetImportationReportResponseDiffSchema.exactOptional(),
  })
  .meta({ description: 'Get Importation Report Response' })

export type GetImportationReportResponse = z.infer<typeof GetImportationReportResponseSchema>

export const InvoiceContentHtmlSchema = z.string().meta({ description: 'Invoice Content HTML' })

export type InvoiceContentHtml = z.infer<typeof InvoiceContentHtmlSchema>

export const GetOrderInvoiceDesignPreviewResponseSchema = z.object({
  invoiceHtmlContent: InvoiceContentHtmlSchema,
})

export type GetOrderInvoiceDesignPreviewResponse = z.infer<
  typeof GetOrderInvoiceDesignPreviewResponseSchema
>

export const InvoicePrefixSchema = z
  .string()
  .regex(/^[a-zA-Z0-9#_-]{1,50}$/)
  .meta({
    description:
      'Invoice Prefix. Can contain 1 to 50 characters, with alphanumeric characters in lowercase uppercase and #, _, -',
    examples: ['TOTO'],
  })

export type InvoicePrefix = z.infer<typeof InvoicePrefixSchema>

export const ProductVATPercentSchema = z
  .number()
  .min(0)
  .max(100)
  .meta({ description: 'Product VAT in percent', examples: ['4.0'] })

export type ProductVATPercent = z.infer<typeof ProductVATPercentSchema>

export const ShippingVATPercentSchema = z
  .number()
  .min(0)
  .max(100)
  .meta({ description: 'Shipping cost VAT in percent', examples: ['8.0'] })

export type ShippingVATPercent = z.infer<typeof ShippingVATPercentSchema>

export const OrderInvoiceGeneralSettingsSchema = z
  .object({
    cultureName: CultureNameSchema,
    invoicePrefix: InvoicePrefixSchema,
    invoiceStartingSequenceNumber: InvoiceSequenceNumberSchema,
    productVATPercent: ProductVATPercentSchema,
    shippingVATPercent: ShippingVATPercentSchema,
  })
  .meta({ description: 'Order Invoice General Settings' })

export type OrderInvoiceGeneralSettings = z.infer<typeof OrderInvoiceGeneralSettingsSchema>

export const GetOrderInvoiceGeneralSettingsResponseSchema = z.intersection(
  OrderInvoiceGeneralSettingsSchema,
  z.object({ lastInvoiceSequenceNumber: InvoiceSequenceNumberSchema.exactOptional() }),
)

export type GetOrderInvoiceGeneralSettingsResponse = z.infer<
  typeof GetOrderInvoiceGeneralSettingsResponseSchema
>

export const OrderInvoiceUriSchema = z
  .string()
  .regex(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.?&\%-=])*\/?$/)
  .meta({ description: 'order invoice url', examples: ['http://www.mydomain.com'] })

export type OrderInvoiceUri = z.infer<typeof OrderInvoiceUriSchema>

export const GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema = z.object({
  orderInvoiceUri: OrderInvoiceUriSchema,
})

export type GetOrderInvoicePdfFromHtmlInvoiceUrlRequest = z.infer<
  typeof GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema
>

export const GetProductsRequestSchema = z
  .object({
    categoryPath: BeezUPCommonCatalogCategoryPathSchema.exactOptional(),
    columnIdList: z.array(BeezUPCommonCatalogColumnIdSchema).min(1).max(5).exactOptional(),
    ean: z
      .string()
      .meta({ description: 'Search for product by ean', examples: ['MySku123'] })
      .exactOptional(),
    exists: z
      .boolean()
      .meta({
        description: 'Search for existing products or not. If null you will received both.',
        examples: ['true'],
      })
      .exactOptional(),
    mpn: z
      .string()
      .meta({ description: 'Search for product by mpn', examples: ['MySku123'] })
      .exactOptional(),
    orderByCatalogColumnId: BeezUPCommonCatalogColumnIdSchema.exactOptional(),
    pageNumber: BeezUPCommonPageNumberSchema,
    pageSize: BeezUPCommonPageSizeSchema,
    productIdList: z
      .array(BeezUPCommonProductIdSchema)
      .meta({ description: 'Filter with a list of product identifier' })
      .exactOptional(),
    sku: z
      .string()
      .meta({ description: 'Search for product by sku', examples: ['MySku123'] })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Search for products containing this title', examples: ['Frigo'] })
      .exactOptional(),
    withoutSubCategories: z
      .boolean()
      .meta({
        description: 'Do not retrieve sub categories. By default, this value is set to false',
        examples: ['false'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message to get products based on these filters' })

export type GetProductsRequest = z.infer<typeof GetProductsRequestSchema>

export const GravatarProfilePictureUrlSchema = z
  .string()
  .regex(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)
  .meta({
    description: 'Indicate the url of your picture profil based on gravatar',
    examples: ['https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50?d=mm'],
  })

export type GravatarProfilePictureUrl = z.infer<typeof GravatarProfilePictureUrlSchema>

export const HarvestOrderReportingSchema = z
  .object({
    beezUPForcedStatus: z
      .string()
      .meta({
        description:
          'The marketplace order status forced by BeezUP during the order change oepration. This could happend when there is no status on the marketplace side.',
        examples: ['In_progress_3'],
      })
      .exactOptional(),
    beezUPStatus: BeezUPOrderStatusSchema.exactOptional(),
    creationUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The creation UTC date of the execution',
        examples: ['2017-04-01T13:10:03Z'],
      })
      .exactOptional(),
    errorMessage: z
      .string()
      .meta({
        description: 'The warning message during the execution',
        examples: ['This is an error message'],
      })
      .exactOptional(),
    executionUUID: ExecutionUUIDSchema.exactOptional(),
    lastUpdateUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The last update UTC date of the execution',
        examples: ['2017-04-01T13:10:05Z'],
      })
      .exactOptional(),
    marketplaceStatus: z
      .string()
      .meta({ description: 'The order marketplace status', examples: ['In_progress_3'] })
      .exactOptional(),
    processingStatus: z
      .string()
      .meta({ description: 'The processing status of the execution', examples: ['Done'] })
      .exactOptional(),
    warningMessage: z
      .string()
      .meta({
        description: 'The warning message during the execution',
        examples: ['This is a warning'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The reporting related to a harvest order operation' })

export type HarvestOrderReporting = z.infer<typeof HarvestOrderReportingSchema>

export const HeaderContentHtmlSchema = z
  .string()
  .max(1000)
  .meta({ description: 'Header Content HTML' })

export type HeaderContentHtml = z.infer<typeof HeaderContentHtmlSchema>

export const HrefSchema = z
  .string()
  .meta({
    description: 'Indicate the relative uri for this link',
    examples: ['/merchant/orders/v1/{marketplaceCode}/{IMNOrderId}'],
  })

export type Href = z.infer<typeof HrefSchema>

export const LinksImportationCancelLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/cancel',
          method: 'POST',
        },
      ],
    }),
)

export type LinksImportationCancelLink = z.infer<typeof LinksImportationCancelLinkSchema>

export const LinksImportationGetImportationMonitoringLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c',
          method: 'GET',
        },
      ],
    }),
)

export type LinksImportationGetImportationMonitoringLink = z.infer<
  typeof LinksImportationGetImportationMonitoringLinkSchema
>

export const ImportAlreadyInProgressResponseLinksSchema = z
  .object({
    cancelCurrentImportation: LinksImportationCancelLinkSchema,
    currentImportation: LinksImportationGetImportationMonitoringLinkSchema,
  })
  .meta({ description: 'The action links' })

export type ImportAlreadyInProgressResponseLinks = z.infer<
  typeof ImportAlreadyInProgressResponseLinksSchema
>

export const ImportAlreadyInProgressResponseSchema = z.object({
  errors: z
    .array(BeezUPCommonUserErrorMessageSchema)
    .meta({ description: 'The error message list' }),
  links: ImportAlreadyInProgressResponseLinksSchema,
})

export type ImportAlreadyInProgressResponse = z.infer<typeof ImportAlreadyInProgressResponseSchema>

export const LinksImportationMapCustomColumnLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb/map',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'mapBeezUPColumnRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
)

export type LinksImportationMapCustomColumnLink = z.infer<
  typeof LinksImportationMapCustomColumnLinkSchema
>

export const LinksImportationGetProductSampleCustomColumnValueLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/productSamples/{productSampleIndex}/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb',
          method: 'GET',
          parameters: { productSampleIndex: { in: 'path', required: true, type: 'integer' } },
        },
      ],
    }),
)

export type LinksImportationGetProductSampleCustomColumnValueLink = z.infer<
  typeof LinksImportationGetProductSampleCustomColumnValueLinkSchema
>

export const LinksImportationSaveCustomColumnLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns/{columnId}',
          method: 'POST',
          parameters: {
            columnId: { in: 'path', required: true, type: 'string' },
            request: {
              in: 'body',
              required: true,
              schema: 'createCustomColumnRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
)

export type LinksImportationSaveCustomColumnLink = z.infer<
  typeof LinksImportationSaveCustomColumnLinkSchema
>

export const LinksImportationUnmapCustomColumnLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb/map',
          method: 'POST',
        },
      ],
    }),
)

export type LinksImportationUnmapCustomColumnLink = z.infer<
  typeof LinksImportationUnmapCustomColumnLinkSchema
>

export const ImportationCustomColumnLinksSchema = z.object({
  delete: LinksCatalogDeleteCustomColumnLinkSchema,
  expression: LinksCatalogGetCustomColumnExpressionLinkSchema,
  map: LinksImportationMapCustomColumnLinkSchema.exactOptional(),
  productSampleValue: LinksImportationGetProductSampleCustomColumnValueLinkSchema.exactOptional(),
  save: LinksImportationSaveCustomColumnLinkSchema,
  unmap: LinksImportationUnmapCustomColumnLinkSchema.exactOptional(),
})

export type ImportationCustomColumnLinks = z.infer<typeof ImportationCustomColumnLinksSchema>

export const ImportationCustomColumnSchema = z
  .object({
    configuration: ColumnConfigurationSchema,
    id: ColumnIdSchema,
    links: ImportationCustomColumnLinksSchema,
    userColumName: UserColumNameSchema,
  })
  .meta({ description: 'The custom column configuration' })

export type ImportationCustomColumn = z.infer<typeof ImportationCustomColumnSchema>

export const ImportationCustomColumnListSchema = z.object({
  customColumns: z.array(ImportationCustomColumnSchema),
  links: CustomColumnListLinksSchema,
})

export type ImportationCustomColumnList = z.infer<typeof ImportationCustomColumnListSchema>

export const LinksImportationGetCustomColumnsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns',
          method: 'GET',
        },
      ],
    }),
)

export type LinksImportationGetCustomColumnsLink = z.infer<
  typeof LinksImportationGetCustomColumnsLinkSchema
>

export const ImportationCustomColumnListLinksSchema = z.object({
  add: LinksImportationSaveCustomColumnLinkSchema.exactOptional(),
  self: LinksImportationGetCustomColumnsLinkSchema,
})

export type ImportationCustomColumnListLinks = z.infer<
  typeof ImportationCustomColumnListLinksSchema
>

export const LinksImportationCommitLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/commit',
          method: 'POST',
        },
      ],
    }),
)

export type LinksImportationCommitLink = z.infer<typeof LinksImportationCommitLinkSchema>

export const LinksImportationCommitColumnsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/commitColumns',
          method: 'POST',
        },
      ],
    }),
)

export type LinksImportationCommitColumnsLink = z.infer<
  typeof LinksImportationCommitColumnsLinkSchema
>

export const LinksImportationConfigureRemainingCatalogColumnsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/configureRemainingCatalogColumns',
          method: 'POST',
        },
      ],
    }),
)

export type LinksImportationConfigureRemainingCatalogColumnsLink = z.infer<
  typeof LinksImportationConfigureRemainingCatalogColumnsLinkSchema
>

export const LinksImportationGetProductSampleLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/productSamples/{productSampleIndex}',
          method: 'GET',
          parameters: { productSampleIndex: { in: 'path', required: true, type: 'integer' } },
        },
      ],
    }),
)

export type LinksImportationGetProductSampleLink = z.infer<
  typeof LinksImportationGetProductSampleLinkSchema
>

export const LinksImportationTechnicalProgressionLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/technicalProgression',
          method: 'GET',
        },
      ],
    }),
)

export type LinksImportationTechnicalProgressionLink = z.infer<
  typeof LinksImportationTechnicalProgressionLinkSchema
>

export const ImportationMonitoringLinksSchema = z
  .object({
    activateAutoImport: LinksImportationActivateAutoImportLinkSchema.exactOptional(),
    cancel: LinksImportationCancelLinkSchema.exactOptional(),
    catalogColumns: LinksImportationGetDetectedCatalogColumnsLinkSchema.exactOptional(),
    commit: LinksImportationCommitLinkSchema.exactOptional(),
    commitColumns: LinksImportationCommitColumnsLinkSchema.exactOptional(),
    configureRemainingCatalogColumns:
      LinksImportationConfigureRemainingCatalogColumnsLinkSchema.exactOptional(),
    customColumns: LinksImportationGetCustomColumnsLinkSchema.exactOptional(),
    productSamples: LinksImportationGetProductSampleLinkSchema.exactOptional(),
    self: LinksImportationGetImportationMonitoringLinkSchema,
    technicalProgression: LinksImportationTechnicalProgressionLinkSchema,
  })
  .meta({ description: 'Applicable operations considering the state of the importation' })

export type ImportationMonitoringLinks = z.infer<typeof ImportationMonitoringLinksSchema>

export const ImportationMonitoringSchema = z
  .object({
    beginUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The start date of the importation',
        examples: ['2017-04-01T13:01:01Z'],
      }),
    errors: z
      .array(BeezUPCommonUserErrorMessageSchema)
      .meta({ description: 'In case of error a description will be indicated' })
      .exactOptional(),
    executionId: ExecutionIdSchema,
    lastUpdateUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The last update of the reporting',
        examples: ['2017-04-01T13:10:09Z'],
      }),
    links: ImportationMonitoringLinksSchema.exactOptional(),
    steps: z
      .record(z.string(), z.boolean())
      .meta({
        description:
          'Contains all steps of the importation process with a boolean. If true the step has been passed, false the step is not complete',
        examples: [
          {
            isCatalogImportComputeDiffCompleted: 'false',
            isCatalogImportPrepareReadCompleted: 'false',
            isCatalogUpdateCompleted: 'false',
            isSavedInDb: 'false',
          },
        ],
      }),
    success: z
      .boolean()
      .meta({
        description: 'Indicates if the importation was successfully completed or not',
        examples: ['true'],
      }),
    userId: BeezUPCommonUserIdSchema.exactOptional(),
  })
  .meta({ description: 'Describe the reporting of the catalog importation' })

export type ImportationMonitoring = z.infer<typeof ImportationMonitoringSchema>

export const LinksImportationGetReportLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e911432/report',
          method: 'GET',
        },
      ],
    }),
)

export type LinksImportationGetReportLink = z.infer<typeof LinksImportationGetReportLinkSchema>

export const ImportationReportingLinksSchema = z.object({
  report: LinksImportationGetReportLinkSchema.exactOptional(),
})

export type ImportationReportingLinks = z.infer<typeof ImportationReportingLinksSchema>

export const ImportationReportingSchema = z
  .object({
    autoImported: z
      .boolean()
      .meta({
        description: 'Indicate if this importation is an auto import or not.',
        examples: ['true'],
      })
      .exactOptional(),
    beginUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Indicate the begin UTC date of this importation.',
        examples: ['2017-04-01T13:01:01Z'],
      }),
    endUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Indicate the end UTC date of this importation.',
        examples: ['2017-04-01T13:10:09Z'],
      })
      .exactOptional(),
    errors: z
      .array(BeezUPCommonUserErrorMessageSchema)
      .meta({ description: 'Indicate the error message list related to this importation.' })
      .exactOptional(),
    executionId: ExecutionIdSchema,
    inputConfigurationUrl: z
      .url()
      .meta({
        description: 'Indicate the input url of this importation.',
        examples: ['http://blal.com/catalog.csv'],
      })
      .exactOptional(),
    lastUpdateUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Indicate the last update UTC date of the reporting.',
        examples: ['2017-04-01T13:10:09Z'],
      }),
    links: ImportationReportingLinksSchema.exactOptional(),
    stepName: z
      .string()
      .meta({
        description: 'The last step name of the importation process',
        examples: ['IsSaveInDb'],
      })
      .exactOptional(),
    steps: z
      .record(z.string(), z.boolean())
      .meta({
        description: 'Indicate the steps that have been passed during the importation process',
        examples: [
          {
            isCatalogImportComputeDiffCompleted: 'false',
            isCatalogImportPrepareReadCompleted: 'false',
            isCatalogUpdateCompleted: 'false',
            isSavedInDb: 'false',
          },
        ],
      }),
    success: z
      .boolean()
      .meta({ description: 'Indicate if the importation succeed or not.', examples: ['true'] })
      .exactOptional(),
    totalProductCount: z
      .int32()
      .meta({
        description:
          'Indicate the total product count detected in the catalog during the importation.',
        examples: ['101'],
      })
      .exactOptional(),
    totalProductErrorCount: z
      .int32()
      .meta({
        description:
          'Indicate the total product count in error detected in the catalog during the importation.',
        examples: ['0'],
      })
      .exactOptional(),
    totalProductSuccessCount: z
      .int32()
      .meta({
        description:
          'Indicate the total product count in success in the catalog during the importation.',
        examples: ['101'],
      })
      .exactOptional(),
    userId: BeezUPCommonUserIdSchema.exactOptional(),
  })
  .meta({ description: 'The catalog importation reporting' })

export type ImportationReporting = z.infer<typeof ImportationReportingSchema>

export const ImportationTechnicalProgressionSchema = z.object({
  stepsProgression: z
    .record(z.string(), z.array(z.string()))
    .meta({ description: 'Indicate for each step of the importation the uris to look at' })
    .exactOptional(),
})

export type ImportationTechnicalProgression = z.infer<typeof ImportationTechnicalProgressionSchema>

export const ImportationsResponseLinksSchema = z.object({
  self: LinksImportationGetReportingsLinkSchema.exactOptional(),
  start: LinksImportationStartManualUpdateLinkSchema.exactOptional(),
})

export type ImportationsResponseLinks = z.infer<typeof ImportationsResponseLinksSchema>

export const ImportationsResponseSchema = z.object({
  importations: z.array(ImportationReportingSchema).exactOptional(),
  links: ImportationsResponseLinksSchema.exactOptional(),
})

export type ImportationsResponse = z.infer<typeof ImportationsResponseSchema>

export const ImportationsPerStoreResponseSchema = z.record(z.string(), ImportationsResponseSchema)

export type ImportationsPerStoreResponse = z.infer<typeof ImportationsPerStoreResponseSchema>

export const InfoSummarySchema = z.object({
  informationArguments: z.record(z.string(), z.string()).exactOptional(),
  informationCode: z.string().exactOptional(),
  informationMessage: z.string().exactOptional(),
  objectName: z.string().exactOptional(),
  propertyName: z.string().exactOptional(),
  propertyValue: z.string().exactOptional(),
})

export type InfoSummary = z.infer<typeof InfoSummarySchema>

export const SuccessSummarySchema = z.object({
  objectName: z.string().exactOptional(),
  propertyName: z.string().exactOptional(),
  propertyValue: z.string().exactOptional(),
  successArguments: z.record(z.string(), z.string()).exactOptional(),
  successCode: z.string().exactOptional(),
  successMessage: z.string().exactOptional(),
})

export type SuccessSummary = z.infer<typeof SuccessSummarySchema>

export const WarningSummarySchema = z.object({
  technicalErrorMessage: z.string().exactOptional(),
  warningArguments: z.record(z.string(), z.string()).exactOptional(),
  warningCode: z.string().exactOptional(),
  warningMessage: z.string().exactOptional(),
})

export type WarningSummary = z.infer<typeof WarningSummarySchema>

export const InfoSummariesSchema = z.object({
  errors: z.array(ErrorSummarySchema).exactOptional(),
  informations: z.array(InfoSummarySchema).exactOptional(),
  successes: z.array(SuccessSummarySchema).exactOptional(),
  warnings: z.array(WarningSummarySchema).exactOptional(),
})

export type InfoSummaries = z.infer<typeof InfoSummariesSchema>

export const InitialsProfilePictureUrlSchema = z
  .string()
  .regex(/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/)
  .meta({
    description: 'Indicate the url of your picture profil based on your initials',
    examples: ['https://dummyimage.com/50x50/000000/fff&text=AM'],
  })

export type InitialsProfilePictureUrl = z.infer<typeof InitialsProfilePictureUrlSchema>

export const InvoiceNumberSchema = z
  .string()
  .meta({ description: 'Your invoice number', examples: ['B1234'] })

export type InvoiceNumber = z.infer<typeof InvoiceNumberSchema>

export const InvoicePaymentStatusSchema = z
  .enum(['Paid', 'NotPaid', 'PartiallyPaid', 'Loss'])
  .meta({ description: 'The payment status', examples: ['Paid'] })

export type InvoicePaymentStatus = z.infer<typeof InvoicePaymentStatusSchema>

export const InvoiceSchema = z.object({
  amount: z.number().meta({ description: 'The amount of your invoice', examples: ['101.42'] }),
  amountToBePaid: z
    .number()
    .meta({ description: 'The remaining amount to be paid for this invoice', examples: ['0.0'] }),
  contractId: ContractIdSchema,
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  dueDate: z.iso.date().meta({ examples: ['2016-05-10'] }),
  invoiceDate: z.iso.date().meta({ description: 'The invoice date', examples: ['2016-05-01'] }),
  invoiceNumber: InvoiceNumberSchema,
  invoiceUrl: z
    .url()
    .meta({
      description: 'The url of the invoice document',
      examples: [
        'https://beezupbilling.blob.core.windows.net/invoicepdf/2000/CustomerUserId_00000000-0000-0000-0000-000000000000/ContractId_00000000-0000-0000-0000-000000000000/2000-01-01_B1234.pdf',
      ],
    })
    .exactOptional(),
  paymentStatus: InvoicePaymentStatusSchema,
})

export type Invoice = z.infer<typeof InvoiceSchema>

export const InvoiceListLinksSchema = z.object({ self: LinksGetInvoicesLinkSchema })

export type InvoiceListLinks = z.infer<typeof InvoiceListLinksSchema>

export const InvoiceListSchema = z.object({
  invoices: z
    .array(InvoiceSchema)
    .meta({
      examples: [
        [
          {
            amount: '101',
            amountToBePaid: '0',
            contractId: '7098487a-86f6-4322-b8a5-b67f7363b3e7',
            currencyCode: 'EUR',
            dueDate: '2016-05-10',
            invoiceDate: '2016-05-01',
            invoiceNumber: 'B1234',
            invoiceUrl:
              'https://beezupbilling.blob.core.windows.net/invoicepdf/2000/CustomerUserId_00000000-0000-0000-0000-000000000000/ContractId_00000000-0000-0000-0000-000000000000/2000-01-01_B1234.pdf',
            paymentStatus: 'Paid',
          },
        ],
      ],
    }),
  links: InvoiceListLinksSchema,
})

export type InvoiceList = z.infer<typeof InvoiceListSchema>

export const LastManualImportInputConfigurationSchema = z
  .object({ input: InputConfigurationSchema })
  .meta({ description: 'Last manual import input configuration' })

export type LastManualImportInputConfiguration = z.infer<
  typeof LastManualImportInputConfigurationSchema
>

export const LinksMigrateLegacyTrackingChannelCatalogLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/legacyTracking/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/migrate',
          method: 'POST',
        },
      ],
    }),
)

export type LinksMigrateLegacyTrackingChannelCatalogLink = z.infer<
  typeof LinksMigrateLegacyTrackingChannelCatalogLinkSchema
>

export const LinksGetLegacyTrackingChannelCatalogLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/legacyTracking/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetLegacyTrackingChannelCatalogLink = z.infer<
  typeof LinksGetLegacyTrackingChannelCatalogLinkSchema
>

export const LegacyTrackingChannelCatalogLinksSchema = z
  .object({
    migrate: LinksMigrateLegacyTrackingChannelCatalogLinkSchema.exactOptional(),
    self: LinksGetLegacyTrackingChannelCatalogLinkSchema,
  })
  .meta({ description: 'Indicates the actions you can do on a channel catalog' })

export type LegacyTrackingChannelCatalogLinks = z.infer<
  typeof LegacyTrackingChannelCatalogLinksSchema
>

export const LegacyTrackingChannelCatalogSchema = z
  .object({ links: LegacyTrackingChannelCatalogLinksSchema })
  .meta({ description: 'The channel catalog' })

export type LegacyTrackingChannelCatalog = z.infer<typeof LegacyTrackingChannelCatalogSchema>

export const LinksGetLegacyTrackingChannelCatalogsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/legacyTracking/channelCatalogs', method: 'GET' }] }),
)

export type LinksGetLegacyTrackingChannelCatalogsLink = z.infer<
  typeof LinksGetLegacyTrackingChannelCatalogsLinkSchema
>

export const LegacyTrackingChannelCatalogListLinksSchema = z
  .object({ self: LinksGetLegacyTrackingChannelCatalogsLinkSchema.exactOptional() })
  .meta({
    description:
      'Indicates how global actions you can do like how to create a channel catalog, exclusion filter operators, etc...\n',
  })

export type LegacyTrackingChannelCatalogListLinks = z.infer<
  typeof LegacyTrackingChannelCatalogListLinksSchema
>

export const LegacyTrackingChannelCatalogListSchema = z
  .object({
    channelCatalogs: z
      .record(z.string(), LegacyTrackingChannelCatalogSchema)
      .meta({ description: 'The channel catalog list. The key is the channel catalog identifier' })
      .exactOptional(),
    links: LegacyTrackingChannelCatalogListLinksSchema.exactOptional(),
  })
  .meta({ description: 'This is the index of the channel catalog API' })

export type LegacyTrackingChannelCatalogList = z.infer<
  typeof LegacyTrackingChannelCatalogListSchema
>

export const OperationIdSchema = z
  .string()
  .meta({ description: 'The operationId to call.', examples: ['GetOrder'] })

export type OperationId = z.infer<typeof OperationIdSchema>

export const ParameterInSchema = z
  .enum(['path', 'header', 'query', 'body', 'file'])
  .meta({
    description:
      '* path: if the parameter must be pass in the path uri\n* header: if the parameter must be passed in http header\n* query: if the parameter must be passed in querystring\n* body: if the parameter must be passed in the body\n* file: if the parameter must be passed in a multipart/form-data (https://swagger.io/docs/specification/2-0/file-upload/)\n',
    examples: ['path'],
  })

export type ParameterIn = z.infer<typeof ParameterInSchema>

export const ValidationPatternSchema = z
  .string()
  .meta({ description: 'The regular expression to validate the value', examples: ['*.-api$'] })

export type ValidationPattern = z.infer<typeof ValidationPatternSchema>

export const ParameterTypeSchema = z
  .enum(['string', 'integer', 'number', 'boolean', 'object', 'array', 'date', 'date-time', 'file'])
  .default('string')
  .meta({ description: 'The value type of the parameter', examples: ['string'] })

export type ParameterType = z.infer<typeof ParameterTypeSchema>

export const LinkParameterProperty3Schema = z.object({
  description: z
    .string()
    .meta({ description: 'description of the parameter', examples: ['the store identifier'] })
    .exactOptional(),
  label: z
    .string()
    .meta({
      description:
        'The label corresponding to the link parameter property. This label is automatically translated based on the Accept-Language http header.',
      examples: ['The translated label'],
    })
    .exactOptional(),
  lovLink: LOVLink3Schema.exactOptional(),
  lovRequired: z
    .boolean()
    .meta({
      description:
        "If true, you MUST use indicate a value from the list of values otherwise it's a freetext",
      examples: ['true'],
    })
    .exactOptional(),
  pattern: ValidationPatternSchema.exactOptional(),
  required: z
    .boolean()
    .meta({ examples: ['true'] })
    .exactOptional(),
  schema: z
    .string()
    .meta({ description: 'schema of the parameter', examples: ['orderListRequest'] })
    .exactOptional(),
  type: ParameterTypeSchema,
  value: z
    .object({})
    .meta({
      description: 'The value of the parameter. It can be an integer a string or an object.',
    })
    .exactOptional(),
})

export type LinkParameterProperty3 = z.infer<typeof LinkParameterProperty3Schema>

export const LinkParameter3Schema = z.object({
  description: z
    .string()
    .meta({ description: 'description of the parameter', examples: ['the store identifier'] })
    .exactOptional(),
  in: ParameterInSchema,
  label: z
    .string()
    .meta({
      description:
        'The label corresponding to the link parameter. This label is automatically translated based on the Accept-Language http header.',
      examples: ['The translated label'],
    })
    .exactOptional(),
  lovLink: LOVLink3Schema.exactOptional(),
  lovRequired: z
    .boolean()
    .meta({
      description:
        "If true, you MUST indicate a value from the list of values otherwise it's a freetext",
      examples: ['true'],
    })
    .exactOptional(),
  pattern: ValidationPatternSchema.exactOptional(),
  properties: z
    .record(z.string(), LinkParameterProperty3Schema)
    .meta({
      description:
        'If the parameter is an object with flexible properties (additionProperties/dictionary), we will describe the properties of the object.',
    })
    .exactOptional(),
  required: z
    .boolean()
    .default(false)
    .meta({ examples: ['true'] })
    .exactOptional(),
  schema: z
    .string()
    .meta({ description: 'schema of the parameter', examples: ['orderListRequest'] })
    .exactOptional(),
  value: z
    .object({})
    .meta({
      description: 'The value of the parameter. It can be an integer a string or an object.',
    })
    .exactOptional(),
})

export type LinkParameter3 = z.infer<typeof LinkParameter3Schema>

export const LinkParameter3TypesSchema = z.record(z.string(), LinkParameter3Schema)

export type LinkParameter3Types = z.infer<typeof LinkParameter3TypesSchema>

export const Link3Schema = z.object({
  allOptionalParamsProvided: z
    .boolean()
    .meta({ description: 'indicates whether all optionals params have been provided' })
    .exactOptional(),
  allRequiredParamsProvided: z
    .boolean()
    .meta({ description: 'indicates whether all required params have been provided' })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'The description of the link', examples: ['This is a description link'] })
    .exactOptional(),
  docUrl: DocUrlSchema.exactOptional(),
  href: HrefSchema,
  info: InfoSummariesSchema.exactOptional(),
  label: z
    .string()
    .meta({
      description:
        'The label corresponding to the link. This label is automatically translated based on the Accept-Language http header.',
      examples: ['The translated label'],
    })
    .exactOptional(),
  method: HttpMethodSchema.exactOptional(),
  operationId: OperationIdSchema.exactOptional(),
  parameters: LinkParameter3TypesSchema.exactOptional(),
  rel: z
    .string()
    .meta({ description: 'Indicate the relation name related to the link' })
    .exactOptional(),
  urlTemplated: z
    .boolean()
    .meta({ description: 'indicates whether the href is templated or not' })
    .exactOptional(),
})

export type Link3 = z.infer<typeof Link3Schema>

export const LinkClickToOrderTypeSchema = z
  .enum(['OnPurchaseDate', 'OnClickDate'])
  .default('OnPurchaseDate')
  .meta({ examples: ['OnClickDate'] })

export type LinkClickToOrderType = z.infer<typeof LinkClickToOrderTypeSchema>

export const LinksChangeOrderLinkSchema = z.intersection(
  z.intersection(
    BeezUPCommonLink3Schema,
    z.object({
      rel: z
        .string()
        .meta({ description: 'Indicate the relation name related to the link', examples: ['self'] })
        .exactOptional(),
    }),
  ),
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/ShipOrder',
          method: 'POST',
          parameters: {
            'If-Match': {
              in: 'header',
              required: true,
              type: 'string',
              value: '"ca071a4580129f932a03971968ffef69"',
            },
            request: {
              in: 'body',
              properties: {
                order_Shipping_CarrierName: {
                  lovLink: { href: '/v2/user/PriceMinisterCarrierName' },
                  lovRequired: 'true',
                  required: true,
                  type: 'string',
                },
                order_Shipping_FulfillmentDate: { required: true, type: 'date-time' },
                order_Shipping_Method: {
                  lovLink: { href: '/v2/user/ShippingMethod_PriceMinister' },
                  lovRequired: 'false',
                  required: true,
                  type: 'string',
                },
                order_Shipping_ShipperTrackingNumber: { required: true, type: 'string' },
              },
              schema: 'changeOrderRequest',
              type: 'object',
            },
            testMode: { in: 'query', required: false, type: 'boolean', value: 'false' },
            userName: { in: 'query', required: true, type: 'string' },
          },
          rel: 'ShipOrder',
          templated: 'true',
        },
      ],
    }),
)

export type LinksChangeOrderLink = z.infer<typeof LinksChangeOrderLinkSchema>

export const LinksChangeOrderV3LinkSchema = z.intersection(
  z.intersection(
    Link3Schema,
    z.object({
      rel: z
        .string()
        .meta({ description: 'Indicate the relation name related to the link', examples: ['self'] })
        .exactOptional(),
    }),
  ),
  z
    .any()
    .meta({
      examples: [
        {
          href: '/orders/v3/Amazon/1001/00000000000000000000000000000000000000000000000/ShipOrder',
          method: 'POST',
          parameters: {
            'If-Match': {
              in: 'header',
              required: true,
              type: 'string',
              value: '"ca071a4580129f932a03971968ffef69"',
            },
            request: {
              in: 'body',
              properties: {
                order_Shipping_CarrierName: {
                  lovLink: { href: '/v2/user/PriceMinisterCarrierName' },
                  lovRequired: 'true',
                  required: true,
                  type: 'string',
                },
                order_Shipping_FulfillmentDate: { required: true, type: 'date-time' },
                order_Shipping_Method: {
                  lovLink: { href: '/v2/user/ShippingMethod_PriceMinister' },
                  lovRequired: 'false',
                  required: true,
                  type: 'string',
                },
                order_Shipping_ShipperTrackingNumber: { required: true, type: 'string' },
              },
              schema: 'changeOrderRequest',
              type: 'object',
            },
            testMode: { in: 'query', required: false, type: 'boolean', value: 'false' },
            userName: { in: 'query', required: true, type: 'string' },
          },
          rel: 'ShipOrder',
          templated: 'true',
        },
      ],
    }),
)

export type LinksChangeOrderV3Link = z.infer<typeof LinksChangeOrderV3LinkSchema>

export const LinksClearMerchantOrderInfoLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/clearMerchantOrderInfo',
          method: 'POST',
        },
      ],
    }),
)

export type LinksClearMerchantOrderInfoLink = z.infer<typeof LinksClearMerchantOrderInfoLinkSchema>

export const LinksClearMerchantOrderInfoListLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [{ href: '/v2/user/marketplaces/orders/clearMerchantOrderInfos', method: 'POST' }],
    }),
)

export type LinksClearMerchantOrderInfoListLink = z.infer<
  typeof LinksClearMerchantOrderInfoListLinkSchema
>

export const LinksClearMerchantOrderInfoListV3LinkSchema = z.intersection(
  Link3Schema,
  z.any().meta({ examples: [{ href: '/orders/v3/clearMerchantOrderInfos', method: 'POST' }] }),
)

export type LinksClearMerchantOrderInfoListV3Link = z.infer<
  typeof LinksClearMerchantOrderInfoListV3LinkSchema
>

export const LinksClearMerchantOrderInfoV3LinkSchema = z.intersection(
  Link3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/orders/v3/Amazon/1001/00000000000000000000000000000000000000000000000/clearMerchantOrderInfo',
          method: 'POST',
        },
      ],
    }),
)

export type LinksClearMerchantOrderInfoV3Link = z.infer<
  typeof LinksClearMerchantOrderInfoV3LinkSchema
>

export const LinksConfigureChannelCatalogExclusionFiltersCopyLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exclusionFilters/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/copy',
          method: 'POST',
        },
      ],
    }),
)

export type LinksConfigureChannelCatalogExclusionFiltersCopyLink = z.infer<
  typeof LinksConfigureChannelCatalogExclusionFiltersCopyLinkSchema
>

export const LinksConfigureChannelCatalogProductValueOverrideCopyLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67/overrides/copy',
          method: 'POST',
        },
      ],
    }),
)

export type LinksConfigureChannelCatalogProductValueOverrideCopyLink = z.infer<
  typeof LinksConfigureChannelCatalogProductValueOverrideCopyLinkSchema
>

export const LinksCreateRuleLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              schema: 'createRuleRequest',
              type: 'object',
              value: {
                endUtcDate: '2017-09-30T10:42:40.001Z',
                optimisationActionName: 'reenable',
                reportFilterId: 'fb19c53c-2f63-4262-9d94-2d7faa500acd',
                ruleName: 'My rule',
                startUtcDate: '2016-08-29T09:12:33.001Z',
              },
            },
          },
        },
      ],
    }),
)

export type LinksCreateRuleLink = z.infer<typeof LinksCreateRuleLinkSchema>

export const LinksDeleteReportFilterLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/filters/fb19c53c-2f63-4262-9d94-2d7faa500acd',
          method: 'DELETE',
        },
      ],
    }),
)

export type LinksDeleteReportFilterLink = z.infer<typeof LinksDeleteReportFilterLinkSchema>

export const LinksDeleteRuleLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8',
          method: 'DELETE',
        },
      ],
    }),
)

export type LinksDeleteRuleLink = z.infer<typeof LinksDeleteRuleLinkSchema>

export const LinksDisableRuleLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8/disable',
          method: 'POST',
        },
      ],
    }),
)

export type LinksDisableRuleLink = z.infer<typeof LinksDisableRuleLinkSchema>

export const LinksEnableRuleLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8/enable',
          method: 'POST',
        },
      ],
    }),
)

export type LinksEnableRuleLink = z.infer<typeof LinksEnableRuleLinkSchema>

export const LinksExportOrdersLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/exportations',
          method: 'POST',
          properties: {
            request: {
              in: 'body',
              required: true,
              schema: 'exportOrderListRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
)

export type LinksExportOrdersLink = z.infer<typeof LinksExportOrdersLinkSchema>

export const LinksGetChannelCatalogExclusionFiltersCopyLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/exclusionFilters/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/copy',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetChannelCatalogExclusionFiltersCopyLink = z.infer<
  typeof LinksGetChannelCatalogExclusionFiltersCopyLinkSchema
>

export const LinksGetChannelCatalogProductValueOverrideCopyLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0/products/578419df-1bbf-41a6-96fa-862e42182b67/overrides/copy',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetChannelCatalogProductValueOverrideCopyLink = z.infer<
  typeof LinksGetChannelCatalogProductValueOverrideCopyLinkSchema
>

export const LinksGetChannelsIndexLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/public/channels', method: 'GET' }] }),
)

export type LinksGetChannelsIndexLink = z.infer<typeof LinksGetChannelsIndexLinkSchema>

export const LinksGetChannelsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/public/channels/FRA', method: 'GET' }] }),
)

export type LinksGetChannelsLink = z.infer<typeof LinksGetChannelsLinkSchema>

export const LinksGetMarketplaceAccountsSynchronizationLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/marketplaces/orders/status', method: 'GET' }] }),
)

export type LinksGetMarketplaceAccountsSynchronizationLink = z.infer<
  typeof LinksGetMarketplaceAccountsSynchronizationLinkSchema
>

export const LinksGetMarketplaceAccountsSynchronizationV3LinkSchema = z.intersection(
  Link3Schema,
  z.any().meta({ examples: [{ href: '/orders/v3/status', method: 'GET' }] }),
)

export type LinksGetMarketplaceAccountsSynchronizationV3Link = z.infer<
  typeof LinksGetMarketplaceAccountsSynchronizationV3LinkSchema
>

export const LinksGetMarketplaceChannelCatalogsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/marketplaces/channelcatalogs' }] }),
)

export type LinksGetMarketplaceChannelCatalogsLink = z.infer<
  typeof LinksGetMarketplaceChannelCatalogsLinkSchema
>

export const LinksGetOrderExportationsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({ examples: [{ href: '/v2/user/marketplaces/orders/exportations', method: 'GET' }] }),
)

export type LinksGetOrderExportationsLink = z.infer<typeof LinksGetOrderExportationsLinkSchema>

export const LinksGetOrderHistoryLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/history',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetOrderHistoryLink = z.infer<typeof LinksGetOrderHistoryLinkSchema>

export const LinksGetOrderHistoryV3LinkSchema = z.intersection(
  Link3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/orders/v3/Amazon/1001/00000000000000000000000000000000000000000000000/history',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetOrderHistoryV3Link = z.infer<typeof LinksGetOrderHistoryV3LinkSchema>

export const LinksGetOrderIndexLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/marketplaces/orders', method: 'GET' }] }),
)

export type LinksGetOrderIndexLink = z.infer<typeof LinksGetOrderIndexLinkSchema>

export const LinksGetOrderLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetOrderLink = z.infer<typeof LinksGetOrderLinkSchema>

export const LinksGetOrderListFullLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/list/full',
          method: 'POST',
          properties: {
            'Accept-Encoding': { in: 'header', required: true, schema: 'string', type: '​array' },
            request: { in: 'body', required: false, schema: 'orderListRequest', type: 'object' },
          },
        },
      ],
    }),
)

export type LinksGetOrderListFullLink = z.infer<typeof LinksGetOrderListFullLinkSchema>

export const LinksGetOrderListFullV3LinkSchema = z.intersection(
  Link3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/orders/v3/list/full',
          method: 'POST',
          properties: {
            'Accept-Encoding': { in: 'header', required: true, type: 'string' },
            request: { in: 'body', required: false, schema: 'orderListRequest', type: 'object' },
          },
        },
      ],
    }),
)

export type LinksGetOrderListFullV3Link = z.infer<typeof LinksGetOrderListFullV3LinkSchema>

export const LinksGetOrderListLightLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/list/light',
          method: 'POST',
          properties: {
            request: { in: 'body', required: false, schema: 'orderListRequest', type: 'object' },
          },
        },
      ],
    }),
)

export type LinksGetOrderListLightLink = z.infer<typeof LinksGetOrderListLightLinkSchema>

export const LinksGetOrderListLightV3LinkSchema = z.intersection(
  Link3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/orders/v3/list/light',
          method: 'POST',
          properties: {
            request: { in: 'body', required: false, schema: 'orderListRequest', type: 'object' },
          },
        },
      ],
    }),
)

export type LinksGetOrderListLightV3Link = z.infer<typeof LinksGetOrderListLightV3LinkSchema>

export const LinksGetOrderV3LinkSchema = z.intersection(
  Link3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/orders/v3/Amazon/1001/00000000000000000000000000000000000000000000000',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetOrderV3Link = z.infer<typeof LinksGetOrderV3LinkSchema>

export const LinksGetPublicListOfValuesLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/public/lov/ChannelType', method: 'GET' }] }),
)

export type LinksGetPublicListOfValuesLink = z.infer<typeof LinksGetPublicListOfValuesLinkSchema>

export const LinksGetPublicLovIndexLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/public/lov', method: 'GET' }] }),
)

export type LinksGetPublicLovIndexLink = z.infer<typeof LinksGetPublicLovIndexLinkSchema>

export const LinksGetReportFilterLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/reports/filters/fb19c53c-2f63-4262-9d94-2d7faa500acd',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetReportFilterLink = z.infer<typeof LinksGetReportFilterLinkSchema>

export const LinksGetRuleLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetRuleLink = z.infer<typeof LinksGetRuleLinkSchema>

export const LinksGetRulesExecutionsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/executions',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetRulesExecutionsLink = z.infer<typeof LinksGetRulesExecutionsLinkSchema>

export const LinksGetUserListOfValuesLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/lov/Go2CultureName', method: 'GET' }] }),
)

export type LinksGetUserListOfValuesLink = z.infer<typeof LinksGetUserListOfValuesLinkSchema>

export const LinksGetUserLovIndexLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/lov', method: 'GET' }] }),
)

export type LinksGetUserLovIndexLink = z.infer<typeof LinksGetUserLovIndexLinkSchema>

export const LinksHarvestAllLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/marketplaces/orders/harvest', method: 'POST' }] }),
)

export type LinksHarvestAllLink = z.infer<typeof LinksHarvestAllLinkSchema>

export const LinksHarvestAllV3LinkSchema = z.intersection(
  Link3Schema,
  z.any().meta({ examples: [{ href: '/orders/v3/harvest', method: 'POST' }] }),
)

export type LinksHarvestAllV3Link = z.infer<typeof LinksHarvestAllV3LinkSchema>

export const LinksHarvestOrderLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/harvest',
          method: 'POST',
        },
      ],
    }),
)

export type LinksHarvestOrderLink = z.infer<typeof LinksHarvestOrderLinkSchema>

export const LinksHarvestOrderV3LinkSchema = z.intersection(
  Link3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/orders/v3/Amazon/1001#/00000000000000000000000000000000000000000000000/harvest',
          method: 'POST',
        },
      ],
    }),
)

export type LinksHarvestOrderV3Link = z.infer<typeof LinksHarvestOrderV3LinkSchema>

export const LinksImportationDeleteCustomColumnLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb',
          method: 'DELETE',
        },
      ],
    }),
)

export type LinksImportationDeleteCustomColumnLink = z.infer<
  typeof LinksImportationDeleteCustomColumnLinkSchema
>

export const LinksImportationGetCustomColumnExpressionLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c/customColumns/5b56bb78-bc0b-485e-abd8-8db7eed995cb/expression',
          method: 'GET',
        },
      ],
    }),
)

export type LinksImportationGetCustomColumnExpressionLink = z.infer<
  typeof LinksImportationGetCustomColumnExpressionLinkSchema
>

export const LinksMoveDownRuleLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8/movedown',
          method: 'POST',
        },
      ],
    }),
)

export type LinksMoveDownRuleLink = z.infer<typeof LinksMoveDownRuleLinkSchema>

export const LinksMoveUpRuleLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8/moveup',
          method: 'POST',
        },
      ],
    }),
)

export type LinksMoveUpRuleLink = z.infer<typeof LinksMoveUpRuleLinkSchema>

export const LinksPublishCatalogToMarketplaceLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        { href: '/v2/user/marketplaces/channelcatalogs/publications/Cdiscount/123/publish' },
      ],
    }),
)

export type LinksPublishCatalogToMarketplaceLink = z.infer<
  typeof LinksPublishCatalogToMarketplaceLinkSchema
>

export const LinksRunRuleLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8/run',
          method: 'POST',
        },
      ],
    }),
)

export type LinksRunRuleLink = z.infer<typeof LinksRunRuleLinkSchema>

export const LinksRunRulesLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/run',
          method: 'POST',
        },
      ],
    }),
)

export type LinksRunRulesLink = z.infer<typeof LinksRunRulesLinkSchema>

export const LinksSaveReportFilterLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/8f95eb1a-3691-4750-950d-a13c4a8a9bcc/reports/filters/{reportFilterId}',
          method: 'PUT',
          parameters: [{ in: 'path', name: 'reportFilterId', type: 'string' }],
          templated: 'true',
        },
      ],
    }),
)

export type LinksSaveReportFilterLink = z.infer<typeof LinksSaveReportFilterLinkSchema>

export const LinksSetMerchantOrderInfoLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/setMerchantOrderInfo',
          method: 'POST',
          parameters: {
            request: { in: 'body', schema: 'setMerchantOrderInfoRequest', type: 'object' },
          },
        },
      ],
    }),
)

export type LinksSetMerchantOrderInfoLink = z.infer<typeof LinksSetMerchantOrderInfoLinkSchema>

export const LinksSetMerchantOrderInfoListLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/marketplaces/orders/setMerchantOrderInfos',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'setMerchantOrderInfoRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
)

export type LinksSetMerchantOrderInfoListLink = z.infer<
  typeof LinksSetMerchantOrderInfoListLinkSchema
>

export const LinksSetMerchantOrderInfoListV3LinkSchema = z.intersection(
  Link3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/orders/v3/setMerchantOrderInfos',
          method: 'POST',
          parameters: {
            request: {
              in: 'body',
              required: true,
              schema: 'setMerchantOrderInfoRequest',
              type: 'object',
            },
          },
        },
      ],
    }),
)

export type LinksSetMerchantOrderInfoListV3Link = z.infer<
  typeof LinksSetMerchantOrderInfoListV3LinkSchema
>

export const LinksSetMerchantOrderInfoV3LinkSchema = z.intersection(
  Link3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/orders/v3/Amazon/1001/00000000000000000000000000000000000000000000000/setMerchantOrderInfo',
          method: 'POST',
          parameters: {
            request: { in: 'body', schema: 'setMerchantOrderInfoRequest', type: 'object' },
          },
        },
      ],
    }),
)

export type LinksSetMerchantOrderInfoV3Link = z.infer<typeof LinksSetMerchantOrderInfoV3LinkSchema>

export const LinksUpdateRuleLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/analytics/10af9486-e28e-47ab-b045-e13e4acd55c3/rules/c38006b4-29d0-4b8a-978b-701a0b12d5a8',
          method: 'PATCH',
          parameters: {
            request: {
              in: 'body',
              schema: 'updateRuleRequest',
              type: 'object',
              value: {
                'endUtcDate"': '2016-08-29T09:12:33.001Z',
                ruleName: 'My Rule Renamed',
                startUtcDate: '2016-08-29T09:12:33.001Z',
              },
            },
          },
        },
      ],
    }),
)

export type LinksUpdateRuleLink = z.infer<typeof LinksUpdateRuleLinkSchema>

export const LinksCreateStoreLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z.any().meta({ examples: [{ href: '/v2/user/customer/stores', method: 'POST' }] }),
)

export type LinksCreateStoreLink = z.infer<typeof LinksCreateStoreLinkSchema>

export const LinksDeleteStoreLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        { href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6', method: 'DELETE' },
      ],
    }),
)

export type LinksDeleteStoreLink = z.infer<typeof LinksDeleteStoreLinkSchema>

export const LinksDeleteStoreShareLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/stores/51afae05-277e-4902-8b17-5a811a23a2c6/shares/277596c1-a5a9-4cce-9f34-b5906451a98f',
          method: 'DELETE',
        },
      ],
    }),
)

export type LinksDeleteStoreShareLink = z.infer<typeof LinksDeleteStoreShareLinkSchema>

export const LinksGetStoreLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        { href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6', method: 'GET' },
      ],
    }),
)

export type LinksGetStoreLink = z.infer<typeof LinksGetStoreLinkSchema>

export const LinksGetStoreSharesLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6/shares',
          method: 'GET',
        },
      ],
    }),
)

export type LinksGetStoreSharesLink = z.infer<typeof LinksGetStoreSharesLinkSchema>

export const LinksSaveStoreAlertsLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6/alerts',
          method: 'POST',
        },
      ],
    }),
)

export type LinksSaveStoreAlertsLink = z.infer<typeof LinksSaveStoreAlertsLinkSchema>

export const LinksShareStoreLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        {
          href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6/shares',
          method: 'POST',
          parameters: { email: { in: 'body', required: true, type: 'string' } },
        },
      ],
    }),
)

export type LinksShareStoreLink = z.infer<typeof LinksShareStoreLinkSchema>

export const LinksUpdateStoreLinkSchema = z.intersection(
  BeezUPCommonLink3Schema,
  z
    .any()
    .meta({
      examples: [
        { href: '/v2/user/customer/stores/51afae05-277e-4902-8b17-5a811a23a2c6', method: 'PATCH' },
      ],
    }),
)

export type LinksUpdateStoreLink = z.infer<typeof LinksUpdateStoreLinkSchema>

export const ListOfValueItemSchema = z
  .object({
    codeIdentifier: z.string().meta({ examples: ['FRA'] }),
    intIdentifier: z.int32().meta({ examples: ['1'] }),
    position: z
      .int32()
      .meta({ examples: ['1'] })
      .exactOptional(),
    translationText: z
      .string()
      .meta({ examples: ['France'] })
      .exactOptional(),
  })
  .meta({ description: 'This object is used by LOV apis' })

export type ListOfValueItem = z.infer<typeof ListOfValueItemSchema>

export const LoginRequestSchema = z.object({
  login: BeezUPCommonEmailSchema,
  password: z.string().meta({ description: 'Your password', examples: ['I@mW0nder$Full'] }),
})

export type LoginRequest = z.infer<typeof LoginRequestSchema>

export const MapBeezUPColumnRequestSchema = z.object({
  beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
})

export type MapBeezUPColumnRequest = z.infer<typeof MapBeezUPColumnRequestSchema>

export const MarginTypeSchema = z
  .enum(['Tracker', 'Global'])
  .default('Tracker')
  .meta({ examples: ['Global'] })

export type MarginType = z.infer<typeof MarginTypeSchema>

export const PublicationStrategyKindSchema = z
  .enum(['Delta', 'Full'])
  .default('Delta')
  .meta({
    description:
      'Define the publication strategy kind, for that you have 2 choices \n* Delta - This is the recommanded publication strategy kind, this strategy will push to the marketplace only the difference between your catalog and the previous published feeds done by BeezUP. \n* Full - If you want to force the publication of all your catalog feeds to the marketplace. \n      !WARNING! Depending to the marketplace this operation will purge the existing offers on the marketplace that are not in the catalog or unknown from the publication feed referential.\n',
  })

export type PublicationStrategyKind = z.infer<typeof PublicationStrategyKindSchema>

export const PublicationStrategySchema = z.string().meta({ description: 'The Publication Type' })

export type PublicationStrategy = z.infer<typeof PublicationStrategySchema>

export const MarketplaceChannelCatalogPublicationOptionSchema = z.object({
  feedType: FeedTypeSchema,
  kind: PublicationStrategyKindSchema,
  link: LinksPublishCatalogToMarketplaceLinkSchema,
  strategy: PublicationStrategySchema,
  withUnpublish: z.boolean(),
})

export type MarketplaceChannelCatalogPublicationOption = z.infer<
  typeof MarketplaceChannelCatalogPublicationOptionSchema
>

export const MarketplaceChannelCatalogLinksSchema = z
  .object({
    properties: LinksGetChannelCatalogMarketplacePropertiesLinkSchema,
    publications: LinksGetPublicationsLinkSchema.exactOptional(),
    publishOptions: z.array(MarketplaceChannelCatalogPublicationOptionSchema).exactOptional(),
    settings: LinksGetChannelCatalogMarketplaceSettingsLinkSchema,
  })
  .meta({
    description:
      'Indicate the actions you can do on a channel catalog. If the settings are valid, you will be able to access to the publication history.',
  })

export type MarketplaceChannelCatalogLinks = z.infer<typeof MarketplaceChannelCatalogLinksSchema>

export const MarketplaceChannelCatalogLovLinksSchema = z
  .object({
    cancelationReasonCodeLOV: BeezUPCommonLOVLink3Schema.exactOptional(),
    carrierCodeLOV: BeezUPCommonLOVLink3Schema.exactOptional(),
    marketplaceStorePropertyGroupLOV: BeezUPCommonLOVLink3Schema.exactOptional(),
    marketplaceStorePropertyLOV: BeezUPCommonLOVLink3Schema.exactOptional(),
    refundReasonCodeLOV: BeezUPCommonLOVLink3Schema.exactOptional(),
    shippingMethodLOV: BeezUPCommonLOVLink3Schema.exactOptional(),
  })
  .meta({ description: 'Indicates the List Of Values related to the marketplace' })

export type MarketplaceChannelCatalogLovLinks = z.infer<
  typeof MarketplaceChannelCatalogLovLinksSchema
>

export const MarketplaceChannelCatalogSchema = z
  .object({
    apiSettingsStatus: BeezUPCommonApiSettingsStatusSchema,
    beezUPChannelCatalogId: BeezUPCommonChannelCatalogIdSchema,
    beezUPChannelId: BeezUPCommonChannelIdSchema,
    beezUPMarketplaceName: z
      .any()
      .meta({ description: 'The marketplace name', examples: ['ebay FRA'] }),
    beezUPStoreId: BeezUPCommonStoreIdSchema,
    beezUPStoreName: z.string().meta({ description: 'The store name', examples: ['My Store 1'] }),
    enabled: z
      .boolean()
      .meta({ description: 'The enabled status of the Channel Catalog', examples: ['true'] }),
    links: MarketplaceChannelCatalogLinksSchema,
    lovLinks: MarketplaceChannelCatalogLovLinksSchema,
    marketplaceAccountId: BeezUPCommonMarketplaceAccountIdSchema.exactOptional(),
    marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
    marketplaceIsoCountryCodeAlpha2: z
      .string()
      .meta({
        description:
          'The marketplace country iso code alpha 2 (see http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Decoding_table for more details)',
        examples: ['FR'],
      }),
    marketplaceMarketPlaceId: z
      .string()
      .meta({ description: 'The marketplace identifier in the marketplace', examples: ['71'] }),
    marketplaceMerchantIdentifiers: z
      .record(z.string(), z.string())
      .meta({
        description: 'The marketplace merchant identifier list',
        examples: [{ Ebay_PayPalEmailAddress: 'yourEbayId@paypal.com' }],
      })
      .exactOptional(),
    marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
  })
  .meta({
    description:
      'This object indicates you the association between a channel catalog and a marketplace. The account identifier will be automatically defined based on your marketplace merchant identfier.',
  })

export type MarketplaceChannelCatalog = z.infer<typeof MarketplaceChannelCatalogSchema>

export const MarketplaceChannelCatalogListLinksSchema = z.object({
  self: LinksGetMarketplaceChannelCatalogsLinkSchema,
})

export type MarketplaceChannelCatalogListLinks = z.infer<
  typeof MarketplaceChannelCatalogListLinksSchema
>

export const MarketplaceChannelCatalogListSchema = z
  .object({
    links: MarketplaceChannelCatalogListLinksSchema,
    marketplaceChannelCatalogs: z
      .array(MarketplaceChannelCatalogSchema)
      .meta({ description: 'The list of marketplace channel catalog' }),
  })
  .meta({ description: 'The marketplace channel catalog list' })

export type MarketplaceChannelCatalogList = z.infer<typeof MarketplaceChannelCatalogListSchema>

export const MarketplaceOrderStatusSchema = z
  .string()
  .meta({ description: 'The marketplace order state', examples: ['In_progress_3'] })

export type MarketplaceOrderStatus = z.infer<typeof MarketplaceOrderStatusSchema>

export const MessageIdSchema = z
  .string()
  .meta({
    description: "The message identifier. It's a guid.",
    examples: ['b0d3faea-f881-439f-ba92-02b1168511ea'],
  })

export type MessageId = z.infer<typeof MessageIdSchema>

export const OMReadyMarketplaceBusinessCodeResponseSchema = z.array(ListOfValueItemSchema)

export type OMReadyMarketplaceBusinessCodeResponse = z.infer<
  typeof OMReadyMarketplaceBusinessCodeResponseSchema
>

export const PreviousFixPeriodInvoiceProrataInfoSchema = z
  .object({
    amountAfterTax: z
      .number()
      .meta({ description: 'The amout after tax of the previous invoice', examples: ['101.42'] })
      .exactOptional(),
    amountToBePaid: z
      .number()
      .meta({ description: 'The amount to be payed of the previous invoice', examples: ['0.0'] })
      .exactOptional(),
    computedProrataToBeDeducted: z
      .number()
      .meta({ description: 'The prorata amount', examples: ['194.66'] })
      .exactOptional(),
    contractId: z
      .guid()
      .meta({
        description: 'The contract id related to the previous invoice',
        examples: ['8a7fbdec-9e71-472e-9974-27d5c1d57cf8'],
      })
      .exactOptional(),
    fixedPeriodEndDate: z.iso
      .date()
      .meta({
        description: 'The fixed end period of the previous invoice',
        examples: ['2017-05-01'],
      })
      .exactOptional(),
    fixedPeriodStartDate: z.iso
      .date()
      .meta({
        description: 'The fixed start period of the previous invoice',
        examples: ['2017-04-01'],
      })
      .exactOptional(),
    invoiceNumber: z
      .string()
      .meta({ description: 'The previous invoice number', examples: ['B1234'] })
      .exactOptional(),
  })
  .meta({ description: 'Describe the prorata info based on your previous invoice' })

export type PreviousFixPeriodInvoiceProrataInfo = z.infer<
  typeof PreviousFixPeriodInvoiceProrataInfoSchema
>

export const OfferContentSchema = z.object({
  contractBillingPeriodInfo: ContractBillingPeriodInfoSchema,
  contractBonusInfo: ContractBonusInfoSchema,
  contractClickInfo: ContractClickInfoSchema,
  contractCommitmentInfo: ContractCommitmentInfoSchema,
  contractDiscountInfo: ContractDiscountInfoSchema,
  contractMoneyInfo: ContractMoneyInfoSchema,
  contractStoreInfo: ContractStoreInfoSchema,
  contractTerminationReason: ContractTerminationReasonSchema.exactOptional(),
  contractTerminationReasonType: ContractTerminationReasonTypeSchema.exactOptional(),
  notifyVatExemption: z
    .boolean()
    .meta({
      description: 'Internal usage: Indicates if we have to notify you about VAT exemption.',
      examples: ['true'],
    }),
  previousFixPeriodInvoiceProrataInfo: PreviousFixPeriodInvoiceProrataInfoSchema,
})

export type OfferContent = z.infer<typeof OfferContentSchema>

export const OfferLinksSchema = z
  .object({ createContract: LinksCreateContractLinkSchema.exactOptional() })
  .meta({ description: 'The different actions you can make on this offer' })

export type OfferLinks = z.infer<typeof OfferLinksSchema>

export const OfferSchema = z.object({
  content: OfferContentSchema.exactOptional(),
  info: BeezUPCommonInfoSummariesSchema.exactOptional(),
  links: OfferLinksSchema.exactOptional(),
})

export type Offer = z.infer<typeof OfferSchema>

export const OfferFunctionalitySchema = z.object({
  functionalityCode: z
    .string()
    .meta({ description: 'The functionality code', examples: ['MARKETMANA'] }),
  maxValueInteger: z
    .int32()
    .meta({
      description: 'The max value in integer for this feature in this offer',
      examples: ['4'],
    })
    .exactOptional(),
  text: z
    .string()
    .meta({
      description: 'A description text of this feature',
      examples: ['Marketplace management'],
    })
    .exactOptional(),
  unlimited: z
    .boolean()
    .meta({ description: 'Is this feature is unlimited for this offer?', examples: ['false'] }),
})

export type OfferFunctionality = z.infer<typeof OfferFunctionalitySchema>

export const PerformanceIndicatorFormulaParameterTypeSchema = z
  .enum([
    'Cost',
    'TotalSales',
    'Margin',
    'TotalSalesMinusCost',
    'MarginMinusCost',
    'OrderCount',
    'ClickCount',
    'SoldProductCount',
    'One',
  ])
  .meta({
    description: 'Indicate on which indicator or value you want to make your formula',
    examples: ['Cost'],
  })

export type PerformanceIndicatorFormulaParameterType = z.infer<
  typeof PerformanceIndicatorFormulaParameterTypeSchema
>

export const PerformanceIndicatorFormulaOperatorNameSchema = z
  .enum(['Multiply', 'Divide'])
  .meta({ examples: ['Multiply'] })

export type PerformanceIndicatorFormulaOperatorName = z.infer<
  typeof PerformanceIndicatorFormulaOperatorNameSchema
>

export const PerformanceIndicatorFormulaSchema = z
  .object({
    firstParameter: PerformanceIndicatorFormulaParameterTypeSchema.exactOptional(),
    operatorName: PerformanceIndicatorFormulaOperatorNameSchema.exactOptional(),
    secondParameter: PerformanceIndicatorFormulaParameterTypeSchema.exactOptional(),
    thirdParameter: z
      .int()
      .default(100)
      .meta({
        description: 'Indicate the value of the third parameter of your formula',
        examples: ['100'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'The KPI formula',
    examples: [
      {
        firstParameter: 'Cost',
        operatorName: 'Multiply',
        secondParamter: 'ROI',
        thirdParameter: '100',
      },
    ],
  })

export type PerformanceIndicatorFormula = z.infer<typeof PerformanceIndicatorFormulaSchema>

export const ReportAdvancedFiltersSchema = z.object({
  globalMarginPercent: z
    .int()
    .min(0)
    .max(100)
    .meta({
      description: "If the margin type is 'Global', indicate the percentage of sale price.",
      examples: ['10'],
    })
    .exactOptional(),
  linkClickToOrderMaxDay: z
    .int()
    .min(0)
    .max(180)
    .default(30)
    .meta({
      description:
        'If the linkOrderType is OnClickDate, indicate the max day to search the click from the order',
      examples: ['5'],
    })
    .exactOptional(),
  linkClickToOrderType: LinkClickToOrderTypeSchema,
  marginType: MarginTypeSchema,
  onlyDirectSales: z
    .boolean()
    .default(false)
    .meta({
      description:
        'If true, you will get only direct sales. Otherwise the indirect sales will be included.',
      examples: ['true'],
    }),
  onlyPaymentValidatedOrders: z
    .boolean()
    .default(false)
    .meta({
      description:
        'If true, you will get the only the orders with payment validated. Otherwise, you will get all orders validated or not.',
      examples: ['true'],
    }),
  performanceIndicatorFormula: PerformanceIndicatorFormulaSchema,
})

export type ReportAdvancedFilters = z.infer<typeof ReportAdvancedFiltersSchema>

export const PerformanceIndicatorFilterOperatorNameSchema = z
  .string()
  .meta({
    description: 'Indicates the operator you want to apply on this indicator',
    examples: ['Equals'],
  })

export type PerformanceIndicatorFilterOperatorName = z.infer<
  typeof PerformanceIndicatorFilterOperatorNameSchema
>

export const PerformanceIndicatorTypeSchema = z
  .enum([
    'ClickCount',
    'Cost',
    'OrderCount',
    'ProductCount',
    'SoldProductCount',
    'DisabledProductCount',
    'EnabledProductCount',
    'TotalSales',
    'Margin',
    'ROI',
    'PerformanceIndicator',
  ])
  .meta({
    description: 'Indicate on which indicator or value you want to make your formula',
    examples: ['Cost'],
  })

export type PerformanceIndicatorType = z.infer<typeof PerformanceIndicatorTypeSchema>

export const PerformanceIndicatorFilterSchema = z.object({
  operatorName: PerformanceIndicatorFilterOperatorNameSchema,
  performanceIndicator: PerformanceIndicatorTypeSchema,
  value: z
    .number()
    .meta({
      description: 'Indicates the filter value to apply on this indicator',
      examples: ['10.42'],
    }),
})

export type PerformanceIndicatorFilter = z.infer<typeof PerformanceIndicatorFilterSchema>

export const ReportFilterPeriodTypeSchema = z
  .enum([
    'Custom',
    'Yesterday',
    'Last7Days',
    'LastWeek',
    'ThisMonth',
    'Last30Days',
    'LastMonth',
    'Last60Days',
    'Last90Days',
    'Last3Months',
  ])
  .meta({ description: 'Indicates the period type we want use for the report filter' })

export type ReportFilterPeriodType = z.infer<typeof ReportFilterPeriodTypeSchema>

export const ReportFilterCommonParametersSchema = z
  .object({
    advancedFilters: ReportAdvancedFiltersSchema,
    beginPeriodUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "The begin date period you want to get the report. It's required only in case of custom period type !",
        examples: ['2006-11-20T00:00:00Z'],
      })
      .exactOptional(),
    categoryFilter: BeezUPCommonCatalogCategoryFilterSchema.exactOptional(),
    channelId: BeezUPCommonChannelIdSchema.exactOptional(),
    endPeriodUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "The end date period you want to get the report. It's required only in case of custom period type !",
        examples: ['2006-12-20T00:00:00Z'],
      })
      .exactOptional(),
    performanceIndicatorFilters: z
      .array(PerformanceIndicatorFilterSchema)
      .meta({ examples: [[{ indicator: 'Cost', operatorName: 'Equals', value: '10' }]] })
      .exactOptional(),
    periodType: ReportFilterPeriodTypeSchema,
  })
  .meta({ description: 'Contains common filter parameters' })

export type ReportFilterCommonParameters = z.infer<typeof ReportFilterCommonParametersSchema>

export const OrderByDirectionSchema = z
  .enum(['Ascending', 'Descending'])
  .meta({ description: 'Indicate which direction to order results by', examples: ['Ascending'] })

export type OrderByDirection = z.infer<typeof OrderByDirectionSchema>

export const OrderedReportFilterCommonParametersSchema = z
  .intersection(
    ReportFilterCommonParametersSchema,
    z.object({
      orderBy: PerformanceIndicatorTypeSchema.exactOptional(),
      orderByDirection: OrderByDirectionSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Contains common filter parameters with Order By functionnality' })

export type OrderedReportFilterCommonParameters = z.infer<
  typeof OrderedReportFilterCommonParametersSchema
>

export const ProductColumnsToDisplaySchema = z
  .array(BeezUPCommonCatalogColumnIdSchema)
  .min(0)
  .max(1)
  .meta({ examples: [['4b460e31-3d1f-4117-922d-b159a64ec1d2']] })

export type ProductColumnsToDisplay = z.infer<typeof ProductColumnsToDisplaySchema>

export const ProductStateFilterSchema = z
  .enum(['All', 'Enabled', 'Disabled'])
  .default('All')
  .meta({ description: 'You can filter on the product state.', examples: ['All'] })

export type ProductStateFilter = z.infer<typeof ProductStateFilterSchema>

export const ReportTypeSchema = z
  .enum(['ByChannel', 'ByCategory', 'ByProduct', 'ByDay'])
  .meta({ description: 'The report type', examples: ['ByProduct'] })

export type ReportType = z.infer<typeof ReportTypeSchema>

export const OptimiseAllRequestSchema = z.intersection(
  OrderedReportFilterCommonParametersSchema,
  z
    .looseObject({
      analyticsProductColumnFilters: AnalyticsProductColumnFiltersSchema.exactOptional(),
      productColumnsToDisplay: ProductColumnsToDisplaySchema.exactOptional(),
      productState: ProductStateFilterSchema.exactOptional(),
      reportType: ReportTypeSchema,
    })
    .refine((val) =>
      ['beginPeriodUtcDate', 'endPeriodUtcDate', 'advancedFilters'].every((key) => key in val),
    ),
)

export type OptimiseAllRequest = z.infer<typeof OptimiseAllRequestSchema>

export const PaginationRequestParametersSchema = z.object({
  pageNumber: BeezUPCommonPageNumberSchema.exactOptional(),
  pageSize: BeezUPCommonPageSizeSchema.exactOptional(),
})

export type PaginationRequestParameters = z.infer<typeof PaginationRequestParametersSchema>

export const OptimiseRequestSchema = z.intersection(
  OptimiseAllRequestSchema,
  PaginationRequestParametersSchema,
)

export type OptimiseRequest = z.infer<typeof OptimiseRequestSchema>

export const OrderHeaderLinksSchema = z.object({ self: LinksGetOrderLinkSchema })

export type OrderHeaderLinks = z.infer<typeof OrderHeaderLinksSchema>

export const OrderMerchantECommerceSoftwareNameSchema = z
  .string()
  .meta({ description: 'The e-commerce software name of the merchant', examples: ['Prestashop'] })

export type OrderMerchantECommerceSoftwareName = z.infer<
  typeof OrderMerchantECommerceSoftwareNameSchema
>

export const OrderMerchantECommerceSoftwareVersionSchema = z
  .string()
  .meta({ description: 'The e-commece software version of the merchant', examples: ['123.0.1'] })

export type OrderMerchantECommerceSoftwareVersion = z.infer<
  typeof OrderMerchantECommerceSoftwareVersionSchema
>

export const ProcessingSchema = z
  .boolean()
  .meta({
    description:
      'If true, there is currently a harvest or an order change in progress. Otherwise false.',
    examples: ['false'],
  })

export type Processing = z.infer<typeof ProcessingSchema>

export const OrderHeaderSchema = z
  .object({
    accountId: AccountIdSchema,
    beezUPOrderId: BeezUPOrderIdSchema,
    beezUPOrderUrl: BeezUPCommonHttpUrlSchema.exactOptional(),
    etag: EtagSchema,
    links: OrderHeaderLinksSchema,
    marketplaceBusinessCode: BeezUPCommonMarketplaceBusinessCodeSchema,
    marketplaceTechnicalCode: BeezUPCommonMarketplaceTechnicalCodeSchema,
    order_Buyer_Name: OrderBuyerNameSchema.exactOptional(),
    order_CurrencyCode: BeezUPCommonCurrencyCodeSchema.exactOptional(),
    order_Invoice_Number: z
      .string()
      .meta({ description: 'The order invoice number' })
      .exactOptional(),
    order_Invoice_Uri: z.string().meta({ description: 'The order invoice URI' }).exactOptional(),
    order_LastModificationUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The last modification UTC date done by BeezUP of this order',
        examples: ['2017-04-16T10:30:23Z'],
      }),
    order_MarketplaceLastModificationUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The last modification UTC date done by the marketplace on this order',
        examples: ['2017-04-16T10:25:23Z'],
      }),
    order_MarketplaceOrderId: MarketplaceOrderIdSchema,
    order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema.exactOptional(),
    order_MerchantECommerceSoftwareVersion:
      OrderMerchantECommerceSoftwareVersionSchema.exactOptional(),
    order_MerchantOrderId: OrderMerchantOrderIdSchema.exactOptional(),
    order_PurchaseUtcDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The purchase date of this order', examples: ['2017-03-31T21:30:23Z'] }),
    order_Status_BeezUPOrderStatus: BeezUPOrderStatusSchema,
    order_Status_MarketplaceOrderStatus: MarketplaceOrderStatusSchema.exactOptional(),
    order_TotalPrice: z
      .number()
      .meta({
        description:
          'The total price of this order (corresponding to the amount paid by the customer)',
        examples: ['101.42'],
      })
      .exactOptional(),
    processing: ProcessingSchema,
  })
  .meta({
    description:
      'Describe the basic information related to an order. All properties with the prefix order_ are translated in the list of values /user/lov/OrderMetaInfoOrderDetails',
  })

export type OrderHeader = z.infer<typeof OrderHeaderSchema>

export const OrderLinksSchema = z.intersection(
  OrderHeaderLinksSchema,
  z
    .looseObject({
      clearMerchantInfo: LinksClearMerchantOrderInfoLinkSchema,
      harvest: LinksHarvestOrderLinkSchema,
      history: LinksGetOrderHistoryLinkSchema,
      setMerchantInfo: LinksSetMerchantOrderInfoLinkSchema,
    })
    .refine((val) => ['self'].every((key) => key in val)),
)

export type OrderLinks = z.infer<typeof OrderLinksSchema>

export const OrderItemSchema = z
  .object({
    beezUPOrderItemId: z
      .string()
      .meta({ description: 'The BeezUP identifier of the order Item', examples: ['1'] }),
    orderItem_BeezUPStoreId: z
      .string()
      .meta({
        description:
          'The store id in the beezup system related to the order item. This property will help you to match the order to the inventory system.',
        examples: ['00000000-cceb-4c20-b2c9-000000000000'],
      })
      .exactOptional(),
    orderItem_Condition: z
      .string()
      .meta({ description: 'The merchant product condition of the order item', examples: ['New'] })
      .exactOptional(),
    orderItem_ImageUrl: z
      .string()
      .meta({
        description: 'The URL of the image of the order item',
        examples: ['http://blabla.com//das6-45.jpg'],
      })
      .exactOptional(),
    orderItem_ItemPrice: z
      .number()
      .meta({ description: 'The price of the order item', examples: ['6.86'] })
      .exactOptional(),
    orderItem_ItemTax: z
      .number()
      .meta({ description: 'The tax of the order item', examples: ['0.0'] })
      .exactOptional(),
    orderItem_MarketPlaceProductId: z
      .string()
      .meta({ description: 'The marketplace product identifier of the order item', examples: [''] })
      .exactOptional(),
    orderItem_MarketplaceImageUri: z
      .string()
      .meta({
        description: 'The marketplace image uri',
        examples: ['http://beezupblob.com/marketplaceImg.jpg'],
      })
      .exactOptional(),
    orderItem_MarketplaceProductUri: z
      .string()
      .meta({
        description: 'The merchant product uri of the order item',
        examples: ['http://beezupblob.com/productLink.xml'],
      })
      .exactOptional(),
    orderItem_MerchantImportedProductId: z
      .string()
      .meta({
        description:
          'The product id indicated in the catalog importation in BeezUP system for this order item. This property will help you to match the order to the inventory system.',
        examples: ['73267'],
      })
      .exactOptional(),
    orderItem_MerchantImportedProductIdColumnName: z
      .string()
      .meta({
        description:
          'The column name for the product id indicated in the catalog importation in BeezUP system related to this order item. This property will help you to match the order to the inventory system.',
        examples: ['reference'],
      })
      .exactOptional(),
    orderItem_MerchantImportedProductUrl: z
      .string()
      .meta({
        description:
          'The product url indicated in the catalog importation in BeezUP system related to this order item',
        examples: ['http://blabla.com/my-folder/73267.html'],
      })
      .exactOptional(),
    orderItem_MerchantProductId: z
      .string()
      .meta({
        description: 'The merchant product id of the order item',
        examples: ['BlaLdas6-4.5'],
      })
      .exactOptional(),
    orderItem_MerchantProductIdColumnName: z
      .string()
      .meta({
        description:
          'The column name indicate in the mapping for the product id related to the order item',
        examples: ['reference_produit'],
      })
      .exactOptional(),
    orderItem_OrderItemType: z
      .string()
      .meta({ description: 'The order item type of the order item', examples: ['Product'] }),
    orderItem_Quantity: z
      .number()
      .meta({ description: 'The quantity of the order item', examples: ['1.0'] })
      .exactOptional(),
    orderItem_Shipping_Price: z
      .number()
      .meta({ description: 'The shipping price of the order item', examples: ['0.0'] })
      .exactOptional(),
    orderItem_Title: z
      .string()
      .meta({
        description: 'The title of the order item',
        examples: ['bLA acide-plomb 6v-4.5ah 70x48x106mm'],
      })
      .exactOptional(),
    orderItem_TotalPrice: z
      .number()
      .meta({ description: 'The total price of the order item', examples: ['6.86'] })
      .exactOptional(),
    orderItem_gtin: z
      .string()
      .meta({ description: 'The order item gtin', examples: ['gtin_sample'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Describe an order item. All properties with the prefix orderItem_ are translated in the list of values /user/lov/OrderMetaInfoOrderItems',
  })

export type OrderItem = z.infer<typeof OrderItemSchema>

export const OrderTransitionLinksSchema = z.array(LinksChangeOrderLinkSchema).meta({
  description: 'Contains the authorized change actions for an order',
  examples: [
    [
      {
        href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/ShipOrder',
        method: 'POST',
        parameters: {
          'If-Match': {
            in: 'header',
            required: true,
            type: 'string',
            value: '"ca071a4580129f932a03971968ffef69"',
          },
          request: {
            in: 'body',
            properties: {
              order_Shipping_CarrierName: {
                lovLink: { href: '/v2/user/PriceMinisterCarrierName' },
                lovRequired: 'true',
                required: true,
                type: 'string',
              },
              order_Shipping_FulfillmentDate: { required: true, type: 'date-time' },
              order_Shipping_Method: {
                lovLink: { href: '/v2/user/ShippingMethod_PriceMinister' },
                lovRequired: 'false',
                required: true,
                type: 'string',
              },
              order_Shipping_ShipperTrackingNumber: { required: true, type: 'string' },
            },
            schema: 'changeOrderRequest',
            type: 'object',
          },
          testMode: { in: 'query', required: false, type: 'boolean', value: 'false' },
          userName: { in: 'query', required: true, type: 'string' },
        },
        rel: 'ShipOrder',
        templated: 'true',
      },
      {
        href: '/v2/user/marketplaces/orders/Amazon/1001/00000000000000000000000000000000000000000000000/CancelOrder',
        method: 'POST',
        parameters: {
          'If-Match': {
            in: 'header',
            required: true,
            type: 'string',
            value: '"ca071a4580129f932a03971968ffef69"',
          },
          request: {
            in: 'body',
            properties: { order_Cancel_Reason: { required: true, type: 'string' } },
            schema: 'changeOrderRequest',
            type: 'object',
          },
          testMode: { in: 'query', required: false, type: 'boolean', value: 'false' },
          userName: { in: 'query', required: true, type: 'string' },
        },
        rel: 'CancelOrder',
        templated: 'true',
      },
    ],
  ],
})

export type OrderTransitionLinks = z.infer<typeof OrderTransitionLinksSchema>

export const OrderSchema = z.intersection(
  OrderHeaderSchema,
  z
    .looseObject({
      links: OrderLinksSchema,
      orderItems: z.array(OrderItemSchema),
      order_Buyer_AddressCity: z
        .string()
        .meta({ description: 'The Buyer address city of this order', examples: ['Marseille'] })
        .exactOptional(),
      order_Buyer_AddressCountryIsoCodeAlpha2: z
        .string()
        .meta({
          description:
            'The Buyer address country iso code alpha 2 (see http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#/decoding_table for more details)',
          examples: ['FR'],
        })
        .exactOptional(),
      order_Buyer_AddressCountryName: z
        .string()
        .meta({ description: 'The Buyer address country name', examples: ['France'] })
        .exactOptional(),
      order_Buyer_AddressLine1: z
        .string()
        .meta({ description: 'The Buyer address line 1 of this order', examples: ['5 rue amélie'] })
        .exactOptional(),
      order_Buyer_AddressLine2: z
        .string()
        .meta({ description: 'The Buyer address line 2 of this order', examples: ['BDR'] })
        .exactOptional(),
      order_Buyer_AddressLine3: z
        .string()
        .meta({ description: 'The Buyer address line 3 of this order', examples: ['RDC'] })
        .exactOptional(),
      order_Buyer_AddressPostalCode: z
        .string()
        .meta({ description: 'The Buyer address postal code of this order', examples: ['13014'] })
        .exactOptional(),
      order_Buyer_AddressStateOrRegion: z
        .string()
        .meta({ description: 'The Buyer address state or region of this order', examples: ['BDR'] })
        .exactOptional(),
      order_Buyer_Civility: z
        .string()
        .meta({ description: 'The buyer civility for this order', examples: ['Marseille'] })
        .exactOptional(),
      order_Buyer_CompanyName: z
        .string()
        .meta({ description: 'The buyer company name for this order', examples: ['Marsillia'] })
        .exactOptional(),
      order_Buyer_Email: z
        .string()
        .meta({
          description: 'The email of the buyer for this order',
          examples: ['client_000000@manomano.fr'],
        })
        .exactOptional(),
      order_Buyer_FirstName: z
        .string()
        .meta({ description: 'Order Buyer first name', examples: ['Monroe'] })
        .exactOptional(),
      order_Buyer_Identifier: z
        .string()
        .meta({ description: 'The buyer identifier for this order', examples: ['1234567890'] })
        .exactOptional(),
      order_Buyer_LastName: z
        .string()
        .meta({ description: 'Order Buyer last name', examples: ['Monroe'] })
        .exactOptional(),
      order_Buyer_MobilePhone: z
        .string()
        .meta({
          description: 'The mobile phone number of the buyer for this order',
          examples: ['+33000000042'],
        })
        .exactOptional(),
      order_Buyer_Phone: z
        .string()
        .meta({
          description: 'The phone number of the buyer for this order',
          examples: ['+33000000101'],
        })
        .exactOptional(),
      order_Comment: z
        .string()
        .meta({
          description: 'The comment associated to this order',
          examples: ['This is a comment'],
        })
        .exactOptional(),
      order_FulfilledBy: z.string().meta({ description: 'The order FulfilledBy' }).exactOptional(),
      order_IsBusiness: z.boolean().meta({ description: 'The order IsBusiness' }).exactOptional(),
      order_IsPrime: z
        .boolean()
        .meta({
          description: 'Indicates if the order is considered as Prime (only on Amazon)',
          examples: ['true'],
        })
        .exactOptional(),
      order_MarketPlaceChannel: z
        .string()
        .meta({
          description: 'Useful to identify the origin of the order. For example in Amazon.',
          examples: ['Amazon France'],
        })
        .exactOptional(),
      order_OrderItemsSourceUri: z
        .url()
        .meta({
          description:
            'Technical information: The url to the source of this order items. We received this information from the marketplace.\n',
          examples: ['http://beezupblob.com/orderItems.xml'],
        })
        .exactOptional(),
      order_OrderSourceUri: z
        .url()
        .meta({
          description:
            'Technical information: The url to the source of this order. We received this information from the marketplace.\n',
          examples: ['http://beezupblob.com/order.xml'],
        })
        .exactOptional(),
      order_PayingUtcDate: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The UTC date of the payment of this order',
          examples: ['2017-04-01T13:22:01Z'],
        })
        .exactOptional(),
      order_PaymentMethod: z
        .string()
        .meta({ description: 'The payment method of this order', examples: ['1 / 1X'] })
        .exactOptional(),
      order_Shipping_AddressCity: z
        .string()
        .meta({ description: 'The shipping address city of this order', examples: ['Marseille'] })
        .exactOptional(),
      order_Shipping_AddressCountryIsoCodeAlpha2: z
        .string()
        .meta({
          description:
            'The shipping address country iso code alpha 2 (see http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#/decoding_table for more details)',
          examples: ['FR'],
        })
        .exactOptional(),
      order_Shipping_AddressCountryName: z
        .string()
        .meta({ description: 'The shipping address country name', examples: ['France'] })
        .exactOptional(),
      order_Shipping_AddressLine1: z
        .string()
        .meta({
          description: 'The shipping address line 1 of this order',
          examples: ['5 rue amélie'],
        })
        .exactOptional(),
      order_Shipping_AddressLine2: z
        .string()
        .meta({ description: 'The shipping address line 2 of this order', examples: ['BDR'] })
        .exactOptional(),
      order_Shipping_AddressLine3: z
        .string()
        .meta({ description: 'The shipping address line 3 of this order', examples: ['RDC'] })
        .exactOptional(),
      order_Shipping_AddressName: z
        .string()
        .meta({
          description: 'The name of the person in the shipping address for this order',
          examples: ['Jacques BAUREGARD'],
        })
        .exactOptional(),
      order_Shipping_AddressPostalCode: z
        .string()
        .meta({
          description: 'The shipping address postal code of this order',
          examples: ['13014'],
        })
        .exactOptional(),
      order_Shipping_AddressStateOrRegion: z
        .string()
        .meta({
          description: 'The shipping address state or region of this order',
          examples: ['BDR'],
        })
        .exactOptional(),
      order_Shipping_Civility: z
        .string()
        .meta({
          description: 'The civility of the person in the shipping address for this order',
          examples: ['MRS'],
        })
        .exactOptional(),
      order_Shipping_CompanyName: z
        .string()
        .meta({
          description: 'The company name of the shipping address for this order',
          examples: ['My Company'],
        })
        .exactOptional(),
      order_Shipping_EarliestShipUtcDate: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The UTC date of the earliest ship for this order',
          examples: ['2017-04-02T21:30:00Z'],
        })
        .exactOptional(),
      order_Shipping_Email: z
        .string()
        .meta({
          description: 'The email of the person in the shipping address for this order',
          examples: ['client_000000@manomano.fr'],
        })
        .exactOptional(),
      order_Shipping_FirstName: z
        .string()
        .meta({ description: 'Order Shipping first name', examples: ['Monroe'] })
        .exactOptional(),
      order_Shipping_LastName: z
        .string()
        .meta({ description: 'Order Shipping last name', examples: ['Monroe'] })
        .exactOptional(),
      order_Shipping_LatestShipUtcDate: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The UTC date of the latest ship for this order',
          examples: ['2017-04-30T21:30:00Z'],
        })
        .exactOptional(),
      order_Shipping_Method: z
        .string()
        .meta({ description: 'The shipping method of this order', examples: ['DPD Domicile'] })
        .exactOptional(),
      order_Shipping_MobilePhone: z
        .string()
        .meta({
          description:
            'The mobile phone number of the person in the shipping address for this order',
          examples: ['+33000000042'],
        })
        .exactOptional(),
      order_Shipping_Phone: z
        .string()
        .meta({
          description: 'The phone number of the person in the shipping address for this order',
          examples: ['+33000000041'],
        })
        .exactOptional(),
      order_Shipping_Price: z
        .number()
        .meta({ description: 'The shipping price of this order', examples: ['6.9'] })
        .exactOptional(),
      order_Shipping_ShippingTax: z
        .number()
        .meta({ description: 'The shipping tax for this order', examples: ['0.0'] })
        .exactOptional(),
      order_TotalCommission: z
        .number()
        .meta({ description: 'The total commission of this order', examples: ['0.0'] })
        .exactOptional(),
      order_TotalTax: z
        .number()
        .meta({ description: 'The total tax of this order', examples: ['0.0'] })
        .exactOptional(),
      transitionLinks: OrderTransitionLinksSchema,
    })
    .refine((val) =>
      [
        'marketplaceTechnicalCode',
        'accountId',
        'beezUPOrderId',
        'marketplaceBusinessCode',
        'order_MarketplaceOrderId',
        'order_Status_BeezUPOrderStatus',
        'order_PurchaseUtcDate',
        'order_LastModificationUtcDate',
        'order_MarketplaceLastModificationUtcDate',
        'processing',
        'etag',
      ].every((key) => key in val),
    )
    .meta({
      description:
        'Describe in details all informations related to an order. All properties with the prefix order_ are translated in the list of values /user/lov/OrderMetaInfoOrderDetails.',
    }),
)

export type Order = z.infer<typeof OrderSchema>

export const OrderChangeTypeSchema = z
  .string()
  .meta({ description: 'The business operation type that can be done on an order' })

export type OrderChangeType = z.infer<typeof OrderChangeTypeSchema>

export const OrderExportationReportingProcessingStatusSchema = z
  .enum(['None', 'InProgress', 'Done', 'Failed', 'AlreadyInProgress', 'Aborted', 'Suspended'])
  .meta({ examples: ['Done'] })

export type OrderExportationReportingProcessingStatus = z.infer<
  typeof OrderExportationReportingProcessingStatusSchema
>

export const OrderExportationReportingSchema = z
  .object({
    abortionUtcDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2017-04-01T13:10:12Z'] })
      .exactOptional(),
    beginUtcDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2017-04-01T13:10:12Z'] })
      .exactOptional(),
    blobNameUri: z
      .string()
      .meta({ examples: ['http://beezuporder2.blob.com/yourReport.csv'] })
      .exactOptional(),
    endUtcDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2017-04-01T15:10:12Z'] })
      .exactOptional(),
    enqueuedUtcDate: z.iso.datetime({ offset: true }).meta({ examples: ['2017-04-01T13:09:12Z'] }),
    errorMessage: z
      .string()
      .meta({ examples: ['You have an error here'] })
      .exactOptional(),
    executionUUID: z.uuid().meta({ examples: ['00000000000000000000000000000000000000000000000'] }),
    expirationUtcDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2017-04-01T13:39:12Z'] })
      .exactOptional(),
    failureUtcDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2017-04-01T13:39:12Z'] })
      .exactOptional(),
    ipAddress: z.string().meta({ examples: ['127.0.0.1'] }),
    jsonCriteria: z
      .string()
      .meta({
        description: 'Raw representation of the JSON',
        examples: [
          '{"StartDate:"2016-09-30T22:00:00Z","EndDate:"2016-10-30T23:00:00Z","OrderListingFilterDateSearchType:0,"MarketPlaceOrderIds:null,"BeezUPOrderStatusNames:null,"ResultByPage:20,"MerchantOrderIds:null,"PageIndex:0,"MarketPlaceTechnicalCodes:["PriceMinister","Amazon","CDiscount","Mirakl"],"MarketPlaceBusinessCodes:["PRICEMINISTER"],"AccountIds:[1234,987],"StoreIds:["00000000-0000-0000-0000-00000000007c"],"BuyerFullName:null}',
        ],
      })
      .exactOptional(),
    lastUpdateUtcDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2017-04-01T15:10:12Z'] })
      .exactOptional(),
    orderCount: z
      .int32()
      .meta({ examples: ['1024'] })
      .exactOptional(),
    processingStatus: OrderExportationReportingProcessingStatusSchema,
    remainingOrderCount: z
      .int32()
      .meta({ examples: ['0'] })
      .exactOptional(),
    resumedUtcDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2017-04-01T13:39:12Z'] })
      .exactOptional(),
    sourceType: SourceTypeSchema,
    sourceUserId: BeezUPCommonUserIdSchema.exactOptional(),
    sourceUserName: z.string().meta({ examples: ['Marilyn monroe'] }),
    suspendedUtcDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2017-04-01T13:39:12Z'] })
      .exactOptional(),
    timeoutDuration: z
      .string()
      .meta({ examples: ['00:30:00'] })
      .exactOptional(),
    warningMessage: z
      .string()
      .meta({ examples: ['You have a warning here'] })
      .exactOptional(),
  })
  .meta({ description: 'Represent the reporting of the Order report exportations' })

export type OrderExportationReporting = z.infer<typeof OrderExportationReportingSchema>

export const OrderExportationsLinksSchema = z.object({ self: LinksGetOrderExportationsLinkSchema })

export type OrderExportationsLinks = z.infer<typeof OrderExportationsLinksSchema>

export const OrderExportationsSchema = z
  .object({
    exportations: z.array(OrderExportationReportingSchema),
    links: OrderExportationsLinksSchema,
    paginationResult: BeezUPCommonPaginationResultSchema.exactOptional(),
  })
  .meta({
    description:
      'The list of Order report exportations.\\\nThe paginationResult properties can be null if the list is empty.\n',
  })

export type OrderExportations = z.infer<typeof OrderExportationsSchema>

export const OrderHarvestErrorValueSchema = z.object({
  errorMessage: z.string(),
  technicalCodePropertyName: z.string(),
})

export type OrderHarvestErrorValue = z.infer<typeof OrderHarvestErrorValueSchema>

export const OrderHarvestErrorsSchema = z
  .record(z.string(), OrderHarvestErrorValueSchema)
  .meta({ description: 'The key is the OrderMetaInfo.' })

export type OrderHarvestErrors = z.infer<typeof OrderHarvestErrorsSchema>

export const OrderHeaderWithLinksSchema = z.intersection(
  OrderHeaderSchema,
  z.object({ links: OrderHeaderLinksSchema }),
)

export type OrderHeaderWithLinks = z.infer<typeof OrderHeaderWithLinksSchema>

export const OrderHistorySchema = z
  .object({
    changeOrderReportings: z
      .array(ChangeOrderReportingSchema)
      .meta({ description: 'The list of change order operation' })
      .exactOptional(),
    harvestOrderReportings: z.array(HarvestOrderReportingSchema).exactOptional(),
    lastModificationUtcDate: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ description: 'Describe the history related to an order' })

export type OrderHistory = z.infer<typeof OrderHistorySchema>

export const OrderIndexLinksSchema = z
  .object({
    autoTransitions: LinksGetAutomaticTransitionsLinkSchema,
    clearMerchantInfos: LinksClearMerchantOrderInfoListLinkSchema,
    export: LinksExportOrdersLinkSchema,
    exportations: LinksGetOrderExportationsLinkSchema.exactOptional(),
    harvest: LinksHarvestAllLinkSchema,
    lightOrders: LinksGetOrderListLightLinkSchema,
    orders: LinksGetOrderListFullLinkSchema,
    self: LinksGetOrderIndexLinkSchema,
    setMerchantInfos: LinksSetMerchantOrderInfoListLinkSchema,
    status: LinksGetMarketplaceAccountsSynchronizationLinkSchema,
  })
  .meta({ description: 'Gives you all entry point operations you can do on this API' })

export type OrderIndexLinks = z.infer<typeof OrderIndexLinksSchema>

export const OrderIndexLovLinksSchema = z
  .object({
    orderChangeBusinessOperationType: BeezUPCommonLOVLink3Schema,
    orderProperty: BeezUPCommonLOVLink3Schema,
    orderPropertyPosted: BeezUPCommonLOVLink3Schema,
    orderState: BeezUPCommonLOVLink3Schema,
  })
  .meta({
    description:
      'Gives you all the LOV to get the translations realated to operation name, codes, property names and statuses.',
  })

export type OrderIndexLovLinks = z.infer<typeof OrderIndexLovLinksSchema>

export const OrderIndexSchema = z.object({
  links: OrderIndexLinksSchema,
  lovLinks: OrderIndexLovLinksSchema,
})

export type OrderIndex = z.infer<typeof OrderIndexSchema>

export const OrderInvoiceDesignSettingsSchema = z.object({
  footerContentHtml: FooterContentHtmlSchema.exactOptional(),
  headerContentHtml: HeaderContentHtmlSchema.exactOptional(),
})

export type OrderInvoiceDesignSettings = z.infer<typeof OrderInvoiceDesignSettingsSchema>

export const OrderListDateSearchTypeSchema = z
  .enum(['Modification', 'Purchase', 'MarketPlaceModification'])
  .default('Modification')
  .meta({ description: 'Indicates on which date you want to make the filter' })

export type OrderListDateSearchType = z.infer<typeof OrderListDateSearchTypeSchema>

export const OrderListLinksSchema = z
  .object({
    clearMerchantInfos: LinksClearMerchantOrderInfoListLinkSchema,
    export: LinksExportOrdersLinkSchema,
    harvest: LinksHarvestAllLinkSchema,
    setMerchantInfos: LinksSetMerchantOrderInfoListLinkSchema,
    status: LinksGetMarketplaceAccountsSynchronizationLinkSchema,
  })
  .meta({ description: 'The list of actions you can do from the order list response' })

export type OrderListLinks = z.infer<typeof OrderListLinksSchema>

export const OrderListFullLinksSchema = z.intersection(
  OrderListLinksSchema,
  z
    .looseObject({ self: LinksGetOrderListFullLinkSchema })
    .refine((val) =>
      ['harvest', 'setMerchantInfos', 'clearMerchantInfos', 'export', 'status'].every(
        (key) => key in val,
      ),
    ),
)

export type OrderListFullLinks = z.infer<typeof OrderListFullLinksSchema>

export const OrderListFullSchema = z
  .object({
    links: OrderListFullLinksSchema,
    orders: z.array(OrderSchema),
    paginationResult: BeezUPCommonPaginationResultSchema.exactOptional(),
  })
  .meta({
    description:
      'The order list with all information we have from the orders and its items.\\\nThe paginationResult properties can be null if the list is empty.\n',
  })

export type OrderListFull = z.infer<typeof OrderListFullSchema>

export const OrderWithLinksSchema = z.intersection(
  OrderSchema,
  z.object({ links: OrderLinksSchema, transitionLinks: OrderTransitionLinksSchema }),
)

export type OrderWithLinks = z.infer<typeof OrderWithLinksSchema>

export const PaginationResultLinksSchema = z
  .object({
    first: Link3Schema,
    last: Link3Schema,
    next: Link3Schema.exactOptional(),
    previous: Link3Schema.exactOptional(),
  })
  .meta({ description: "The navigation links 'first', 'last', 'next', 'previous'" })

export type PaginationResultLinks = z.infer<typeof PaginationResultLinksSchema>

export const PaginationResultSchema = z
  .object({
    entryCount: z
      .int()
      .min(0)
      .meta({ description: 'The entry count currently returned', examples: ['25'] }),
    links: PaginationResultLinksSchema,
    pageCount: z
      .int()
      .min(0)
      .meta({ description: 'The page count', examples: ['38'] }),
    totalEntryCount: z
      .int()
      .min(0)
      .meta({ description: 'The total entry count', examples: ['943'] }),
  })
  .meta({
    examples: [
      {
        entryCount: '25',
        links: {
          first: {
            href: '/merchant/orders/v1/list/full',
            method: 'POST',
            parameters: [
              {
                in: 'body',
                name: 'request',
                schema: 'orderListRequest',
                type: 'object',
                value: {
                  beginPeriodUtcDate: '2014-08-25T07:32:31.584Z',
                  endPeriodUtcDate: '2014-09-24T07:32:31.584Z',
                  pageNumber: '1',
                  pageSize: '25',
                },
              },
            ],
          },
          last: {
            href: '/merchant/orders/v1/list/full',
            method: 'POST',
            parameters: [
              {
                in: 'body',
                name: 'request',
                schema: 'orderListRequest',
                type: 'object',
                value: {
                  beginPeriodUtcDate: '2014-08-25T07:32:31.584Z',
                  endPeriodUtcDate: '2014-09-24T07:32:31.584Z',
                  pageNumber: '38',
                  pageSize: '25',
                },
              },
            ],
          },
          next: {
            href: '/merchant/orders/v1/list/full',
            method: 'POST',
            parameters: [
              {
                in: 'body',
                name: 'request',
                schema: 'orderListRequest',
                type: 'object',
                value: {
                  beginPeriodUtcDate: '2014-08-25T07:32:31.584Z',
                  endPeriodUtcDate: '2014-09-24T07:32:31.584Z',
                  pageNumber: '2',
                  pageSize: '25',
                },
              },
            ],
          },
        },
        pageCount: '38',
        totalEntryCount: '943',
      },
    ],
  })

export type PaginationResult = z.infer<typeof PaginationResultSchema>

export const OrderListFullWithLinksSchema = z.object({
  links: OrderListFullLinksSchema,
  orders: z.array(OrderWithLinksSchema),
  paginationResult: PaginationResultSchema,
})

export type OrderListFullWithLinks = z.infer<typeof OrderListFullWithLinksSchema>

export const OrderListLightLinksSchema = z.intersection(
  OrderListLinksSchema,
  z
    .looseObject({ self: LinksGetOrderListLightLinkSchema })
    .refine((val) =>
      ['harvest', 'setMerchantInfos', 'clearMerchantInfos', 'export', 'status'].every(
        (key) => key in val,
      ),
    ),
)

export type OrderListLightLinks = z.infer<typeof OrderListLightLinksSchema>

export const OrderListLightSchema = z
  .object({
    links: OrderListLightLinksSchema,
    orders: z.array(OrderHeaderSchema),
    paginationResult: BeezUPCommonPaginationResultSchema.exactOptional(),
  })
  .meta({
    description:
      'The order list with minimum information we have from the orders.\\\nThe paginationResult properties can be null if the list is empty.\n',
  })

export type OrderListLight = z.infer<typeof OrderListLightSchema>

export const OrderListLightWithLinksSchema = z.object({
  links: OrderListLightLinksSchema,
  orders: z.array(OrderHeaderWithLinksSchema),
  paginationResult: PaginationResultSchema,
})

export type OrderListLightWithLinks = z.infer<typeof OrderListLightWithLinksSchema>

export const PageNumberSchema = z
  .int32()
  .min(1)
  .default(1)
  .meta({ description: 'Indicates the page number', examples: ['1'] })

export type PageNumber = z.infer<typeof PageNumberSchema>

export const PageSizeSchema = z
  .int32()
  .min(25)
  .max(100)
  .default(100)
  .meta({ description: 'Indicate the order count per page', examples: ['100'] })

export type PageSize = z.infer<typeof PageSizeSchema>

export const OrderListRequestSchema = z.intersection(
  OrderListRequestWithoutPaginationSchema,
  z
    .looseObject({ pageNumber: PageNumberSchema, pageSize: PageSizeSchema })
    .refine((val) => ['beginPeriodUtcDate', 'endPeriodUtcDate'].every((key) => key in val)),
)

export type OrderListRequest = z.infer<typeof OrderListRequestSchema>

export const PreviewOrderInvoiceRequestSchema = z.object({
  invoiceSequenceNumber: InvoiceSequenceNumberSchema.exactOptional(),
})

export type PreviewOrderInvoiceRequest = z.infer<typeof PreviewOrderInvoiceRequestSchema>

export const PreviewOrderInvoiceResponseSchema = z.object({
  invoiceHtmlContent: InvoiceContentHtmlSchema,
})

export type PreviewOrderInvoiceResponse = z.infer<typeof PreviewOrderInvoiceResponseSchema>

export const ProductSchema = z
  .object({
    categoryId: BeezUPCommonCatalogCategoryIdSchema,
    exists: z
      .boolean()
      .meta({
        description: 'Indicates if the product exists in the current catalog',
        examples: ['true'],
      }),
    productId: BeezUPCommonProductIdSchema,
    values: ProductValuesSchema,
  })
  .meta({ description: 'Represent a catalog product' })

export type Product = z.infer<typeof ProductSchema>

export const ProductListSchema = z.object({
  paginationResult: BeezUPCommonPaginationResultSchema,
  products: z.array(ProductSchema),
})

export type ProductList = z.infer<typeof ProductListSchema>

export const ProductOverridesSchema = z
  .record(z.string(), z.string())
  .meta({
    description: 'The key is the channel column identifier',
    examples: [
      {
        '0EA21509-1141-57BD-B679-371BC98B2ADA': 'http://www.blalbla.nl/images/cache/ldldld.jpg',
        '2A77749D-0AAB-5245-89B5-6A1A4E06DACA': 'http://www.blalbla.nl/images/cache/dldldl.jpg',
        '54B3B3CB-5CA5-5471-9DAE-5310C032059A': 'http://www.blalbla.nl/images/cache/dlmdl.jpg',
        '57F70E81-E4F2-5034-BC65-E1D5C48EBEDA': 'Sony bravia',
        '8a76f06a-fefc-4c0d-bcfe-b210f1482977': '3563',
        'B7B79A0B-A8DE-54DA-964C-E2704DF3738A': 'SHBELNL56',
      },
    ],
  })

export type ProductOverrides = z.infer<typeof ProductOverridesSchema>

export const ProductOverridesCopyResponseSchema = z
  .record(z.string(), z.string())
  .meta({
    description: 'Product overrides compatibilites list',
    examples: [
      {
        '0EA21509-1141-57BD-B679-371BC98B2ADA': 'http://www.blalbla.nl/images/cache/ldldld.jpg',
        '2A77749D-0AAB-5245-89B5-6A1A4E06DACA': 'http://www.blalbla.nl/images/cache/dldldl.jpg',
        '54B3B3CB-5CA5-5471-9DAE-5310C032059A': 'http://www.blalbla.nl/images/cache/dlmdl.jpg',
        '57F70E81-E4F2-5034-BC65-E1D5C48EBEDA': 'Sony bravia',
        '8a76f06a-fefc-4c0d-bcfe-b210f1482977': '3563',
        'B7B79A0B-A8DE-54DA-964C-E2704DF3738A': 'SHBELNL56',
      },
    ],
  })

export type ProductOverridesCopyResponse = z.infer<typeof ProductOverridesCopyResponseSchema>

export const ProductSampleSchema = z
  .object({ productValues: ProductValuesSchema.exactOptional() })
  .meta({ description: 'Describe a product sample' })

export type ProductSample = z.infer<typeof ProductSampleSchema>

export const ProfilePictureSelectedSchema = z
  .enum(['gravatar', 'initials', 'uploaded'])
  .meta({
    description:
      'Your profile picture choice about usage of gravatar picture, initials picture or uploaded picture.',
    examples: ['initials'],
  })

export type ProfilePictureSelected = z.infer<typeof ProfilePictureSelectedSchema>

export const ProfilePictureInfoSchema = z.object({
  profilePictureSelected: ProfilePictureSelectedSchema,
  profilePictureUrl: ProfilePictureUrlSchema.exactOptional(),
})

export type ProfilePictureInfo = z.infer<typeof ProfilePictureInfoSchema>

export const ProfilePictureInfoResponseLinksSchema = z.object({
  save: LinksSaveProfilePictureInfoLinkSchema,
  self: LinksGetProfilePictureInfoLinkSchema,
})

export type ProfilePictureInfoResponseLinks = z.infer<typeof ProfilePictureInfoResponseLinksSchema>

export const ProfilePictureInfoWithDefaultSchema = z.intersection(
  ProfilePictureInfoSchema,
  z
    .looseObject({
      gravatarProfilePictureUrl: GravatarProfilePictureUrlSchema,
      initialsProfilePictureUrl: InitialsProfilePictureUrlSchema,
    })
    .refine((val) => ['profilePictureSelected'].every((key) => key in val)),
)

export type ProfilePictureInfoWithDefault = z.infer<typeof ProfilePictureInfoWithDefaultSchema>

export const ProfilePictureInfoResponseSchema = z.object({
  links: ProfilePictureInfoResponseLinksSchema,
  profilePictureInfo: ProfilePictureInfoWithDefaultSchema,
})

export type ProfilePictureInfoResponse = z.infer<typeof ProfilePictureInfoResponseSchema>

export const PublicChannelIndexSchema = z.object({
  channels: z
    .record(z.string(), LinksGetChannelsLinkSchema)
    .meta({
      description: 'The key is the country iso code',
      examples: [
        {
          DEU: { href: '/v2/public/channels/DEU', method: 'GET' },
          ESP: { href: "/v2/public/channels/ESP'", method: 'GET' },
          FRA: { href: '/v2/public/channels/FRA', method: 'GET' },
          GBR: { href: '/v2/public/channels/GBR', method: 'GET' },
          ITA: { href: '/v2/public/channels/ITA', method: 'GET' },
        },
      ],
    })
    .exactOptional(),
  links: z
    .object({
      channelCountryLov: LinksGetPublicListOfValuesLinkSchema.exactOptional(),
      channelTypeLov: LinksGetPublicListOfValuesLinkSchema.exactOptional(),
      sectorLov: LinksGetPublicListOfValuesLinkSchema.exactOptional(),
      self: LinksGetChannelsIndexLinkSchema.exactOptional(),
    })
    .meta({
      examples: [
        {
          channelCountryLov: { href: '/v2/public/lov/www_ChannelCountry', method: 'GET' },
          channelTypeLov: { href: '/v2/public/lov/ChannelType', method: 'GET' },
          sectorLov: { href: '/v2/public/lov/ParamSector', method: 'GET' },
          self: { href: '/v2/public/channels', method: 'GET' },
        },
      ],
    })
    .exactOptional(),
})

export type PublicChannelIndex = z.infer<typeof PublicChannelIndexSchema>

export const PublicChannelInfoSchema = z.object({
  homeUrl: z
    .url()
    .meta({ description: 'The channel home url', examples: ['http://www.amazon.fr'] }),
  logoUrl: z
    .url()
    .meta({
      description: 'The channel logo url',
      examples: [
        'http://beezupcdn.blob.core.windows.net/comparators/Amazon%2520Direct%2520FRA.png',
      ],
    }),
  name: z.string().meta({ description: 'The channel name', examples: ['Amazon Direct FRA'] }),
  sectors: z
    .array(z.string())
    .meta({
      description: 'The sector list related to a channel',
      examples: [['BRICOLAGE', 'INFO', 'GENERALIST']],
    })
    .exactOptional(),
  types: z
    .array(z.string())
    .meta({ description: 'The type list related to a channel', examples: [['Marketplace']] }),
})

export type PublicChannelInfo = z.infer<typeof PublicChannelInfoSchema>

export const PublicChannelInfoListSchema = z.object({
  channels: z.array(PublicChannelInfoSchema).exactOptional(),
  links: z.object({ self: LinksGetChannelsLinkSchema.exactOptional() }).exactOptional(),
})

export type PublicChannelInfoList = z.infer<typeof PublicChannelInfoListSchema>

export const PublicListOfValuesResponseLinksSchema = z.object({
  self: LinksGetPublicListOfValuesLinkSchema.exactOptional(),
})

export type PublicListOfValuesResponseLinks = z.infer<typeof PublicListOfValuesResponseLinksSchema>

export const PublicListOfValuesResponseSchema = z.object({
  items: z.array(BeezUPCommonListOfValueItemSchema).exactOptional(),
  links: PublicListOfValuesResponseLinksSchema.exactOptional(),
})

export type PublicListOfValuesResponse = z.infer<typeof PublicListOfValuesResponseSchema>

export const PublicLovLinksSchema = z
  .record(z.string(), LinksGetPublicListOfValuesLinkSchema)
  .meta({ description: 'List of lov link. The key is the list name.' })

export type PublicLovLinks = z.infer<typeof PublicLovLinksSchema>

export const PublicLovIndexLinksSchema = z.object({
  lists: PublicLovLinksSchema.exactOptional(),
  self: LinksGetPublicLovIndexLinkSchema.exactOptional(),
})

export type PublicLovIndexLinks = z.infer<typeof PublicLovIndexLinksSchema>

export const PublicLovIndexSchema = z.object({ links: PublicLovIndexLinksSchema.exactOptional() })

export type PublicLovIndex = z.infer<typeof PublicLovIndexSchema>

export const PublishCatalogToMarketplaceRequestSchema = z
  .object({
    feedType: FeedTypeSchema,
    publicationStrategyKind: PublicationStrategyKindSchema,
    withUnpublish: z
      .boolean()
      .meta({
        description:
          'In full publication strategy kind, for some marktetplace, you can ask to unpublish or not your existing feeds on the markeptlace absent from your exported catalog.',
      }),
  })
  .meta({ description: 'Publish the catalog to the marketplace' })

export type PublishCatalogToMarketplaceRequest = z.infer<
  typeof PublishCatalogToMarketplaceRequestSchema
>

export const RandomProductListSchema = z.object({ products: z.array(ProductSchema) })

export type RandomProductList = z.infer<typeof RandomProductListSchema>

export const RegisterRequestSchema = z.object({
  commercialOwnerUserId: z
    .uuid()
    .meta({
      description: 'The user id of your commercial in BeezUP.',
      examples: ['47ea14ab-195d-4f9a-a24e-32c329ee40f6'],
    })
    .exactOptional(),
  cultureName: z
    .string()
    .meta({
      description:
        'Can be null. Default: en-GB. The culture name you want to use. FYI. \\\nThe email activation will use this culture.\n',
      examples: ['en-GB'],
    })
    .exactOptional(),
  email: z
    .string()
    .meta({
      description: 'Your email. We refuse disposable email.',
      examples: ['myemail@mycompany.com'],
    }),
  password: z
    .string()
    .meta({
      description:
        'The password you want to use for your new account. \\\nThe password length must be greater or equals to 6 and lower or equals to 128. \\\nThe password must contains at least one number and one special character\n',
      examples: ['I@mW0nder$Full'],
    }),
})

export type RegisterRequest = z.infer<typeof RegisterRequestSchema>

export const ReportByCategoryLinksSchema = z.object({
  disableProducts: LinksOptimiseByCategoryLinkSchema.exactOptional(),
  enableProducts: LinksOptimiseByCategoryLinkSchema.exactOptional(),
})

export type ReportByCategoryLinks = z.infer<typeof ReportByCategoryLinksSchema>

export const ReportByCategorySchema = z.object({
  allProductCount: z
    .int()
    .meta({
      description:
        'The product count for this category. This includes all the products that have been imported and can still have associated clicks and orders.',
      examples: ['101'],
    }),
  catalogCategoryId: BeezUPCommonCatalogCategoryIdSchema,
  catalogCategoryPath: BeezUPCommonCatalogCategoryPathSchema.exactOptional(),
  catalogProductCount: z
    .int()
    .meta({
      description:
        'The catalog product count for this category. This includes all products that are still present in your imported catalog.',
      examples: ['101'],
    }),
  clickCount: z
    .int()
    .meta({ description: 'The click count for this category', examples: ['1001'] }),
  cost: z.number().meta({ description: 'The cost for this category', examples: ['12.42'] }),
  enabledProductCount: z
    .int()
    .meta({
      description:
        'The enabled product count for this category. This includes all products that are still present in your imported catalog and have not been disabled via the optimisation feature.',
      examples: ['101'],
    }),
  links: ReportByCategoryLinksSchema,
  margin: z
    .number()
    .meta({ description: 'The margin for this category', examples: ['3.33'] })
    .exactOptional(),
  orderCount: z.int().meta({ description: 'The order count for this category', examples: ['25'] }),
  performanceIndicator: z
    .number()
    .meta({
      description:
        'The performance indicator based on the performance indicator formula indicated in the request for this category',
      examples: ['25.33'],
    }),
  roi: z
    .number()
    .meta({ description: 'The Return On Investment for this category', examples: ['25.33'] })
    .exactOptional(),
  soldProductCount: z
    .int()
    .meta({ description: 'The product sold count count for this category', examples: ['2'] }),
  totalSales: z
    .number()
    .meta({ description: 'The total sales for this category', examples: ['234.42'] }),
})

export type ReportByCategory = z.infer<typeof ReportByCategorySchema>

export const ReportByCategoryRequestSchema = z.intersection(
  OrderedReportFilterCommonParametersSchema,
  PaginationRequestParametersSchema,
)

export type ReportByCategoryRequest = z.infer<typeof ReportByCategoryRequestSchema>

export const ReportByCommonResponseLinksSchema = z.object({
  disableAllProducts: LinksOptimiseAllLinkSchema.exactOptional(),
  disableProducts: LinksOptimiseLinkSchema.exactOptional(),
  enableAllProducts: LinksOptimiseAllLinkSchema.exactOptional(),
  enableProducts: LinksOptimiseLinkSchema.exactOptional(),
})

export type ReportByCommonResponseLinks = z.infer<typeof ReportByCommonResponseLinksSchema>

export const ReportByCategoryResponseLinksSchema = ReportByCommonResponseLinksSchema

export type ReportByCategoryResponseLinks = z.infer<typeof ReportByCategoryResponseLinksSchema>

export const ReportByCategoryResponseSchema = z.object({
  categories: z.array(ReportByCategorySchema).exactOptional(),
  currencyCode: BeezUPCommonCurrencyCodeSchema.exactOptional(),
  links: ReportByCategoryResponseLinksSchema.exactOptional(),
  paginationResult: BeezUPCommonPaginationResultSchema.exactOptional(),
})

export type ReportByCategoryResponse = z.infer<typeof ReportByCategoryResponseSchema>

export const ReportByChannelLinksSchema = z.object({
  disableProducts: LinksOptimiseByChannelLinkSchema.exactOptional(),
  enableProducts: LinksOptimiseByChannelLinkSchema.exactOptional(),
})

export type ReportByChannelLinks = z.infer<typeof ReportByChannelLinksSchema>

export const ReportByChannelSchema = z.object({
  catalogProductCount: z
    .int()
    .meta({ description: 'The catalog product count', examples: ['101'] }),
  channel: BeezUPCommonChannelBasicInfoSchema,
  clickCount: z.int().meta({ description: 'The click count', examples: ['1024'] }),
  cost: z.number().meta({ description: 'The cost for', examples: ['1234.12'] }),
  enabledProductCount: z
    .int()
    .meta({ description: 'The enabled product count', examples: ['101'] }),
  links: ReportByChannelLinksSchema,
  margin: z
    .number()
    .meta({ description: 'The margin', examples: ['23.1'] })
    .exactOptional(),
  orderCount: z.int().meta({ description: 'The order count', examples: ['42'] }),
  performanceIndicator: z
    .number()
    .meta({
      description:
        'The performance indicator based on the performance indicator formula indicated in the request',
      examples: ['12.21'],
    }),
  roi: z
    .number()
    .meta({ description: 'The Return On Investment', examples: ['42.42'] })
    .exactOptional(),
  soldProductCount: z.int().meta({ description: 'The product sold count count', examples: ['2'] }),
  totalSales: z.number().meta({ description: 'The total sales', examples: ['234.42'] }),
})

export type ReportByChannel = z.infer<typeof ReportByChannelSchema>

export const ReportByChannelRequestSchema = z.intersection(
  OrderedReportFilterCommonParametersSchema,
  PaginationRequestParametersSchema,
)

export type ReportByChannelRequest = z.infer<typeof ReportByChannelRequestSchema>

export const ReportByChannelResponseLinksSchema = ReportByCommonResponseLinksSchema

export type ReportByChannelResponseLinks = z.infer<typeof ReportByChannelResponseLinksSchema>

export const ReportByChannelResponseSchema = z.object({
  channels: z.array(ReportByChannelSchema),
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  links: ReportByChannelResponseLinksSchema,
  paginationResult: BeezUPCommonPaginationResultSchema,
})

export type ReportByChannelResponse = z.infer<typeof ReportByChannelResponseSchema>

export const ReportByDayAllChannelsSchema = z.object({
  clickCount: z.int().meta({ description: 'The click count', examples: ['101'] }),
  cost: z.number().meta({ description: 'The cost', examples: ['10.42'] }),
  margin: z.number().meta({ description: 'The margin', examples: ['42.42'] }),
  orderCount: z.int().meta({ description: 'The order count', examples: ['42'] }),
  performanceIndicator: z
    .number()
    .meta({
      description:
        'The performance indicator based on the performance indicator formula indicated in the request',
      examples: ['23.09'],
    }),
  roi: z.number().meta({ description: 'The Return On Investment', examples: ['23.11'] }),
  soldProductCount: z.int().meta({ description: 'The product sold count count', examples: ['2'] }),
  totalSales: z.number().meta({ description: 'The total sales', examples: ['234.42'] }),
})

export type ReportByDayAllChannels = z.infer<typeof ReportByDayAllChannelsSchema>

export const ReportByDayByChannelSchema = z.intersection(
  ReportByDayAllChannelsSchema,
  z.object({ channel: BeezUPCommonChannelBasicInfoSchema }),
)

export type ReportByDayByChannel = z.infer<typeof ReportByDayByChannelSchema>

export const ReportByDaySchema = z.object({
  allChannels: ReportByDayAllChannelsSchema,
  byChannels: z.array(ReportByDayByChannelSchema),
  day: z.iso.date().meta({ examples: ['2017-04-23T00:00:00Z'] }),
})

export type ReportByDay = z.infer<typeof ReportByDaySchema>

export const ReportByDayGlobalAllChannelsSchema = z.object({
  performanceIndicator: z
    .number()
    .meta({ description: 'Indicates the global performance indicator', examples: ['10.42'] }),
})

export type ReportByDayGlobalAllChannels = z.infer<typeof ReportByDayGlobalAllChannelsSchema>

export const ReportByDayGlobalByChannelSchema = z.intersection(
  ReportByDayGlobalAllChannelsSchema,
  z.object({ channel: BeezUPCommonChannelBasicInfoSchema }),
)

export type ReportByDayGlobalByChannel = z.infer<typeof ReportByDayGlobalByChannelSchema>

export const ReportByDayGlobalSchema = z.object({
  allChannels: ReportByDayGlobalAllChannelsSchema,
  byChannels: z.array(ReportByDayGlobalByChannelSchema),
})

export type ReportByDayGlobal = z.infer<typeof ReportByDayGlobalSchema>

export const ReportByDayResponseSchema = z.object({
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  days: z.array(ReportByDaySchema),
  globalPerformanceIndicators: ReportByDayGlobalSchema,
})

export type ReportByDayResponse = z.infer<typeof ReportByDayResponseSchema>

export const ReportByDayPerStoreResponseSchema = z
  .record(z.string(), ReportByDayResponseSchema)
  .meta({ description: 'The key is the StoreId.' })

export type ReportByDayPerStoreResponse = z.infer<typeof ReportByDayPerStoreResponseSchema>

export const ReportByDayRequestSchema = z.object({
  advancedFilters: ReportAdvancedFiltersSchema.exactOptional(),
  beginPeriodUtcDate: z.iso
    .date()
    .meta({
      description: 'The begin date of the period for the report',
      examples: ['2006-11-20T00:00:00Z'],
    }),
  catalogCategoryId: BeezUPCommonCatalogCategoryIdSchema.exactOptional(),
  channelIds: z
    .array(BeezUPCommonChannelIdSchema)
    .meta({
      description: 'Indicate the channel identifier list',
      examples: [['2dc136a7-0d3d-4cc9-a825-a28a42c53e28']],
    })
    .exactOptional(),
  endPeriodUtcDate: z.iso
    .date()
    .meta({
      description: 'The end date of the period for the report',
      examples: ['2006-12-20T00:00:00Z'],
    }),
  productId: BeezUPCommonProductIdSchema.exactOptional(),
})

export type ReportByDayRequest = z.infer<typeof ReportByDayRequestSchema>

export const ReportByProductAllChannelsLinksSchema = z.object({
  disableProductForAllChannels: LinksOptimiseByProductLinkSchema,
  enableProductForAllChannels: LinksOptimiseByProductLinkSchema,
})

export type ReportByProductAllChannelsLinks = z.infer<typeof ReportByProductAllChannelsLinksSchema>

export const ReportByProductOneChannelLinksSchema = z
  .object({
    disableProductForOneChannel: LinksOptimiseByProductLinkSchema,
    enableProductForOneChannel: LinksOptimiseByProductLinkSchema,
    productInfo: LinksGetChannelCatalogProductInfoLinkSchema,
  })
  .meta({
    description:
      'If the report concerned one product for one channel the channel catalog product info will give you all you need to enable or disable the product.',
  })

export type ReportByProductOneChannelLinks = z.infer<typeof ReportByProductOneChannelLinksSchema>

export const ReportByProductLinksSchema = z
  .object({
    allChannelsLinks: ReportByProductAllChannelsLinksSchema.exactOptional(),
    oneChannelLinks: ReportByProductOneChannelLinksSchema.exactOptional(),
  })
  .meta({ description: 'Depending if the report concerned multiple channels or one channel.' })

export type ReportByProductLinks = z.infer<typeof ReportByProductLinksSchema>

export const ReportByProductSchema = z.object({
  channelCount: z
    .int()
    .meta({ description: 'The channel count where this product can be enabled', examples: ['2'] }),
  clickCount: z.int().meta({ description: 'The click count for this product', examples: ['1234'] }),
  cost: z.number().meta({ description: 'The cost for this product', examples: ['101.42'] }),
  enabledOnChannelCount: z
    .int()
    .meta({ description: 'The count of channel where this product is enabled', examples: ['1'] }),
  links: ReportByProductLinksSchema,
  margin: z
    .number()
    .meta({ description: 'The margin for this product', examples: ['50.0'] })
    .exactOptional(),
  orderCount: z.int().meta({ description: 'The order count for this product', examples: ['234'] }),
  performanceIndicator: z
    .number()
    .meta({
      description:
        'The performance indicator based on the performance indicator formula indicated in the request for this product',
      examples: ['10.12'],
    }),
  product: BeezUPCommonProductBasicInfoSchema,
  roi: z
    .number()
    .meta({ description: 'The Return On Investment for this product', examples: ['42.01'] })
    .exactOptional(),
  soldProductCount: z
    .int()
    .meta({ description: 'The product sold count count for this product', examples: ['2'] }),
  totalSales: z
    .number()
    .meta({ description: 'The total sales for this product', examples: ['234.42'] }),
})

export type ReportByProduct = z.infer<typeof ReportByProductSchema>

export const ReportByProductRequestSchema = z.intersection(
  z.intersection(OrderedReportFilterCommonParametersSchema, PaginationRequestParametersSchema),
  z
    .looseObject({
      analyticsProductColumnFilters: AnalyticsProductColumnFiltersSchema.exactOptional(),
      productColumnsToDisplay: ProductColumnsToDisplaySchema.exactOptional(),
      productState: ProductStateFilterSchema,
    })
    .refine((val) =>
      ['beginPeriodUtcDate', 'endPeriodUtcDate', 'advancedFilters'].every((key) => key in val),
    ),
)

export type ReportByProductRequest = z.infer<typeof ReportByProductRequestSchema>

export const ReportByProductResponseLinksSchema = ReportByCommonResponseLinksSchema

export type ReportByProductResponseLinks = z.infer<typeof ReportByProductResponseLinksSchema>

export const ReportByProductResponseSchema = z.object({
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  links: ReportByProductResponseLinksSchema,
  paginationResult: BeezUPCommonPaginationResultSchema,
  products: z.array(ReportByProductSchema),
})

export type ReportByProductResponse = z.infer<typeof ReportByProductResponseSchema>

export const ReportFilterLinksSchema = z
  .object({
    delete: LinksDeleteReportFilterLinkSchema.exactOptional(),
    save: LinksSaveReportFilterLinkSchema.exactOptional(),
    self: LinksGetReportFilterLinkSchema.exactOptional(),
  })
  .meta({ description: 'Indicates the actions you can do on this report filter' })

export type ReportFilterLinks = z.infer<typeof ReportFilterLinksSchema>

export const ReportFilterParametersSchema = z.intersection(
  ReportFilterCommonParametersSchema,
  z
    .looseObject({
      analyticsProductColumnFilters: AnalyticsProductColumnFiltersSchema.exactOptional(),
      productColumnsToDisplay: ProductColumnsToDisplaySchema.exactOptional(),
      productState: ProductStateFilterSchema.exactOptional(),
      reportType: ReportTypeSchema,
    })
    .refine((val) =>
      ['beginPeriodUtcDate', 'endPeriodUtcDate', 'advancedFilters'].every((key) => key in val),
    ),
)

export type ReportFilterParameters = z.infer<typeof ReportFilterParametersSchema>

export const ReportFilterSchema = z.object({
  links: ReportFilterLinksSchema.exactOptional(),
  parameters: ReportFilterParametersSchema,
  reportFilterId: z
    .guid()
    .meta({
      description: 'Report filter identifier',
      examples: ['fb19c53c-2f63-4262-9d94-2d7faa500acd'],
    }),
  reportFilterName: z
    .string()
    .meta({ description: 'Report filter name', examples: ['My report filter'] }),
})

export type ReportFilter = z.infer<typeof ReportFilterSchema>

export const ReportFilterHeaderLinksSchema = z.object({ self: LinksGetReportFilterLinkSchema })

export type ReportFilterHeaderLinks = z.infer<typeof ReportFilterHeaderLinksSchema>

export const ReportFilterHeaderSchema = z.object({
  links: ReportFilterHeaderLinksSchema,
  reportFilterId: z
    .guid()
    .meta({
      description: 'Report filter identifier',
      examples: ['fb19c53c-2f63-4262-9d94-2d7faa500acd'],
    }),
  reportFilterName: z
    .string()
    .meta({ description: 'Report filter name', examples: ['My report filter'] }),
  reportType: ReportTypeSchema,
})

export type ReportFilterHeader = z.infer<typeof ReportFilterHeaderSchema>

export const ReportFiltersLinksSchema = z.object({
  save: LinksSaveReportFilterLinkSchema,
  self: LinksGetReportFiltersLinkSchema,
})

export type ReportFiltersLinks = z.infer<typeof ReportFiltersLinksSchema>

export const ReportFilterListSchema = z.object({
  links: ReportFiltersLinksSchema,
  reportFilters: z.array(ReportFilterHeaderSchema),
})

export type ReportFilterList = z.infer<typeof ReportFilterListSchema>

export const RuleLastExecutionStatusSchema = z
  .enum(['InProgress', 'Succeeded', 'Failed', 'Unknown'])
  .meta({ description: 'The status of the last execution', examples: ['Succeeded'] })

export type RuleLastExecutionStatus = z.infer<typeof RuleLastExecutionStatusSchema>

export const RuleLinksSchema = z
  .object({
    delete: LinksDeleteRuleLinkSchema.exactOptional(),
    disable: LinksDisableRuleLinkSchema.exactOptional(),
    enable: LinksEnableRuleLinkSchema.exactOptional(),
    movedown: LinksMoveDownRuleLinkSchema.exactOptional(),
    moveup: LinksMoveUpRuleLinkSchema.exactOptional(),
    reportFilter: LinksGetReportFilterLinkSchema.exactOptional(),
    run: LinksRunRuleLinkSchema.exactOptional(),
    self: LinksGetRuleLinkSchema,
    update: LinksUpdateRuleLinkSchema.exactOptional(),
  })
  .meta({ description: 'Links to retrieve/action on other entities' })

export type RuleLinks = z.infer<typeof RuleLinksSchema>

export const RuleSchema = z.object({
  actionName: OptimisationActionNameSchema,
  enabled: z.boolean().meta({ description: 'Is the rule enabled', examples: ['true'] }),
  lastExecutionStatus: RuleLastExecutionStatusSchema.exactOptional(),
  lastExecutionUtcDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The utc date of the last execution',
      examples: ['2016-08-29T09:12:33.001Z'],
    })
    .exactOptional(),
  links: RuleLinksSchema,
  position: z.int().meta({ description: 'Rule execution position', examples: ['1'] }),
  reportFilterId: z
    .guid()
    .meta({
      description: 'Report filter identifier linked to the rule',
      examples: ['fb19c53c-2f63-4262-9d94-2d7faa500acd'],
    }),
  ruleId: z
    .guid()
    .meta({
      description: 'The identifier of the rule',
      examples: ['c38006b4-29d0-4b8a-978b-701a0b12d5a8'],
    }),
  ruleName: z.string().meta({ description: 'The name of the rule', examples: ['My Rule'] }),
  validityEndUtcDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Rule validity end utc date', examples: ['3016-08-29T09:12:33.001Z'] })
    .exactOptional(),
  validityStartUtcDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Rule validity start utc date', examples: ['2016-08-29T09:12:33.001Z'] })
    .exactOptional(),
})

export type Rule = z.infer<typeof RuleSchema>

export const RuleExecutionReportingErrorTypeSchema = z
  .enum(['ChannelNotPresent', 'StoreIsInSystemBlockState'])
  .meta({
    description: 'The error type for this execution if any',
    examples: ['ChannelNotPresent'],
  })

export type RuleExecutionReportingErrorType = z.infer<typeof RuleExecutionReportingErrorTypeSchema>

export const RuleExecutionReportingExecutionSourceSchema = z
  .enum(['Scheduler', 'User'])
  .meta({ description: 'The requestor type for the execution of the rule', examples: ['User'] })

export type RuleExecutionReportingExecutionSource = z.infer<
  typeof RuleExecutionReportingExecutionSourceSchema
>

export const RuleExecutionReportingLinksSchema = z
  .object({ rule: LinksGetRuleLinkSchema.exactOptional() })
  .meta({ description: 'Links to retrieve/action on this rule execution' })

export type RuleExecutionReportingLinks = z.infer<typeof RuleExecutionReportingLinksSchema>

export const RuleExecutionReportingStatusSchema = z
  .enum(['InProgress', 'Succeeded', 'AlreadyInProgress', 'Aborted', 'Failed', 'Unknown'])
  .meta({ description: 'The status of the execution of the rule', examples: ['Succeeded'] })

export type RuleExecutionReportingStatus = z.infer<typeof RuleExecutionReportingStatusSchema>

export const RuleExecutionReportingSchema = z.object({
  activeAffectedProductCount: z
    .int()
    .meta({ description: 'The count of affected active products', examples: ['1'] })
    .exactOptional(),
  affectedChannelCount: z
    .int()
    .meta({ description: 'The count of affected Channels across all products', examples: ['1'] })
    .exactOptional(),
  affectedProductCount: z
    .int()
    .meta({ description: 'The count of affected products, active or not', examples: ['1'] })
    .exactOptional(),
  completedUtcDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The completed utc date of the execution of the rule',
      examples: ['2016-08-29T09:12:33.001Z'],
    })
    .exactOptional(),
  errorType: RuleExecutionReportingErrorTypeSchema.exactOptional(),
  executionSource: RuleExecutionReportingExecutionSourceSchema,
  links: RuleExecutionReportingLinksSchema.exactOptional(),
  optimisationActionName: OptimisationActionNameSchema.exactOptional(),
  reportUrl: z
    .string()
    .meta({
      description: 'The url for the excel report for this execution',
      examples: ['http://www.google.com'],
    })
    .exactOptional(),
  ruleId: z
    .guid()
    .meta({
      description: 'The rule identifier',
      examples: ['fd9a23a1-569b-40af-af91-f7275a57bf89'],
    }),
  ruleName: z.string().meta({ description: 'The name of the rule', examples: ['toto'] }),
  startedUtcDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The start utc date of the execution of the rule',
      examples: ['2016-08-29T09:12:33.001Z'],
    })
    .exactOptional(),
  status: RuleExecutionReportingStatusSchema,
  userId: z
    .guid()
    .meta({
      description: 'The userId that executed the rule if any',
      examples: ['e8289350-69f8-45a6-b0ca-b641c83e0422'],
    })
    .exactOptional(),
})

export type RuleExecutionReporting = z.infer<typeof RuleExecutionReportingSchema>

export const RuleExecutionReportingsSchema = z.object({
  executions: z
    .array(RuleExecutionReportingSchema)
    .meta({ description: 'The rules executions history' })
    .exactOptional(),
  paginationResult: BeezUPCommonPaginationResultSchema.exactOptional(),
})

export type RuleExecutionReportings = z.infer<typeof RuleExecutionReportingsSchema>

export const RuleListLinksSchema = z
  .object({
    create: LinksCreateRuleLinkSchema,
    history: LinksGetRulesExecutionsLinkSchema,
    run: LinksRunRulesLinkSchema,
    self: LinksGetRulesLinkSchema,
  })
  .meta({ description: 'Links to know if the user can create a rule or run all rules' })

export type RuleListLinks = z.infer<typeof RuleListLinksSchema>

export const RuleListSchema = z.object({
  links: RuleListLinksSchema,
  rules: z.array(RuleSchema).meta({ description: 'Rule list' }),
})

export type RuleList = z.infer<typeof RuleListSchema>

export const SaveReportFilterRequestSchema = z.object({
  parameters: ReportFilterParametersSchema,
  reportFilterName: z
    .string()
    .meta({ description: 'Report filter name', examples: ['My report filter'] }),
})

export type SaveReportFilterRequest = z.infer<typeof SaveReportFilterRequestSchema>

export const StoreAlertPropertySchema = z.object({
  propertyId: AlertPropertyIdSchema,
  propertyValue: AlertPropertyValueSchema,
})

export type StoreAlertProperty = z.infer<typeof StoreAlertPropertySchema>

export const SaveStoreAlertRequestSchema = z.object({
  enabled: AlertEnabledSchema,
  properties: z
    .array(StoreAlertPropertySchema)
    .meta({
      description: 'Properties to configure the alert',
      examples: [[{ propertyId: '2', propertyValue: '3' }]],
    })
    .exactOptional(),
})

export type SaveStoreAlertRequest = z.infer<typeof SaveStoreAlertRequestSchema>

export const SaveStoreAlertsRequestSchema = z
  .record(z.string(), SaveStoreAlertRequestSchema)
  .meta({ description: 'The key is the alert identifier (alertId)' })

export type SaveStoreAlertsRequest = z.infer<typeof SaveStoreAlertsRequestSchema>

export const ScheduleAutoImportRequestSchema = z
  .object({
    localTimeZoneName: z
      .string()
      .default('Romance Standard Time')
      .meta({
        description: 'If null the local time zone name will be "Romance Standard Time"',
        examples: ['Romance Standard Time'],
      })
      .exactOptional(),
    schedules: z
      .array(
        z
          .string()
          .regex(
            /(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])/,
          ),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'Indicate the time span you want to import your catalog. (i.e. "21:00:00" to import your catalog at 9PM)',
        examples: [['21:00:00', '23:00:00', '08:30:00']],
      }),
  })
  .meta({ description: 'The message request to schedule the auto import' })

export type ScheduleAutoImportRequest = z.infer<typeof ScheduleAutoImportRequestSchema>

export const SetChannelCatalogMarketplaceSettingsRequestSchema = z
  .object({ settings: ChannelCatalogMarketplaceSettingArraySchema })
  .meta({ description: 'The channel catalog marketplace settings to save' })

export type SetChannelCatalogMarketplaceSettingsRequest = z.infer<
  typeof SetChannelCatalogMarketplaceSettingsRequestSchema
>

export const SetMerchantOrderInfoListRequestItemSchema = z.intersection(
  OrderIdentifierSchema,
  z
    .looseObject({ order_MerchantOrderId: OrderMerchantOrderIdSchema })
    .refine((val) =>
      ['marketplaceTechnicalCode', 'accountId', 'beezUPOrderId'].every((key) => key in val),
    ),
)

export type SetMerchantOrderInfoListRequestItem = z.infer<
  typeof SetMerchantOrderInfoListRequestItemSchema
>

export const SetMerchantOrderInfoListRequestSchema = z.object({
  order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
  order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
  orders: z
    .array(SetMerchantOrderInfoListRequestItemSchema)
    .min(1)
    .max(100)
    .refine((val) => new Set(val).size === val.length)
    .meta({
      examples: [
        [
          {
            accountId: '1234',
            beezUPOrderId: '8D47FF1427A26B064ca98e95f644361ada5a5be0bbb3b53',
            marketplaceTechnicalCode: 'Amazon',
            order_MerchantOrderId: 'BX1234',
          },
          {
            accountId: '5678',
            beezUPOrderId: '8D47FF149F213D055f26e3c413e4c9ba5c5cfda460547a4',
            marketplaceTechnicalCode: 'Amazon',
            order_MerchantOrderId: 'BX5678',
          },
          {
            accountId: '9876',
            beezUPOrderId: '8D47FF150217B60bdec05ab61c445d1a59e3da050b52823',
            marketplaceTechnicalCode: 'Ebay',
            order_MerchantOrderId: 'BX9876',
          },
        ],
      ],
    }),
})

export type SetMerchantOrderInfoListRequest = z.infer<typeof SetMerchantOrderInfoListRequestSchema>

export const SetMerchantOrderInfoRequestSchema = z.object({
  order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
  order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
  order_MerchantOrderId: OrderMerchantOrderIdSchema,
})

export type SetMerchantOrderInfoRequest = z.infer<typeof SetMerchantOrderInfoRequestSchema>

export const StandardOfferLinksSchema = z.object({
  getOffer: LinksGetOfferLinkSchema.exactOptional(),
})

export type StandardOfferLinks = z.infer<typeof StandardOfferLinksSchema>

export const StandardOfferSchema = z.object({
  additionalClickPrice: z
    .number()
    .meta({ description: 'The additional click price', examples: ['0.1234'] })
    .exactOptional(),
  currencyCode: BeezUPCommonCurrencyCodeSchema.exactOptional(),
  fixedPrice: z
    .number()
    .meta({ description: 'The fixed price of the offer', examples: ['101.42'] })
    .exactOptional(),
  functionalities: z
    .array(OfferFunctionalitySchema)
    .meta({
      examples: [
        [
          {
            functionalityCode: 'MARKETMANA',
            maxValueInteger: '4',
            text: 'Marketplace management',
            unlimited: 'false',
          },
        ],
      ],
    })
    .exactOptional(),
  includedClick: z
    .int32()
    .meta({ description: 'The included click', examples: ['1200'] })
    .exactOptional(),
  isMostPopular: z
    .boolean()
    .meta({ description: 'UI purpose. Is the offer is the most popular', examples: ['true'] })
    .exactOptional(),
  isOldOffer: z
    .boolean()
    .meta({ description: 'Is an old offer', examples: ['false'] })
    .exactOptional(),
  links: StandardOfferLinksSchema,
  name: z.string().meta({ description: 'The offer name', examples: ['Wonder offer'] }),
  offerId: z.int32().meta({ description: 'The offer Id', examples: ['1234'] }),
  position: z
    .int32()
    .meta({ description: 'UI purpose. The position of the offer', examples: ['1'] })
    .exactOptional(),
})

export type StandardOffer = z.infer<typeof StandardOfferSchema>

export const StandardOffersLinksSchema = z.object({ self: LinksGetStandardOffersLinkSchema })

export type StandardOffersLinks = z.infer<typeof StandardOffersLinksSchema>

export const StandardOffersSchema = z.object({
  functionalities: z
    .array(FunctionalitySchema)
    .meta({
      description: 'All functionalities...',
      examples: [[{ code: 'MARKETMANA', order: '1' }]],
    }),
  links: StandardOffersLinksSchema,
  offers: z
    .array(StandardOfferSchema)
    .meta({
      description: 'All standard offers',
      examples: [
        [
          {
            additionalClickPrice: '0',
            currencyCode: 'EUR',
            fixedPrice: '101',
            functionalities: [
              {
                functionalityCode: 'MARKETMANA',
                maxValueInteger: '4',
                text: 'Marketplace management',
                unlimited: 'false',
              },
            ],
            includedClick: '1200',
            isMostPopular: 'true',
            name: 'Wonder offer',
            offerId: '1234',
            position: '1',
          },
        ],
      ],
    }),
})

export type StandardOffers = z.infer<typeof StandardOffersSchema>

export const StartManualImportRequestSchema = z
  .object({
    duplicateProductSkuConfiguration: DuplicateProductValueConfigurationSchema.exactOptional(),
    input: InputConfigurationSchema,
  })
  .meta({
    description:
      'The message request start a manual importation process. Indicate the way to handle duplicate product. Can be null if you want to reuse the configuration of the previous importation succeed.',
  })

export type StartManualImportRequest = z.infer<typeof StartManualImportRequestSchema>

export const StoreLinksSchema = z
  .object({
    deleteStore: LinksDeleteStoreLinkSchema.exactOptional(),
    self: LinksGetStoreLinkSchema.exactOptional(),
    share: LinksShareStoreLinkSchema.exactOptional(),
    shares: LinksGetStoreSharesLinkSchema.exactOptional(),
    updateStore: LinksUpdateStoreLinkSchema.exactOptional(),
  })
  .meta({ description: 'The action links for this store' })

export type StoreLinks = z.infer<typeof StoreLinksSchema>

export const StoreStatusSchema = z
  .enum(['Active', 'SystemBlocked', 'UserBlocked'])
  .meta({
    description:
      'The store status\n* Active:  When the store is active\n* SystemBlocked:  When the store is blocked by the system\n* UserBlocked: When the store is blocked on GO not on the system\n',
    examples: ['Active'],
  })

export type StoreStatus = z.infer<typeof StoreStatusSchema>

export const StoreUserRoleSchema = z
  .enum(['Owner', 'User'])
  .meta({
    description:
      'Indicates the role can have a user on a store.\n* Owner: Indicates that you are the owner of this store\n* User: Indicates that you are a simple user on this store\n',
    examples: ['User'],
  })

export type StoreUserRole = z.infer<typeof StoreUserRoleSchema>

export const StoreSchema = z.object({
  countryIsoCodeAlpha3: StoreCountryIsoCodeAlpha3Schema,
  creationUtcDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The creation date of the store', examples: ['2017-04-01T22:30:00Z'] }),
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  goVersion: z.int32().meta({ description: 'The version of GO to use', examples: ['2'] }),
  isTest: z.boolean().meta({ description: 'Is the store a test or a production store' }),
  links: StoreLinksSchema,
  name: StoreNameSchema,
  offerId: OfferIdSchema,
  offerName: z.string().meta({ description: 'The offer Name', examples: ['Premium'] }),
  ownerUserId: z
    .guid()
    .meta({
      description: 'The user id of the owner of the store',
      examples: ['00000000-0000-0000-0000-000000000000'],
    }),
  sectors: StoreSectorsSchema,
  shareCount: z
    .int()
    .meta({ description: 'The share count related to this store', examples: ['5'] }),
  status: StoreStatusSchema,
  storeId: BeezUPCommonStoreIdSchema,
  url: StoreUrlSchema,
  userRole: StoreUserRoleSchema,
})

export type Store = z.infer<typeof StoreSchema>

export const StoreAlertLinksSchema = z
  .object({ save: LinksSaveStoreAlertsLinkSchema.exactOptional() })
  .meta({ description: 'The different actions you can make on this alert' })

export type StoreAlertLinks = z.infer<typeof StoreAlertLinksSchema>

export const StoreAlertPropertyInfoSchema = z.intersection(
  StoreAlertPropertySchema,
  z
    .looseObject({
      propertyName: z
        .string()
        .meta({ description: 'The property name of the alert', examples: ['NbDays'] }),
      propertyValidationExpression: z
        .string()
        .meta({
          description: 'The regular expression related to the alert property',
          examples: ['\\b0*([1-9]|[12][0-9]|30)\\b'],
        })
        .exactOptional(),
    })
    .refine((val) => ['propertyId', 'propertyValue'].every((key) => key in val)),
)

export type StoreAlertPropertyInfo = z.infer<typeof StoreAlertPropertyInfoSchema>

export const StoreAlertSchema = z.object({
  alertId: AlertIdSchema,
  alertName: AlertNameSchema,
  enabled: AlertEnabledSchema,
  links: StoreAlertLinksSchema,
  properties: z
    .array(StoreAlertPropertyInfoSchema)
    .meta({
      description: 'The current configuration properties of the alert',
      examples: [
        [
          {
            propertyId: '2',
            propertyValidationExpression: '\\b0*([1-9]|[12][0-9]|30)\\b',
            propertyValue: '2',
          },
        ],
      ],
    })
    .exactOptional(),
})

export type StoreAlert = z.infer<typeof StoreAlertSchema>

export const StoreAlertsSchema = z.object({
  alerts: z
    .array(StoreAlertSchema)
    .meta({
      examples: [
        [
          {
            alertId: '8',
            alertName: 'NoImportSinceXDays',
            isActive: 'true',
            properties: [
              {
                propertyId: '2',
                propertyValidationExpression: '\\b0*([1-9]|[12][0-9]|30)\\b',
                propertyValue: '2',
              },
            ],
          },
        ],
      ],
    })
    .exactOptional(),
})

export type StoreAlerts = z.infer<typeof StoreAlertsSchema>

export const StoreIdSchema = z.guid().meta({ description: 'The store identifier' })

export type StoreId = z.infer<typeof StoreIdSchema>

export const StoreListLinksSchema = z
  .object({
    createStore: LinksCreateStoreLinkSchema.exactOptional(),
    self: LinksGetStoresLinkSchema.exactOptional(),
  })
  .meta({ description: 'The action links you can do globally on stores' })

export type StoreListLinks = z.infer<typeof StoreListLinksSchema>

export const StoreListSchema = z.object({
  links: StoreListLinksSchema,
  stores: z.array(StoreSchema),
})

export type StoreList = z.infer<typeof StoreListSchema>

export const StoreShareLinksSchema = z
  .object({ deleteShare: LinksDeleteStoreShareLinkSchema.exactOptional() })
  .meta({ description: 'The different actions you can make on this store share' })

export type StoreShareLinks = z.infer<typeof StoreShareLinksSchema>

export const StoreShareSchema = z.object({
  links: StoreShareLinksSchema,
  userId: BeezUPCommonUserIdSchema,
  userRole: StoreUserRoleSchema,
})

export type StoreShare = z.infer<typeof StoreShareSchema>

export const StoreSharesLinksSchema = z.object({
  self: LinksGetStoreSharesLinkSchema.exactOptional(),
  share: LinksShareStoreLinkSchema.exactOptional(),
})

export type StoreSharesLinks = z.infer<typeof StoreSharesLinksSchema>

export const StoreSharesSchema = z.object({
  links: StoreSharesLinksSchema,
  shares: z.array(StoreShareSchema),
})

export type StoreShares = z.infer<typeof StoreSharesSchema>

export const StoreTrackingStatusSchema = z.object({
  clickSynchronizationUtcDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The utc date of the latest synchronized click',
      examples: ['2016-08-29T09:12:33.001Z'],
    })
    .exactOptional(),
  marketplaceOrderSynchonizationUtcDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The utc date of the latest synchronized marketplace order',
      examples: ['2016-08-29T09:12:33.001Z'],
    })
    .exactOptional(),
  orderSynchonizationUtcDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The utc date of the latest synchronized order',
      examples: ['2016-08-29T09:12:33.001Z'],
    })
    .exactOptional(),
})

export type StoreTrackingStatus = z.infer<typeof StoreTrackingStatusSchema>

export const SubscriptionIdSchema = z
  .guid()
  .meta({ description: 'The identifier of the subscription to the orders for a merchant' })

export type SubscriptionId = z.infer<typeof SubscriptionIdSchema>

export const SubscriptionStatusSchema = z
  .enum(['active', 'inactive'])
  .meta({ description: 'The status of your subscription', examples: ['active'] })

export type SubscriptionStatus = z.infer<typeof SubscriptionStatusSchema>

export const SubscriptionSchema = z
  .object({
    consumerHealthStatus: ConsumptionAvailabilityStatusSchema.exactOptional(),
    consumerLastRequestSentUri: HttpUrlSchema.exactOptional(),
    consumerUnvailableSinceUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'This date indicates since when the subscription consumer is unavailable',
      })
      .exactOptional(),
    id: SubscriptionIdSchema,
    lastErrorMessage: ErrorResponseMessageSchema.exactOptional(),
    lastOrderPushedModificationUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'This modification date correspond to the last order pushed by your subscription consumer',
      })
      .exactOptional(),
    lastRetryUtcDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The last date we retry to send orders' })
      .exactOptional(),
    lastSuccessfulOrderPushedUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date of the last pushed order successfully received by your subscription consumer',
      })
      .exactOptional(),
    maxRetryCount: z
      .int()
      .meta({
        description:
          'The maximum BeezUP will retry to push orders. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
      })
      .exactOptional(),
    merchantApplicationName: SubscriptionMerchantApplicationNameSchema,
    merchantApplicationVersion: SubscriptionMerchantApplicationVersionSchema,
    merchantEmailAlert: EmailSchema.exactOptional(),
    name: SubscriptionNameSchema,
    nextScheduledRetryUtcDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The next scheduled  date we retry to send orders' })
      .exactOptional(),
    recoverBeginPeriodOrderLastModificationUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Recover existing orders using the begin period order last modification date. If not set then you will receive new/updated orders in real-time.',
      })
      .exactOptional(),
    recoverEndPeriodOrderLastModificationUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Recover existing orders using the begin and the end period order last modification date.\nOtherwise, you will receive new/updated orders in real-time.\n',
      })
      .exactOptional(),
    retryCount: z
      .int()
      .meta({
        description:
          'The retry count. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
      })
      .exactOptional(),
    status: SubscriptionStatusSchema,
    targetUrl: HttpUrlSchema,
  })
  .meta({ description: 'The subscription definition' })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const SubscriptionLinksSchema = z.object({
  activate: Link3Schema.exactOptional(),
  deactivate: Link3Schema.exactOptional(),
  delete: Link3Schema.exactOptional(),
  reporting: Link3Schema.exactOptional(),
  retry: Link3Schema.exactOptional(),
})

export type SubscriptionLinks = z.infer<typeof SubscriptionLinksSchema>

export const SubscriptionIndexSchema = z.intersection(
  SubscriptionSchema,
  z.object({ links: SubscriptionLinksSchema.exactOptional() }),
)

export type SubscriptionIndex = z.infer<typeof SubscriptionIndexSchema>

export const SubscriptionPushReportingSchema = z
  .object({
    duration: z.string().meta({ description: 'The duration of the push operation' }),
    errorMessage: ErrorResponseMessageSchema.exactOptional(),
    eventId: MessageIdSchema,
    httpStatus: z
      .int32()
      .meta({ description: 'The HTTP status received from the consumer' })
      .exactOptional(),
    lastOrderModificationUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'This modification date correspond to the last order pushed by your subscription consumer',
      }),
    maxRetryCount: z
      .int()
      .meta({
        description:
          'The maximum BeezUP will retry to push orders. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
      })
      .exactOptional(),
    nextScheduledRetryUtcDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The next scheduled  date we retry to send orders' })
      .exactOptional(),
    orderCount: z.int32().meta({ description: 'The order count sent' }),
    requestUri: HttpUrlSchema.exactOptional(),
    responseUri: HttpUrlSchema.exactOptional(),
    retryCount: z
      .int()
      .meta({
        description:
          'The retry count. When we the retry count will reach maximum retry count, the subscription will be deactivated.',
      })
      .exactOptional(),
    subscriptionId: SubscriptionIdSchema,
    succeed: z.boolean().meta({ description: 'Indicates if the push operation has succeed' }),
  })
  .meta({ description: 'The subscription push reporting' })

export type SubscriptionPushReporting = z.infer<typeof SubscriptionPushReportingSchema>

export const TerminateContractSchema = z
  .object({
    contractTerminationReason: ContractTerminationReasonSchema.exactOptional(),
    contractTerminationReasonType: ContractTerminationReasonTypeSchema,
  })
  .meta({ description: 'The contract termination info' })

export type TerminateContract = z.infer<typeof TerminateContractSchema>

export const TrackedClickSchema = z.object({
  channel: BeezUPCommonChannelBasicInfoSchema,
  ipAddress: z
    .string()
    .meta({ description: 'The user IP address for the click', examples: ['127.0.0.1'] }),
  product: BeezUPCommonProductBasicInfoSchema,
  utcDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The utc date of the click', examples: ['2016-08-29T09:12:33.001Z'] }),
})

export type TrackedClick = z.infer<typeof TrackedClickSchema>

export const TrackedClicksSchema = z.object({ clicks: z.array(TrackedClickSchema) })

export type TrackedClicks = z.infer<typeof TrackedClicksSchema>

export const TrackedExternalOrderProductSchema = z.object({
  margin: z
    .string()
    .meta({
      description:
        "The product's margin for the external order. This property is voluntarily a string because the value could be an invalid one",
      examples: ['9.66'],
    })
    .exactOptional(),
  productActive: z
    .boolean()
    .meta({
      description:
        "We tried to get the catalog product if it's still active based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.",
      examples: ['true'],
    })
    .exactOptional(),
  productId: z
    .guid()
    .meta({
      description:
        'We tried to get the catalog product identifier based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.',
      examples: ['6d469a54-8426-4855-abc2-9e062e2056b9'],
    })
    .exactOptional(),
  productImageUrl: z
    .url()
    .meta({
      description:
        'We tried to get the catalog product image Url based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.',
      examples: [
        'http://cdn3.sarenza.net/static/_img/productsV4/0000010744/MD_0000010744_29411_09.jpg?201308142051',
      ],
    })
    .exactOptional(),
  productSku: z
    .string()
    .meta({
      description: 'The product sku received for the external order',
      examples: ['something'],
    }),
  productTitle: z
    .string()
    .meta({
      description:
        'We tried to get the catalog product title based on the product SKU. This property can be null, if we cannot found the product. This is possible if the product is not referenced in the imported catalog.',
      examples: ['Something great'],
    })
    .exactOptional(),
  quantity: z
    .string()
    .meta({
      description:
        'The quantity of this product for the external order. This property is voluntarily a string because the value could be an invalid one',
      examples: ['1.00'],
    })
    .exactOptional(),
  unitPrice: z
    .string()
    .meta({
      description:
        "The product's unit price for the external order. This property is voluntarily a string because the value could be an invalid one.",
      examples: ['101.42'],
    })
    .exactOptional(),
})

export type TrackedExternalOrderProduct = z.infer<typeof TrackedExternalOrderProductSchema>

export const TrackedExternalOrderSchema = z.object({
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  merchantOrderId: z
    .string()
    .meta({ description: 'The merchant order identifier', examples: ['My_Order_Merchant_Id'] }),
  paymentValidated: z
    .boolean()
    .meta({
      description: 'Indicate if the payment of this external order has been validated or not',
      examples: ['false'],
    }),
  products: z
    .array(TrackedExternalOrderProductSchema)
    .meta({
      description: 'Can be null. The product list included in the external order',
      examples: [
        [
          {
            margin: '9',
            merchantOrderId: 'My_Merchant_Order_Id',
            productActive: 'true',
            productImageUrl:
              'http://cdn3.sarenza.net/static/_img/productsV4/0000010744/MD_0000010744_29411_09.jpg?201308142051',
            productSku: 'something',
            productTitle: 'Something great',
            quantity: '1',
            unitPrice: '101',
          },
        ],
      ],
    })
    .exactOptional(),
  totalAmount: z
    .number()
    .meta({ description: 'The total amount of the external order', examples: ['101.42'] }),
  utcDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The utc date of the external order',
      examples: ['2016-08-29T09:12:33.001Z'],
    }),
  visitorId: z
    .string()
    .meta({
      description: 'Can be null. The visitor identifier of the external order',
      examples: ['A_VISITOR_ID'],
    })
    .exactOptional(),
})

export type TrackedExternalOrder = z.infer<typeof TrackedExternalOrderSchema>

export const TrackedExternalOrdersSchema = z.object({
  externalOrders: z.array(TrackedExternalOrderSchema),
})

export type TrackedExternalOrders = z.infer<typeof TrackedExternalOrdersSchema>

export const TrackedOrderProductSchema = z.intersection(
  BeezUPCommonProductBasicInfoSchema,
  z
    .looseObject({
      margin: z
        .number()
        .meta({ description: "The product's margin for the order", examples: ['9.66'] }),
      quantity: z
        .number()
        .meta({ description: 'The quantity of this product for the order', examples: ['1.0'] }),
      unitPrice: z
        .number()
        .meta({ description: "The product's unit price for the order", examples: ['101.42'] }),
    })
    .refine((val) =>
      ['productId', 'productSku', 'productTitle', 'productImageUrl', 'productExists'].every(
        (key) => key in val,
      ),
    ),
)

export type TrackedOrderProduct = z.infer<typeof TrackedOrderProductSchema>

export const TrackedOrderSchema = z.object({
  channel: BeezUPCommonChannelBasicInfoSchema,
  currencyCode: BeezUPCommonCurrencyCodeSchema,
  merchantOrderId: z
    .string()
    .meta({ description: 'The merchant order identifier', examples: ['My_Merchant_Order_Id'] }),
  paymentValidated: z
    .boolean()
    .meta({
      description: 'Indicate if the payment of this order has been validated or not',
      examples: ['false'],
    }),
  products: z
    .array(TrackedOrderProductSchema)
    .meta({
      description: 'The product list of this order',
      examples: [
        [
          {
            margin: '9',
            productActive: 'true',
            productId: '00000000-0000-0000-0000-000000000000',
            productImageUrl:
              'http://i2.cdscdn.com/pdt2/3/9/0/1/550x550/hai6901018043390/rw/haier-b20fwrss-refrigerateur-americain.jpg',
            productSku: 'SKU123345',
            productTitle: 'My super product title',
            quantity: '1',
            unitPrice: '101',
          },
        ],
      ],
    }),
  totalAmount: z
    .number()
    .meta({ description: 'The total amount of the order', examples: ['101.42'] }),
  utcDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The utc date of the order', examples: ['2016-08-29T09:12:33.001Z'] }),
})

export type TrackedOrder = z.infer<typeof TrackedOrderSchema>

export const TrackedOrdersSchema = z.object({ orders: z.array(TrackedOrderSchema) })

export type TrackedOrders = z.infer<typeof TrackedOrdersSchema>

export const TrackingStatusSchema = z.object({
  clickSynchronizationUtcDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The utc date of the latest synchronized click',
      examples: ['2016-08-29T09:12:33.001Z'],
    }),
  marketplaceOrderSynchonizationUtcDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The utc date of the latest synchronized marketplace order',
      examples: ['2016-08-29T09:12:33.001Z'],
    }),
  orderSynchonizationUtcDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The utc date of the latest synchronized order',
      examples: ['2016-08-29T09:12:33.001Z'],
    }),
})

export type TrackingStatus = z.infer<typeof TrackingStatusSchema>

export const UnmapCategoryRequestSchema = z
  .object({ catalogCategoryPath: BeezUPCommonCatalogCategoryPathSchema })
  .meta({
    description: 'The request message to unmap a catalog category path to a channel category path',
  })

export type UnmapCategoryRequest = z.infer<typeof UnmapCategoryRequestSchema>

export const UpdateRuleRequestSchema = z
  .object({
    endUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Not required. The end validity utc date of the rule',
        examples: ['2016-08-29T09:12:33.001Z'],
      })
      .exactOptional(),
    ruleName: z
      .string()
      .meta({ description: 'The name of the rule', examples: ['My Rule Renamed'] }),
    startUtcDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Not required. The start validity utc date of the rule.',
        examples: ['2016-08-29T09:12:33.001Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'This update will replace the following values.' })

export type UpdateRuleRequest = z.infer<typeof UpdateRuleRequestSchema>

export const UpdateStoreRequestSchema = z.object({
  name: StoreNameSchema,
  sectors: StoreSectorsSchema,
  url: StoreUrlSchema,
})

export type UpdateStoreRequest = z.infer<typeof UpdateStoreRequestSchema>

export const UpgradeOfferRequiredSchema = z
  .object({
    offerId: z.int32().meta({ description: 'The offer identifier required', examples: ['9'] }),
  })
  .meta({
    description: 'The message contains the offer identifier required to execute this operation',
  })

export type UpgradeOfferRequired = z.infer<typeof UpgradeOfferRequiredSchema>

export const UserFriendInfoSchema = z.object({
  company: z
    .string()
    .meta({ description: "Your friend's user company name", examples: ['World company'] }),
  countryIsoCodeAlpha3: FriendCountryIsoCodeAlpha3Schema,
  email: FriendEmailSchema,
  firstName: z
    .string()
    .meta({ description: "Your friend's user first name", examples: ['Bogart'] }),
  lastName: z
    .string()
    .meta({ description: "Your friend's user last name", examples: ['Humphrey'] }),
  profilePictureUrl: FriendProfilePictureUrlSchema.exactOptional(),
  userId: z
    .guid()
    .meta({
      description: "Your friend's user id",
      examples: ['00c4a9d2-fc8e-4b3d-8e52-c4f276245bc1'],
    }),
  whatIDo: z
    .string()
    .meta({
      description: "Your friend's user occupation in his company",
      examples: ["I'm an actor..."],
    })
    .exactOptional(),
})

export type UserFriendInfo = z.infer<typeof UserFriendInfoSchema>

export const UserIdSchema = z
  .guid()
  .meta({ description: 'The user identifier', examples: ['8a7fbdec-9e71-472e-9974-27d5c1d57cf8'] })

export type UserId = z.infer<typeof UserIdSchema>

export const UserListOfValuesResponseLinksSchema = z.object({
  self: LinksGetUserListOfValuesLinkSchema.exactOptional(),
})

export type UserListOfValuesResponseLinks = z.infer<typeof UserListOfValuesResponseLinksSchema>

export const UserListOfValuesResponseSchema = z.object({
  items: z.array(BeezUPCommonListOfValueItemSchema).exactOptional(),
  links: UserListOfValuesResponseLinksSchema.exactOptional(),
})

export type UserListOfValuesResponse = z.infer<typeof UserListOfValuesResponseSchema>

export const UserLovLinksSchema = z
  .record(z.string(), LinksGetUserListOfValuesLinkSchema)
  .meta({ description: 'List of lov link. The key is the list name.' })

export type UserLovLinks = z.infer<typeof UserLovLinksSchema>

export const UserLovIndexLinksSchema = z.object({
  lists: UserLovLinksSchema.exactOptional(),
  self: LinksGetUserLovIndexLinkSchema.exactOptional(),
})

export type UserLovIndexLinks = z.infer<typeof UserLovIndexLinksSchema>

export const UserLovIndexSchema = z.object({ links: UserLovIndexLinksSchema.exactOptional() })

export type UserLovIndex = z.infer<typeof UserLovIndexSchema>

export const ZendeskTokenSchema = z
  .object({
    token: z
      .string()
      .meta({
        description: 'A JWT token build from your name and email to use on Zendesk',
        examples: [
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'JWT token to access Zendesk restricted help center' })

export type ZendeskToken = z.infer<typeof ZendeskTokenSchema>

export const AcceptEncodingRequiredParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const AcceptLanguageParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const AccountIdParamsSchema = z.string()
export const AccountIdParameterParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.int32(),
)
export const BeezUPOrderIdParameterParamsSchema = z.uuid()
export const BeezUPOrderUUIDParamsSchema = z.string()
export const CatalogColumnIdParamsSchema = z.guid()
export const ChangeOrderTypeParameterParamsSchema = z.string()
export const ChannelCatalogIdParameterParamsSchema = z.guid()
export const ChannelIdParameterParamsSchema = z.guid()
export const CustomColumnIdParamsSchema = z.guid()
export const ExecutionIdParamsSchema = z.guid()
export const ExportFormatInQueryGeneralParameterParamsSchema = z.enum(['xlsx', 'csv'])
export const GroupIdParameterParamsSchema = z.guid()
export const IfMatchParameterParamsSchema = z.string()
export const IfNoneMatchParameterParamsSchema = z.string()
export const MarketplaceTechnicalCodeParamsSchema = z.string()
export const MarketplaceTechnicalCodeParameterParamsSchema = z.string()
export const OptimisationActionNameGeneralParametersParamsSchema = z.enum(['reenable', 'disable'])
export const PageNumberQueryStrngParameterParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.int32().min(1),
)
export const PageSizeQueryStrngParameterParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.int32().min(25).max(100),
)
export const ProductIdParameterParamsSchema = z.guid()
export const ProductSampleIndexParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.int32().min(0).max(99),
)
export const ReportFilterIdOnlyGeneralParametersParamsSchema = z.guid()
export const RuleIdOnlyGeneralParametersParamsSchema = z.guid()
export const StoreIdOnlyGeneralParametersParamsSchema = z.guid()
export const StoreIdsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const SubscriptionIdPathParameterParamsSchema = z.string()
export const TestModeInQueryParameterParamsSchema = z.stringbool().default(false)
export const UserNameInQueryParameterParamsSchema = z.string()

export const ApiKeySecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}

export const OptimiseByCategoryRequestRequestBody = {
  content: {
    'application/json': {
      schema: z
        .array(z.guid())
        .length(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({ examples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']] }),
    },
  },
  description: 'The channel identifier list concerned by this optimisation',
}
export const ChangeOrderListRequestRequestBody = {
  content: { 'application/json': { schema: ChangeOrderListRequestSchema } },
  required: true,
}
export const ChangeOrderRequestRequestBody = {
  content: { 'application/json': { schema: ChangeOrderRequestSchema } },
}
export const ChangeUserColumnNameRequestRequestBody = {
  content: { 'application/json': { schema: ChangeUserColumnNameRequestSchema } },
  required: true,
}
export const ClearMerchantOrderInfoListRequestRequestBody = {
  content: { 'application/json': { schema: ClearMerchantOrderInfoListRequestSchema } },
  required: true,
}
export const GetChannelCatalogProductInfoListRequestRequestBody = {
  content: { 'application/json': { schema: GetChannelCatalogProductInfoListRequestSchema } },
  description: 'The channel catalog product list filter',
  required: true,
}
export const MapBeezUPColumnRequestRequestBody = {
  content: { 'application/json': { schema: MapBeezUPColumnRequestSchema } },
  required: true,
}
export const OrderInvoiceDesignSettingsRequestBody = {
  content: { 'application/json': { schema: OrderInvoiceDesignSettingsSchema } },
  required: true,
}
export const OrderListRequestRequestBody = {
  content: { 'application/json': { schema: OrderListRequestSchema } },
  required: true,
}
export const ReportByDayRequestRequestBody = {
  content: { 'application/json': { schema: ReportByDayRequestSchema } },
  required: true,
}
export const SetMerchantOrderInfoListRequestRequestBody = {
  content: { 'application/json': { schema: SetMerchantOrderInfoListRequestSchema } },
  required: true,
}
export const SetMerchantOrderInfoRequestRequestBody = {
  content: { 'application/json': { schema: SetMerchantOrderInfoRequestSchema } },
  required: true,
}

export const _304NotModifiedResponse = {
  description:
    'The ETag sent in the http header If-None-Match did not change. So you are up to date !',
  headers: {
    ETag: {
      description:
        'ETag value to identify the current version of the resource\\\nFor more details go to this link: http://tools.ietf.org/html/rfc7232#section-2.3\n',
      schema: z.string(),
    },
    'Last-Modified': {
      description:
        'Last modification UTC date of the resource\\\nFor more details go to this link: https://tools.ietf.org/html/rfc7232#section-2.2\n',
      schema: z.iso.datetime({ offset: true }),
    },
  },
}
export const _412PreConditionFailedResponse = {
  description:
    'The ETag sent in the http header If-Match did not match with the current version. Please refresh the information related to this resource.',
  headers: {
    ETag: {
      description:
        'The ETag value to identify the resource.\\\nFor more details go to this link: http://tools.ietf.org/html/rfc7232#section-2.3\n',
      schema: z.string(),
    },
  },
}
export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: BeezUPCommonErrorResponseMessageSchema } },
  description: 'Invalid request',
}
export const GeneralErrorResponse = {
  content: { 'application/json': { schema: BeezUPCommonErrorResponseMessageSchema } },
  description: 'Occurs when something goes wrong',
}
export const StoreNotFoundResponseResponse = {
  content: { 'application/json': { schema: BeezUPCommonErrorResponseMessageSchema } },
  description: 'Store or resource not found',
}
export const GenerateBatchOrderInvoiceErrorResponseResponse = {
  content: {
    'application/json': { schema: z.array(GenerateBatchOrderInvoiceErrorResponseItemSchema) },
  },
  description: 'GenerateBatchOrderInvoiceErrorResponse',
}
export const ImportAlreadyInProgressResponse = {
  content: { 'application/json': { schema: ImportAlreadyInProgressResponseSchema } },
  description: 'A catalog importation is already in progress!',
}
export const ImportStartedResponse = {
  content: { 'application/json': { schema: LinksImportationGetImportationMonitoringLinkSchema } },
  description: 'Catalog importation started',
  headers: {
    Location: {
      description: 'The location of the new resource to poll',
      schema: z.string(),
      'x-example':
        '/v2/user/catalogs/a42b780d-4585-4566-800e-4d77a4d6f8a3/importations/222ef571-bdb7-436d-a01a-e5a0e9161c0c',
    },
    'Retry-After': {
      description: 'The duration in second to wait before polling this resource',
      schema: z.int().min(5).default(5),
      'x-example': '5',
    },
  },
}
export const OrderGenerateForbiddenResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description:
    'OwnerId not authorized\nThe required order invoice settings have not been set\nBeezUPOrderStatus forbidden\n',
  'x-exceptions': [
    'MultipleOwnerIdsException',
    'UserNotOwnerException',
    'OrderInvoiceDesignSettingsNotFoundException',
    'OrderInvoiceGeneralSettingsNotFoundException',
    'OrderInvoiceGenerationBeezUPOrderStatusForbiddenException',
  ],
}
export const OrderGenerateTooManyRequestsResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'Too many Requests. Please retry in a few seconds\n',
  'x-exceptions': ['OrderInvoiceTooManyRequestsException'],
}
export const OrderInvoiceConflictResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The InvoiceNumber is already used\nThere is already an invoice for this order\n',
  'x-exceptions': ['OrderInvoiceNumberAlreadyUsedException', 'OrderAlreadyHasInvoiceException'],
}
export const OrderInvoiceDesignSettingsNotFoundResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The order invoice design is not found\n',
  'x-exceptions': ['OrderInvoiceDesignSettingsNotFoundException'],
}
export const OrderInvoiceGeneralSettingsNotFoundResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The order invoice general settings are not found\n',
  'x-exceptions': ['OrderInvoiceGeneralSettingsNotFoundException'],
}
export const OrderInvoiceNotFoundResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The order invoice does not exist\n',
  'x-exceptions': ['OrderInvoiceNotFoundException'],
}
export const OrderNotFoundResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The order cannot be retrieved\n',
  'x-exceptions': ['OrderNotFoundException'],
}
export const OrderSubscriptionTargetNotAvailableResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The target url is not available',
  'x-exceptions': ['OrderSubscriptionTargetNotAvailableException'],
}
export const OwnerIdNotAuthorizedResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The ownerId is not found or not authorized',
  'x-exceptions': ['UserNotOwnerException'],
}
export const ProcessingResponseResponse = {
  description:
    'The marketplace configuration related to this channel catalog is currently in progress. Please retry later.',
  headers: {
    'Retry-After': {
      description: 'Indicate the duration to before the next retry in second.',
      schema: z.int32(),
      'x-example': '120',
    },
  },
}
export const RetryRejectedResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description:
    'The subscription is deactivated or your subscription consumption availability status is available.',
  'x-exceptions': ['OrderSubscriptionRetryRejectedException'],
}
export const SaveOrderInvoiceDesignSettingsBadRequestResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The design did not pass the validation\n',
  'x-exceptions': ['OrderInvoiceDesignSettingsValidationFailedException'],
}
export const SaveOrderInvoiceGeneralSettingsBadRequestResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The settingsgeneral did not pass the validation\n',
  'x-exceptions': ['OrderInvoiceGeneralSettingsValidationFailedException'],
}
export const SubscriptionAlreadyExistsResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The subscription id is already used.',
  'x-exceptions': ['OrderSubscriptionAlreadyExistsException'],
}
export const SubscriptionNotFoundResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseMessageSchema } },
  description: 'The subscription is not found',
  'x-exceptions': ['OrderSubscriptionNotFoundException'],
}

export const postOrdersV3BatchesChangeOrdersHandler = defineHandler({
  query: z.object({
    userName: z.string(),
    testMode: z.stringbool().default(false).exactOptional(),
  }),
  json: ChangeOrderListRequestSchema,
  response: BatchOrderOperationResponseSchema,
})

export const postOrdersV3BatchesChangeOrdersChangeOrderTypeHandler = defineHandler({
  param: z.object({ changeOrderType: z.string() }),
  query: z.object({
    userName: z.string(),
    testMode: z.stringbool().default(false).exactOptional(),
  }),
  json: ChangeOrderListRequestV2Schema,
  response: BatchOrderOperationResponseSchema,
})

export const postOrdersV3BatchesClearMerchantOrderInfosHandler = defineHandler({
  query: z.object({ testMode: z.stringbool().default(false).exactOptional() }),
  json: ClearMerchantOrderInfoListRequestSchema,
  response: BatchOrderOperationResponseSchema,
})

export const postOrdersV3BatchesSetMerchantOrderInfosHandler = defineHandler({
  query: z.object({ testMode: z.stringbool().default(false).exactOptional() }),
  json: SetMerchantOrderInfoListRequestSchema,
  response: BatchOrderOperationResponseSchema,
})

export const postOrdersV3HarvestHandler = defineHandler({
  query: z.object({ storeId: z.string().exactOptional() }),
})

export const postOrdersV3ListFullHandler = defineHandler({
  header: z.object({ 'accept-encoding': z.string() }),
  json: OrderListRequestSchema,
  response: OrderListFullWithLinksSchema,
})

export const postOrdersV3ListLightHandler = defineHandler({
  json: OrderListRequestSchema,
  response: OrderListLightWithLinksSchema,
})

export const getOrdersV3LovOrderManagementReadyMarketplaceBusinessCodeHandler = defineHandler({
  query: z.object({
    storeIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: OMReadyMarketplaceBusinessCodeResponseSchema,
})

export const getOrdersV3StatusHandler = defineHandler({
  query: z.object({
    storeIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: AccountSynchronizationListSchema,
})

export const postOrdersV3MarketplaceTechnicalCodeAccountIdHarvestHandler = defineHandler({
  param: z.object({
    marketplaceTechnicalCode: z.string(),
    accountId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    marketplaceOrderId: z.string().exactOptional(),
    beezUPOrderId: z.string().exactOptional(),
  }),
})

export const getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHandler = defineHandler({
  param: z.object({
    marketplaceTechnicalCode: z.string(),
    accountId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    beezUPOrderId: z.uuid(),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: OrderWithLinksSchema,
})

export const headOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHandler = defineHandler({
  param: z.object({
    marketplaceTechnicalCode: z.string(),
    accountId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    beezUPOrderId: z.uuid(),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
})

export const postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoHandler =
  defineHandler({
    param: z.object({
      marketplaceTechnicalCode: z.string(),
      accountId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      beezUPOrderId: z.uuid(),
    }),
    query: z.object({ testMode: z.stringbool().default(false).exactOptional() }),
  })

export const postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestHandler =
  defineHandler({
    param: z.object({
      marketplaceTechnicalCode: z.string(),
      accountId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      beezUPOrderId: z.uuid(),
    }),
  })

export const getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryHandler =
  defineHandler({
    param: z.object({
      marketplaceTechnicalCode: z.string(),
      accountId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      beezUPOrderId: z.uuid(),
    }),
    response: OrderHistorySchema,
  })

export const getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUIDHandler =
  defineHandler({
    param: z.object({
      marketplaceTechnicalCode: z.string(),
      accountId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      beezUPOrderId: z.uuid(),
      orderChangeExecutionUUID: z.string(),
    }),
    response: ChangeOrderReportingSchema,
  })

export const postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoHandler =
  defineHandler({
    param: z.object({
      marketplaceTechnicalCode: z.string(),
      accountId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      beezUPOrderId: z.uuid(),
    }),
    query: z.object({ testMode: z.stringbool().default(false).exactOptional() }),
    json: SetMerchantOrderInfoRequestSchema,
  })

export const postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeHandler =
  defineHandler({
    param: z.object({
      marketplaceTechnicalCode: z.string(),
      accountId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      beezUPOrderId: z.uuid(),
      changeOrderType: z.string(),
    }),
    query: z.object({
      userName: z.string(),
      testMode: z.stringbool().default(false).exactOptional(),
    }),
    json: ChangeOrderRequestSchema,
  })

export const getV2PublicChannelsIndexHandler = defineHandler({
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: PublicChannelIndexSchema,
})

export const getV2PublicChannelsCountryIsoCodeHandler = defineHandler({
  param: z.object({ countryIsoCode: z.string() }),
  header: z.object({
    'accept-encoding': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    'if-none-match': z.string().exactOptional(),
  }),
  response: PublicChannelInfoListSchema,
})

export const getV2PublicLovIndexHandler = defineHandler({
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: PublicLovIndexSchema,
})

export const getV2PublicLovListNameHandler = defineHandler({
  param: z.object({ listName: z.string() }),
  header: z.object({
    'accept-language': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'if-none-match': z.string().exactOptional(),
  }),
  response: PublicListOfValuesResponseSchema,
})

export const postV2PublicSecurityLoginHandler = defineHandler({
  json: LoginRequestSchema,
  response: ApiCredentialsSchema,
})

export const postV2PublicSecurityLostpasswordHandler = defineHandler({
  json: BeezUPCommonEmailSchema,
})

export const postV2PublicSecurityRegisterHandler = defineHandler({ json: RegisterRequestSchema })

export const getV2UserAnalyticsIndexHandler = defineHandler({ response: AnalyticsIndexSchema })

export const postV2UserAnalyticsReportsBydayHandler = defineHandler({
  json: ReportByDayRequestSchema,
  response: ReportByDayPerStoreResponseSchema,
})

export const getV2UserAnalyticsTrackingStatusHandler = defineHandler({
  response: TrackingStatusSchema,
})

export const getV2UserAnalyticsStoreIdHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  response: AnalyticsStoreIndexSchema,
})

export const postV2UserAnalyticsStoreIdOptimisationsAllActionNameHandler = defineHandler({
  param: z.object({ storeId: z.guid(), actionName: z.enum(['reenable', 'disable']) }),
  json: OptimiseAllRequestSchema,
})

export const postV2UserAnalyticsStoreIdOptimisationsBycategoryCatalogCategoryIdActionNameHandler =
  defineHandler({
    param: z.object({
      storeId: z.guid(),
      catalogCategoryId: z.guid(),
      actionName: z.enum(['reenable', 'disable']),
    }),
    json: z
      .array(z.guid())
      .length(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ examples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']] }),
  })

export const postV2UserAnalyticsStoreIdOptimisationsBychannelChannelIdActionNameHandler =
  defineHandler({
    param: z.object({
      storeId: z.guid(),
      channelId: z.guid(),
      actionName: z.enum(['reenable', 'disable']),
    }),
  })

export const postV2UserAnalyticsStoreIdOptimisationsByproductProductIdActionNameHandler =
  defineHandler({
    param: z.object({
      storeId: z.guid(),
      productId: z.guid(),
      actionName: z.enum(['reenable', 'disable']),
    }),
    json: z
      .array(z.guid())
      .length(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ examples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']] }),
  })

export const postV2UserAnalyticsStoreIdOptimisationsCopyHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  json: CopyOptimisationRequestSchema,
  response: CopyOptimisationResponseSchema,
})

export const postV2UserAnalyticsStoreIdOptimisationsActionNameHandler = defineHandler({
  param: z.object({ storeId: z.guid(), actionName: z.enum(['reenable', 'disable']) }),
  json: OptimiseRequestSchema,
})

export const postV2UserAnalyticsStoreIdReportsBycategoryHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  json: ReportByCategoryRequestSchema,
  response: ReportByCategoryResponseSchema,
})

export const postV2UserAnalyticsStoreIdReportsBychannelHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  json: ReportByChannelRequestSchema,
  response: ReportByChannelResponseSchema,
})

export const postV2UserAnalyticsStoreIdReportsBydayHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  json: ReportByDayRequestSchema,
  response: ReportByDayResponseSchema,
})

export const postV2UserAnalyticsStoreIdReportsByproductHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  json: ReportByProductRequestSchema,
  response: ReportByProductResponseSchema,
})

export const getV2UserAnalyticsStoreIdReportsFiltersHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  response: ReportFilterListSchema,
})

export const getV2UserAnalyticsStoreIdReportsFiltersReportFilterIdHandler = defineHandler({
  param: z.object({ storeId: z.guid(), reportFilterId: z.guid() }),
  response: ReportFilterSchema,
})

export const putV2UserAnalyticsStoreIdReportsFiltersReportFilterIdHandler = defineHandler({
  param: z.object({ storeId: z.guid(), reportFilterId: z.guid() }),
  json: SaveReportFilterRequestSchema,
})

export const deleteV2UserAnalyticsStoreIdReportsFiltersReportFilterIdHandler = defineHandler({
  param: z.object({ storeId: z.guid(), reportFilterId: z.guid() }),
})

export const getV2UserAnalyticsStoreIdRulesHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  response: RuleListSchema,
})

export const postV2UserAnalyticsStoreIdRulesHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  json: CreateRuleRequestSchema,
})

export const getV2UserAnalyticsStoreIdRulesExecutionsHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(10).max(100),
      )
      .default(10),
  }),
  response: RuleExecutionReportingsSchema,
})

export const postV2UserAnalyticsStoreIdRulesRunHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
})

export const getV2UserAnalyticsStoreIdRulesRuleIdHandler = defineHandler({
  param: z.object({ storeId: z.guid(), ruleId: z.guid() }),
  response: RuleSchema,
})

export const deleteV2UserAnalyticsStoreIdRulesRuleIdHandler = defineHandler({
  param: z.object({ storeId: z.guid(), ruleId: z.guid() }),
})

export const patchV2UserAnalyticsStoreIdRulesRuleIdHandler = defineHandler({
  param: z.object({ storeId: z.guid(), ruleId: z.guid() }),
  json: UpdateRuleRequestSchema,
})

export const postV2UserAnalyticsStoreIdRulesRuleIdDisableHandler = defineHandler({
  param: z.object({ storeId: z.guid(), ruleId: z.guid() }),
})

export const postV2UserAnalyticsStoreIdRulesRuleIdEnableHandler = defineHandler({
  param: z.object({ storeId: z.guid(), ruleId: z.guid() }),
})

export const postV2UserAnalyticsStoreIdRulesRuleIdMovedownHandler = defineHandler({
  param: z.object({ storeId: z.guid(), ruleId: z.guid() }),
})

export const postV2UserAnalyticsStoreIdRulesRuleIdMoveupHandler = defineHandler({
  param: z.object({ storeId: z.guid(), ruleId: z.guid() }),
})

export const postV2UserAnalyticsStoreIdRulesRuleIdRunHandler = defineHandler({
  param: z.object({ storeId: z.guid(), ruleId: z.guid() }),
})

export const getV2UserAnalyticsStoreIdTrackingClicksHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(5).max(100),
      )
      .default(100)
      .exactOptional(),
  }),
  response: TrackedClicksSchema,
})

export const getV2UserAnalyticsStoreIdTrackingExternalordersHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(5).max(100),
      )
      .default(100)
      .exactOptional(),
  }),
  response: TrackedExternalOrdersSchema,
})

export const getV2UserAnalyticsStoreIdTrackingOrdersHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(5).max(100),
      )
      .default(100)
      .exactOptional(),
  }),
  response: TrackedOrdersSchema,
})

export const getV2UserAnalyticsStoreIdTrackingStatusHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  response: StoreTrackingStatusSchema,
})

export const getV2UserCatalogsIndexHandler = defineHandler({ response: CatalogIndexSchema })

export const getV2UserCatalogsBeezupColumnsHandler = defineHandler({
  response: z.array(BeezUPColumnConfigurationSchema),
})

export const getV2UserCatalogsImportationsHandler = defineHandler({
  response: ImportationsPerStoreResponseSchema,
})

export const getV2UserCatalogsStoreIdHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  response: CatalogStoreIndexSchema,
})

export const getV2UserCatalogsStoreIdAutoImportHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  response: AutoImportConfigurationSchema,
})

export const deleteV2UserCatalogsStoreIdAutoImportHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
})

export const postV2UserCatalogsStoreIdAutoImportActivateHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
})

export const postV2UserCatalogsStoreIdAutoImportPauseHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
})

export const postV2UserCatalogsStoreIdAutoImportResumeHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
})

export const postV2UserCatalogsStoreIdAutoImportSchedulingIntervalHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  json: ConfigureAutoImportIntervalRequestSchema,
})

export const postV2UserCatalogsStoreIdAutoImportSchedulingSchedulesHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  json: ScheduleAutoImportRequestSchema,
})

export const postV2UserCatalogsStoreIdAutoImportStartHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  response: LinksImportationGetImportationMonitoringLinkSchema,
})

export const getV2UserCatalogsStoreIdCatalogColumnsHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  response: CatalogColumnListSchema,
})

export const postV2UserCatalogsStoreIdCatalogColumnsColumnIdRenameHandler = defineHandler({
  param: z.object({ storeId: z.guid(), columnId: z.guid() }),
  json: ChangeUserColumnNameRequestSchema,
})

export const getV2UserCatalogsStoreIdCategoriesHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  header: z.object({
    'accept-encoding': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: CategoryListSchema,
})

export const getV2UserCatalogsStoreIdCustomColumnsHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  response: CustomColumnListSchema,
})

export const postV2UserCatalogsStoreIdCustomColumnsComputeExpressionHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  json: ComputeExpressionRequestSchema,
  response: z.string(),
})

export const putV2UserCatalogsStoreIdCustomColumnsColumnIdHandler = defineHandler({
  param: z.object({ storeId: z.guid(), columnId: z.guid() }),
  json: CreateCustomColumnRequestSchema,
})

export const deleteV2UserCatalogsStoreIdCustomColumnsColumnIdHandler = defineHandler({
  param: z.object({ storeId: z.guid(), columnId: z.guid() }),
})

export const getV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionHandler = defineHandler({
  param: z.object({ storeId: z.guid(), columnId: z.guid() }),
  response: z.string().meta({ examples: ['zlkzjkzjlzlknzklnzlknaklnaklanlknaklan'] }),
})

export const putV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionHandler = defineHandler({
  param: z.object({ storeId: z.guid(), columnId: z.guid() }),
  json: ChangeCustomColumnExpressionRequestSchema,
})

export const postV2UserCatalogsStoreIdCustomColumnsColumnIdRenameHandler = defineHandler({
  param: z.object({ storeId: z.guid(), columnId: z.guid() }),
  json: ChangeUserColumnNameRequestSchema,
})

export const getV2UserCatalogsStoreIdImportationsHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  response: ImportationsResponseSchema,
})

export const postV2UserCatalogsStoreIdImportationsStartHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  json: StartManualImportRequestSchema,
  response: LinksImportationGetImportationMonitoringLinkSchema,
})

export const getV2UserCatalogsStoreIdImportationsExecutionIdHandler = defineHandler({
  param: z.object({ storeId: z.guid(), executionId: z.guid() }),
  response: ImportationMonitoringSchema,
})

export const postV2UserCatalogsStoreIdImportationsExecutionIdCancelHandler = defineHandler({
  param: z.object({ storeId: z.guid(), executionId: z.guid() }),
})

export const getV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsHandler = defineHandler({
  param: z.object({ storeId: z.guid(), executionId: z.guid() }),
  response: DetectedCatalogColumnListSchema,
})

export const postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdHandler =
  defineHandler({
    param: z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() }),
    json: ConfigureCatalogColumnCatalogRequestSchema,
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdIgnoreHandler =
  defineHandler({
    param: z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() }),
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMapHandler =
  defineHandler({
    param: z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() }),
    json: MapBeezUPColumnRequestSchema,
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdReattendHandler =
  defineHandler({
    param: z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() }),
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdUnmapHandler =
  defineHandler({
    param: z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() }),
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCommitHandler = defineHandler({
  param: z.object({ storeId: z.guid(), executionId: z.guid() }),
})

export const postV2UserCatalogsStoreIdImportationsExecutionIdCommitColumnsHandler = defineHandler({
  param: z.object({ storeId: z.guid(), executionId: z.guid() }),
})

export const postV2UserCatalogsStoreIdImportationsExecutionIdConfigureRemainingCatalogColumnsHandler =
  defineHandler({ param: z.object({ storeId: z.guid(), executionId: z.guid() }) })

export const getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsHandler = defineHandler({
  param: z.object({ storeId: z.guid(), executionId: z.guid() }),
  response: ImportationCustomColumnListSchema,
})

export const putV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdHandler =
  defineHandler({
    param: z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() }),
    json: ChangeCustomColumnRequestSchema,
  })

export const deleteV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdHandler =
  defineHandler({
    param: z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() }),
  })

export const getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpressionHandler =
  defineHandler({
    param: z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() }),
    response: z.string().meta({ examples: ['zlkzjkzjlzlknzklnzlknaklnaklanlknaklan'] }),
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMapHandler =
  defineHandler({
    param: z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() }),
    json: MapBeezUPColumnRequestSchema,
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdUnmapHandler =
  defineHandler({
    param: z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() }),
  })

export const getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexHandler =
  defineHandler({
    param: z.object({
      storeId: z.guid(),
      executionId: z.guid(),
      productSampleIndex: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(99),
      ),
    }),
    response: ProductSampleSchema,
  })

export const getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnIdHandler =
  defineHandler({
    param: z.object({
      storeId: z.guid(),
      executionId: z.guid(),
      productSampleIndex: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(99),
      ),
      columnId: z.guid(),
    }),
    response: z.string().meta({ examples: ['A value computed from a expression'] }),
  })

export const postV2UserCatalogsStoreIdImportationsExecutionIdProductsListHandler = defineHandler({
  param: z.object({ storeId: z.guid(), executionId: z.guid() }),
  json: GetImportationProductsReportRequestSchema,
  response: GetImportationProductsReportResponseSchema,
})

export const getV2UserCatalogsStoreIdImportationsExecutionIdReportHandler = defineHandler({
  param: z.object({ storeId: z.guid(), executionId: z.guid() }),
  response: GetImportationReportResponseSchema,
})

export const getV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgressionHandler =
  defineHandler({
    param: z.object({ storeId: z.guid(), executionId: z.guid() }),
    response: ImportationTechnicalProgressionSchema,
  })

export const getV2UserCatalogsStoreIdInputConfigurationHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  response: LastManualImportInputConfigurationSchema,
})

export const getV2UserCatalogsStoreIdProductsHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  query: z.object({ sku: z.string() }),
  response: ProductSchema,
})

export const postV2UserCatalogsStoreIdProductsListHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  json: GetProductsRequestSchema,
  response: ProductListSchema,
})

export const getV2UserCatalogsStoreIdProductsRandomHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  response: RandomProductListSchema,
})

export const getV2UserCatalogsStoreIdProductsProductIdHandler = defineHandler({
  param: z.object({ storeId: z.guid(), productId: z.guid() }),
  response: ProductSchema,
})

export const getV2UserChannelCatalogsIndexHandler = defineHandler({
  query: z.object({ storeId: z.guid().exactOptional() }),
  response: ChannelCatalogListSchema,
})

export const postV2UserChannelCatalogsIndexHandler = defineHandler({
  json: AddChannelCatalogRequestSchema,
  response: LinksGetChannelCatalogLinkSchema,
})

export const getV2UserChannelCatalogsFilterOperatorsHandler = defineHandler({
  response: z.array(FilterOperatorSchema),
})

export const postV2UserChannelCatalogsProductsHandler = defineHandler({
  json: ChannelCatalogProductByChannelCatalogRequestSchema,
  response: ChannelCatalogProductByChannelCatalogResponseSchema,
})

export const getV2UserChannelCatalogsChannelCatalogIdHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
  response: ChannelCatalogSchema,
})

export const deleteV2UserChannelCatalogsChannelCatalogIdHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
})

export const getV2UserChannelCatalogsChannelCatalogIdCategoriesHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
  response: ChannelCatalogCategoryConfigurationListSchema,
})

export const postV2UserChannelCatalogsChannelCatalogIdCategoriesConfigureHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
  json: ConfigureCategoryRequestSchema,
})

export const postV2UserChannelCatalogsChannelCatalogIdCategoriesDisableMappingHandler =
  defineHandler({ param: z.object({ channelCatalogId: z.guid() }) })

export const postV2UserChannelCatalogsChannelCatalogIdCategoriesReenableMappingHandler =
  defineHandler({ param: z.object({ channelCatalogId: z.guid() }) })

export const putV2UserChannelCatalogsChannelCatalogIdColumnMappingsHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
  json: ChannelCatalogColumnMappingListSchema,
})

export const postV2UserChannelCatalogsChannelCatalogIdDisableHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
})

export const postV2UserChannelCatalogsChannelCatalogIdEnableHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
})

export const getV2UserChannelCatalogsChannelCatalogIdExclusionFiltersHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
  response: ExclusionFiltersResponseSchema,
})

export const putV2UserChannelCatalogsChannelCatalogIdExclusionFiltersHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
  json: ExclusionFiltersSchema,
})

export const getV2UserChannelCatalogsChannelCatalogIdExportationsCacheHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
  response: ChannelCatalogExportCacheInfoResponseSchema,
})

export const postV2UserChannelCatalogsChannelCatalogIdExportationsCacheClearHandler = defineHandler(
  { param: z.object({ channelCatalogId: z.guid() }) },
)

export const getV2UserChannelCatalogsChannelCatalogIdExportationsHistoryHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
  query: z.object({
    pageNumber: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
    pageSize: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(25).max(100),
    ),
  }),
  response: ChannelCatalogExportationHistorySchema,
})

export const postV2UserChannelCatalogsChannelCatalogIdProductsHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
  json: GetChannelCatalogProductInfoListRequestSchema,
  response: ChannelCatalogProductInfoListSchema,
})

export const getV2UserChannelCatalogsChannelCatalogIdProductsCountersHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
  response: ChannelCatalogProductsCountersSchema,
})

export const postV2UserChannelCatalogsChannelCatalogIdProductsExportHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
  query: z.object({ format: z.enum(['xlsx', 'csv']) }),
  json: GetChannelCatalogProductInfoListRequestSchema,
  response: BeezUPCommonLink3Schema,
})

export const getV2UserChannelCatalogsChannelCatalogIdProductsProductIdHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid(), productId: z.guid() }),
  response: ChannelCatalogProductInfoSchema,
})

export const postV2UserChannelCatalogsChannelCatalogIdProductsProductIdDisableHandler =
  defineHandler({ param: z.object({ channelCatalogId: z.guid(), productId: z.guid() }) })

export const putV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesHandler =
  defineHandler({
    param: z.object({ channelCatalogId: z.guid(), productId: z.guid() }),
    json: ProductOverridesSchema,
  })

export const getV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyHandler =
  defineHandler({ param: z.object({ channelCatalogId: z.guid(), productId: z.guid() }) })

export const postV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyHandler =
  defineHandler({ param: z.object({ channelCatalogId: z.guid(), productId: z.guid() }) })

export const deleteV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesChannelColumnIdHandler =
  defineHandler({
    param: z.object({ channelCatalogId: z.guid(), productId: z.guid(), channelColumnId: z.guid() }),
  })

export const postV2UserChannelCatalogsChannelCatalogIdProductsProductIdReenableHandler =
  defineHandler({ param: z.object({ channelCatalogId: z.guid(), productId: z.guid() }) })

export const putV2UserChannelCatalogsChannelCatalogIdSettingsCostHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
  json: CostSettingsSchema,
})

export const putV2UserChannelCatalogsChannelCatalogIdSettingsGeneralHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
  json: GeneralSettingsSchema,
})

export const getV2UserChannelsIndexHandler = defineHandler({
  query: z.object({ storeId: z.guid() }),
  response: z.array(ChannelHeaderSchema),
})

export const getV2UserChannelsChannelIdHandler = defineHandler({
  param: z.object({ channelId: z.guid() }),
  response: ChannelInfoSchema,
})

export const getV2UserChannelsChannelIdCategoriesHandler = defineHandler({
  param: z.object({ channelId: z.guid() }),
  header: z.object({
    'accept-encoding': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: ChannelRootCategorySchema,
})

export const postV2UserChannelsChannelIdColumnsHandler = defineHandler({
  param: z.object({ channelId: z.guid() }),
  header: z.object({
    'accept-encoding': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  json: z.array(BeezUPCommonChannelColumnIdSchema),
  response: z.array(ChannelColumnSchema),
})

export const getV2UserCustomerIndexHandler = defineHandler({
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: CustomerIndexSchema,
})

export const getV2UserCustomerAccountHandler = defineHandler({
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: AccountInfoSchema,
})

export const postV2UserCustomerAccountActivateHandler = defineHandler({ json: z.guid() })

export const postV2UserCustomerAccountChangeEmailHandler = defineHandler({
  json: ChangeEmailRequestSchema,
})

export const postV2UserCustomerAccountChangePasswordHandler = defineHandler({
  json: ChangePasswordRequestSchema,
})

export const putV2UserCustomerAccountCompanyInfoHandler = defineHandler({ json: CompanyInfoSchema })

export const getV2UserCustomerAccountCreditCardInfoHandler = defineHandler({
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: CreditCardInfoResponseSchema,
})

export const putV2UserCustomerAccountCreditCardInfoHandler = defineHandler({
  json: CreditCardInfoSchema,
})

export const putV2UserCustomerAccountPersonalInfoHandler = defineHandler({
  json: PersonalInfoSchema,
})

export const getV2UserCustomerAccountProfilePictureInfoHandler = defineHandler({
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: ProfilePictureInfoResponseSchema,
})

export const putV2UserCustomerAccountProfilePictureInfoHandler = defineHandler({
  json: ProfilePictureInfoSchema,
})

export const postV2UserCustomerAccountResendEmailActivationHandler = defineHandler({})

export const getV2UserCustomerBillingPeriodsHandler = defineHandler({
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: BillingPeriodListSchema,
})

export const getV2UserCustomerContractsHandler = defineHandler({
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: ContractsSchema,
})

export const postV2UserCustomerContractsHandler = defineHandler({
  json: CreateContractSchema,
  response: CreateContractResponseSchema,
})

export const postV2UserCustomerContractsCurrentDisableAutoRenewalHandler = defineHandler({
  json: TerminateContractSchema,
})

export const postV2UserCustomerContractsCurrentReenableAutoRenewalHandler = defineHandler({})

export const deleteV2UserCustomerContractsNextHandler = defineHandler({})

export const getV2UserCustomerFriendsUserIdHandler = defineHandler({
  param: z.object({ userId: z.guid() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: UserFriendInfoSchema,
})

export const getV2UserCustomerInvoicesHandler = defineHandler({
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: InvoiceListSchema,
})

export const getV2UserCustomerOffersHandler = defineHandler({
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: StandardOffersSchema,
})

export const postV2UserCustomerOffersHandler = defineHandler({
  json: OfferRequestSchema,
  response: OfferSchema,
})

export const postV2UserCustomerSecurityLogoutHandler = defineHandler({})

export const getV2UserCustomerStoresHandler = defineHandler({
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: StoreListSchema,
})

export const postV2UserCustomerStoresHandler = defineHandler({
  json: CreateStoreRequestSchema,
  response: LinksGetStoreLinkSchema,
})

export const getV2UserCustomerStoresStoreIdHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: StoreSchema,
})

export const deleteV2UserCustomerStoresStoreIdHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
})

export const patchV2UserCustomerStoresStoreIdHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  json: UpdateStoreRequestSchema,
})

export const getV2UserCustomerStoresStoreIdAlertsHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: StoreAlertsSchema,
})

export const postV2UserCustomerStoresStoreIdAlertsHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  json: SaveStoreAlertsRequestSchema,
})

export const getV2UserCustomerStoresStoreIdRightsHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  response: z.array(FunctionalityRightInfoSchema),
})

export const getV2UserCustomerStoresStoreIdSharesHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: StoreSharesSchema,
})

export const postV2UserCustomerStoresStoreIdSharesHandler = defineHandler({
  param: z.object({ storeId: z.guid() }),
  json: FriendEmailSchema,
})

export const deleteV2UserCustomerStoresStoreIdSharesUserIdHandler = defineHandler({
  param: z.object({ storeId: z.guid(), userId: z.guid() }),
})

export const getV2UserCustomerZendeskTokenHandler = defineHandler({ response: ZendeskTokenSchema })

export const getV2UserLegacyTrackingChannelCatalogsIndexHandler = defineHandler({
  query: z.object({ storeId: z.guid().exactOptional() }),
  response: LegacyTrackingChannelCatalogListSchema,
})

export const getV2UserLegacyTrackingChannelCatalogsChannelCatalogIdHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
  response: LegacyTrackingChannelCatalogSchema,
})

export const postV2UserLegacyTrackingChannelCatalogsChannelCatalogIdMigrateHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
})

export const getV2UserLovIndexHandler = defineHandler({ response: UserLovIndexSchema })

export const getV2UserLovListNameHandler = defineHandler({
  param: z.object({ listName: z.string() }),
  header: z.object({
    'accept-language': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'if-none-match': z.string().exactOptional(),
  }),
  response: UserListOfValuesResponseSchema,
})

export const getV2UserMarketplacesChannelcatalogsIndexHandler = defineHandler({
  query: z.object({ storeId: z.guid().exactOptional() }),
  response: MarketplaceChannelCatalogListSchema,
})

export const getV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistoryHandler =
  defineHandler({
    param: z.object({
      marketplaceTechnicalCode: z.string(),
      accountId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    query: z.object({
      channelCatalogId: z.guid().exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(10).max(100),
        )
        .default(10)
        .exactOptional(),
      publicationTypes: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'PublishProducts',
            'PublishOffers',
            'Unpublish',
            'PublishRelationshipsEnum',
            'PublishProductImagesEnum',
            'PublishInventoryEnum',
            'PublishPricingEnum',
          ]),
        ),
      ),
    }),
    response: AccountPublicationsSchema,
  })

export const postV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdPublishHandler =
  defineHandler({
    param: z.object({
      marketplaceTechnicalCode: z.string(),
      accountId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    json: PublishCatalogToMarketplaceRequestSchema,
  })

export const getV2UserMarketplacesChannelcatalogsChannelCatalogIdPropertiesHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
  query: z.object({ redirectionPageUrl: z.url() }),
  header: z.object({
    'accept-language': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: ChannelCatalogMarketplacePropertiesSchema,
})

export const getV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
  response: ChannelCatalogMarketplaceSettingsSchema,
})

export const postV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsHandler = defineHandler({
  param: z.object({ channelCatalogId: z.guid() }),
  json: SetChannelCatalogMarketplaceSettingsRequestSchema,
})

export const getV2UserMarketplacesOrdersIndexHandler = defineHandler({
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: OrderIndexSchema,
})

export const getV2UserMarketplacesOrdersAutomaticTransitionsHandler = defineHandler({
  query: z.object({ storeId: z.guid().exactOptional() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: AutomaticTransitionInfoListSchema,
})

export const postV2UserMarketplacesOrdersAutomaticTransitionsHandler = defineHandler({
  json: ConfigureAutomaticTransitionRequestSchema,
})

export const postV2UserMarketplacesOrdersBatchesChangeOrdersChangeOrderTypeHandler = defineHandler({
  param: z.object({ changeOrderType: z.string() }),
  query: z.object({
    userName: z.string(),
    testMode: z.stringbool().default(false).exactOptional(),
  }),
  json: ChangeOrderListRequestSchema,
  response: BatchOrderOperationResponseSchema,
})

export const postV2UserMarketplacesOrdersBatchesClearMerchantOrderInfosHandler = defineHandler({
  json: ClearMerchantOrderInfoListRequestSchema,
  response: BatchOrderOperationResponseSchema,
})

export const postV2UserMarketplacesOrdersBatchesSetMerchantOrderInfosHandler = defineHandler({
  json: SetMerchantOrderInfoListRequestSchema,
  response: BatchOrderOperationResponseSchema,
})

export const getV2UserMarketplacesOrdersExportationsHandler = defineHandler({
  query: z.object({
    pageNumber: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
    pageSize: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(25).max(100),
    ),
    storeId: z.guid(),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: OrderExportationsSchema,
})

export const postV2UserMarketplacesOrdersExportationsHandler = defineHandler({
  json: ExportOrderListRequestSchema,
})

export const postV2UserMarketplacesOrdersHarvestHandler = defineHandler({
  query: z.object({ storeId: z.guid().exactOptional() }),
})

export const postV2UserMarketplacesOrdersInvoicesGenerateHandler = defineHandler({
  query: z.object({ userName: z.string() }),
  json: GenerateBatchOrderInvoiceRequestSchema,
  response: GenerateBatchOrderInvoiceResponseSchema,
})

export const postV2UserMarketplacesOrdersInvoicesGetPdfInvoiceHandler = defineHandler({
  json: GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema,
})

export const getV2UserMarketplacesOrdersInvoicesSettingsDesignHandler = defineHandler({
  response: OrderInvoiceDesignSettingsSchema,
})

export const putV2UserMarketplacesOrdersInvoicesSettingsDesignHandler = defineHandler({
  json: OrderInvoiceDesignSettingsSchema,
})

export const postV2UserMarketplacesOrdersInvoicesSettingsDesignPreviewHandler = defineHandler({
  header: z.object({ 'accept-encoding': z.string() }),
  json: OrderInvoiceDesignSettingsSchema,
  response: GetOrderInvoiceDesignPreviewResponseSchema,
})

export const getV2UserMarketplacesOrdersInvoicesSettingsGeneralHandler = defineHandler({
  response: GetOrderInvoiceGeneralSettingsResponseSchema,
})

export const putV2UserMarketplacesOrdersInvoicesSettingsGeneralHandler = defineHandler({
  json: OrderInvoiceGeneralSettingsSchema,
})

export const postV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDGenerateHandler =
  defineHandler({
    param: z.object({
      marketplaceTechnicalCode: z.string(),
      accountId: z.string(),
      beezUPOrderUUID: z.string(),
    }),
    query: z.object({ userName: z.string() }),
    json: GenerateOrderInvoiceRequestSchema,
  })

export const postV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDPreviewHandler =
  defineHandler({
    param: z.object({
      marketplaceTechnicalCode: z.string(),
      accountId: z.string(),
      beezUPOrderUUID: z.string(),
    }),
    header: z.object({ 'accept-encoding': z.string() }),
    json: PreviewOrderInvoiceRequestSchema,
    response: PreviewOrderInvoiceResponseSchema,
  })

export const postV2UserMarketplacesOrdersListFullHandler = defineHandler({
  header: z.object({
    'accept-encoding': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  json: OrderListRequestSchema,
  response: OrderListFullSchema,
})

export const postV2UserMarketplacesOrdersListLightHandler = defineHandler({
  json: OrderListRequestSchema,
  response: OrderListLightSchema,
})

export const getV2UserMarketplacesOrdersStatusHandler = defineHandler({
  query: z.object({ storeId: z.guid().exactOptional() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: AccountSynchronizationListSchema,
})

export const getV2UserMarketplacesOrdersSubscriptionsIndexHandler = defineHandler({
  response: z.array(SubscriptionIndexSchema),
})

export const getV2UserMarketplacesOrdersSubscriptionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SubscriptionIndexSchema,
})

export const postV2UserMarketplacesOrdersSubscriptionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: CreateSubscriptionRequestSchema,
})

export const deleteV2UserMarketplacesOrdersSubscriptionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postV2UserMarketplacesOrdersSubscriptionsIdActivateHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ActivateSubscriptionRequestSchema,
})

export const postV2UserMarketplacesOrdersSubscriptionsIdDeactivateHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getV2UserMarketplacesOrdersSubscriptionsIdReportingHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
  }),
  response: z.array(SubscriptionPushReportingSchema),
})

export const postV2UserMarketplacesOrdersSubscriptionsIdRetryHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHandler =
  defineHandler({
    param: z.object({
      marketplaceTechnicalCode: z.string(),
      accountId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      beezUPOrderId: z.uuid(),
    }),
    header: z.object({ 'if-none-match': z.string().exactOptional() }),
    response: OrderSchema,
  })

export const headV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHandler =
  defineHandler({
    param: z.object({
      marketplaceTechnicalCode: z.string(),
      accountId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      beezUPOrderId: z.uuid(),
    }),
    header: z.object({ 'if-none-match': z.string().exactOptional() }),
  })

export const postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoHandler =
  defineHandler({
    param: z.object({
      marketplaceTechnicalCode: z.string(),
      accountId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      beezUPOrderId: z.uuid(),
    }),
  })

export const postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestHandler =
  defineHandler({
    param: z.object({
      marketplaceTechnicalCode: z.string(),
      accountId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      beezUPOrderId: z.uuid(),
    }),
  })

export const getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryHandler =
  defineHandler({
    param: z.object({
      marketplaceTechnicalCode: z.string(),
      accountId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      beezUPOrderId: z.uuid(),
    }),
    header: z.object({ 'if-none-match': z.string().exactOptional() }),
    response: OrderHistorySchema,
  })

export const postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoHandler =
  defineHandler({
    param: z.object({
      marketplaceTechnicalCode: z.string(),
      accountId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      beezUPOrderId: z.uuid(),
    }),
    json: SetMerchantOrderInfoRequestSchema,
  })

export const postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeHandler =
  defineHandler({
    param: z.object({
      marketplaceTechnicalCode: z.string(),
      accountId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      beezUPOrderId: z.uuid(),
      changeOrderType: z.string(),
    }),
    query: z.object({
      userName: z.string(),
      testMode: z.stringbool().default(false).exactOptional(),
    }),
    header: z.object({ 'if-match': z.string() }),
    json: ChangeOrderRequestSchema,
  })
