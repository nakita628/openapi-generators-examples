import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const AttributeNameListSchema = type(StringSchema).array()

export type AttributeNameList = typeof AttributeNameListSchema.infer

export const ServiceSchema = type({
  ServiceCode: type(StringSchema).and(
    type('unknown').describe('The code for the Amazon Web Services service.'),
  ),
  'AttributeNames?': type(AttributeNameListSchema).and(
    type('unknown').describe('The attributes that are available for this service.'),
  ),
}).describe('The metadata for a service, such as the service code and available attribute names.')

export type Service = typeof ServiceSchema.infer

export const ServiceListSchema = type(ServiceSchema).array()

export type ServiceList = typeof ServiceListSchema.infer

export const DescribeServicesResponseSchema = type({
  'Services?': type(ServiceListSchema).and(
    type('unknown').describe('The service metadata for the service or services in the response.'),
  ),
  'FormatVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The format version of the response. For example, <code>aws_v1</code>.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The pagination token for the next set of retrievable results.'),
  ),
})

export type DescribeServicesResponse = typeof DescribeServicesResponseSchema.infer

export const BoxedIntegerSchema = type('number.integer >= 1 & number.integer <= 100')

export type BoxedInteger = typeof BoxedIntegerSchema.infer

export const DescribeServicesRequestSchema = type({
  'ServiceCode?': type(StringSchema).and(
    type('unknown').describe(
      'The code for the service whose information you want to retrieve, such as <code>AmazonEC2</code>. You can use the <code>ServiceCode</code> to filter the results in a <code>GetProducts</code> call. To retrieve a list of all services, leave this blank.',
    ),
  ),
  'FormatVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The format version that you want the response to be in.</p> <p>Valid values are: <code>aws_v1</code> </p>',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results that you want to retrieve.',
    ),
  ),
  'MaxResults?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results that you want returned in the response.',
    ),
  ),
})

export type DescribeServicesRequest = typeof DescribeServicesRequestSchema.infer

export const InternalErrorExceptionSchema = type('unknown')

export type InternalErrorException = typeof InternalErrorExceptionSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const ExpiredNextTokenExceptionSchema = type('unknown')

export type ExpiredNextTokenException = typeof ExpiredNextTokenExceptionSchema.infer

export const AttributeValueSchema = type({
  'Value?': type(StringSchema).and(
    type('unknown').describe('The specific value of an <code>attributeName</code>.'),
  ),
}).describe(
  'The values of a given attribute, such as <code>Throughput Optimized HDD</code> or <code>Provisioned IOPS</code> for the <code>Amazon EC2</code> <code>volumeType</code> attribute.',
)

export type AttributeValue = typeof AttributeValueSchema.infer

export const AttributeValueListSchema = type(AttributeValueSchema).array()

export type AttributeValueList = typeof AttributeValueListSchema.infer

export const GetAttributeValuesResponseSchema = type({
  'AttributeValues?': type(AttributeValueListSchema).and(
    type('unknown').describe(
      'The list of values for an attribute. For example, <code>Throughput Optimized HDD</code> and <code>Provisioned IOPS</code> are two available values for the <code>AmazonEC2</code> <code>volumeType</code>.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results to retrieve.',
    ),
  ),
})

export type GetAttributeValuesResponse = typeof GetAttributeValuesResponseSchema.infer

export const GetAttributeValuesRequestSchema = type({
  ServiceCode: type(StringSchema).and(
    type('unknown').describe(
      'The service code for the service whose attributes you want to retrieve. For example, if you want the retrieve an EC2 attribute, use <code>AmazonEC2</code>.',
    ),
  ),
  AttributeName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the attribute that you want to retrieve the values for, such as <code>volumeType</code>.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results that you want to retrieve.',
    ),
  ),
  'MaxResults?': type(BoxedIntegerSchema).and(
    type('unknown').describe('The maximum number of results to return in response.'),
  ),
})

export type GetAttributeValuesRequest = typeof GetAttributeValuesRequestSchema.infer

export const GetPriceListFileUrlResponseSchema = type({
  'Url?': type(StringSchema).and(
    type('unknown').describe('The URL to download your Price List file from. '),
  ),
})

export type GetPriceListFileUrlResponse = typeof GetPriceListFileUrlResponseSchema.infer

export const PriceListArnSchema = type('string')
  .and(/^arn:.+:pricing::.*:price-list\/.{1,255}\/.{1,32}\/[A-Z]{3}\/[0-9]{14}\/[^\/]*$/)
  .narrow((data, ctx) => [...data].length >= 18 || ctx.mustBe('at least 18 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PriceListArn = typeof PriceListArnSchema.infer

export const FileFormatSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type FileFormat = typeof FileFormatSchema.infer

export const GetPriceListFileUrlRequestSchema = type({
  PriceListArn: type(PriceListArnSchema).and(
    type('unknown').describe(
      'The unique identifier that maps to where your Price List files are located. <code>PriceListArn</code> can be obtained from the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_ListPriceLists.html"> <code>ListPriceLists</code> </a> response. ',
    ),
  ),
  FileFormat: type(FileFormatSchema).and(
    type('unknown').describe(
      'The format that you want to retrieve your Price List files in. The <code>FileFormat</code> can be obtained from the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_ListPriceLists.html"> <code>ListPriceLists</code> </a> response. ',
    ),
  ),
})

export type GetPriceListFileUrlRequest = typeof GetPriceListFileUrlRequestSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const PriceListJsonItemSchema = type('string')

export type PriceListJsonItem = typeof PriceListJsonItemSchema.infer

export const PriceListJsonItemsSchema = type(PriceListJsonItemSchema).array()

export type PriceListJsonItems = typeof PriceListJsonItemsSchema.infer

export const GetProductsResponseSchema = type({
  'FormatVersion?': type(StringSchema).and(
    type('unknown').describe('The format version of the response. For example, aws_v1.'),
  ),
  'PriceList?': type(PriceListJsonItemsSchema).and(
    type('unknown').describe(
      'The list of products that match your filters. The list contains both the product metadata and the price information.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results to retrieve.',
    ),
  ),
})

export type GetProductsResponse = typeof GetProductsResponseSchema.infer

export const FilterTypeSchema = type("'TERM_MATCH'")

export type FilterType = typeof FilterTypeSchema.infer

export const FilterSchema = type({
  Type: type(FilterTypeSchema).and(
    type('unknown').describe(
      '<p>The type of filter that you want to use.</p> <p>Valid values are: <code>TERM_MATCH</code>. <code>TERM_MATCH</code> returns only products that match both the given filter field and the given value.</p>',
    ),
  ),
  Field: type(StringSchema).and(
    type('unknown').describe(
      '<p>The product metadata field that you want to filter on. You can filter by just the service code to see all products for a specific service, filter by just the attribute name to see a specific attribute for multiple services, or use both a service code and an attribute name to retrieve only products that match both fields.</p> <p>Valid values include: <code>ServiceCode</code>, and all attribute names</p> <p>For example, you can filter by the <code>AmazonEC2</code> service code and the <code>volumeType</code> attribute name to get the prices for only Amazon EC2 volumes.</p>',
    ),
  ),
  Value: type(StringSchema).and(
    type('unknown').describe(
      "The service code or attribute value that you want to filter by. If you're filtering by service code this is the actual service code, such as <code>AmazonEC2</code>. If you're filtering by attribute name, this is the attribute value that you want the returned products to match, such as a <code>Provisioned IOPS</code> volume.",
    ),
  ),
}).describe('The constraints that you want all returned products to match.')

export type Filter = typeof FilterSchema.infer

export const FiltersSchema = type(FilterSchema).array()

export type Filters = typeof FiltersSchema.infer

export const GetProductsRequestSchema = type({
  ServiceCode: type(StringSchema).and(
    type('unknown').describe('The code for the service whose products you want to retrieve. '),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      'The list of filters that limit the returned products. only products that match all filters are returned.',
    ),
  ),
  'FormatVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The format version that you want the response to be in.</p> <p>Valid values are: <code>aws_v1</code> </p>',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results that you want to retrieve.',
    ),
  ),
  'MaxResults?': type(BoxedIntegerSchema).and(
    type('unknown').describe('The maximum number of results to return in the response.'),
  ),
})

export type GetProductsRequest = typeof GetProductsRequestSchema.infer

export const RegionCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type RegionCode = typeof RegionCodeSchema.infer

export const CurrencyCodeSchema = type('string').and(/^[A-Z]{3}$/)

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const FileFormatsSchema = type(FileFormatSchema).array()

export type FileFormats = typeof FileFormatsSchema.infer

export const PriceListSchema = type({
  'PriceListArn?': type(PriceListArnSchema).and(
    type('unknown').describe(
      'The unique identifier that maps to where your Price List files are located. <code>PriceListArn</code> can be obtained from the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_ListPriceLists.html"> <code>ListPriceList</code> </a> response. ',
    ),
  ),
  'RegionCode?': type(RegionCodeSchema).and(
    type('unknown').describe(
      'This is used to filter the Price List by Amazon Web Services Region. For example, to get the price list only for the <code>US East (N. Virginia)</code> Region, use <code>us-east-1</code>. If nothing is specified, you retrieve price lists for all applicable Regions. The available <code>RegionCode</code> list can be retrieved from <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_GetAttributeValues.html"> <code>GetAttributeValues</code> </a> API. ',
    ),
  ),
  'CurrencyCode?': type(CurrencyCodeSchema).and(
    type('unknown').describe(
      'The three alphabetical character ISO-4217 currency code the Price List files are denominated in. ',
    ),
  ),
  'FileFormats?': type(FileFormatsSchema).and(
    type('unknown').describe(
      'The format you want to retrieve your Price List files. The <code>FileFormat</code> can be obtained from the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_ListPriceLists.html"> <code>ListPriceList</code> </a> response. ',
    ),
  ),
}).describe(
  '<p> <i> <b>This feature is in preview release and is subject to change. Your use of Amazon Web Services Price List API is subject to the Beta Service Participation terms of the <a href="https://aws.amazon.com/service-terms/">Amazon Web Services Service Terms</a> (Section 1.10).</b> </i> </p> <p>This is the type of price list references that match your request. </p>',
)

export type PriceList = typeof PriceListSchema.infer

export const PriceListsSchema = type(PriceListSchema).array()

export type PriceLists = typeof PriceListsSchema.infer

export const ListPriceListsResponseSchema = type({
  'PriceLists?': type(PriceListsSchema).and(
    type('unknown').describe('The type of price list references that match your request. '),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results to retrieve. ',
    ),
  ),
})

export type ListPriceListsResponse = typeof ListPriceListsResponseSchema.infer

export const ServiceCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type ServiceCode = typeof ServiceCodeSchema.infer

export const EffectiveDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type EffectiveDate = typeof EffectiveDateSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListPriceListsRequestSchema = type({
  ServiceCode: type(ServiceCodeSchema).and(
    type('unknown').describe(
      '<p>The service code or the Savings Plan service code for the attributes that you want to retrieve. For example, to get the list of applicable Amazon EC2 price lists, use <code>AmazonEC2</code>. For a full list of service codes containing On-Demand and Reserved Instance (RI) pricing, use the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_DescribeServices.html#awscostmanagement-pricing_DescribeServices-request-FormatVersion"> <code>DescribeServices</code> </a> API.</p> <p>To retrieve the Compute Savings Plan price lists, use <code>ComputeSavingsPlans</code>. To retrieve Machine Learning Savings Plans price lists, use <code>MachineLearningSavingsPlans</code>. </p>',
    ),
  ),
  EffectiveDate: type(EffectiveDateSchema).and(
    type('unknown').describe('The date that the Price List file prices are effective from. '),
  ),
  'RegionCode?': type(RegionCodeSchema).and(
    type('unknown').describe(
      'This is used to filter the Price List by Amazon Web Services Region. For example, to get the price list only for the <code>US East (N. Virginia)</code> Region, use <code>us-east-1</code>. If nothing is specified, you retrieve price lists for all applicable Regions. The available <code>RegionCode</code> list can be retrieved from <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_GetAttributeValues.html"> <code>GetAttributeValues</code> </a> API.',
    ),
  ),
  CurrencyCode: type(CurrencyCodeSchema).and(
    type('unknown').describe(
      'The three alphabetical character ISO-4217 currency code that the Price List files are denominated in. ',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results that you want to retrieve. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in the response. '),
  ),
})

export type ListPriceListsRequest = typeof ListPriceListsRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSPriceListServiceDescribeServicesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSPriceListService.DescribeServices'",
    })['~standard'],
  },
  json: { '~standard': DescribeServicesRequestSchema['~standard'] },
  response: { '~standard': DescribeServicesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSPriceListServiceGetAttributeValuesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSPriceListService.GetAttributeValues'",
    })['~standard'],
  },
  json: { '~standard': GetAttributeValuesRequestSchema['~standard'] },
  response: { '~standard': GetAttributeValuesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSPriceListServiceGetPriceListFileUrlHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSPriceListService.GetPriceListFileUrl'",
    })['~standard'],
  },
  json: { '~standard': GetPriceListFileUrlRequestSchema['~standard'] },
  response: { '~standard': GetPriceListFileUrlResponseSchema['~standard'] },
})

export const postXAmzTargetAWSPriceListServiceGetProductsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSPriceListService.GetProducts'",
    })['~standard'],
  },
  json: { '~standard': GetProductsRequestSchema['~standard'] },
  response: { '~standard': GetProductsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSPriceListServiceListPriceListsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSPriceListService.ListPriceLists'",
    })['~standard'],
  },
  json: { '~standard': ListPriceListsRequestSchema['~standard'] },
  response: { '~standard': ListPriceListsResponseSchema['~standard'] },
})
