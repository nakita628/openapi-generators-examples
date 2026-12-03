import { t } from 'elysia'

export const StringSchema = t.String()

export const AttributeNameListSchema = t.Array(StringSchema)

export const ServiceSchema = t.Object(
  {
    ServiceCode: t.Intersect([StringSchema, t.Unknown()]),
    AttributeNames: t.Optional(t.Intersect([AttributeNameListSchema, t.Unknown()])),
  },
  {
    description:
      'The metadata for a service, such as the service code and available attribute names.',
  },
)

export const ServiceListSchema = t.Array(ServiceSchema)

export const DescribeServicesResponseSchema = t.Object(
  {
    Services: t.Optional(t.Intersect([ServiceListSchema, t.Unknown()])),
    FormatVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const BoxedIntegerSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DescribeServicesRequestSchema = t.Object(
  {
    ServiceCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FormatVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
  },
  { title: 'DescribeServicesRequest' },
)

export const InternalErrorExceptionSchema = t.Unknown()

export const InvalidParameterExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const ExpiredNextTokenExceptionSchema = t.Unknown()

export const AttributeValueSchema = t.Object(
  { Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'The values of a given attribute, such as <code>Throughput Optimized HDD</code> or <code>Provisioned IOPS</code> for the <code>Amazon EC2</code> <code>volumeType</code> attribute.',
  },
)

export const AttributeValueListSchema = t.Array(AttributeValueSchema)

export const GetAttributeValuesResponseSchema = t.Object(
  {
    AttributeValues: t.Optional(t.Intersect([AttributeValueListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      AttributeValues: [{ Value: 'Throughput Optimized HDD' }, { Value: 'Provisioned IOPS' }],
      NextToken:
        'GpgauEXAMPLEezucl5LV0w==:7GzYJ0nw0DBTJ2J66EoTIIynE6O1uXwQtTRqioJzQadBnDVgHPzI1en4BUQnPCLpzeBk9RQQAWaFieA4+DapFAGLgk+Z/9/cTw9GldnPOHN98+FdmJP7wKU3QQpQ8MQr5KOeBkIsAqvAQYdL0DkL7tHwPtE5iCEByAmg9gcC/yBU1vAOsf7R3VaNN4M5jMDv3woSWqASSIlBVB6tgW78YL22KhssoItM/jWW+aP6Jqtq4mldxp/ct6DWAl+xLFwHU/CbketimPPXyqHF3/UXDw==',
    },
  },
)

export const GetAttributeValuesRequestSchema = t.Object(
  {
    ServiceCode: t.Intersect([StringSchema, t.Unknown()]),
    AttributeName: t.Intersect([StringSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
  },
  { title: 'GetAttributeValuesRequest' },
)

export const GetPriceListFileUrlResponseSchema = t.Object({
  Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PriceListArnSchema = t.String({
  pattern: '^arn:.+:pricing::.*:price-list/.{1,255}/.{1,32}/[A-Z]{3}/[0-9]{14}/[^/]*$',
  minLength: 18,
  maxLength: 2048,
})

export const FileFormatSchema = t.String({ minLength: 1, maxLength: 255 })

export const GetPriceListFileUrlRequestSchema = t.Object(
  {
    PriceListArn: t.Intersect([PriceListArnSchema, t.Unknown()]),
    FileFormat: t.Intersect([FileFormatSchema, t.Unknown()]),
  },
  { title: 'GetPriceListFileUrlRequest' },
)

export const AccessDeniedExceptionSchema = t.Unknown()

export const PriceListJsonItemSchema = t.String()

export const PriceListJsonItemsSchema = t.Array(PriceListJsonItemSchema)

export const GetProductsResponseSchema = t.Object({
  FormatVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PriceList: t.Optional(t.Intersect([PriceListJsonItemsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FilterTypeSchema = t.Literal('TERM_MATCH')

export const FilterSchema = t.Object(
  {
    Type: t.Intersect([FilterTypeSchema, t.Unknown()]),
    Field: t.Intersect([StringSchema, t.Unknown()]),
    Value: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'The constraints that you want all returned products to match.' },
)

export const FiltersSchema = t.Array(FilterSchema)

export const GetProductsRequestSchema = t.Object(
  {
    ServiceCode: t.Intersect([StringSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
    FormatVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
  },
  { title: 'GetProductsRequest' },
)

export const RegionCodeSchema = t.String({ minLength: 1, maxLength: 255 })

export const CurrencyCodeSchema = t.String({ pattern: '^[A-Z]{3}$' })

export const FileFormatsSchema = t.Array(FileFormatSchema)

export const PriceListSchema = t.Object(
  {
    PriceListArn: t.Optional(t.Intersect([PriceListArnSchema, t.Unknown()])),
    RegionCode: t.Optional(t.Intersect([RegionCodeSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([CurrencyCodeSchema, t.Unknown()])),
    FileFormats: t.Optional(t.Intersect([FileFormatsSchema, t.Unknown()])),
  },
  {
    description:
      '<p> <i> <b>This feature is in preview release and is subject to change. Your use of Amazon Web Services Price List API is subject to the Beta Service Participation terms of the <a href="https://aws.amazon.com/service-terms/">Amazon Web Services Service Terms</a> (Section 1.10).</b> </i> </p> <p>This is the type of price list references that match your request. </p>',
  },
)

export const PriceListsSchema = t.Array(PriceListSchema)

export const ListPriceListsResponseSchema = t.Object({
  PriceLists: t.Optional(t.Intersect([PriceListsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ServiceCodeSchema = t.String({ minLength: 1, maxLength: 32 })

export const EffectiveDateSchema = t.Date()

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListPriceListsRequestSchema = t.Object(
  {
    ServiceCode: t.Intersect([ServiceCodeSchema, t.Unknown()]),
    EffectiveDate: t.Intersect([EffectiveDateSchema, t.Unknown()]),
    RegionCode: t.Optional(t.Intersect([RegionCodeSchema, t.Unknown()])),
    CurrencyCode: t.Intersect([CurrencyCodeSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListPriceListsRequest' },
)
