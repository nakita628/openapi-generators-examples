import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const DeletableAttributeSchema = z
  .object({
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the attribute.' })),
    Value: z
      .intersection(StringSchema, z.any().meta({ description: 'The value of the attribute.' }))
      .exactOptional(),
  })
  .meta({ description: '' })

export type DeletableAttribute = z.infer<typeof DeletableAttributeSchema>

export const DeletableAttributeListSchema = z.array(
  z.intersection(DeletableAttributeSchema, z.any()),
)

export type DeletableAttributeList = z.infer<typeof DeletableAttributeListSchema>

export const DeletableItemSchema = z.object({
  Name: z.intersection(StringSchema, z.any()),
  Attributes: DeletableAttributeListSchema.exactOptional(),
})

export type DeletableItem = z.infer<typeof DeletableItemSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const ReplaceableAttributeSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the replaceable attribute.' }),
    ),
    Value: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The value of the replaceable attribute.' }),
    ),
    Replace: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A flag specifying whether or not to replace the attribute/value pair or to add a new attribute/value pair. The default setting is <code>false</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '' })

export type ReplaceableAttribute = z.infer<typeof ReplaceableAttributeSchema>

export const ReplaceableAttributeListSchema = z.array(
  z.intersection(ReplaceableAttributeSchema, z.any()),
)

export type ReplaceableAttributeList = z.infer<typeof ReplaceableAttributeListSchema>

export const ReplaceableItemSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the replaceable item.' }),
    ),
    Attributes: z.intersection(
      ReplaceableAttributeListSchema,
      z.any().meta({ description: 'The list of attributes for a replaceable item.' }),
    ),
  })
  .meta({ description: '' })

export type ReplaceableItem = z.infer<typeof ReplaceableItemSchema>

export const FloatSchema = z.float32()

export type Float = z.infer<typeof FloatSchema>

export const DuplicateItemNameSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'The item name was specified more than once. ' })

export type DuplicateItemName = z.infer<typeof DuplicateItemNameSchema>

export const InvalidParameterValueSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'The value for a parameter is invalid.' })

export type InvalidParameterValue = z.infer<typeof InvalidParameterValueSchema>

export const MissingParameterSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'The request must contain the specified missing parameter.' })

export type MissingParameter = z.infer<typeof MissingParameterSchema>

export const NoSuchDomainSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'The specified domain does not exist.' })

export type NoSuchDomain = z.infer<typeof NoSuchDomainSchema>

export const NumberItemAttributesExceededSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'Too many attributes in this item.' })

export type NumberItemAttributesExceeded = z.infer<typeof NumberItemAttributesExceededSchema>

export const NumberDomainAttributesExceededSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'Too many attributes in this domain.' })

export type NumberDomainAttributesExceeded = z.infer<typeof NumberDomainAttributesExceededSchema>

export const NumberDomainBytesExceededSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'Too many bytes in this domain.' })

export type NumberDomainBytesExceeded = z.infer<typeof NumberDomainBytesExceededSchema>

export const NumberSubmittedItemsExceededSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'Too many items exist in a single call.' })

export type NumberSubmittedItemsExceeded = z.infer<typeof NumberSubmittedItemsExceededSchema>

export const NumberSubmittedAttributesExceededSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'Too many attributes exist in a single call.' })

export type NumberSubmittedAttributesExceeded = z.infer<
  typeof NumberSubmittedAttributesExceededSchema
>

export const NumberDomainsExceededSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'Too many domains exist per this account.' })

export type NumberDomainsExceeded = z.infer<typeof NumberDomainsExceededSchema>

export const AttributeDoesNotExistSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'The specified attribute does not exist.' })

export type AttributeDoesNotExist = z.infer<typeof AttributeDoesNotExistSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const DomainMetadataResultSchema = z.object({
  ItemCount: z
    .intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of all items in the domain.' }),
    )
    .exactOptional(),
  ItemNamesSizeBytes: z
    .intersection(
      LongSchema,
      z.any().meta({ description: 'The total size of all item names in the domain, in bytes.' }),
    )
    .exactOptional(),
  AttributeNameCount: z
    .intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of unique attribute names in the domain.' }),
    )
    .exactOptional(),
  AttributeNamesSizeBytes: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description: 'The total size of all unique attribute names in the domain, in bytes.',
        }),
    )
    .exactOptional(),
  AttributeValueCount: z
    .intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of all attribute name/value pairs in the domain.' }),
    )
    .exactOptional(),
  AttributeValuesSizeBytes: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({ description: 'The total size of all attribute values in the domain, in bytes.' }),
    )
    .exactOptional(),
  Timestamp: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: 'The data and time when metadata was calculated, in Epoch (UNIX) seconds.',
        }),
    )
    .exactOptional(),
})

export type DomainMetadataResult = z.infer<typeof DomainMetadataResultSchema>

export const AttributeSchema = z
  .object({
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the attribute.' })),
    AlternateNameEncoding: z
      .intersection(StringSchema, z.any().meta({ description: '' }))
      .exactOptional(),
    Value: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The value of the attribute.' }),
    ),
    AlternateValueEncoding: z
      .intersection(StringSchema, z.any().meta({ description: '' }))
      .exactOptional(),
  })
  .meta({ description: '' })

export type Attribute = z.infer<typeof AttributeSchema>

export const AttributeListSchema = z.array(z.intersection(AttributeSchema, z.any()))

export type AttributeList = z.infer<typeof AttributeListSchema>

export const GetAttributesResultSchema = z.object({
  Attributes: z
    .intersection(
      AttributeListSchema,
      z.any().meta({ description: 'The list of attributes returned by the operation.' }),
    )
    .exactOptional(),
})

export type GetAttributesResult = z.infer<typeof GetAttributesResultSchema>

export const DomainNameListSchema = z.array(z.intersection(StringSchema, z.any()))

export type DomainNameList = z.infer<typeof DomainNameListSchema>

export const ListDomainsResultSchema = z.object({
  DomainNames: z
    .intersection(
      DomainNameListSchema,
      z.any().meta({ description: 'A list of domain names that match the expression.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An opaque token indicating that there are more domains than the specified <code>MaxNumberOfDomains</code> still available.',
        }),
    )
    .exactOptional(),
})

export type ListDomainsResult = z.infer<typeof ListDomainsResultSchema>

export const InvalidNextTokenSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'The specified NextToken is not valid. ' })

export type InvalidNextToken = z.infer<typeof InvalidNextTokenSchema>

export const ItemSchema = z
  .object({
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the item.' })),
    AlternateNameEncoding: z
      .intersection(StringSchema, z.any().meta({ description: '' }))
      .exactOptional(),
    Attributes: z.intersection(
      AttributeListSchema,
      z.any().meta({ description: 'A list of attributes.' }),
    ),
  })
  .meta({ description: '' })

export type Item = z.infer<typeof ItemSchema>

export const ItemListSchema = z.array(z.intersection(ItemSchema, z.any()))

export type ItemList = z.infer<typeof ItemListSchema>

export const SelectResultSchema = z.object({
  Items: z
    .intersection(
      ItemListSchema,
      z.any().meta({ description: 'A list of items that match the select expression.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An opaque token indicating that more items than <code>MaxNumberOfItems</code> were matched, the response size exceeded 1 megabyte, or the execution time exceeded 5 seconds.',
        }),
    )
    .exactOptional(),
})

export type SelectResult = z.infer<typeof SelectResultSchema>

export const InvalidNumberPredicatesSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'Too many predicates exist in the query expression.' })

export type InvalidNumberPredicates = z.infer<typeof InvalidNumberPredicatesSchema>

export const InvalidNumberValueTestsSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'Too many predicates exist in the query expression.' })

export type InvalidNumberValueTests = z.infer<typeof InvalidNumberValueTestsSchema>

export const InvalidQueryExpressionSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'The specified query expression syntax is not valid.' })

export type InvalidQueryExpression = z.infer<typeof InvalidQueryExpressionSchema>

export const RequestTimeoutSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({
    description:
      'A timeout occurred when attempting to query the specified domain with specified query expression.',
  })

export type RequestTimeout = z.infer<typeof RequestTimeoutSchema>

export const TooManyRequestedAttributesSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'Too many attributes requested.' })

export type TooManyRequestedAttributes = z.infer<typeof TooManyRequestedAttributesSchema>

export const AttributeNameListSchema = z.array(z.intersection(StringSchema, z.any()))

export type AttributeNameList = z.infer<typeof AttributeNameListSchema>

export const DeletableItemListSchema = z.array(z.intersection(DeletableItemSchema, z.any()))

export type DeletableItemList = z.infer<typeof DeletableItemListSchema>

export const BatchDeleteAttributesRequestSchema = z.object({
  DomainName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({ description: 'The name of the domain in which the attributes are being deleted.' }),
  ),
  Items: z.intersection(
    DeletableItemListSchema,
    z.any().meta({ description: 'A list of items on which to perform the operation.' }),
  ),
})

export type BatchDeleteAttributesRequest = z.infer<typeof BatchDeleteAttributesRequestSchema>

export const ReplaceableItemListSchema = z.array(z.intersection(ReplaceableItemSchema, z.any()))

export type ReplaceableItemList = z.infer<typeof ReplaceableItemListSchema>

export const BatchPutAttributesRequestSchema = z.object({
  DomainName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({ description: 'The name of the domain in which the attributes are being stored.' }),
  ),
  Items: z.intersection(
    ReplaceableItemListSchema,
    z.any().meta({ description: 'A list of items on which to perform the operation.' }),
  ),
})

export type BatchPutAttributesRequest = z.infer<typeof BatchPutAttributesRequestSchema>

export const CreateDomainRequestSchema = z.object({
  DomainName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          "The name of the domain to create. The name can range between 3 and 255 characters and can contain the following characters: a-z, A-Z, 0-9, '_', '-', and '.'.",
      }),
  ),
})

export type CreateDomainRequest = z.infer<typeof CreateDomainRequestSchema>

export const UpdateConditionSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the attribute involved in the condition.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The value of an attribute. This value can only be specified when the <code>Exists</code> parameter is equal to <code>true</code>.',
          }),
      )
      .exactOptional(),
    Exists: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A value specifying whether or not the specified attribute must exist with the specified value in order for the update condition to be satisfied. Specify <code>true</code> if the attribute must exist for the update condition to be satisfied. Specify <code>false</code> if the attribute should not exist in order for the update condition to be satisfied.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      " Specifies the conditions under which data should be updated. If an update condition is specified for a request, the data will only be updated if the condition is satisfied. For example, if an attribute with a specific name and value exists, or if a specific attribute doesn't exist. ",
  })

export type UpdateCondition = z.infer<typeof UpdateConditionSchema>

export const DeleteAttributesRequestSchema = z.object({
  DomainName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the domain in which to perform the operation.' }),
  ),
  ItemName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the item. Similar to rows on a spreadsheet, items represent individual objects that contain one or more value-attribute pairs.',
      }),
  ),
  Attributes: z
    .intersection(
      DeletableAttributeListSchema,
      z
        .any()
        .meta({
          description:
            'A list of Attributes. Similar to columns on a spreadsheet, attributes represent categories of data that can be assigned to items.',
        }),
    )
    .exactOptional(),
  Expected: z
    .intersection(
      UpdateConditionSchema,
      z
        .any()
        .meta({
          description:
            'The update condition which, if specified, determines whether the specified attributes will be deleted or not. The update condition must be satisfied in order for this request to be processed and the attributes to be deleted.',
        }),
    )
    .exactOptional(),
})

export type DeleteAttributesRequest = z.infer<typeof DeleteAttributesRequestSchema>

export const DeleteDomainRequestSchema = z.object({
  DomainName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the domain to delete.' }),
  ),
})

export type DeleteDomainRequest = z.infer<typeof DeleteDomainRequestSchema>

export const DomainMetadataRequestSchema = z.object({
  DomainName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the domain for which to display the metadata of.' }),
  ),
})

export type DomainMetadataRequest = z.infer<typeof DomainMetadataRequestSchema>

export const GetAttributesRequestSchema = z.object({
  DomainName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the domain in which to perform the operation.' }),
  ),
  ItemName: z.intersection(StringSchema, z.any().meta({ description: 'The name of the item.' })),
  AttributeNames: z
    .intersection(
      AttributeNameListSchema,
      z.any().meta({ description: 'The names of the attributes.' }),
    )
    .exactOptional(),
  ConsistentRead: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Determines whether or not strong consistency should be enforced when data is read from SimpleDB. If <code>true</code>, any data previously written to SimpleDB will be returned. Otherwise, results will be consistent eventually, and the client may not see data that was written immediately before your read.',
        }),
    )
    .exactOptional(),
})

export type GetAttributesRequest = z.infer<typeof GetAttributesRequestSchema>

export const ListDomainsRequestSchema = z.object({
  MaxNumberOfDomains: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of domain names you want returned. The range is 1 to 100. The default setting is 100.',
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
            'A string informing Amazon SimpleDB where to start the next list of domain names.',
        }),
    )
    .exactOptional(),
})

export type ListDomainsRequest = z.infer<typeof ListDomainsRequestSchema>

export const PutAttributesRequestSchema = z.object({
  DomainName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the domain in which to perform the operation.' }),
  ),
  ItemName: z.intersection(StringSchema, z.any().meta({ description: 'The name of the item.' })),
  Attributes: z.intersection(
    ReplaceableAttributeListSchema,
    z.any().meta({ description: 'The list of attributes.' }),
  ),
  Expected: z
    .intersection(
      UpdateConditionSchema,
      z
        .any()
        .meta({
          description:
            'The update condition which, if specified, determines whether the specified attributes will be updated or not. The update condition must be satisfied in order for this request to be processed and the attributes to be updated.',
        }),
    )
    .exactOptional(),
})

export type PutAttributesRequest = z.infer<typeof PutAttributesRequestSchema>

export const SelectRequestSchema = z.object({
  SelectExpression: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The expression used to query the domain.' }),
  ),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A string informing Amazon SimpleDB where to start the next list of <code>ItemNames</code>.',
        }),
    )
    .exactOptional(),
  ConsistentRead: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Determines whether or not strong consistency should be enforced when data is read from SimpleDB. If <code>true</code>, any data previously written to SimpleDB will be returned. Otherwise, results will be consistent eventually, and the client may not see data that was written immediately before your read.',
        }),
    )
    .exactOptional(),
})

export type SelectRequest = z.infer<typeof SelectRequestSchema>

export const AWSAccessKeyIdParamsSchema = z.string()
export const ActionParamsSchema = z.string()
export const SignatureMethodParamsSchema = z.string()
export const SignatureVersionParamsSchema = z.string()
export const TimestampParamsSchema = z.string()
export const VersionParamsSchema = z.string()
export const SignatureParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v2',
  'x-amazon-apigateway-authtype': 'awsSigv2',
}

export const getActionBatchDeleteAttributesHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('BatchDeleteAttributes'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2009-04-15'),
    Signature: z.string(),
    DomainName: z.string(),
    Items: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.intersection(
          z.object({
            Name: z.intersection(StringSchema, z.any()),
            Attributes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.intersection(DeletableAttributeSchema, z.any())),
              )
              .exactOptional(),
          }),
          z.any(),
        ),
      ),
    ),
  }),
})

export const postActionBatchDeleteAttributesHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('BatchDeleteAttributes'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2009-04-15'),
    Signature: z.string(),
  }),
})

export const getActionBatchPutAttributesHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('BatchPutAttributes'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2009-04-15'),
    Signature: z.string(),
    DomainName: z.string(),
    Items: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.intersection(
          z
            .object({
              Name: z.intersection(
                StringSchema,
                z.any().meta({ description: 'The name of the replaceable item.' }),
              ),
              Attributes: z.intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.intersection(
                      z
                        .object({
                          Name: z.intersection(
                            StringSchema,
                            z.any().meta({ description: 'The name of the replaceable attribute.' }),
                          ),
                          Value: z.intersection(
                            StringSchema,
                            z
                              .any()
                              .meta({ description: 'The value of the replaceable attribute.' }),
                          ),
                          Replace: z
                            .intersection(
                              z.stringbool(),
                              z
                                .any()
                                .meta({
                                  description:
                                    'A flag specifying whether or not to replace the attribute/value pair or to add a new attribute/value pair. The default setting is <code>false</code>.',
                                }),
                            )
                            .exactOptional(),
                        })
                        .meta({ description: '' }),
                      z.any(),
                    ),
                  ),
                ),
                z.any().meta({ description: 'The list of attributes for a replaceable item.' }),
              ),
            })
            .meta({ description: '' }),
          z.any(),
        ),
      ),
    ),
  }),
})

export const postActionBatchPutAttributesHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('BatchPutAttributes'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2009-04-15'),
    Signature: z.string(),
  }),
})

export const getActionCreateDomainHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('CreateDomain'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2009-04-15'),
    Signature: z.string(),
    DomainName: z.string(),
  }),
})

export const postActionCreateDomainHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('CreateDomain'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2009-04-15'),
    Signature: z.string(),
  }),
})

export const getActionDeleteAttributesHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('DeleteAttributes'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2009-04-15'),
    Signature: z.string(),
    DomainName: z.string(),
    ItemName: z.string(),
    Attributes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(DeletableAttributeSchema, z.any())),
      )
      .exactOptional(),
    Expected: z
      .object({
        Name: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The name of the attribute involved in the condition.' }),
          )
          .exactOptional(),
        Value: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The value of an attribute. This value can only be specified when the <code>Exists</code> parameter is equal to <code>true</code>.',
              }),
          )
          .exactOptional(),
        Exists: z
          .intersection(
            z.stringbool(),
            z
              .any()
              .meta({
                description:
                  'A value specifying whether or not the specified attribute must exist with the specified value in order for the update condition to be satisfied. Specify <code>true</code> if the attribute must exist for the update condition to be satisfied. Specify <code>false</code> if the attribute should not exist in order for the update condition to be satisfied.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          " Specifies the conditions under which data should be updated. If an update condition is specified for a request, the data will only be updated if the condition is satisfied. For example, if an attribute with a specific name and value exists, or if a specific attribute doesn't exist. ",
      })
      .exactOptional(),
  }),
})

export const postActionDeleteAttributesHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('DeleteAttributes'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2009-04-15'),
    Signature: z.string(),
  }),
})

export const getActionDeleteDomainHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('DeleteDomain'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2009-04-15'),
    Signature: z.string(),
    DomainName: z.string(),
  }),
})

export const postActionDeleteDomainHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('DeleteDomain'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2009-04-15'),
    Signature: z.string(),
  }),
})

export const getActionDomainMetadataHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('DomainMetadata'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2009-04-15'),
    Signature: z.string(),
    DomainName: z.string(),
  }),
})

export const postActionDomainMetadataHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('DomainMetadata'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2009-04-15'),
    Signature: z.string(),
  }),
})

export const getActionGetAttributesHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('GetAttributes'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2009-04-15'),
    Signature: z.string(),
    DomainName: z.string(),
    ItemName: z.string(),
    AttributeNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    ConsistentRead: z.stringbool().exactOptional(),
  }),
})

export const postActionGetAttributesHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('GetAttributes'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2009-04-15'),
    Signature: z.string(),
  }),
})

export const getActionListDomainsHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('ListDomains'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2009-04-15'),
    Signature: z.string(),
    MaxNumberOfDomains: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
})

export const postActionListDomainsHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('ListDomains'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2009-04-15'),
    Signature: z.string(),
    MaxNumberOfDomains: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
})

export const getActionPutAttributesHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('PutAttributes'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2009-04-15'),
    Signature: z.string(),
    DomainName: z.string(),
    ItemName: z.string(),
    Attributes: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.intersection(
          z
            .object({
              Name: z.intersection(
                StringSchema,
                z.any().meta({ description: 'The name of the replaceable attribute.' }),
              ),
              Value: z.intersection(
                StringSchema,
                z.any().meta({ description: 'The value of the replaceable attribute.' }),
              ),
              Replace: z
                .intersection(
                  z.stringbool(),
                  z
                    .any()
                    .meta({
                      description:
                        'A flag specifying whether or not to replace the attribute/value pair or to add a new attribute/value pair. The default setting is <code>false</code>.',
                    }),
                )
                .exactOptional(),
            })
            .meta({ description: '' }),
          z.any(),
        ),
      ),
    ),
    Expected: z
      .object({
        Name: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The name of the attribute involved in the condition.' }),
          )
          .exactOptional(),
        Value: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The value of an attribute. This value can only be specified when the <code>Exists</code> parameter is equal to <code>true</code>.',
              }),
          )
          .exactOptional(),
        Exists: z
          .intersection(
            z.stringbool(),
            z
              .any()
              .meta({
                description:
                  'A value specifying whether or not the specified attribute must exist with the specified value in order for the update condition to be satisfied. Specify <code>true</code> if the attribute must exist for the update condition to be satisfied. Specify <code>false</code> if the attribute should not exist in order for the update condition to be satisfied.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          " Specifies the conditions under which data should be updated. If an update condition is specified for a request, the data will only be updated if the condition is satisfied. For example, if an attribute with a specific name and value exists, or if a specific attribute doesn't exist. ",
      })
      .exactOptional(),
  }),
})

export const postActionPutAttributesHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('PutAttributes'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2009-04-15'),
    Signature: z.string(),
  }),
})

export const getActionSelectHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('Select'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2009-04-15'),
    Signature: z.string(),
    SelectExpression: z.string(),
    NextToken: z.string().exactOptional(),
    ConsistentRead: z.stringbool().exactOptional(),
  }),
})

export const postActionSelectHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('Select'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2009-04-15'),
    Signature: z.string(),
    NextToken: z.string().exactOptional(),
  }),
})
