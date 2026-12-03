import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const AttributeNameListSchema = Type.Array(StringSchema, { ref: 'AttributeNameList' })

export type AttributeNameList = Static<typeof AttributeNameListSchema>

export const ServiceSchema = Type.Object(
  {
    ServiceCode: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The code for the Amazon Web Services service.' }),
    ]),
    AttributeNames: Type.Optional(
      Type.Intersect([
        AttributeNameListSchema,
        Type.Any({ description: 'The attributes that are available for this service.' }),
      ]),
    ),
  },
  {
    ref: 'Service',
    description:
      'The metadata for a service, such as the service code and available attribute names.',
  },
)

export type Service = Static<typeof ServiceSchema>

export const ServiceListSchema = Type.Array(ServiceSchema, { ref: 'ServiceList' })

export type ServiceList = Static<typeof ServiceListSchema>

export const DescribeServicesResponseSchema = Type.Object(
  {
    Services: Type.Optional(
      Type.Intersect([
        ServiceListSchema,
        Type.Any({
          description: 'The service metadata for the service or services in the response.',
        }),
      ]),
    ),
    FormatVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The format version of the response. For example, <code>aws_v1</code>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The pagination token for the next set of retrievable results.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeServicesResponse',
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
  },
)

export type DescribeServicesResponse = Static<typeof DescribeServicesResponseSchema>

export const BoxedIntegerSchema = Type.Integer({ ref: 'BoxedInteger', minimum: 1, maximum: 100 })

export type BoxedInteger = Static<typeof BoxedIntegerSchema>

export const DescribeServicesRequestSchema = Type.Object(
  {
    ServiceCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The code for the service whose information you want to retrieve, such as <code>AmazonEC2</code>. You can use the <code>ServiceCode</code> to filter the results in a <code>GetProducts</code> call. To retrieve a list of all services, leave this blank.',
        }),
      ]),
    ),
    FormatVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The format version that you want the response to be in.</p> <p>Valid values are: <code>aws_v1</code> </p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The pagination token that indicates the next set of results that you want to retrieve.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description: 'The maximum number of results that you want returned in the response.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeServicesRequest' },
)

export type DescribeServicesRequest = Static<typeof DescribeServicesRequestSchema>

export const InternalErrorExceptionSchema = Type.Any({ ref: 'InternalErrorException' })

export type InternalErrorException = Static<typeof InternalErrorExceptionSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const ExpiredNextTokenExceptionSchema = Type.Any({ ref: 'ExpiredNextTokenException' })

export type ExpiredNextTokenException = Static<typeof ExpiredNextTokenExceptionSchema>

export const AttributeValueSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The specific value of an <code>attributeName</code>.' }),
      ]),
    ),
  },
  {
    ref: 'AttributeValue',
    description:
      'The values of a given attribute, such as <code>Throughput Optimized HDD</code> or <code>Provisioned IOPS</code> for the <code>Amazon EC2</code> <code>volumeType</code> attribute.',
  },
)

export type AttributeValue = Static<typeof AttributeValueSchema>

export const AttributeValueListSchema = Type.Array(AttributeValueSchema, {
  ref: 'AttributeValueList',
})

export type AttributeValueList = Static<typeof AttributeValueListSchema>

export const GetAttributeValuesResponseSchema = Type.Object(
  {
    AttributeValues: Type.Optional(
      Type.Intersect([
        AttributeValueListSchema,
        Type.Any({
          description:
            'The list of values for an attribute. For example, <code>Throughput Optimized HDD</code> and <code>Provisioned IOPS</code> are two available values for the <code>AmazonEC2</code> <code>volumeType</code>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetAttributeValuesResponse',
    examples: [
      {
        AttributeValues: [{ Value: 'Throughput Optimized HDD' }, { Value: 'Provisioned IOPS' }],
        NextToken:
          'GpgauEXAMPLEezucl5LV0w==:7GzYJ0nw0DBTJ2J66EoTIIynE6O1uXwQtTRqioJzQadBnDVgHPzI1en4BUQnPCLpzeBk9RQQAWaFieA4+DapFAGLgk+Z/9/cTw9GldnPOHN98+FdmJP7wKU3QQpQ8MQr5KOeBkIsAqvAQYdL0DkL7tHwPtE5iCEByAmg9gcC/yBU1vAOsf7R3VaNN4M5jMDv3woSWqASSIlBVB6tgW78YL22KhssoItM/jWW+aP6Jqtq4mldxp/ct6DWAl+xLFwHU/CbketimPPXyqHF3/UXDw==',
      },
    ],
  },
)

export type GetAttributeValuesResponse = Static<typeof GetAttributeValuesResponseSchema>

export const GetAttributeValuesRequestSchema = Type.Object(
  {
    ServiceCode: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The service code for the service whose attributes you want to retrieve. For example, if you want the retrieve an EC2 attribute, use <code>AmazonEC2</code>.',
      }),
    ]),
    AttributeName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the attribute that you want to retrieve the values for, such as <code>volumeType</code>.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The pagination token that indicates the next set of results that you want to retrieve.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({ description: 'The maximum number of results to return in response.' }),
      ]),
    ),
  },
  { ref: 'GetAttributeValuesRequest' },
)

export type GetAttributeValuesRequest = Static<typeof GetAttributeValuesRequestSchema>

export const GetPriceListFileUrlResponseSchema = Type.Object(
  {
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The URL to download your Price List file from. ' }),
      ]),
    ),
  },
  { ref: 'GetPriceListFileUrlResponse' },
)

export type GetPriceListFileUrlResponse = Static<typeof GetPriceListFileUrlResponseSchema>

export const PriceListArnSchema = Type.String({
  ref: 'PriceListArn',
  pattern: '^arn:.+:pricing::.*:price-list/.{1,255}/.{1,32}/[A-Z]{3}/[0-9]{14}/[^/]*$',
  minLength: 18,
  maxLength: 2048,
})

export type PriceListArn = Static<typeof PriceListArnSchema>

export const FileFormatSchema = Type.String({ ref: 'FileFormat', minLength: 1, maxLength: 255 })

export type FileFormat = Static<typeof FileFormatSchema>

export const GetPriceListFileUrlRequestSchema = Type.Object(
  {
    PriceListArn: Type.Intersect([
      PriceListArnSchema,
      Type.Any({
        description:
          'The unique identifier that maps to where your Price List files are located. <code>PriceListArn</code> can be obtained from the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_ListPriceLists.html"> <code>ListPriceLists</code> </a> response. ',
      }),
    ]),
    FileFormat: Type.Intersect([
      FileFormatSchema,
      Type.Any({
        description:
          'The format that you want to retrieve your Price List files in. The <code>FileFormat</code> can be obtained from the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_ListPriceLists.html"> <code>ListPriceLists</code> </a> response. ',
      }),
    ]),
  },
  { ref: 'GetPriceListFileUrlRequest' },
)

export type GetPriceListFileUrlRequest = Static<typeof GetPriceListFileUrlRequestSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const PriceListJsonItemSchema = Type.String({ ref: 'PriceListJsonItem' })

export type PriceListJsonItem = Static<typeof PriceListJsonItemSchema>

export const PriceListJsonItemsSchema = Type.Array(PriceListJsonItemSchema, {
  ref: 'PriceListJsonItems',
})

export type PriceListJsonItems = Static<typeof PriceListJsonItemsSchema>

export const GetProductsResponseSchema = Type.Object(
  {
    FormatVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The format version of the response. For example, aws_v1.' }),
      ]),
    ),
    PriceList: Type.Optional(
      Type.Intersect([
        PriceListJsonItemsSchema,
        Type.Any({
          description:
            'The list of products that match your filters. The list contains both the product metadata and the price information.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'GetProductsResponse' },
)

export type GetProductsResponse = Static<typeof GetProductsResponseSchema>

export const FilterTypeSchema = Type.Literal('TERM_MATCH', { ref: 'FilterType' })

export type FilterType = Static<typeof FilterTypeSchema>

export const FilterSchema = Type.Object(
  {
    Type: Type.Intersect([
      FilterTypeSchema,
      Type.Any({
        description:
          '<p>The type of filter that you want to use.</p> <p>Valid values are: <code>TERM_MATCH</code>. <code>TERM_MATCH</code> returns only products that match both the given filter field and the given value.</p>',
      }),
    ]),
    Field: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The product metadata field that you want to filter on. You can filter by just the service code to see all products for a specific service, filter by just the attribute name to see a specific attribute for multiple services, or use both a service code and an attribute name to retrieve only products that match both fields.</p> <p>Valid values include: <code>ServiceCode</code>, and all attribute names</p> <p>For example, you can filter by the <code>AmazonEC2</code> service code and the <code>volumeType</code> attribute name to get the prices for only Amazon EC2 volumes.</p>',
      }),
    ]),
    Value: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The service code or attribute value that you want to filter by. If you're filtering by service code this is the actual service code, such as <code>AmazonEC2</code>. If you're filtering by attribute name, this is the attribute value that you want the returned products to match, such as a <code>Provisioned IOPS</code> volume.",
      }),
    ]),
  },
  { ref: 'Filter', description: 'The constraints that you want all returned products to match.' },
)

export type Filter = Static<typeof FilterSchema>

export const FiltersSchema = Type.Array(FilterSchema, { ref: 'Filters' })

export type Filters = Static<typeof FiltersSchema>

export const GetProductsRequestSchema = Type.Object(
  {
    ServiceCode: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The code for the service whose products you want to retrieve. ' }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            'The list of filters that limit the returned products. only products that match all filters are returned.',
        }),
      ]),
    ),
    FormatVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The format version that you want the response to be in.</p> <p>Valid values are: <code>aws_v1</code> </p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The pagination token that indicates the next set of results that you want to retrieve.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({ description: 'The maximum number of results to return in the response.' }),
      ]),
    ),
  },
  { ref: 'GetProductsRequest' },
)

export type GetProductsRequest = Static<typeof GetProductsRequestSchema>

export const RegionCodeSchema = Type.String({ ref: 'RegionCode', minLength: 1, maxLength: 255 })

export type RegionCode = Static<typeof RegionCodeSchema>

export const CurrencyCodeSchema = Type.String({ ref: 'CurrencyCode', pattern: '^[A-Z]{3}$' })

export type CurrencyCode = Static<typeof CurrencyCodeSchema>

export const FileFormatsSchema = Type.Array(FileFormatSchema, { ref: 'FileFormats' })

export type FileFormats = Static<typeof FileFormatsSchema>

export const PriceListSchema = Type.Object(
  {
    PriceListArn: Type.Optional(
      Type.Intersect([
        PriceListArnSchema,
        Type.Any({
          description:
            'The unique identifier that maps to where your Price List files are located. <code>PriceListArn</code> can be obtained from the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_ListPriceLists.html"> <code>ListPriceList</code> </a> response. ',
        }),
      ]),
    ),
    RegionCode: Type.Optional(
      Type.Intersect([
        RegionCodeSchema,
        Type.Any({
          description:
            'This is used to filter the Price List by Amazon Web Services Region. For example, to get the price list only for the <code>US East (N. Virginia)</code> Region, use <code>us-east-1</code>. If nothing is specified, you retrieve price lists for all applicable Regions. The available <code>RegionCode</code> list can be retrieved from <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_GetAttributeValues.html"> <code>GetAttributeValues</code> </a> API. ',
        }),
      ]),
    ),
    CurrencyCode: Type.Optional(
      Type.Intersect([
        CurrencyCodeSchema,
        Type.Any({
          description:
            'The three alphabetical character ISO-4217 currency code the Price List files are denominated in. ',
        }),
      ]),
    ),
    FileFormats: Type.Optional(
      Type.Intersect([
        FileFormatsSchema,
        Type.Any({
          description:
            'The format you want to retrieve your Price List files. The <code>FileFormat</code> can be obtained from the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_ListPriceLists.html"> <code>ListPriceList</code> </a> response. ',
        }),
      ]),
    ),
  },
  {
    ref: 'PriceList',
    description:
      '<p> <i> <b>This feature is in preview release and is subject to change. Your use of Amazon Web Services Price List API is subject to the Beta Service Participation terms of the <a href="https://aws.amazon.com/service-terms/">Amazon Web Services Service Terms</a> (Section 1.10).</b> </i> </p> <p>This is the type of price list references that match your request. </p>',
  },
)

export type PriceList = Static<typeof PriceListSchema>

export const PriceListsSchema = Type.Array(PriceListSchema, { ref: 'PriceLists' })

export type PriceLists = Static<typeof PriceListsSchema>

export const ListPriceListsResponseSchema = Type.Object(
  {
    PriceLists: Type.Optional(
      Type.Intersect([
        PriceListsSchema,
        Type.Any({ description: 'The type of price list references that match your request. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The pagination token that indicates the next set of results to retrieve. ',
        }),
      ]),
    ),
  },
  { ref: 'ListPriceListsResponse' },
)

export type ListPriceListsResponse = Static<typeof ListPriceListsResponseSchema>

export const ServiceCodeSchema = Type.String({ ref: 'ServiceCode', minLength: 1, maxLength: 32 })

export type ServiceCode = Static<typeof ServiceCodeSchema>

export const EffectiveDateSchema = Type.String({ ref: 'EffectiveDate', format: 'date-time' })

export type EffectiveDate = Static<typeof EffectiveDateSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListPriceListsRequestSchema = Type.Object(
  {
    ServiceCode: Type.Intersect([
      ServiceCodeSchema,
      Type.Any({
        description:
          '<p>The service code or the Savings Plan service code for the attributes that you want to retrieve. For example, to get the list of applicable Amazon EC2 price lists, use <code>AmazonEC2</code>. For a full list of service codes containing On-Demand and Reserved Instance (RI) pricing, use the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_DescribeServices.html#awscostmanagement-pricing_DescribeServices-request-FormatVersion"> <code>DescribeServices</code> </a> API.</p> <p>To retrieve the Compute Savings Plan price lists, use <code>ComputeSavingsPlans</code>. To retrieve Machine Learning Savings Plans price lists, use <code>MachineLearningSavingsPlans</code>. </p>',
      }),
    ]),
    EffectiveDate: Type.Intersect([
      EffectiveDateSchema,
      Type.Any({ description: 'The date that the Price List file prices are effective from. ' }),
    ]),
    RegionCode: Type.Optional(
      Type.Intersect([
        RegionCodeSchema,
        Type.Any({
          description:
            'This is used to filter the Price List by Amazon Web Services Region. For example, to get the price list only for the <code>US East (N. Virginia)</code> Region, use <code>us-east-1</code>. If nothing is specified, you retrieve price lists for all applicable Regions. The available <code>RegionCode</code> list can be retrieved from <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_GetAttributeValues.html"> <code>GetAttributeValues</code> </a> API.',
        }),
      ]),
    ),
    CurrencyCode: Type.Intersect([
      CurrencyCodeSchema,
      Type.Any({
        description:
          'The three alphabetical character ISO-4217 currency code that the Price List files are denominated in. ',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The pagination token that indicates the next set of results that you want to retrieve. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in the response. ' }),
      ]),
    ),
  },
  { ref: 'ListPriceListsRequest' },
)

export type ListPriceListsRequest = Static<typeof ListPriceListsRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
