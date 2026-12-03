import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const DeletableAttributeSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the attribute.')),
      ]),
      Value: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('The value of the attribute.'))]),
      ),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'DeletableAttribute' }),
)

export type DeletableAttribute = v.InferOutput<typeof DeletableAttributeSchema>

export const DeletableAttributeListSchema = v.pipe(
  v.array(v.intersect([DeletableAttributeSchema, v.any()])),
  v.metadata({ ref: 'DeletableAttributeList' }),
)

export type DeletableAttributeList = v.InferOutput<typeof DeletableAttributeListSchema>

export const DeletableItemSchema = v.pipe(
  v.object({
    Name: v.intersect([StringSchema, v.any()]),
    Attributes: v.optional(DeletableAttributeListSchema),
  }),
  v.metadata({ ref: 'DeletableItem' }),
)

export type DeletableItem = v.InferOutput<typeof DeletableItemSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ReplaceableAttributeSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the replaceable attribute.')),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The value of the replaceable attribute.')),
      ]),
      Replace: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'A flag specifying whether or not to replace the attribute/value pair or to add a new attribute/value pair. The default setting is <code>false</code>.',
            ),
          ),
        ]),
      ),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'ReplaceableAttribute' }),
)

export type ReplaceableAttribute = v.InferOutput<typeof ReplaceableAttributeSchema>

export const ReplaceableAttributeListSchema = v.pipe(
  v.array(v.intersect([ReplaceableAttributeSchema, v.any()])),
  v.metadata({ ref: 'ReplaceableAttributeList' }),
)

export type ReplaceableAttributeList = v.InferOutput<typeof ReplaceableAttributeListSchema>

export const ReplaceableItemSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the replaceable item.')),
      ]),
      Attributes: v.intersect([
        ReplaceableAttributeListSchema,
        v.pipe(v.any(), v.description('The list of attributes for a replaceable item.')),
      ]),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'ReplaceableItem' }),
)

export type ReplaceableItem = v.InferOutput<typeof ReplaceableItemSchema>

export const FloatSchema = v.pipe(
  v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  v.metadata({ ref: 'Float' }),
)

export type Float = v.InferOutput<typeof FloatSchema>

export const DuplicateItemNameSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ BoxUsage: FloatSchema })),
    v.description('The item name was specified more than once. '),
  ),
  v.metadata({ ref: 'DuplicateItemName' }),
)

export type DuplicateItemName = v.InferOutput<typeof DuplicateItemNameSchema>

export const InvalidParameterValueSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ BoxUsage: FloatSchema })),
    v.description('The value for a parameter is invalid.'),
  ),
  v.metadata({ ref: 'InvalidParameterValue' }),
)

export type InvalidParameterValue = v.InferOutput<typeof InvalidParameterValueSchema>

export const MissingParameterSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ BoxUsage: FloatSchema })),
    v.description('The request must contain the specified missing parameter.'),
  ),
  v.metadata({ ref: 'MissingParameter' }),
)

export type MissingParameter = v.InferOutput<typeof MissingParameterSchema>

export const NoSuchDomainSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ BoxUsage: FloatSchema })),
    v.description('The specified domain does not exist.'),
  ),
  v.metadata({ ref: 'NoSuchDomain' }),
)

export type NoSuchDomain = v.InferOutput<typeof NoSuchDomainSchema>

export const NumberItemAttributesExceededSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ BoxUsage: FloatSchema })),
    v.description('Too many attributes in this item.'),
  ),
  v.metadata({ ref: 'NumberItemAttributesExceeded' }),
)

export type NumberItemAttributesExceeded = v.InferOutput<typeof NumberItemAttributesExceededSchema>

export const NumberDomainAttributesExceededSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ BoxUsage: FloatSchema })),
    v.description('Too many attributes in this domain.'),
  ),
  v.metadata({ ref: 'NumberDomainAttributesExceeded' }),
)

export type NumberDomainAttributesExceeded = v.InferOutput<
  typeof NumberDomainAttributesExceededSchema
>

export const NumberDomainBytesExceededSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ BoxUsage: FloatSchema })),
    v.description('Too many bytes in this domain.'),
  ),
  v.metadata({ ref: 'NumberDomainBytesExceeded' }),
)

export type NumberDomainBytesExceeded = v.InferOutput<typeof NumberDomainBytesExceededSchema>

export const NumberSubmittedItemsExceededSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ BoxUsage: FloatSchema })),
    v.description('Too many items exist in a single call.'),
  ),
  v.metadata({ ref: 'NumberSubmittedItemsExceeded' }),
)

export type NumberSubmittedItemsExceeded = v.InferOutput<typeof NumberSubmittedItemsExceededSchema>

export const NumberSubmittedAttributesExceededSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ BoxUsage: FloatSchema })),
    v.description('Too many attributes exist in a single call.'),
  ),
  v.metadata({ ref: 'NumberSubmittedAttributesExceeded' }),
)

export type NumberSubmittedAttributesExceeded = v.InferOutput<
  typeof NumberSubmittedAttributesExceededSchema
>

export const NumberDomainsExceededSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ BoxUsage: FloatSchema })),
    v.description('Too many domains exist per this account.'),
  ),
  v.metadata({ ref: 'NumberDomainsExceeded' }),
)

export type NumberDomainsExceeded = v.InferOutput<typeof NumberDomainsExceededSchema>

export const AttributeDoesNotExistSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ BoxUsage: FloatSchema })),
    v.description('The specified attribute does not exist.'),
  ),
  v.metadata({ ref: 'AttributeDoesNotExist' }),
)

export type AttributeDoesNotExist = v.InferOutput<typeof AttributeDoesNotExistSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const DomainMetadataResultSchema = v.pipe(
  v.partial(
    v.object({
      ItemCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of all items in the domain.')),
      ]),
      ItemNamesSizeBytes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The total size of all item names in the domain, in bytes.')),
      ]),
      AttributeNameCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of unique attribute names in the domain.')),
      ]),
      AttributeNamesSizeBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The total size of all unique attribute names in the domain, in bytes.'),
        ),
      ]),
      AttributeValueCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of all attribute name/value pairs in the domain.'),
        ),
      ]),
      AttributeValuesSizeBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The total size of all attribute values in the domain, in bytes.'),
        ),
      ]),
      Timestamp: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The data and time when metadata was calculated, in Epoch (UNIX) seconds.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DomainMetadataResult' }),
)

export type DomainMetadataResult = v.InferOutput<typeof DomainMetadataResultSchema>

export const AttributeSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the attribute.')),
      ]),
      AlternateNameEncoding: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description(''))]),
      ),
      Value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The value of the attribute.')),
      ]),
      AlternateValueEncoding: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description(''))]),
      ),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'Attribute' }),
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const AttributeListSchema = v.pipe(
  v.array(v.intersect([AttributeSchema, v.any()])),
  v.metadata({ ref: 'AttributeList' }),
)

export type AttributeList = v.InferOutput<typeof AttributeListSchema>

export const GetAttributesResultSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.intersect([
        AttributeListSchema,
        v.pipe(v.any(), v.description('The list of attributes returned by the operation.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAttributesResult' }),
)

export type GetAttributesResult = v.InferOutput<typeof GetAttributesResultSchema>

export const DomainNameListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'DomainNameList' }),
)

export type DomainNameList = v.InferOutput<typeof DomainNameListSchema>

export const ListDomainsResultSchema = v.pipe(
  v.partial(
    v.object({
      DomainNames: v.intersect([
        DomainNameListSchema,
        v.pipe(v.any(), v.description('A list of domain names that match the expression.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque token indicating that there are more domains than the specified <code>MaxNumberOfDomains</code> still available.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDomainsResult' }),
)

export type ListDomainsResult = v.InferOutput<typeof ListDomainsResultSchema>

export const InvalidNextTokenSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ BoxUsage: FloatSchema })),
    v.description('The specified NextToken is not valid. '),
  ),
  v.metadata({ ref: 'InvalidNextToken' }),
)

export type InvalidNextToken = v.InferOutput<typeof InvalidNextTokenSchema>

export const ItemSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the item.'))]),
      AlternateNameEncoding: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description(''))]),
      ),
      Attributes: v.intersect([
        AttributeListSchema,
        v.pipe(v.any(), v.description('A list of attributes.')),
      ]),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'Item' }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const ItemListSchema = v.pipe(
  v.array(v.intersect([ItemSchema, v.any()])),
  v.metadata({ ref: 'ItemList' }),
)

export type ItemList = v.InferOutput<typeof ItemListSchema>

export const SelectResultSchema = v.pipe(
  v.partial(
    v.object({
      Items: v.intersect([
        ItemListSchema,
        v.pipe(v.any(), v.description('A list of items that match the select expression.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque token indicating that more items than <code>MaxNumberOfItems</code> were matched, the response size exceeded 1 megabyte, or the execution time exceeded 5 seconds.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SelectResult' }),
)

export type SelectResult = v.InferOutput<typeof SelectResultSchema>

export const InvalidNumberPredicatesSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ BoxUsage: FloatSchema })),
    v.description('Too many predicates exist in the query expression.'),
  ),
  v.metadata({ ref: 'InvalidNumberPredicates' }),
)

export type InvalidNumberPredicates = v.InferOutput<typeof InvalidNumberPredicatesSchema>

export const InvalidNumberValueTestsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ BoxUsage: FloatSchema })),
    v.description('Too many predicates exist in the query expression.'),
  ),
  v.metadata({ ref: 'InvalidNumberValueTests' }),
)

export type InvalidNumberValueTests = v.InferOutput<typeof InvalidNumberValueTestsSchema>

export const InvalidQueryExpressionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ BoxUsage: FloatSchema })),
    v.description('The specified query expression syntax is not valid.'),
  ),
  v.metadata({ ref: 'InvalidQueryExpression' }),
)

export type InvalidQueryExpression = v.InferOutput<typeof InvalidQueryExpressionSchema>

export const RequestTimeoutSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ BoxUsage: FloatSchema })),
    v.description(
      'A timeout occurred when attempting to query the specified domain with specified query expression.',
    ),
  ),
  v.metadata({ ref: 'RequestTimeout' }),
)

export type RequestTimeout = v.InferOutput<typeof RequestTimeoutSchema>

export const TooManyRequestedAttributesSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ BoxUsage: FloatSchema })),
    v.description('Too many attributes requested.'),
  ),
  v.metadata({ ref: 'TooManyRequestedAttributes' }),
)

export type TooManyRequestedAttributes = v.InferOutput<typeof TooManyRequestedAttributesSchema>

export const AttributeNameListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'AttributeNameList' }),
)

export type AttributeNameList = v.InferOutput<typeof AttributeNameListSchema>

export const DeletableItemListSchema = v.pipe(
  v.array(v.intersect([DeletableItemSchema, v.any()])),
  v.metadata({ ref: 'DeletableItemList' }),
)

export type DeletableItemList = v.InferOutput<typeof DeletableItemListSchema>

export const BatchDeleteAttributesRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain in which the attributes are being deleted.'),
      ),
    ]),
    Items: v.intersect([
      DeletableItemListSchema,
      v.pipe(v.any(), v.description('A list of items on which to perform the operation.')),
    ]),
  }),
  v.metadata({ ref: 'BatchDeleteAttributesRequest' }),
)

export type BatchDeleteAttributesRequest = v.InferOutput<typeof BatchDeleteAttributesRequestSchema>

export const ReplaceableItemListSchema = v.pipe(
  v.array(v.intersect([ReplaceableItemSchema, v.any()])),
  v.metadata({ ref: 'ReplaceableItemList' }),
)

export type ReplaceableItemList = v.InferOutput<typeof ReplaceableItemListSchema>

export const BatchPutAttributesRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain in which the attributes are being stored.'),
      ),
    ]),
    Items: v.intersect([
      ReplaceableItemListSchema,
      v.pipe(v.any(), v.description('A list of items on which to perform the operation.')),
    ]),
  }),
  v.metadata({ ref: 'BatchPutAttributesRequest' }),
)

export type BatchPutAttributesRequest = v.InferOutput<typeof BatchPutAttributesRequestSchema>

export const CreateDomainRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The name of the domain to create. The name can range between 3 and 255 characters and can contain the following characters: a-z, A-Z, 0-9, '_', '-', and '.'.",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateDomainRequest' }),
)

export type CreateDomainRequest = v.InferOutput<typeof CreateDomainRequestSchema>

export const UpdateConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the attribute involved in the condition.')),
        ]),
        Value: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The value of an attribute. This value can only be specified when the <code>Exists</code> parameter is equal to <code>true</code>.',
            ),
          ),
        ]),
        Exists: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'A value specifying whether or not the specified attribute must exist with the specified value in order for the update condition to be satisfied. Specify <code>true</code> if the attribute must exist for the update condition to be satisfied. Specify <code>false</code> if the attribute should not exist in order for the update condition to be satisfied.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      " Specifies the conditions under which data should be updated. If an update condition is specified for a request, the data will only be updated if the condition is satisfied. For example, if an attribute with a specific name and value exists, or if a specific attribute doesn't exist. ",
    ),
  ),
  v.metadata({ ref: 'UpdateCondition' }),
)

export type UpdateCondition = v.InferOutput<typeof UpdateConditionSchema>

export const DeleteAttributesRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the domain in which to perform the operation.')),
    ]),
    ItemName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the item. Similar to rows on a spreadsheet, items represent individual objects that contain one or more value-attribute pairs.',
        ),
      ),
    ]),
    Attributes: v.optional(
      v.intersect([
        DeletableAttributeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of Attributes. Similar to columns on a spreadsheet, attributes represent categories of data that can be assigned to items.',
          ),
        ),
      ]),
    ),
    Expected: v.optional(
      v.intersect([
        UpdateConditionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The update condition which, if specified, determines whether the specified attributes will be deleted or not. The update condition must be satisfied in order for this request to be processed and the attributes to be deleted.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeleteAttributesRequest' }),
)

export type DeleteAttributesRequest = v.InferOutput<typeof DeleteAttributesRequestSchema>

export const DeleteDomainRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the domain to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteDomainRequest' }),
)

export type DeleteDomainRequest = v.InferOutput<typeof DeleteDomainRequestSchema>

export const DomainMetadataRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain for which to display the metadata of.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DomainMetadataRequest' }),
)

export type DomainMetadataRequest = v.InferOutput<typeof DomainMetadataRequestSchema>

export const GetAttributesRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the domain in which to perform the operation.')),
    ]),
    ItemName: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the item.'))]),
    AttributeNames: v.optional(
      v.intersect([
        AttributeNameListSchema,
        v.pipe(v.any(), v.description('The names of the attributes.')),
      ]),
    ),
    ConsistentRead: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether or not strong consistency should be enforced when data is read from SimpleDB. If <code>true</code>, any data previously written to SimpleDB will be returned. Otherwise, results will be consistent eventually, and the client may not see data that was written immediately before your read.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetAttributesRequest' }),
)

export type GetAttributesRequest = v.InferOutput<typeof GetAttributesRequestSchema>

export const ListDomainsRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxNumberOfDomains: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of domain names you want returned. The range is 1 to 100. The default setting is 100.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string informing Amazon SimpleDB where to start the next list of domain names.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDomainsRequest' }),
)

export type ListDomainsRequest = v.InferOutput<typeof ListDomainsRequestSchema>

export const PutAttributesRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the domain in which to perform the operation.')),
    ]),
    ItemName: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the item.'))]),
    Attributes: v.intersect([
      ReplaceableAttributeListSchema,
      v.pipe(v.any(), v.description('The list of attributes.')),
    ]),
    Expected: v.optional(
      v.intersect([
        UpdateConditionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The update condition which, if specified, determines whether the specified attributes will be updated or not. The update condition must be satisfied in order for this request to be processed and the attributes to be updated.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutAttributesRequest' }),
)

export type PutAttributesRequest = v.InferOutput<typeof PutAttributesRequestSchema>

export const SelectRequestSchema = v.pipe(
  v.object({
    SelectExpression: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The expression used to query the domain.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string informing Amazon SimpleDB where to start the next list of <code>ItemNames</code>.',
          ),
        ),
      ]),
    ),
    ConsistentRead: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether or not strong consistency should be enforced when data is read from SimpleDB. If <code>true</code>, any data previously written to SimpleDB will be returned. Otherwise, results will be consistent eventually, and the client may not see data that was written immediately before your read.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SelectRequest' }),
)

export type SelectRequest = v.InferOutput<typeof SelectRequestSchema>

export const AWSAccessKeyIdParamsSchema = resolver(v.string())
export const ActionParamsSchema = resolver(v.string())
export const SignatureMethodParamsSchema = resolver(v.string())
export const SignatureVersionParamsSchema = resolver(v.string())
export const TimestampParamsSchema = resolver(v.string())
export const VersionParamsSchema = resolver(v.string())
export const SignatureParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v2',
  'x-amazon-apigateway-authtype': 'awsSigv2',
}
