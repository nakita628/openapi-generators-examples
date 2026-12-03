import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const AttributeNameListSchema = v.array(StringSchema)

export type AttributeNameList = v.InferOutput<typeof AttributeNameListSchema>

export const ServiceSchema = v.pipe(
  v.object({
    ServiceCode: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The code for the Amazon Web Services service.')),
    ]),
    AttributeNames: v.optional(
      v.intersect([
        AttributeNameListSchema,
        v.pipe(v.any(), v.description('The attributes that are available for this service.')),
      ]),
    ),
  }),
  v.description(
    'The metadata for a service, such as the service code and available attribute names.',
  ),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const ServiceListSchema = v.array(ServiceSchema)

export type ServiceList = v.InferOutput<typeof ServiceListSchema>

export const DescribeServicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Services: v.intersect([
        ServiceListSchema,
        v.pipe(
          v.any(),
          v.description('The service metadata for the service or services in the response.'),
        ),
      ]),
      FormatVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The format version of the response. For example, <code>aws_v1</code>.'),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token for the next set of retrievable results.'),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeServicesResponse = v.InferOutput<typeof DescribeServicesResponseSchema>

export const BoxedIntegerSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type BoxedInteger = v.InferOutput<typeof BoxedIntegerSchema>

export const DescribeServicesRequestSchema = v.partial(
  v.object({
    ServiceCode: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The code for the service whose information you want to retrieve, such as <code>AmazonEC2</code>. You can use the <code>ServiceCode</code> to filter the results in a <code>GetProducts</code> call. To retrieve a list of all services, leave this blank.',
        ),
      ),
    ]),
    FormatVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The format version that you want the response to be in.</p> <p>Valid values are: <code>aws_v1</code> </p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token that indicates the next set of results that you want to retrieve.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      BoxedIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results that you want returned in the response.'),
      ),
    ]),
  }),
)

export type DescribeServicesRequest = v.InferOutput<typeof DescribeServicesRequestSchema>

export const InternalErrorExceptionSchema = v.any()

export type InternalErrorException = v.InferOutput<typeof InternalErrorExceptionSchema>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const InvalidNextTokenExceptionSchema = v.any()

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const ExpiredNextTokenExceptionSchema = v.any()

export type ExpiredNextTokenException = v.InferOutput<typeof ExpiredNextTokenExceptionSchema>

export const AttributeValueSchema = v.pipe(
  v.partial(
    v.object({
      Value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The specific value of an <code>attributeName</code>.')),
      ]),
    }),
  ),
  v.description(
    'The values of a given attribute, such as <code>Throughput Optimized HDD</code> or <code>Provisioned IOPS</code> for the <code>Amazon EC2</code> <code>volumeType</code> attribute.',
  ),
)

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const AttributeValueListSchema = v.array(AttributeValueSchema)

export type AttributeValueList = v.InferOutput<typeof AttributeValueListSchema>

export const GetAttributeValuesResponseSchema = v.pipe(
  v.partial(
    v.object({
      AttributeValues: v.intersect([
        AttributeValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of values for an attribute. For example, <code>Throughput Optimized HDD</code> and <code>Provisioned IOPS</code> are two available values for the <code>AmazonEC2</code> <code>volumeType</code>.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token that indicates the next set of results to retrieve.'),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        AttributeValues: [{ Value: 'Throughput Optimized HDD' }, { Value: 'Provisioned IOPS' }],
        NextToken:
          'GpgauEXAMPLEezucl5LV0w==:7GzYJ0nw0DBTJ2J66EoTIIynE6O1uXwQtTRqioJzQadBnDVgHPzI1en4BUQnPCLpzeBk9RQQAWaFieA4+DapFAGLgk+Z/9/cTw9GldnPOHN98+FdmJP7wKU3QQpQ8MQr5KOeBkIsAqvAQYdL0DkL7tHwPtE5iCEByAmg9gcC/yBU1vAOsf7R3VaNN4M5jMDv3woSWqASSIlBVB6tgW78YL22KhssoItM/jWW+aP6Jqtq4mldxp/ct6DWAl+xLFwHU/CbketimPPXyqHF3/UXDw==',
      },
    ],
  }),
)

export type GetAttributeValuesResponse = v.InferOutput<typeof GetAttributeValuesResponseSchema>

export const GetAttributeValuesRequestSchema = v.object({
  ServiceCode: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The service code for the service whose attributes you want to retrieve. For example, if you want the retrieve an EC2 attribute, use <code>AmazonEC2</code>.',
      ),
    ),
  ]),
  AttributeName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the attribute that you want to retrieve the values for, such as <code>volumeType</code>.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token that indicates the next set of results that you want to retrieve.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      BoxedIntegerSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in response.')),
    ]),
  ),
})

export type GetAttributeValuesRequest = v.InferOutput<typeof GetAttributeValuesRequestSchema>

export const GetPriceListFileUrlResponseSchema = v.partial(
  v.object({
    Url: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The URL to download your Price List file from. ')),
    ]),
  }),
)

export type GetPriceListFileUrlResponse = v.InferOutput<typeof GetPriceListFileUrlResponseSchema>

export const PriceListArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:.+:pricing::.*:price-list\/.{1,255}\/.{1,32}\/[A-Z]{3}\/[0-9]{14}\/[^\/]*$/),
  v.minCodePoints(18),
  v.maxCodePoints(2048),
)

export type PriceListArn = v.InferOutput<typeof PriceListArnSchema>

export const FileFormatSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type FileFormat = v.InferOutput<typeof FileFormatSchema>

export const GetPriceListFileUrlRequestSchema = v.object({
  PriceListArn: v.intersect([
    PriceListArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier that maps to where your Price List files are located. <code>PriceListArn</code> can be obtained from the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_ListPriceLists.html"> <code>ListPriceLists</code> </a> response. ',
      ),
    ),
  ]),
  FileFormat: v.intersect([
    FileFormatSchema,
    v.pipe(
      v.any(),
      v.description(
        'The format that you want to retrieve your Price List files in. The <code>FileFormat</code> can be obtained from the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_ListPriceLists.html"> <code>ListPriceLists</code> </a> response. ',
      ),
    ),
  ]),
})

export type GetPriceListFileUrlRequest = v.InferOutput<typeof GetPriceListFileUrlRequestSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const PriceListJsonItemSchema = v.string()

export type PriceListJsonItem = v.InferOutput<typeof PriceListJsonItemSchema>

export const PriceListJsonItemsSchema = v.array(PriceListJsonItemSchema)

export type PriceListJsonItems = v.InferOutput<typeof PriceListJsonItemsSchema>

export const GetProductsResponseSchema = v.partial(
  v.object({
    FormatVersion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The format version of the response. For example, aws_v1.')),
    ]),
    PriceList: v.intersect([
      PriceListJsonItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of products that match your filters. The list contains both the product metadata and the price information.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token that indicates the next set of results to retrieve.'),
      ),
    ]),
  }),
)

export type GetProductsResponse = v.InferOutput<typeof GetProductsResponseSchema>

export const FilterTypeSchema = v.literal('TERM_MATCH')

export type FilterType = v.InferOutput<typeof FilterTypeSchema>

export const FilterSchema = v.pipe(
  v.object({
    Type: v.intersect([
      FilterTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of filter that you want to use.</p> <p>Valid values are: <code>TERM_MATCH</code>. <code>TERM_MATCH</code> returns only products that match both the given filter field and the given value.</p>',
        ),
      ),
    ]),
    Field: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The product metadata field that you want to filter on. You can filter by just the service code to see all products for a specific service, filter by just the attribute name to see a specific attribute for multiple services, or use both a service code and an attribute name to retrieve only products that match both fields.</p> <p>Valid values include: <code>ServiceCode</code>, and all attribute names</p> <p>For example, you can filter by the <code>AmazonEC2</code> service code and the <code>volumeType</code> attribute name to get the prices for only Amazon EC2 volumes.</p>',
        ),
      ),
    ]),
    Value: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The service code or attribute value that you want to filter by. If you're filtering by service code this is the actual service code, such as <code>AmazonEC2</code>. If you're filtering by attribute name, this is the attribute value that you want the returned products to match, such as a <code>Provisioned IOPS</code> volume.",
        ),
      ),
    ]),
  }),
  v.description('The constraints that you want all returned products to match.'),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FiltersSchema = v.array(FilterSchema)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const GetProductsRequestSchema = v.object({
  ServiceCode: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The code for the service whose products you want to retrieve. '),
    ),
  ]),
  Filters: v.optional(
    v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of filters that limit the returned products. only products that match all filters are returned.',
        ),
      ),
    ]),
  ),
  FormatVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The format version that you want the response to be in.</p> <p>Valid values are: <code>aws_v1</code> </p>',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token that indicates the next set of results that you want to retrieve.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      BoxedIntegerSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in the response.')),
    ]),
  ),
})

export type GetProductsRequest = v.InferOutput<typeof GetProductsRequestSchema>

export const RegionCodeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type RegionCode = v.InferOutput<typeof RegionCodeSchema>

export const CurrencyCodeSchema = v.pipe(v.string(), v.regex(/^[A-Z]{3}$/))

export type CurrencyCode = v.InferOutput<typeof CurrencyCodeSchema>

export const FileFormatsSchema = v.array(FileFormatSchema)

export type FileFormats = v.InferOutput<typeof FileFormatsSchema>

export const PriceListSchema = v.pipe(
  v.partial(
    v.object({
      PriceListArn: v.intersect([
        PriceListArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier that maps to where your Price List files are located. <code>PriceListArn</code> can be obtained from the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_ListPriceLists.html"> <code>ListPriceList</code> </a> response. ',
          ),
        ),
      ]),
      RegionCode: v.intersect([
        RegionCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is used to filter the Price List by Amazon Web Services Region. For example, to get the price list only for the <code>US East (N. Virginia)</code> Region, use <code>us-east-1</code>. If nothing is specified, you retrieve price lists for all applicable Regions. The available <code>RegionCode</code> list can be retrieved from <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_GetAttributeValues.html"> <code>GetAttributeValues</code> </a> API. ',
          ),
        ),
      ]),
      CurrencyCode: v.intersect([
        CurrencyCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The three alphabetical character ISO-4217 currency code the Price List files are denominated in. ',
          ),
        ),
      ]),
      FileFormats: v.intersect([
        FileFormatsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The format you want to retrieve your Price List files. The <code>FileFormat</code> can be obtained from the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_ListPriceLists.html"> <code>ListPriceList</code> </a> response. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p> <i> <b>This feature is in preview release and is subject to change. Your use of Amazon Web Services Price List API is subject to the Beta Service Participation terms of the <a href="https://aws.amazon.com/service-terms/">Amazon Web Services Service Terms</a> (Section 1.10).</b> </i> </p> <p>This is the type of price list references that match your request. </p>',
  ),
)

export type PriceList = v.InferOutput<typeof PriceListSchema>

export const PriceListsSchema = v.array(PriceListSchema)

export type PriceLists = v.InferOutput<typeof PriceListsSchema>

export const ListPriceListsResponseSchema = v.partial(
  v.object({
    PriceLists: v.intersect([
      PriceListsSchema,
      v.pipe(v.any(), v.description('The type of price list references that match your request. ')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token that indicates the next set of results to retrieve. '),
      ),
    ]),
  }),
)

export type ListPriceListsResponse = v.InferOutput<typeof ListPriceListsResponseSchema>

export const ServiceCodeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))

export type ServiceCode = v.InferOutput<typeof ServiceCodeSchema>

export const EffectiveDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type EffectiveDate = v.InferOutput<typeof EffectiveDateSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListPriceListsRequestSchema = v.object({
  ServiceCode: v.intersect([
    ServiceCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The service code or the Savings Plan service code for the attributes that you want to retrieve. For example, to get the list of applicable Amazon EC2 price lists, use <code>AmazonEC2</code>. For a full list of service codes containing On-Demand and Reserved Instance (RI) pricing, use the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_DescribeServices.html#awscostmanagement-pricing_DescribeServices-request-FormatVersion"> <code>DescribeServices</code> </a> API.</p> <p>To retrieve the Compute Savings Plan price lists, use <code>ComputeSavingsPlans</code>. To retrieve Machine Learning Savings Plans price lists, use <code>MachineLearningSavingsPlans</code>. </p>',
      ),
    ),
  ]),
  EffectiveDate: v.intersect([
    EffectiveDateSchema,
    v.pipe(v.any(), v.description('The date that the Price List file prices are effective from. ')),
  ]),
  RegionCode: v.optional(
    v.intersect([
      RegionCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          'This is used to filter the Price List by Amazon Web Services Region. For example, to get the price list only for the <code>US East (N. Virginia)</code> Region, use <code>us-east-1</code>. If nothing is specified, you retrieve price lists for all applicable Regions. The available <code>RegionCode</code> list can be retrieved from <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_GetAttributeValues.html"> <code>GetAttributeValues</code> </a> API.',
        ),
      ),
    ]),
  ),
  CurrencyCode: v.intersect([
    CurrencyCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The three alphabetical character ISO-4217 currency code that the Price List files are denominated in. ',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token that indicates the next set of results that you want to retrieve. ',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in the response. ')),
    ]),
  ),
})

export type ListPriceListsRequest = v.InferOutput<typeof ListPriceListsRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSPriceListServiceDescribeServicesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPriceListService.DescribeServices'),
  }),
  json: DescribeServicesRequestSchema,
  response: DescribeServicesResponseSchema,
})

export const postXAmzTargetAWSPriceListServiceGetAttributeValuesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPriceListService.GetAttributeValues'),
  }),
  json: GetAttributeValuesRequestSchema,
  response: GetAttributeValuesResponseSchema,
})

export const postXAmzTargetAWSPriceListServiceGetPriceListFileUrlHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPriceListService.GetPriceListFileUrl'),
  }),
  json: GetPriceListFileUrlRequestSchema,
  response: GetPriceListFileUrlResponseSchema,
})

export const postXAmzTargetAWSPriceListServiceGetProductsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPriceListService.GetProducts'),
  }),
  json: GetProductsRequestSchema,
  response: GetProductsResponseSchema,
})

export const postXAmzTargetAWSPriceListServiceListPriceListsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPriceListService.ListPriceLists'),
  }),
  json: ListPriceListsRequestSchema,
  response: ListPriceListsResponseSchema,
})
