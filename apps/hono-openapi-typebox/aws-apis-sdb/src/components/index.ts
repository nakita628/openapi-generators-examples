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

export const DeletableAttributeSchema = Type.Object(
  {
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the attribute.' })]),
    Value: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The value of the attribute.' })]),
    ),
  },
  { ref: 'DeletableAttribute', description: '' },
)

export type DeletableAttribute = Static<typeof DeletableAttributeSchema>

export const DeletableAttributeListSchema = Type.Array(
  Type.Intersect([DeletableAttributeSchema, Type.Any()]),
  { ref: 'DeletableAttributeList' },
)

export type DeletableAttributeList = Static<typeof DeletableAttributeListSchema>

export const DeletableItemSchema = Type.Object(
  {
    Name: Type.Intersect([StringSchema, Type.Any()]),
    Attributes: Type.Optional(DeletableAttributeListSchema),
  },
  { ref: 'DeletableItem' },
)

export type DeletableItem = Static<typeof DeletableItemSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ReplaceableAttributeSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the replaceable attribute.' }),
    ]),
    Value: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The value of the replaceable attribute.' }),
    ]),
    Replace: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A flag specifying whether or not to replace the attribute/value pair or to add a new attribute/value pair. The default setting is <code>false</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ReplaceableAttribute', description: '' },
)

export type ReplaceableAttribute = Static<typeof ReplaceableAttributeSchema>

export const ReplaceableAttributeListSchema = Type.Array(
  Type.Intersect([ReplaceableAttributeSchema, Type.Any()]),
  { ref: 'ReplaceableAttributeList' },
)

export type ReplaceableAttributeList = Static<typeof ReplaceableAttributeListSchema>

export const ReplaceableItemSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the replaceable item.' }),
    ]),
    Attributes: Type.Intersect([
      ReplaceableAttributeListSchema,
      Type.Any({ description: 'The list of attributes for a replaceable item.' }),
    ]),
  },
  { ref: 'ReplaceableItem', description: '' },
)

export type ReplaceableItem = Static<typeof ReplaceableItemSchema>

export const FloatSchema = Type.Number({ ref: 'Float' })

export type Float = Static<typeof FloatSchema>

export const DuplicateItemNameSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { ref: 'DuplicateItemName', description: 'The item name was specified more than once. ' },
)

export type DuplicateItemName = Static<typeof DuplicateItemNameSchema>

export const InvalidParameterValueSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { ref: 'InvalidParameterValue', description: 'The value for a parameter is invalid.' },
)

export type InvalidParameterValue = Static<typeof InvalidParameterValueSchema>

export const MissingParameterSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  {
    ref: 'MissingParameter',
    description: 'The request must contain the specified missing parameter.',
  },
)

export type MissingParameter = Static<typeof MissingParameterSchema>

export const NoSuchDomainSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { ref: 'NoSuchDomain', description: 'The specified domain does not exist.' },
)

export type NoSuchDomain = Static<typeof NoSuchDomainSchema>

export const NumberItemAttributesExceededSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { ref: 'NumberItemAttributesExceeded', description: 'Too many attributes in this item.' },
)

export type NumberItemAttributesExceeded = Static<typeof NumberItemAttributesExceededSchema>

export const NumberDomainAttributesExceededSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { ref: 'NumberDomainAttributesExceeded', description: 'Too many attributes in this domain.' },
)

export type NumberDomainAttributesExceeded = Static<typeof NumberDomainAttributesExceededSchema>

export const NumberDomainBytesExceededSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { ref: 'NumberDomainBytesExceeded', description: 'Too many bytes in this domain.' },
)

export type NumberDomainBytesExceeded = Static<typeof NumberDomainBytesExceededSchema>

export const NumberSubmittedItemsExceededSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { ref: 'NumberSubmittedItemsExceeded', description: 'Too many items exist in a single call.' },
)

export type NumberSubmittedItemsExceeded = Static<typeof NumberSubmittedItemsExceededSchema>

export const NumberSubmittedAttributesExceededSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  {
    ref: 'NumberSubmittedAttributesExceeded',
    description: 'Too many attributes exist in a single call.',
  },
)

export type NumberSubmittedAttributesExceeded = Static<
  typeof NumberSubmittedAttributesExceededSchema
>

export const NumberDomainsExceededSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { ref: 'NumberDomainsExceeded', description: 'Too many domains exist per this account.' },
)

export type NumberDomainsExceeded = Static<typeof NumberDomainsExceededSchema>

export const AttributeDoesNotExistSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { ref: 'AttributeDoesNotExist', description: 'The specified attribute does not exist.' },
)

export type AttributeDoesNotExist = Static<typeof AttributeDoesNotExistSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const DomainMetadataResultSchema = Type.Object(
  {
    ItemCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of all items in the domain.' }),
      ]),
    ),
    ItemNamesSizeBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The total size of all item names in the domain, in bytes.' }),
      ]),
    ),
    AttributeNameCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of unique attribute names in the domain.' }),
      ]),
    ),
    AttributeNamesSizeBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The total size of all unique attribute names in the domain, in bytes.',
        }),
      ]),
    ),
    AttributeValueCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of all attribute name/value pairs in the domain.' }),
      ]),
    ),
    AttributeValuesSizeBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The total size of all attribute values in the domain, in bytes.',
        }),
      ]),
    ),
    Timestamp: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The data and time when metadata was calculated, in Epoch (UNIX) seconds.',
        }),
      ]),
    ),
  },
  { ref: 'DomainMetadataResult' },
)

export type DomainMetadataResult = Static<typeof DomainMetadataResultSchema>

export const AttributeSchema = Type.Object(
  {
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the attribute.' })]),
    AlternateNameEncoding: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: '' })]),
    ),
    Value: Type.Intersect([StringSchema, Type.Any({ description: 'The value of the attribute.' })]),
    AlternateValueEncoding: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: '' })]),
    ),
  },
  { ref: 'Attribute', description: '' },
)

export type Attribute = Static<typeof AttributeSchema>

export const AttributeListSchema = Type.Array(Type.Intersect([AttributeSchema, Type.Any()]), {
  ref: 'AttributeList',
})

export type AttributeList = Static<typeof AttributeListSchema>

export const GetAttributesResultSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        AttributeListSchema,
        Type.Any({ description: 'The list of attributes returned by the operation.' }),
      ]),
    ),
  },
  { ref: 'GetAttributesResult' },
)

export type GetAttributesResult = Static<typeof GetAttributesResultSchema>

export const DomainNameListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'DomainNameList',
})

export type DomainNameList = Static<typeof DomainNameListSchema>

export const ListDomainsResultSchema = Type.Object(
  {
    DomainNames: Type.Optional(
      Type.Intersect([
        DomainNameListSchema,
        Type.Any({ description: 'A list of domain names that match the expression.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An opaque token indicating that there are more domains than the specified <code>MaxNumberOfDomains</code> still available.',
        }),
      ]),
    ),
  },
  { ref: 'ListDomainsResult' },
)

export type ListDomainsResult = Static<typeof ListDomainsResultSchema>

export const InvalidNextTokenSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { ref: 'InvalidNextToken', description: 'The specified NextToken is not valid. ' },
)

export type InvalidNextToken = Static<typeof InvalidNextTokenSchema>

export const ItemSchema = Type.Object(
  {
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the item.' })]),
    AlternateNameEncoding: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: '' })]),
    ),
    Attributes: Type.Intersect([
      AttributeListSchema,
      Type.Any({ description: 'A list of attributes.' }),
    ]),
  },
  { ref: 'Item', description: '' },
)

export type Item = Static<typeof ItemSchema>

export const ItemListSchema = Type.Array(Type.Intersect([ItemSchema, Type.Any()]), {
  ref: 'ItemList',
})

export type ItemList = Static<typeof ItemListSchema>

export const SelectResultSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ItemListSchema,
        Type.Any({ description: 'A list of items that match the select expression.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An opaque token indicating that more items than <code>MaxNumberOfItems</code> were matched, the response size exceeded 1 megabyte, or the execution time exceeded 5 seconds.',
        }),
      ]),
    ),
  },
  { ref: 'SelectResult' },
)

export type SelectResult = Static<typeof SelectResultSchema>

export const InvalidNumberPredicatesSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  {
    ref: 'InvalidNumberPredicates',
    description: 'Too many predicates exist in the query expression.',
  },
)

export type InvalidNumberPredicates = Static<typeof InvalidNumberPredicatesSchema>

export const InvalidNumberValueTestsSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  {
    ref: 'InvalidNumberValueTests',
    description: 'Too many predicates exist in the query expression.',
  },
)

export type InvalidNumberValueTests = Static<typeof InvalidNumberValueTestsSchema>

export const InvalidQueryExpressionSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  {
    ref: 'InvalidQueryExpression',
    description: 'The specified query expression syntax is not valid.',
  },
)

export type InvalidQueryExpression = Static<typeof InvalidQueryExpressionSchema>

export const RequestTimeoutSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  {
    ref: 'RequestTimeout',
    description:
      'A timeout occurred when attempting to query the specified domain with specified query expression.',
  },
)

export type RequestTimeout = Static<typeof RequestTimeoutSchema>

export const TooManyRequestedAttributesSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { ref: 'TooManyRequestedAttributes', description: 'Too many attributes requested.' },
)

export type TooManyRequestedAttributes = Static<typeof TooManyRequestedAttributesSchema>

export const AttributeNameListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'AttributeNameList',
})

export type AttributeNameList = Static<typeof AttributeNameListSchema>

export const DeletableItemListSchema = Type.Array(
  Type.Intersect([DeletableItemSchema, Type.Any()]),
  { ref: 'DeletableItemList' },
)

export type DeletableItemList = Static<typeof DeletableItemListSchema>

export const BatchDeleteAttributesRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The name of the domain in which the attributes are being deleted.',
      }),
    ]),
    Items: Type.Intersect([
      DeletableItemListSchema,
      Type.Any({ description: 'A list of items on which to perform the operation.' }),
    ]),
  },
  { ref: 'BatchDeleteAttributesRequest' },
)

export type BatchDeleteAttributesRequest = Static<typeof BatchDeleteAttributesRequestSchema>

export const ReplaceableItemListSchema = Type.Array(
  Type.Intersect([ReplaceableItemSchema, Type.Any()]),
  { ref: 'ReplaceableItemList' },
)

export type ReplaceableItemList = Static<typeof ReplaceableItemListSchema>

export const BatchPutAttributesRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the domain in which the attributes are being stored.' }),
    ]),
    Items: Type.Intersect([
      ReplaceableItemListSchema,
      Type.Any({ description: 'A list of items on which to perform the operation.' }),
    ]),
  },
  { ref: 'BatchPutAttributesRequest' },
)

export type BatchPutAttributesRequest = Static<typeof BatchPutAttributesRequestSchema>

export const CreateDomainRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The name of the domain to create. The name can range between 3 and 255 characters and can contain the following characters: a-z, A-Z, 0-9, '_', '-', and '.'.",
      }),
    ]),
  },
  { ref: 'CreateDomainRequest' },
)

export type CreateDomainRequest = Static<typeof CreateDomainRequestSchema>

export const UpdateConditionSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the attribute involved in the condition.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The value of an attribute. This value can only be specified when the <code>Exists</code> parameter is equal to <code>true</code>.',
        }),
      ]),
    ),
    Exists: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A value specifying whether or not the specified attribute must exist with the specified value in order for the update condition to be satisfied. Specify <code>true</code> if the attribute must exist for the update condition to be satisfied. Specify <code>false</code> if the attribute should not exist in order for the update condition to be satisfied.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateCondition',
    description:
      " Specifies the conditions under which data should be updated. If an update condition is specified for a request, the data will only be updated if the condition is satisfied. For example, if an attribute with a specific name and value exists, or if a specific attribute doesn't exist. ",
  },
)

export type UpdateCondition = Static<typeof UpdateConditionSchema>

export const DeleteAttributesRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the domain in which to perform the operation.' }),
    ]),
    ItemName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the item. Similar to rows on a spreadsheet, items represent individual objects that contain one or more value-attribute pairs.',
      }),
    ]),
    Attributes: Type.Optional(
      Type.Intersect([
        DeletableAttributeListSchema,
        Type.Any({
          description:
            'A list of Attributes. Similar to columns on a spreadsheet, attributes represent categories of data that can be assigned to items.',
        }),
      ]),
    ),
    Expected: Type.Optional(
      Type.Intersect([
        UpdateConditionSchema,
        Type.Any({
          description:
            'The update condition which, if specified, determines whether the specified attributes will be deleted or not. The update condition must be satisfied in order for this request to be processed and the attributes to be deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteAttributesRequest' },
)

export type DeleteAttributesRequest = Static<typeof DeleteAttributesRequestSchema>

export const DeleteDomainRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the domain to delete.' }),
    ]),
  },
  { ref: 'DeleteDomainRequest' },
)

export type DeleteDomainRequest = Static<typeof DeleteDomainRequestSchema>

export const DomainMetadataRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the domain for which to display the metadata of.' }),
    ]),
  },
  { ref: 'DomainMetadataRequest' },
)

export type DomainMetadataRequest = Static<typeof DomainMetadataRequestSchema>

export const GetAttributesRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the domain in which to perform the operation.' }),
    ]),
    ItemName: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the item.' })]),
    AttributeNames: Type.Optional(
      Type.Intersect([
        AttributeNameListSchema,
        Type.Any({ description: 'The names of the attributes.' }),
      ]),
    ),
    ConsistentRead: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Determines whether or not strong consistency should be enforced when data is read from SimpleDB. If <code>true</code>, any data previously written to SimpleDB will be returned. Otherwise, results will be consistent eventually, and the client may not see data that was written immediately before your read.',
        }),
      ]),
    ),
  },
  { ref: 'GetAttributesRequest' },
)

export type GetAttributesRequest = Static<typeof GetAttributesRequestSchema>

export const ListDomainsRequestSchema = Type.Object(
  {
    MaxNumberOfDomains: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of domain names you want returned. The range is 1 to 100. The default setting is 100.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A string informing Amazon SimpleDB where to start the next list of domain names.',
        }),
      ]),
    ),
  },
  { ref: 'ListDomainsRequest' },
)

export type ListDomainsRequest = Static<typeof ListDomainsRequestSchema>

export const PutAttributesRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the domain in which to perform the operation.' }),
    ]),
    ItemName: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the item.' })]),
    Attributes: Type.Intersect([
      ReplaceableAttributeListSchema,
      Type.Any({ description: 'The list of attributes.' }),
    ]),
    Expected: Type.Optional(
      Type.Intersect([
        UpdateConditionSchema,
        Type.Any({
          description:
            'The update condition which, if specified, determines whether the specified attributes will be updated or not. The update condition must be satisfied in order for this request to be processed and the attributes to be updated.',
        }),
      ]),
    ),
  },
  { ref: 'PutAttributesRequest' },
)

export type PutAttributesRequest = Static<typeof PutAttributesRequestSchema>

export const SelectRequestSchema = Type.Object(
  {
    SelectExpression: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The expression used to query the domain.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A string informing Amazon SimpleDB where to start the next list of <code>ItemNames</code>.',
        }),
      ]),
    ),
    ConsistentRead: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Determines whether or not strong consistency should be enforced when data is read from SimpleDB. If <code>true</code>, any data previously written to SimpleDB will be returned. Otherwise, results will be consistent eventually, and the client may not see data that was written immediately before your read.',
        }),
      ]),
    ),
  },
  { ref: 'SelectRequest' },
)

export type SelectRequest = Static<typeof SelectRequestSchema>

export const AWSAccessKeyIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ActionParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SignatureMethodParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SignatureVersionParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TimestampParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VersionParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v2',
  'x-amazon-apigateway-authtype': 'awsSigv2',
}
