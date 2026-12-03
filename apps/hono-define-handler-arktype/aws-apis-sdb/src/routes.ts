import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const DeletableAttributeSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('The name of the attribute.')),
  'Value?': type(StringSchema).and(type('unknown').describe('The value of the attribute.')),
}).describe('')

export type DeletableAttribute = typeof DeletableAttributeSchema.infer

export const DeletableAttributeListSchema = type(
  type(DeletableAttributeSchema).and('unknown'),
).array()

export type DeletableAttributeList = typeof DeletableAttributeListSchema.infer

export const DeletableItemSchema = type({
  Name: type(StringSchema).and('unknown'),
  'Attributes?': DeletableAttributeListSchema,
})

export type DeletableItem = typeof DeletableItemSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const ReplaceableAttributeSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('The name of the replaceable attribute.')),
  Value: type(StringSchema).and(
    type('unknown').describe('The value of the replaceable attribute.'),
  ),
  'Replace?': type(BooleanSchema).and(
    type('unknown').describe(
      'A flag specifying whether or not to replace the attribute/value pair or to add a new attribute/value pair. The default setting is <code>false</code>.',
    ),
  ),
}).describe('')

export type ReplaceableAttribute = typeof ReplaceableAttributeSchema.infer

export const ReplaceableAttributeListSchema = type(
  type(ReplaceableAttributeSchema).and('unknown'),
).array()

export type ReplaceableAttributeList = typeof ReplaceableAttributeListSchema.infer

export const ReplaceableItemSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('The name of the replaceable item.')),
  Attributes: type(ReplaceableAttributeListSchema).and(
    type('unknown').describe('The list of attributes for a replaceable item.'),
  ),
}).describe('')

export type ReplaceableItem = typeof ReplaceableItemSchema.infer

export const FloatSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)

export type Float = typeof FloatSchema.infer

export const DuplicateItemNameSchema = type({ 'BoxUsage?': FloatSchema }).describe(
  'The item name was specified more than once. ',
)

export type DuplicateItemName = typeof DuplicateItemNameSchema.infer

export const InvalidParameterValueSchema = type({ 'BoxUsage?': FloatSchema }).describe(
  'The value for a parameter is invalid.',
)

export type InvalidParameterValue = typeof InvalidParameterValueSchema.infer

export const MissingParameterSchema = type({ 'BoxUsage?': FloatSchema }).describe(
  'The request must contain the specified missing parameter.',
)

export type MissingParameter = typeof MissingParameterSchema.infer

export const NoSuchDomainSchema = type({ 'BoxUsage?': FloatSchema }).describe(
  'The specified domain does not exist.',
)

export type NoSuchDomain = typeof NoSuchDomainSchema.infer

export const NumberItemAttributesExceededSchema = type({ 'BoxUsage?': FloatSchema }).describe(
  'Too many attributes in this item.',
)

export type NumberItemAttributesExceeded = typeof NumberItemAttributesExceededSchema.infer

export const NumberDomainAttributesExceededSchema = type({ 'BoxUsage?': FloatSchema }).describe(
  'Too many attributes in this domain.',
)

export type NumberDomainAttributesExceeded = typeof NumberDomainAttributesExceededSchema.infer

export const NumberDomainBytesExceededSchema = type({ 'BoxUsage?': FloatSchema }).describe(
  'Too many bytes in this domain.',
)

export type NumberDomainBytesExceeded = typeof NumberDomainBytesExceededSchema.infer

export const NumberSubmittedItemsExceededSchema = type({ 'BoxUsage?': FloatSchema }).describe(
  'Too many items exist in a single call.',
)

export type NumberSubmittedItemsExceeded = typeof NumberSubmittedItemsExceededSchema.infer

export const NumberSubmittedAttributesExceededSchema = type({ 'BoxUsage?': FloatSchema }).describe(
  'Too many attributes exist in a single call.',
)

export type NumberSubmittedAttributesExceeded = typeof NumberSubmittedAttributesExceededSchema.infer

export const NumberDomainsExceededSchema = type({ 'BoxUsage?': FloatSchema }).describe(
  'Too many domains exist per this account.',
)

export type NumberDomainsExceeded = typeof NumberDomainsExceededSchema.infer

export const AttributeDoesNotExistSchema = type({ 'BoxUsage?': FloatSchema }).describe(
  'The specified attribute does not exist.',
)

export type AttributeDoesNotExist = typeof AttributeDoesNotExistSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const DomainMetadataResultSchema = type({
  'ItemCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of all items in the domain.'),
  ),
  'ItemNamesSizeBytes?': type(LongSchema).and(
    type('unknown').describe('The total size of all item names in the domain, in bytes.'),
  ),
  'AttributeNameCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of unique attribute names in the domain.'),
  ),
  'AttributeNamesSizeBytes?': type(LongSchema).and(
    type('unknown').describe(
      'The total size of all unique attribute names in the domain, in bytes.',
    ),
  ),
  'AttributeValueCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of all attribute name/value pairs in the domain.'),
  ),
  'AttributeValuesSizeBytes?': type(LongSchema).and(
    type('unknown').describe('The total size of all attribute values in the domain, in bytes.'),
  ),
  'Timestamp?': type(IntegerSchema).and(
    type('unknown').describe(
      'The data and time when metadata was calculated, in Epoch (UNIX) seconds.',
    ),
  ),
})

export type DomainMetadataResult = typeof DomainMetadataResultSchema.infer

export const AttributeSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('The name of the attribute.')),
  'AlternateNameEncoding?': type(StringSchema).and(type('unknown').describe('')),
  Value: type(StringSchema).and(type('unknown').describe('The value of the attribute.')),
  'AlternateValueEncoding?': type(StringSchema).and(type('unknown').describe('')),
}).describe('')

export type Attribute = typeof AttributeSchema.infer

export const AttributeListSchema = type(type(AttributeSchema).and('unknown')).array()

export type AttributeList = typeof AttributeListSchema.infer

export const GetAttributesResultSchema = type({
  'Attributes?': type(AttributeListSchema).and(
    type('unknown').describe('The list of attributes returned by the operation.'),
  ),
})

export type GetAttributesResult = typeof GetAttributesResultSchema.infer

export const DomainNameListSchema = type(type(StringSchema).and('unknown')).array()

export type DomainNameList = typeof DomainNameListSchema.infer

export const ListDomainsResultSchema = type({
  'DomainNames?': type(DomainNameListSchema).and(
    type('unknown').describe('A list of domain names that match the expression.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'An opaque token indicating that there are more domains than the specified <code>MaxNumberOfDomains</code> still available.',
    ),
  ),
})

export type ListDomainsResult = typeof ListDomainsResultSchema.infer

export const InvalidNextTokenSchema = type({ 'BoxUsage?': FloatSchema }).describe(
  'The specified NextToken is not valid. ',
)

export type InvalidNextToken = typeof InvalidNextTokenSchema.infer

export const ItemSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('The name of the item.')),
  'AlternateNameEncoding?': type(StringSchema).and(type('unknown').describe('')),
  Attributes: type(AttributeListSchema).and(type('unknown').describe('A list of attributes.')),
}).describe('')

export type Item = typeof ItemSchema.infer

export const ItemListSchema = type(type(ItemSchema).and('unknown')).array()

export type ItemList = typeof ItemListSchema.infer

export const SelectResultSchema = type({
  'Items?': type(ItemListSchema).and(
    type('unknown').describe('A list of items that match the select expression.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'An opaque token indicating that more items than <code>MaxNumberOfItems</code> were matched, the response size exceeded 1 megabyte, or the execution time exceeded 5 seconds.',
    ),
  ),
})

export type SelectResult = typeof SelectResultSchema.infer

export const InvalidNumberPredicatesSchema = type({ 'BoxUsage?': FloatSchema }).describe(
  'Too many predicates exist in the query expression.',
)

export type InvalidNumberPredicates = typeof InvalidNumberPredicatesSchema.infer

export const InvalidNumberValueTestsSchema = type({ 'BoxUsage?': FloatSchema }).describe(
  'Too many predicates exist in the query expression.',
)

export type InvalidNumberValueTests = typeof InvalidNumberValueTestsSchema.infer

export const InvalidQueryExpressionSchema = type({ 'BoxUsage?': FloatSchema }).describe(
  'The specified query expression syntax is not valid.',
)

export type InvalidQueryExpression = typeof InvalidQueryExpressionSchema.infer

export const RequestTimeoutSchema = type({ 'BoxUsage?': FloatSchema }).describe(
  'A timeout occurred when attempting to query the specified domain with specified query expression.',
)

export type RequestTimeout = typeof RequestTimeoutSchema.infer

export const TooManyRequestedAttributesSchema = type({ 'BoxUsage?': FloatSchema }).describe(
  'Too many attributes requested.',
)

export type TooManyRequestedAttributes = typeof TooManyRequestedAttributesSchema.infer

export const AttributeNameListSchema = type(type(StringSchema).and('unknown')).array()

export type AttributeNameList = typeof AttributeNameListSchema.infer

export const DeletableItemListSchema = type(type(DeletableItemSchema).and('unknown')).array()

export type DeletableItemList = typeof DeletableItemListSchema.infer

export const BatchDeleteAttributesRequestSchema = type({
  DomainName: type(StringSchema).and(
    type('unknown').describe('The name of the domain in which the attributes are being deleted.'),
  ),
  Items: type(DeletableItemListSchema).and(
    type('unknown').describe('A list of items on which to perform the operation.'),
  ),
})

export type BatchDeleteAttributesRequest = typeof BatchDeleteAttributesRequestSchema.infer

export const ReplaceableItemListSchema = type(type(ReplaceableItemSchema).and('unknown')).array()

export type ReplaceableItemList = typeof ReplaceableItemListSchema.infer

export const BatchPutAttributesRequestSchema = type({
  DomainName: type(StringSchema).and(
    type('unknown').describe('The name of the domain in which the attributes are being stored.'),
  ),
  Items: type(ReplaceableItemListSchema).and(
    type('unknown').describe('A list of items on which to perform the operation.'),
  ),
})

export type BatchPutAttributesRequest = typeof BatchPutAttributesRequestSchema.infer

export const CreateDomainRequestSchema = type({
  DomainName: type(StringSchema).and(
    type('unknown').describe(
      "The name of the domain to create. The name can range between 3 and 255 characters and can contain the following characters: a-z, A-Z, 0-9, '_', '-', and '.'.",
    ),
  ),
})

export type CreateDomainRequest = typeof CreateDomainRequestSchema.infer

export const UpdateConditionSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name of the attribute involved in the condition.'),
  ),
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      'The value of an attribute. This value can only be specified when the <code>Exists</code> parameter is equal to <code>true</code>.',
    ),
  ),
  'Exists?': type(BooleanSchema).and(
    type('unknown').describe(
      'A value specifying whether or not the specified attribute must exist with the specified value in order for the update condition to be satisfied. Specify <code>true</code> if the attribute must exist for the update condition to be satisfied. Specify <code>false</code> if the attribute should not exist in order for the update condition to be satisfied.',
    ),
  ),
}).describe(
  " Specifies the conditions under which data should be updated. If an update condition is specified for a request, the data will only be updated if the condition is satisfied. For example, if an attribute with a specific name and value exists, or if a specific attribute doesn't exist. ",
)

export type UpdateCondition = typeof UpdateConditionSchema.infer

export const DeleteAttributesRequestSchema = type({
  DomainName: type(StringSchema).and(
    type('unknown').describe('The name of the domain in which to perform the operation.'),
  ),
  ItemName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the item. Similar to rows on a spreadsheet, items represent individual objects that contain one or more value-attribute pairs.',
    ),
  ),
  'Attributes?': type(DeletableAttributeListSchema).and(
    type('unknown').describe(
      'A list of Attributes. Similar to columns on a spreadsheet, attributes represent categories of data that can be assigned to items.',
    ),
  ),
  'Expected?': type(UpdateConditionSchema).and(
    type('unknown').describe(
      'The update condition which, if specified, determines whether the specified attributes will be deleted or not. The update condition must be satisfied in order for this request to be processed and the attributes to be deleted.',
    ),
  ),
})

export type DeleteAttributesRequest = typeof DeleteAttributesRequestSchema.infer

export const DeleteDomainRequestSchema = type({
  DomainName: type(StringSchema).and(type('unknown').describe('The name of the domain to delete.')),
})

export type DeleteDomainRequest = typeof DeleteDomainRequestSchema.infer

export const DomainMetadataRequestSchema = type({
  DomainName: type(StringSchema).and(
    type('unknown').describe('The name of the domain for which to display the metadata of.'),
  ),
})

export type DomainMetadataRequest = typeof DomainMetadataRequestSchema.infer

export const GetAttributesRequestSchema = type({
  DomainName: type(StringSchema).and(
    type('unknown').describe('The name of the domain in which to perform the operation.'),
  ),
  ItemName: type(StringSchema).and(type('unknown').describe('The name of the item.')),
  'AttributeNames?': type(AttributeNameListSchema).and(
    type('unknown').describe('The names of the attributes.'),
  ),
  'ConsistentRead?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether or not strong consistency should be enforced when data is read from SimpleDB. If <code>true</code>, any data previously written to SimpleDB will be returned. Otherwise, results will be consistent eventually, and the client may not see data that was written immediately before your read.',
    ),
  ),
})

export type GetAttributesRequest = typeof GetAttributesRequestSchema.infer

export const ListDomainsRequestSchema = type({
  'MaxNumberOfDomains?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of domain names you want returned. The range is 1 to 100. The default setting is 100.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A string informing Amazon SimpleDB where to start the next list of domain names.',
    ),
  ),
})

export type ListDomainsRequest = typeof ListDomainsRequestSchema.infer

export const PutAttributesRequestSchema = type({
  DomainName: type(StringSchema).and(
    type('unknown').describe('The name of the domain in which to perform the operation.'),
  ),
  ItemName: type(StringSchema).and(type('unknown').describe('The name of the item.')),
  Attributes: type(ReplaceableAttributeListSchema).and(
    type('unknown').describe('The list of attributes.'),
  ),
  'Expected?': type(UpdateConditionSchema).and(
    type('unknown').describe(
      'The update condition which, if specified, determines whether the specified attributes will be updated or not. The update condition must be satisfied in order for this request to be processed and the attributes to be updated.',
    ),
  ),
})

export type PutAttributesRequest = typeof PutAttributesRequestSchema.infer

export const SelectRequestSchema = type({
  SelectExpression: type(StringSchema).and(
    type('unknown').describe('The expression used to query the domain.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A string informing Amazon SimpleDB where to start the next list of <code>ItemNames</code>.',
    ),
  ),
  'ConsistentRead?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether or not strong consistency should be enforced when data is read from SimpleDB. If <code>true</code>, any data previously written to SimpleDB will be returned. Otherwise, results will be consistent eventually, and the client may not see data that was written immediately before your read.',
    ),
  ),
})

export type SelectRequest = typeof SelectRequestSchema.infer

export const AWSAccessKeyIdParamsSchema = type('string')
export const ActionParamsSchema = type('string')
export const SignatureMethodParamsSchema = type('string')
export const SignatureVersionParamsSchema = type('string')
export const TimestampParamsSchema = type('string')
export const VersionParamsSchema = type('string')
export const SignatureParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v2',
  'x-amazon-apigateway-authtype': 'awsSigv2',
}

export const getActionBatchDeleteAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'BatchDeleteAttributes'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2009-04-15'",
      Signature: 'string',
      DomainName: 'string',
      Items: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and('unknown'),
              'Attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type(DeletableAttributeSchema).and('unknown')).array(),
              ),
            }),
          ).and('unknown'),
        ).array(),
      ),
    })['~standard'],
  },
})

export const postActionBatchDeleteAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'BatchDeleteAttributes'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2009-04-15'",
      Signature: 'string',
    })['~standard'],
  },
})

export const getActionBatchPutAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'BatchPutAttributes'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2009-04-15'",
      Signature: 'string',
      DomainName: 'string',
      Items: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe('The name of the replaceable item.'),
              ),
              Attributes: type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        Name: type(StringSchema).and(
                          type('unknown').describe('The name of the replaceable attribute.'),
                        ),
                        Value: type(StringSchema).and(
                          type('unknown').describe('The value of the replaceable attribute.'),
                        ),
                        'Replace?': type(
                          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                          ),
                        ).and(
                          type('unknown').describe(
                            'A flag specifying whether or not to replace the attribute/value pair or to add a new attribute/value pair. The default setting is <code>false</code>.',
                          ),
                        ),
                      }).describe(''),
                    ).and('unknown'),
                  ).array(),
                ),
              ).and(type('unknown').describe('The list of attributes for a replaceable item.')),
            }).describe(''),
          ).and('unknown'),
        ).array(),
      ),
    })['~standard'],
  },
})

export const postActionBatchPutAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'BatchPutAttributes'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2009-04-15'",
      Signature: 'string',
    })['~standard'],
  },
})

export const getActionCreateDomainHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'CreateDomain'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2009-04-15'",
      Signature: 'string',
      DomainName: 'string',
    })['~standard'],
  },
})

export const postActionCreateDomainHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'CreateDomain'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2009-04-15'",
      Signature: 'string',
    })['~standard'],
  },
})

export const getActionDeleteAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'DeleteAttributes'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2009-04-15'",
      Signature: 'string',
      DomainName: 'string',
      ItemName: 'string',
      'Attributes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(DeletableAttributeSchema).and('unknown')).array(),
      ),
      'Expected?': type({
        'Name?': type(StringSchema).and(
          type('unknown').describe('The name of the attribute involved in the condition.'),
        ),
        'Value?': type(StringSchema).and(
          type('unknown').describe(
            'The value of an attribute. This value can only be specified when the <code>Exists</code> parameter is equal to <code>true</code>.',
          ),
        ),
        'Exists?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(
          type('unknown').describe(
            'A value specifying whether or not the specified attribute must exist with the specified value in order for the update condition to be satisfied. Specify <code>true</code> if the attribute must exist for the update condition to be satisfied. Specify <code>false</code> if the attribute should not exist in order for the update condition to be satisfied.',
          ),
        ),
      }).describe(
        " Specifies the conditions under which data should be updated. If an update condition is specified for a request, the data will only be updated if the condition is satisfied. For example, if an attribute with a specific name and value exists, or if a specific attribute doesn't exist. ",
      ),
    })['~standard'],
  },
})

export const postActionDeleteAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'DeleteAttributes'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2009-04-15'",
      Signature: 'string',
    })['~standard'],
  },
})

export const getActionDeleteDomainHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'DeleteDomain'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2009-04-15'",
      Signature: 'string',
      DomainName: 'string',
    })['~standard'],
  },
})

export const postActionDeleteDomainHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'DeleteDomain'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2009-04-15'",
      Signature: 'string',
    })['~standard'],
  },
})

export const getActionDomainMetadataHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'DomainMetadata'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2009-04-15'",
      Signature: 'string',
      DomainName: 'string',
    })['~standard'],
  },
})

export const postActionDomainMetadataHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'DomainMetadata'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2009-04-15'",
      Signature: 'string',
    })['~standard'],
  },
})

export const getActionGetAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'GetAttributes'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2009-04-15'",
      Signature: 'string',
      DomainName: 'string',
      ItemName: 'string',
      'AttributeNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'ConsistentRead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postActionGetAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'GetAttributes'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2009-04-15'",
      Signature: 'string',
    })['~standard'],
  },
})

export const getActionListDomainsHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'ListDomains'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2009-04-15'",
      Signature: 'string',
      'MaxNumberOfDomains?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'NextToken?': 'string',
    })['~standard'],
  },
})

export const postActionListDomainsHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'ListDomains'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2009-04-15'",
      Signature: 'string',
      'MaxNumberOfDomains?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
})

export const getActionPutAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'PutAttributes'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2009-04-15'",
      Signature: 'string',
      DomainName: 'string',
      ItemName: 'string',
      Attributes: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              Name: type(StringSchema).and(
                type('unknown').describe('The name of the replaceable attribute.'),
              ),
              Value: type(StringSchema).and(
                type('unknown').describe('The value of the replaceable attribute.'),
              ),
              'Replace?': type(
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
              ).and(
                type('unknown').describe(
                  'A flag specifying whether or not to replace the attribute/value pair or to add a new attribute/value pair. The default setting is <code>false</code>.',
                ),
              ),
            }).describe(''),
          ).and('unknown'),
        ).array(),
      ),
      'Expected?': type({
        'Name?': type(StringSchema).and(
          type('unknown').describe('The name of the attribute involved in the condition.'),
        ),
        'Value?': type(StringSchema).and(
          type('unknown').describe(
            'The value of an attribute. This value can only be specified when the <code>Exists</code> parameter is equal to <code>true</code>.',
          ),
        ),
        'Exists?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(
          type('unknown').describe(
            'A value specifying whether or not the specified attribute must exist with the specified value in order for the update condition to be satisfied. Specify <code>true</code> if the attribute must exist for the update condition to be satisfied. Specify <code>false</code> if the attribute should not exist in order for the update condition to be satisfied.',
          ),
        ),
      }).describe(
        " Specifies the conditions under which data should be updated. If an update condition is specified for a request, the data will only be updated if the condition is satisfied. For example, if an attribute with a specific name and value exists, or if a specific attribute doesn't exist. ",
      ),
    })['~standard'],
  },
})

export const postActionPutAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'PutAttributes'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2009-04-15'",
      Signature: 'string',
    })['~standard'],
  },
})

export const getActionSelectHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'Select'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2009-04-15'",
      Signature: 'string',
      SelectExpression: 'string',
      'NextToken?': 'string',
      'ConsistentRead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postActionSelectHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'Select'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2009-04-15'",
      Signature: 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
})
