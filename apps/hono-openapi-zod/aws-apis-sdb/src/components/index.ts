import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const DeletableAttributeSchema = z
  .object({
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the attribute.' })),
    Value: z
      .intersection(StringSchema, z.any().meta({ description: 'The value of the attribute.' }))
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'DeletableAttribute' })

export type DeletableAttribute = z.infer<typeof DeletableAttributeSchema>

export const DeletableAttributeListSchema = z
  .array(z.intersection(DeletableAttributeSchema, z.any()))
  .meta({ ref: 'DeletableAttributeList' })

export type DeletableAttributeList = z.infer<typeof DeletableAttributeListSchema>

export const DeletableItemSchema = z
  .object({
    Name: z.intersection(StringSchema, z.any()),
    Attributes: DeletableAttributeListSchema.exactOptional(),
  })
  .meta({ ref: 'DeletableItem' })

export type DeletableItem = z.infer<typeof DeletableItemSchema>

export const BooleanSchema = z.boolean().meta({ ref: 'Boolean' })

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
  .meta({ ref: 'ReplaceableAttribute' })

export type ReplaceableAttribute = z.infer<typeof ReplaceableAttributeSchema>

export const ReplaceableAttributeListSchema = z
  .array(z.intersection(ReplaceableAttributeSchema, z.any()))
  .meta({ ref: 'ReplaceableAttributeList' })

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
  .meta({ ref: 'ReplaceableItem' })

export type ReplaceableItem = z.infer<typeof ReplaceableItemSchema>

export const FloatSchema = z.float32().meta({ ref: 'Float' })

export type Float = z.infer<typeof FloatSchema>

export const DuplicateItemNameSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'The item name was specified more than once. ' })
  .meta({ ref: 'DuplicateItemName' })

export type DuplicateItemName = z.infer<typeof DuplicateItemNameSchema>

export const InvalidParameterValueSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'The value for a parameter is invalid.' })
  .meta({ ref: 'InvalidParameterValue' })

export type InvalidParameterValue = z.infer<typeof InvalidParameterValueSchema>

export const MissingParameterSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'The request must contain the specified missing parameter.' })
  .meta({ ref: 'MissingParameter' })

export type MissingParameter = z.infer<typeof MissingParameterSchema>

export const NoSuchDomainSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'The specified domain does not exist.' })
  .meta({ ref: 'NoSuchDomain' })

export type NoSuchDomain = z.infer<typeof NoSuchDomainSchema>

export const NumberItemAttributesExceededSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'Too many attributes in this item.' })
  .meta({ ref: 'NumberItemAttributesExceeded' })

export type NumberItemAttributesExceeded = z.infer<typeof NumberItemAttributesExceededSchema>

export const NumberDomainAttributesExceededSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'Too many attributes in this domain.' })
  .meta({ ref: 'NumberDomainAttributesExceeded' })

export type NumberDomainAttributesExceeded = z.infer<typeof NumberDomainAttributesExceededSchema>

export const NumberDomainBytesExceededSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'Too many bytes in this domain.' })
  .meta({ ref: 'NumberDomainBytesExceeded' })

export type NumberDomainBytesExceeded = z.infer<typeof NumberDomainBytesExceededSchema>

export const NumberSubmittedItemsExceededSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'Too many items exist in a single call.' })
  .meta({ ref: 'NumberSubmittedItemsExceeded' })

export type NumberSubmittedItemsExceeded = z.infer<typeof NumberSubmittedItemsExceededSchema>

export const NumberSubmittedAttributesExceededSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'Too many attributes exist in a single call.' })
  .meta({ ref: 'NumberSubmittedAttributesExceeded' })

export type NumberSubmittedAttributesExceeded = z.infer<
  typeof NumberSubmittedAttributesExceededSchema
>

export const NumberDomainsExceededSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'Too many domains exist per this account.' })
  .meta({ ref: 'NumberDomainsExceeded' })

export type NumberDomainsExceeded = z.infer<typeof NumberDomainsExceededSchema>

export const AttributeDoesNotExistSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'The specified attribute does not exist.' })
  .meta({ ref: 'AttributeDoesNotExist' })

export type AttributeDoesNotExist = z.infer<typeof AttributeDoesNotExistSchema>

export const IntegerSchema = z.int().meta({ ref: 'Integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const LongSchema = z.int().meta({ ref: 'Long' })

export type Long = z.infer<typeof LongSchema>

export const DomainMetadataResultSchema = z
  .object({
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
        z
          .any()
          .meta({ description: 'The number of all attribute name/value pairs in the domain.' }),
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
  .meta({ ref: 'DomainMetadataResult' })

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
  .meta({ ref: 'Attribute' })

export type Attribute = z.infer<typeof AttributeSchema>

export const AttributeListSchema = z
  .array(z.intersection(AttributeSchema, z.any()))
  .meta({ ref: 'AttributeList' })

export type AttributeList = z.infer<typeof AttributeListSchema>

export const GetAttributesResultSchema = z
  .object({
    Attributes: z
      .intersection(
        AttributeListSchema,
        z.any().meta({ description: 'The list of attributes returned by the operation.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetAttributesResult' })

export type GetAttributesResult = z.infer<typeof GetAttributesResultSchema>

export const DomainNameListSchema = z
  .array(z.intersection(StringSchema, z.any()))
  .meta({ ref: 'DomainNameList' })

export type DomainNameList = z.infer<typeof DomainNameListSchema>

export const ListDomainsResultSchema = z
  .object({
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
  .meta({ ref: 'ListDomainsResult' })

export type ListDomainsResult = z.infer<typeof ListDomainsResultSchema>

export const InvalidNextTokenSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'The specified NextToken is not valid. ' })
  .meta({ ref: 'InvalidNextToken' })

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
  .meta({ ref: 'Item' })

export type Item = z.infer<typeof ItemSchema>

export const ItemListSchema = z.array(z.intersection(ItemSchema, z.any())).meta({ ref: 'ItemList' })

export type ItemList = z.infer<typeof ItemListSchema>

export const SelectResultSchema = z
  .object({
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
  .meta({ ref: 'SelectResult' })

export type SelectResult = z.infer<typeof SelectResultSchema>

export const InvalidNumberPredicatesSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'Too many predicates exist in the query expression.' })
  .meta({ ref: 'InvalidNumberPredicates' })

export type InvalidNumberPredicates = z.infer<typeof InvalidNumberPredicatesSchema>

export const InvalidNumberValueTestsSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'Too many predicates exist in the query expression.' })
  .meta({ ref: 'InvalidNumberValueTests' })

export type InvalidNumberValueTests = z.infer<typeof InvalidNumberValueTestsSchema>

export const InvalidQueryExpressionSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'The specified query expression syntax is not valid.' })
  .meta({ ref: 'InvalidQueryExpression' })

export type InvalidQueryExpression = z.infer<typeof InvalidQueryExpressionSchema>

export const RequestTimeoutSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({
    description:
      'A timeout occurred when attempting to query the specified domain with specified query expression.',
  })
  .meta({ ref: 'RequestTimeout' })

export type RequestTimeout = z.infer<typeof RequestTimeoutSchema>

export const TooManyRequestedAttributesSchema = z
  .object({ BoxUsage: FloatSchema.exactOptional() })
  .meta({ description: 'Too many attributes requested.' })
  .meta({ ref: 'TooManyRequestedAttributes' })

export type TooManyRequestedAttributes = z.infer<typeof TooManyRequestedAttributesSchema>

export const AttributeNameListSchema = z
  .array(z.intersection(StringSchema, z.any()))
  .meta({ ref: 'AttributeNameList' })

export type AttributeNameList = z.infer<typeof AttributeNameListSchema>

export const DeletableItemListSchema = z
  .array(z.intersection(DeletableItemSchema, z.any()))
  .meta({ ref: 'DeletableItemList' })

export type DeletableItemList = z.infer<typeof DeletableItemListSchema>

export const BatchDeleteAttributesRequestSchema = z
  .object({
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
  .meta({ ref: 'BatchDeleteAttributesRequest' })

export type BatchDeleteAttributesRequest = z.infer<typeof BatchDeleteAttributesRequestSchema>

export const ReplaceableItemListSchema = z
  .array(z.intersection(ReplaceableItemSchema, z.any()))
  .meta({ ref: 'ReplaceableItemList' })

export type ReplaceableItemList = z.infer<typeof ReplaceableItemListSchema>

export const BatchPutAttributesRequestSchema = z
  .object({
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
  .meta({ ref: 'BatchPutAttributesRequest' })

export type BatchPutAttributesRequest = z.infer<typeof BatchPutAttributesRequestSchema>

export const CreateDomainRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateDomainRequest' })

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
  .meta({ ref: 'UpdateCondition' })

export type UpdateCondition = z.infer<typeof UpdateConditionSchema>

export const DeleteAttributesRequestSchema = z
  .object({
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
  .meta({ ref: 'DeleteAttributesRequest' })

export type DeleteAttributesRequest = z.infer<typeof DeleteAttributesRequestSchema>

export const DeleteDomainRequestSchema = z
  .object({
    DomainName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the domain to delete.' }),
    ),
  })
  .meta({ ref: 'DeleteDomainRequest' })

export type DeleteDomainRequest = z.infer<typeof DeleteDomainRequestSchema>

export const DomainMetadataRequestSchema = z
  .object({
    DomainName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the domain for which to display the metadata of.' }),
    ),
  })
  .meta({ ref: 'DomainMetadataRequest' })

export type DomainMetadataRequest = z.infer<typeof DomainMetadataRequestSchema>

export const GetAttributesRequestSchema = z
  .object({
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
  .meta({ ref: 'GetAttributesRequest' })

export type GetAttributesRequest = z.infer<typeof GetAttributesRequestSchema>

export const ListDomainsRequestSchema = z
  .object({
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
  .meta({ ref: 'ListDomainsRequest' })

export type ListDomainsRequest = z.infer<typeof ListDomainsRequestSchema>

export const PutAttributesRequestSchema = z
  .object({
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
  .meta({ ref: 'PutAttributesRequest' })

export type PutAttributesRequest = z.infer<typeof PutAttributesRequestSchema>

export const SelectRequestSchema = z
  .object({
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
  .meta({ ref: 'SelectRequest' })

export type SelectRequest = z.infer<typeof SelectRequestSchema>

export const AWSAccessKeyIdParamsSchema = resolver(z.string())
export const ActionParamsSchema = resolver(z.string())
export const SignatureMethodParamsSchema = resolver(z.string())
export const SignatureVersionParamsSchema = resolver(z.string())
export const TimestampParamsSchema = resolver(z.string())
export const VersionParamsSchema = resolver(z.string())
export const SignatureParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v2',
  'x-amazon-apigateway-authtype': 'awsSigv2',
}
