import { t } from 'elysia'

export const StringSchema = t.String()

export const DeletableAttributeSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: '' },
)

export const DeletableAttributeListSchema = t.Array(
  t.Intersect([DeletableAttributeSchema, t.Unknown()]),
)

export const DeletableItemSchema = t.Object({
  Name: t.Intersect([StringSchema, t.Unknown()]),
  Attributes: t.Optional(DeletableAttributeListSchema),
})

export const BooleanSchema = t.Boolean()

export const ReplaceableAttributeSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Value: t.Intersect([StringSchema, t.Unknown()]),
    Replace: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: '' },
)

export const ReplaceableAttributeListSchema = t.Array(
  t.Intersect([ReplaceableAttributeSchema, t.Unknown()]),
)

export const ReplaceableItemSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Attributes: t.Intersect([ReplaceableAttributeListSchema, t.Unknown()]),
  },
  { description: '' },
)

export const FloatSchema = t.Number({ format: 'float' })

export const DuplicateItemNameSchema = t.Object(
  { BoxUsage: t.Optional(FloatSchema) },
  { description: 'The item name was specified more than once. ' },
)

export const InvalidParameterValueSchema = t.Object(
  { BoxUsage: t.Optional(FloatSchema) },
  { description: 'The value for a parameter is invalid.' },
)

export const MissingParameterSchema = t.Object(
  { BoxUsage: t.Optional(FloatSchema) },
  { description: 'The request must contain the specified missing parameter.' },
)

export const NoSuchDomainSchema = t.Object(
  { BoxUsage: t.Optional(FloatSchema) },
  { description: 'The specified domain does not exist.' },
)

export const NumberItemAttributesExceededSchema = t.Object(
  { BoxUsage: t.Optional(FloatSchema) },
  { description: 'Too many attributes in this item.' },
)

export const NumberDomainAttributesExceededSchema = t.Object(
  { BoxUsage: t.Optional(FloatSchema) },
  { description: 'Too many attributes in this domain.' },
)

export const NumberDomainBytesExceededSchema = t.Object(
  { BoxUsage: t.Optional(FloatSchema) },
  { description: 'Too many bytes in this domain.' },
)

export const NumberSubmittedItemsExceededSchema = t.Object(
  { BoxUsage: t.Optional(FloatSchema) },
  { description: 'Too many items exist in a single call.' },
)

export const NumberSubmittedAttributesExceededSchema = t.Object(
  { BoxUsage: t.Optional(FloatSchema) },
  { description: 'Too many attributes exist in a single call.' },
)

export const NumberDomainsExceededSchema = t.Object(
  { BoxUsage: t.Optional(FloatSchema) },
  { description: 'Too many domains exist per this account.' },
)

export const AttributeDoesNotExistSchema = t.Object(
  { BoxUsage: t.Optional(FloatSchema) },
  { description: 'The specified attribute does not exist.' },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const DomainMetadataResultSchema = t.Object({
  ItemCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  ItemNamesSizeBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  AttributeNameCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  AttributeNamesSizeBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  AttributeValueCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  AttributeValuesSizeBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  Timestamp: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
})

export const AttributeSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    AlternateNameEncoding: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Intersect([StringSchema, t.Unknown()]),
    AlternateValueEncoding: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: '' },
)

export const AttributeListSchema = t.Array(t.Intersect([AttributeSchema, t.Unknown()]))

export const GetAttributesResultSchema = t.Object({
  Attributes: t.Optional(t.Intersect([AttributeListSchema, t.Unknown()])),
})

export const DomainNameListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const ListDomainsResultSchema = t.Object({
  DomainNames: t.Optional(t.Intersect([DomainNameListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const InvalidNextTokenSchema = t.Object(
  { BoxUsage: t.Optional(FloatSchema) },
  { description: 'The specified NextToken is not valid. ' },
)

export const ItemSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    AlternateNameEncoding: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Attributes: t.Intersect([AttributeListSchema, t.Unknown()]),
  },
  { description: '' },
)

export const ItemListSchema = t.Array(t.Intersect([ItemSchema, t.Unknown()]))

export const SelectResultSchema = t.Object({
  Items: t.Optional(t.Intersect([ItemListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const InvalidNumberPredicatesSchema = t.Object(
  { BoxUsage: t.Optional(FloatSchema) },
  { description: 'Too many predicates exist in the query expression.' },
)

export const InvalidNumberValueTestsSchema = t.Object(
  { BoxUsage: t.Optional(FloatSchema) },
  { description: 'Too many predicates exist in the query expression.' },
)

export const InvalidQueryExpressionSchema = t.Object(
  { BoxUsage: t.Optional(FloatSchema) },
  { description: 'The specified query expression syntax is not valid.' },
)

export const RequestTimeoutSchema = t.Object(
  { BoxUsage: t.Optional(FloatSchema) },
  {
    description:
      'A timeout occurred when attempting to query the specified domain with specified query expression.',
  },
)

export const TooManyRequestedAttributesSchema = t.Object(
  { BoxUsage: t.Optional(FloatSchema) },
  { description: 'Too many attributes requested.' },
)

export const AttributeNameListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const DeletableItemListSchema = t.Array(t.Intersect([DeletableItemSchema, t.Unknown()]))

export const BatchDeleteAttributesRequestSchema = t.Object(
  {
    DomainName: t.Intersect([StringSchema, t.Unknown()]),
    Items: t.Intersect([DeletableItemListSchema, t.Unknown()]),
  },
  { title: 'BatchDeleteAttributesRequest' },
)

export const ReplaceableItemListSchema = t.Array(t.Intersect([ReplaceableItemSchema, t.Unknown()]))

export const BatchPutAttributesRequestSchema = t.Object(
  {
    DomainName: t.Intersect([StringSchema, t.Unknown()]),
    Items: t.Intersect([ReplaceableItemListSchema, t.Unknown()]),
  },
  { title: 'BatchPutAttributesRequest' },
)

export const CreateDomainRequestSchema = t.Object(
  { DomainName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'CreateDomainRequest' },
)

export const UpdateConditionSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Exists: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      " Specifies the conditions under which data should be updated. If an update condition is specified for a request, the data will only be updated if the condition is satisfied. For example, if an attribute with a specific name and value exists, or if a specific attribute doesn't exist. ",
  },
)

export const DeleteAttributesRequestSchema = t.Object(
  {
    DomainName: t.Intersect([StringSchema, t.Unknown()]),
    ItemName: t.Intersect([StringSchema, t.Unknown()]),
    Attributes: t.Optional(t.Intersect([DeletableAttributeListSchema, t.Unknown()])),
    Expected: t.Optional(t.Intersect([UpdateConditionSchema, t.Unknown()])),
  },
  { title: 'DeleteAttributesRequest' },
)

export const DeleteDomainRequestSchema = t.Object(
  { DomainName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteDomainRequest' },
)

export const DomainMetadataRequestSchema = t.Object(
  { DomainName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DomainMetadataRequest' },
)

export const GetAttributesRequestSchema = t.Object(
  {
    DomainName: t.Intersect([StringSchema, t.Unknown()]),
    ItemName: t.Intersect([StringSchema, t.Unknown()]),
    AttributeNames: t.Optional(t.Intersect([AttributeNameListSchema, t.Unknown()])),
    ConsistentRead: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetAttributesRequest' },
)

export const ListDomainsRequestSchema = t.Object(
  {
    MaxNumberOfDomains: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListDomainsRequest' },
)

export const PutAttributesRequestSchema = t.Object(
  {
    DomainName: t.Intersect([StringSchema, t.Unknown()]),
    ItemName: t.Intersect([StringSchema, t.Unknown()]),
    Attributes: t.Intersect([ReplaceableAttributeListSchema, t.Unknown()]),
    Expected: t.Optional(t.Intersect([UpdateConditionSchema, t.Unknown()])),
  },
  { title: 'PutAttributesRequest' },
)

export const SelectRequestSchema = t.Object(
  {
    SelectExpression: t.Intersect([StringSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConsistentRead: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'SelectRequest' },
)
