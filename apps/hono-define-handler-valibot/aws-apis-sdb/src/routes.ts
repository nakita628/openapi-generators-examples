import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const DeletableAttributeSchema = v.pipe(
  v.object({
    Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the attribute.'))]),
    Value: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The value of the attribute.'))]),
    ),
  }),
  v.description(''),
)

export type DeletableAttribute = v.InferOutput<typeof DeletableAttributeSchema>

export const DeletableAttributeListSchema = v.array(
  v.intersect([DeletableAttributeSchema, v.any()]),
)

export type DeletableAttributeList = v.InferOutput<typeof DeletableAttributeListSchema>

export const DeletableItemSchema = v.object({
  Name: v.intersect([StringSchema, v.any()]),
  Attributes: v.optional(DeletableAttributeListSchema),
})

export type DeletableItem = v.InferOutput<typeof DeletableItemSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ReplaceableAttributeSchema = v.pipe(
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
)

export type ReplaceableAttribute = v.InferOutput<typeof ReplaceableAttributeSchema>

export const ReplaceableAttributeListSchema = v.array(
  v.intersect([ReplaceableAttributeSchema, v.any()]),
)

export type ReplaceableAttributeList = v.InferOutput<typeof ReplaceableAttributeListSchema>

export const ReplaceableItemSchema = v.pipe(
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
)

export type ReplaceableItem = v.InferOutput<typeof ReplaceableItemSchema>

export const FloatSchema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
)

export type Float = v.InferOutput<typeof FloatSchema>

export const DuplicateItemNameSchema = v.pipe(
  v.partial(v.object({ BoxUsage: FloatSchema })),
  v.description('The item name was specified more than once. '),
)

export type DuplicateItemName = v.InferOutput<typeof DuplicateItemNameSchema>

export const InvalidParameterValueSchema = v.pipe(
  v.partial(v.object({ BoxUsage: FloatSchema })),
  v.description('The value for a parameter is invalid.'),
)

export type InvalidParameterValue = v.InferOutput<typeof InvalidParameterValueSchema>

export const MissingParameterSchema = v.pipe(
  v.partial(v.object({ BoxUsage: FloatSchema })),
  v.description('The request must contain the specified missing parameter.'),
)

export type MissingParameter = v.InferOutput<typeof MissingParameterSchema>

export const NoSuchDomainSchema = v.pipe(
  v.partial(v.object({ BoxUsage: FloatSchema })),
  v.description('The specified domain does not exist.'),
)

export type NoSuchDomain = v.InferOutput<typeof NoSuchDomainSchema>

export const NumberItemAttributesExceededSchema = v.pipe(
  v.partial(v.object({ BoxUsage: FloatSchema })),
  v.description('Too many attributes in this item.'),
)

export type NumberItemAttributesExceeded = v.InferOutput<typeof NumberItemAttributesExceededSchema>

export const NumberDomainAttributesExceededSchema = v.pipe(
  v.partial(v.object({ BoxUsage: FloatSchema })),
  v.description('Too many attributes in this domain.'),
)

export type NumberDomainAttributesExceeded = v.InferOutput<
  typeof NumberDomainAttributesExceededSchema
>

export const NumberDomainBytesExceededSchema = v.pipe(
  v.partial(v.object({ BoxUsage: FloatSchema })),
  v.description('Too many bytes in this domain.'),
)

export type NumberDomainBytesExceeded = v.InferOutput<typeof NumberDomainBytesExceededSchema>

export const NumberSubmittedItemsExceededSchema = v.pipe(
  v.partial(v.object({ BoxUsage: FloatSchema })),
  v.description('Too many items exist in a single call.'),
)

export type NumberSubmittedItemsExceeded = v.InferOutput<typeof NumberSubmittedItemsExceededSchema>

export const NumberSubmittedAttributesExceededSchema = v.pipe(
  v.partial(v.object({ BoxUsage: FloatSchema })),
  v.description('Too many attributes exist in a single call.'),
)

export type NumberSubmittedAttributesExceeded = v.InferOutput<
  typeof NumberSubmittedAttributesExceededSchema
>

export const NumberDomainsExceededSchema = v.pipe(
  v.partial(v.object({ BoxUsage: FloatSchema })),
  v.description('Too many domains exist per this account.'),
)

export type NumberDomainsExceeded = v.InferOutput<typeof NumberDomainsExceededSchema>

export const AttributeDoesNotExistSchema = v.pipe(
  v.partial(v.object({ BoxUsage: FloatSchema })),
  v.description('The specified attribute does not exist.'),
)

export type AttributeDoesNotExist = v.InferOutput<typeof AttributeDoesNotExistSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const DomainMetadataResultSchema = v.partial(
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
      v.pipe(v.any(), v.description('The number of all attribute name/value pairs in the domain.')),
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
)

export type DomainMetadataResult = v.InferOutput<typeof DomainMetadataResultSchema>

export const AttributeSchema = v.pipe(
  v.object({
    Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the attribute.'))]),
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
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const AttributeListSchema = v.array(v.intersect([AttributeSchema, v.any()]))

export type AttributeList = v.InferOutput<typeof AttributeListSchema>

export const GetAttributesResultSchema = v.partial(
  v.object({
    Attributes: v.intersect([
      AttributeListSchema,
      v.pipe(v.any(), v.description('The list of attributes returned by the operation.')),
    ]),
  }),
)

export type GetAttributesResult = v.InferOutput<typeof GetAttributesResultSchema>

export const DomainNameListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type DomainNameList = v.InferOutput<typeof DomainNameListSchema>

export const ListDomainsResultSchema = v.partial(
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
)

export type ListDomainsResult = v.InferOutput<typeof ListDomainsResultSchema>

export const InvalidNextTokenSchema = v.pipe(
  v.partial(v.object({ BoxUsage: FloatSchema })),
  v.description('The specified NextToken is not valid. '),
)

export type InvalidNextToken = v.InferOutput<typeof InvalidNextTokenSchema>

export const ItemSchema = v.pipe(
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
)

export type Item = v.InferOutput<typeof ItemSchema>

export const ItemListSchema = v.array(v.intersect([ItemSchema, v.any()]))

export type ItemList = v.InferOutput<typeof ItemListSchema>

export const SelectResultSchema = v.partial(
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
)

export type SelectResult = v.InferOutput<typeof SelectResultSchema>

export const InvalidNumberPredicatesSchema = v.pipe(
  v.partial(v.object({ BoxUsage: FloatSchema })),
  v.description('Too many predicates exist in the query expression.'),
)

export type InvalidNumberPredicates = v.InferOutput<typeof InvalidNumberPredicatesSchema>

export const InvalidNumberValueTestsSchema = v.pipe(
  v.partial(v.object({ BoxUsage: FloatSchema })),
  v.description('Too many predicates exist in the query expression.'),
)

export type InvalidNumberValueTests = v.InferOutput<typeof InvalidNumberValueTestsSchema>

export const InvalidQueryExpressionSchema = v.pipe(
  v.partial(v.object({ BoxUsage: FloatSchema })),
  v.description('The specified query expression syntax is not valid.'),
)

export type InvalidQueryExpression = v.InferOutput<typeof InvalidQueryExpressionSchema>

export const RequestTimeoutSchema = v.pipe(
  v.partial(v.object({ BoxUsage: FloatSchema })),
  v.description(
    'A timeout occurred when attempting to query the specified domain with specified query expression.',
  ),
)

export type RequestTimeout = v.InferOutput<typeof RequestTimeoutSchema>

export const TooManyRequestedAttributesSchema = v.pipe(
  v.partial(v.object({ BoxUsage: FloatSchema })),
  v.description('Too many attributes requested.'),
)

export type TooManyRequestedAttributes = v.InferOutput<typeof TooManyRequestedAttributesSchema>

export const AttributeNameListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type AttributeNameList = v.InferOutput<typeof AttributeNameListSchema>

export const DeletableItemListSchema = v.array(v.intersect([DeletableItemSchema, v.any()]))

export type DeletableItemList = v.InferOutput<typeof DeletableItemListSchema>

export const BatchDeleteAttributesRequestSchema = v.object({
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
})

export type BatchDeleteAttributesRequest = v.InferOutput<typeof BatchDeleteAttributesRequestSchema>

export const ReplaceableItemListSchema = v.array(v.intersect([ReplaceableItemSchema, v.any()]))

export type ReplaceableItemList = v.InferOutput<typeof ReplaceableItemListSchema>

export const BatchPutAttributesRequestSchema = v.object({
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
})

export type BatchPutAttributesRequest = v.InferOutput<typeof BatchPutAttributesRequestSchema>

export const CreateDomainRequestSchema = v.object({
  DomainName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "The name of the domain to create. The name can range between 3 and 255 characters and can contain the following characters: a-z, A-Z, 0-9, '_', '-', and '.'.",
      ),
    ),
  ]),
})

export type CreateDomainRequest = v.InferOutput<typeof CreateDomainRequestSchema>

export const UpdateConditionSchema = v.pipe(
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
)

export type UpdateCondition = v.InferOutput<typeof UpdateConditionSchema>

export const DeleteAttributesRequestSchema = v.object({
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
})

export type DeleteAttributesRequest = v.InferOutput<typeof DeleteAttributesRequestSchema>

export const DeleteDomainRequestSchema = v.object({
  DomainName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the domain to delete.')),
  ]),
})

export type DeleteDomainRequest = v.InferOutput<typeof DeleteDomainRequestSchema>

export const DomainMetadataRequestSchema = v.object({
  DomainName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the domain for which to display the metadata of.')),
  ]),
})

export type DomainMetadataRequest = v.InferOutput<typeof DomainMetadataRequestSchema>

export const GetAttributesRequestSchema = v.object({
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
})

export type GetAttributesRequest = v.InferOutput<typeof GetAttributesRequestSchema>

export const ListDomainsRequestSchema = v.partial(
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
)

export type ListDomainsRequest = v.InferOutput<typeof ListDomainsRequestSchema>

export const PutAttributesRequestSchema = v.object({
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
})

export type PutAttributesRequest = v.InferOutput<typeof PutAttributesRequestSchema>

export const SelectRequestSchema = v.object({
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
})

export type SelectRequest = v.InferOutput<typeof SelectRequestSchema>

export const AWSAccessKeyIdParamsSchema = v.string()
export const ActionParamsSchema = v.string()
export const SignatureMethodParamsSchema = v.string()
export const SignatureVersionParamsSchema = v.string()
export const TimestampParamsSchema = v.string()
export const VersionParamsSchema = v.string()
export const SignatureParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v2',
  'x-amazon-apigateway-authtype': 'awsSigv2',
}

export const getActionBatchDeleteAttributesHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('BatchDeleteAttributes'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2009-04-15'),
    Signature: v.string(),
    DomainName: v.string(),
    Items: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.intersect([
          v.object({
            Name: v.intersect([StringSchema, v.any()]),
            Attributes: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.intersect([DeletableAttributeSchema, v.any()])),
              ),
            ),
          }),
          v.any(),
        ]),
      ),
    ),
  }),
})

export const postActionBatchDeleteAttributesHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('BatchDeleteAttributes'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2009-04-15'),
    Signature: v.string(),
  }),
})

export const getActionBatchPutAttributesHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('BatchPutAttributes'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2009-04-15'),
    Signature: v.string(),
    DomainName: v.string(),
    Items: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.intersect([
          v.pipe(
            v.object({
              Name: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The name of the replaceable item.')),
              ]),
              Attributes: v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.intersect([
                      v.pipe(
                        v.object({
                          Name: v.intersect([
                            StringSchema,
                            v.pipe(
                              v.any(),
                              v.description('The name of the replaceable attribute.'),
                            ),
                          ]),
                          Value: v.intersect([
                            StringSchema,
                            v.pipe(
                              v.any(),
                              v.description('The value of the replaceable attribute.'),
                            ),
                          ]),
                          Replace: v.optional(
                            v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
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
                      v.any(),
                    ]),
                  ),
                ),
                v.pipe(v.any(), v.description('The list of attributes for a replaceable item.')),
              ]),
            }),
            v.description(''),
          ),
          v.any(),
        ]),
      ),
    ),
  }),
})

export const postActionBatchPutAttributesHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('BatchPutAttributes'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2009-04-15'),
    Signature: v.string(),
  }),
})

export const getActionCreateDomainHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('CreateDomain'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2009-04-15'),
    Signature: v.string(),
    DomainName: v.string(),
  }),
})

export const postActionCreateDomainHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('CreateDomain'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2009-04-15'),
    Signature: v.string(),
  }),
})

export const getActionDeleteAttributesHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('DeleteAttributes'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2009-04-15'),
    Signature: v.string(),
    DomainName: v.string(),
    ItemName: v.string(),
    Attributes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([DeletableAttributeSchema, v.any()])),
      ),
    ),
    Expected: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Name: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description('The name of the attribute involved in the condition.'),
              ),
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
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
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
    ),
  }),
})

export const postActionDeleteAttributesHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('DeleteAttributes'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2009-04-15'),
    Signature: v.string(),
  }),
})

export const getActionDeleteDomainHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('DeleteDomain'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2009-04-15'),
    Signature: v.string(),
    DomainName: v.string(),
  }),
})

export const postActionDeleteDomainHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('DeleteDomain'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2009-04-15'),
    Signature: v.string(),
  }),
})

export const getActionDomainMetadataHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('DomainMetadata'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2009-04-15'),
    Signature: v.string(),
    DomainName: v.string(),
  }),
})

export const postActionDomainMetadataHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('DomainMetadata'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2009-04-15'),
    Signature: v.string(),
  }),
})

export const getActionGetAttributesHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('GetAttributes'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2009-04-15'),
    Signature: v.string(),
    DomainName: v.string(),
    ItemName: v.string(),
    AttributeNames: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
    ),
    ConsistentRead: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const postActionGetAttributesHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('GetAttributes'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2009-04-15'),
    Signature: v.string(),
  }),
})

export const getActionListDomainsHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('ListDomains'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2009-04-15'),
    Signature: v.string(),
    MaxNumberOfDomains: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    NextToken: v.optional(v.string()),
  }),
})

export const postActionListDomainsHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('ListDomains'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2009-04-15'),
    Signature: v.string(),
    MaxNumberOfDomains: v.optional(v.string()),
    NextToken: v.optional(v.string()),
  }),
})

export const getActionPutAttributesHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('PutAttributes'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2009-04-15'),
    Signature: v.string(),
    DomainName: v.string(),
    ItemName: v.string(),
    Attributes: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.intersect([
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
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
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
          v.any(),
        ]),
      ),
    ),
    Expected: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Name: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description('The name of the attribute involved in the condition.'),
              ),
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
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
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
    ),
  }),
})

export const postActionPutAttributesHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('PutAttributes'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2009-04-15'),
    Signature: v.string(),
  }),
})

export const getActionSelectHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('Select'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2009-04-15'),
    Signature: v.string(),
    SelectExpression: v.string(),
    NextToken: v.optional(v.string()),
    ConsistentRead: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const postActionSelectHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('Select'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2009-04-15'),
    Signature: v.string(),
    NextToken: v.optional(v.string()),
  }),
})
