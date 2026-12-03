import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const AttributeNameListSchema = z.array(StringSchema)

export type AttributeNameList = z.infer<typeof AttributeNameListSchema>

export const ServiceSchema = z
  .object({
    ServiceCode: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The code for the Amazon Web Services service.' }),
    ),
    AttributeNames: z
      .intersection(
        AttributeNameListSchema,
        z.any().meta({ description: 'The attributes that are available for this service.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The metadata for a service, such as the service code and available attribute names.',
  })

export type Service = z.infer<typeof ServiceSchema>

export const ServiceListSchema = z.array(ServiceSchema)

export type ServiceList = z.infer<typeof ServiceListSchema>

export const DescribeServicesResponseSchema = z
  .object({
    Services: z
      .intersection(
        ServiceListSchema,
        z
          .any()
          .meta({
            description: 'The service metadata for the service or services in the response.',
          }),
      )
      .exactOptional(),
    FormatVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The format version of the response. For example, <code>aws_v1</code>.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The pagination token for the next set of retrievable results.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        FormatVersion: 'aws_v1',
        NextToken: 'abcdefg123',
        Services: [
          {
            AttributeNames: [
              'volumeType',
              'maxIopsvolume',
              'instanceCapacity10xlarge',
              'locationType',
              'operation',
            ],
            ServiceCode: 'AmazonEC2',
          },
        ],
      },
    ],
  })

export type DescribeServicesResponse = z.infer<typeof DescribeServicesResponseSchema>

export const BoxedIntegerSchema = z.int().min(1).max(100)

export type BoxedInteger = z.infer<typeof BoxedIntegerSchema>

export const DescribeServicesRequestSchema = z.object({
  ServiceCode: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The code for the service whose information you want to retrieve, such as <code>AmazonEC2</code>. You can use the <code>ServiceCode</code> to filter the results in a <code>GetProducts</code> call. To retrieve a list of all services, leave this blank.',
        }),
    )
    .exactOptional(),
  FormatVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The format version that you want the response to be in.</p> <p>Valid values are: <code>aws_v1</code> </p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token that indicates the next set of results that you want to retrieve.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      BoxedIntegerSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of results that you want returned in the response.',
        }),
    )
    .exactOptional(),
})

export type DescribeServicesRequest = z.infer<typeof DescribeServicesRequestSchema>

export const InternalErrorExceptionSchema = z.any()

export type InternalErrorException = z.infer<typeof InternalErrorExceptionSchema>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const ExpiredNextTokenExceptionSchema = z.any()

export type ExpiredNextTokenException = z.infer<typeof ExpiredNextTokenExceptionSchema>

export const AttributeValueSchema = z
  .object({
    Value: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The specific value of an <code>attributeName</code>.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The values of a given attribute, such as <code>Throughput Optimized HDD</code> or <code>Provisioned IOPS</code> for the <code>Amazon EC2</code> <code>volumeType</code> attribute.',
  })

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const AttributeValueListSchema = z.array(AttributeValueSchema)

export type AttributeValueList = z.infer<typeof AttributeValueListSchema>

export const GetAttributeValuesResponseSchema = z
  .object({
    AttributeValues: z
      .intersection(
        AttributeValueListSchema,
        z
          .any()
          .meta({
            description:
              'The list of values for an attribute. For example, <code>Throughput Optimized HDD</code> and <code>Provisioned IOPS</code> are two available values for the <code>AmazonEC2</code> <code>volumeType</code>.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The pagination token that indicates the next set of results to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        AttributeValues: [{ Value: 'Throughput Optimized HDD' }, { Value: 'Provisioned IOPS' }],
        NextToken:
          'GpgauEXAMPLEezucl5LV0w==:7GzYJ0nw0DBTJ2J66EoTIIynE6O1uXwQtTRqioJzQadBnDVgHPzI1en4BUQnPCLpzeBk9RQQAWaFieA4+DapFAGLgk+Z/9/cTw9GldnPOHN98+FdmJP7wKU3QQpQ8MQr5KOeBkIsAqvAQYdL0DkL7tHwPtE5iCEByAmg9gcC/yBU1vAOsf7R3VaNN4M5jMDv3woSWqASSIlBVB6tgW78YL22KhssoItM/jWW+aP6Jqtq4mldxp/ct6DWAl+xLFwHU/CbketimPPXyqHF3/UXDw==',
      },
    ],
  })

export type GetAttributeValuesResponse = z.infer<typeof GetAttributeValuesResponseSchema>

export const GetAttributeValuesRequestSchema = z.object({
  ServiceCode: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The service code for the service whose attributes you want to retrieve. For example, if you want the retrieve an EC2 attribute, use <code>AmazonEC2</code>.',
      }),
  ),
  AttributeName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the attribute that you want to retrieve the values for, such as <code>volumeType</code>.',
      }),
  ),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token that indicates the next set of results that you want to retrieve.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      BoxedIntegerSchema,
      z.any().meta({ description: 'The maximum number of results to return in response.' }),
    )
    .exactOptional(),
})

export type GetAttributeValuesRequest = z.infer<typeof GetAttributeValuesRequestSchema>

export const GetPriceListFileUrlResponseSchema = z.object({
  Url: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The URL to download your Price List file from. ' }),
    )
    .exactOptional(),
})

export type GetPriceListFileUrlResponse = z.infer<typeof GetPriceListFileUrlResponseSchema>

export const PriceListArnSchema = z
  .string()
  .regex(/^arn:.+:pricing::.*:price-list\/.{1,255}\/.{1,32}\/[A-Z]{3}\/[0-9]{14}\/[^\/]*$/)
  .min(18)
  .max(2048)

export type PriceListArn = z.infer<typeof PriceListArnSchema>

export const FileFormatSchema = z.string().min(1).max(255)

export type FileFormat = z.infer<typeof FileFormatSchema>

export const GetPriceListFileUrlRequestSchema = z.object({
  PriceListArn: z.intersection(
    PriceListArnSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier that maps to where your Price List files are located. <code>PriceListArn</code> can be obtained from the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_ListPriceLists.html"> <code>ListPriceLists</code> </a> response. ',
      }),
  ),
  FileFormat: z.intersection(
    FileFormatSchema,
    z
      .any()
      .meta({
        description:
          'The format that you want to retrieve your Price List files in. The <code>FileFormat</code> can be obtained from the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_ListPriceLists.html"> <code>ListPriceLists</code> </a> response. ',
      }),
  ),
})

export type GetPriceListFileUrlRequest = z.infer<typeof GetPriceListFileUrlRequestSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const PriceListJsonItemSchema = z.string()

export type PriceListJsonItem = z.infer<typeof PriceListJsonItemSchema>

export const PriceListJsonItemsSchema = z.array(PriceListJsonItemSchema)

export type PriceListJsonItems = z.infer<typeof PriceListJsonItemsSchema>

export const GetProductsResponseSchema = z.object({
  FormatVersion: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The format version of the response. For example, aws_v1.' }),
    )
    .exactOptional(),
  PriceList: z
    .intersection(
      PriceListJsonItemsSchema,
      z
        .any()
        .meta({
          description:
            'The list of products that match your filters. The list contains both the product metadata and the price information.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
    )
    .exactOptional(),
})

export type GetProductsResponse = z.infer<typeof GetProductsResponseSchema>

export const FilterTypeSchema = z.literal('TERM_MATCH')

export type FilterType = z.infer<typeof FilterTypeSchema>

export const FilterSchema = z
  .object({
    Type: z.intersection(
      FilterTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of filter that you want to use.</p> <p>Valid values are: <code>TERM_MATCH</code>. <code>TERM_MATCH</code> returns only products that match both the given filter field and the given value.</p>',
        }),
    ),
    Field: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The product metadata field that you want to filter on. You can filter by just the service code to see all products for a specific service, filter by just the attribute name to see a specific attribute for multiple services, or use both a service code and an attribute name to retrieve only products that match both fields.</p> <p>Valid values include: <code>ServiceCode</code>, and all attribute names</p> <p>For example, you can filter by the <code>AmazonEC2</code> service code and the <code>volumeType</code> attribute name to get the prices for only Amazon EC2 volumes.</p>',
        }),
    ),
    Value: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The service code or attribute value that you want to filter by. If you're filtering by service code this is the actual service code, such as <code>AmazonEC2</code>. If you're filtering by attribute name, this is the attribute value that you want the returned products to match, such as a <code>Provisioned IOPS</code> volume.",
        }),
    ),
  })
  .meta({ description: 'The constraints that you want all returned products to match.' })

export type Filter = z.infer<typeof FilterSchema>

export const FiltersSchema = z.array(FilterSchema)

export type Filters = z.infer<typeof FiltersSchema>

export const GetProductsRequestSchema = z.object({
  ServiceCode: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The code for the service whose products you want to retrieve. ' }),
  ),
  Filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            'The list of filters that limit the returned products. only products that match all filters are returned.',
        }),
    )
    .exactOptional(),
  FormatVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The format version that you want the response to be in.</p> <p>Valid values are: <code>aws_v1</code> </p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token that indicates the next set of results that you want to retrieve.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      BoxedIntegerSchema,
      z.any().meta({ description: 'The maximum number of results to return in the response.' }),
    )
    .exactOptional(),
})

export type GetProductsRequest = z.infer<typeof GetProductsRequestSchema>

export const RegionCodeSchema = z.string().min(1).max(255)

export type RegionCode = z.infer<typeof RegionCodeSchema>

export const CurrencyCodeSchema = z.string().regex(/^[A-Z]{3}$/)

export type CurrencyCode = z.infer<typeof CurrencyCodeSchema>

export const FileFormatsSchema = z.array(FileFormatSchema)

export type FileFormats = z.infer<typeof FileFormatsSchema>

export const PriceListSchema = z
  .object({
    PriceListArn: z
      .intersection(
        PriceListArnSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier that maps to where your Price List files are located. <code>PriceListArn</code> can be obtained from the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_ListPriceLists.html"> <code>ListPriceList</code> </a> response. ',
          }),
      )
      .exactOptional(),
    RegionCode: z
      .intersection(
        RegionCodeSchema,
        z
          .any()
          .meta({
            description:
              'This is used to filter the Price List by Amazon Web Services Region. For example, to get the price list only for the <code>US East (N. Virginia)</code> Region, use <code>us-east-1</code>. If nothing is specified, you retrieve price lists for all applicable Regions. The available <code>RegionCode</code> list can be retrieved from <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_GetAttributeValues.html"> <code>GetAttributeValues</code> </a> API. ',
          }),
      )
      .exactOptional(),
    CurrencyCode: z
      .intersection(
        CurrencyCodeSchema,
        z
          .any()
          .meta({
            description:
              'The three alphabetical character ISO-4217 currency code the Price List files are denominated in. ',
          }),
      )
      .exactOptional(),
    FileFormats: z
      .intersection(
        FileFormatsSchema,
        z
          .any()
          .meta({
            description:
              'The format you want to retrieve your Price List files. The <code>FileFormat</code> can be obtained from the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_ListPriceLists.html"> <code>ListPriceList</code> </a> response. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> <i> <b>This feature is in preview release and is subject to change. Your use of Amazon Web Services Price List API is subject to the Beta Service Participation terms of the <a href="https://aws.amazon.com/service-terms/">Amazon Web Services Service Terms</a> (Section 1.10).</b> </i> </p> <p>This is the type of price list references that match your request. </p>',
  })

export type PriceList = z.infer<typeof PriceListSchema>

export const PriceListsSchema = z.array(PriceListSchema)

export type PriceLists = z.infer<typeof PriceListsSchema>

export const ListPriceListsResponseSchema = z.object({
  PriceLists: z
    .intersection(
      PriceListsSchema,
      z.any().meta({ description: 'The type of price list references that match your request. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The pagination token that indicates the next set of results to retrieve. ',
        }),
    )
    .exactOptional(),
})

export type ListPriceListsResponse = z.infer<typeof ListPriceListsResponseSchema>

export const ServiceCodeSchema = z.string().min(1).max(32)

export type ServiceCode = z.infer<typeof ServiceCodeSchema>

export const EffectiveDateSchema = z.iso.datetime({ offset: true })

export type EffectiveDate = z.infer<typeof EffectiveDateSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListPriceListsRequestSchema = z.object({
  ServiceCode: z.intersection(
    ServiceCodeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The service code or the Savings Plan service code for the attributes that you want to retrieve. For example, to get the list of applicable Amazon EC2 price lists, use <code>AmazonEC2</code>. For a full list of service codes containing On-Demand and Reserved Instance (RI) pricing, use the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_DescribeServices.html#awscostmanagement-pricing_DescribeServices-request-FormatVersion"> <code>DescribeServices</code> </a> API.</p> <p>To retrieve the Compute Savings Plan price lists, use <code>ComputeSavingsPlans</code>. To retrieve Machine Learning Savings Plans price lists, use <code>MachineLearningSavingsPlans</code>. </p>',
      }),
  ),
  EffectiveDate: z.intersection(
    EffectiveDateSchema,
    z.any().meta({ description: 'The date that the Price List file prices are effective from. ' }),
  ),
  RegionCode: z
    .intersection(
      RegionCodeSchema,
      z
        .any()
        .meta({
          description:
            'This is used to filter the Price List by Amazon Web Services Region. For example, to get the price list only for the <code>US East (N. Virginia)</code> Region, use <code>us-east-1</code>. If nothing is specified, you retrieve price lists for all applicable Regions. The available <code>RegionCode</code> list can be retrieved from <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_GetAttributeValues.html"> <code>GetAttributeValues</code> </a> API.',
        }),
    )
    .exactOptional(),
  CurrencyCode: z.intersection(
    CurrencyCodeSchema,
    z
      .any()
      .meta({
        description:
          'The three alphabetical character ISO-4217 currency code that the Price List files are denominated in. ',
      }),
  ),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token that indicates the next set of results that you want to retrieve. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in the response. ' }),
    )
    .exactOptional(),
})

export type ListPriceListsRequest = z.infer<typeof ListPriceListsRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSPriceListServiceDescribeServicesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPriceListService.DescribeServices'),
  }),
  json: DescribeServicesRequestSchema,
  response: DescribeServicesResponseSchema,
})

export const postXAmzTargetAWSPriceListServiceGetAttributeValuesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPriceListService.GetAttributeValues'),
  }),
  json: GetAttributeValuesRequestSchema,
  response: GetAttributeValuesResponseSchema,
})

export const postXAmzTargetAWSPriceListServiceGetPriceListFileUrlHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPriceListService.GetPriceListFileUrl'),
  }),
  json: GetPriceListFileUrlRequestSchema,
  response: GetPriceListFileUrlResponseSchema,
})

export const postXAmzTargetAWSPriceListServiceGetProductsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPriceListService.GetProducts'),
  }),
  json: GetProductsRequestSchema,
  response: GetProductsResponseSchema,
})

export const postXAmzTargetAWSPriceListServiceListPriceListsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPriceListService.ListPriceLists'),
  }),
  json: ListPriceListsRequestSchema,
  response: ListPriceListsResponseSchema,
})
