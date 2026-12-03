import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddFacetToObjectResponseSchema = z.object({})

export type AddFacetToObjectResponse = z.infer<typeof AddFacetToObjectResponseSchema>

export const ArnSchema = z.string()

export type Arn = z.infer<typeof ArnSchema>

export const FacetNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9._-]*$/)
  .min(1)
  .max(64)

export type FacetName = z.infer<typeof FacetNameSchema>

export const AttributeNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9._:-]*$/)
  .min(1)
  .max(230)

export type AttributeName = z.infer<typeof AttributeNameSchema>

export const AttributeKeySchema = z
  .object({
    SchemaArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the schema that contains the facet and attribute.',
        }),
    ),
    FacetName: z.intersection(
      FacetNameSchema,
      z.any().meta({ description: 'The name of the facet that the attribute exists within.' }),
    ),
    Name: z.intersection(
      AttributeNameSchema,
      z.any().meta({ description: 'The name of the attribute.' }),
    ),
  })
  .meta({ description: 'A unique identifier for an attribute.' })

export type AttributeKey = z.infer<typeof AttributeKeySchema>

export const StringAttributeValueSchema = z.string()

export type StringAttributeValue = z.infer<typeof StringAttributeValueSchema>

export const BinaryAttributeValueSchema = z.string()

export type BinaryAttributeValue = z.infer<typeof BinaryAttributeValueSchema>

export const BooleanAttributeValueSchema = z.boolean()

export type BooleanAttributeValue = z.infer<typeof BooleanAttributeValueSchema>

export const NumberAttributeValueSchema = z.string()

export type NumberAttributeValue = z.infer<typeof NumberAttributeValueSchema>

export const DatetimeAttributeValueSchema = z.iso.datetime({ offset: true })

export type DatetimeAttributeValue = z.infer<typeof DatetimeAttributeValueSchema>

export const TypedAttributeValueSchema = z
  .object({
    StringValue: z
      .intersection(
        StringAttributeValueSchema,
        z.any().meta({ description: 'A string data value.' }),
      )
      .exactOptional(),
    BinaryValue: z
      .intersection(
        BinaryAttributeValueSchema,
        z.any().meta({ description: 'A binary data value.' }),
      )
      .exactOptional(),
    BooleanValue: z
      .intersection(
        BooleanAttributeValueSchema,
        z.any().meta({ description: 'A Boolean data value.' }),
      )
      .exactOptional(),
    NumberValue: z
      .intersection(
        NumberAttributeValueSchema,
        z.any().meta({ description: 'A number data value.' }),
      )
      .exactOptional(),
    DatetimeValue: z
      .intersection(
        DatetimeAttributeValueSchema,
        z.any().meta({ description: 'A date and time value.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the data for a typed attribute. You can set one, and only one, of the elements. Each attribute in an item is a name-value pair. Attributes have a single value.',
  })

export type TypedAttributeValue = z.infer<typeof TypedAttributeValueSchema>

export const AttributeKeyAndValueSchema = z
  .object({
    Key: z.intersection(
      AttributeKeySchema,
      z.any().meta({ description: 'The key of the attribute.' }),
    ),
    Value: z.intersection(
      TypedAttributeValueSchema,
      z.any().meta({ description: 'The value of the attribute.' }),
    ),
  })
  .meta({ description: 'The combination of an attribute key and an attribute value.' })

export type AttributeKeyAndValue = z.infer<typeof AttributeKeyAndValueSchema>

export const SelectorObjectReferenceSchema = z.string()

export type SelectorObjectReference = z.infer<typeof SelectorObjectReferenceSchema>

export const InternalServiceExceptionSchema = z.any()

export type InternalServiceException = z.infer<typeof InternalServiceExceptionSchema>

export const InvalidArnExceptionSchema = z.any()

export type InvalidArnException = z.infer<typeof InvalidArnExceptionSchema>

export const RetryableConflictExceptionSchema = z.any()

export type RetryableConflictException = z.infer<typeof RetryableConflictExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const DirectoryNotEnabledExceptionSchema = z.any()

export type DirectoryNotEnabledException = z.infer<typeof DirectoryNotEnabledExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const FacetValidationExceptionSchema = z.any()

export type FacetValidationException = z.infer<typeof FacetValidationExceptionSchema>

export const ApplySchemaResponseSchema = z.object({
  AppliedSchemaArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The applied schema ARN that is associated with the copied schema in the <a>Directory</a>. You can use this ARN to describe the schema information applied on this directory. For more information, see <a>arns</a>.',
        }),
    )
    .exactOptional(),
  DirectoryArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN that is associated with the <a>Directory</a>. For more information, see <a>arns</a>.',
        }),
    )
    .exactOptional(),
})

export type ApplySchemaResponse = z.infer<typeof ApplySchemaResponseSchema>

export const SchemaAlreadyExistsExceptionSchema = z.any()

export type SchemaAlreadyExistsException = z.infer<typeof SchemaAlreadyExistsExceptionSchema>

export const InvalidAttachmentExceptionSchema = z.any()

export type InvalidAttachmentException = z.infer<typeof InvalidAttachmentExceptionSchema>

export const ObjectIdentifierSchema = z.string()

export type ObjectIdentifier = z.infer<typeof ObjectIdentifierSchema>

export const AttachObjectResponseSchema = z.object({
  AttachedObjectIdentifier: z
    .intersection(
      ObjectIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The attached <code>ObjectIdentifier</code>, which is the child <code>ObjectIdentifier</code>.',
        }),
    )
    .exactOptional(),
})

export type AttachObjectResponse = z.infer<typeof AttachObjectResponseSchema>

export const LinkNameAlreadyInUseExceptionSchema = z.any()

export type LinkNameAlreadyInUseException = z.infer<typeof LinkNameAlreadyInUseExceptionSchema>

export const AttachPolicyResponseSchema = z.object({})

export type AttachPolicyResponse = z.infer<typeof AttachPolicyResponseSchema>

export const NotPolicyExceptionSchema = z.any()

export type NotPolicyException = z.infer<typeof NotPolicyExceptionSchema>

export const AttachToIndexResponseSchema = z.object({
  AttachedObjectIdentifier: z
    .intersection(
      ObjectIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ObjectIdentifier</code> of the object that was attached to the index.',
        }),
    )
    .exactOptional(),
})

export type AttachToIndexResponse = z.infer<typeof AttachToIndexResponseSchema>

export const IndexedAttributeMissingExceptionSchema = z.any()

export type IndexedAttributeMissingException = z.infer<
  typeof IndexedAttributeMissingExceptionSchema
>

export const NotIndexExceptionSchema = z.any()

export type NotIndexException = z.infer<typeof NotIndexExceptionSchema>

export const TypedLinkNameSchema = z.string().regex(/^[a-zA-Z0-9._-]*$/)

export type TypedLinkName = z.infer<typeof TypedLinkNameSchema>

export const TypedLinkSchemaAndFacetNameSchema = z
  .object({
    SchemaArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
        }),
    ),
    TypedLinkName: z.intersection(
      TypedLinkNameSchema,
      z.any().meta({ description: 'The unique name of the typed link facet.' }),
    ),
  })
  .meta({
    description:
      'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
  })

export type TypedLinkSchemaAndFacetName = z.infer<typeof TypedLinkSchemaAndFacetNameSchema>

export const ObjectReferenceSchema = z
  .object({
    Selector: z
      .intersection(
        SelectorObjectReferenceSchema,
        z
          .any()
          .meta({
            description:
              '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The reference that identifies an object.' })

export type ObjectReference = z.infer<typeof ObjectReferenceSchema>

export const AttributeNameAndValueSchema = z
  .object({
    AttributeName: z.intersection(
      AttributeNameSchema,
      z.any().meta({ description: 'The attribute name of the typed link.' }),
    ),
    Value: z.intersection(
      TypedAttributeValueSchema,
      z.any().meta({ description: 'The value for the typed link.' }),
    ),
  })
  .meta({ description: 'Identifies the attribute name and value for a typed link.' })

export type AttributeNameAndValue = z.infer<typeof AttributeNameAndValueSchema>

export const AttributeNameAndValueListSchema = z.array(AttributeNameAndValueSchema)

export type AttributeNameAndValueList = z.infer<typeof AttributeNameAndValueListSchema>

export const TypedLinkSpecifierSchema = z
  .object({
    TypedLinkFacet: z.intersection(
      TypedLinkSchemaAndFacetNameSchema,
      z
        .any()
        .meta({
          description: 'Identifies the typed link facet that is associated with the typed link.',
        }),
    ),
    SourceObjectReference: z.intersection(
      ObjectReferenceSchema,
      z
        .any()
        .meta({ description: 'Identifies the source object that the typed link will attach to.' }),
    ),
    TargetObjectReference: z.intersection(
      ObjectReferenceSchema,
      z
        .any()
        .meta({ description: 'Identifies the target object that the typed link will attach to.' }),
    ),
    IdentityAttributeValues: z.intersection(
      AttributeNameAndValueListSchema,
      z.any().meta({ description: 'Identifies the attribute value to update.' }),
    ),
  })
  .meta({
    description:
      'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
  })

export type TypedLinkSpecifier = z.infer<typeof TypedLinkSpecifierSchema>

export const AttachTypedLinkResponseSchema = z.object({
  TypedLinkSpecifier: z
    .intersection(
      TypedLinkSpecifierSchema,
      z.any().meta({ description: 'Returns a typed link specifier as output.' }),
    )
    .exactOptional(),
})

export type AttachTypedLinkResponse = z.infer<typeof AttachTypedLinkResponseSchema>

export const AttributeKeyAndValueListSchema = z.array(AttributeKeyAndValueSchema)

export type AttributeKeyAndValueList = z.infer<typeof AttributeKeyAndValueListSchema>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const BatchListObjectAttributesResponseSchema = z
  .object({
    Attributes: z
      .intersection(
        AttributeKeyAndValueListSchema,
        z
          .any()
          .meta({
            description:
              'The attributes map that is associated with the object. <code>AttributeArn</code> is the key; attribute value is the value.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <a>ListObjectAttributes</a> response operation.',
  })

export type BatchListObjectAttributesResponse = z.infer<
  typeof BatchListObjectAttributesResponseSchema
>

export const LinkNameToObjectIdentifierMapSchema = z.record(z.string(), ObjectIdentifierSchema)

export type LinkNameToObjectIdentifierMap = z.infer<typeof LinkNameToObjectIdentifierMapSchema>

export const BatchListObjectChildrenResponseSchema = z
  .object({
    Children: z
      .intersection(
        LinkNameToObjectIdentifierMapSchema,
        z
          .any()
          .meta({
            description:
              'The children structure, which is a map with the key as the <code>LinkName</code> and <code>ObjectIdentifier</code> as the value.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <a>ListObjectChildren</a> response operation.' })

export type BatchListObjectChildrenResponse = z.infer<typeof BatchListObjectChildrenResponseSchema>

export const SchemaFacetSchema = z
  .object({
    SchemaArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
          }),
      )
      .exactOptional(),
    FacetName: z
      .intersection(
        FacetNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the facet. If this value is set, SchemaArn must also be set.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A facet.' })

export type SchemaFacet = z.infer<typeof SchemaFacetSchema>

export const SchemaFacetListSchema = z.array(SchemaFacetSchema)

export type SchemaFacetList = z.infer<typeof SchemaFacetListSchema>

export const BatchGetObjectInformationResponseSchema = z
  .object({
    SchemaFacets: z
      .intersection(
        SchemaFacetListSchema,
        z.any().meta({ description: 'The facets attached to the specified object.' }),
      )
      .exactOptional(),
    ObjectIdentifier: z
      .intersection(
        ObjectIdentifierSchema,
        z.any().meta({ description: 'The <code>ObjectIdentifier</code> of the specified object.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <a>GetObjectInformation</a> response operation.',
  })

export type BatchGetObjectInformationResponse = z.infer<
  typeof BatchGetObjectInformationResponseSchema
>

export const BatchGetObjectAttributesResponseSchema = z
  .object({
    Attributes: z
      .intersection(
        AttributeKeyAndValueListSchema,
        z.any().meta({ description: 'The attribute values that are associated with an object.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <a>GetObjectAttributes</a> response operation.',
  })

export type BatchGetObjectAttributesResponse = z.infer<
  typeof BatchGetObjectAttributesResponseSchema
>

export const IndexAttachmentSchema = z
  .object({
    IndexedAttributes: z
      .intersection(
        AttributeKeyAndValueListSchema,
        z.any().meta({ description: 'The indexed attribute values.' }),
      )
      .exactOptional(),
    ObjectIdentifier: z
      .intersection(
        ObjectIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'In response to <a>ListIndex</a>, the <code>ObjectIdentifier</code> of the object attached to the index. In response to <a>ListAttachedIndices</a>, the <code>ObjectIdentifier</code> of the index attached to the object. This field will always contain the <code>ObjectIdentifier</code> of the object on the opposite side of the attachment specified in the query.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents an index and an attached object.' })

export type IndexAttachment = z.infer<typeof IndexAttachmentSchema>

export const IndexAttachmentListSchema = z.array(IndexAttachmentSchema)

export type IndexAttachmentList = z.infer<typeof IndexAttachmentListSchema>

export const BatchListAttachedIndicesResponseSchema = z
  .object({
    IndexAttachments: z
      .intersection(
        IndexAttachmentListSchema,
        z.any().meta({ description: 'The indices attached to the specified object.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <a>ListAttachedIndices</a> response operation.',
  })

export type BatchListAttachedIndicesResponse = z.infer<
  typeof BatchListAttachedIndicesResponseSchema
>

export const PathStringSchema = z.string()

export type PathString = z.infer<typeof PathStringSchema>

export const ObjectIdentifierListSchema = z.array(ObjectIdentifierSchema)

export type ObjectIdentifierList = z.infer<typeof ObjectIdentifierListSchema>

export const PathToObjectIdentifiersSchema = z
  .object({
    Path: z
      .intersection(
        PathStringSchema,
        z
          .any()
          .meta({
            description:
              'The path that is used to identify the object starting from directory root.',
          }),
      )
      .exactOptional(),
    ObjectIdentifiers: z
      .intersection(
        ObjectIdentifierListSchema,
        z
          .any()
          .meta({
            description:
              'Lists <code>ObjectIdentifiers</code> starting from directory root to the object in the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns the path to the <code>ObjectIdentifiers</code> that is associated with the directory.',
  })

export type PathToObjectIdentifiers = z.infer<typeof PathToObjectIdentifiersSchema>

export const PathToObjectIdentifiersListSchema = z.array(PathToObjectIdentifiersSchema)

export type PathToObjectIdentifiersList = z.infer<typeof PathToObjectIdentifiersListSchema>

export const BatchListObjectParentPathsResponseSchema = z
  .object({
    PathToObjectIdentifiersList: z
      .intersection(
        PathToObjectIdentifiersListSchema,
        z
          .any()
          .meta({
            description:
              'Returns the path to the <code>ObjectIdentifiers</code> that are associated with the directory.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <a>ListObjectParentPaths</a> response operation.',
  })

export type BatchListObjectParentPathsResponse = z.infer<
  typeof BatchListObjectParentPathsResponseSchema
>

export const BatchListObjectPoliciesResponseSchema = z
  .object({
    AttachedPolicyIds: z
      .intersection(
        ObjectIdentifierListSchema,
        z
          .any()
          .meta({
            description:
              'A list of policy <code>ObjectIdentifiers</code>, that are attached to the object.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <a>ListObjectPolicies</a> response operation.' })

export type BatchListObjectPoliciesResponse = z.infer<typeof BatchListObjectPoliciesResponseSchema>

export const BatchListPolicyAttachmentsResponseSchema = z
  .object({
    ObjectIdentifiers: z
      .intersection(
        ObjectIdentifierListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>ObjectIdentifiers</code> to which the policy is attached.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <a>ListPolicyAttachments</a> response operation.',
  })

export type BatchListPolicyAttachmentsResponse = z.infer<
  typeof BatchListPolicyAttachmentsResponseSchema
>

export const PolicyTypeSchema = z.string()

export type PolicyType = z.infer<typeof PolicyTypeSchema>

export const PolicyAttachmentSchema = z
  .object({
    PolicyId: z
      .intersection(
        ObjectIdentifierSchema,
        z.any().meta({ description: 'The ID of <code>PolicyAttachment</code>.' }),
      )
      .exactOptional(),
    ObjectIdentifier: z
      .intersection(
        ObjectIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ObjectIdentifier</code> that is associated with <code>PolicyAttachment</code>.',
          }),
      )
      .exactOptional(),
    PolicyType: z
      .intersection(
        PolicyTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of policy that can be associated with <code>PolicyAttachment</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the <code>PolicyType</code>, <code>PolicyId</code>, and the <code>ObjectIdentifier</code> to which it is attached. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
  })

export type PolicyAttachment = z.infer<typeof PolicyAttachmentSchema>

export const PolicyAttachmentListSchema = z.array(PolicyAttachmentSchema)

export type PolicyAttachmentList = z.infer<typeof PolicyAttachmentListSchema>

export const PolicyToPathSchema = z
  .object({
    Path: z
      .intersection(
        PathStringSchema,
        z.any().meta({ description: 'The path that is referenced from the root.' }),
      )
      .exactOptional(),
    Policies: z
      .intersection(
        PolicyAttachmentListSchema,
        z.any().meta({ description: 'List of policy objects.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Used when a regular object exists in a <a>Directory</a> and you want to find all of the policies that are associated with that object and the parent to that object.',
  })

export type PolicyToPath = z.infer<typeof PolicyToPathSchema>

export const PolicyToPathListSchema = z.array(PolicyToPathSchema)

export type PolicyToPathList = z.infer<typeof PolicyToPathListSchema>

export const BatchLookupPolicyResponseSchema = z
  .object({
    PolicyToPathList: z
      .intersection(
        PolicyToPathListSchema,
        z
          .any()
          .meta({
            description:
              'Provides list of path to policies. Policies contain <code>PolicyId</code>, <code>ObjectIdentifier</code>, and <code>PolicyType</code>. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <a>LookupPolicy</a> response operation.' })

export type BatchLookupPolicyResponse = z.infer<typeof BatchLookupPolicyResponseSchema>

export const BatchListIndexResponseSchema = z
  .object({
    IndexAttachments: z
      .intersection(
        IndexAttachmentListSchema,
        z.any().meta({ description: 'The objects and indexed values attached to the index.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <a>ListIndex</a> response operation.' })

export type BatchListIndexResponse = z.infer<typeof BatchListIndexResponseSchema>

export const TypedLinkSpecifierListSchema = z.array(TypedLinkSpecifierSchema)

export type TypedLinkSpecifierList = z.infer<typeof TypedLinkSpecifierListSchema>

export const BatchListOutgoingTypedLinksResponseSchema = z
  .object({
    TypedLinkSpecifiers: z
      .intersection(
        TypedLinkSpecifierListSchema,
        z.any().meta({ description: 'Returns a typed link specifier as output.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <a>ListOutgoingTypedLinks</a> response operation.',
  })

export type BatchListOutgoingTypedLinksResponse = z.infer<
  typeof BatchListOutgoingTypedLinksResponseSchema
>

export const BatchListIncomingTypedLinksResponseSchema = z
  .object({
    LinkSpecifiers: z
      .intersection(
        TypedLinkSpecifierListSchema,
        z.any().meta({ description: 'Returns one or more typed link specifiers as output.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <a>ListIncomingTypedLinks</a> response operation.',
  })

export type BatchListIncomingTypedLinksResponse = z.infer<
  typeof BatchListIncomingTypedLinksResponseSchema
>

export const BatchGetLinkAttributesResponseSchema = z
  .object({
    Attributes: z
      .intersection(
        AttributeKeyAndValueListSchema,
        z.any().meta({ description: 'The attributes that are associated with the typed link.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <a>GetLinkAttributes</a> response operation.' })

export type BatchGetLinkAttributesResponse = z.infer<typeof BatchGetLinkAttributesResponseSchema>

export const LinkNameSchema = z
  .string()
  .regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/)
  .min(1)
  .max(64)

export type LinkName = z.infer<typeof LinkNameSchema>

export const ObjectIdentifierAndLinkNameTupleSchema = z
  .object({
    ObjectIdentifier: z
      .intersection(
        ObjectIdentifierSchema,
        z.any().meta({ description: 'The ID that is associated with the object.' }),
      )
      .exactOptional(),
    LinkName: z
      .intersection(
        LinkNameSchema,
        z
          .any()
          .meta({ description: 'The name of the link between the parent and the child object.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A pair of ObjectIdentifier and LinkName.' })

export type ObjectIdentifierAndLinkNameTuple = z.infer<
  typeof ObjectIdentifierAndLinkNameTupleSchema
>

export const ObjectIdentifierAndLinkNameListSchema = z.array(ObjectIdentifierAndLinkNameTupleSchema)

export type ObjectIdentifierAndLinkNameList = z.infer<typeof ObjectIdentifierAndLinkNameListSchema>

export const BatchListObjectParentsResponseSchema = z
  .object({
    ParentLinks: z
      .intersection(
        ObjectIdentifierAndLinkNameListSchema,
        z.any().meta({ description: 'Returns a list of parent reference and LinkName Tuples.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <a>ListObjectParents</a> response operation.' })

export type BatchListObjectParentsResponse = z.infer<typeof BatchListObjectParentsResponseSchema>

export const BatchReadSuccessfulResponseSchema = z
  .object({
    ListObjectAttributes: z
      .intersection(
        BatchListObjectAttributesResponseSchema,
        z.any().meta({ description: 'Lists all attributes that are associated with an object.' }),
      )
      .exactOptional(),
    ListObjectChildren: z
      .intersection(
        BatchListObjectChildrenResponseSchema,
        z
          .any()
          .meta({
            description:
              'Returns a paginated list of child objects that are associated with a given object.',
          }),
      )
      .exactOptional(),
    GetObjectInformation: z
      .intersection(
        BatchGetObjectInformationResponseSchema,
        z.any().meta({ description: 'Retrieves metadata about an object.' }),
      )
      .exactOptional(),
    GetObjectAttributes: z
      .intersection(
        BatchGetObjectAttributesResponseSchema,
        z
          .any()
          .meta({
            description: 'Retrieves attributes within a facet that are associated with an object.',
          }),
      )
      .exactOptional(),
    ListAttachedIndices: z
      .intersection(
        BatchListAttachedIndicesResponseSchema,
        z.any().meta({ description: 'Lists indices attached to an object.' }),
      )
      .exactOptional(),
    ListObjectParentPaths: z
      .intersection(
        BatchListObjectParentPathsResponseSchema,
        z
          .any()
          .meta({
            description:
              'Retrieves all available parent paths for any object type such as node, leaf node, policy node, and index node objects. For more information about objects, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directorystructure.html">Directory Structure</a>.',
          }),
      )
      .exactOptional(),
    ListObjectPolicies: z
      .intersection(
        BatchListObjectPoliciesResponseSchema,
        z
          .any()
          .meta({ description: 'Returns policies attached to an object in pagination fashion.' }),
      )
      .exactOptional(),
    ListPolicyAttachments: z
      .intersection(
        BatchListPolicyAttachmentsResponseSchema,
        z
          .any()
          .meta({
            description:
              'Returns all of the <code>ObjectIdentifiers</code> to which a given policy is attached.',
          }),
      )
      .exactOptional(),
    LookupPolicy: z
      .intersection(
        BatchLookupPolicyResponseSchema,
        z
          .any()
          .meta({
            description:
              'Lists all policies from the root of the <a>Directory</a> to the object specified. If there are no policies present, an empty list is returned. If policies are present, and if some objects don\'t have the policies attached, it returns the <code>ObjectIdentifier</code> for such objects. If policies are present, it returns <code>ObjectIdentifier</code>, <code>policyId</code>, and <code>policyType</code>. Paths that don\'t lead to the root from the target object are ignored. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
          }),
      )
      .exactOptional(),
    ListIndex: z
      .intersection(
        BatchListIndexResponseSchema,
        z.any().meta({ description: 'Lists objects attached to the specified index.' }),
      )
      .exactOptional(),
    ListOutgoingTypedLinks: z
      .intersection(
        BatchListOutgoingTypedLinksResponseSchema,
        z
          .any()
          .meta({
            description:
              'Returns a paginated list of all the outgoing <a>TypedLinkSpecifier</a> information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
          }),
      )
      .exactOptional(),
    ListIncomingTypedLinks: z
      .intersection(
        BatchListIncomingTypedLinksResponseSchema,
        z
          .any()
          .meta({
            description:
              'Returns a paginated list of all the incoming <a>TypedLinkSpecifier</a> information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
          }),
      )
      .exactOptional(),
    GetLinkAttributes: z
      .intersection(
        BatchGetLinkAttributesResponseSchema,
        z.any().meta({ description: 'The list of attributes to retrieve from the typed link.' }),
      )
      .exactOptional(),
    ListObjectParents: z
      .intersection(
        BatchListObjectParentsResponseSchema,
        z.any().meta({ description: 'The list of parent objects to retrieve.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>BatchRead</code> success response operation.',
  })

export type BatchReadSuccessfulResponse = z.infer<typeof BatchReadSuccessfulResponseSchema>

export const BatchReadExceptionTypeSchema = z.enum([
  'ValidationException',
  'InvalidArnException',
  'ResourceNotFoundException',
  'InvalidNextTokenException',
  'AccessDeniedException',
  'NotNodeException',
  'FacetValidationException',
  'CannotListParentOfRootException',
  'NotIndexException',
  'NotPolicyException',
  'DirectoryNotEnabledException',
  'LimitExceededException',
  'InternalServiceException',
])

export type BatchReadExceptionType = z.infer<typeof BatchReadExceptionTypeSchema>

export const ExceptionMessageSchema = z.string()

export type ExceptionMessage = z.infer<typeof ExceptionMessageSchema>

export const BatchReadExceptionSchema = z
  .object({
    Type: z
      .intersection(
        BatchReadExceptionTypeSchema,
        z
          .any()
          .meta({ description: 'A type of exception, such as <code>InvalidArnException</code>.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        ExceptionMessageSchema,
        z.any().meta({ description: 'An exception message that is associated with the failure.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The batch read exception structure, which contains the exception type and message.',
  })

export type BatchReadException = z.infer<typeof BatchReadExceptionSchema>

export const BatchReadOperationResponseSchema = z
  .object({
    SuccessfulResponse: z
      .intersection(
        BatchReadSuccessfulResponseSchema,
        z.any().meta({ description: 'Identifies which operation in a batch has succeeded.' }),
      )
      .exactOptional(),
    ExceptionResponse: z
      .intersection(
        BatchReadExceptionSchema,
        z.any().meta({ description: 'Identifies which operation in a batch has failed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>BatchRead</code> response operation.' })

export type BatchReadOperationResponse = z.infer<typeof BatchReadOperationResponseSchema>

export const BatchReadOperationResponseListSchema = z.array(BatchReadOperationResponseSchema)

export type BatchReadOperationResponseList = z.infer<typeof BatchReadOperationResponseListSchema>

export const BatchReadResponseSchema = z.object({
  Responses: z
    .intersection(
      BatchReadOperationResponseListSchema,
      z.any().meta({ description: 'A list of all the responses for each batch read.' }),
    )
    .exactOptional(),
})

export type BatchReadResponse = z.infer<typeof BatchReadResponseSchema>

export const NumberResultsSchema = z.int().min(1)

export type NumberResults = z.infer<typeof NumberResultsSchema>

export const BatchListObjectAttributesSchema = z
  .object({
    ObjectReference: z.intersection(
      ObjectReferenceSchema,
      z.any().meta({ description: 'Reference of the object whose attributes need to be listed.' }),
    ),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
    MaxResults: z
      .intersection(
        NumberResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          }),
      )
      .exactOptional(),
    FacetFilter: z
      .intersection(
        SchemaFacetSchema,
        z
          .any()
          .meta({
            description:
              'Used to filter the list of object attributes that are associated with a certain facet.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <a>ListObjectAttributes</a> operation.' })

export type BatchListObjectAttributes = z.infer<typeof BatchListObjectAttributesSchema>

export const BatchListObjectChildrenSchema = z
  .object({
    ObjectReference: z.intersection(
      ObjectReferenceSchema,
      z
        .any()
        .meta({ description: 'Reference of the object for which child objects are being listed.' }),
    ),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
    MaxResults: z
      .intersection(
        NumberResultsSchema,
        z
          .any()
          .meta({
            description:
              'Maximum number of items to be retrieved in a single call. This is an approximate number.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <a>ListObjectChildren</a> operation.' })

export type BatchListObjectChildren = z.infer<typeof BatchListObjectChildrenSchema>

export const BatchListAttachedIndicesSchema = z
  .object({
    TargetReference: z.intersection(
      ObjectReferenceSchema,
      z.any().meta({ description: 'A reference to the object that has indices attached.' }),
    ),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
    MaxResults: z
      .intersection(
        NumberResultsSchema,
        z.any().meta({ description: 'The maximum number of results to retrieve.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Lists indices attached to an object inside a <a>BatchRead</a> operation. For more information, see <a>ListAttachedIndices</a> and <a>BatchReadRequest$Operations</a>.',
  })

export type BatchListAttachedIndices = z.infer<typeof BatchListAttachedIndicesSchema>

export const BatchListObjectParentPathsSchema = z
  .object({
    ObjectReference: z.intersection(
      ObjectReferenceSchema,
      z
        .any()
        .meta({
          description: 'The reference that identifies the object whose attributes will be listed.',
        }),
    ),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
    MaxResults: z
      .intersection(
        NumberResultsSchema,
        z.any().meta({ description: 'The maximum number of results to retrieve.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Retrieves all available parent paths for any object type such as node, leaf node, policy node, and index node objects inside a <a>BatchRead</a> operation. For more information, see <a>ListObjectParentPaths</a> and <a>BatchReadRequest$Operations</a>.',
  })

export type BatchListObjectParentPaths = z.infer<typeof BatchListObjectParentPathsSchema>

export const BatchGetObjectInformationSchema = z
  .object({
    ObjectReference: z.intersection(
      ObjectReferenceSchema,
      z.any().meta({ description: 'A reference to the object.' }),
    ),
  })
  .meta({
    description:
      'Retrieves metadata about an object inside a <a>BatchRead</a> operation. For more information, see <a>GetObjectInformation</a> and <a>BatchReadRequest$Operations</a>.',
  })

export type BatchGetObjectInformation = z.infer<typeof BatchGetObjectInformationSchema>

export const AttributeNameListSchema = z.array(AttributeNameSchema)

export type AttributeNameList = z.infer<typeof AttributeNameListSchema>

export const BatchGetObjectAttributesSchema = z
  .object({
    ObjectReference: z.intersection(
      ObjectReferenceSchema,
      z
        .any()
        .meta({
          description: 'Reference that identifies the object whose attributes will be retrieved.',
        }),
    ),
    SchemaFacet: z.intersection(
      SchemaFacetSchema,
      z
        .any()
        .meta({
          description:
            'Identifier for the facet whose attributes will be retrieved. See <a>SchemaFacet</a> for details.',
        }),
    ),
    AttributeNames: z.intersection(
      AttributeNameListSchema,
      z.any().meta({ description: 'List of attribute names whose values will be retrieved.' }),
    ),
  })
  .meta({
    description:
      'Retrieves attributes within a facet that are associated with an object inside an <a>BatchRead</a> operation. For more information, see <a>GetObjectAttributes</a> and <a>BatchReadRequest$Operations</a>.',
  })

export type BatchGetObjectAttributes = z.infer<typeof BatchGetObjectAttributesSchema>

export const BatchListObjectParentsSchema = z
  .object({
    ObjectReference: ObjectReferenceSchema,
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
    MaxResults: z
      .intersection(
        NumberResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Lists parent objects that are associated with a given object in pagination fashion.',
  })

export type BatchListObjectParents = z.infer<typeof BatchListObjectParentsSchema>

export const BatchListObjectPoliciesSchema = z
  .object({
    ObjectReference: z.intersection(
      ObjectReferenceSchema,
      z
        .any()
        .meta({
          description: 'The reference that identifies the object whose attributes will be listed.',
        }),
    ),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
    MaxResults: z
      .intersection(
        NumberResultsSchema,
        z.any().meta({ description: 'The maximum number of results to retrieve.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns policies attached to an object in pagination fashion inside a <a>BatchRead</a> operation. For more information, see <a>ListObjectPolicies</a> and <a>BatchReadRequest$Operations</a>.',
  })

export type BatchListObjectPolicies = z.infer<typeof BatchListObjectPoliciesSchema>

export const BatchListPolicyAttachmentsSchema = z
  .object({
    PolicyReference: z.intersection(
      ObjectReferenceSchema,
      z.any().meta({ description: 'The reference that identifies the policy object.' }),
    ),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
    MaxResults: z
      .intersection(
        NumberResultsSchema,
        z.any().meta({ description: 'The maximum number of results to retrieve.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns all of the <code>ObjectIdentifiers</code> to which a given policy is attached inside a <a>BatchRead</a> operation. For more information, see <a>ListPolicyAttachments</a> and <a>BatchReadRequest$Operations</a>.',
  })

export type BatchListPolicyAttachments = z.infer<typeof BatchListPolicyAttachmentsSchema>

export const BatchLookupPolicySchema = z
  .object({
    ObjectReference: z.intersection(
      ObjectReferenceSchema,
      z
        .any()
        .meta({
          description: 'Reference that identifies the object whose policies will be looked up.',
        }),
    ),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
    MaxResults: z
      .intersection(
        NumberResultsSchema,
        z.any().meta({ description: 'The maximum number of results to retrieve.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Lists all policies from the root of the Directory to the object specified inside a <a>BatchRead</a> operation. For more information, see <a>LookupPolicy</a> and <a>BatchReadRequest$Operations</a>.',
  })

export type BatchLookupPolicy = z.infer<typeof BatchLookupPolicySchema>

export const RangeModeSchema = z.enum([
  'FIRST',
  'LAST',
  'LAST_BEFORE_MISSING_VALUES',
  'INCLUSIVE',
  'EXCLUSIVE',
])

export type RangeMode = z.infer<typeof RangeModeSchema>

export const TypedAttributeValueRangeSchema = z
  .object({
    StartMode: z.intersection(
      RangeModeSchema,
      z.any().meta({ description: 'The inclusive or exclusive range start.' }),
    ),
    StartValue: z
      .intersection(
        TypedAttributeValueSchema,
        z.any().meta({ description: 'The value to start the range at.' }),
      )
      .exactOptional(),
    EndMode: z.intersection(
      RangeModeSchema,
      z.any().meta({ description: 'The inclusive or exclusive range end.' }),
    ),
    EndValue: z
      .intersection(
        TypedAttributeValueSchema,
        z.any().meta({ description: 'The attribute value to terminate the range at.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A range of attribute values. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_range_filters.html">Range Filters</a>.',
  })

export type TypedAttributeValueRange = z.infer<typeof TypedAttributeValueRangeSchema>

export const ObjectAttributeRangeSchema = z
  .object({
    AttributeKey: z
      .intersection(
        AttributeKeySchema,
        z.any().meta({ description: 'The key of the attribute that the attribute range covers.' }),
      )
      .exactOptional(),
    Range: z
      .intersection(
        TypedAttributeValueRangeSchema,
        z.any().meta({ description: 'The range of attribute values being selected.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A range of attributes.' })

export type ObjectAttributeRange = z.infer<typeof ObjectAttributeRangeSchema>

export const ObjectAttributeRangeListSchema = z.array(ObjectAttributeRangeSchema)

export type ObjectAttributeRangeList = z.infer<typeof ObjectAttributeRangeListSchema>

export const BatchListIndexSchema = z
  .object({
    RangesOnIndexedValues: z
      .intersection(
        ObjectAttributeRangeListSchema,
        z
          .any()
          .meta({ description: 'Specifies the ranges of indexed values that you want to query.' }),
      )
      .exactOptional(),
    IndexReference: z.intersection(
      ObjectReferenceSchema,
      z.any().meta({ description: 'The reference to the index to list.' }),
    ),
    MaxResults: z
      .intersection(
        NumberResultsSchema,
        z.any().meta({ description: 'The maximum number of results to retrieve.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Lists objects attached to the specified index inside a <a>BatchRead</a> operation. For more information, see <a>ListIndex</a> and <a>BatchReadRequest$Operations</a>.',
  })

export type BatchListIndex = z.infer<typeof BatchListIndexSchema>

export const TypedLinkAttributeRangeSchema = z
  .object({
    AttributeName: z
      .intersection(
        AttributeNameSchema,
        z.any().meta({ description: 'The unique name of the typed link attribute.' }),
      )
      .exactOptional(),
    Range: z.intersection(
      TypedAttributeValueRangeSchema,
      z.any().meta({ description: 'The range of attribute values that are being selected.' }),
    ),
  })
  .meta({ description: 'Identifies the range of attributes that are used by a specified filter.' })

export type TypedLinkAttributeRange = z.infer<typeof TypedLinkAttributeRangeSchema>

export const TypedLinkAttributeRangeListSchema = z.array(TypedLinkAttributeRangeSchema)

export type TypedLinkAttributeRangeList = z.infer<typeof TypedLinkAttributeRangeListSchema>

export const BatchListOutgoingTypedLinksSchema = z
  .object({
    ObjectReference: z.intersection(
      ObjectReferenceSchema,
      z
        .any()
        .meta({
          description: 'The reference that identifies the object whose attributes will be listed.',
        }),
    ),
    FilterAttributeRanges: z
      .intersection(
        TypedLinkAttributeRangeListSchema,
        z
          .any()
          .meta({
            description:
              'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
          }),
      )
      .exactOptional(),
    FilterTypedLink: z
      .intersection(
        TypedLinkSchemaAndFacetNameSchema,
        z
          .any()
          .meta({
            description:
              'Filters are interpreted in the order of the attributes defined on the typed link facet, not the order they are supplied to any API calls.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
    MaxResults: z
      .intersection(
        NumberResultsSchema,
        z.any().meta({ description: 'The maximum number of results to retrieve.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns a paginated list of all the outgoing <a>TypedLinkSpecifier</a> information for an object inside a <a>BatchRead</a> operation. For more information, see <a>ListOutgoingTypedLinks</a> and <a>BatchReadRequest$Operations</a>.',
  })

export type BatchListOutgoingTypedLinks = z.infer<typeof BatchListOutgoingTypedLinksSchema>

export const BatchListIncomingTypedLinksSchema = z
  .object({
    ObjectReference: z.intersection(
      ObjectReferenceSchema,
      z
        .any()
        .meta({
          description: 'The reference that identifies the object whose attributes will be listed.',
        }),
    ),
    FilterAttributeRanges: z
      .intersection(
        TypedLinkAttributeRangeListSchema,
        z
          .any()
          .meta({
            description:
              'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
          }),
      )
      .exactOptional(),
    FilterTypedLink: z
      .intersection(
        TypedLinkSchemaAndFacetNameSchema,
        z
          .any()
          .meta({
            description:
              'Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
    MaxResults: z
      .intersection(
        NumberResultsSchema,
        z.any().meta({ description: 'The maximum number of results to retrieve.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns a paginated list of all the incoming <a>TypedLinkSpecifier</a> information for an object inside a <a>BatchRead</a> operation. For more information, see <a>ListIncomingTypedLinks</a> and <a>BatchReadRequest$Operations</a>.',
  })

export type BatchListIncomingTypedLinks = z.infer<typeof BatchListIncomingTypedLinksSchema>

export const BatchGetLinkAttributesSchema = z
  .object({
    TypedLinkSpecifier: z.intersection(
      TypedLinkSpecifierSchema,
      z.any().meta({ description: 'Allows a typed link specifier to be accepted as input.' }),
    ),
    AttributeNames: z.intersection(
      AttributeNameListSchema,
      z.any().meta({ description: 'A list of attribute names whose values will be retrieved.' }),
    ),
  })
  .meta({
    description:
      'Retrieves attributes that are associated with a typed link inside a <a>BatchRead</a> operation. For more information, see <a>GetLinkAttributes</a> and <a>BatchReadRequest$Operations</a>.',
  })

export type BatchGetLinkAttributes = z.infer<typeof BatchGetLinkAttributesSchema>

export const BatchReadOperationSchema = z
  .object({
    ListObjectAttributes: z
      .intersection(
        BatchListObjectAttributesSchema,
        z.any().meta({ description: 'Lists all attributes that are associated with an object.' }),
      )
      .exactOptional(),
    ListObjectChildren: z
      .intersection(
        BatchListObjectChildrenSchema,
        z
          .any()
          .meta({
            description:
              'Returns a paginated list of child objects that are associated with a given object.',
          }),
      )
      .exactOptional(),
    ListAttachedIndices: z
      .intersection(
        BatchListAttachedIndicesSchema,
        z.any().meta({ description: 'Lists indices attached to an object.' }),
      )
      .exactOptional(),
    ListObjectParentPaths: z
      .intersection(
        BatchListObjectParentPathsSchema,
        z
          .any()
          .meta({
            description:
              'Retrieves all available parent paths for any object type such as node, leaf node, policy node, and index node objects. For more information about objects, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directorystructure.html">Directory Structure</a>.',
          }),
      )
      .exactOptional(),
    GetObjectInformation: z
      .intersection(
        BatchGetObjectInformationSchema,
        z.any().meta({ description: 'Retrieves metadata about an object.' }),
      )
      .exactOptional(),
    GetObjectAttributes: z
      .intersection(
        BatchGetObjectAttributesSchema,
        z
          .any()
          .meta({
            description: 'Retrieves attributes within a facet that are associated with an object.',
          }),
      )
      .exactOptional(),
    ListObjectParents: z
      .intersection(
        BatchListObjectParentsSchema,
        z
          .any()
          .meta({
            description:
              'Lists parent objects that are associated with a given object in pagination fashion.',
          }),
      )
      .exactOptional(),
    ListObjectPolicies: z
      .intersection(
        BatchListObjectPoliciesSchema,
        z
          .any()
          .meta({ description: 'Returns policies attached to an object in pagination fashion.' }),
      )
      .exactOptional(),
    ListPolicyAttachments: z
      .intersection(
        BatchListPolicyAttachmentsSchema,
        z
          .any()
          .meta({
            description:
              'Returns all of the <code>ObjectIdentifiers</code> to which a given policy is attached.',
          }),
      )
      .exactOptional(),
    LookupPolicy: z
      .intersection(
        BatchLookupPolicySchema,
        z
          .any()
          .meta({
            description:
              'Lists all policies from the root of the <a>Directory</a> to the object specified. If there are no policies present, an empty list is returned. If policies are present, and if some objects don\'t have the policies attached, it returns the <code>ObjectIdentifier</code> for such objects. If policies are present, it returns <code>ObjectIdentifier</code>, <code>policyId</code>, and <code>policyType</code>. Paths that don\'t lead to the root from the target object are ignored. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
          }),
      )
      .exactOptional(),
    ListIndex: z
      .intersection(
        BatchListIndexSchema,
        z.any().meta({ description: 'Lists objects attached to the specified index.' }),
      )
      .exactOptional(),
    ListOutgoingTypedLinks: z
      .intersection(
        BatchListOutgoingTypedLinksSchema,
        z
          .any()
          .meta({
            description:
              'Returns a paginated list of all the outgoing <a>TypedLinkSpecifier</a> information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
          }),
      )
      .exactOptional(),
    ListIncomingTypedLinks: z
      .intersection(
        BatchListIncomingTypedLinksSchema,
        z
          .any()
          .meta({
            description:
              'Returns a paginated list of all the incoming <a>TypedLinkSpecifier</a> information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
          }),
      )
      .exactOptional(),
    GetLinkAttributes: z
      .intersection(
        BatchGetLinkAttributesSchema,
        z
          .any()
          .meta({ description: 'Retrieves attributes that are associated with a typed link.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>BatchRead</code> operation.' })

export type BatchReadOperation = z.infer<typeof BatchReadOperationSchema>

export const BatchCreateObjectResponseSchema = z
  .object({
    ObjectIdentifier: z
      .intersection(
        ObjectIdentifierSchema,
        z.any().meta({ description: 'The ID that is associated with the object.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <a>CreateObject</a> response operation.' })

export type BatchCreateObjectResponse = z.infer<typeof BatchCreateObjectResponseSchema>

export const BatchAttachObjectResponseSchema = z
  .object({
    attachedObjectIdentifier: z
      .intersection(
        ObjectIdentifierSchema,
        z
          .any()
          .meta({
            description: 'The <code>ObjectIdentifier</code> of the object that has been attached.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output batch <a>AttachObject</a> response operation.' })

export type BatchAttachObjectResponse = z.infer<typeof BatchAttachObjectResponseSchema>

export const BatchDetachObjectResponseSchema = z
  .object({
    detachedObjectIdentifier: z
      .intersection(
        ObjectIdentifierSchema,
        z.any().meta({ description: 'The <code>ObjectIdentifier</code> of the detached object.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <a>DetachObject</a> response operation.' })

export type BatchDetachObjectResponse = z.infer<typeof BatchDetachObjectResponseSchema>

export const BatchUpdateObjectAttributesResponseSchema = z
  .object({
    ObjectIdentifier: z
      .intersection(
        ObjectIdentifierSchema,
        z.any().meta({ description: 'ID that is associated with the object.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>BatchUpdate</code> response operation.' })

export type BatchUpdateObjectAttributesResponse = z.infer<
  typeof BatchUpdateObjectAttributesResponseSchema
>

export const BatchDeleteObjectResponseSchema = z
  .object({})
  .meta({ description: 'Represents the output of a <a>DeleteObject</a> response operation.' })

export type BatchDeleteObjectResponse = z.infer<typeof BatchDeleteObjectResponseSchema>

export const BatchAddFacetToObjectResponseSchema = z
  .object({})
  .meta({ description: 'The result of a batch add facet to object operation.' })

export type BatchAddFacetToObjectResponse = z.infer<typeof BatchAddFacetToObjectResponseSchema>

export const BatchRemoveFacetFromObjectResponseSchema = z
  .object({})
  .meta({ description: 'An empty result that represents success.' })

export type BatchRemoveFacetFromObjectResponse = z.infer<
  typeof BatchRemoveFacetFromObjectResponseSchema
>

export const BatchAttachPolicyResponseSchema = z
  .object({})
  .meta({ description: 'Represents the output of an <a>AttachPolicy</a> response operation.' })

export type BatchAttachPolicyResponse = z.infer<typeof BatchAttachPolicyResponseSchema>

export const BatchDetachPolicyResponseSchema = z
  .object({})
  .meta({ description: 'Represents the output of a <a>DetachPolicy</a> response operation.' })

export type BatchDetachPolicyResponse = z.infer<typeof BatchDetachPolicyResponseSchema>

export const BatchCreateIndexResponseSchema = z
  .object({
    ObjectIdentifier: z
      .intersection(
        ObjectIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ObjectIdentifier</code> of the index created by this operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <a>CreateIndex</a> response operation.' })

export type BatchCreateIndexResponse = z.infer<typeof BatchCreateIndexResponseSchema>

export const BatchAttachToIndexResponseSchema = z
  .object({
    AttachedObjectIdentifier: z
      .intersection(
        ObjectIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ObjectIdentifier</code> of the object that was attached to the index.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <a>AttachToIndex</a> response operation.' })

export type BatchAttachToIndexResponse = z.infer<typeof BatchAttachToIndexResponseSchema>

export const BatchDetachFromIndexResponseSchema = z
  .object({
    DetachedObjectIdentifier: z
      .intersection(
        ObjectIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ObjectIdentifier</code> of the object that was detached from the index.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <a>DetachFromIndex</a> response operation.' })

export type BatchDetachFromIndexResponse = z.infer<typeof BatchDetachFromIndexResponseSchema>

export const BatchAttachTypedLinkResponseSchema = z
  .object({
    TypedLinkSpecifier: z
      .intersection(
        TypedLinkSpecifierSchema,
        z.any().meta({ description: 'Returns a typed link specifier as output.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <a>AttachTypedLink</a> response operation.' })

export type BatchAttachTypedLinkResponse = z.infer<typeof BatchAttachTypedLinkResponseSchema>

export const BatchDetachTypedLinkResponseSchema = z
  .object({})
  .meta({ description: 'Represents the output of a <a>DetachTypedLink</a> response operation.' })

export type BatchDetachTypedLinkResponse = z.infer<typeof BatchDetachTypedLinkResponseSchema>

export const BatchUpdateLinkAttributesResponseSchema = z
  .object({})
  .meta({
    description: 'Represents the output of a <a>UpdateLinkAttributes</a> response operation.',
  })

export type BatchUpdateLinkAttributesResponse = z.infer<
  typeof BatchUpdateLinkAttributesResponseSchema
>

export const BatchWriteOperationResponseSchema = z
  .object({
    CreateObject: z
      .intersection(
        BatchCreateObjectResponseSchema,
        z.any().meta({ description: 'Creates an object in a <a>Directory</a>.' }),
      )
      .exactOptional(),
    AttachObject: z
      .intersection(
        BatchAttachObjectResponseSchema,
        z.any().meta({ description: 'Attaches an object to a <a>Directory</a>.' }),
      )
      .exactOptional(),
    DetachObject: z
      .intersection(
        BatchDetachObjectResponseSchema,
        z.any().meta({ description: 'Detaches an object from a <a>Directory</a>.' }),
      )
      .exactOptional(),
    UpdateObjectAttributes: z
      .intersection(
        BatchUpdateObjectAttributesResponseSchema,
        z.any().meta({ description: 'Updates a given object’s attributes.' }),
      )
      .exactOptional(),
    DeleteObject: z
      .intersection(
        BatchDeleteObjectResponseSchema,
        z.any().meta({ description: 'Deletes an object in a <a>Directory</a>.' }),
      )
      .exactOptional(),
    AddFacetToObject: z
      .intersection(
        BatchAddFacetToObjectResponseSchema,
        z.any().meta({ description: 'The result of an add facet to object batch operation.' }),
      )
      .exactOptional(),
    RemoveFacetFromObject: z
      .intersection(
        BatchRemoveFacetFromObjectResponseSchema,
        z.any().meta({ description: 'The result of a batch remove facet from object operation.' }),
      )
      .exactOptional(),
    AttachPolicy: z
      .intersection(
        BatchAttachPolicyResponseSchema,
        z
          .any()
          .meta({
            description:
              'Attaches a policy object to a regular object. An object can have a limited number of attached policies.',
          }),
      )
      .exactOptional(),
    DetachPolicy: z
      .intersection(
        BatchDetachPolicyResponseSchema,
        z.any().meta({ description: 'Detaches a policy from a <a>Directory</a>.' }),
      )
      .exactOptional(),
    CreateIndex: z
      .intersection(
        BatchCreateIndexResponseSchema,
        z
          .any()
          .meta({
            description:
              'Creates an index object. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/indexing_search.htm">Indexing and search</a> for more information.',
          }),
      )
      .exactOptional(),
    AttachToIndex: z
      .intersection(
        BatchAttachToIndexResponseSchema,
        z.any().meta({ description: 'Attaches the specified object to the specified index.' }),
      )
      .exactOptional(),
    DetachFromIndex: z
      .intersection(
        BatchDetachFromIndexResponseSchema,
        z.any().meta({ description: 'Detaches the specified object from the specified index.' }),
      )
      .exactOptional(),
    AttachTypedLink: z
      .intersection(
        BatchAttachTypedLinkResponseSchema,
        z
          .any()
          .meta({
            description:
              'Attaches a typed link to a specified source and target object. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
          }),
      )
      .exactOptional(),
    DetachTypedLink: z
      .intersection(
        BatchDetachTypedLinkResponseSchema,
        z
          .any()
          .meta({
            description:
              'Detaches a typed link from a specified source and target object. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
          }),
      )
      .exactOptional(),
    UpdateLinkAttributes: z
      .intersection(
        BatchUpdateLinkAttributesResponseSchema,
        z
          .any()
          .meta({
            description: 'Represents the output of a <code>BatchWrite</code> response operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>BatchWrite</code> response operation.' })

export type BatchWriteOperationResponse = z.infer<typeof BatchWriteOperationResponseSchema>

export const BatchWriteOperationResponseListSchema = z.array(BatchWriteOperationResponseSchema)

export type BatchWriteOperationResponseList = z.infer<typeof BatchWriteOperationResponseListSchema>

export const BatchWriteResponseSchema = z.object({
  Responses: z
    .intersection(
      BatchWriteOperationResponseListSchema,
      z.any().meta({ description: 'A list of all the responses for each batch write.' }),
    )
    .exactOptional(),
})

export type BatchWriteResponse = z.infer<typeof BatchWriteResponseSchema>

export const BatchReferenceNameSchema = z.string()

export type BatchReferenceName = z.infer<typeof BatchReferenceNameSchema>

export const BatchCreateObjectSchema = z
  .object({
    SchemaFacet: z.intersection(
      SchemaFacetListSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>FacetArns</code> that will be associated with the object. For more information, see <a>arns</a>.',
        }),
    ),
    ObjectAttributeList: z.intersection(
      AttributeKeyAndValueListSchema,
      z
        .any()
        .meta({
          description:
            'An attribute map, which contains an attribute ARN as the key and attribute value as the map value.',
        }),
    ),
    ParentReference: z
      .intersection(
        ObjectReferenceSchema,
        z
          .any()
          .meta({
            description:
              'If specified, the parent reference to which this object will be attached.',
          }),
      )
      .exactOptional(),
    LinkName: z
      .intersection(LinkNameSchema, z.any().meta({ description: 'The name of the link.' }))
      .exactOptional(),
    BatchReferenceName: z
      .intersection(
        BatchReferenceNameSchema,
        z
          .any()
          .meta({
            description:
              'The batch reference name. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/transaction_support.html">Transaction Support</a> for more information.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <a>CreateObject</a> operation.' })

export type BatchCreateObject = z.infer<typeof BatchCreateObjectSchema>

export const BatchAttachObjectSchema = z
  .object({
    ParentReference: z.intersection(
      ObjectReferenceSchema,
      z.any().meta({ description: 'The parent object reference.' }),
    ),
    ChildReference: z.intersection(
      ObjectReferenceSchema,
      z
        .any()
        .meta({ description: 'The child object reference that is to be attached to the object.' }),
    ),
    LinkName: z.intersection(
      LinkNameSchema,
      z.any().meta({ description: 'The name of the link.' }),
    ),
  })
  .meta({ description: 'Represents the output of an <a>AttachObject</a> operation.' })

export type BatchAttachObject = z.infer<typeof BatchAttachObjectSchema>

export const BatchDetachObjectSchema = z
  .object({
    ParentReference: z.intersection(
      ObjectReferenceSchema,
      z
        .any()
        .meta({
          description:
            'Parent reference from which the object with the specified link name is detached.',
        }),
    ),
    LinkName: z.intersection(
      LinkNameSchema,
      z.any().meta({ description: 'The name of the link.' }),
    ),
    BatchReferenceName: z
      .intersection(
        BatchReferenceNameSchema,
        z
          .any()
          .meta({
            description:
              'The batch reference name. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/transaction_support.html">Transaction Support</a> for more information.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <a>DetachObject</a> operation.' })

export type BatchDetachObject = z.infer<typeof BatchDetachObjectSchema>

export const UpdateActionTypeSchema = z.enum(['CREATE_OR_UPDATE', 'DELETE'])

export type UpdateActionType = z.infer<typeof UpdateActionTypeSchema>

export const ObjectAttributeActionSchema = z
  .object({
    ObjectAttributeActionType: z
      .intersection(
        UpdateActionTypeSchema,
        z
          .any()
          .meta({
            description: 'A type that can be either <code>Update</code> or <code>Delete</code>.',
          }),
      )
      .exactOptional(),
    ObjectAttributeUpdateValue: z
      .intersection(
        TypedAttributeValueSchema,
        z.any().meta({ description: 'The value that you want to update to.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The action to take on the object attribute.' })

export type ObjectAttributeAction = z.infer<typeof ObjectAttributeActionSchema>

export const ObjectAttributeUpdateSchema = z
  .object({
    ObjectAttributeKey: z
      .intersection(
        AttributeKeySchema,
        z.any().meta({ description: 'The key of the attribute being updated.' }),
      )
      .exactOptional(),
    ObjectAttributeAction: z
      .intersection(
        ObjectAttributeActionSchema,
        z.any().meta({ description: 'The action to perform as part of the attribute update.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Structure that contains attribute update information.' })

export type ObjectAttributeUpdate = z.infer<typeof ObjectAttributeUpdateSchema>

export const ObjectAttributeUpdateListSchema = z.array(ObjectAttributeUpdateSchema)

export type ObjectAttributeUpdateList = z.infer<typeof ObjectAttributeUpdateListSchema>

export const BatchUpdateObjectAttributesSchema = z
  .object({
    ObjectReference: z.intersection(
      ObjectReferenceSchema,
      z.any().meta({ description: 'Reference that identifies the object.' }),
    ),
    AttributeUpdates: z.intersection(
      ObjectAttributeUpdateListSchema,
      z.any().meta({ description: 'Attributes update structure.' }),
    ),
  })
  .meta({ description: 'Represents the output of a <code>BatchUpdate</code> operation. ' })

export type BatchUpdateObjectAttributes = z.infer<typeof BatchUpdateObjectAttributesSchema>

export const BatchDeleteObjectSchema = z
  .object({
    ObjectReference: z.intersection(
      ObjectReferenceSchema,
      z.any().meta({ description: 'The reference that identifies the object.' }),
    ),
  })
  .meta({ description: 'Represents the output of a <a>DeleteObject</a> operation.' })

export type BatchDeleteObject = z.infer<typeof BatchDeleteObjectSchema>

export const BatchAddFacetToObjectSchema = z
  .object({
    SchemaFacet: z.intersection(
      SchemaFacetSchema,
      z.any().meta({ description: 'Represents the facet being added to the object.' }),
    ),
    ObjectAttributeList: z.intersection(
      AttributeKeyAndValueListSchema,
      z.any().meta({ description: 'The attributes to set on the object.' }),
    ),
    ObjectReference: z.intersection(
      ObjectReferenceSchema,
      z.any().meta({ description: 'A reference to the object being mutated.' }),
    ),
  })
  .meta({ description: 'Represents the output of a batch add facet to object operation.' })

export type BatchAddFacetToObject = z.infer<typeof BatchAddFacetToObjectSchema>

export const BatchRemoveFacetFromObjectSchema = z
  .object({
    SchemaFacet: z.intersection(
      SchemaFacetSchema,
      z.any().meta({ description: 'The facet to remove from the object.' }),
    ),
    ObjectReference: z.intersection(
      ObjectReferenceSchema,
      z.any().meta({ description: 'A reference to the object whose facet will be removed.' }),
    ),
  })
  .meta({ description: 'A batch operation to remove a facet from an object.' })

export type BatchRemoveFacetFromObject = z.infer<typeof BatchRemoveFacetFromObjectSchema>

export const BatchAttachPolicySchema = z
  .object({
    PolicyReference: z.intersection(
      ObjectReferenceSchema,
      z.any().meta({ description: 'The reference that is associated with the policy object.' }),
    ),
    ObjectReference: z.intersection(
      ObjectReferenceSchema,
      z
        .any()
        .meta({
          description:
            'The reference that identifies the object to which the policy will be attached.',
        }),
    ),
  })
  .meta({
    description:
      'Attaches a policy object to a regular object inside a <a>BatchRead</a> operation. For more information, see <a>AttachPolicy</a> and <a>BatchReadRequest$Operations</a>.',
  })

export type BatchAttachPolicy = z.infer<typeof BatchAttachPolicySchema>

export const BatchDetachPolicySchema = z
  .object({
    PolicyReference: z.intersection(
      ObjectReferenceSchema,
      z.any().meta({ description: 'Reference that identifies the policy object.' }),
    ),
    ObjectReference: z.intersection(
      ObjectReferenceSchema,
      z
        .any()
        .meta({
          description: 'Reference that identifies the object whose policy object will be detached.',
        }),
    ),
  })
  .meta({
    description:
      'Detaches the specified policy from the specified directory inside a <a>BatchWrite</a> operation. For more information, see <a>DetachPolicy</a> and <a>BatchWriteRequest$Operations</a>.',
  })

export type BatchDetachPolicy = z.infer<typeof BatchDetachPolicySchema>

export const AttributeKeyListSchema = z.array(AttributeKeySchema)

export type AttributeKeyList = z.infer<typeof AttributeKeyListSchema>

export const BoolSchema = z.boolean()

export type Bool = z.infer<typeof BoolSchema>

export const BatchCreateIndexSchema = z
  .object({
    OrderedIndexedAttributeList: z.intersection(
      AttributeKeyListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the attributes that should be indexed on. Currently only a single attribute is supported.',
        }),
    ),
    IsUnique: z.intersection(
      BoolSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the attribute that is being indexed has unique values or not.',
        }),
    ),
    ParentReference: z
      .intersection(
        ObjectReferenceSchema,
        z
          .any()
          .meta({
            description: 'A reference to the parent object that contains the index object.',
          }),
      )
      .exactOptional(),
    LinkName: z
      .intersection(
        LinkNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the link between the parent object and the index object.',
          }),
      )
      .exactOptional(),
    BatchReferenceName: z
      .intersection(
        BatchReferenceNameSchema,
        z
          .any()
          .meta({
            description:
              'The batch reference name. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/transaction_support.html">Transaction Support</a> for more information.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Creates an index object inside of a <a>BatchRead</a> operation. For more information, see <a>CreateIndex</a> and <a>BatchReadRequest$Operations</a>.',
  })

export type BatchCreateIndex = z.infer<typeof BatchCreateIndexSchema>

export const BatchAttachToIndexSchema = z
  .object({
    IndexReference: z.intersection(
      ObjectReferenceSchema,
      z
        .any()
        .meta({ description: 'A reference to the index that you are attaching the object to.' }),
    ),
    TargetReference: z.intersection(
      ObjectReferenceSchema,
      z
        .any()
        .meta({ description: 'A reference to the object that you are attaching to the index.' }),
    ),
  })
  .meta({
    description:
      'Attaches the specified object to the specified index inside a <a>BatchRead</a> operation. For more information, see <a>AttachToIndex</a> and <a>BatchReadRequest$Operations</a>.',
  })

export type BatchAttachToIndex = z.infer<typeof BatchAttachToIndexSchema>

export const BatchDetachFromIndexSchema = z
  .object({
    IndexReference: z.intersection(
      ObjectReferenceSchema,
      z.any().meta({ description: 'A reference to the index object.' }),
    ),
    TargetReference: z.intersection(
      ObjectReferenceSchema,
      z.any().meta({ description: 'A reference to the object being detached from the index.' }),
    ),
  })
  .meta({
    description:
      'Detaches the specified object from the specified index inside a <a>BatchRead</a> operation. For more information, see <a>DetachFromIndex</a> and <a>BatchReadRequest$Operations</a>.',
  })

export type BatchDetachFromIndex = z.infer<typeof BatchDetachFromIndexSchema>

export const BatchAttachTypedLinkSchema = z
  .object({
    SourceObjectReference: z.intersection(
      ObjectReferenceSchema,
      z
        .any()
        .meta({ description: 'Identifies the source object that the typed link will attach to.' }),
    ),
    TargetObjectReference: z.intersection(
      ObjectReferenceSchema,
      z
        .any()
        .meta({ description: 'Identifies the target object that the typed link will attach to.' }),
    ),
    TypedLinkFacet: z.intersection(
      TypedLinkSchemaAndFacetNameSchema,
      z
        .any()
        .meta({
          description: 'Identifies the typed link facet that is associated with the typed link.',
        }),
    ),
    Attributes: z.intersection(
      AttributeNameAndValueListSchema,
      z.any().meta({ description: 'A set of attributes that are associated with the typed link.' }),
    ),
  })
  .meta({
    description:
      'Attaches a typed link to a specified source and target object inside a <a>BatchRead</a> operation. For more information, see <a>AttachTypedLink</a> and <a>BatchReadRequest$Operations</a>.',
  })

export type BatchAttachTypedLink = z.infer<typeof BatchAttachTypedLinkSchema>

export const BatchDetachTypedLinkSchema = z
  .object({
    TypedLinkSpecifier: z.intersection(
      TypedLinkSpecifierSchema,
      z.any().meta({ description: 'Used to accept a typed link specifier as input.' }),
    ),
  })
  .meta({
    description:
      'Detaches a typed link from a specified source and target object inside a <a>BatchRead</a> operation. For more information, see <a>DetachTypedLink</a> and <a>BatchReadRequest$Operations</a>.',
  })

export type BatchDetachTypedLink = z.infer<typeof BatchDetachTypedLinkSchema>

export const LinkAttributeActionSchema = z
  .object({
    AttributeActionType: z
      .intersection(
        UpdateActionTypeSchema,
        z
          .any()
          .meta({
            description:
              'A type that can be either <code>UPDATE_OR_CREATE</code> or <code>DELETE</code>.',
          }),
      )
      .exactOptional(),
    AttributeUpdateValue: z
      .intersection(
        TypedAttributeValueSchema,
        z.any().meta({ description: 'The value that you want to update to.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The action to take on a typed link attribute value. Updates are only supported for attributes which don’t contribute to link identity.',
  })

export type LinkAttributeAction = z.infer<typeof LinkAttributeActionSchema>

export const LinkAttributeUpdateSchema = z
  .object({
    AttributeKey: z
      .intersection(
        AttributeKeySchema,
        z.any().meta({ description: 'The key of the attribute being updated.' }),
      )
      .exactOptional(),
    AttributeAction: z
      .intersection(
        LinkAttributeActionSchema,
        z.any().meta({ description: 'The action to perform as part of the attribute update.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Structure that contains attribute update information.' })

export type LinkAttributeUpdate = z.infer<typeof LinkAttributeUpdateSchema>

export const LinkAttributeUpdateListSchema = z.array(LinkAttributeUpdateSchema)

export type LinkAttributeUpdateList = z.infer<typeof LinkAttributeUpdateListSchema>

export const BatchUpdateLinkAttributesSchema = z
  .object({
    TypedLinkSpecifier: z.intersection(
      TypedLinkSpecifierSchema,
      z.any().meta({ description: 'Allows a typed link specifier to be accepted as input.' }),
    ),
    AttributeUpdates: z.intersection(
      LinkAttributeUpdateListSchema,
      z.any().meta({ description: 'The attributes update structure.' }),
    ),
  })
  .meta({
    description:
      'Updates a given typed link’s attributes inside a <a>BatchRead</a> operation. Attributes to be updated must not contribute to the typed link’s identity, as defined by its <code>IdentityAttributeOrder</code>. For more information, see <a>UpdateLinkAttributes</a> and <a>BatchReadRequest$Operations</a>.',
  })

export type BatchUpdateLinkAttributes = z.infer<typeof BatchUpdateLinkAttributesSchema>

export const BatchWriteOperationSchema = z
  .object({
    CreateObject: z
      .intersection(BatchCreateObjectSchema, z.any().meta({ description: 'Creates an object.' }))
      .exactOptional(),
    AttachObject: z
      .intersection(
        BatchAttachObjectSchema,
        z.any().meta({ description: 'Attaches an object to a <a>Directory</a>.' }),
      )
      .exactOptional(),
    DetachObject: z
      .intersection(
        BatchDetachObjectSchema,
        z.any().meta({ description: 'Detaches an object from a <a>Directory</a>.' }),
      )
      .exactOptional(),
    UpdateObjectAttributes: z
      .intersection(
        BatchUpdateObjectAttributesSchema,
        z.any().meta({ description: "Updates a given object's attributes." }),
      )
      .exactOptional(),
    DeleteObject: z
      .intersection(
        BatchDeleteObjectSchema,
        z.any().meta({ description: 'Deletes an object in a <a>Directory</a>.' }),
      )
      .exactOptional(),
    AddFacetToObject: z
      .intersection(
        BatchAddFacetToObjectSchema,
        z.any().meta({ description: 'A batch operation that adds a facet to an object.' }),
      )
      .exactOptional(),
    RemoveFacetFromObject: z
      .intersection(
        BatchRemoveFacetFromObjectSchema,
        z.any().meta({ description: 'A batch operation that removes a facet from an object.' }),
      )
      .exactOptional(),
    AttachPolicy: z
      .intersection(
        BatchAttachPolicySchema,
        z
          .any()
          .meta({
            description:
              'Attaches a policy object to a regular object. An object can have a limited number of attached policies.',
          }),
      )
      .exactOptional(),
    DetachPolicy: z
      .intersection(
        BatchDetachPolicySchema,
        z.any().meta({ description: 'Detaches a policy from a <a>Directory</a>.' }),
      )
      .exactOptional(),
    CreateIndex: z
      .intersection(
        BatchCreateIndexSchema,
        z
          .any()
          .meta({
            description:
              'Creates an index object. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/indexing_search.htm">Indexing and search</a> for more information.',
          }),
      )
      .exactOptional(),
    AttachToIndex: z
      .intersection(
        BatchAttachToIndexSchema,
        z.any().meta({ description: 'Attaches the specified object to the specified index.' }),
      )
      .exactOptional(),
    DetachFromIndex: z
      .intersection(
        BatchDetachFromIndexSchema,
        z.any().meta({ description: 'Detaches the specified object from the specified index.' }),
      )
      .exactOptional(),
    AttachTypedLink: z
      .intersection(
        BatchAttachTypedLinkSchema,
        z
          .any()
          .meta({
            description:
              'Attaches a typed link to a specified source and target object. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
          }),
      )
      .exactOptional(),
    DetachTypedLink: z
      .intersection(
        BatchDetachTypedLinkSchema,
        z
          .any()
          .meta({
            description:
              'Detaches a typed link from a specified source and target object. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
          }),
      )
      .exactOptional(),
    UpdateLinkAttributes: z
      .intersection(
        BatchUpdateLinkAttributesSchema,
        z.any().meta({ description: "Updates a given object's attributes." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a <code>BatchWrite</code> operation. ' })

export type BatchWriteOperation = z.infer<typeof BatchWriteOperationSchema>

export const BatchWriteExceptionSchema = z.any()

export type BatchWriteException = z.infer<typeof BatchWriteExceptionSchema>

export const DirectoryArnSchema = z.string()

export type DirectoryArn = z.infer<typeof DirectoryArnSchema>

export const DirectoryNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9._-]*$/)
  .min(1)
  .max(64)

export type DirectoryName = z.infer<typeof DirectoryNameSchema>

export const CreateDirectoryResponseSchema = z.object({
  DirectoryArn: z.intersection(
    DirectoryArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN that is associated with the <a>Directory</a>. For more information, see <a>arns</a>.',
      }),
  ),
  Name: z.intersection(
    DirectoryNameSchema,
    z.any().meta({ description: 'The name of the <a>Directory</a>.' }),
  ),
  ObjectIdentifier: z.intersection(
    ObjectIdentifierSchema,
    z.any().meta({ description: 'The root object node of the created directory.' }),
  ),
  AppliedSchemaArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the published schema in the <a>Directory</a>. Once a published schema is copied into the directory, it has its own ARN, which is referred to applied schema ARN. For more information, see <a>arns</a>.',
      }),
  ),
})

export type CreateDirectoryResponse = z.infer<typeof CreateDirectoryResponseSchema>

export const DirectoryAlreadyExistsExceptionSchema = z.any()

export type DirectoryAlreadyExistsException = z.infer<typeof DirectoryAlreadyExistsExceptionSchema>

export const CreateFacetResponseSchema = z.object({})

export type CreateFacetResponse = z.infer<typeof CreateFacetResponseSchema>

export const FacetAttributeTypeSchema = z.enum([
  'STRING',
  'BINARY',
  'BOOLEAN',
  'NUMBER',
  'DATETIME',
  'VARIANT',
])

export type FacetAttributeType = z.infer<typeof FacetAttributeTypeSchema>

export const RuleTypeSchema = z.enum([
  'BINARY_LENGTH',
  'NUMBER_COMPARISON',
  'STRING_FROM_SET',
  'STRING_LENGTH',
])

export type RuleType = z.infer<typeof RuleTypeSchema>

export const RuleParameterValueSchema = z.string()

export type RuleParameterValue = z.infer<typeof RuleParameterValueSchema>

export const RuleParameterMapSchema = z.record(z.string(), RuleParameterValueSchema)

export type RuleParameterMap = z.infer<typeof RuleParameterMapSchema>

export const RuleSchema = z
  .object({
    Type: z
      .intersection(
        RuleTypeSchema,
        z.any().meta({ description: 'The type of attribute validation rule.' }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        RuleParameterMapSchema,
        z
          .any()
          .meta({
            description: 'The minimum and maximum parameters that are associated with the rule.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains an Amazon Resource Name (ARN) and parameters that are associated with the rule.',
  })

export type Rule = z.infer<typeof RuleSchema>

export const RuleMapSchema = z.record(z.string(), RuleSchema)

export type RuleMap = z.infer<typeof RuleMapSchema>

export const FacetAttributeDefinitionSchema = z
  .object({
    Type: z.intersection(
      FacetAttributeTypeSchema,
      z.any().meta({ description: 'The type of the attribute.' }),
    ),
    DefaultValue: z
      .intersection(
        TypedAttributeValueSchema,
        z.any().meta({ description: 'The default value of the attribute (if configured).' }),
      )
      .exactOptional(),
    IsImmutable: z
      .intersection(
        BoolSchema,
        z.any().meta({ description: 'Whether the attribute is mutable or not.' }),
      )
      .exactOptional(),
    Rules: z
      .intersection(
        RuleMapSchema,
        z.any().meta({ description: 'Validation rules attached to the attribute definition.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A facet attribute definition. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
  })

export type FacetAttributeDefinition = z.infer<typeof FacetAttributeDefinitionSchema>

export const FacetAttributeReferenceSchema = z
  .object({
    TargetFacetName: z.intersection(
      FacetNameSchema,
      z
        .any()
        .meta({
          description:
            'The target facet name that is associated with the facet reference. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
        }),
    ),
    TargetAttributeName: z.intersection(
      AttributeNameSchema,
      z
        .any()
        .meta({
          description:
            'The target attribute name that is associated with the facet reference. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
        }),
    ),
  })
  .meta({
    description:
      'The facet attribute reference that specifies the attribute definition that contains the attribute facet name and attribute name.',
  })

export type FacetAttributeReference = z.infer<typeof FacetAttributeReferenceSchema>

export const RequiredAttributeBehaviorSchema = z.enum(['REQUIRED_ALWAYS', 'NOT_REQUIRED'])

export type RequiredAttributeBehavior = z.infer<typeof RequiredAttributeBehaviorSchema>

export const FacetAttributeSchema = z
  .object({
    Name: z.intersection(
      AttributeNameSchema,
      z.any().meta({ description: 'The name of the facet attribute.' }),
    ),
    AttributeDefinition: z
      .intersection(
        FacetAttributeDefinitionSchema,
        z
          .any()
          .meta({
            description:
              'A facet attribute consists of either a definition or a reference. This structure contains the attribute definition. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
          }),
      )
      .exactOptional(),
    AttributeReference: z
      .intersection(
        FacetAttributeReferenceSchema,
        z
          .any()
          .meta({
            description:
              'An attribute reference that is associated with the attribute. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
          }),
      )
      .exactOptional(),
    RequiredBehavior: z
      .intersection(
        RequiredAttributeBehaviorSchema,
        z.any().meta({ description: 'The required behavior of the <code>FacetAttribute</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An attribute that is associated with the <a>Facet</a>.' })

export type FacetAttribute = z.infer<typeof FacetAttributeSchema>

export const FacetAlreadyExistsExceptionSchema = z.any()

export type FacetAlreadyExistsException = z.infer<typeof FacetAlreadyExistsExceptionSchema>

export const InvalidRuleExceptionSchema = z.any()

export type InvalidRuleException = z.infer<typeof InvalidRuleExceptionSchema>

export const CreateIndexResponseSchema = z.object({
  ObjectIdentifier: z
    .intersection(
      ObjectIdentifierSchema,
      z
        .any()
        .meta({
          description: 'The <code>ObjectIdentifier</code> of the index created by this operation.',
        }),
    )
    .exactOptional(),
})

export type CreateIndexResponse = z.infer<typeof CreateIndexResponseSchema>

export const UnsupportedIndexTypeExceptionSchema = z.any()

export type UnsupportedIndexTypeException = z.infer<typeof UnsupportedIndexTypeExceptionSchema>

export const CreateObjectResponseSchema = z.object({
  ObjectIdentifier: z
    .intersection(
      ObjectIdentifierSchema,
      z.any().meta({ description: 'The identifier that is associated with the object.' }),
    )
    .exactOptional(),
})

export type CreateObjectResponse = z.infer<typeof CreateObjectResponseSchema>

export const CreateSchemaResponseSchema = z.object({
  SchemaArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
        }),
    )
    .exactOptional(),
})

export type CreateSchemaResponse = z.infer<typeof CreateSchemaResponseSchema>

export const CreateTypedLinkFacetResponseSchema = z.object({})

export type CreateTypedLinkFacetResponse = z.infer<typeof CreateTypedLinkFacetResponseSchema>

export const TypedLinkAttributeDefinitionSchema = z
  .object({
    Name: z.intersection(
      AttributeNameSchema,
      z.any().meta({ description: 'The unique name of the typed link attribute.' }),
    ),
    Type: z.intersection(
      FacetAttributeTypeSchema,
      z.any().meta({ description: 'The type of the attribute.' }),
    ),
    DefaultValue: z
      .intersection(
        TypedAttributeValueSchema,
        z.any().meta({ description: 'The default value of the attribute (if configured).' }),
      )
      .exactOptional(),
    IsImmutable: z
      .intersection(
        BoolSchema,
        z.any().meta({ description: 'Whether the attribute is mutable or not.' }),
      )
      .exactOptional(),
    Rules: z
      .intersection(
        RuleMapSchema,
        z
          .any()
          .meta({ description: 'Validation rules that are attached to the attribute definition.' }),
      )
      .exactOptional(),
    RequiredBehavior: z.intersection(
      RequiredAttributeBehaviorSchema,
      z
        .any()
        .meta({
          description: 'The required behavior of the <code>TypedLinkAttributeDefinition</code>.',
        }),
    ),
  })
  .meta({ description: 'A typed link attribute definition.' })

export type TypedLinkAttributeDefinition = z.infer<typeof TypedLinkAttributeDefinitionSchema>

export const TypedLinkAttributeDefinitionListSchema = z.array(TypedLinkAttributeDefinitionSchema)

export type TypedLinkAttributeDefinitionList = z.infer<
  typeof TypedLinkAttributeDefinitionListSchema
>

export const DeleteDirectoryResponseSchema = z.object({
  DirectoryArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the deleted directory.' }),
  ),
})

export type DeleteDirectoryResponse = z.infer<typeof DeleteDirectoryResponseSchema>

export const DirectoryNotDisabledExceptionSchema = z.any()

export type DirectoryNotDisabledException = z.infer<typeof DirectoryNotDisabledExceptionSchema>

export const DirectoryDeletedExceptionSchema = z.any()

export type DirectoryDeletedException = z.infer<typeof DirectoryDeletedExceptionSchema>

export const DeleteFacetResponseSchema = z.object({})

export type DeleteFacetResponse = z.infer<typeof DeleteFacetResponseSchema>

export const FacetNotFoundExceptionSchema = z.any()

export type FacetNotFoundException = z.infer<typeof FacetNotFoundExceptionSchema>

export const FacetInUseExceptionSchema = z.any()

export type FacetInUseException = z.infer<typeof FacetInUseExceptionSchema>

export const DeleteObjectResponseSchema = z.object({})

export type DeleteObjectResponse = z.infer<typeof DeleteObjectResponseSchema>

export const ObjectNotDetachedExceptionSchema = z.any()

export type ObjectNotDetachedException = z.infer<typeof ObjectNotDetachedExceptionSchema>

export const DeleteSchemaResponseSchema = z.object({
  SchemaArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The input ARN that is returned as part of the response. For more information, see <a>arns</a>.',
        }),
    )
    .exactOptional(),
})

export type DeleteSchemaResponse = z.infer<typeof DeleteSchemaResponseSchema>

export const StillContainsLinksExceptionSchema = z.any()

export type StillContainsLinksException = z.infer<typeof StillContainsLinksExceptionSchema>

export const DeleteTypedLinkFacetResponseSchema = z.object({})

export type DeleteTypedLinkFacetResponse = z.infer<typeof DeleteTypedLinkFacetResponseSchema>

export const DetachFromIndexResponseSchema = z.object({
  DetachedObjectIdentifier: z
    .intersection(
      ObjectIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ObjectIdentifier</code> of the object that was detached from the index.',
        }),
    )
    .exactOptional(),
})

export type DetachFromIndexResponse = z.infer<typeof DetachFromIndexResponseSchema>

export const ObjectAlreadyDetachedExceptionSchema = z.any()

export type ObjectAlreadyDetachedException = z.infer<typeof ObjectAlreadyDetachedExceptionSchema>

export const DetachObjectResponseSchema = z.object({
  DetachedObjectIdentifier: z
    .intersection(
      ObjectIdentifierSchema,
      z
        .any()
        .meta({
          description: 'The <code>ObjectIdentifier</code> that was detached from the object.',
        }),
    )
    .exactOptional(),
})

export type DetachObjectResponse = z.infer<typeof DetachObjectResponseSchema>

export const NotNodeExceptionSchema = z.any()

export type NotNodeException = z.infer<typeof NotNodeExceptionSchema>

export const DetachPolicyResponseSchema = z.object({})

export type DetachPolicyResponse = z.infer<typeof DetachPolicyResponseSchema>

export const DisableDirectoryResponseSchema = z.object({
  DirectoryArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the directory that has been disabled.' }),
  ),
})

export type DisableDirectoryResponse = z.infer<typeof DisableDirectoryResponseSchema>

export const EnableDirectoryResponseSchema = z.object({
  DirectoryArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the enabled directory.' }),
  ),
})

export type EnableDirectoryResponse = z.infer<typeof EnableDirectoryResponseSchema>

export const GetAppliedSchemaVersionResponseSchema = z.object({
  AppliedSchemaArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'Current applied schema ARN, including the minor version in use if one was provided.',
        }),
    )
    .exactOptional(),
})

export type GetAppliedSchemaVersionResponse = z.infer<typeof GetAppliedSchemaVersionResponseSchema>

export const DirectoryStateSchema = z.enum(['ENABLED', 'DISABLED', 'DELETED'])

export type DirectoryState = z.infer<typeof DirectoryStateSchema>

export const DateSchema = z.iso.datetime({ offset: true })

export type Date = z.infer<typeof DateSchema>

export const DirectorySchema = z
  .object({
    Name: z
      .intersection(
        DirectoryNameSchema,
        z.any().meta({ description: 'The name of the directory.' }),
      )
      .exactOptional(),
    DirectoryArn: z
      .intersection(
        DirectoryArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that is associated with the directory. For more information, see <a>arns</a>.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        DirectoryStateSchema,
        z
          .any()
          .meta({
            description:
              'The state of the directory. Can be either <code>Enabled</code>, <code>Disabled</code>, or <code>Deleted</code>.',
          }),
      )
      .exactOptional(),
    CreationDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time when the directory was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Directory structure that includes the directory name and directory ARN.' })

export type Directory = z.infer<typeof DirectorySchema>

export const GetDirectoryResponseSchema = z.object({
  Directory: z.intersection(
    DirectorySchema,
    z.any().meta({ description: 'Metadata about the directory.' }),
  ),
})

export type GetDirectoryResponse = z.infer<typeof GetDirectoryResponseSchema>

export const ObjectTypeSchema = z.enum(['NODE', 'LEAF_NODE', 'POLICY', 'INDEX'])

export type ObjectType = z.infer<typeof ObjectTypeSchema>

export const FacetStyleSchema = z.enum(['STATIC', 'DYNAMIC'])

export type FacetStyle = z.infer<typeof FacetStyleSchema>

export const FacetSchema = z
  .object({
    Name: z
      .intersection(FacetNameSchema, z.any().meta({ description: 'The name of the <a>Facet</a>.' }))
      .exactOptional(),
    ObjectType: z
      .intersection(
        ObjectTypeSchema,
        z
          .any()
          .meta({
            description:
              'The object type that is associated with the facet. See <a>CreateFacetRequest$ObjectType</a> for more details.',
          }),
      )
      .exactOptional(),
    FacetStyle: z
      .intersection(
        FacetStyleSchema,
        z
          .any()
          .meta({
            description:
              'There are two different styles that you can define on any given facet, <code>Static</code> and <code>Dynamic</code>. For static facets, all attributes must be defined in the schema. For dynamic facets, attributes can be defined during data plane operations.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure that contains <code>Name</code>, <code>ARN</code>, <code>Attributes</code>, <code> <a>Rule</a>s</code>, and <code>ObjectTypes</code>. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_whatarefacets.html">Facets</a> for more information.',
  })

export type Facet = z.infer<typeof FacetSchema>

export const GetFacetResponseSchema = z.object({
  Facet: z
    .intersection(
      FacetSchema,
      z
        .any()
        .meta({ description: 'The <a>Facet</a> structure that is associated with the facet.' }),
    )
    .exactOptional(),
})

export type GetFacetResponse = z.infer<typeof GetFacetResponseSchema>

export const GetLinkAttributesResponseSchema = z.object({
  Attributes: z
    .intersection(
      AttributeKeyAndValueListSchema,
      z.any().meta({ description: 'The attributes that are associated with the typed link.' }),
    )
    .exactOptional(),
})

export type GetLinkAttributesResponse = z.infer<typeof GetLinkAttributesResponseSchema>

export const GetObjectAttributesResponseSchema = z.object({
  Attributes: z
    .intersection(
      AttributeKeyAndValueListSchema,
      z.any().meta({ description: 'The attributes that are associated with the object.' }),
    )
    .exactOptional(),
})

export type GetObjectAttributesResponse = z.infer<typeof GetObjectAttributesResponseSchema>

export const GetObjectInformationResponseSchema = z.object({
  SchemaFacets: z
    .intersection(
      SchemaFacetListSchema,
      z
        .any()
        .meta({
          description:
            'The facets attached to the specified object. Although the response does not include minor version information, the most recently applied minor version of each Facet is in effect. See <a>GetAppliedSchemaVersion</a> for details.',
        }),
    )
    .exactOptional(),
  ObjectIdentifier: z
    .intersection(
      ObjectIdentifierSchema,
      z.any().meta({ description: 'The <code>ObjectIdentifier</code> of the specified object.' }),
    )
    .exactOptional(),
})

export type GetObjectInformationResponse = z.infer<typeof GetObjectInformationResponseSchema>

export const SchemaNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9._-]*$/)
  .min(1)
  .max(32)

export type SchemaName = z.infer<typeof SchemaNameSchema>

export const SchemaJsonDocumentSchema = z.string()

export type SchemaJsonDocument = z.infer<typeof SchemaJsonDocumentSchema>

export const GetSchemaAsJsonResponseSchema = z.object({
  Name: z
    .intersection(
      SchemaNameSchema,
      z.any().meta({ description: 'The name of the retrieved schema.' }),
    )
    .exactOptional(),
  Document: z
    .intersection(
      SchemaJsonDocumentSchema,
      z.any().meta({ description: 'The JSON representation of the schema document.' }),
    )
    .exactOptional(),
})

export type GetSchemaAsJsonResponse = z.infer<typeof GetSchemaAsJsonResponseSchema>

export const GetTypedLinkFacetInformationResponseSchema = z.object({
  IdentityAttributeOrder: z
    .intersection(
      AttributeNameListSchema,
      z
        .any()
        .meta({
          description:
            'The order of identity attributes for the facet, from most significant to least significant. The ability to filter typed links considers the order that the attributes are defined on the typed link facet. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range. Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls. For more information about identity attributes, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
        }),
    )
    .exactOptional(),
})

export type GetTypedLinkFacetInformationResponse = z.infer<
  typeof GetTypedLinkFacetInformationResponseSchema
>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const ArnsSchema = z.array(ArnSchema)

export type Arns = z.infer<typeof ArnsSchema>

export const ListAppliedSchemaArnsResponseSchema = z.object({
  SchemaArns: z
    .intersection(
      ArnsSchema,
      z.any().meta({ description: 'The ARNs of schemas that are applied to the directory.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
})

export type ListAppliedSchemaArnsResponse = z.infer<typeof ListAppliedSchemaArnsResponseSchema>

export const ListAttachedIndicesResponseSchema = z.object({
  IndexAttachments: z
    .intersection(
      IndexAttachmentListSchema,
      z.any().meta({ description: 'The indices attached to the specified object.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
})

export type ListAttachedIndicesResponse = z.infer<typeof ListAttachedIndicesResponseSchema>

export const ListDevelopmentSchemaArnsResponseSchema = z.object({
  SchemaArns: z
    .intersection(
      ArnsSchema,
      z.any().meta({ description: 'The ARNs of retrieved development schemas.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
})

export type ListDevelopmentSchemaArnsResponse = z.infer<
  typeof ListDevelopmentSchemaArnsResponseSchema
>

export const DirectoryListSchema = z.array(DirectorySchema)

export type DirectoryList = z.infer<typeof DirectoryListSchema>

export const ListDirectoriesResponseSchema = z.object({
  Directories: z.intersection(
    DirectoryListSchema,
    z
      .any()
      .meta({
        description:
          'Lists all directories that are associated with your account in pagination fashion.',
      }),
  ),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
})

export type ListDirectoriesResponse = z.infer<typeof ListDirectoriesResponseSchema>

export const FacetAttributeListSchema = z.array(FacetAttributeSchema)

export type FacetAttributeList = z.infer<typeof FacetAttributeListSchema>

export const ListFacetAttributesResponseSchema = z.object({
  Attributes: z
    .intersection(
      FacetAttributeListSchema,
      z.any().meta({ description: 'The attributes attached to the facet.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
})

export type ListFacetAttributesResponse = z.infer<typeof ListFacetAttributesResponseSchema>

export const FacetNameListSchema = z.array(FacetNameSchema)

export type FacetNameList = z.infer<typeof FacetNameListSchema>

export const ListFacetNamesResponseSchema = z.object({
  FacetNames: z
    .intersection(
      FacetNameListSchema,
      z.any().meta({ description: 'The names of facets that exist within the schema.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
})

export type ListFacetNamesResponse = z.infer<typeof ListFacetNamesResponseSchema>

export const ListIncomingTypedLinksResponseSchema = z.object({
  LinkSpecifiers: z
    .intersection(
      TypedLinkSpecifierListSchema,
      z.any().meta({ description: 'Returns one or more typed link specifiers as output.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
})

export type ListIncomingTypedLinksResponse = z.infer<typeof ListIncomingTypedLinksResponseSchema>

export const ListIndexResponseSchema = z.object({
  IndexAttachments: z
    .intersection(
      IndexAttachmentListSchema,
      z.any().meta({ description: 'The objects and indexed values attached to the index.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
})

export type ListIndexResponse = z.infer<typeof ListIndexResponseSchema>

export const ListManagedSchemaArnsResponseSchema = z.object({
  SchemaArns: z
    .intersection(
      ArnsSchema,
      z.any().meta({ description: 'The ARNs for all AWS managed schemas.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
})

export type ListManagedSchemaArnsResponse = z.infer<typeof ListManagedSchemaArnsResponseSchema>

export const ListObjectAttributesResponseSchema = z.object({
  Attributes: z
    .intersection(
      AttributeKeyAndValueListSchema,
      z
        .any()
        .meta({
          description:
            'Attributes map that is associated with the object. <code>AttributeArn</code> is the key, and attribute value is the value.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
})

export type ListObjectAttributesResponse = z.infer<typeof ListObjectAttributesResponseSchema>

export const ListObjectChildrenResponseSchema = z.object({
  Children: z
    .intersection(
      LinkNameToObjectIdentifierMapSchema,
      z
        .any()
        .meta({
          description:
            'Children structure, which is a map with key as the <code>LinkName</code> and <code>ObjectIdentifier</code> as the value.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
})

export type ListObjectChildrenResponse = z.infer<typeof ListObjectChildrenResponseSchema>

export const ListObjectParentPathsResponseSchema = z.object({
  PathToObjectIdentifiersList: z
    .intersection(
      PathToObjectIdentifiersListSchema,
      z
        .any()
        .meta({
          description:
            'Returns the path to the <code>ObjectIdentifiers</code> that are associated with the directory.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
})

export type ListObjectParentPathsResponse = z.infer<typeof ListObjectParentPathsResponseSchema>

export const ObjectIdentifierToLinkNameMapSchema = z.record(z.string(), LinkNameSchema)

export type ObjectIdentifierToLinkNameMap = z.infer<typeof ObjectIdentifierToLinkNameMapSchema>

export const ListObjectParentsResponseSchema = z.object({
  Parents: z
    .intersection(
      ObjectIdentifierToLinkNameMapSchema,
      z
        .any()
        .meta({
          description:
            'The parent structure, which is a map with key as the <code>ObjectIdentifier</code> and LinkName as the value.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
  ParentLinks: z
    .intersection(
      ObjectIdentifierAndLinkNameListSchema,
      z.any().meta({ description: 'Returns a list of parent reference and LinkName Tuples.' }),
    )
    .exactOptional(),
})

export type ListObjectParentsResponse = z.infer<typeof ListObjectParentsResponseSchema>

export const CannotListParentOfRootExceptionSchema = z.any()

export type CannotListParentOfRootException = z.infer<typeof CannotListParentOfRootExceptionSchema>

export const ListObjectPoliciesResponseSchema = z.object({
  AttachedPolicyIds: z
    .intersection(
      ObjectIdentifierListSchema,
      z
        .any()
        .meta({
          description:
            'A list of policy <code>ObjectIdentifiers</code>, that are attached to the object.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
})

export type ListObjectPoliciesResponse = z.infer<typeof ListObjectPoliciesResponseSchema>

export const ListOutgoingTypedLinksResponseSchema = z.object({
  TypedLinkSpecifiers: z
    .intersection(
      TypedLinkSpecifierListSchema,
      z.any().meta({ description: 'Returns a typed link specifier as output.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
})

export type ListOutgoingTypedLinksResponse = z.infer<typeof ListOutgoingTypedLinksResponseSchema>

export const ListPolicyAttachmentsResponseSchema = z.object({
  ObjectIdentifiers: z
    .intersection(
      ObjectIdentifierListSchema,
      z
        .any()
        .meta({
          description: 'A list of <code>ObjectIdentifiers</code> to which the policy is attached.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
})

export type ListPolicyAttachmentsResponse = z.infer<typeof ListPolicyAttachmentsResponseSchema>

export const ListPublishedSchemaArnsResponseSchema = z.object({
  SchemaArns: z
    .intersection(ArnsSchema, z.any().meta({ description: 'The ARNs of published schemas.' }))
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
})

export type ListPublishedSchemaArnsResponse = z.infer<typeof ListPublishedSchemaArnsResponseSchema>

export const TagKeySchema = z.string()

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string()

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z
      .intersection(
        TagKeySchema,
        z.any().meta({ description: 'The key that is associated with the tag.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        TagValueSchema,
        z.any().meta({ description: 'The value that is associated with the tag.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The tag structure that contains a tag key and value.' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description: 'A list of tag key value pairs that are associated with the response.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const InvalidTaggingRequestExceptionSchema = z.any()

export type InvalidTaggingRequestException = z.infer<typeof InvalidTaggingRequestExceptionSchema>

export const ListTypedLinkFacetAttributesResponseSchema = z.object({
  Attributes: z
    .intersection(
      TypedLinkAttributeDefinitionListSchema,
      z.any().meta({ description: 'An ordered set of attributes associate with the typed link.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
})

export type ListTypedLinkFacetAttributesResponse = z.infer<
  typeof ListTypedLinkFacetAttributesResponseSchema
>

export const TypedLinkNameListSchema = z.array(TypedLinkNameSchema)

export type TypedLinkNameList = z.infer<typeof TypedLinkNameListSchema>

export const ListTypedLinkFacetNamesResponseSchema = z.object({
  FacetNames: z
    .intersection(
      TypedLinkNameListSchema,
      z.any().meta({ description: 'The names of typed link facets that exist within the schema.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
})

export type ListTypedLinkFacetNamesResponse = z.infer<typeof ListTypedLinkFacetNamesResponseSchema>

export const LookupPolicyResponseSchema = z.object({
  PolicyToPathList: z
    .intersection(
      PolicyToPathListSchema,
      z
        .any()
        .meta({
          description:
            'Provides list of path to policies. Policies contain <code>PolicyId</code>, <code>ObjectIdentifier</code>, and <code>PolicyType</code>. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
})

export type LookupPolicyResponse = z.infer<typeof LookupPolicyResponseSchema>

export const PublishSchemaResponseSchema = z.object({
  PublishedSchemaArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN that is associated with the published schema. For more information, see <a>arns</a>.',
        }),
    )
    .exactOptional(),
})

export type PublishSchemaResponse = z.infer<typeof PublishSchemaResponseSchema>

export const SchemaAlreadyPublishedExceptionSchema = z.any()

export type SchemaAlreadyPublishedException = z.infer<typeof SchemaAlreadyPublishedExceptionSchema>

export const PutSchemaFromJsonResponseSchema = z.object({
  Arn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the schema to update.' }))
    .exactOptional(),
})

export type PutSchemaFromJsonResponse = z.infer<typeof PutSchemaFromJsonResponseSchema>

export const InvalidSchemaDocExceptionSchema = z.any()

export type InvalidSchemaDocException = z.infer<typeof InvalidSchemaDocExceptionSchema>

export const RemoveFacetFromObjectResponseSchema = z.object({})

export type RemoveFacetFromObjectResponse = z.infer<typeof RemoveFacetFromObjectResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const UpdateFacetResponseSchema = z.object({})

export type UpdateFacetResponse = z.infer<typeof UpdateFacetResponseSchema>

export const FacetAttributeUpdateSchema = z
  .object({
    Attribute: z
      .intersection(FacetAttributeSchema, z.any().meta({ description: 'The attribute to update.' }))
      .exactOptional(),
    Action: z
      .intersection(
        UpdateActionTypeSchema,
        z.any().meta({ description: 'The action to perform when updating the attribute.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure that contains information used to update an attribute.' })

export type FacetAttributeUpdate = z.infer<typeof FacetAttributeUpdateSchema>

export const InvalidFacetUpdateExceptionSchema = z.any()

export type InvalidFacetUpdateException = z.infer<typeof InvalidFacetUpdateExceptionSchema>

export const UpdateLinkAttributesResponseSchema = z.object({})

export type UpdateLinkAttributesResponse = z.infer<typeof UpdateLinkAttributesResponseSchema>

export const UpdateObjectAttributesResponseSchema = z.object({
  ObjectIdentifier: z
    .intersection(
      ObjectIdentifierSchema,
      z.any().meta({ description: 'The <code>ObjectIdentifier</code> of the updated object.' }),
    )
    .exactOptional(),
})

export type UpdateObjectAttributesResponse = z.infer<typeof UpdateObjectAttributesResponseSchema>

export const UpdateSchemaResponseSchema = z.object({
  SchemaArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN that is associated with the updated schema. For more information, see <a>arns</a>.',
        }),
    )
    .exactOptional(),
})

export type UpdateSchemaResponse = z.infer<typeof UpdateSchemaResponseSchema>

export const UpdateTypedLinkFacetResponseSchema = z.object({})

export type UpdateTypedLinkFacetResponse = z.infer<typeof UpdateTypedLinkFacetResponseSchema>

export const TypedLinkFacetAttributeUpdateSchema = z
  .object({
    Attribute: z.intersection(
      TypedLinkAttributeDefinitionSchema,
      z.any().meta({ description: 'The attribute to update.' }),
    ),
    Action: z.intersection(
      UpdateActionTypeSchema,
      z.any().meta({ description: 'The action to perform when updating the attribute.' }),
    ),
  })
  .meta({ description: 'A typed link facet attribute update.' })

export type TypedLinkFacetAttributeUpdate = z.infer<typeof TypedLinkFacetAttributeUpdateSchema>

export const UpgradeAppliedSchemaResponseSchema = z.object({
  UpgradedSchemaArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the upgraded schema that is returned as part of the response.',
        }),
    )
    .exactOptional(),
  DirectoryArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the directory that is returned as part of the response.',
        }),
    )
    .exactOptional(),
})

export type UpgradeAppliedSchemaResponse = z.infer<typeof UpgradeAppliedSchemaResponseSchema>

export const IncompatibleSchemaExceptionSchema = z.any()

export type IncompatibleSchemaException = z.infer<typeof IncompatibleSchemaExceptionSchema>

export const UpgradePublishedSchemaResponseSchema = z.object({
  UpgradedSchemaArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the upgraded schema that is returned as part of the response.',
        }),
    )
    .exactOptional(),
})

export type UpgradePublishedSchemaResponse = z.infer<typeof UpgradePublishedSchemaResponseSchema>

export const AddFacetToObjectRequestSchema = z.object({
  SchemaFacet: z.intersection(
    SchemaFacetSchema,
    z
      .any()
      .meta({
        description:
          'Identifiers for the facet that you are adding to the object. See <a>SchemaFacet</a> for details.',
      }),
  ),
  ObjectAttributeList: z
    .intersection(
      AttributeKeyAndValueListSchema,
      z.any().meta({ description: 'Attributes on the facet that you are adding to the object.' }),
    )
    .exactOptional(),
  ObjectReference: z.intersection(
    ObjectReferenceSchema,
    z
      .any()
      .meta({ description: 'A reference to the object you are adding the specified facet to.' }),
  ),
})

export type AddFacetToObjectRequest = z.infer<typeof AddFacetToObjectRequestSchema>

export const ApplySchemaRequestSchema = z.object({
  PublishedSchemaArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'Published schema Amazon Resource Name (ARN) that needs to be copied. For more information, see <a>arns</a>.',
      }),
  ),
})

export type ApplySchemaRequest = z.infer<typeof ApplySchemaRequestSchema>

export const AttachObjectRequestSchema = z.object({
  ParentReference: z.intersection(
    ObjectReferenceSchema,
    z.any().meta({ description: 'The parent object reference.' }),
  ),
  ChildReference: z.intersection(
    ObjectReferenceSchema,
    z.any().meta({ description: 'The child object reference to be attached to the object.' }),
  ),
  LinkName: z.intersection(
    LinkNameSchema,
    z
      .any()
      .meta({
        description: 'The link name with which the child object is attached to the parent.',
      }),
  ),
})

export type AttachObjectRequest = z.infer<typeof AttachObjectRequestSchema>

export const AttachPolicyRequestSchema = z.object({
  PolicyReference: z.intersection(
    ObjectReferenceSchema,
    z.any().meta({ description: 'The reference that is associated with the policy object.' }),
  ),
  ObjectReference: z.intersection(
    ObjectReferenceSchema,
    z
      .any()
      .meta({
        description:
          'The reference that identifies the object to which the policy will be attached.',
      }),
  ),
})

export type AttachPolicyRequest = z.infer<typeof AttachPolicyRequestSchema>

export const AttachToIndexRequestSchema = z.object({
  IndexReference: z.intersection(
    ObjectReferenceSchema,
    z.any().meta({ description: 'A reference to the index that you are attaching the object to.' }),
  ),
  TargetReference: z.intersection(
    ObjectReferenceSchema,
    z.any().meta({ description: 'A reference to the object that you are attaching to the index.' }),
  ),
})

export type AttachToIndexRequest = z.infer<typeof AttachToIndexRequestSchema>

export const AttachTypedLinkRequestSchema = z.object({
  SourceObjectReference: z.intersection(
    ObjectReferenceSchema,
    z
      .any()
      .meta({ description: 'Identifies the source object that the typed link will attach to.' }),
  ),
  TargetObjectReference: z.intersection(
    ObjectReferenceSchema,
    z
      .any()
      .meta({ description: 'Identifies the target object that the typed link will attach to.' }),
  ),
  TypedLinkFacet: z.intersection(
    TypedLinkSchemaAndFacetNameSchema,
    z
      .any()
      .meta({
        description: 'Identifies the typed link facet that is associated with the typed link.',
      }),
  ),
  Attributes: z.intersection(
    AttributeNameAndValueListSchema,
    z.any().meta({ description: 'A set of attributes that are associated with the typed link.' }),
  ),
})

export type AttachTypedLinkRequest = z.infer<typeof AttachTypedLinkRequestSchema>

export const BatchReadOperationListSchema = z.array(BatchReadOperationSchema)

export type BatchReadOperationList = z.infer<typeof BatchReadOperationListSchema>

export const ConsistencyLevelSchema = z.enum(['SERIALIZABLE', 'EVENTUAL'])

export type ConsistencyLevel = z.infer<typeof ConsistencyLevelSchema>

export const BatchReadRequestSchema = z.object({
  Operations: z.intersection(
    BatchReadOperationListSchema,
    z.any().meta({ description: 'A list of operations that are part of the batch.' }),
  ),
})

export type BatchReadRequest = z.infer<typeof BatchReadRequestSchema>

export const BatchWriteOperationListSchema = z.array(BatchWriteOperationSchema)

export type BatchWriteOperationList = z.infer<typeof BatchWriteOperationListSchema>

export const BatchWriteRequestSchema = z.object({
  Operations: z.intersection(
    BatchWriteOperationListSchema,
    z.any().meta({ description: 'A list of operations that are part of the batch.' }),
  ),
})

export type BatchWriteRequest = z.infer<typeof BatchWriteRequestSchema>

export const CreateDirectoryRequestSchema = z.object({
  Name: z.intersection(
    DirectoryNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the <a>Directory</a>. Should be unique per account, per region.',
      }),
  ),
})

export type CreateDirectoryRequest = z.infer<typeof CreateDirectoryRequestSchema>

export const CreateFacetRequestSchema = z.object({
  Name: z.intersection(
    FacetNameSchema,
    z
      .any()
      .meta({ description: 'The name of the <a>Facet</a>, which is unique for a given schema.' }),
  ),
  Attributes: z
    .intersection(
      FacetAttributeListSchema,
      z.any().meta({ description: 'The attributes that are associated with the <a>Facet</a>.' }),
    )
    .exactOptional(),
  ObjectType: z
    .intersection(
      ObjectTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether a given object created from this facet is of type node, leaf node, policy or index.</p> <ul> <li> <p>Node: Can have multiple children but one parent.</p> </li> </ul> <ul> <li> <p>Leaf node: Cannot have children but can have multiple parents.</p> </li> </ul> <ul> <li> <p>Policy: Allows you to store a policy document and policy type. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.</p> </li> </ul> <ul> <li> <p>Index: Can be created with the Index API.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  FacetStyle: z
    .intersection(
      FacetStyleSchema,
      z
        .any()
        .meta({
          description:
            'There are two different styles that you can define on any given facet, <code>Static</code> and <code>Dynamic</code>. For static facets, all attributes must be defined in the schema. For dynamic facets, attributes can be defined during data plane operations.',
        }),
    )
    .exactOptional(),
})

export type CreateFacetRequest = z.infer<typeof CreateFacetRequestSchema>

export const CreateIndexRequestSchema = z.object({
  OrderedIndexedAttributeList: z.intersection(
    AttributeKeyListSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the attributes that should be indexed on. Currently only a single attribute is supported.',
      }),
  ),
  IsUnique: z.intersection(
    BoolSchema,
    z
      .any()
      .meta({
        description:
          'Indicates whether the attribute that is being indexed has unique values or not.',
      }),
  ),
  ParentReference: z
    .intersection(
      ObjectReferenceSchema,
      z
        .any()
        .meta({ description: 'A reference to the parent object that contains the index object.' }),
    )
    .exactOptional(),
  LinkName: z
    .intersection(
      LinkNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the link between the parent object and the index object.',
        }),
    )
    .exactOptional(),
})

export type CreateIndexRequest = z.infer<typeof CreateIndexRequestSchema>

export const CreateObjectRequestSchema = z.object({
  SchemaFacets: z.intersection(
    SchemaFacetListSchema,
    z
      .any()
      .meta({
        description:
          'A list of schema facets to be associated with the object. Do not provide minor version components. See <a>SchemaFacet</a> for details.',
      }),
  ),
  ObjectAttributeList: z
    .intersection(
      AttributeKeyAndValueListSchema,
      z
        .any()
        .meta({
          description:
            'The attribute map whose attribute ARN contains the key and attribute value as the map value.',
        }),
    )
    .exactOptional(),
  ParentReference: z
    .intersection(
      ObjectReferenceSchema,
      z
        .any()
        .meta({
          description: 'If specified, the parent reference to which this object will be attached.',
        }),
    )
    .exactOptional(),
  LinkName: z
    .intersection(
      LinkNameSchema,
      z
        .any()
        .meta({ description: 'The name of link that is used to attach this object to a parent.' }),
    )
    .exactOptional(),
})

export type CreateObjectRequest = z.infer<typeof CreateObjectRequestSchema>

export const CreateSchemaRequestSchema = z.object({
  Name: z.intersection(
    SchemaNameSchema,
    z
      .any()
      .meta({
        description:
          'The name that is associated with the schema. This is unique to each account and in each region.',
      }),
  ),
})

export type CreateSchemaRequest = z.infer<typeof CreateSchemaRequestSchema>

export const TypedLinkFacetSchema = z
  .object({
    Name: z.intersection(
      TypedLinkNameSchema,
      z.any().meta({ description: 'The unique name of the typed link facet.' }),
    ),
    Attributes: z.intersection(
      TypedLinkAttributeDefinitionListSchema,
      z
        .any()
        .meta({
          description:
            'A set of key-value pairs associated with the typed link. Typed link attributes are used when you have data values that are related to the link itself, and not to one of the two objects being linked. Identity attributes also serve to distinguish the link from others of the same type between the same objects.',
        }),
    ),
    IdentityAttributeOrder: z.intersection(
      AttributeNameListSchema,
      z
        .any()
        .meta({
          description:
            'The set of attributes that distinguish links made from this facet from each other, in the order of significance. Listing typed links can filter on the values of these attributes. See <a>ListOutgoingTypedLinks</a> and <a>ListIncomingTypedLinks</a> for details.',
        }),
    ),
  })
  .meta({
    description:
      'Defines the typed links structure and its attributes. To create a typed link facet, use the <a>CreateTypedLinkFacet</a> API.',
  })

export type TypedLinkFacet = z.infer<typeof TypedLinkFacetSchema>

export const CreateTypedLinkFacetRequestSchema = z.object({
  Facet: z.intersection(
    TypedLinkFacetSchema,
    z
      .any()
      .meta({
        description: ' <a>Facet</a> structure that is associated with the typed link facet.',
      }),
  ),
})

export type CreateTypedLinkFacetRequest = z.infer<typeof CreateTypedLinkFacetRequestSchema>

export const DeleteDirectoryRequestSchema = z.object({})

export type DeleteDirectoryRequest = z.infer<typeof DeleteDirectoryRequestSchema>

export const DeleteFacetRequestSchema = z.object({
  Name: z.intersection(
    FacetNameSchema,
    z.any().meta({ description: 'The name of the facet to delete.' }),
  ),
})

export type DeleteFacetRequest = z.infer<typeof DeleteFacetRequestSchema>

export const DeleteObjectRequestSchema = z.object({
  ObjectReference: z.intersection(
    ObjectReferenceSchema,
    z.any().meta({ description: 'A reference that identifies the object.' }),
  ),
})

export type DeleteObjectRequest = z.infer<typeof DeleteObjectRequestSchema>

export const DeleteSchemaRequestSchema = z.object({})

export type DeleteSchemaRequest = z.infer<typeof DeleteSchemaRequestSchema>

export const DeleteTypedLinkFacetRequestSchema = z.object({
  Name: z.intersection(
    TypedLinkNameSchema,
    z.any().meta({ description: 'The unique name of the typed link facet.' }),
  ),
})

export type DeleteTypedLinkFacetRequest = z.infer<typeof DeleteTypedLinkFacetRequestSchema>

export const DetachFromIndexRequestSchema = z.object({
  IndexReference: z.intersection(
    ObjectReferenceSchema,
    z.any().meta({ description: 'A reference to the index object.' }),
  ),
  TargetReference: z.intersection(
    ObjectReferenceSchema,
    z.any().meta({ description: 'A reference to the object being detached from the index.' }),
  ),
})

export type DetachFromIndexRequest = z.infer<typeof DetachFromIndexRequestSchema>

export const DetachObjectRequestSchema = z.object({
  ParentReference: z.intersection(
    ObjectReferenceSchema,
    z
      .any()
      .meta({
        description:
          'The parent reference from which the object with the specified link name is detached.',
      }),
  ),
  LinkName: z.intersection(
    LinkNameSchema,
    z
      .any()
      .meta({ description: 'The link name associated with the object that needs to be detached.' }),
  ),
})

export type DetachObjectRequest = z.infer<typeof DetachObjectRequestSchema>

export const DetachPolicyRequestSchema = z.object({
  PolicyReference: z.intersection(
    ObjectReferenceSchema,
    z.any().meta({ description: 'Reference that identifies the policy object.' }),
  ),
  ObjectReference: z.intersection(
    ObjectReferenceSchema,
    z
      .any()
      .meta({
        description: 'Reference that identifies the object whose policy object will be detached.',
      }),
  ),
})

export type DetachPolicyRequest = z.infer<typeof DetachPolicyRequestSchema>

export const DetachTypedLinkRequestSchema = z.object({
  TypedLinkSpecifier: z.intersection(
    TypedLinkSpecifierSchema,
    z.any().meta({ description: 'Used to accept a typed link specifier as input.' }),
  ),
})

export type DetachTypedLinkRequest = z.infer<typeof DetachTypedLinkRequestSchema>

export const DisableDirectoryRequestSchema = z.object({})

export type DisableDirectoryRequest = z.infer<typeof DisableDirectoryRequestSchema>

export const EnableDirectoryRequestSchema = z.object({})

export type EnableDirectoryRequest = z.infer<typeof EnableDirectoryRequestSchema>

export const FacetAttributeUpdateListSchema = z.array(FacetAttributeUpdateSchema)

export type FacetAttributeUpdateList = z.infer<typeof FacetAttributeUpdateListSchema>

export const GetAppliedSchemaVersionRequestSchema = z.object({
  SchemaArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the applied schema.' }),
  ),
})

export type GetAppliedSchemaVersionRequest = z.infer<typeof GetAppliedSchemaVersionRequestSchema>

export const GetDirectoryRequestSchema = z.object({})

export type GetDirectoryRequest = z.infer<typeof GetDirectoryRequestSchema>

export const GetFacetRequestSchema = z.object({
  Name: z.intersection(
    FacetNameSchema,
    z.any().meta({ description: 'The name of the facet to retrieve.' }),
  ),
})

export type GetFacetRequest = z.infer<typeof GetFacetRequestSchema>

export const GetLinkAttributesRequestSchema = z.object({
  TypedLinkSpecifier: z.intersection(
    TypedLinkSpecifierSchema,
    z.any().meta({ description: 'Allows a typed link specifier to be accepted as input.' }),
  ),
  AttributeNames: z.intersection(
    AttributeNameListSchema,
    z.any().meta({ description: 'A list of attribute names whose values will be retrieved.' }),
  ),
  ConsistencyLevel: z
    .intersection(
      ConsistencyLevelSchema,
      z
        .any()
        .meta({
          description: 'The consistency level at which to retrieve the attributes on a typed link.',
        }),
    )
    .exactOptional(),
})

export type GetLinkAttributesRequest = z.infer<typeof GetLinkAttributesRequestSchema>

export const GetObjectAttributesRequestSchema = z.object({
  ObjectReference: z.intersection(
    ObjectReferenceSchema,
    z
      .any()
      .meta({
        description: 'Reference that identifies the object whose attributes will be retrieved.',
      }),
  ),
  SchemaFacet: z.intersection(
    SchemaFacetSchema,
    z
      .any()
      .meta({
        description:
          'Identifier for the facet whose attributes will be retrieved. See <a>SchemaFacet</a> for details.',
      }),
  ),
  AttributeNames: z.intersection(
    AttributeNameListSchema,
    z.any().meta({ description: 'List of attribute names whose values will be retrieved.' }),
  ),
})

export type GetObjectAttributesRequest = z.infer<typeof GetObjectAttributesRequestSchema>

export const GetObjectInformationRequestSchema = z.object({
  ObjectReference: z.intersection(
    ObjectReferenceSchema,
    z.any().meta({ description: 'A reference to the object.' }),
  ),
})

export type GetObjectInformationRequest = z.infer<typeof GetObjectInformationRequestSchema>

export const GetSchemaAsJsonRequestSchema = z.object({})

export type GetSchemaAsJsonRequest = z.infer<typeof GetSchemaAsJsonRequestSchema>

export const GetTypedLinkFacetInformationRequestSchema = z.object({
  Name: z.intersection(
    TypedLinkNameSchema,
    z.any().meta({ description: 'The unique name of the typed link facet.' }),
  ),
})

export type GetTypedLinkFacetInformationRequest = z.infer<
  typeof GetTypedLinkFacetInformationRequestSchema
>

export const ListAppliedSchemaArnsRequestSchema = z.object({
  DirectoryArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the directory you are listing.' }),
  ),
  SchemaArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The response for <code>ListAppliedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      NumberResultsSchema,
      z.any().meta({ description: 'The maximum number of results to retrieve.' }),
    )
    .exactOptional(),
})

export type ListAppliedSchemaArnsRequest = z.infer<typeof ListAppliedSchemaArnsRequestSchema>

export const ListAttachedIndicesRequestSchema = z.object({
  TargetReference: z.intersection(
    ObjectReferenceSchema,
    z.any().meta({ description: 'A reference to the object that has indices attached.' }),
  ),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      NumberResultsSchema,
      z.any().meta({ description: 'The maximum number of results to retrieve.' }),
    )
    .exactOptional(),
})

export type ListAttachedIndicesRequest = z.infer<typeof ListAttachedIndicesRequestSchema>

export const ListDevelopmentSchemaArnsRequestSchema = z.object({
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      NumberResultsSchema,
      z.any().meta({ description: 'The maximum number of results to retrieve.' }),
    )
    .exactOptional(),
})

export type ListDevelopmentSchemaArnsRequest = z.infer<
  typeof ListDevelopmentSchemaArnsRequestSchema
>

export const ListDirectoriesRequestSchema = z.object({
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      NumberResultsSchema,
      z.any().meta({ description: 'The maximum number of results to retrieve.' }),
    )
    .exactOptional(),
  state: z
    .intersection(
      DirectoryStateSchema,
      z
        .any()
        .meta({
          description:
            'The state of the directories in the list. Can be either Enabled, Disabled, or Deleted.',
        }),
    )
    .exactOptional(),
})

export type ListDirectoriesRequest = z.infer<typeof ListDirectoriesRequestSchema>

export const ListFacetAttributesRequestSchema = z.object({
  Name: z.intersection(
    FacetNameSchema,
    z.any().meta({ description: 'The name of the facet whose attributes will be retrieved.' }),
  ),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      NumberResultsSchema,
      z.any().meta({ description: 'The maximum number of results to retrieve.' }),
    )
    .exactOptional(),
})

export type ListFacetAttributesRequest = z.infer<typeof ListFacetAttributesRequestSchema>

export const ListFacetNamesRequestSchema = z.object({
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      NumberResultsSchema,
      z.any().meta({ description: 'The maximum number of results to retrieve.' }),
    )
    .exactOptional(),
})

export type ListFacetNamesRequest = z.infer<typeof ListFacetNamesRequestSchema>

export const ListIncomingTypedLinksRequestSchema = z.object({
  ObjectReference: z.intersection(
    ObjectReferenceSchema,
    z
      .any()
      .meta({
        description: 'Reference that identifies the object whose attributes will be listed.',
      }),
  ),
  FilterAttributeRanges: z
    .intersection(
      TypedLinkAttributeRangeListSchema,
      z
        .any()
        .meta({
          description:
            'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
        }),
    )
    .exactOptional(),
  FilterTypedLink: z
    .intersection(
      TypedLinkSchemaAndFacetNameSchema,
      z
        .any()
        .meta({
          description:
            'Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      NumberResultsSchema,
      z.any().meta({ description: 'The maximum number of results to retrieve.' }),
    )
    .exactOptional(),
  ConsistencyLevel: z
    .intersection(
      ConsistencyLevelSchema,
      z.any().meta({ description: 'The consistency level to execute the request at.' }),
    )
    .exactOptional(),
})

export type ListIncomingTypedLinksRequest = z.infer<typeof ListIncomingTypedLinksRequestSchema>

export const ListIndexRequestSchema = z.object({
  RangesOnIndexedValues: z
    .intersection(
      ObjectAttributeRangeListSchema,
      z
        .any()
        .meta({ description: 'Specifies the ranges of indexed values that you want to query.' }),
    )
    .exactOptional(),
  IndexReference: z.intersection(
    ObjectReferenceSchema,
    z.any().meta({ description: 'The reference to the index to list.' }),
  ),
  MaxResults: z
    .intersection(
      NumberResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of objects in a single page to retrieve from the index during a request. For more information, see <a href="http://docs.aws.amazon.com/clouddirectory/latest/developerguide/limits.html">Amazon Cloud Directory Limits</a>.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
})

export type ListIndexRequest = z.infer<typeof ListIndexRequestSchema>

export const ListManagedSchemaArnsRequestSchema = z.object({
  SchemaArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The response for ListManagedSchemaArns. When this parameter is used, all minor version ARNs for a major version are listed.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      NumberResultsSchema,
      z.any().meta({ description: 'The maximum number of results to retrieve.' }),
    )
    .exactOptional(),
})

export type ListManagedSchemaArnsRequest = z.infer<typeof ListManagedSchemaArnsRequestSchema>

export const ListObjectAttributesRequestSchema = z.object({
  ObjectReference: z.intersection(
    ObjectReferenceSchema,
    z
      .any()
      .meta({
        description: 'The reference that identifies the object whose attributes will be listed.',
      }),
  ),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      NumberResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        }),
    )
    .exactOptional(),
  FacetFilter: z
    .intersection(
      SchemaFacetSchema,
      z
        .any()
        .meta({
          description:
            'Used to filter the list of object attributes that are associated with a certain facet.',
        }),
    )
    .exactOptional(),
})

export type ListObjectAttributesRequest = z.infer<typeof ListObjectAttributesRequestSchema>

export const ListObjectChildrenRequestSchema = z.object({
  ObjectReference: z.intersection(
    ObjectReferenceSchema,
    z
      .any()
      .meta({
        description:
          'The reference that identifies the object for which child objects are being listed.',
      }),
  ),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      NumberResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        }),
    )
    .exactOptional(),
})

export type ListObjectChildrenRequest = z.infer<typeof ListObjectChildrenRequestSchema>

export const ListObjectParentPathsRequestSchema = z.object({
  ObjectReference: z.intersection(
    ObjectReferenceSchema,
    z
      .any()
      .meta({
        description: 'The reference that identifies the object whose parent paths are listed.',
      }),
  ),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      NumberResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        }),
    )
    .exactOptional(),
})

export type ListObjectParentPathsRequest = z.infer<typeof ListObjectParentPathsRequestSchema>

export const ListObjectParentsRequestSchema = z.object({
  ObjectReference: z.intersection(
    ObjectReferenceSchema,
    z
      .any()
      .meta({
        description:
          'The reference that identifies the object for which parent objects are being listed.',
      }),
  ),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      NumberResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        }),
    )
    .exactOptional(),
  IncludeAllLinksToEachParent: z
    .intersection(
      BoolSchema,
      z
        .any()
        .meta({
          description:
            'When set to True, returns all <a>ListObjectParentsResponse$ParentLinks</a>. There could be multiple links between a parent-child pair.',
        }),
    )
    .exactOptional(),
})

export type ListObjectParentsRequest = z.infer<typeof ListObjectParentsRequestSchema>

export const ListObjectPoliciesRequestSchema = z.object({
  ObjectReference: z.intersection(
    ObjectReferenceSchema,
    z
      .any()
      .meta({
        description: 'Reference that identifies the object for which policies will be listed.',
      }),
  ),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      NumberResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        }),
    )
    .exactOptional(),
})

export type ListObjectPoliciesRequest = z.infer<typeof ListObjectPoliciesRequestSchema>

export const ListOutgoingTypedLinksRequestSchema = z.object({
  ObjectReference: z.intersection(
    ObjectReferenceSchema,
    z
      .any()
      .meta({
        description: 'A reference that identifies the object whose attributes will be listed.',
      }),
  ),
  FilterAttributeRanges: z
    .intersection(
      TypedLinkAttributeRangeListSchema,
      z
        .any()
        .meta({
          description:
            'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
        }),
    )
    .exactOptional(),
  FilterTypedLink: z
    .intersection(
      TypedLinkSchemaAndFacetNameSchema,
      z
        .any()
        .meta({
          description:
            'Filters are interpreted in the order of the attributes defined on the typed link facet, not the order they are supplied to any API calls.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      NumberResultsSchema,
      z.any().meta({ description: 'The maximum number of results to retrieve.' }),
    )
    .exactOptional(),
  ConsistencyLevel: z
    .intersection(
      ConsistencyLevelSchema,
      z.any().meta({ description: 'The consistency level to execute the request at.' }),
    )
    .exactOptional(),
})

export type ListOutgoingTypedLinksRequest = z.infer<typeof ListOutgoingTypedLinksRequestSchema>

export const ListPolicyAttachmentsRequestSchema = z.object({
  PolicyReference: z.intersection(
    ObjectReferenceSchema,
    z.any().meta({ description: 'The reference that identifies the policy object.' }),
  ),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      NumberResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        }),
    )
    .exactOptional(),
})

export type ListPolicyAttachmentsRequest = z.infer<typeof ListPolicyAttachmentsRequestSchema>

export const ListPublishedSchemaArnsRequestSchema = z.object({
  SchemaArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The response for <code>ListPublishedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      NumberResultsSchema,
      z.any().meta({ description: 'The maximum number of results to retrieve.' }),
    )
    .exactOptional(),
})

export type ListPublishedSchemaArnsRequest = z.infer<typeof ListPublishedSchemaArnsRequestSchema>

export const TagsNumberResultsSchema = z.int().min(50)

export type TagsNumberResults = z.infer<typeof TagsNumberResultsSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token. This is for future use. Currently pagination is not supported for tagging.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      TagsNumberResultsSchema,
      z
        .any()
        .meta({
          description:
            'The <code>MaxResults</code> parameter sets the maximum number of results returned in a single page. This is for future use and is not supported currently.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListTypedLinkFacetAttributesRequestSchema = z.object({
  Name: z.intersection(
    TypedLinkNameSchema,
    z.any().meta({ description: 'The unique name of the typed link facet.' }),
  ),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      NumberResultsSchema,
      z.any().meta({ description: 'The maximum number of results to retrieve.' }),
    )
    .exactOptional(),
})

export type ListTypedLinkFacetAttributesRequest = z.infer<
  typeof ListTypedLinkFacetAttributesRequestSchema
>

export const ListTypedLinkFacetNamesRequestSchema = z.object({
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The pagination token.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      NumberResultsSchema,
      z.any().meta({ description: 'The maximum number of results to retrieve.' }),
    )
    .exactOptional(),
})

export type ListTypedLinkFacetNamesRequest = z.infer<typeof ListTypedLinkFacetNamesRequestSchema>

export const LookupPolicyRequestSchema = z.object({
  ObjectReference: z.intersection(
    ObjectReferenceSchema,
    z
      .any()
      .meta({
        description: 'Reference that identifies the object whose policies will be looked up.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token to request the next page of results.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      NumberResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        }),
    )
    .exactOptional(),
})

export type LookupPolicyRequest = z.infer<typeof LookupPolicyRequestSchema>

export const VersionSchema = z
  .string()
  .regex(/^[a-zA-Z0-9._-]*$/)
  .min(1)
  .max(10)

export type Version = z.infer<typeof VersionSchema>

export const PublishSchemaRequestSchema = z.object({
  Version: z.intersection(
    VersionSchema,
    z
      .any()
      .meta({
        description:
          'The major version under which the schema will be published. Schemas have both a major and minor version associated with them.',
      }),
  ),
  MinorVersion: z
    .intersection(
      VersionSchema,
      z
        .any()
        .meta({
          description:
            'The minor version under which the schema will be published. This parameter is recommended. Schemas have both a major and minor version associated with them.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      SchemaNameSchema,
      z
        .any()
        .meta({
          description:
            'The new name under which the schema will be published. If this is not provided, the development schema is considered.',
        }),
    )
    .exactOptional(),
})

export type PublishSchemaRequest = z.infer<typeof PublishSchemaRequestSchema>

export const PutSchemaFromJsonRequestSchema = z.object({
  Document: z.intersection(
    SchemaJsonDocumentSchema,
    z.any().meta({ description: 'The replacement JSON schema.' }),
  ),
})

export type PutSchemaFromJsonRequest = z.infer<typeof PutSchemaFromJsonRequestSchema>

export const RemoveFacetFromObjectRequestSchema = z.object({
  SchemaFacet: z.intersection(
    SchemaFacetSchema,
    z.any().meta({ description: 'The facet to remove. See <a>SchemaFacet</a> for details.' }),
  ),
  ObjectReference: z.intersection(
    ObjectReferenceSchema,
    z.any().meta({ description: 'A reference to the object to remove the facet from.' }),
  ),
})

export type RemoveFacetFromObjectRequest = z.infer<typeof RemoveFacetFromObjectRequestSchema>

export const RuleKeySchema = z
  .string()
  .regex(/^[a-zA-Z0-9._-]*$/)
  .min(1)
  .max(64)

export type RuleKey = z.infer<typeof RuleKeySchema>

export const RuleParameterKeySchema = z.string()

export type RuleParameterKey = z.infer<typeof RuleParameterKeySchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'A list of tag key-value pairs.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TypedLinkFacetAttributeUpdateListSchema = z.array(TypedLinkFacetAttributeUpdateSchema)

export type TypedLinkFacetAttributeUpdateList = z.infer<
  typeof TypedLinkFacetAttributeUpdateListSchema
>

export const UntagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'Keys of the tag that need to be removed from the resource.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateFacetRequestSchema = z.object({
  Name: z.intersection(FacetNameSchema, z.any().meta({ description: 'The name of the facet.' })),
  AttributeUpdates: z
    .intersection(
      FacetAttributeUpdateListSchema,
      z
        .any()
        .meta({
          description:
            'List of attributes that need to be updated in a given schema <a>Facet</a>. Each attribute is followed by <code>AttributeAction</code>, which specifies the type of update operation to perform. ',
        }),
    )
    .exactOptional(),
  ObjectType: z
    .intersection(
      ObjectTypeSchema,
      z
        .any()
        .meta({
          description:
            'The object type that is associated with the facet. See <a>CreateFacetRequest$ObjectType</a> for more details.',
        }),
    )
    .exactOptional(),
})

export type UpdateFacetRequest = z.infer<typeof UpdateFacetRequestSchema>

export const UpdateLinkAttributesRequestSchema = z.object({
  TypedLinkSpecifier: z.intersection(
    TypedLinkSpecifierSchema,
    z.any().meta({ description: 'Allows a typed link specifier to be accepted as input.' }),
  ),
  AttributeUpdates: z.intersection(
    LinkAttributeUpdateListSchema,
    z.any().meta({ description: 'The attributes update structure.' }),
  ),
})

export type UpdateLinkAttributesRequest = z.infer<typeof UpdateLinkAttributesRequestSchema>

export const UpdateObjectAttributesRequestSchema = z.object({
  ObjectReference: z.intersection(
    ObjectReferenceSchema,
    z.any().meta({ description: 'The reference that identifies the object.' }),
  ),
  AttributeUpdates: z.intersection(
    ObjectAttributeUpdateListSchema,
    z.any().meta({ description: 'The attributes update structure.' }),
  ),
})

export type UpdateObjectAttributesRequest = z.infer<typeof UpdateObjectAttributesRequestSchema>

export const UpdateSchemaRequestSchema = z.object({
  Name: z.intersection(SchemaNameSchema, z.any().meta({ description: 'The name of the schema.' })),
})

export type UpdateSchemaRequest = z.infer<typeof UpdateSchemaRequestSchema>

export const UpdateTypedLinkFacetRequestSchema = z.object({
  Name: z.intersection(
    TypedLinkNameSchema,
    z.any().meta({ description: 'The unique name of the typed link facet.' }),
  ),
  AttributeUpdates: z.intersection(
    TypedLinkFacetAttributeUpdateListSchema,
    z.any().meta({ description: 'Attributes update structure.' }),
  ),
  IdentityAttributeOrder: z.intersection(
    AttributeNameListSchema,
    z
      .any()
      .meta({
        description:
          'The order of identity attributes for the facet, from most significant to least significant. The ability to filter typed links considers the order that the attributes are defined on the typed link facet. When providing ranges to a typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range. Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls. For more information about identity attributes, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
      }),
  ),
})

export type UpdateTypedLinkFacetRequest = z.infer<typeof UpdateTypedLinkFacetRequestSchema>

export const UpgradeAppliedSchemaRequestSchema = z.object({
  PublishedSchemaArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The revision of the published schema to upgrade the directory to.' }),
  ),
  DirectoryArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The ARN for the directory to which the upgraded schema will be applied.',
      }),
  ),
  DryRun: z
    .intersection(
      BoolSchema,
      z
        .any()
        .meta({
          description:
            'Used for testing whether the major version schemas are backward compatible or not. If schema compatibility fails, an exception would be thrown else the call would succeed but no changes will be saved. This parameter is optional.',
        }),
    )
    .exactOptional(),
})

export type UpgradeAppliedSchemaRequest = z.infer<typeof UpgradeAppliedSchemaRequestSchema>

export const UpgradePublishedSchemaRequestSchema = z.object({
  DevelopmentSchemaArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The ARN of the development schema with the changes used for the upgrade.',
      }),
  ),
  PublishedSchemaArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the published schema to be upgraded.' }),
  ),
  MinorVersion: z.intersection(
    VersionSchema,
    z
      .any()
      .meta({
        description:
          'Identifies the minor version of the published schema that will be created. This parameter is NOT optional.',
      }),
  ),
  DryRun: z
    .intersection(
      BoolSchema,
      z
        .any()
        .meta({
          description:
            'Used for testing whether the Development schema provided is backwards compatible, or not, with the publish schema provided by the user to be upgraded. If schema compatibility fails, an exception would be thrown else the call would succeed. This parameter is optional and defaults to false.',
        }),
    )
    .exactOptional(),
})

export type UpgradePublishedSchemaRequest = z.infer<typeof UpgradePublishedSchemaRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const putAmazonclouddirectory20170111ObjectFacetsXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    SchemaFacet: z
      .object({
        SchemaArn: z
          .intersection(
            ArnSchema,
            z
              .any()
              .meta({
                description:
                  'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
              }),
          )
          .exactOptional(),
        FacetName: z
          .intersection(
            FacetNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the facet. If this value is set, SchemaArn must also be set.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'A facet.' }),
    ObjectAttributeList: z
      .array(AttributeKeyAndValueSchema)
      .meta({ description: 'Attributes on the facet that you are adding to the object.' })
      .exactOptional(),
    ObjectReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' }),
  }),
  response: AddFacetToObjectResponseSchema,
})

export const putAmazonclouddirectory20170111SchemaApplyXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    PublishedSchemaArn: z
      .string()
      .meta({
        description:
          'Published schema Amazon Resource Name (ARN) that needs to be copied. For more information, see <a>arns</a>.',
      }),
  }),
  response: ApplySchemaResponseSchema,
})

export const putAmazonclouddirectory20170111ObjectAttachXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    ParentReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' }),
    ChildReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' }),
    LinkName: z
      .string()
      .regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/)
      .min(1)
      .max(64)
      .meta({
        description: 'The link name with which the child object is attached to the parent.',
      }),
  }),
  response: AttachObjectResponseSchema,
})

export const putAmazonclouddirectory20170111PolicyAttachXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    PolicyReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' }),
    ObjectReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' }),
  }),
  response: AttachPolicyResponseSchema,
})

export const putAmazonclouddirectory20170111IndexAttachXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    IndexReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' }),
    TargetReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' }),
  }),
  response: AttachToIndexResponseSchema,
})

export const putAmazonclouddirectory20170111TypedlinkAttachXAmzDataPartitionHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
    }),
    json: z.object({
      SourceObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      TargetObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      TypedLinkFacet: z
        .object({
          SchemaArn: z
            .intersection(
              ArnSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                }),
            )
            .exactOptional(),
          TypedLinkName: z
            .intersection(
              TypedLinkNameSchema,
              z.any().meta({ description: 'The unique name of the typed link facet.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
        }),
      Attributes: z
        .array(AttributeNameAndValueSchema)
        .meta({ description: 'A set of attributes that are associated with the typed link.' }),
    }),
    response: AttachTypedLinkResponseSchema,
  },
)

export const postAmazonclouddirectory20170111BatchreadXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
    'x-amz-consistency-level': z.enum(['SERIALIZABLE', 'EVENTUAL']).exactOptional(),
  }),
  json: z.object({
    Operations: z
      .array(BatchReadOperationSchema)
      .meta({ description: 'A list of operations that are part of the batch.' }),
  }),
  response: BatchReadResponseSchema,
})

export const putAmazonclouddirectory20170111BatchwriteXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    Operations: z
      .array(BatchWriteOperationSchema)
      .meta({ description: 'A list of operations that are part of the batch.' }),
  }),
  response: BatchWriteResponseSchema,
})

export const putAmazonclouddirectory20170111DirectoryCreateXAmzDataPartitionHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
    }),
    json: z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .min(1)
        .max(64)
        .meta({
          description:
            'The name of the <a>Directory</a>. Should be unique per account, per region.',
        }),
    }),
    response: CreateDirectoryResponseSchema,
  },
)

export const putAmazonclouddirectory20170111FacetCreateXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/^[a-zA-Z0-9._-]*$/)
      .min(1)
      .max(64)
      .meta({ description: 'The name of the <a>Facet</a>, which is unique for a given schema.' }),
    Attributes: z
      .array(FacetAttributeSchema)
      .meta({ description: 'The attributes that are associated with the <a>Facet</a>.' })
      .exactOptional(),
    ObjectType: z
      .enum(['NODE', 'LEAF_NODE', 'POLICY', 'INDEX'])
      .meta({
        description:
          '<p>Specifies whether a given object created from this facet is of type node, leaf node, policy or index.</p> <ul> <li> <p>Node: Can have multiple children but one parent.</p> </li> </ul> <ul> <li> <p>Leaf node: Cannot have children but can have multiple parents.</p> </li> </ul> <ul> <li> <p>Policy: Allows you to store a policy document and policy type. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.</p> </li> </ul> <ul> <li> <p>Index: Can be created with the Index API.</p> </li> </ul>',
      })
      .exactOptional(),
    FacetStyle: z
      .enum(['STATIC', 'DYNAMIC'])
      .meta({
        description:
          'There are two different styles that you can define on any given facet, <code>Static</code> and <code>Dynamic</code>. For static facets, all attributes must be defined in the schema. For dynamic facets, attributes can be defined during data plane operations.',
      })
      .exactOptional(),
  }),
  response: CreateFacetResponseSchema,
})

export const putAmazonclouddirectory20170111IndexXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    OrderedIndexedAttributeList: z
      .array(AttributeKeySchema)
      .meta({
        description:
          'Specifies the attributes that should be indexed on. Currently only a single attribute is supported.',
      }),
    IsUnique: z
      .boolean()
      .meta({
        description:
          'Indicates whether the attribute that is being indexed has unique values or not.',
      }),
    ParentReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' })
      .exactOptional(),
    LinkName: z
      .string()
      .regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/)
      .min(1)
      .max(64)
      .meta({ description: 'The name of the link between the parent object and the index object.' })
      .exactOptional(),
  }),
  response: CreateIndexResponseSchema,
})

export const putAmazonclouddirectory20170111ObjectXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    SchemaFacets: z
      .array(SchemaFacetSchema)
      .meta({
        description:
          'A list of schema facets to be associated with the object. Do not provide minor version components. See <a>SchemaFacet</a> for details.',
      }),
    ObjectAttributeList: z
      .array(AttributeKeyAndValueSchema)
      .meta({
        description:
          'The attribute map whose attribute ARN contains the key and attribute value as the map value.',
      })
      .exactOptional(),
    ParentReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' })
      .exactOptional(),
    LinkName: z
      .string()
      .regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/)
      .min(1)
      .max(64)
      .meta({ description: 'The name of link that is used to attach this object to a parent.' })
      .exactOptional(),
  }),
  response: CreateObjectResponseSchema,
})

export const putAmazonclouddirectory20170111SchemaCreateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/^[a-zA-Z0-9._-]*$/)
      .min(1)
      .max(32)
      .meta({
        description:
          'The name that is associated with the schema. This is unique to each account and in each region.',
      }),
  }),
  response: CreateSchemaResponseSchema,
})

export const putAmazonclouddirectory20170111TypedlinkFacetCreateXAmzDataPartitionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
    }),
    json: z.object({
      Facet: z
        .object({
          Name: z
            .intersection(
              TypedLinkNameSchema,
              z.any().meta({ description: 'The unique name of the typed link facet.' }),
            )
            .exactOptional(),
          Attributes: z
            .intersection(
              TypedLinkAttributeDefinitionListSchema,
              z
                .any()
                .meta({
                  description:
                    'A set of key-value pairs associated with the typed link. Typed link attributes are used when you have data values that are related to the link itself, and not to one of the two objects being linked. Identity attributes also serve to distinguish the link from others of the same type between the same objects.',
                }),
            )
            .exactOptional(),
          IdentityAttributeOrder: z
            .intersection(
              AttributeNameListSchema,
              z
                .any()
                .meta({
                  description:
                    'The set of attributes that distinguish links made from this facet from each other, in the order of significance. Listing typed links can filter on the values of these attributes. See <a>ListOutgoingTypedLinks</a> and <a>ListIncomingTypedLinks</a> for details.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Defines the typed links structure and its attributes. To create a typed link facet, use the <a>CreateTypedLinkFacet</a> API.',
        }),
    }),
    response: CreateTypedLinkFacetResponseSchema,
  })

export const putAmazonclouddirectory20170111DirectoryXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  response: DeleteDirectoryResponseSchema,
})

export const putAmazonclouddirectory20170111FacetDeleteXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/^[a-zA-Z0-9._-]*$/)
      .min(1)
      .max(64)
      .meta({ description: 'The name of the facet to delete.' }),
  }),
  response: DeleteFacetResponseSchema,
})

export const putAmazonclouddirectory20170111ObjectDeleteXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    ObjectReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' }),
  }),
  response: DeleteObjectResponseSchema,
})

export const putAmazonclouddirectory20170111SchemaXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  response: DeleteSchemaResponseSchema,
})

export const putAmazonclouddirectory20170111TypedlinkFacetDeleteXAmzDataPartitionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
    }),
    json: z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .meta({ description: 'The unique name of the typed link facet.' }),
    }),
    response: DeleteTypedLinkFacetResponseSchema,
  })

export const putAmazonclouddirectory20170111IndexDetachXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    IndexReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' }),
    TargetReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' }),
  }),
  response: DetachFromIndexResponseSchema,
})

export const putAmazonclouddirectory20170111ObjectDetachXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    ParentReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' }),
    LinkName: z
      .string()
      .regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/)
      .min(1)
      .max(64)
      .meta({ description: 'The link name associated with the object that needs to be detached.' }),
  }),
  response: DetachObjectResponseSchema,
})

export const putAmazonclouddirectory20170111PolicyDetachXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    PolicyReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' }),
    ObjectReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' }),
  }),
  response: DetachPolicyResponseSchema,
})

export const putAmazonclouddirectory20170111TypedlinkDetachXAmzDataPartitionHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
    }),
    json: z.object({
      TypedLinkSpecifier: z
        .object({
          TypedLinkFacet: z
            .intersection(
              TypedLinkSchemaAndFacetNameSchema,
              z
                .any()
                .meta({
                  description:
                    'Identifies the typed link facet that is associated with the typed link.',
                }),
            )
            .exactOptional(),
          SourceObjectReference: z
            .intersection(
              ObjectReferenceSchema,
              z
                .any()
                .meta({
                  description: 'Identifies the source object that the typed link will attach to.',
                }),
            )
            .exactOptional(),
          TargetObjectReference: z
            .intersection(
              ObjectReferenceSchema,
              z
                .any()
                .meta({
                  description: 'Identifies the target object that the typed link will attach to.',
                }),
            )
            .exactOptional(),
          IdentityAttributeValues: z
            .intersection(
              AttributeNameAndValueListSchema,
              z.any().meta({ description: 'Identifies the attribute value to update.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
        }),
    }),
  },
)

export const putAmazonclouddirectory20170111DirectoryDisableXAmzDataPartitionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
    }),
    response: DisableDirectoryResponseSchema,
  })

export const putAmazonclouddirectory20170111DirectoryEnableXAmzDataPartitionHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
    }),
    response: EnableDirectoryResponseSchema,
  },
)

export const postAmazonclouddirectory20170111SchemaGetappliedschemaHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({ SchemaArn: z.string().meta({ description: 'The ARN of the applied schema.' }) }),
  response: GetAppliedSchemaVersionResponseSchema,
})

export const postAmazonclouddirectory20170111DirectoryGetXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  response: GetDirectoryResponseSchema,
})

export const putAmazonclouddirectory20170111FacetXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/^[a-zA-Z0-9._-]*$/)
      .min(1)
      .max(64)
      .meta({ description: 'The name of the facet.' }),
    AttributeUpdates: z
      .array(FacetAttributeUpdateSchema)
      .meta({
        description:
          'List of attributes that need to be updated in a given schema <a>Facet</a>. Each attribute is followed by <code>AttributeAction</code>, which specifies the type of update operation to perform. ',
      })
      .exactOptional(),
    ObjectType: z
      .enum(['NODE', 'LEAF_NODE', 'POLICY', 'INDEX'])
      .meta({
        description:
          'The object type that is associated with the facet. See <a>CreateFacetRequest$ObjectType</a> for more details.',
      })
      .exactOptional(),
  }),
  response: UpdateFacetResponseSchema,
})

export const postAmazonclouddirectory20170111FacetXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/^[a-zA-Z0-9._-]*$/)
      .min(1)
      .max(64)
      .meta({ description: 'The name of the facet to retrieve.' }),
  }),
  response: GetFacetResponseSchema,
})

export const postAmazonclouddirectory20170111TypedlinkAttributesGetXAmzDataPartitionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
    }),
    json: z.object({
      TypedLinkSpecifier: z
        .object({
          TypedLinkFacet: z
            .intersection(
              TypedLinkSchemaAndFacetNameSchema,
              z
                .any()
                .meta({
                  description:
                    'Identifies the typed link facet that is associated with the typed link.',
                }),
            )
            .exactOptional(),
          SourceObjectReference: z
            .intersection(
              ObjectReferenceSchema,
              z
                .any()
                .meta({
                  description: 'Identifies the source object that the typed link will attach to.',
                }),
            )
            .exactOptional(),
          TargetObjectReference: z
            .intersection(
              ObjectReferenceSchema,
              z
                .any()
                .meta({
                  description: 'Identifies the target object that the typed link will attach to.',
                }),
            )
            .exactOptional(),
          IdentityAttributeValues: z
            .intersection(
              AttributeNameAndValueListSchema,
              z.any().meta({ description: 'Identifies the attribute value to update.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
        }),
      AttributeNames: z
        .array(AttributeNameSchema)
        .meta({ description: 'A list of attribute names whose values will be retrieved.' }),
      ConsistencyLevel: z
        .enum(['SERIALIZABLE', 'EVENTUAL'])
        .meta({
          description: 'The consistency level at which to retrieve the attributes on a typed link.',
        })
        .exactOptional(),
    }),
    response: GetLinkAttributesResponseSchema,
  })

export const postAmazonclouddirectory20170111ObjectAttributesGetXAmzDataPartitionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
      'x-amz-consistency-level': z.enum(['SERIALIZABLE', 'EVENTUAL']).exactOptional(),
    }),
    json: z.object({
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      SchemaFacet: z
        .object({
          SchemaArn: z
            .intersection(
              ArnSchema,
              z
                .any()
                .meta({
                  description:
                    'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                }),
            )
            .exactOptional(),
          FacetName: z
            .intersection(
              FacetNameSchema,
              z
                .any()
                .meta({
                  description:
                    'The name of the facet. If this value is set, SchemaArn must also be set.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'A facet.' }),
      AttributeNames: z
        .array(AttributeNameSchema)
        .meta({ description: 'List of attribute names whose values will be retrieved.' }),
    }),
    response: GetObjectAttributesResponseSchema,
  })

export const postAmazonclouddirectory20170111ObjectInformationXAmzDataPartitionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
      'x-amz-consistency-level': z.enum(['SERIALIZABLE', 'EVENTUAL']).exactOptional(),
    }),
    json: z.object({
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
    }),
    response: GetObjectInformationResponseSchema,
  })

export const putAmazonclouddirectory20170111SchemaJsonXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({ Document: z.string().meta({ description: 'The replacement JSON schema.' }) }),
  response: PutSchemaFromJsonResponseSchema,
})

export const postAmazonclouddirectory20170111SchemaJsonXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  response: GetSchemaAsJsonResponseSchema,
})

export const postAmazonclouddirectory20170111TypedlinkFacetGetXAmzDataPartitionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
    }),
    json: z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .meta({ description: 'The unique name of the typed link facet.' }),
    }),
    response: GetTypedLinkFacetInformationResponseSchema,
  })

export const postAmazonclouddirectory20170111SchemaAppliedHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    DirectoryArn: z.string().meta({ description: 'The ARN of the directory you are listing.' }),
    SchemaArn: z
      .string()
      .meta({
        description:
          'The response for <code>ListAppliedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
      })
      .exactOptional(),
    NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .meta({ description: 'The maximum number of results to retrieve.' })
      .exactOptional(),
  }),
  response: ListAppliedSchemaArnsResponseSchema,
})

export const postAmazonclouddirectory20170111ObjectIndicesXAmzDataPartitionHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
    'x-amz-consistency-level': z.enum(['SERIALIZABLE', 'EVENTUAL']).exactOptional(),
  }),
  json: z.object({
    TargetReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' }),
    NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .meta({ description: 'The maximum number of results to retrieve.' })
      .exactOptional(),
  }),
  response: ListAttachedIndicesResponseSchema,
})

export const postAmazonclouddirectory20170111SchemaDevelopmentHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .meta({ description: 'The maximum number of results to retrieve.' })
      .exactOptional(),
  }),
  response: ListDevelopmentSchemaArnsResponseSchema,
})

export const postAmazonclouddirectory20170111DirectoryListHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .meta({ description: 'The maximum number of results to retrieve.' })
      .exactOptional(),
    state: z
      .enum(['ENABLED', 'DISABLED', 'DELETED'])
      .meta({
        description:
          'The state of the directories in the list. Can be either Enabled, Disabled, or Deleted.',
      })
      .exactOptional(),
  }),
  response: ListDirectoriesResponseSchema,
})

export const postAmazonclouddirectory20170111FacetAttributesXAmzDataPartitionHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
    }),
    json: z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .min(1)
        .max(64)
        .meta({ description: 'The name of the facet whose attributes will be retrieved.' }),
      NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .meta({ description: 'The maximum number of results to retrieve.' })
        .exactOptional(),
    }),
    response: ListFacetAttributesResponseSchema,
  })

export const postAmazonclouddirectory20170111FacetListXAmzDataPartitionHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .meta({ description: 'The maximum number of results to retrieve.' })
      .exactOptional(),
  }),
  response: ListFacetNamesResponseSchema,
})

export const postAmazonclouddirectory20170111TypedlinkIncomingXAmzDataPartitionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
    }),
    json: z.object({
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      FilterAttributeRanges: z
        .array(TypedLinkAttributeRangeSchema)
        .meta({
          description:
            'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
        })
        .exactOptional(),
      FilterTypedLink: z
        .object({
          SchemaArn: z
            .intersection(
              ArnSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                }),
            )
            .exactOptional(),
          TypedLinkName: z
            .intersection(
              TypedLinkNameSchema,
              z.any().meta({ description: 'The unique name of the typed link facet.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
        })
        .exactOptional(),
      NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .meta({ description: 'The maximum number of results to retrieve.' })
        .exactOptional(),
      ConsistencyLevel: z
        .enum(['SERIALIZABLE', 'EVENTUAL'])
        .meta({ description: 'The consistency level to execute the request at.' })
        .exactOptional(),
    }),
    response: ListIncomingTypedLinksResponseSchema,
  })

export const postAmazonclouddirectory20170111IndexTargetsXAmzDataPartitionHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
    'x-amz-consistency-level': z.enum(['SERIALIZABLE', 'EVENTUAL']).exactOptional(),
  }),
  json: z.object({
    RangesOnIndexedValues: z
      .array(ObjectAttributeRangeSchema)
      .meta({ description: 'Specifies the ranges of indexed values that you want to query.' })
      .exactOptional(),
    IndexReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' }),
    MaxResults: z
      .int()
      .min(1)
      .meta({
        description:
          'The maximum number of objects in a single page to retrieve from the index during a request. For more information, see <a href="http://docs.aws.amazon.com/clouddirectory/latest/developerguide/limits.html">Amazon Cloud Directory Limits</a>.',
      })
      .exactOptional(),
    NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
  }),
  response: ListIndexResponseSchema,
})

export const postAmazonclouddirectory20170111SchemaManagedHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    SchemaArn: z
      .string()
      .meta({
        description:
          'The response for ListManagedSchemaArns. When this parameter is used, all minor version ARNs for a major version are listed.',
      })
      .exactOptional(),
    NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .meta({ description: 'The maximum number of results to retrieve.' })
      .exactOptional(),
  }),
  response: ListManagedSchemaArnsResponseSchema,
})

export const postAmazonclouddirectory20170111ObjectAttributesXAmzDataPartitionHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
      'x-amz-consistency-level': z.enum(['SERIALIZABLE', 'EVENTUAL']).exactOptional(),
    }),
    json: z.object({
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .meta({
          description:
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        })
        .exactOptional(),
      FacetFilter: z
        .object({
          SchemaArn: z
            .intersection(
              ArnSchema,
              z
                .any()
                .meta({
                  description:
                    'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                }),
            )
            .exactOptional(),
          FacetName: z
            .intersection(
              FacetNameSchema,
              z
                .any()
                .meta({
                  description:
                    'The name of the facet. If this value is set, SchemaArn must also be set.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'A facet.' })
        .exactOptional(),
    }),
    response: ListObjectAttributesResponseSchema,
  })

export const postAmazonclouddirectory20170111ObjectChildrenXAmzDataPartitionHandler = defineHandler(
  {
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
      'x-amz-consistency-level': z.enum(['SERIALIZABLE', 'EVENTUAL']).exactOptional(),
    }),
    json: z.object({
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .meta({
          description:
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        })
        .exactOptional(),
    }),
    response: ListObjectChildrenResponseSchema,
  },
)

export const postAmazonclouddirectory20170111ObjectParentpathsXAmzDataPartitionHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
    }),
    json: z.object({
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .meta({
          description:
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        })
        .exactOptional(),
    }),
    response: ListObjectParentPathsResponseSchema,
  })

export const postAmazonclouddirectory20170111ObjectParentXAmzDataPartitionHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
    'x-amz-consistency-level': z.enum(['SERIALIZABLE', 'EVENTUAL']).exactOptional(),
  }),
  json: z.object({
    ObjectReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' }),
    NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .meta({
        description:
          'The maximum number of items to be retrieved in a single call. This is an approximate number.',
      })
      .exactOptional(),
    IncludeAllLinksToEachParent: z
      .boolean()
      .meta({
        description:
          'When set to True, returns all <a>ListObjectParentsResponse$ParentLinks</a>. There could be multiple links between a parent-child pair.',
      })
      .exactOptional(),
  }),
  response: ListObjectParentsResponseSchema,
})

export const postAmazonclouddirectory20170111ObjectPolicyXAmzDataPartitionHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
    'x-amz-consistency-level': z.enum(['SERIALIZABLE', 'EVENTUAL']).exactOptional(),
  }),
  json: z.object({
    ObjectReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' }),
    NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .meta({
        description:
          'The maximum number of items to be retrieved in a single call. This is an approximate number.',
      })
      .exactOptional(),
  }),
  response: ListObjectPoliciesResponseSchema,
})

export const postAmazonclouddirectory20170111TypedlinkOutgoingXAmzDataPartitionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
    }),
    json: z.object({
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      FilterAttributeRanges: z
        .array(TypedLinkAttributeRangeSchema)
        .meta({
          description:
            'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
        })
        .exactOptional(),
      FilterTypedLink: z
        .object({
          SchemaArn: z
            .intersection(
              ArnSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                }),
            )
            .exactOptional(),
          TypedLinkName: z
            .intersection(
              TypedLinkNameSchema,
              z.any().meta({ description: 'The unique name of the typed link facet.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
        })
        .exactOptional(),
      NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .meta({ description: 'The maximum number of results to retrieve.' })
        .exactOptional(),
      ConsistencyLevel: z
        .enum(['SERIALIZABLE', 'EVENTUAL'])
        .meta({ description: 'The consistency level to execute the request at.' })
        .exactOptional(),
    }),
    response: ListOutgoingTypedLinksResponseSchema,
  })

export const postAmazonclouddirectory20170111PolicyAttachmentXAmzDataPartitionHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
      'x-amz-consistency-level': z.enum(['SERIALIZABLE', 'EVENTUAL']).exactOptional(),
    }),
    json: z.object({
      PolicyReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .meta({
          description:
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        })
        .exactOptional(),
    }),
    response: ListPolicyAttachmentsResponseSchema,
  })

export const postAmazonclouddirectory20170111SchemaPublishedHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    SchemaArn: z
      .string()
      .meta({
        description:
          'The response for <code>ListPublishedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
      })
      .exactOptional(),
    NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .meta({ description: 'The maximum number of results to retrieve.' })
      .exactOptional(),
  }),
  response: ListPublishedSchemaArnsResponseSchema,
})

export const postAmazonclouddirectory20170111TagsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ResourceArn: z
      .string()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
      }),
    NextToken: z
      .string()
      .meta({
        description:
          'The pagination token. This is for future use. Currently pagination is not supported for tagging.',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(50)
      .meta({
        description:
          'The <code>MaxResults</code> parameter sets the maximum number of results returned in a single page. This is for future use and is not supported currently.',
      })
      .exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postAmazonclouddirectory20170111TypedlinkFacetAttributesXAmzDataPartitionHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
    }),
    json: z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .meta({ description: 'The unique name of the typed link facet.' }),
      NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .meta({ description: 'The maximum number of results to retrieve.' })
        .exactOptional(),
    }),
    response: ListTypedLinkFacetAttributesResponseSchema,
  })

export const postAmazonclouddirectory20170111TypedlinkFacetListXAmzDataPartitionHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
    }),
    json: z.object({
      NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .meta({ description: 'The maximum number of results to retrieve.' })
        .exactOptional(),
    }),
    response: ListTypedLinkFacetNamesResponseSchema,
  })

export const postAmazonclouddirectory20170111PolicyLookupXAmzDataPartitionHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    ObjectReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' }),
    NextToken: z
      .string()
      .meta({ description: 'The token to request the next page of results.' })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .meta({
        description:
          'The maximum number of items to be retrieved in a single call. This is an approximate number.',
      })
      .exactOptional(),
  }),
  response: LookupPolicyResponseSchema,
})

export const putAmazonclouddirectory20170111SchemaPublishXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    Version: z
      .string()
      .regex(/^[a-zA-Z0-9._-]*$/)
      .min(1)
      .max(10)
      .meta({
        description:
          'The major version under which the schema will be published. Schemas have both a major and minor version associated with them.',
      }),
    MinorVersion: z
      .string()
      .regex(/^[a-zA-Z0-9._-]*$/)
      .min(1)
      .max(10)
      .meta({
        description:
          'The minor version under which the schema will be published. This parameter is recommended. Schemas have both a major and minor version associated with them.',
      })
      .exactOptional(),
    Name: z
      .string()
      .regex(/^[a-zA-Z0-9._-]*$/)
      .min(1)
      .max(32)
      .meta({
        description:
          'The new name under which the schema will be published. If this is not provided, the development schema is considered.',
      })
      .exactOptional(),
  }),
  response: PublishSchemaResponseSchema,
})

export const putAmazonclouddirectory20170111ObjectFacetsDeleteXAmzDataPartitionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
    }),
    json: z.object({
      SchemaFacet: z
        .object({
          SchemaArn: z
            .intersection(
              ArnSchema,
              z
                .any()
                .meta({
                  description:
                    'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                }),
            )
            .exactOptional(),
          FacetName: z
            .intersection(
              FacetNameSchema,
              z
                .any()
                .meta({
                  description:
                    'The name of the facet. If this value is set, SchemaArn must also be set.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'A facet.' }),
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
    }),
    response: RemoveFacetFromObjectResponseSchema,
  })

export const putAmazonclouddirectory20170111TagsAddHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ResourceArn: z
      .string()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
      }),
    Tags: z.array(TagSchema).meta({ description: 'A list of tag key-value pairs.' }),
  }),
  response: TagResourceResponseSchema,
})

export const putAmazonclouddirectory20170111TagsRemoveHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ResourceArn: z
      .string()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
      }),
    TagKeys: z
      .array(TagKeySchema)
      .meta({ description: 'Keys of the tag that need to be removed from the resource.' }),
  }),
  response: UntagResourceResponseSchema,
})

export const postAmazonclouddirectory20170111TypedlinkAttributesUpdateXAmzDataPartitionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-data-partition': z.string(),
    }),
    json: z.object({
      TypedLinkSpecifier: z
        .object({
          TypedLinkFacet: z
            .intersection(
              TypedLinkSchemaAndFacetNameSchema,
              z
                .any()
                .meta({
                  description:
                    'Identifies the typed link facet that is associated with the typed link.',
                }),
            )
            .exactOptional(),
          SourceObjectReference: z
            .intersection(
              ObjectReferenceSchema,
              z
                .any()
                .meta({
                  description: 'Identifies the source object that the typed link will attach to.',
                }),
            )
            .exactOptional(),
          TargetObjectReference: z
            .intersection(
              ObjectReferenceSchema,
              z
                .any()
                .meta({
                  description: 'Identifies the target object that the typed link will attach to.',
                }),
            )
            .exactOptional(),
          IdentityAttributeValues: z
            .intersection(
              AttributeNameAndValueListSchema,
              z.any().meta({ description: 'Identifies the attribute value to update.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
        }),
      AttributeUpdates: z
        .array(LinkAttributeUpdateSchema)
        .meta({ description: 'The attributes update structure.' }),
    }),
    response: UpdateLinkAttributesResponseSchema,
  })

export const putAmazonclouddirectory20170111ObjectUpdateXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    ObjectReference: z
      .object({
        Selector: z
          .intersection(
            SelectorObjectReferenceSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The reference that identifies an object.' }),
    AttributeUpdates: z
      .array(ObjectAttributeUpdateSchema)
      .meta({ description: 'The attributes update structure.' }),
  }),
  response: UpdateObjectAttributesResponseSchema,
})

export const putAmazonclouddirectory20170111SchemaUpdateXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/^[a-zA-Z0-9._-]*$/)
      .min(1)
      .max(32)
      .meta({ description: 'The name of the schema.' }),
  }),
  response: UpdateSchemaResponseSchema,
})

export const putAmazonclouddirectory20170111TypedlinkFacetXAmzDataPartitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-data-partition': z.string(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/^[a-zA-Z0-9._-]*$/)
      .meta({ description: 'The unique name of the typed link facet.' }),
    AttributeUpdates: z
      .array(TypedLinkFacetAttributeUpdateSchema)
      .meta({ description: 'Attributes update structure.' }),
    IdentityAttributeOrder: z
      .array(AttributeNameSchema)
      .meta({
        description:
          'The order of identity attributes for the facet, from most significant to least significant. The ability to filter typed links considers the order that the attributes are defined on the typed link facet. When providing ranges to a typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range. Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls. For more information about identity attributes, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
      }),
  }),
  response: UpdateTypedLinkFacetResponseSchema,
})

export const putAmazonclouddirectory20170111SchemaUpgradeappliedHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    PublishedSchemaArn: z
      .string()
      .meta({ description: 'The revision of the published schema to upgrade the directory to.' }),
    DirectoryArn: z
      .string()
      .meta({
        description: 'The ARN for the directory to which the upgraded schema will be applied.',
      }),
    DryRun: z
      .boolean()
      .meta({
        description:
          'Used for testing whether the major version schemas are backward compatible or not. If schema compatibility fails, an exception would be thrown else the call would succeed but no changes will be saved. This parameter is optional.',
      })
      .exactOptional(),
  }),
  response: UpgradeAppliedSchemaResponseSchema,
})

export const putAmazonclouddirectory20170111SchemaUpgradepublishedHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    DevelopmentSchemaArn: z
      .string()
      .meta({
        description: 'The ARN of the development schema with the changes used for the upgrade.',
      }),
    PublishedSchemaArn: z
      .string()
      .meta({ description: 'The ARN of the published schema to be upgraded.' }),
    MinorVersion: z
      .string()
      .regex(/^[a-zA-Z0-9._-]*$/)
      .min(1)
      .max(10)
      .meta({
        description:
          'Identifies the minor version of the published schema that will be created. This parameter is NOT optional.',
      }),
    DryRun: z
      .boolean()
      .meta({
        description:
          'Used for testing whether the Development schema provided is backwards compatible, or not, with the publish schema provided by the user to be upgraded. If schema compatibility fails, an exception would be thrown else the call would succeed. This parameter is optional and defaults to false.',
      })
      .exactOptional(),
  }),
  response: UpgradePublishedSchemaResponseSchema,
})
