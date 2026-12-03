import { Type, type Static } from 'typebox'

export const StringSchema = Type.String()

export type String = Static<typeof StringSchema>

export const DeletableAttributeSchema = Type.Object(
  {
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the attribute.' })]),
    Value: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The value of the attribute.' })]),
    ),
  },
  { description: '' },
)

export type DeletableAttribute = Static<typeof DeletableAttributeSchema>

export const DeletableAttributeListSchema = Type.Array(
  Type.Intersect([DeletableAttributeSchema, Type.Any()]),
)

export type DeletableAttributeList = Static<typeof DeletableAttributeListSchema>

export const DeletableItemSchema = Type.Object({
  Name: Type.Intersect([StringSchema, Type.Any()]),
  Attributes: Type.Optional(DeletableAttributeListSchema),
})

export type DeletableItem = Static<typeof DeletableItemSchema>

export const BooleanSchema = Type.Boolean()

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
  { description: '' },
)

export type ReplaceableAttribute = Static<typeof ReplaceableAttributeSchema>

export const ReplaceableAttributeListSchema = Type.Array(
  Type.Intersect([ReplaceableAttributeSchema, Type.Any()]),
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
  { description: '' },
)

export type ReplaceableItem = Static<typeof ReplaceableItemSchema>

export const FloatSchema = Type.Number()

export type Float = Static<typeof FloatSchema>

export const DuplicateItemNameSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { description: 'The item name was specified more than once. ' },
)

export type DuplicateItemName = Static<typeof DuplicateItemNameSchema>

export const InvalidParameterValueSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { description: 'The value for a parameter is invalid.' },
)

export type InvalidParameterValue = Static<typeof InvalidParameterValueSchema>

export const MissingParameterSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { description: 'The request must contain the specified missing parameter.' },
)

export type MissingParameter = Static<typeof MissingParameterSchema>

export const NoSuchDomainSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { description: 'The specified domain does not exist.' },
)

export type NoSuchDomain = Static<typeof NoSuchDomainSchema>

export const NumberItemAttributesExceededSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { description: 'Too many attributes in this item.' },
)

export type NumberItemAttributesExceeded = Static<typeof NumberItemAttributesExceededSchema>

export const NumberDomainAttributesExceededSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { description: 'Too many attributes in this domain.' },
)

export type NumberDomainAttributesExceeded = Static<typeof NumberDomainAttributesExceededSchema>

export const NumberDomainBytesExceededSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { description: 'Too many bytes in this domain.' },
)

export type NumberDomainBytesExceeded = Static<typeof NumberDomainBytesExceededSchema>

export const NumberSubmittedItemsExceededSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { description: 'Too many items exist in a single call.' },
)

export type NumberSubmittedItemsExceeded = Static<typeof NumberSubmittedItemsExceededSchema>

export const NumberSubmittedAttributesExceededSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { description: 'Too many attributes exist in a single call.' },
)

export type NumberSubmittedAttributesExceeded = Static<
  typeof NumberSubmittedAttributesExceededSchema
>

export const NumberDomainsExceededSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { description: 'Too many domains exist per this account.' },
)

export type NumberDomainsExceeded = Static<typeof NumberDomainsExceededSchema>

export const AttributeDoesNotExistSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { description: 'The specified attribute does not exist.' },
)

export type AttributeDoesNotExist = Static<typeof AttributeDoesNotExistSchema>

export const IntegerSchema = Type.Integer()

export type Integer = Static<typeof IntegerSchema>

export const LongSchema = Type.Integer()

export type Long = Static<typeof LongSchema>

export const DomainMetadataResultSchema = Type.Object({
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
      Type.Any({ description: 'The total size of all attribute values in the domain, in bytes.' }),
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
})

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
  { description: '' },
)

export type Attribute = Static<typeof AttributeSchema>

export const AttributeListSchema = Type.Array(Type.Intersect([AttributeSchema, Type.Any()]))

export type AttributeList = Static<typeof AttributeListSchema>

export const GetAttributesResultSchema = Type.Object({
  Attributes: Type.Optional(
    Type.Intersect([
      AttributeListSchema,
      Type.Any({ description: 'The list of attributes returned by the operation.' }),
    ]),
  ),
})

export type GetAttributesResult = Static<typeof GetAttributesResultSchema>

export const DomainNameListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]))

export type DomainNameList = Static<typeof DomainNameListSchema>

export const ListDomainsResultSchema = Type.Object({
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
})

export type ListDomainsResult = Static<typeof ListDomainsResultSchema>

export const InvalidNextTokenSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { description: 'The specified NextToken is not valid. ' },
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
  { description: '' },
)

export type Item = Static<typeof ItemSchema>

export const ItemListSchema = Type.Array(Type.Intersect([ItemSchema, Type.Any()]))

export type ItemList = Static<typeof ItemListSchema>

export const SelectResultSchema = Type.Object({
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
})

export type SelectResult = Static<typeof SelectResultSchema>

export const InvalidNumberPredicatesSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { description: 'Too many predicates exist in the query expression.' },
)

export type InvalidNumberPredicates = Static<typeof InvalidNumberPredicatesSchema>

export const InvalidNumberValueTestsSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { description: 'Too many predicates exist in the query expression.' },
)

export type InvalidNumberValueTests = Static<typeof InvalidNumberValueTestsSchema>

export const InvalidQueryExpressionSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { description: 'The specified query expression syntax is not valid.' },
)

export type InvalidQueryExpression = Static<typeof InvalidQueryExpressionSchema>

export const RequestTimeoutSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  {
    description:
      'A timeout occurred when attempting to query the specified domain with specified query expression.',
  },
)

export type RequestTimeout = Static<typeof RequestTimeoutSchema>

export const TooManyRequestedAttributesSchema = Type.Object(
  { BoxUsage: Type.Optional(FloatSchema) },
  { description: 'Too many attributes requested.' },
)

export type TooManyRequestedAttributes = Static<typeof TooManyRequestedAttributesSchema>

export const AttributeNameListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]))

export type AttributeNameList = Static<typeof AttributeNameListSchema>

export const DeletableItemListSchema = Type.Array(Type.Intersect([DeletableItemSchema, Type.Any()]))

export type DeletableItemList = Static<typeof DeletableItemListSchema>

export const BatchDeleteAttributesRequestSchema = Type.Object({
  DomainName: Type.Intersect([
    StringSchema,
    Type.Any({ description: 'The name of the domain in which the attributes are being deleted.' }),
  ]),
  Items: Type.Intersect([
    DeletableItemListSchema,
    Type.Any({ description: 'A list of items on which to perform the operation.' }),
  ]),
})

export type BatchDeleteAttributesRequest = Static<typeof BatchDeleteAttributesRequestSchema>

export const ReplaceableItemListSchema = Type.Array(
  Type.Intersect([ReplaceableItemSchema, Type.Any()]),
)

export type ReplaceableItemList = Static<typeof ReplaceableItemListSchema>

export const BatchPutAttributesRequestSchema = Type.Object({
  DomainName: Type.Intersect([
    StringSchema,
    Type.Any({ description: 'The name of the domain in which the attributes are being stored.' }),
  ]),
  Items: Type.Intersect([
    ReplaceableItemListSchema,
    Type.Any({ description: 'A list of items on which to perform the operation.' }),
  ]),
})

export type BatchPutAttributesRequest = Static<typeof BatchPutAttributesRequestSchema>

export const CreateDomainRequestSchema = Type.Object({
  DomainName: Type.Intersect([
    StringSchema,
    Type.Any({
      description:
        "The name of the domain to create. The name can range between 3 and 255 characters and can contain the following characters: a-z, A-Z, 0-9, '_', '-', and '.'.",
    }),
  ]),
})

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
    description:
      " Specifies the conditions under which data should be updated. If an update condition is specified for a request, the data will only be updated if the condition is satisfied. For example, if an attribute with a specific name and value exists, or if a specific attribute doesn't exist. ",
  },
)

export type UpdateCondition = Static<typeof UpdateConditionSchema>

export const DeleteAttributesRequestSchema = Type.Object({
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
})

export type DeleteAttributesRequest = Static<typeof DeleteAttributesRequestSchema>

export const DeleteDomainRequestSchema = Type.Object({
  DomainName: Type.Intersect([
    StringSchema,
    Type.Any({ description: 'The name of the domain to delete.' }),
  ]),
})

export type DeleteDomainRequest = Static<typeof DeleteDomainRequestSchema>

export const DomainMetadataRequestSchema = Type.Object({
  DomainName: Type.Intersect([
    StringSchema,
    Type.Any({ description: 'The name of the domain for which to display the metadata of.' }),
  ]),
})

export type DomainMetadataRequest = Static<typeof DomainMetadataRequestSchema>

export const GetAttributesRequestSchema = Type.Object({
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
})

export type GetAttributesRequest = Static<typeof GetAttributesRequestSchema>

export const ListDomainsRequestSchema = Type.Object({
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
})

export type ListDomainsRequest = Static<typeof ListDomainsRequestSchema>

export const PutAttributesRequestSchema = Type.Object({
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
})

export type PutAttributesRequest = Static<typeof PutAttributesRequestSchema>

export const SelectRequestSchema = Type.Object({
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
})

export type SelectRequest = Static<typeof SelectRequestSchema>

export const AWSAccessKeyIdParamsSchema = Type.String()
export const ActionParamsSchema = Type.String()
export const SignatureMethodParamsSchema = Type.String()
export const SignatureVersionParamsSchema = Type.String()
export const TimestampParamsSchema = Type.String()
export const VersionParamsSchema = Type.String()
export const SignatureParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v2',
  'x-amazon-apigateway-authtype': 'awsSigv2',
}
