import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddFacetToObjectResponseSchema = v.partial(v.object({}))

export type AddFacetToObjectResponse = v.InferOutput<typeof AddFacetToObjectResponseSchema>

export const ArnSchema = v.string()

export type Arn = v.InferOutput<typeof ArnSchema>

export const FacetNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9._-]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type FacetName = v.InferOutput<typeof FacetNameSchema>

export const AttributeNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9._:-]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(230),
)

export type AttributeName = v.InferOutput<typeof AttributeNameSchema>

export const AttributeKeySchema = v.pipe(
  v.object({
    SchemaArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the schema that contains the facet and attribute.',
        ),
      ),
    ]),
    FacetName: v.intersect([
      FacetNameSchema,
      v.pipe(v.any(), v.description('The name of the facet that the attribute exists within.')),
    ]),
    Name: v.intersect([
      AttributeNameSchema,
      v.pipe(v.any(), v.description('The name of the attribute.')),
    ]),
  }),
  v.description('A unique identifier for an attribute.'),
)

export type AttributeKey = v.InferOutput<typeof AttributeKeySchema>

export const StringAttributeValueSchema = v.string()

export type StringAttributeValue = v.InferOutput<typeof StringAttributeValueSchema>

export const BinaryAttributeValueSchema = v.string()

export type BinaryAttributeValue = v.InferOutput<typeof BinaryAttributeValueSchema>

export const BooleanAttributeValueSchema = v.boolean()

export type BooleanAttributeValue = v.InferOutput<typeof BooleanAttributeValueSchema>

export const NumberAttributeValueSchema = v.string()

export type NumberAttributeValue = v.InferOutput<typeof NumberAttributeValueSchema>

export const DatetimeAttributeValueSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DatetimeAttributeValue = v.InferOutput<typeof DatetimeAttributeValueSchema>

export const TypedAttributeValueSchema = v.pipe(
  v.partial(
    v.object({
      StringValue: v.intersect([
        StringAttributeValueSchema,
        v.pipe(v.any(), v.description('A string data value.')),
      ]),
      BinaryValue: v.intersect([
        BinaryAttributeValueSchema,
        v.pipe(v.any(), v.description('A binary data value.')),
      ]),
      BooleanValue: v.intersect([
        BooleanAttributeValueSchema,
        v.pipe(v.any(), v.description('A Boolean data value.')),
      ]),
      NumberValue: v.intersect([
        NumberAttributeValueSchema,
        v.pipe(v.any(), v.description('A number data value.')),
      ]),
      DatetimeValue: v.intersect([
        DatetimeAttributeValueSchema,
        v.pipe(v.any(), v.description('A date and time value.')),
      ]),
    }),
  ),
  v.description(
    'Represents the data for a typed attribute. You can set one, and only one, of the elements. Each attribute in an item is a name-value pair. Attributes have a single value.',
  ),
)

export type TypedAttributeValue = v.InferOutput<typeof TypedAttributeValueSchema>

export const AttributeKeyAndValueSchema = v.pipe(
  v.object({
    Key: v.intersect([
      AttributeKeySchema,
      v.pipe(v.any(), v.description('The key of the attribute.')),
    ]),
    Value: v.intersect([
      TypedAttributeValueSchema,
      v.pipe(v.any(), v.description('The value of the attribute.')),
    ]),
  }),
  v.description('The combination of an attribute key and an attribute value.'),
)

export type AttributeKeyAndValue = v.InferOutput<typeof AttributeKeyAndValueSchema>

export const SelectorObjectReferenceSchema = v.string()

export type SelectorObjectReference = v.InferOutput<typeof SelectorObjectReferenceSchema>

export const InternalServiceExceptionSchema = v.any()

export type InternalServiceException = v.InferOutput<typeof InternalServiceExceptionSchema>

export const InvalidArnExceptionSchema = v.any()

export type InvalidArnException = v.InferOutput<typeof InvalidArnExceptionSchema>

export const RetryableConflictExceptionSchema = v.any()

export type RetryableConflictException = v.InferOutput<typeof RetryableConflictExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const DirectoryNotEnabledExceptionSchema = v.any()

export type DirectoryNotEnabledException = v.InferOutput<typeof DirectoryNotEnabledExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const FacetValidationExceptionSchema = v.any()

export type FacetValidationException = v.InferOutput<typeof FacetValidationExceptionSchema>

export const ApplySchemaResponseSchema = v.partial(
  v.object({
    AppliedSchemaArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The applied schema ARN that is associated with the copied schema in the <a>Directory</a>. You can use this ARN to describe the schema information applied on this directory. For more information, see <a>arns</a>.',
        ),
      ),
    ]),
    DirectoryArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN that is associated with the <a>Directory</a>. For more information, see <a>arns</a>.',
        ),
      ),
    ]),
  }),
)

export type ApplySchemaResponse = v.InferOutput<typeof ApplySchemaResponseSchema>

export const SchemaAlreadyExistsExceptionSchema = v.any()

export type SchemaAlreadyExistsException = v.InferOutput<typeof SchemaAlreadyExistsExceptionSchema>

export const InvalidAttachmentExceptionSchema = v.any()

export type InvalidAttachmentException = v.InferOutput<typeof InvalidAttachmentExceptionSchema>

export const ObjectIdentifierSchema = v.string()

export type ObjectIdentifier = v.InferOutput<typeof ObjectIdentifierSchema>

export const AttachObjectResponseSchema = v.partial(
  v.object({
    AttachedObjectIdentifier: v.intersect([
      ObjectIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          'The attached <code>ObjectIdentifier</code>, which is the child <code>ObjectIdentifier</code>.',
        ),
      ),
    ]),
  }),
)

export type AttachObjectResponse = v.InferOutput<typeof AttachObjectResponseSchema>

export const LinkNameAlreadyInUseExceptionSchema = v.any()

export type LinkNameAlreadyInUseException = v.InferOutput<
  typeof LinkNameAlreadyInUseExceptionSchema
>

export const AttachPolicyResponseSchema = v.partial(v.object({}))

export type AttachPolicyResponse = v.InferOutput<typeof AttachPolicyResponseSchema>

export const NotPolicyExceptionSchema = v.any()

export type NotPolicyException = v.InferOutput<typeof NotPolicyExceptionSchema>

export const AttachToIndexResponseSchema = v.partial(
  v.object({
    AttachedObjectIdentifier: v.intersect([
      ObjectIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>ObjectIdentifier</code> of the object that was attached to the index.',
        ),
      ),
    ]),
  }),
)

export type AttachToIndexResponse = v.InferOutput<typeof AttachToIndexResponseSchema>

export const IndexedAttributeMissingExceptionSchema = v.any()

export type IndexedAttributeMissingException = v.InferOutput<
  typeof IndexedAttributeMissingExceptionSchema
>

export const NotIndexExceptionSchema = v.any()

export type NotIndexException = v.InferOutput<typeof NotIndexExceptionSchema>

export const TypedLinkNameSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/))

export type TypedLinkName = v.InferOutput<typeof TypedLinkNameSchema>

export const TypedLinkSchemaAndFacetNameSchema = v.pipe(
  v.object({
    SchemaArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
        ),
      ),
    ]),
    TypedLinkName: v.intersect([
      TypedLinkNameSchema,
      v.pipe(v.any(), v.description('The unique name of the typed link facet.')),
    ]),
  }),
  v.description(
    'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
  ),
)

export type TypedLinkSchemaAndFacetName = v.InferOutput<typeof TypedLinkSchemaAndFacetNameSchema>

export const ObjectReferenceSchema = v.pipe(
  v.partial(
    v.object({
      Selector: v.intersect([
        SelectorObjectReferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The reference that identifies an object.'),
)

export type ObjectReference = v.InferOutput<typeof ObjectReferenceSchema>

export const AttributeNameAndValueSchema = v.pipe(
  v.object({
    AttributeName: v.intersect([
      AttributeNameSchema,
      v.pipe(v.any(), v.description('The attribute name of the typed link.')),
    ]),
    Value: v.intersect([
      TypedAttributeValueSchema,
      v.pipe(v.any(), v.description('The value for the typed link.')),
    ]),
  }),
  v.description('Identifies the attribute name and value for a typed link.'),
)

export type AttributeNameAndValue = v.InferOutput<typeof AttributeNameAndValueSchema>

export const AttributeNameAndValueListSchema = v.array(AttributeNameAndValueSchema)

export type AttributeNameAndValueList = v.InferOutput<typeof AttributeNameAndValueListSchema>

export const TypedLinkSpecifierSchema = v.pipe(
  v.object({
    TypedLinkFacet: v.intersect([
      TypedLinkSchemaAndFacetNameSchema,
      v.pipe(
        v.any(),
        v.description('Identifies the typed link facet that is associated with the typed link.'),
      ),
    ]),
    SourceObjectReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(
        v.any(),
        v.description('Identifies the source object that the typed link will attach to.'),
      ),
    ]),
    TargetObjectReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(
        v.any(),
        v.description('Identifies the target object that the typed link will attach to.'),
      ),
    ]),
    IdentityAttributeValues: v.intersect([
      AttributeNameAndValueListSchema,
      v.pipe(v.any(), v.description('Identifies the attribute value to update.')),
    ]),
  }),
  v.description(
    'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
  ),
)

export type TypedLinkSpecifier = v.InferOutput<typeof TypedLinkSpecifierSchema>

export const AttachTypedLinkResponseSchema = v.partial(
  v.object({
    TypedLinkSpecifier: v.intersect([
      TypedLinkSpecifierSchema,
      v.pipe(v.any(), v.description('Returns a typed link specifier as output.')),
    ]),
  }),
)

export type AttachTypedLinkResponse = v.InferOutput<typeof AttachTypedLinkResponseSchema>

export const AttributeKeyAndValueListSchema = v.array(AttributeKeyAndValueSchema)

export type AttributeKeyAndValueList = v.InferOutput<typeof AttributeKeyAndValueListSchema>

export const NextTokenSchema = v.string()

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const BatchListObjectAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.intersect([
        AttributeKeyAndValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The attributes map that is associated with the object. <code>AttributeArn</code> is the key; attribute value is the value.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The pagination token.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <a>ListObjectAttributes</a> response operation.'),
)

export type BatchListObjectAttributesResponse = v.InferOutput<
  typeof BatchListObjectAttributesResponseSchema
>

export const LinkNameToObjectIdentifierMapSchema = v.record(v.string(), ObjectIdentifierSchema)

export type LinkNameToObjectIdentifierMap = v.InferOutput<
  typeof LinkNameToObjectIdentifierMapSchema
>

export const BatchListObjectChildrenResponseSchema = v.pipe(
  v.partial(
    v.object({
      Children: v.intersect([
        LinkNameToObjectIdentifierMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The children structure, which is a map with the key as the <code>LinkName</code> and <code>ObjectIdentifier</code> as the value.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The pagination token.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <a>ListObjectChildren</a> response operation.'),
)

export type BatchListObjectChildrenResponse = v.InferOutput<
  typeof BatchListObjectChildrenResponseSchema
>

export const SchemaFacetSchema = v.pipe(
  v.partial(
    v.object({
      SchemaArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
          ),
        ),
      ]),
      FacetName: v.intersect([
        FacetNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the facet. If this value is set, SchemaArn must also be set.'),
        ),
      ]),
    }),
  ),
  v.description('A facet.'),
)

export type SchemaFacet = v.InferOutput<typeof SchemaFacetSchema>

export const SchemaFacetListSchema = v.array(SchemaFacetSchema)

export type SchemaFacetList = v.InferOutput<typeof SchemaFacetListSchema>

export const BatchGetObjectInformationResponseSchema = v.pipe(
  v.partial(
    v.object({
      SchemaFacets: v.intersect([
        SchemaFacetListSchema,
        v.pipe(v.any(), v.description('The facets attached to the specified object.')),
      ]),
      ObjectIdentifier: v.intersect([
        ObjectIdentifierSchema,
        v.pipe(
          v.any(),
          v.description('The <code>ObjectIdentifier</code> of the specified object.'),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a <a>GetObjectInformation</a> response operation.'),
)

export type BatchGetObjectInformationResponse = v.InferOutput<
  typeof BatchGetObjectInformationResponseSchema
>

export const BatchGetObjectAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.intersect([
        AttributeKeyAndValueListSchema,
        v.pipe(v.any(), v.description('The attribute values that are associated with an object.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <a>GetObjectAttributes</a> response operation.'),
)

export type BatchGetObjectAttributesResponse = v.InferOutput<
  typeof BatchGetObjectAttributesResponseSchema
>

export const IndexAttachmentSchema = v.pipe(
  v.partial(
    v.object({
      IndexedAttributes: v.intersect([
        AttributeKeyAndValueListSchema,
        v.pipe(v.any(), v.description('The indexed attribute values.')),
      ]),
      ObjectIdentifier: v.intersect([
        ObjectIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'In response to <a>ListIndex</a>, the <code>ObjectIdentifier</code> of the object attached to the index. In response to <a>ListAttachedIndices</a>, the <code>ObjectIdentifier</code> of the index attached to the object. This field will always contain the <code>ObjectIdentifier</code> of the object on the opposite side of the attachment specified in the query.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents an index and an attached object.'),
)

export type IndexAttachment = v.InferOutput<typeof IndexAttachmentSchema>

export const IndexAttachmentListSchema = v.array(IndexAttachmentSchema)

export type IndexAttachmentList = v.InferOutput<typeof IndexAttachmentListSchema>

export const BatchListAttachedIndicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      IndexAttachments: v.intersect([
        IndexAttachmentListSchema,
        v.pipe(v.any(), v.description('The indices attached to the specified object.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The pagination token.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <a>ListAttachedIndices</a> response operation.'),
)

export type BatchListAttachedIndicesResponse = v.InferOutput<
  typeof BatchListAttachedIndicesResponseSchema
>

export const PathStringSchema = v.string()

export type PathString = v.InferOutput<typeof PathStringSchema>

export const ObjectIdentifierListSchema = v.array(ObjectIdentifierSchema)

export type ObjectIdentifierList = v.InferOutput<typeof ObjectIdentifierListSchema>

export const PathToObjectIdentifiersSchema = v.pipe(
  v.partial(
    v.object({
      Path: v.intersect([
        PathStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path that is used to identify the object starting from directory root.',
          ),
        ),
      ]),
      ObjectIdentifiers: v.intersect([
        ObjectIdentifierListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Lists <code>ObjectIdentifiers</code> starting from directory root to the object in the request.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Returns the path to the <code>ObjectIdentifiers</code> that is associated with the directory.',
  ),
)

export type PathToObjectIdentifiers = v.InferOutput<typeof PathToObjectIdentifiersSchema>

export const PathToObjectIdentifiersListSchema = v.array(PathToObjectIdentifiersSchema)

export type PathToObjectIdentifiersList = v.InferOutput<typeof PathToObjectIdentifiersListSchema>

export const BatchListObjectParentPathsResponseSchema = v.pipe(
  v.partial(
    v.object({
      PathToObjectIdentifiersList: v.intersect([
        PathToObjectIdentifiersListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns the path to the <code>ObjectIdentifiers</code> that are associated with the directory.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The pagination token.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <a>ListObjectParentPaths</a> response operation.'),
)

export type BatchListObjectParentPathsResponse = v.InferOutput<
  typeof BatchListObjectParentPathsResponseSchema
>

export const BatchListObjectPoliciesResponseSchema = v.pipe(
  v.partial(
    v.object({
      AttachedPolicyIds: v.intersect([
        ObjectIdentifierListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of policy <code>ObjectIdentifiers</code>, that are attached to the object.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The pagination token.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <a>ListObjectPolicies</a> response operation.'),
)

export type BatchListObjectPoliciesResponse = v.InferOutput<
  typeof BatchListObjectPoliciesResponseSchema
>

export const BatchListPolicyAttachmentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ObjectIdentifiers: v.intersect([
        ObjectIdentifierListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>ObjectIdentifiers</code> to which the policy is attached.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The pagination token.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <a>ListPolicyAttachments</a> response operation.'),
)

export type BatchListPolicyAttachmentsResponse = v.InferOutput<
  typeof BatchListPolicyAttachmentsResponseSchema
>

export const PolicyTypeSchema = v.string()

export type PolicyType = v.InferOutput<typeof PolicyTypeSchema>

export const PolicyAttachmentSchema = v.pipe(
  v.partial(
    v.object({
      PolicyId: v.intersect([
        ObjectIdentifierSchema,
        v.pipe(v.any(), v.description('The ID of <code>PolicyAttachment</code>.')),
      ]),
      ObjectIdentifier: v.intersect([
        ObjectIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>ObjectIdentifier</code> that is associated with <code>PolicyAttachment</code>.',
          ),
        ),
      ]),
      PolicyType: v.intersect([
        PolicyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of policy that can be associated with <code>PolicyAttachment</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the <code>PolicyType</code>, <code>PolicyId</code>, and the <code>ObjectIdentifier</code> to which it is attached. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
  ),
)

export type PolicyAttachment = v.InferOutput<typeof PolicyAttachmentSchema>

export const PolicyAttachmentListSchema = v.array(PolicyAttachmentSchema)

export type PolicyAttachmentList = v.InferOutput<typeof PolicyAttachmentListSchema>

export const PolicyToPathSchema = v.pipe(
  v.partial(
    v.object({
      Path: v.intersect([
        PathStringSchema,
        v.pipe(v.any(), v.description('The path that is referenced from the root.')),
      ]),
      Policies: v.intersect([
        PolicyAttachmentListSchema,
        v.pipe(v.any(), v.description('List of policy objects.')),
      ]),
    }),
  ),
  v.description(
    'Used when a regular object exists in a <a>Directory</a> and you want to find all of the policies that are associated with that object and the parent to that object.',
  ),
)

export type PolicyToPath = v.InferOutput<typeof PolicyToPathSchema>

export const PolicyToPathListSchema = v.array(PolicyToPathSchema)

export type PolicyToPathList = v.InferOutput<typeof PolicyToPathListSchema>

export const BatchLookupPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      PolicyToPathList: v.intersect([
        PolicyToPathListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides list of path to policies. Policies contain <code>PolicyId</code>, <code>ObjectIdentifier</code>, and <code>PolicyType</code>. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The pagination token.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <a>LookupPolicy</a> response operation.'),
)

export type BatchLookupPolicyResponse = v.InferOutput<typeof BatchLookupPolicyResponseSchema>

export const BatchListIndexResponseSchema = v.pipe(
  v.partial(
    v.object({
      IndexAttachments: v.intersect([
        IndexAttachmentListSchema,
        v.pipe(v.any(), v.description('The objects and indexed values attached to the index.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The pagination token.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <a>ListIndex</a> response operation.'),
)

export type BatchListIndexResponse = v.InferOutput<typeof BatchListIndexResponseSchema>

export const TypedLinkSpecifierListSchema = v.array(TypedLinkSpecifierSchema)

export type TypedLinkSpecifierList = v.InferOutput<typeof TypedLinkSpecifierListSchema>

export const BatchListOutgoingTypedLinksResponseSchema = v.pipe(
  v.partial(
    v.object({
      TypedLinkSpecifiers: v.intersect([
        TypedLinkSpecifierListSchema,
        v.pipe(v.any(), v.description('Returns a typed link specifier as output.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The pagination token.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <a>ListOutgoingTypedLinks</a> response operation.'),
)

export type BatchListOutgoingTypedLinksResponse = v.InferOutput<
  typeof BatchListOutgoingTypedLinksResponseSchema
>

export const BatchListIncomingTypedLinksResponseSchema = v.pipe(
  v.partial(
    v.object({
      LinkSpecifiers: v.intersect([
        TypedLinkSpecifierListSchema,
        v.pipe(v.any(), v.description('Returns one or more typed link specifiers as output.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The pagination token.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <a>ListIncomingTypedLinks</a> response operation.'),
)

export type BatchListIncomingTypedLinksResponse = v.InferOutput<
  typeof BatchListIncomingTypedLinksResponseSchema
>

export const BatchGetLinkAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.intersect([
        AttributeKeyAndValueListSchema,
        v.pipe(v.any(), v.description('The attributes that are associated with the typed link.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <a>GetLinkAttributes</a> response operation.'),
)

export type BatchGetLinkAttributesResponse = v.InferOutput<
  typeof BatchGetLinkAttributesResponseSchema
>

export const LinkNameSchema = v.pipe(
  v.string(),
  v.regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type LinkName = v.InferOutput<typeof LinkNameSchema>

export const ObjectIdentifierAndLinkNameTupleSchema = v.pipe(
  v.partial(
    v.object({
      ObjectIdentifier: v.intersect([
        ObjectIdentifierSchema,
        v.pipe(v.any(), v.description('The ID that is associated with the object.')),
      ]),
      LinkName: v.intersect([
        LinkNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the link between the parent and the child object.'),
        ),
      ]),
    }),
  ),
  v.description('A pair of ObjectIdentifier and LinkName.'),
)

export type ObjectIdentifierAndLinkNameTuple = v.InferOutput<
  typeof ObjectIdentifierAndLinkNameTupleSchema
>

export const ObjectIdentifierAndLinkNameListSchema = v.array(ObjectIdentifierAndLinkNameTupleSchema)

export type ObjectIdentifierAndLinkNameList = v.InferOutput<
  typeof ObjectIdentifierAndLinkNameListSchema
>

export const BatchListObjectParentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ParentLinks: v.intersect([
        ObjectIdentifierAndLinkNameListSchema,
        v.pipe(v.any(), v.description('Returns a list of parent reference and LinkName Tuples.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The pagination token.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <a>ListObjectParents</a> response operation.'),
)

export type BatchListObjectParentsResponse = v.InferOutput<
  typeof BatchListObjectParentsResponseSchema
>

export const BatchReadSuccessfulResponseSchema = v.pipe(
  v.partial(
    v.object({
      ListObjectAttributes: v.intersect([
        BatchListObjectAttributesResponseSchema,
        v.pipe(v.any(), v.description('Lists all attributes that are associated with an object.')),
      ]),
      ListObjectChildren: v.intersect([
        BatchListObjectChildrenResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns a paginated list of child objects that are associated with a given object.',
          ),
        ),
      ]),
      GetObjectInformation: v.intersect([
        BatchGetObjectInformationResponseSchema,
        v.pipe(v.any(), v.description('Retrieves metadata about an object.')),
      ]),
      GetObjectAttributes: v.intersect([
        BatchGetObjectAttributesResponseSchema,
        v.pipe(
          v.any(),
          v.description('Retrieves attributes within a facet that are associated with an object.'),
        ),
      ]),
      ListAttachedIndices: v.intersect([
        BatchListAttachedIndicesResponseSchema,
        v.pipe(v.any(), v.description('Lists indices attached to an object.')),
      ]),
      ListObjectParentPaths: v.intersect([
        BatchListObjectParentPathsResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            'Retrieves all available parent paths for any object type such as node, leaf node, policy node, and index node objects. For more information about objects, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directorystructure.html">Directory Structure</a>.',
          ),
        ),
      ]),
      ListObjectPolicies: v.intersect([
        BatchListObjectPoliciesResponseSchema,
        v.pipe(
          v.any(),
          v.description('Returns policies attached to an object in pagination fashion.'),
        ),
      ]),
      ListPolicyAttachments: v.intersect([
        BatchListPolicyAttachmentsResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns all of the <code>ObjectIdentifiers</code> to which a given policy is attached.',
          ),
        ),
      ]),
      LookupPolicy: v.intersect([
        BatchLookupPolicyResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            'Lists all policies from the root of the <a>Directory</a> to the object specified. If there are no policies present, an empty list is returned. If policies are present, and if some objects don\'t have the policies attached, it returns the <code>ObjectIdentifier</code> for such objects. If policies are present, it returns <code>ObjectIdentifier</code>, <code>policyId</code>, and <code>policyType</code>. Paths that don\'t lead to the root from the target object are ignored. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
          ),
        ),
      ]),
      ListIndex: v.intersect([
        BatchListIndexResponseSchema,
        v.pipe(v.any(), v.description('Lists objects attached to the specified index.')),
      ]),
      ListOutgoingTypedLinks: v.intersect([
        BatchListOutgoingTypedLinksResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns a paginated list of all the outgoing <a>TypedLinkSpecifier</a> information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
          ),
        ),
      ]),
      ListIncomingTypedLinks: v.intersect([
        BatchListIncomingTypedLinksResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns a paginated list of all the incoming <a>TypedLinkSpecifier</a> information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
          ),
        ),
      ]),
      GetLinkAttributes: v.intersect([
        BatchGetLinkAttributesResponseSchema,
        v.pipe(v.any(), v.description('The list of attributes to retrieve from the typed link.')),
      ]),
      ListObjectParents: v.intersect([
        BatchListObjectParentsResponseSchema,
        v.pipe(v.any(), v.description('The list of parent objects to retrieve.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <code>BatchRead</code> success response operation.'),
)

export type BatchReadSuccessfulResponse = v.InferOutput<typeof BatchReadSuccessfulResponseSchema>

export const BatchReadExceptionTypeSchema = v.picklist([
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

export type BatchReadExceptionType = v.InferOutput<typeof BatchReadExceptionTypeSchema>

export const ExceptionMessageSchema = v.string()

export type ExceptionMessage = v.InferOutput<typeof ExceptionMessageSchema>

export const BatchReadExceptionSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        BatchReadExceptionTypeSchema,
        v.pipe(
          v.any(),
          v.description('A type of exception, such as <code>InvalidArnException</code>.'),
        ),
      ]),
      Message: v.intersect([
        ExceptionMessageSchema,
        v.pipe(v.any(), v.description('An exception message that is associated with the failure.')),
      ]),
    }),
  ),
  v.description(
    'The batch read exception structure, which contains the exception type and message.',
  ),
)

export type BatchReadException = v.InferOutput<typeof BatchReadExceptionSchema>

export const BatchReadOperationResponseSchema = v.pipe(
  v.partial(
    v.object({
      SuccessfulResponse: v.intersect([
        BatchReadSuccessfulResponseSchema,
        v.pipe(v.any(), v.description('Identifies which operation in a batch has succeeded.')),
      ]),
      ExceptionResponse: v.intersect([
        BatchReadExceptionSchema,
        v.pipe(v.any(), v.description('Identifies which operation in a batch has failed.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <code>BatchRead</code> response operation.'),
)

export type BatchReadOperationResponse = v.InferOutput<typeof BatchReadOperationResponseSchema>

export const BatchReadOperationResponseListSchema = v.array(BatchReadOperationResponseSchema)

export type BatchReadOperationResponseList = v.InferOutput<
  typeof BatchReadOperationResponseListSchema
>

export const BatchReadResponseSchema = v.partial(
  v.object({
    Responses: v.intersect([
      BatchReadOperationResponseListSchema,
      v.pipe(v.any(), v.description('A list of all the responses for each batch read.')),
    ]),
  }),
)

export type BatchReadResponse = v.InferOutput<typeof BatchReadResponseSchema>

export const NumberResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type NumberResults = v.InferOutput<typeof NumberResultsSchema>

export const BatchListObjectAttributesSchema = v.pipe(
  v.object({
    ObjectReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(v.any(), v.description('Reference of the object whose attributes need to be listed.')),
    ]),
    NextToken: v.optional(
      v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
    ),
    MaxResults: v.optional(
      v.intersect([
        NumberResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          ),
        ),
      ]),
    ),
    FacetFilter: v.optional(
      v.intersect([
        SchemaFacetSchema,
        v.pipe(
          v.any(),
          v.description(
            'Used to filter the list of object attributes that are associated with a certain facet.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the output of a <a>ListObjectAttributes</a> operation.'),
)

export type BatchListObjectAttributes = v.InferOutput<typeof BatchListObjectAttributesSchema>

export const BatchListObjectChildrenSchema = v.pipe(
  v.object({
    ObjectReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(
        v.any(),
        v.description('Reference of the object for which child objects are being listed.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
    ),
    MaxResults: v.optional(
      v.intersect([
        NumberResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of items to be retrieved in a single call. This is an approximate number.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the output of a <a>ListObjectChildren</a> operation.'),
)

export type BatchListObjectChildren = v.InferOutput<typeof BatchListObjectChildrenSchema>

export const BatchListAttachedIndicesSchema = v.pipe(
  v.object({
    TargetReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(v.any(), v.description('A reference to the object that has indices attached.')),
    ]),
    NextToken: v.optional(
      v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
    ),
    MaxResults: v.optional(
      v.intersect([
        NumberResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of results to retrieve.')),
      ]),
    ),
  }),
  v.description(
    'Lists indices attached to an object inside a <a>BatchRead</a> operation. For more information, see <a>ListAttachedIndices</a> and <a>BatchReadRequest$Operations</a>.',
  ),
)

export type BatchListAttachedIndices = v.InferOutput<typeof BatchListAttachedIndicesSchema>

export const BatchListObjectParentPathsSchema = v.pipe(
  v.object({
    ObjectReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(
        v.any(),
        v.description('The reference that identifies the object whose attributes will be listed.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
    ),
    MaxResults: v.optional(
      v.intersect([
        NumberResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of results to retrieve.')),
      ]),
    ),
  }),
  v.description(
    'Retrieves all available parent paths for any object type such as node, leaf node, policy node, and index node objects inside a <a>BatchRead</a> operation. For more information, see <a>ListObjectParentPaths</a> and <a>BatchReadRequest$Operations</a>.',
  ),
)

export type BatchListObjectParentPaths = v.InferOutput<typeof BatchListObjectParentPathsSchema>

export const BatchGetObjectInformationSchema = v.pipe(
  v.object({
    ObjectReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(v.any(), v.description('A reference to the object.')),
    ]),
  }),
  v.description(
    'Retrieves metadata about an object inside a <a>BatchRead</a> operation. For more information, see <a>GetObjectInformation</a> and <a>BatchReadRequest$Operations</a>.',
  ),
)

export type BatchGetObjectInformation = v.InferOutput<typeof BatchGetObjectInformationSchema>

export const AttributeNameListSchema = v.array(AttributeNameSchema)

export type AttributeNameList = v.InferOutput<typeof AttributeNameListSchema>

export const BatchGetObjectAttributesSchema = v.pipe(
  v.object({
    ObjectReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(
        v.any(),
        v.description('Reference that identifies the object whose attributes will be retrieved.'),
      ),
    ]),
    SchemaFacet: v.intersect([
      SchemaFacetSchema,
      v.pipe(
        v.any(),
        v.description(
          'Identifier for the facet whose attributes will be retrieved. See <a>SchemaFacet</a> for details.',
        ),
      ),
    ]),
    AttributeNames: v.intersect([
      AttributeNameListSchema,
      v.pipe(v.any(), v.description('List of attribute names whose values will be retrieved.')),
    ]),
  }),
  v.description(
    'Retrieves attributes within a facet that are associated with an object inside an <a>BatchRead</a> operation. For more information, see <a>GetObjectAttributes</a> and <a>BatchReadRequest$Operations</a>.',
  ),
)

export type BatchGetObjectAttributes = v.InferOutput<typeof BatchGetObjectAttributesSchema>

export const BatchListObjectParentsSchema = v.pipe(
  v.object({
    ObjectReference: ObjectReferenceSchema,
    NextToken: v.optional(
      v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
    ),
    MaxResults: v.optional(
      v.intersect([
        NumberResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Lists parent objects that are associated with a given object in pagination fashion.',
  ),
)

export type BatchListObjectParents = v.InferOutput<typeof BatchListObjectParentsSchema>

export const BatchListObjectPoliciesSchema = v.pipe(
  v.object({
    ObjectReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(
        v.any(),
        v.description('The reference that identifies the object whose attributes will be listed.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
    ),
    MaxResults: v.optional(
      v.intersect([
        NumberResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of results to retrieve.')),
      ]),
    ),
  }),
  v.description(
    'Returns policies attached to an object in pagination fashion inside a <a>BatchRead</a> operation. For more information, see <a>ListObjectPolicies</a> and <a>BatchReadRequest$Operations</a>.',
  ),
)

export type BatchListObjectPolicies = v.InferOutput<typeof BatchListObjectPoliciesSchema>

export const BatchListPolicyAttachmentsSchema = v.pipe(
  v.object({
    PolicyReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(v.any(), v.description('The reference that identifies the policy object.')),
    ]),
    NextToken: v.optional(
      v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
    ),
    MaxResults: v.optional(
      v.intersect([
        NumberResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of results to retrieve.')),
      ]),
    ),
  }),
  v.description(
    'Returns all of the <code>ObjectIdentifiers</code> to which a given policy is attached inside a <a>BatchRead</a> operation. For more information, see <a>ListPolicyAttachments</a> and <a>BatchReadRequest$Operations</a>.',
  ),
)

export type BatchListPolicyAttachments = v.InferOutput<typeof BatchListPolicyAttachmentsSchema>

export const BatchLookupPolicySchema = v.pipe(
  v.object({
    ObjectReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(
        v.any(),
        v.description('Reference that identifies the object whose policies will be looked up.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
    ),
    MaxResults: v.optional(
      v.intersect([
        NumberResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of results to retrieve.')),
      ]),
    ),
  }),
  v.description(
    'Lists all policies from the root of the Directory to the object specified inside a <a>BatchRead</a> operation. For more information, see <a>LookupPolicy</a> and <a>BatchReadRequest$Operations</a>.',
  ),
)

export type BatchLookupPolicy = v.InferOutput<typeof BatchLookupPolicySchema>

export const RangeModeSchema = v.picklist([
  'FIRST',
  'LAST',
  'LAST_BEFORE_MISSING_VALUES',
  'INCLUSIVE',
  'EXCLUSIVE',
])

export type RangeMode = v.InferOutput<typeof RangeModeSchema>

export const TypedAttributeValueRangeSchema = v.pipe(
  v.object({
    StartMode: v.intersect([
      RangeModeSchema,
      v.pipe(v.any(), v.description('The inclusive or exclusive range start.')),
    ]),
    StartValue: v.optional(
      v.intersect([
        TypedAttributeValueSchema,
        v.pipe(v.any(), v.description('The value to start the range at.')),
      ]),
    ),
    EndMode: v.intersect([
      RangeModeSchema,
      v.pipe(v.any(), v.description('The inclusive or exclusive range end.')),
    ]),
    EndValue: v.optional(
      v.intersect([
        TypedAttributeValueSchema,
        v.pipe(v.any(), v.description('The attribute value to terminate the range at.')),
      ]),
    ),
  }),
  v.description(
    'A range of attribute values. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_range_filters.html">Range Filters</a>.',
  ),
)

export type TypedAttributeValueRange = v.InferOutput<typeof TypedAttributeValueRangeSchema>

export const ObjectAttributeRangeSchema = v.pipe(
  v.partial(
    v.object({
      AttributeKey: v.intersect([
        AttributeKeySchema,
        v.pipe(v.any(), v.description('The key of the attribute that the attribute range covers.')),
      ]),
      Range: v.intersect([
        TypedAttributeValueRangeSchema,
        v.pipe(v.any(), v.description('The range of attribute values being selected.')),
      ]),
    }),
  ),
  v.description('A range of attributes.'),
)

export type ObjectAttributeRange = v.InferOutput<typeof ObjectAttributeRangeSchema>

export const ObjectAttributeRangeListSchema = v.array(ObjectAttributeRangeSchema)

export type ObjectAttributeRangeList = v.InferOutput<typeof ObjectAttributeRangeListSchema>

export const BatchListIndexSchema = v.pipe(
  v.object({
    RangesOnIndexedValues: v.optional(
      v.intersect([
        ObjectAttributeRangeListSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the ranges of indexed values that you want to query.'),
        ),
      ]),
    ),
    IndexReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(v.any(), v.description('The reference to the index to list.')),
    ]),
    MaxResults: v.optional(
      v.intersect([
        NumberResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of results to retrieve.')),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
    ),
  }),
  v.description(
    'Lists objects attached to the specified index inside a <a>BatchRead</a> operation. For more information, see <a>ListIndex</a> and <a>BatchReadRequest$Operations</a>.',
  ),
)

export type BatchListIndex = v.InferOutput<typeof BatchListIndexSchema>

export const TypedLinkAttributeRangeSchema = v.pipe(
  v.object({
    AttributeName: v.optional(
      v.intersect([
        AttributeNameSchema,
        v.pipe(v.any(), v.description('The unique name of the typed link attribute.')),
      ]),
    ),
    Range: v.intersect([
      TypedAttributeValueRangeSchema,
      v.pipe(v.any(), v.description('The range of attribute values that are being selected.')),
    ]),
  }),
  v.description('Identifies the range of attributes that are used by a specified filter.'),
)

export type TypedLinkAttributeRange = v.InferOutput<typeof TypedLinkAttributeRangeSchema>

export const TypedLinkAttributeRangeListSchema = v.array(TypedLinkAttributeRangeSchema)

export type TypedLinkAttributeRangeList = v.InferOutput<typeof TypedLinkAttributeRangeListSchema>

export const BatchListOutgoingTypedLinksSchema = v.pipe(
  v.object({
    ObjectReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(
        v.any(),
        v.description('The reference that identifies the object whose attributes will be listed.'),
      ),
    ]),
    FilterAttributeRanges: v.optional(
      v.intersect([
        TypedLinkAttributeRangeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
          ),
        ),
      ]),
    ),
    FilterTypedLink: v.optional(
      v.intersect([
        TypedLinkSchemaAndFacetNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters are interpreted in the order of the attributes defined on the typed link facet, not the order they are supplied to any API calls.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
    ),
    MaxResults: v.optional(
      v.intersect([
        NumberResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of results to retrieve.')),
      ]),
    ),
  }),
  v.description(
    'Returns a paginated list of all the outgoing <a>TypedLinkSpecifier</a> information for an object inside a <a>BatchRead</a> operation. For more information, see <a>ListOutgoingTypedLinks</a> and <a>BatchReadRequest$Operations</a>.',
  ),
)

export type BatchListOutgoingTypedLinks = v.InferOutput<typeof BatchListOutgoingTypedLinksSchema>

export const BatchListIncomingTypedLinksSchema = v.pipe(
  v.object({
    ObjectReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(
        v.any(),
        v.description('The reference that identifies the object whose attributes will be listed.'),
      ),
    ]),
    FilterAttributeRanges: v.optional(
      v.intersect([
        TypedLinkAttributeRangeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
          ),
        ),
      ]),
    ),
    FilterTypedLink: v.optional(
      v.intersect([
        TypedLinkSchemaAndFacetNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
    ),
    MaxResults: v.optional(
      v.intersect([
        NumberResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of results to retrieve.')),
      ]),
    ),
  }),
  v.description(
    'Returns a paginated list of all the incoming <a>TypedLinkSpecifier</a> information for an object inside a <a>BatchRead</a> operation. For more information, see <a>ListIncomingTypedLinks</a> and <a>BatchReadRequest$Operations</a>.',
  ),
)

export type BatchListIncomingTypedLinks = v.InferOutput<typeof BatchListIncomingTypedLinksSchema>

export const BatchGetLinkAttributesSchema = v.pipe(
  v.object({
    TypedLinkSpecifier: v.intersect([
      TypedLinkSpecifierSchema,
      v.pipe(v.any(), v.description('Allows a typed link specifier to be accepted as input.')),
    ]),
    AttributeNames: v.intersect([
      AttributeNameListSchema,
      v.pipe(v.any(), v.description('A list of attribute names whose values will be retrieved.')),
    ]),
  }),
  v.description(
    'Retrieves attributes that are associated with a typed link inside a <a>BatchRead</a> operation. For more information, see <a>GetLinkAttributes</a> and <a>BatchReadRequest$Operations</a>.',
  ),
)

export type BatchGetLinkAttributes = v.InferOutput<typeof BatchGetLinkAttributesSchema>

export const BatchReadOperationSchema = v.pipe(
  v.partial(
    v.object({
      ListObjectAttributes: v.intersect([
        BatchListObjectAttributesSchema,
        v.pipe(v.any(), v.description('Lists all attributes that are associated with an object.')),
      ]),
      ListObjectChildren: v.intersect([
        BatchListObjectChildrenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns a paginated list of child objects that are associated with a given object.',
          ),
        ),
      ]),
      ListAttachedIndices: v.intersect([
        BatchListAttachedIndicesSchema,
        v.pipe(v.any(), v.description('Lists indices attached to an object.')),
      ]),
      ListObjectParentPaths: v.intersect([
        BatchListObjectParentPathsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Retrieves all available parent paths for any object type such as node, leaf node, policy node, and index node objects. For more information about objects, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directorystructure.html">Directory Structure</a>.',
          ),
        ),
      ]),
      GetObjectInformation: v.intersect([
        BatchGetObjectInformationSchema,
        v.pipe(v.any(), v.description('Retrieves metadata about an object.')),
      ]),
      GetObjectAttributes: v.intersect([
        BatchGetObjectAttributesSchema,
        v.pipe(
          v.any(),
          v.description('Retrieves attributes within a facet that are associated with an object.'),
        ),
      ]),
      ListObjectParents: v.intersect([
        BatchListObjectParentsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Lists parent objects that are associated with a given object in pagination fashion.',
          ),
        ),
      ]),
      ListObjectPolicies: v.intersect([
        BatchListObjectPoliciesSchema,
        v.pipe(
          v.any(),
          v.description('Returns policies attached to an object in pagination fashion.'),
        ),
      ]),
      ListPolicyAttachments: v.intersect([
        BatchListPolicyAttachmentsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns all of the <code>ObjectIdentifiers</code> to which a given policy is attached.',
          ),
        ),
      ]),
      LookupPolicy: v.intersect([
        BatchLookupPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'Lists all policies from the root of the <a>Directory</a> to the object specified. If there are no policies present, an empty list is returned. If policies are present, and if some objects don\'t have the policies attached, it returns the <code>ObjectIdentifier</code> for such objects. If policies are present, it returns <code>ObjectIdentifier</code>, <code>policyId</code>, and <code>policyType</code>. Paths that don\'t lead to the root from the target object are ignored. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
          ),
        ),
      ]),
      ListIndex: v.intersect([
        BatchListIndexSchema,
        v.pipe(v.any(), v.description('Lists objects attached to the specified index.')),
      ]),
      ListOutgoingTypedLinks: v.intersect([
        BatchListOutgoingTypedLinksSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns a paginated list of all the outgoing <a>TypedLinkSpecifier</a> information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
          ),
        ),
      ]),
      ListIncomingTypedLinks: v.intersect([
        BatchListIncomingTypedLinksSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns a paginated list of all the incoming <a>TypedLinkSpecifier</a> information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
          ),
        ),
      ]),
      GetLinkAttributes: v.intersect([
        BatchGetLinkAttributesSchema,
        v.pipe(
          v.any(),
          v.description('Retrieves attributes that are associated with a typed link.'),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a <code>BatchRead</code> operation.'),
)

export type BatchReadOperation = v.InferOutput<typeof BatchReadOperationSchema>

export const BatchCreateObjectResponseSchema = v.pipe(
  v.partial(
    v.object({
      ObjectIdentifier: v.intersect([
        ObjectIdentifierSchema,
        v.pipe(v.any(), v.description('The ID that is associated with the object.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <a>CreateObject</a> response operation.'),
)

export type BatchCreateObjectResponse = v.InferOutput<typeof BatchCreateObjectResponseSchema>

export const BatchAttachObjectResponseSchema = v.pipe(
  v.partial(
    v.object({
      attachedObjectIdentifier: v.intersect([
        ObjectIdentifierSchema,
        v.pipe(
          v.any(),
          v.description('The <code>ObjectIdentifier</code> of the object that has been attached.'),
        ),
      ]),
    }),
  ),
  v.description('Represents the output batch <a>AttachObject</a> response operation.'),
)

export type BatchAttachObjectResponse = v.InferOutput<typeof BatchAttachObjectResponseSchema>

export const BatchDetachObjectResponseSchema = v.pipe(
  v.partial(
    v.object({
      detachedObjectIdentifier: v.intersect([
        ObjectIdentifierSchema,
        v.pipe(v.any(), v.description('The <code>ObjectIdentifier</code> of the detached object.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <a>DetachObject</a> response operation.'),
)

export type BatchDetachObjectResponse = v.InferOutput<typeof BatchDetachObjectResponseSchema>

export const BatchUpdateObjectAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      ObjectIdentifier: v.intersect([
        ObjectIdentifierSchema,
        v.pipe(v.any(), v.description('ID that is associated with the object.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <code>BatchUpdate</code> response operation.'),
)

export type BatchUpdateObjectAttributesResponse = v.InferOutput<
  typeof BatchUpdateObjectAttributesResponseSchema
>

export const BatchDeleteObjectResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the output of a <a>DeleteObject</a> response operation.'),
)

export type BatchDeleteObjectResponse = v.InferOutput<typeof BatchDeleteObjectResponseSchema>

export const BatchAddFacetToObjectResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The result of a batch add facet to object operation.'),
)

export type BatchAddFacetToObjectResponse = v.InferOutput<
  typeof BatchAddFacetToObjectResponseSchema
>

export const BatchRemoveFacetFromObjectResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty result that represents success.'),
)

export type BatchRemoveFacetFromObjectResponse = v.InferOutput<
  typeof BatchRemoveFacetFromObjectResponseSchema
>

export const BatchAttachPolicyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the output of an <a>AttachPolicy</a> response operation.'),
)

export type BatchAttachPolicyResponse = v.InferOutput<typeof BatchAttachPolicyResponseSchema>

export const BatchDetachPolicyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the output of a <a>DetachPolicy</a> response operation.'),
)

export type BatchDetachPolicyResponse = v.InferOutput<typeof BatchDetachPolicyResponseSchema>

export const BatchCreateIndexResponseSchema = v.pipe(
  v.partial(
    v.object({
      ObjectIdentifier: v.intersect([
        ObjectIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>ObjectIdentifier</code> of the index created by this operation.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a <a>CreateIndex</a> response operation.'),
)

export type BatchCreateIndexResponse = v.InferOutput<typeof BatchCreateIndexResponseSchema>

export const BatchAttachToIndexResponseSchema = v.pipe(
  v.partial(
    v.object({
      AttachedObjectIdentifier: v.intersect([
        ObjectIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>ObjectIdentifier</code> of the object that was attached to the index.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a <a>AttachToIndex</a> response operation.'),
)

export type BatchAttachToIndexResponse = v.InferOutput<typeof BatchAttachToIndexResponseSchema>

export const BatchDetachFromIndexResponseSchema = v.pipe(
  v.partial(
    v.object({
      DetachedObjectIdentifier: v.intersect([
        ObjectIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>ObjectIdentifier</code> of the object that was detached from the index.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a <a>DetachFromIndex</a> response operation.'),
)

export type BatchDetachFromIndexResponse = v.InferOutput<typeof BatchDetachFromIndexResponseSchema>

export const BatchAttachTypedLinkResponseSchema = v.pipe(
  v.partial(
    v.object({
      TypedLinkSpecifier: v.intersect([
        TypedLinkSpecifierSchema,
        v.pipe(v.any(), v.description('Returns a typed link specifier as output.')),
      ]),
    }),
  ),
  v.description('Represents the output of a <a>AttachTypedLink</a> response operation.'),
)

export type BatchAttachTypedLinkResponse = v.InferOutput<typeof BatchAttachTypedLinkResponseSchema>

export const BatchDetachTypedLinkResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the output of a <a>DetachTypedLink</a> response operation.'),
)

export type BatchDetachTypedLinkResponse = v.InferOutput<typeof BatchDetachTypedLinkResponseSchema>

export const BatchUpdateLinkAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the output of a <a>UpdateLinkAttributes</a> response operation.'),
)

export type BatchUpdateLinkAttributesResponse = v.InferOutput<
  typeof BatchUpdateLinkAttributesResponseSchema
>

export const BatchWriteOperationResponseSchema = v.pipe(
  v.partial(
    v.object({
      CreateObject: v.intersect([
        BatchCreateObjectResponseSchema,
        v.pipe(v.any(), v.description('Creates an object in a <a>Directory</a>.')),
      ]),
      AttachObject: v.intersect([
        BatchAttachObjectResponseSchema,
        v.pipe(v.any(), v.description('Attaches an object to a <a>Directory</a>.')),
      ]),
      DetachObject: v.intersect([
        BatchDetachObjectResponseSchema,
        v.pipe(v.any(), v.description('Detaches an object from a <a>Directory</a>.')),
      ]),
      UpdateObjectAttributes: v.intersect([
        BatchUpdateObjectAttributesResponseSchema,
        v.pipe(v.any(), v.description('Updates a given object’s attributes.')),
      ]),
      DeleteObject: v.intersect([
        BatchDeleteObjectResponseSchema,
        v.pipe(v.any(), v.description('Deletes an object in a <a>Directory</a>.')),
      ]),
      AddFacetToObject: v.intersect([
        BatchAddFacetToObjectResponseSchema,
        v.pipe(v.any(), v.description('The result of an add facet to object batch operation.')),
      ]),
      RemoveFacetFromObject: v.intersect([
        BatchRemoveFacetFromObjectResponseSchema,
        v.pipe(v.any(), v.description('The result of a batch remove facet from object operation.')),
      ]),
      AttachPolicy: v.intersect([
        BatchAttachPolicyResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            'Attaches a policy object to a regular object. An object can have a limited number of attached policies.',
          ),
        ),
      ]),
      DetachPolicy: v.intersect([
        BatchDetachPolicyResponseSchema,
        v.pipe(v.any(), v.description('Detaches a policy from a <a>Directory</a>.')),
      ]),
      CreateIndex: v.intersect([
        BatchCreateIndexResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            'Creates an index object. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/indexing_search.htm">Indexing and search</a> for more information.',
          ),
        ),
      ]),
      AttachToIndex: v.intersect([
        BatchAttachToIndexResponseSchema,
        v.pipe(v.any(), v.description('Attaches the specified object to the specified index.')),
      ]),
      DetachFromIndex: v.intersect([
        BatchDetachFromIndexResponseSchema,
        v.pipe(v.any(), v.description('Detaches the specified object from the specified index.')),
      ]),
      AttachTypedLink: v.intersect([
        BatchAttachTypedLinkResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            'Attaches a typed link to a specified source and target object. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
          ),
        ),
      ]),
      DetachTypedLink: v.intersect([
        BatchDetachTypedLinkResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            'Detaches a typed link from a specified source and target object. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
          ),
        ),
      ]),
      UpdateLinkAttributes: v.intersect([
        BatchUpdateLinkAttributesResponseSchema,
        v.pipe(
          v.any(),
          v.description('Represents the output of a <code>BatchWrite</code> response operation.'),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a <code>BatchWrite</code> response operation.'),
)

export type BatchWriteOperationResponse = v.InferOutput<typeof BatchWriteOperationResponseSchema>

export const BatchWriteOperationResponseListSchema = v.array(BatchWriteOperationResponseSchema)

export type BatchWriteOperationResponseList = v.InferOutput<
  typeof BatchWriteOperationResponseListSchema
>

export const BatchWriteResponseSchema = v.partial(
  v.object({
    Responses: v.intersect([
      BatchWriteOperationResponseListSchema,
      v.pipe(v.any(), v.description('A list of all the responses for each batch write.')),
    ]),
  }),
)

export type BatchWriteResponse = v.InferOutput<typeof BatchWriteResponseSchema>

export const BatchReferenceNameSchema = v.string()

export type BatchReferenceName = v.InferOutput<typeof BatchReferenceNameSchema>

export const BatchCreateObjectSchema = v.pipe(
  v.object({
    SchemaFacet: v.intersect([
      SchemaFacetListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>FacetArns</code> that will be associated with the object. For more information, see <a>arns</a>.',
        ),
      ),
    ]),
    ObjectAttributeList: v.intersect([
      AttributeKeyAndValueListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An attribute map, which contains an attribute ARN as the key and attribute value as the map value.',
        ),
      ),
    ]),
    ParentReference: v.optional(
      v.intersect([
        ObjectReferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, the parent reference to which this object will be attached.',
          ),
        ),
      ]),
    ),
    LinkName: v.optional(
      v.intersect([LinkNameSchema, v.pipe(v.any(), v.description('The name of the link.'))]),
    ),
    BatchReferenceName: v.optional(
      v.intersect([
        BatchReferenceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The batch reference name. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/transaction_support.html">Transaction Support</a> for more information.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the output of a <a>CreateObject</a> operation.'),
)

export type BatchCreateObject = v.InferOutput<typeof BatchCreateObjectSchema>

export const BatchAttachObjectSchema = v.pipe(
  v.object({
    ParentReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(v.any(), v.description('The parent object reference.')),
    ]),
    ChildReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(
        v.any(),
        v.description('The child object reference that is to be attached to the object.'),
      ),
    ]),
    LinkName: v.intersect([
      LinkNameSchema,
      v.pipe(v.any(), v.description('The name of the link.')),
    ]),
  }),
  v.description('Represents the output of an <a>AttachObject</a> operation.'),
)

export type BatchAttachObject = v.InferOutput<typeof BatchAttachObjectSchema>

export const BatchDetachObjectSchema = v.pipe(
  v.object({
    ParentReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(
        v.any(),
        v.description(
          'Parent reference from which the object with the specified link name is detached.',
        ),
      ),
    ]),
    LinkName: v.intersect([
      LinkNameSchema,
      v.pipe(v.any(), v.description('The name of the link.')),
    ]),
    BatchReferenceName: v.optional(
      v.intersect([
        BatchReferenceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The batch reference name. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/transaction_support.html">Transaction Support</a> for more information.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the output of a <a>DetachObject</a> operation.'),
)

export type BatchDetachObject = v.InferOutput<typeof BatchDetachObjectSchema>

export const UpdateActionTypeSchema = v.picklist(['CREATE_OR_UPDATE', 'DELETE'])

export type UpdateActionType = v.InferOutput<typeof UpdateActionTypeSchema>

export const ObjectAttributeActionSchema = v.pipe(
  v.partial(
    v.object({
      ObjectAttributeActionType: v.intersect([
        UpdateActionTypeSchema,
        v.pipe(
          v.any(),
          v.description('A type that can be either <code>Update</code> or <code>Delete</code>.'),
        ),
      ]),
      ObjectAttributeUpdateValue: v.intersect([
        TypedAttributeValueSchema,
        v.pipe(v.any(), v.description('The value that you want to update to.')),
      ]),
    }),
  ),
  v.description('The action to take on the object attribute.'),
)

export type ObjectAttributeAction = v.InferOutput<typeof ObjectAttributeActionSchema>

export const ObjectAttributeUpdateSchema = v.pipe(
  v.partial(
    v.object({
      ObjectAttributeKey: v.intersect([
        AttributeKeySchema,
        v.pipe(v.any(), v.description('The key of the attribute being updated.')),
      ]),
      ObjectAttributeAction: v.intersect([
        ObjectAttributeActionSchema,
        v.pipe(v.any(), v.description('The action to perform as part of the attribute update.')),
      ]),
    }),
  ),
  v.description('Structure that contains attribute update information.'),
)

export type ObjectAttributeUpdate = v.InferOutput<typeof ObjectAttributeUpdateSchema>

export const ObjectAttributeUpdateListSchema = v.array(ObjectAttributeUpdateSchema)

export type ObjectAttributeUpdateList = v.InferOutput<typeof ObjectAttributeUpdateListSchema>

export const BatchUpdateObjectAttributesSchema = v.pipe(
  v.object({
    ObjectReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(v.any(), v.description('Reference that identifies the object.')),
    ]),
    AttributeUpdates: v.intersect([
      ObjectAttributeUpdateListSchema,
      v.pipe(v.any(), v.description('Attributes update structure.')),
    ]),
  }),
  v.description('Represents the output of a <code>BatchUpdate</code> operation. '),
)

export type BatchUpdateObjectAttributes = v.InferOutput<typeof BatchUpdateObjectAttributesSchema>

export const BatchDeleteObjectSchema = v.pipe(
  v.object({
    ObjectReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(v.any(), v.description('The reference that identifies the object.')),
    ]),
  }),
  v.description('Represents the output of a <a>DeleteObject</a> operation.'),
)

export type BatchDeleteObject = v.InferOutput<typeof BatchDeleteObjectSchema>

export const BatchAddFacetToObjectSchema = v.pipe(
  v.object({
    SchemaFacet: v.intersect([
      SchemaFacetSchema,
      v.pipe(v.any(), v.description('Represents the facet being added to the object.')),
    ]),
    ObjectAttributeList: v.intersect([
      AttributeKeyAndValueListSchema,
      v.pipe(v.any(), v.description('The attributes to set on the object.')),
    ]),
    ObjectReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(v.any(), v.description('A reference to the object being mutated.')),
    ]),
  }),
  v.description('Represents the output of a batch add facet to object operation.'),
)

export type BatchAddFacetToObject = v.InferOutput<typeof BatchAddFacetToObjectSchema>

export const BatchRemoveFacetFromObjectSchema = v.pipe(
  v.object({
    SchemaFacet: v.intersect([
      SchemaFacetSchema,
      v.pipe(v.any(), v.description('The facet to remove from the object.')),
    ]),
    ObjectReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(v.any(), v.description('A reference to the object whose facet will be removed.')),
    ]),
  }),
  v.description('A batch operation to remove a facet from an object.'),
)

export type BatchRemoveFacetFromObject = v.InferOutput<typeof BatchRemoveFacetFromObjectSchema>

export const BatchAttachPolicySchema = v.pipe(
  v.object({
    PolicyReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(v.any(), v.description('The reference that is associated with the policy object.')),
    ]),
    ObjectReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The reference that identifies the object to which the policy will be attached.',
        ),
      ),
    ]),
  }),
  v.description(
    'Attaches a policy object to a regular object inside a <a>BatchRead</a> operation. For more information, see <a>AttachPolicy</a> and <a>BatchReadRequest$Operations</a>.',
  ),
)

export type BatchAttachPolicy = v.InferOutput<typeof BatchAttachPolicySchema>

export const BatchDetachPolicySchema = v.pipe(
  v.object({
    PolicyReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(v.any(), v.description('Reference that identifies the policy object.')),
    ]),
    ObjectReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(
        v.any(),
        v.description('Reference that identifies the object whose policy object will be detached.'),
      ),
    ]),
  }),
  v.description(
    'Detaches the specified policy from the specified directory inside a <a>BatchWrite</a> operation. For more information, see <a>DetachPolicy</a> and <a>BatchWriteRequest$Operations</a>.',
  ),
)

export type BatchDetachPolicy = v.InferOutput<typeof BatchDetachPolicySchema>

export const AttributeKeyListSchema = v.array(AttributeKeySchema)

export type AttributeKeyList = v.InferOutput<typeof AttributeKeyListSchema>

export const BoolSchema = v.boolean()

export type Bool = v.InferOutput<typeof BoolSchema>

export const BatchCreateIndexSchema = v.pipe(
  v.object({
    OrderedIndexedAttributeList: v.intersect([
      AttributeKeyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the attributes that should be indexed on. Currently only a single attribute is supported.',
        ),
      ),
    ]),
    IsUnique: v.intersect([
      BoolSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the attribute that is being indexed has unique values or not.',
        ),
      ),
    ]),
    ParentReference: v.optional(
      v.intersect([
        ObjectReferenceSchema,
        v.pipe(
          v.any(),
          v.description('A reference to the parent object that contains the index object.'),
        ),
      ]),
    ),
    LinkName: v.optional(
      v.intersect([
        LinkNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the link between the parent object and the index object.'),
        ),
      ]),
    ),
    BatchReferenceName: v.optional(
      v.intersect([
        BatchReferenceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The batch reference name. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/transaction_support.html">Transaction Support</a> for more information.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Creates an index object inside of a <a>BatchRead</a> operation. For more information, see <a>CreateIndex</a> and <a>BatchReadRequest$Operations</a>.',
  ),
)

export type BatchCreateIndex = v.InferOutput<typeof BatchCreateIndexSchema>

export const BatchAttachToIndexSchema = v.pipe(
  v.object({
    IndexReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(
        v.any(),
        v.description('A reference to the index that you are attaching the object to.'),
      ),
    ]),
    TargetReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(
        v.any(),
        v.description('A reference to the object that you are attaching to the index.'),
      ),
    ]),
  }),
  v.description(
    'Attaches the specified object to the specified index inside a <a>BatchRead</a> operation. For more information, see <a>AttachToIndex</a> and <a>BatchReadRequest$Operations</a>.',
  ),
)

export type BatchAttachToIndex = v.InferOutput<typeof BatchAttachToIndexSchema>

export const BatchDetachFromIndexSchema = v.pipe(
  v.object({
    IndexReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(v.any(), v.description('A reference to the index object.')),
    ]),
    TargetReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(v.any(), v.description('A reference to the object being detached from the index.')),
    ]),
  }),
  v.description(
    'Detaches the specified object from the specified index inside a <a>BatchRead</a> operation. For more information, see <a>DetachFromIndex</a> and <a>BatchReadRequest$Operations</a>.',
  ),
)

export type BatchDetachFromIndex = v.InferOutput<typeof BatchDetachFromIndexSchema>

export const BatchAttachTypedLinkSchema = v.pipe(
  v.object({
    SourceObjectReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(
        v.any(),
        v.description('Identifies the source object that the typed link will attach to.'),
      ),
    ]),
    TargetObjectReference: v.intersect([
      ObjectReferenceSchema,
      v.pipe(
        v.any(),
        v.description('Identifies the target object that the typed link will attach to.'),
      ),
    ]),
    TypedLinkFacet: v.intersect([
      TypedLinkSchemaAndFacetNameSchema,
      v.pipe(
        v.any(),
        v.description('Identifies the typed link facet that is associated with the typed link.'),
      ),
    ]),
    Attributes: v.intersect([
      AttributeNameAndValueListSchema,
      v.pipe(
        v.any(),
        v.description('A set of attributes that are associated with the typed link.'),
      ),
    ]),
  }),
  v.description(
    'Attaches a typed link to a specified source and target object inside a <a>BatchRead</a> operation. For more information, see <a>AttachTypedLink</a> and <a>BatchReadRequest$Operations</a>.',
  ),
)

export type BatchAttachTypedLink = v.InferOutput<typeof BatchAttachTypedLinkSchema>

export const BatchDetachTypedLinkSchema = v.pipe(
  v.object({
    TypedLinkSpecifier: v.intersect([
      TypedLinkSpecifierSchema,
      v.pipe(v.any(), v.description('Used to accept a typed link specifier as input.')),
    ]),
  }),
  v.description(
    'Detaches a typed link from a specified source and target object inside a <a>BatchRead</a> operation. For more information, see <a>DetachTypedLink</a> and <a>BatchReadRequest$Operations</a>.',
  ),
)

export type BatchDetachTypedLink = v.InferOutput<typeof BatchDetachTypedLinkSchema>

export const LinkAttributeActionSchema = v.pipe(
  v.partial(
    v.object({
      AttributeActionType: v.intersect([
        UpdateActionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A type that can be either <code>UPDATE_OR_CREATE</code> or <code>DELETE</code>.',
          ),
        ),
      ]),
      AttributeUpdateValue: v.intersect([
        TypedAttributeValueSchema,
        v.pipe(v.any(), v.description('The value that you want to update to.')),
      ]),
    }),
  ),
  v.description(
    'The action to take on a typed link attribute value. Updates are only supported for attributes which don’t contribute to link identity.',
  ),
)

export type LinkAttributeAction = v.InferOutput<typeof LinkAttributeActionSchema>

export const LinkAttributeUpdateSchema = v.pipe(
  v.partial(
    v.object({
      AttributeKey: v.intersect([
        AttributeKeySchema,
        v.pipe(v.any(), v.description('The key of the attribute being updated.')),
      ]),
      AttributeAction: v.intersect([
        LinkAttributeActionSchema,
        v.pipe(v.any(), v.description('The action to perform as part of the attribute update.')),
      ]),
    }),
  ),
  v.description('Structure that contains attribute update information.'),
)

export type LinkAttributeUpdate = v.InferOutput<typeof LinkAttributeUpdateSchema>

export const LinkAttributeUpdateListSchema = v.array(LinkAttributeUpdateSchema)

export type LinkAttributeUpdateList = v.InferOutput<typeof LinkAttributeUpdateListSchema>

export const BatchUpdateLinkAttributesSchema = v.pipe(
  v.object({
    TypedLinkSpecifier: v.intersect([
      TypedLinkSpecifierSchema,
      v.pipe(v.any(), v.description('Allows a typed link specifier to be accepted as input.')),
    ]),
    AttributeUpdates: v.intersect([
      LinkAttributeUpdateListSchema,
      v.pipe(v.any(), v.description('The attributes update structure.')),
    ]),
  }),
  v.description(
    'Updates a given typed link’s attributes inside a <a>BatchRead</a> operation. Attributes to be updated must not contribute to the typed link’s identity, as defined by its <code>IdentityAttributeOrder</code>. For more information, see <a>UpdateLinkAttributes</a> and <a>BatchReadRequest$Operations</a>.',
  ),
)

export type BatchUpdateLinkAttributes = v.InferOutput<typeof BatchUpdateLinkAttributesSchema>

export const BatchWriteOperationSchema = v.pipe(
  v.partial(
    v.object({
      CreateObject: v.intersect([
        BatchCreateObjectSchema,
        v.pipe(v.any(), v.description('Creates an object.')),
      ]),
      AttachObject: v.intersect([
        BatchAttachObjectSchema,
        v.pipe(v.any(), v.description('Attaches an object to a <a>Directory</a>.')),
      ]),
      DetachObject: v.intersect([
        BatchDetachObjectSchema,
        v.pipe(v.any(), v.description('Detaches an object from a <a>Directory</a>.')),
      ]),
      UpdateObjectAttributes: v.intersect([
        BatchUpdateObjectAttributesSchema,
        v.pipe(v.any(), v.description("Updates a given object's attributes.")),
      ]),
      DeleteObject: v.intersect([
        BatchDeleteObjectSchema,
        v.pipe(v.any(), v.description('Deletes an object in a <a>Directory</a>.')),
      ]),
      AddFacetToObject: v.intersect([
        BatchAddFacetToObjectSchema,
        v.pipe(v.any(), v.description('A batch operation that adds a facet to an object.')),
      ]),
      RemoveFacetFromObject: v.intersect([
        BatchRemoveFacetFromObjectSchema,
        v.pipe(v.any(), v.description('A batch operation that removes a facet from an object.')),
      ]),
      AttachPolicy: v.intersect([
        BatchAttachPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'Attaches a policy object to a regular object. An object can have a limited number of attached policies.',
          ),
        ),
      ]),
      DetachPolicy: v.intersect([
        BatchDetachPolicySchema,
        v.pipe(v.any(), v.description('Detaches a policy from a <a>Directory</a>.')),
      ]),
      CreateIndex: v.intersect([
        BatchCreateIndexSchema,
        v.pipe(
          v.any(),
          v.description(
            'Creates an index object. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/indexing_search.htm">Indexing and search</a> for more information.',
          ),
        ),
      ]),
      AttachToIndex: v.intersect([
        BatchAttachToIndexSchema,
        v.pipe(v.any(), v.description('Attaches the specified object to the specified index.')),
      ]),
      DetachFromIndex: v.intersect([
        BatchDetachFromIndexSchema,
        v.pipe(v.any(), v.description('Detaches the specified object from the specified index.')),
      ]),
      AttachTypedLink: v.intersect([
        BatchAttachTypedLinkSchema,
        v.pipe(
          v.any(),
          v.description(
            'Attaches a typed link to a specified source and target object. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
          ),
        ),
      ]),
      DetachTypedLink: v.intersect([
        BatchDetachTypedLinkSchema,
        v.pipe(
          v.any(),
          v.description(
            'Detaches a typed link from a specified source and target object. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
          ),
        ),
      ]),
      UpdateLinkAttributes: v.intersect([
        BatchUpdateLinkAttributesSchema,
        v.pipe(v.any(), v.description("Updates a given object's attributes.")),
      ]),
    }),
  ),
  v.description('Represents the output of a <code>BatchWrite</code> operation. '),
)

export type BatchWriteOperation = v.InferOutput<typeof BatchWriteOperationSchema>

export const BatchWriteExceptionSchema = v.any()

export type BatchWriteException = v.InferOutput<typeof BatchWriteExceptionSchema>

export const DirectoryArnSchema = v.string()

export type DirectoryArn = v.InferOutput<typeof DirectoryArnSchema>

export const DirectoryNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9._-]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type DirectoryName = v.InferOutput<typeof DirectoryNameSchema>

export const CreateDirectoryResponseSchema = v.object({
  DirectoryArn: v.intersect([
    DirectoryArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN that is associated with the <a>Directory</a>. For more information, see <a>arns</a>.',
      ),
    ),
  ]),
  Name: v.intersect([
    DirectoryNameSchema,
    v.pipe(v.any(), v.description('The name of the <a>Directory</a>.')),
  ]),
  ObjectIdentifier: v.intersect([
    ObjectIdentifierSchema,
    v.pipe(v.any(), v.description('The root object node of the created directory.')),
  ]),
  AppliedSchemaArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the published schema in the <a>Directory</a>. Once a published schema is copied into the directory, it has its own ARN, which is referred to applied schema ARN. For more information, see <a>arns</a>.',
      ),
    ),
  ]),
})

export type CreateDirectoryResponse = v.InferOutput<typeof CreateDirectoryResponseSchema>

export const DirectoryAlreadyExistsExceptionSchema = v.any()

export type DirectoryAlreadyExistsException = v.InferOutput<
  typeof DirectoryAlreadyExistsExceptionSchema
>

export const CreateFacetResponseSchema = v.partial(v.object({}))

export type CreateFacetResponse = v.InferOutput<typeof CreateFacetResponseSchema>

export const FacetAttributeTypeSchema = v.picklist([
  'STRING',
  'BINARY',
  'BOOLEAN',
  'NUMBER',
  'DATETIME',
  'VARIANT',
])

export type FacetAttributeType = v.InferOutput<typeof FacetAttributeTypeSchema>

export const RuleTypeSchema = v.picklist([
  'BINARY_LENGTH',
  'NUMBER_COMPARISON',
  'STRING_FROM_SET',
  'STRING_LENGTH',
])

export type RuleType = v.InferOutput<typeof RuleTypeSchema>

export const RuleParameterValueSchema = v.string()

export type RuleParameterValue = v.InferOutput<typeof RuleParameterValueSchema>

export const RuleParameterMapSchema = v.record(v.string(), RuleParameterValueSchema)

export type RuleParameterMap = v.InferOutput<typeof RuleParameterMapSchema>

export const RuleSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        RuleTypeSchema,
        v.pipe(v.any(), v.description('The type of attribute validation rule.')),
      ]),
      Parameters: v.intersect([
        RuleParameterMapSchema,
        v.pipe(
          v.any(),
          v.description('The minimum and maximum parameters that are associated with the rule.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains an Amazon Resource Name (ARN) and parameters that are associated with the rule.',
  ),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const RuleMapSchema = v.record(v.string(), RuleSchema)

export type RuleMap = v.InferOutput<typeof RuleMapSchema>

export const FacetAttributeDefinitionSchema = v.pipe(
  v.object({
    Type: v.intersect([
      FacetAttributeTypeSchema,
      v.pipe(v.any(), v.description('The type of the attribute.')),
    ]),
    DefaultValue: v.optional(
      v.intersect([
        TypedAttributeValueSchema,
        v.pipe(v.any(), v.description('The default value of the attribute (if configured).')),
      ]),
    ),
    IsImmutable: v.optional(
      v.intersect([
        BoolSchema,
        v.pipe(v.any(), v.description('Whether the attribute is mutable or not.')),
      ]),
    ),
    Rules: v.optional(
      v.intersect([
        RuleMapSchema,
        v.pipe(v.any(), v.description('Validation rules attached to the attribute definition.')),
      ]),
    ),
  }),
  v.description(
    'A facet attribute definition. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
  ),
)

export type FacetAttributeDefinition = v.InferOutput<typeof FacetAttributeDefinitionSchema>

export const FacetAttributeReferenceSchema = v.pipe(
  v.object({
    TargetFacetName: v.intersect([
      FacetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The target facet name that is associated with the facet reference. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
        ),
      ),
    ]),
    TargetAttributeName: v.intersect([
      AttributeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The target attribute name that is associated with the facet reference. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
        ),
      ),
    ]),
  }),
  v.description(
    'The facet attribute reference that specifies the attribute definition that contains the attribute facet name and attribute name.',
  ),
)

export type FacetAttributeReference = v.InferOutput<typeof FacetAttributeReferenceSchema>

export const RequiredAttributeBehaviorSchema = v.picklist(['REQUIRED_ALWAYS', 'NOT_REQUIRED'])

export type RequiredAttributeBehavior = v.InferOutput<typeof RequiredAttributeBehaviorSchema>

export const FacetAttributeSchema = v.pipe(
  v.object({
    Name: v.intersect([
      AttributeNameSchema,
      v.pipe(v.any(), v.description('The name of the facet attribute.')),
    ]),
    AttributeDefinition: v.optional(
      v.intersect([
        FacetAttributeDefinitionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A facet attribute consists of either a definition or a reference. This structure contains the attribute definition. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
          ),
        ),
      ]),
    ),
    AttributeReference: v.optional(
      v.intersect([
        FacetAttributeReferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            'An attribute reference that is associated with the attribute. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
          ),
        ),
      ]),
    ),
    RequiredBehavior: v.optional(
      v.intersect([
        RequiredAttributeBehaviorSchema,
        v.pipe(v.any(), v.description('The required behavior of the <code>FacetAttribute</code>.')),
      ]),
    ),
  }),
  v.description('An attribute that is associated with the <a>Facet</a>.'),
)

export type FacetAttribute = v.InferOutput<typeof FacetAttributeSchema>

export const FacetAlreadyExistsExceptionSchema = v.any()

export type FacetAlreadyExistsException = v.InferOutput<typeof FacetAlreadyExistsExceptionSchema>

export const InvalidRuleExceptionSchema = v.any()

export type InvalidRuleException = v.InferOutput<typeof InvalidRuleExceptionSchema>

export const CreateIndexResponseSchema = v.partial(
  v.object({
    ObjectIdentifier: v.intersect([
      ObjectIdentifierSchema,
      v.pipe(
        v.any(),
        v.description('The <code>ObjectIdentifier</code> of the index created by this operation.'),
      ),
    ]),
  }),
)

export type CreateIndexResponse = v.InferOutput<typeof CreateIndexResponseSchema>

export const UnsupportedIndexTypeExceptionSchema = v.any()

export type UnsupportedIndexTypeException = v.InferOutput<
  typeof UnsupportedIndexTypeExceptionSchema
>

export const CreateObjectResponseSchema = v.partial(
  v.object({
    ObjectIdentifier: v.intersect([
      ObjectIdentifierSchema,
      v.pipe(v.any(), v.description('The identifier that is associated with the object.')),
    ]),
  }),
)

export type CreateObjectResponse = v.InferOutput<typeof CreateObjectResponseSchema>

export const CreateSchemaResponseSchema = v.partial(
  v.object({
    SchemaArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
        ),
      ),
    ]),
  }),
)

export type CreateSchemaResponse = v.InferOutput<typeof CreateSchemaResponseSchema>

export const CreateTypedLinkFacetResponseSchema = v.partial(v.object({}))

export type CreateTypedLinkFacetResponse = v.InferOutput<typeof CreateTypedLinkFacetResponseSchema>

export const TypedLinkAttributeDefinitionSchema = v.pipe(
  v.object({
    Name: v.intersect([
      AttributeNameSchema,
      v.pipe(v.any(), v.description('The unique name of the typed link attribute.')),
    ]),
    Type: v.intersect([
      FacetAttributeTypeSchema,
      v.pipe(v.any(), v.description('The type of the attribute.')),
    ]),
    DefaultValue: v.optional(
      v.intersect([
        TypedAttributeValueSchema,
        v.pipe(v.any(), v.description('The default value of the attribute (if configured).')),
      ]),
    ),
    IsImmutable: v.optional(
      v.intersect([
        BoolSchema,
        v.pipe(v.any(), v.description('Whether the attribute is mutable or not.')),
      ]),
    ),
    Rules: v.optional(
      v.intersect([
        RuleMapSchema,
        v.pipe(
          v.any(),
          v.description('Validation rules that are attached to the attribute definition.'),
        ),
      ]),
    ),
    RequiredBehavior: v.intersect([
      RequiredAttributeBehaviorSchema,
      v.pipe(
        v.any(),
        v.description('The required behavior of the <code>TypedLinkAttributeDefinition</code>.'),
      ),
    ]),
  }),
  v.description('A typed link attribute definition.'),
)

export type TypedLinkAttributeDefinition = v.InferOutput<typeof TypedLinkAttributeDefinitionSchema>

export const TypedLinkAttributeDefinitionListSchema = v.array(TypedLinkAttributeDefinitionSchema)

export type TypedLinkAttributeDefinitionList = v.InferOutput<
  typeof TypedLinkAttributeDefinitionListSchema
>

export const DeleteDirectoryResponseSchema = v.object({
  DirectoryArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the deleted directory.')),
  ]),
})

export type DeleteDirectoryResponse = v.InferOutput<typeof DeleteDirectoryResponseSchema>

export const DirectoryNotDisabledExceptionSchema = v.any()

export type DirectoryNotDisabledException = v.InferOutput<
  typeof DirectoryNotDisabledExceptionSchema
>

export const DirectoryDeletedExceptionSchema = v.any()

export type DirectoryDeletedException = v.InferOutput<typeof DirectoryDeletedExceptionSchema>

export const DeleteFacetResponseSchema = v.partial(v.object({}))

export type DeleteFacetResponse = v.InferOutput<typeof DeleteFacetResponseSchema>

export const FacetNotFoundExceptionSchema = v.any()

export type FacetNotFoundException = v.InferOutput<typeof FacetNotFoundExceptionSchema>

export const FacetInUseExceptionSchema = v.any()

export type FacetInUseException = v.InferOutput<typeof FacetInUseExceptionSchema>

export const DeleteObjectResponseSchema = v.partial(v.object({}))

export type DeleteObjectResponse = v.InferOutput<typeof DeleteObjectResponseSchema>

export const ObjectNotDetachedExceptionSchema = v.any()

export type ObjectNotDetachedException = v.InferOutput<typeof ObjectNotDetachedExceptionSchema>

export const DeleteSchemaResponseSchema = v.partial(
  v.object({
    SchemaArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The input ARN that is returned as part of the response. For more information, see <a>arns</a>.',
        ),
      ),
    ]),
  }),
)

export type DeleteSchemaResponse = v.InferOutput<typeof DeleteSchemaResponseSchema>

export const StillContainsLinksExceptionSchema = v.any()

export type StillContainsLinksException = v.InferOutput<typeof StillContainsLinksExceptionSchema>

export const DeleteTypedLinkFacetResponseSchema = v.partial(v.object({}))

export type DeleteTypedLinkFacetResponse = v.InferOutput<typeof DeleteTypedLinkFacetResponseSchema>

export const DetachFromIndexResponseSchema = v.partial(
  v.object({
    DetachedObjectIdentifier: v.intersect([
      ObjectIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>ObjectIdentifier</code> of the object that was detached from the index.',
        ),
      ),
    ]),
  }),
)

export type DetachFromIndexResponse = v.InferOutput<typeof DetachFromIndexResponseSchema>

export const ObjectAlreadyDetachedExceptionSchema = v.any()

export type ObjectAlreadyDetachedException = v.InferOutput<
  typeof ObjectAlreadyDetachedExceptionSchema
>

export const DetachObjectResponseSchema = v.partial(
  v.object({
    DetachedObjectIdentifier: v.intersect([
      ObjectIdentifierSchema,
      v.pipe(
        v.any(),
        v.description('The <code>ObjectIdentifier</code> that was detached from the object.'),
      ),
    ]),
  }),
)

export type DetachObjectResponse = v.InferOutput<typeof DetachObjectResponseSchema>

export const NotNodeExceptionSchema = v.any()

export type NotNodeException = v.InferOutput<typeof NotNodeExceptionSchema>

export const DetachPolicyResponseSchema = v.partial(v.object({}))

export type DetachPolicyResponse = v.InferOutput<typeof DetachPolicyResponseSchema>

export const DisableDirectoryResponseSchema = v.object({
  DirectoryArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the directory that has been disabled.')),
  ]),
})

export type DisableDirectoryResponse = v.InferOutput<typeof DisableDirectoryResponseSchema>

export const EnableDirectoryResponseSchema = v.object({
  DirectoryArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the enabled directory.')),
  ]),
})

export type EnableDirectoryResponse = v.InferOutput<typeof EnableDirectoryResponseSchema>

export const GetAppliedSchemaVersionResponseSchema = v.partial(
  v.object({
    AppliedSchemaArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Current applied schema ARN, including the minor version in use if one was provided.',
        ),
      ),
    ]),
  }),
)

export type GetAppliedSchemaVersionResponse = v.InferOutput<
  typeof GetAppliedSchemaVersionResponseSchema
>

export const DirectoryStateSchema = v.picklist(['ENABLED', 'DISABLED', 'DELETED'])

export type DirectoryState = v.InferOutput<typeof DirectoryStateSchema>

export const DateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const DirectorySchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        DirectoryNameSchema,
        v.pipe(v.any(), v.description('The name of the directory.')),
      ]),
      DirectoryArn: v.intersect([
        DirectoryArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) that is associated with the directory. For more information, see <a>arns</a>.',
          ),
        ),
      ]),
      State: v.intersect([
        DirectoryStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The state of the directory. Can be either <code>Enabled</code>, <code>Disabled</code>, or <code>Deleted</code>.',
          ),
        ),
      ]),
      CreationDateTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time when the directory was created.')),
      ]),
    }),
  ),
  v.description('Directory structure that includes the directory name and directory ARN.'),
)

export type Directory = v.InferOutput<typeof DirectorySchema>

export const GetDirectoryResponseSchema = v.object({
  Directory: v.intersect([
    DirectorySchema,
    v.pipe(v.any(), v.description('Metadata about the directory.')),
  ]),
})

export type GetDirectoryResponse = v.InferOutput<typeof GetDirectoryResponseSchema>

export const ObjectTypeSchema = v.picklist(['NODE', 'LEAF_NODE', 'POLICY', 'INDEX'])

export type ObjectType = v.InferOutput<typeof ObjectTypeSchema>

export const FacetStyleSchema = v.picklist(['STATIC', 'DYNAMIC'])

export type FacetStyle = v.InferOutput<typeof FacetStyleSchema>

export const FacetSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        FacetNameSchema,
        v.pipe(v.any(), v.description('The name of the <a>Facet</a>.')),
      ]),
      ObjectType: v.intersect([
        ObjectTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The object type that is associated with the facet. See <a>CreateFacetRequest$ObjectType</a> for more details.',
          ),
        ),
      ]),
      FacetStyle: v.intersect([
        FacetStyleSchema,
        v.pipe(
          v.any(),
          v.description(
            'There are two different styles that you can define on any given facet, <code>Static</code> and <code>Dynamic</code>. For static facets, all attributes must be defined in the schema. For dynamic facets, attributes can be defined during data plane operations.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A structure that contains <code>Name</code>, <code>ARN</code>, <code>Attributes</code>, <code> <a>Rule</a>s</code>, and <code>ObjectTypes</code>. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_whatarefacets.html">Facets</a> for more information.',
  ),
)

export type Facet = v.InferOutput<typeof FacetSchema>

export const GetFacetResponseSchema = v.partial(
  v.object({
    Facet: v.intersect([
      FacetSchema,
      v.pipe(
        v.any(),
        v.description('The <a>Facet</a> structure that is associated with the facet.'),
      ),
    ]),
  }),
)

export type GetFacetResponse = v.InferOutput<typeof GetFacetResponseSchema>

export const GetLinkAttributesResponseSchema = v.partial(
  v.object({
    Attributes: v.intersect([
      AttributeKeyAndValueListSchema,
      v.pipe(v.any(), v.description('The attributes that are associated with the typed link.')),
    ]),
  }),
)

export type GetLinkAttributesResponse = v.InferOutput<typeof GetLinkAttributesResponseSchema>

export const GetObjectAttributesResponseSchema = v.partial(
  v.object({
    Attributes: v.intersect([
      AttributeKeyAndValueListSchema,
      v.pipe(v.any(), v.description('The attributes that are associated with the object.')),
    ]),
  }),
)

export type GetObjectAttributesResponse = v.InferOutput<typeof GetObjectAttributesResponseSchema>

export const GetObjectInformationResponseSchema = v.partial(
  v.object({
    SchemaFacets: v.intersect([
      SchemaFacetListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The facets attached to the specified object. Although the response does not include minor version information, the most recently applied minor version of each Facet is in effect. See <a>GetAppliedSchemaVersion</a> for details.',
        ),
      ),
    ]),
    ObjectIdentifier: v.intersect([
      ObjectIdentifierSchema,
      v.pipe(v.any(), v.description('The <code>ObjectIdentifier</code> of the specified object.')),
    ]),
  }),
)

export type GetObjectInformationResponse = v.InferOutput<typeof GetObjectInformationResponseSchema>

export const SchemaNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9._-]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type SchemaName = v.InferOutput<typeof SchemaNameSchema>

export const SchemaJsonDocumentSchema = v.string()

export type SchemaJsonDocument = v.InferOutput<typeof SchemaJsonDocumentSchema>

export const GetSchemaAsJsonResponseSchema = v.partial(
  v.object({
    Name: v.intersect([
      SchemaNameSchema,
      v.pipe(v.any(), v.description('The name of the retrieved schema.')),
    ]),
    Document: v.intersect([
      SchemaJsonDocumentSchema,
      v.pipe(v.any(), v.description('The JSON representation of the schema document.')),
    ]),
  }),
)

export type GetSchemaAsJsonResponse = v.InferOutput<typeof GetSchemaAsJsonResponseSchema>

export const GetTypedLinkFacetInformationResponseSchema = v.partial(
  v.object({
    IdentityAttributeOrder: v.intersect([
      AttributeNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The order of identity attributes for the facet, from most significant to least significant. The ability to filter typed links considers the order that the attributes are defined on the typed link facet. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range. Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls. For more information about identity attributes, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
        ),
      ),
    ]),
  }),
)

export type GetTypedLinkFacetInformationResponse = v.InferOutput<
  typeof GetTypedLinkFacetInformationResponseSchema
>

export const InvalidNextTokenExceptionSchema = v.any()

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const ArnsSchema = v.array(ArnSchema)

export type Arns = v.InferOutput<typeof ArnsSchema>

export const ListAppliedSchemaArnsResponseSchema = v.partial(
  v.object({
    SchemaArns: v.intersect([
      ArnsSchema,
      v.pipe(v.any(), v.description('The ARNs of schemas that are applied to the directory.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
  }),
)

export type ListAppliedSchemaArnsResponse = v.InferOutput<
  typeof ListAppliedSchemaArnsResponseSchema
>

export const ListAttachedIndicesResponseSchema = v.partial(
  v.object({
    IndexAttachments: v.intersect([
      IndexAttachmentListSchema,
      v.pipe(v.any(), v.description('The indices attached to the specified object.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
  }),
)

export type ListAttachedIndicesResponse = v.InferOutput<typeof ListAttachedIndicesResponseSchema>

export const ListDevelopmentSchemaArnsResponseSchema = v.partial(
  v.object({
    SchemaArns: v.intersect([
      ArnsSchema,
      v.pipe(v.any(), v.description('The ARNs of retrieved development schemas.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
  }),
)

export type ListDevelopmentSchemaArnsResponse = v.InferOutput<
  typeof ListDevelopmentSchemaArnsResponseSchema
>

export const DirectoryListSchema = v.array(DirectorySchema)

export type DirectoryList = v.InferOutput<typeof DirectoryListSchema>

export const ListDirectoriesResponseSchema = v.object({
  Directories: v.intersect([
    DirectoryListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Lists all directories that are associated with your account in pagination fashion.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
  ),
})

export type ListDirectoriesResponse = v.InferOutput<typeof ListDirectoriesResponseSchema>

export const FacetAttributeListSchema = v.array(FacetAttributeSchema)

export type FacetAttributeList = v.InferOutput<typeof FacetAttributeListSchema>

export const ListFacetAttributesResponseSchema = v.partial(
  v.object({
    Attributes: v.intersect([
      FacetAttributeListSchema,
      v.pipe(v.any(), v.description('The attributes attached to the facet.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
  }),
)

export type ListFacetAttributesResponse = v.InferOutput<typeof ListFacetAttributesResponseSchema>

export const FacetNameListSchema = v.array(FacetNameSchema)

export type FacetNameList = v.InferOutput<typeof FacetNameListSchema>

export const ListFacetNamesResponseSchema = v.partial(
  v.object({
    FacetNames: v.intersect([
      FacetNameListSchema,
      v.pipe(v.any(), v.description('The names of facets that exist within the schema.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
  }),
)

export type ListFacetNamesResponse = v.InferOutput<typeof ListFacetNamesResponseSchema>

export const ListIncomingTypedLinksResponseSchema = v.partial(
  v.object({
    LinkSpecifiers: v.intersect([
      TypedLinkSpecifierListSchema,
      v.pipe(v.any(), v.description('Returns one or more typed link specifiers as output.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
  }),
)

export type ListIncomingTypedLinksResponse = v.InferOutput<
  typeof ListIncomingTypedLinksResponseSchema
>

export const ListIndexResponseSchema = v.partial(
  v.object({
    IndexAttachments: v.intersect([
      IndexAttachmentListSchema,
      v.pipe(v.any(), v.description('The objects and indexed values attached to the index.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
  }),
)

export type ListIndexResponse = v.InferOutput<typeof ListIndexResponseSchema>

export const ListManagedSchemaArnsResponseSchema = v.partial(
  v.object({
    SchemaArns: v.intersect([
      ArnsSchema,
      v.pipe(v.any(), v.description('The ARNs for all AWS managed schemas.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
  }),
)

export type ListManagedSchemaArnsResponse = v.InferOutput<
  typeof ListManagedSchemaArnsResponseSchema
>

export const ListObjectAttributesResponseSchema = v.partial(
  v.object({
    Attributes: v.intersect([
      AttributeKeyAndValueListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Attributes map that is associated with the object. <code>AttributeArn</code> is the key, and attribute value is the value.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
  }),
)

export type ListObjectAttributesResponse = v.InferOutput<typeof ListObjectAttributesResponseSchema>

export const ListObjectChildrenResponseSchema = v.partial(
  v.object({
    Children: v.intersect([
      LinkNameToObjectIdentifierMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Children structure, which is a map with key as the <code>LinkName</code> and <code>ObjectIdentifier</code> as the value.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
  }),
)

export type ListObjectChildrenResponse = v.InferOutput<typeof ListObjectChildrenResponseSchema>

export const ListObjectParentPathsResponseSchema = v.partial(
  v.object({
    PathToObjectIdentifiersList: v.intersect([
      PathToObjectIdentifiersListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns the path to the <code>ObjectIdentifiers</code> that are associated with the directory.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
  }),
)

export type ListObjectParentPathsResponse = v.InferOutput<
  typeof ListObjectParentPathsResponseSchema
>

export const ObjectIdentifierToLinkNameMapSchema = v.record(v.string(), LinkNameSchema)

export type ObjectIdentifierToLinkNameMap = v.InferOutput<
  typeof ObjectIdentifierToLinkNameMapSchema
>

export const ListObjectParentsResponseSchema = v.partial(
  v.object({
    Parents: v.intersect([
      ObjectIdentifierToLinkNameMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The parent structure, which is a map with key as the <code>ObjectIdentifier</code> and LinkName as the value.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
    ParentLinks: v.intersect([
      ObjectIdentifierAndLinkNameListSchema,
      v.pipe(v.any(), v.description('Returns a list of parent reference and LinkName Tuples.')),
    ]),
  }),
)

export type ListObjectParentsResponse = v.InferOutput<typeof ListObjectParentsResponseSchema>

export const CannotListParentOfRootExceptionSchema = v.any()

export type CannotListParentOfRootException = v.InferOutput<
  typeof CannotListParentOfRootExceptionSchema
>

export const ListObjectPoliciesResponseSchema = v.partial(
  v.object({
    AttachedPolicyIds: v.intersect([
      ObjectIdentifierListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of policy <code>ObjectIdentifiers</code>, that are attached to the object.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
  }),
)

export type ListObjectPoliciesResponse = v.InferOutput<typeof ListObjectPoliciesResponseSchema>

export const ListOutgoingTypedLinksResponseSchema = v.partial(
  v.object({
    TypedLinkSpecifiers: v.intersect([
      TypedLinkSpecifierListSchema,
      v.pipe(v.any(), v.description('Returns a typed link specifier as output.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
  }),
)

export type ListOutgoingTypedLinksResponse = v.InferOutput<
  typeof ListOutgoingTypedLinksResponseSchema
>

export const ListPolicyAttachmentsResponseSchema = v.partial(
  v.object({
    ObjectIdentifiers: v.intersect([
      ObjectIdentifierListSchema,
      v.pipe(
        v.any(),
        v.description('A list of <code>ObjectIdentifiers</code> to which the policy is attached.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
  }),
)

export type ListPolicyAttachmentsResponse = v.InferOutput<
  typeof ListPolicyAttachmentsResponseSchema
>

export const ListPublishedSchemaArnsResponseSchema = v.partial(
  v.object({
    SchemaArns: v.intersect([
      ArnsSchema,
      v.pipe(v.any(), v.description('The ARNs of published schemas.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
  }),
)

export type ListPublishedSchemaArnsResponse = v.InferOutput<
  typeof ListPublishedSchemaArnsResponseSchema
>

export const TagKeySchema = v.string()

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.string()

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(v.any(), v.description('The key that is associated with the tag.')),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(v.any(), v.description('The value that is associated with the tag.')),
      ]),
    }),
  ),
  v.description('The tag structure that contains a tag key and value.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('A list of tag key value pairs that are associated with the response.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const InvalidTaggingRequestExceptionSchema = v.any()

export type InvalidTaggingRequestException = v.InferOutput<
  typeof InvalidTaggingRequestExceptionSchema
>

export const ListTypedLinkFacetAttributesResponseSchema = v.partial(
  v.object({
    Attributes: v.intersect([
      TypedLinkAttributeDefinitionListSchema,
      v.pipe(v.any(), v.description('An ordered set of attributes associate with the typed link.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
  }),
)

export type ListTypedLinkFacetAttributesResponse = v.InferOutput<
  typeof ListTypedLinkFacetAttributesResponseSchema
>

export const TypedLinkNameListSchema = v.array(TypedLinkNameSchema)

export type TypedLinkNameList = v.InferOutput<typeof TypedLinkNameListSchema>

export const ListTypedLinkFacetNamesResponseSchema = v.partial(
  v.object({
    FacetNames: v.intersect([
      TypedLinkNameListSchema,
      v.pipe(
        v.any(),
        v.description('The names of typed link facets that exist within the schema.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
  }),
)

export type ListTypedLinkFacetNamesResponse = v.InferOutput<
  typeof ListTypedLinkFacetNamesResponseSchema
>

export const LookupPolicyResponseSchema = v.partial(
  v.object({
    PolicyToPathList: v.intersect([
      PolicyToPathListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides list of path to policies. Policies contain <code>PolicyId</code>, <code>ObjectIdentifier</code>, and <code>PolicyType</code>. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
  }),
)

export type LookupPolicyResponse = v.InferOutput<typeof LookupPolicyResponseSchema>

export const PublishSchemaResponseSchema = v.partial(
  v.object({
    PublishedSchemaArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN that is associated with the published schema. For more information, see <a>arns</a>.',
        ),
      ),
    ]),
  }),
)

export type PublishSchemaResponse = v.InferOutput<typeof PublishSchemaResponseSchema>

export const SchemaAlreadyPublishedExceptionSchema = v.any()

export type SchemaAlreadyPublishedException = v.InferOutput<
  typeof SchemaAlreadyPublishedExceptionSchema
>

export const PutSchemaFromJsonResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the schema to update.')),
    ]),
  }),
)

export type PutSchemaFromJsonResponse = v.InferOutput<typeof PutSchemaFromJsonResponseSchema>

export const InvalidSchemaDocExceptionSchema = v.any()

export type InvalidSchemaDocException = v.InferOutput<typeof InvalidSchemaDocExceptionSchema>

export const RemoveFacetFromObjectResponseSchema = v.partial(v.object({}))

export type RemoveFacetFromObjectResponse = v.InferOutput<
  typeof RemoveFacetFromObjectResponseSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const UpdateFacetResponseSchema = v.partial(v.object({}))

export type UpdateFacetResponse = v.InferOutput<typeof UpdateFacetResponseSchema>

export const FacetAttributeUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Attribute: v.intersect([
        FacetAttributeSchema,
        v.pipe(v.any(), v.description('The attribute to update.')),
      ]),
      Action: v.intersect([
        UpdateActionTypeSchema,
        v.pipe(v.any(), v.description('The action to perform when updating the attribute.')),
      ]),
    }),
  ),
  v.description('A structure that contains information used to update an attribute.'),
)

export type FacetAttributeUpdate = v.InferOutput<typeof FacetAttributeUpdateSchema>

export const InvalidFacetUpdateExceptionSchema = v.any()

export type InvalidFacetUpdateException = v.InferOutput<typeof InvalidFacetUpdateExceptionSchema>

export const UpdateLinkAttributesResponseSchema = v.partial(v.object({}))

export type UpdateLinkAttributesResponse = v.InferOutput<typeof UpdateLinkAttributesResponseSchema>

export const UpdateObjectAttributesResponseSchema = v.partial(
  v.object({
    ObjectIdentifier: v.intersect([
      ObjectIdentifierSchema,
      v.pipe(v.any(), v.description('The <code>ObjectIdentifier</code> of the updated object.')),
    ]),
  }),
)

export type UpdateObjectAttributesResponse = v.InferOutput<
  typeof UpdateObjectAttributesResponseSchema
>

export const UpdateSchemaResponseSchema = v.partial(
  v.object({
    SchemaArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN that is associated with the updated schema. For more information, see <a>arns</a>.',
        ),
      ),
    ]),
  }),
)

export type UpdateSchemaResponse = v.InferOutput<typeof UpdateSchemaResponseSchema>

export const UpdateTypedLinkFacetResponseSchema = v.partial(v.object({}))

export type UpdateTypedLinkFacetResponse = v.InferOutput<typeof UpdateTypedLinkFacetResponseSchema>

export const TypedLinkFacetAttributeUpdateSchema = v.pipe(
  v.object({
    Attribute: v.intersect([
      TypedLinkAttributeDefinitionSchema,
      v.pipe(v.any(), v.description('The attribute to update.')),
    ]),
    Action: v.intersect([
      UpdateActionTypeSchema,
      v.pipe(v.any(), v.description('The action to perform when updating the attribute.')),
    ]),
  }),
  v.description('A typed link facet attribute update.'),
)

export type TypedLinkFacetAttributeUpdate = v.InferOutput<
  typeof TypedLinkFacetAttributeUpdateSchema
>

export const UpgradeAppliedSchemaResponseSchema = v.partial(
  v.object({
    UpgradedSchemaArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the upgraded schema that is returned as part of the response.'),
      ),
    ]),
    DirectoryArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the directory that is returned as part of the response.'),
      ),
    ]),
  }),
)

export type UpgradeAppliedSchemaResponse = v.InferOutput<typeof UpgradeAppliedSchemaResponseSchema>

export const IncompatibleSchemaExceptionSchema = v.any()

export type IncompatibleSchemaException = v.InferOutput<typeof IncompatibleSchemaExceptionSchema>

export const UpgradePublishedSchemaResponseSchema = v.partial(
  v.object({
    UpgradedSchemaArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the upgraded schema that is returned as part of the response.'),
      ),
    ]),
  }),
)

export type UpgradePublishedSchemaResponse = v.InferOutput<
  typeof UpgradePublishedSchemaResponseSchema
>

export const AddFacetToObjectRequestSchema = v.object({
  SchemaFacet: v.intersect([
    SchemaFacetSchema,
    v.pipe(
      v.any(),
      v.description(
        'Identifiers for the facet that you are adding to the object. See <a>SchemaFacet</a> for details.',
      ),
    ),
  ]),
  ObjectAttributeList: v.optional(
    v.intersect([
      AttributeKeyAndValueListSchema,
      v.pipe(v.any(), v.description('Attributes on the facet that you are adding to the object.')),
    ]),
  ),
  ObjectReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(
      v.any(),
      v.description('A reference to the object you are adding the specified facet to.'),
    ),
  ]),
})

export type AddFacetToObjectRequest = v.InferOutput<typeof AddFacetToObjectRequestSchema>

export const ApplySchemaRequestSchema = v.object({
  PublishedSchemaArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'Published schema Amazon Resource Name (ARN) that needs to be copied. For more information, see <a>arns</a>.',
      ),
    ),
  ]),
})

export type ApplySchemaRequest = v.InferOutput<typeof ApplySchemaRequestSchema>

export const AttachObjectRequestSchema = v.object({
  ParentReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(v.any(), v.description('The parent object reference.')),
  ]),
  ChildReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(v.any(), v.description('The child object reference to be attached to the object.')),
  ]),
  LinkName: v.intersect([
    LinkNameSchema,
    v.pipe(
      v.any(),
      v.description('The link name with which the child object is attached to the parent.'),
    ),
  ]),
})

export type AttachObjectRequest = v.InferOutput<typeof AttachObjectRequestSchema>

export const AttachPolicyRequestSchema = v.object({
  PolicyReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(v.any(), v.description('The reference that is associated with the policy object.')),
  ]),
  ObjectReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(
      v.any(),
      v.description(
        'The reference that identifies the object to which the policy will be attached.',
      ),
    ),
  ]),
})

export type AttachPolicyRequest = v.InferOutput<typeof AttachPolicyRequestSchema>

export const AttachToIndexRequestSchema = v.object({
  IndexReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(
      v.any(),
      v.description('A reference to the index that you are attaching the object to.'),
    ),
  ]),
  TargetReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(
      v.any(),
      v.description('A reference to the object that you are attaching to the index.'),
    ),
  ]),
})

export type AttachToIndexRequest = v.InferOutput<typeof AttachToIndexRequestSchema>

export const AttachTypedLinkRequestSchema = v.object({
  SourceObjectReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(
      v.any(),
      v.description('Identifies the source object that the typed link will attach to.'),
    ),
  ]),
  TargetObjectReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(
      v.any(),
      v.description('Identifies the target object that the typed link will attach to.'),
    ),
  ]),
  TypedLinkFacet: v.intersect([
    TypedLinkSchemaAndFacetNameSchema,
    v.pipe(
      v.any(),
      v.description('Identifies the typed link facet that is associated with the typed link.'),
    ),
  ]),
  Attributes: v.intersect([
    AttributeNameAndValueListSchema,
    v.pipe(v.any(), v.description('A set of attributes that are associated with the typed link.')),
  ]),
})

export type AttachTypedLinkRequest = v.InferOutput<typeof AttachTypedLinkRequestSchema>

export const BatchReadOperationListSchema = v.array(BatchReadOperationSchema)

export type BatchReadOperationList = v.InferOutput<typeof BatchReadOperationListSchema>

export const ConsistencyLevelSchema = v.picklist(['SERIALIZABLE', 'EVENTUAL'])

export type ConsistencyLevel = v.InferOutput<typeof ConsistencyLevelSchema>

export const BatchReadRequestSchema = v.object({
  Operations: v.intersect([
    BatchReadOperationListSchema,
    v.pipe(v.any(), v.description('A list of operations that are part of the batch.')),
  ]),
})

export type BatchReadRequest = v.InferOutput<typeof BatchReadRequestSchema>

export const BatchWriteOperationListSchema = v.array(BatchWriteOperationSchema)

export type BatchWriteOperationList = v.InferOutput<typeof BatchWriteOperationListSchema>

export const BatchWriteRequestSchema = v.object({
  Operations: v.intersect([
    BatchWriteOperationListSchema,
    v.pipe(v.any(), v.description('A list of operations that are part of the batch.')),
  ]),
})

export type BatchWriteRequest = v.InferOutput<typeof BatchWriteRequestSchema>

export const CreateDirectoryRequestSchema = v.object({
  Name: v.intersect([
    DirectoryNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the <a>Directory</a>. Should be unique per account, per region.'),
    ),
  ]),
})

export type CreateDirectoryRequest = v.InferOutput<typeof CreateDirectoryRequestSchema>

export const CreateFacetRequestSchema = v.object({
  Name: v.intersect([
    FacetNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the <a>Facet</a>, which is unique for a given schema.'),
    ),
  ]),
  Attributes: v.optional(
    v.intersect([
      FacetAttributeListSchema,
      v.pipe(v.any(), v.description('The attributes that are associated with the <a>Facet</a>.')),
    ]),
  ),
  ObjectType: v.optional(
    v.intersect([
      ObjectTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether a given object created from this facet is of type node, leaf node, policy or index.</p> <ul> <li> <p>Node: Can have multiple children but one parent.</p> </li> </ul> <ul> <li> <p>Leaf node: Cannot have children but can have multiple parents.</p> </li> </ul> <ul> <li> <p>Policy: Allows you to store a policy document and policy type. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.</p> </li> </ul> <ul> <li> <p>Index: Can be created with the Index API.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  FacetStyle: v.optional(
    v.intersect([
      FacetStyleSchema,
      v.pipe(
        v.any(),
        v.description(
          'There are two different styles that you can define on any given facet, <code>Static</code> and <code>Dynamic</code>. For static facets, all attributes must be defined in the schema. For dynamic facets, attributes can be defined during data plane operations.',
        ),
      ),
    ]),
  ),
})

export type CreateFacetRequest = v.InferOutput<typeof CreateFacetRequestSchema>

export const CreateIndexRequestSchema = v.object({
  OrderedIndexedAttributeList: v.intersect([
    AttributeKeyListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the attributes that should be indexed on. Currently only a single attribute is supported.',
      ),
    ),
  ]),
  IsUnique: v.intersect([
    BoolSchema,
    v.pipe(
      v.any(),
      v.description(
        'Indicates whether the attribute that is being indexed has unique values or not.',
      ),
    ),
  ]),
  ParentReference: v.optional(
    v.intersect([
      ObjectReferenceSchema,
      v.pipe(
        v.any(),
        v.description('A reference to the parent object that contains the index object.'),
      ),
    ]),
  ),
  LinkName: v.optional(
    v.intersect([
      LinkNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the link between the parent object and the index object.'),
      ),
    ]),
  ),
})

export type CreateIndexRequest = v.InferOutput<typeof CreateIndexRequestSchema>

export const CreateObjectRequestSchema = v.object({
  SchemaFacets: v.intersect([
    SchemaFacetListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of schema facets to be associated with the object. Do not provide minor version components. See <a>SchemaFacet</a> for details.',
      ),
    ),
  ]),
  ObjectAttributeList: v.optional(
    v.intersect([
      AttributeKeyAndValueListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The attribute map whose attribute ARN contains the key and attribute value as the map value.',
        ),
      ),
    ]),
  ),
  ParentReference: v.optional(
    v.intersect([
      ObjectReferenceSchema,
      v.pipe(
        v.any(),
        v.description('If specified, the parent reference to which this object will be attached.'),
      ),
    ]),
  ),
  LinkName: v.optional(
    v.intersect([
      LinkNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of link that is used to attach this object to a parent.'),
      ),
    ]),
  ),
})

export type CreateObjectRequest = v.InferOutput<typeof CreateObjectRequestSchema>

export const CreateSchemaRequestSchema = v.object({
  Name: v.intersect([
    SchemaNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name that is associated with the schema. This is unique to each account and in each region.',
      ),
    ),
  ]),
})

export type CreateSchemaRequest = v.InferOutput<typeof CreateSchemaRequestSchema>

export const TypedLinkFacetSchema = v.pipe(
  v.object({
    Name: v.intersect([
      TypedLinkNameSchema,
      v.pipe(v.any(), v.description('The unique name of the typed link facet.')),
    ]),
    Attributes: v.intersect([
      TypedLinkAttributeDefinitionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of key-value pairs associated with the typed link. Typed link attributes are used when you have data values that are related to the link itself, and not to one of the two objects being linked. Identity attributes also serve to distinguish the link from others of the same type between the same objects.',
        ),
      ),
    ]),
    IdentityAttributeOrder: v.intersect([
      AttributeNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The set of attributes that distinguish links made from this facet from each other, in the order of significance. Listing typed links can filter on the values of these attributes. See <a>ListOutgoingTypedLinks</a> and <a>ListIncomingTypedLinks</a> for details.',
        ),
      ),
    ]),
  }),
  v.description(
    'Defines the typed links structure and its attributes. To create a typed link facet, use the <a>CreateTypedLinkFacet</a> API.',
  ),
)

export type TypedLinkFacet = v.InferOutput<typeof TypedLinkFacetSchema>

export const CreateTypedLinkFacetRequestSchema = v.object({
  Facet: v.intersect([
    TypedLinkFacetSchema,
    v.pipe(
      v.any(),
      v.description(' <a>Facet</a> structure that is associated with the typed link facet.'),
    ),
  ]),
})

export type CreateTypedLinkFacetRequest = v.InferOutput<typeof CreateTypedLinkFacetRequestSchema>

export const DeleteDirectoryRequestSchema = v.partial(v.object({}))

export type DeleteDirectoryRequest = v.InferOutput<typeof DeleteDirectoryRequestSchema>

export const DeleteFacetRequestSchema = v.object({
  Name: v.intersect([
    FacetNameSchema,
    v.pipe(v.any(), v.description('The name of the facet to delete.')),
  ]),
})

export type DeleteFacetRequest = v.InferOutput<typeof DeleteFacetRequestSchema>

export const DeleteObjectRequestSchema = v.object({
  ObjectReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(v.any(), v.description('A reference that identifies the object.')),
  ]),
})

export type DeleteObjectRequest = v.InferOutput<typeof DeleteObjectRequestSchema>

export const DeleteSchemaRequestSchema = v.partial(v.object({}))

export type DeleteSchemaRequest = v.InferOutput<typeof DeleteSchemaRequestSchema>

export const DeleteTypedLinkFacetRequestSchema = v.object({
  Name: v.intersect([
    TypedLinkNameSchema,
    v.pipe(v.any(), v.description('The unique name of the typed link facet.')),
  ]),
})

export type DeleteTypedLinkFacetRequest = v.InferOutput<typeof DeleteTypedLinkFacetRequestSchema>

export const DetachFromIndexRequestSchema = v.object({
  IndexReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(v.any(), v.description('A reference to the index object.')),
  ]),
  TargetReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(v.any(), v.description('A reference to the object being detached from the index.')),
  ]),
})

export type DetachFromIndexRequest = v.InferOutput<typeof DetachFromIndexRequestSchema>

export const DetachObjectRequestSchema = v.object({
  ParentReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(
      v.any(),
      v.description(
        'The parent reference from which the object with the specified link name is detached.',
      ),
    ),
  ]),
  LinkName: v.intersect([
    LinkNameSchema,
    v.pipe(
      v.any(),
      v.description('The link name associated with the object that needs to be detached.'),
    ),
  ]),
})

export type DetachObjectRequest = v.InferOutput<typeof DetachObjectRequestSchema>

export const DetachPolicyRequestSchema = v.object({
  PolicyReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(v.any(), v.description('Reference that identifies the policy object.')),
  ]),
  ObjectReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(
      v.any(),
      v.description('Reference that identifies the object whose policy object will be detached.'),
    ),
  ]),
})

export type DetachPolicyRequest = v.InferOutput<typeof DetachPolicyRequestSchema>

export const DetachTypedLinkRequestSchema = v.object({
  TypedLinkSpecifier: v.intersect([
    TypedLinkSpecifierSchema,
    v.pipe(v.any(), v.description('Used to accept a typed link specifier as input.')),
  ]),
})

export type DetachTypedLinkRequest = v.InferOutput<typeof DetachTypedLinkRequestSchema>

export const DisableDirectoryRequestSchema = v.partial(v.object({}))

export type DisableDirectoryRequest = v.InferOutput<typeof DisableDirectoryRequestSchema>

export const EnableDirectoryRequestSchema = v.partial(v.object({}))

export type EnableDirectoryRequest = v.InferOutput<typeof EnableDirectoryRequestSchema>

export const FacetAttributeUpdateListSchema = v.array(FacetAttributeUpdateSchema)

export type FacetAttributeUpdateList = v.InferOutput<typeof FacetAttributeUpdateListSchema>

export const GetAppliedSchemaVersionRequestSchema = v.object({
  SchemaArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the applied schema.')),
  ]),
})

export type GetAppliedSchemaVersionRequest = v.InferOutput<
  typeof GetAppliedSchemaVersionRequestSchema
>

export const GetDirectoryRequestSchema = v.partial(v.object({}))

export type GetDirectoryRequest = v.InferOutput<typeof GetDirectoryRequestSchema>

export const GetFacetRequestSchema = v.object({
  Name: v.intersect([
    FacetNameSchema,
    v.pipe(v.any(), v.description('The name of the facet to retrieve.')),
  ]),
})

export type GetFacetRequest = v.InferOutput<typeof GetFacetRequestSchema>

export const GetLinkAttributesRequestSchema = v.object({
  TypedLinkSpecifier: v.intersect([
    TypedLinkSpecifierSchema,
    v.pipe(v.any(), v.description('Allows a typed link specifier to be accepted as input.')),
  ]),
  AttributeNames: v.intersect([
    AttributeNameListSchema,
    v.pipe(v.any(), v.description('A list of attribute names whose values will be retrieved.')),
  ]),
  ConsistencyLevel: v.optional(
    v.intersect([
      ConsistencyLevelSchema,
      v.pipe(
        v.any(),
        v.description('The consistency level at which to retrieve the attributes on a typed link.'),
      ),
    ]),
  ),
})

export type GetLinkAttributesRequest = v.InferOutput<typeof GetLinkAttributesRequestSchema>

export const GetObjectAttributesRequestSchema = v.object({
  ObjectReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(
      v.any(),
      v.description('Reference that identifies the object whose attributes will be retrieved.'),
    ),
  ]),
  SchemaFacet: v.intersect([
    SchemaFacetSchema,
    v.pipe(
      v.any(),
      v.description(
        'Identifier for the facet whose attributes will be retrieved. See <a>SchemaFacet</a> for details.',
      ),
    ),
  ]),
  AttributeNames: v.intersect([
    AttributeNameListSchema,
    v.pipe(v.any(), v.description('List of attribute names whose values will be retrieved.')),
  ]),
})

export type GetObjectAttributesRequest = v.InferOutput<typeof GetObjectAttributesRequestSchema>

export const GetObjectInformationRequestSchema = v.object({
  ObjectReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(v.any(), v.description('A reference to the object.')),
  ]),
})

export type GetObjectInformationRequest = v.InferOutput<typeof GetObjectInformationRequestSchema>

export const GetSchemaAsJsonRequestSchema = v.partial(v.object({}))

export type GetSchemaAsJsonRequest = v.InferOutput<typeof GetSchemaAsJsonRequestSchema>

export const GetTypedLinkFacetInformationRequestSchema = v.object({
  Name: v.intersect([
    TypedLinkNameSchema,
    v.pipe(v.any(), v.description('The unique name of the typed link facet.')),
  ]),
})

export type GetTypedLinkFacetInformationRequest = v.InferOutput<
  typeof GetTypedLinkFacetInformationRequestSchema
>

export const ListAppliedSchemaArnsRequestSchema = v.object({
  DirectoryArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the directory you are listing.')),
  ]),
  SchemaArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The response for <code>ListAppliedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
  ),
  MaxResults: v.optional(
    v.intersect([
      NumberResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to retrieve.')),
    ]),
  ),
})

export type ListAppliedSchemaArnsRequest = v.InferOutput<typeof ListAppliedSchemaArnsRequestSchema>

export const ListAttachedIndicesRequestSchema = v.object({
  TargetReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(v.any(), v.description('A reference to the object that has indices attached.')),
  ]),
  NextToken: v.optional(
    v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
  ),
  MaxResults: v.optional(
    v.intersect([
      NumberResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to retrieve.')),
    ]),
  ),
})

export type ListAttachedIndicesRequest = v.InferOutput<typeof ListAttachedIndicesRequestSchema>

export const ListDevelopmentSchemaArnsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
    MaxResults: v.intersect([
      NumberResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to retrieve.')),
    ]),
  }),
)

export type ListDevelopmentSchemaArnsRequest = v.InferOutput<
  typeof ListDevelopmentSchemaArnsRequestSchema
>

export const ListDirectoriesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
    MaxResults: v.intersect([
      NumberResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to retrieve.')),
    ]),
    state: v.intersect([
      DirectoryStateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The state of the directories in the list. Can be either Enabled, Disabled, or Deleted.',
        ),
      ),
    ]),
  }),
)

export type ListDirectoriesRequest = v.InferOutput<typeof ListDirectoriesRequestSchema>

export const ListFacetAttributesRequestSchema = v.object({
  Name: v.intersect([
    FacetNameSchema,
    v.pipe(v.any(), v.description('The name of the facet whose attributes will be retrieved.')),
  ]),
  NextToken: v.optional(
    v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
  ),
  MaxResults: v.optional(
    v.intersect([
      NumberResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to retrieve.')),
    ]),
  ),
})

export type ListFacetAttributesRequest = v.InferOutput<typeof ListFacetAttributesRequestSchema>

export const ListFacetNamesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
    MaxResults: v.intersect([
      NumberResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to retrieve.')),
    ]),
  }),
)

export type ListFacetNamesRequest = v.InferOutput<typeof ListFacetNamesRequestSchema>

export const ListIncomingTypedLinksRequestSchema = v.object({
  ObjectReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(
      v.any(),
      v.description('Reference that identifies the object whose attributes will be listed.'),
    ),
  ]),
  FilterAttributeRanges: v.optional(
    v.intersect([
      TypedLinkAttributeRangeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
        ),
      ),
    ]),
  ),
  FilterTypedLink: v.optional(
    v.intersect([
      TypedLinkSchemaAndFacetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
  ),
  MaxResults: v.optional(
    v.intersect([
      NumberResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to retrieve.')),
    ]),
  ),
  ConsistencyLevel: v.optional(
    v.intersect([
      ConsistencyLevelSchema,
      v.pipe(v.any(), v.description('The consistency level to execute the request at.')),
    ]),
  ),
})

export type ListIncomingTypedLinksRequest = v.InferOutput<
  typeof ListIncomingTypedLinksRequestSchema
>

export const ListIndexRequestSchema = v.object({
  RangesOnIndexedValues: v.optional(
    v.intersect([
      ObjectAttributeRangeListSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the ranges of indexed values that you want to query.'),
      ),
    ]),
  ),
  IndexReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(v.any(), v.description('The reference to the index to list.')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      NumberResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of objects in a single page to retrieve from the index during a request. For more information, see <a href="http://docs.aws.amazon.com/clouddirectory/latest/developerguide/limits.html">Amazon Cloud Directory Limits</a>.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
  ),
})

export type ListIndexRequest = v.InferOutput<typeof ListIndexRequestSchema>

export const ListManagedSchemaArnsRequestSchema = v.partial(
  v.object({
    SchemaArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The response for ListManagedSchemaArns. When this parameter is used, all minor version ARNs for a major version are listed.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
    MaxResults: v.intersect([
      NumberResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to retrieve.')),
    ]),
  }),
)

export type ListManagedSchemaArnsRequest = v.InferOutput<typeof ListManagedSchemaArnsRequestSchema>

export const ListObjectAttributesRequestSchema = v.object({
  ObjectReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(
      v.any(),
      v.description('The reference that identifies the object whose attributes will be listed.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
  ),
  MaxResults: v.optional(
    v.intersect([
      NumberResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        ),
      ),
    ]),
  ),
  FacetFilter: v.optional(
    v.intersect([
      SchemaFacetSchema,
      v.pipe(
        v.any(),
        v.description(
          'Used to filter the list of object attributes that are associated with a certain facet.',
        ),
      ),
    ]),
  ),
})

export type ListObjectAttributesRequest = v.InferOutput<typeof ListObjectAttributesRequestSchema>

export const ListObjectChildrenRequestSchema = v.object({
  ObjectReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(
      v.any(),
      v.description(
        'The reference that identifies the object for which child objects are being listed.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
  ),
  MaxResults: v.optional(
    v.intersect([
      NumberResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        ),
      ),
    ]),
  ),
})

export type ListObjectChildrenRequest = v.InferOutput<typeof ListObjectChildrenRequestSchema>

export const ListObjectParentPathsRequestSchema = v.object({
  ObjectReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(
      v.any(),
      v.description('The reference that identifies the object whose parent paths are listed.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
  ),
  MaxResults: v.optional(
    v.intersect([
      NumberResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        ),
      ),
    ]),
  ),
})

export type ListObjectParentPathsRequest = v.InferOutput<typeof ListObjectParentPathsRequestSchema>

export const ListObjectParentsRequestSchema = v.object({
  ObjectReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(
      v.any(),
      v.description(
        'The reference that identifies the object for which parent objects are being listed.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
  ),
  MaxResults: v.optional(
    v.intersect([
      NumberResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        ),
      ),
    ]),
  ),
  IncludeAllLinksToEachParent: v.optional(
    v.intersect([
      BoolSchema,
      v.pipe(
        v.any(),
        v.description(
          'When set to True, returns all <a>ListObjectParentsResponse$ParentLinks</a>. There could be multiple links between a parent-child pair.',
        ),
      ),
    ]),
  ),
})

export type ListObjectParentsRequest = v.InferOutput<typeof ListObjectParentsRequestSchema>

export const ListObjectPoliciesRequestSchema = v.object({
  ObjectReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(
      v.any(),
      v.description('Reference that identifies the object for which policies will be listed.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
  ),
  MaxResults: v.optional(
    v.intersect([
      NumberResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        ),
      ),
    ]),
  ),
})

export type ListObjectPoliciesRequest = v.InferOutput<typeof ListObjectPoliciesRequestSchema>

export const ListOutgoingTypedLinksRequestSchema = v.object({
  ObjectReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(
      v.any(),
      v.description('A reference that identifies the object whose attributes will be listed.'),
    ),
  ]),
  FilterAttributeRanges: v.optional(
    v.intersect([
      TypedLinkAttributeRangeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
        ),
      ),
    ]),
  ),
  FilterTypedLink: v.optional(
    v.intersect([
      TypedLinkSchemaAndFacetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters are interpreted in the order of the attributes defined on the typed link facet, not the order they are supplied to any API calls.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
  ),
  MaxResults: v.optional(
    v.intersect([
      NumberResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to retrieve.')),
    ]),
  ),
  ConsistencyLevel: v.optional(
    v.intersect([
      ConsistencyLevelSchema,
      v.pipe(v.any(), v.description('The consistency level to execute the request at.')),
    ]),
  ),
})

export type ListOutgoingTypedLinksRequest = v.InferOutput<
  typeof ListOutgoingTypedLinksRequestSchema
>

export const ListPolicyAttachmentsRequestSchema = v.object({
  PolicyReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(v.any(), v.description('The reference that identifies the policy object.')),
  ]),
  NextToken: v.optional(
    v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
  ),
  MaxResults: v.optional(
    v.intersect([
      NumberResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        ),
      ),
    ]),
  ),
})

export type ListPolicyAttachmentsRequest = v.InferOutput<typeof ListPolicyAttachmentsRequestSchema>

export const ListPublishedSchemaArnsRequestSchema = v.partial(
  v.object({
    SchemaArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The response for <code>ListPublishedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
    MaxResults: v.intersect([
      NumberResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to retrieve.')),
    ]),
  }),
)

export type ListPublishedSchemaArnsRequest = v.InferOutput<
  typeof ListPublishedSchemaArnsRequestSchema
>

export const TagsNumberResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(50))

export type TagsNumberResults = v.InferOutput<typeof TagsNumberResultsSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token. This is for future use. Currently pagination is not supported for tagging.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      TagsNumberResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>MaxResults</code> parameter sets the maximum number of results returned in a single page. This is for future use and is not supported currently.',
        ),
      ),
    ]),
  ),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListTypedLinkFacetAttributesRequestSchema = v.object({
  Name: v.intersect([
    TypedLinkNameSchema,
    v.pipe(v.any(), v.description('The unique name of the typed link facet.')),
  ]),
  NextToken: v.optional(
    v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
  ),
  MaxResults: v.optional(
    v.intersect([
      NumberResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to retrieve.')),
    ]),
  ),
})

export type ListTypedLinkFacetAttributesRequest = v.InferOutput<
  typeof ListTypedLinkFacetAttributesRequestSchema
>

export const ListTypedLinkFacetNamesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token.')),
    ]),
    MaxResults: v.intersect([
      NumberResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to retrieve.')),
    ]),
  }),
)

export type ListTypedLinkFacetNamesRequest = v.InferOutput<
  typeof ListTypedLinkFacetNamesRequestSchema
>

export const LookupPolicyRequestSchema = v.object({
  ObjectReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(
      v.any(),
      v.description('Reference that identifies the object whose policies will be looked up.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token to request the next page of results.')),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      NumberResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        ),
      ),
    ]),
  ),
})

export type LookupPolicyRequest = v.InferOutput<typeof LookupPolicyRequestSchema>

export const VersionSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9._-]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(10),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const PublishSchemaRequestSchema = v.object({
  Version: v.intersect([
    VersionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The major version under which the schema will be published. Schemas have both a major and minor version associated with them.',
      ),
    ),
  ]),
  MinorVersion: v.optional(
    v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The minor version under which the schema will be published. This parameter is recommended. Schemas have both a major and minor version associated with them.',
        ),
      ),
    ]),
  ),
  Name: v.optional(
    v.intersect([
      SchemaNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new name under which the schema will be published. If this is not provided, the development schema is considered.',
        ),
      ),
    ]),
  ),
})

export type PublishSchemaRequest = v.InferOutput<typeof PublishSchemaRequestSchema>

export const PutSchemaFromJsonRequestSchema = v.object({
  Document: v.intersect([
    SchemaJsonDocumentSchema,
    v.pipe(v.any(), v.description('The replacement JSON schema.')),
  ]),
})

export type PutSchemaFromJsonRequest = v.InferOutput<typeof PutSchemaFromJsonRequestSchema>

export const RemoveFacetFromObjectRequestSchema = v.object({
  SchemaFacet: v.intersect([
    SchemaFacetSchema,
    v.pipe(v.any(), v.description('The facet to remove. See <a>SchemaFacet</a> for details.')),
  ]),
  ObjectReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(v.any(), v.description('A reference to the object to remove the facet from.')),
  ]),
})

export type RemoveFacetFromObjectRequest = v.InferOutput<typeof RemoveFacetFromObjectRequestSchema>

export const RuleKeySchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9._-]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type RuleKey = v.InferOutput<typeof RuleKeySchema>

export const RuleParameterKeySchema = v.string()

export type RuleParameterKey = v.InferOutput<typeof RuleParameterKeySchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description('A list of tag key-value pairs.')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TypedLinkFacetAttributeUpdateListSchema = v.array(TypedLinkFacetAttributeUpdateSchema)

export type TypedLinkFacetAttributeUpdateList = v.InferOutput<
  typeof TypedLinkFacetAttributeUpdateListSchema
>

export const UntagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(v.any(), v.description('Keys of the tag that need to be removed from the resource.')),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateFacetRequestSchema = v.object({
  Name: v.intersect([FacetNameSchema, v.pipe(v.any(), v.description('The name of the facet.'))]),
  AttributeUpdates: v.optional(
    v.intersect([
      FacetAttributeUpdateListSchema,
      v.pipe(
        v.any(),
        v.description(
          'List of attributes that need to be updated in a given schema <a>Facet</a>. Each attribute is followed by <code>AttributeAction</code>, which specifies the type of update operation to perform. ',
        ),
      ),
    ]),
  ),
  ObjectType: v.optional(
    v.intersect([
      ObjectTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The object type that is associated with the facet. See <a>CreateFacetRequest$ObjectType</a> for more details.',
        ),
      ),
    ]),
  ),
})

export type UpdateFacetRequest = v.InferOutput<typeof UpdateFacetRequestSchema>

export const UpdateLinkAttributesRequestSchema = v.object({
  TypedLinkSpecifier: v.intersect([
    TypedLinkSpecifierSchema,
    v.pipe(v.any(), v.description('Allows a typed link specifier to be accepted as input.')),
  ]),
  AttributeUpdates: v.intersect([
    LinkAttributeUpdateListSchema,
    v.pipe(v.any(), v.description('The attributes update structure.')),
  ]),
})

export type UpdateLinkAttributesRequest = v.InferOutput<typeof UpdateLinkAttributesRequestSchema>

export const UpdateObjectAttributesRequestSchema = v.object({
  ObjectReference: v.intersect([
    ObjectReferenceSchema,
    v.pipe(v.any(), v.description('The reference that identifies the object.')),
  ]),
  AttributeUpdates: v.intersect([
    ObjectAttributeUpdateListSchema,
    v.pipe(v.any(), v.description('The attributes update structure.')),
  ]),
})

export type UpdateObjectAttributesRequest = v.InferOutput<
  typeof UpdateObjectAttributesRequestSchema
>

export const UpdateSchemaRequestSchema = v.object({
  Name: v.intersect([SchemaNameSchema, v.pipe(v.any(), v.description('The name of the schema.'))]),
})

export type UpdateSchemaRequest = v.InferOutput<typeof UpdateSchemaRequestSchema>

export const UpdateTypedLinkFacetRequestSchema = v.object({
  Name: v.intersect([
    TypedLinkNameSchema,
    v.pipe(v.any(), v.description('The unique name of the typed link facet.')),
  ]),
  AttributeUpdates: v.intersect([
    TypedLinkFacetAttributeUpdateListSchema,
    v.pipe(v.any(), v.description('Attributes update structure.')),
  ]),
  IdentityAttributeOrder: v.intersect([
    AttributeNameListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The order of identity attributes for the facet, from most significant to least significant. The ability to filter typed links considers the order that the attributes are defined on the typed link facet. When providing ranges to a typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range. Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls. For more information about identity attributes, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
      ),
    ),
  ]),
})

export type UpdateTypedLinkFacetRequest = v.InferOutput<typeof UpdateTypedLinkFacetRequestSchema>

export const UpgradeAppliedSchemaRequestSchema = v.object({
  PublishedSchemaArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The revision of the published schema to upgrade the directory to.'),
    ),
  ]),
  DirectoryArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN for the directory to which the upgraded schema will be applied.'),
    ),
  ]),
  DryRun: v.optional(
    v.intersect([
      BoolSchema,
      v.pipe(
        v.any(),
        v.description(
          'Used for testing whether the major version schemas are backward compatible or not. If schema compatibility fails, an exception would be thrown else the call would succeed but no changes will be saved. This parameter is optional.',
        ),
      ),
    ]),
  ),
})

export type UpgradeAppliedSchemaRequest = v.InferOutput<typeof UpgradeAppliedSchemaRequestSchema>

export const UpgradePublishedSchemaRequestSchema = v.object({
  DevelopmentSchemaArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the development schema with the changes used for the upgrade.'),
    ),
  ]),
  PublishedSchemaArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the published schema to be upgraded.')),
  ]),
  MinorVersion: v.intersect([
    VersionSchema,
    v.pipe(
      v.any(),
      v.description(
        'Identifies the minor version of the published schema that will be created. This parameter is NOT optional.',
      ),
    ),
  ]),
  DryRun: v.optional(
    v.intersect([
      BoolSchema,
      v.pipe(
        v.any(),
        v.description(
          'Used for testing whether the Development schema provided is backwards compatible, or not, with the publish schema provided by the user to be upgraded. If schema compatibility fails, an exception would be thrown else the call would succeed. This parameter is optional and defaults to false.',
        ),
      ),
    ]),
  ),
})

export type UpgradePublishedSchemaRequest = v.InferOutput<
  typeof UpgradePublishedSchemaRequestSchema
>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const putAmazonclouddirectory20170111ObjectFacetsXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    SchemaFacet: v.pipe(
      v.partial(
        v.object({
          SchemaArn: v.intersect([
            ArnSchema,
            v.pipe(
              v.any(),
              v.description(
                'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
              ),
            ),
          ]),
          FacetName: v.intersect([
            FacetNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the facet. If this value is set, SchemaArn must also be set.',
              ),
            ),
          ]),
        }),
      ),
      v.description('A facet.'),
    ),
    ObjectAttributeList: v.optional(
      v.pipe(
        v.array(AttributeKeyAndValueSchema),
        v.description('Attributes on the facet that you are adding to the object.'),
      ),
    ),
    ObjectReference: v.pipe(
      v.partial(
        v.object({
          Selector: v.intersect([
            SelectorObjectReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description('The reference that identifies an object.'),
    ),
  }),
  response: AddFacetToObjectResponseSchema,
})

export const putAmazonclouddirectory20170111SchemaApplyXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    PublishedSchemaArn: v.pipe(
      v.string(),
      v.description(
        'Published schema Amazon Resource Name (ARN) that needs to be copied. For more information, see <a>arns</a>.',
      ),
    ),
  }),
  response: ApplySchemaResponseSchema,
})

export const putAmazonclouddirectory20170111ObjectAttachXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    ParentReference: v.pipe(
      v.partial(
        v.object({
          Selector: v.intersect([
            SelectorObjectReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description('The reference that identifies an object.'),
    ),
    ChildReference: v.pipe(
      v.partial(
        v.object({
          Selector: v.intersect([
            SelectorObjectReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description('The reference that identifies an object.'),
    ),
    LinkName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('The link name with which the child object is attached to the parent.'),
    ),
  }),
  response: AttachObjectResponseSchema,
})

export const putAmazonclouddirectory20170111PolicyAttachXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    PolicyReference: v.pipe(
      v.partial(
        v.object({
          Selector: v.intersect([
            SelectorObjectReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description('The reference that identifies an object.'),
    ),
    ObjectReference: v.pipe(
      v.partial(
        v.object({
          Selector: v.intersect([
            SelectorObjectReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description('The reference that identifies an object.'),
    ),
  }),
  response: AttachPolicyResponseSchema,
})

export const putAmazonclouddirectory20170111IndexAttachXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    IndexReference: v.pipe(
      v.partial(
        v.object({
          Selector: v.intersect([
            SelectorObjectReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description('The reference that identifies an object.'),
    ),
    TargetReference: v.pipe(
      v.partial(
        v.object({
          Selector: v.intersect([
            SelectorObjectReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description('The reference that identifies an object.'),
    ),
  }),
  response: AttachToIndexResponseSchema,
})

export const putAmazonclouddirectory20170111TypedlinkAttachXAmzDataPartitionHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
    }),
    json: v.object({
      SourceObjectReference: v.pipe(
        v.partial(
          v.object({
            Selector: v.intersect([
              SelectorObjectReferenceSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description('The reference that identifies an object.'),
      ),
      TargetObjectReference: v.pipe(
        v.partial(
          v.object({
            Selector: v.intersect([
              SelectorObjectReferenceSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description('The reference that identifies an object.'),
      ),
      TypedLinkFacet: v.pipe(
        v.partial(
          v.object({
            SchemaArn: v.intersect([
              ArnSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                ),
              ),
            ]),
            TypedLinkName: v.intersect([
              TypedLinkNameSchema,
              v.pipe(v.any(), v.description('The unique name of the typed link facet.')),
            ]),
          }),
        ),
        v.description(
          'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
        ),
      ),
      Attributes: v.pipe(
        v.array(AttributeNameAndValueSchema),
        v.description('A set of attributes that are associated with the typed link.'),
      ),
    }),
    response: AttachTypedLinkResponseSchema,
  },
)

export const postAmazonclouddirectory20170111BatchreadXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
    'x-amz-consistency-level': v.optional(v.picklist(['SERIALIZABLE', 'EVENTUAL'])),
  }),
  json: v.object({
    Operations: v.pipe(
      v.array(BatchReadOperationSchema),
      v.description('A list of operations that are part of the batch.'),
    ),
  }),
  response: BatchReadResponseSchema,
})

export const putAmazonclouddirectory20170111BatchwriteXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    Operations: v.pipe(
      v.array(BatchWriteOperationSchema),
      v.description('A list of operations that are part of the batch.'),
    ),
  }),
  response: BatchWriteResponseSchema,
})

export const putAmazonclouddirectory20170111DirectoryCreateXAmzDataPartitionHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
    }),
    json: v.object({
      Name: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'The name of the <a>Directory</a>. Should be unique per account, per region.',
        ),
      ),
    }),
    response: CreateDirectoryResponseSchema,
  },
)

export const putAmazonclouddirectory20170111FacetCreateXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    Name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('The name of the <a>Facet</a>, which is unique for a given schema.'),
    ),
    Attributes: v.optional(
      v.pipe(
        v.array(FacetAttributeSchema),
        v.description('The attributes that are associated with the <a>Facet</a>.'),
      ),
    ),
    ObjectType: v.optional(
      v.pipe(
        v.picklist(['NODE', 'LEAF_NODE', 'POLICY', 'INDEX']),
        v.description(
          '<p>Specifies whether a given object created from this facet is of type node, leaf node, policy or index.</p> <ul> <li> <p>Node: Can have multiple children but one parent.</p> </li> </ul> <ul> <li> <p>Leaf node: Cannot have children but can have multiple parents.</p> </li> </ul> <ul> <li> <p>Policy: Allows you to store a policy document and policy type. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.</p> </li> </ul> <ul> <li> <p>Index: Can be created with the Index API.</p> </li> </ul>',
        ),
      ),
    ),
    FacetStyle: v.optional(
      v.pipe(
        v.picklist(['STATIC', 'DYNAMIC']),
        v.description(
          'There are two different styles that you can define on any given facet, <code>Static</code> and <code>Dynamic</code>. For static facets, all attributes must be defined in the schema. For dynamic facets, attributes can be defined during data plane operations.',
        ),
      ),
    ),
  }),
  response: CreateFacetResponseSchema,
})

export const putAmazonclouddirectory20170111IndexXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    OrderedIndexedAttributeList: v.pipe(
      v.array(AttributeKeySchema),
      v.description(
        'Specifies the attributes that should be indexed on. Currently only a single attribute is supported.',
      ),
    ),
    IsUnique: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the attribute that is being indexed has unique values or not.',
      ),
    ),
    ParentReference: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Selector: v.intersect([
              SelectorObjectReferenceSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description('The reference that identifies an object.'),
      ),
    ),
    LinkName: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description('The name of the link between the parent object and the index object.'),
      ),
    ),
  }),
  response: CreateIndexResponseSchema,
})

export const putAmazonclouddirectory20170111ObjectXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    SchemaFacets: v.pipe(
      v.array(SchemaFacetSchema),
      v.description(
        'A list of schema facets to be associated with the object. Do not provide minor version components. See <a>SchemaFacet</a> for details.',
      ),
    ),
    ObjectAttributeList: v.optional(
      v.pipe(
        v.array(AttributeKeyAndValueSchema),
        v.description(
          'The attribute map whose attribute ARN contains the key and attribute value as the map value.',
        ),
      ),
    ),
    ParentReference: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Selector: v.intersect([
              SelectorObjectReferenceSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description('The reference that identifies an object.'),
      ),
    ),
    LinkName: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description('The name of link that is used to attach this object to a parent.'),
      ),
    ),
  }),
  response: CreateObjectResponseSchema,
})

export const putAmazonclouddirectory20170111SchemaCreateHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(32)),
      v.description(
        'The name that is associated with the schema. This is unique to each account and in each region.',
      ),
    ),
  }),
  response: CreateSchemaResponseSchema,
})

export const putAmazonclouddirectory20170111TypedlinkFacetCreateXAmzDataPartitionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
    }),
    json: v.object({
      Facet: v.pipe(
        v.partial(
          v.object({
            Name: v.intersect([
              TypedLinkNameSchema,
              v.pipe(v.any(), v.description('The unique name of the typed link facet.')),
            ]),
            Attributes: v.intersect([
              TypedLinkAttributeDefinitionListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A set of key-value pairs associated with the typed link. Typed link attributes are used when you have data values that are related to the link itself, and not to one of the two objects being linked. Identity attributes also serve to distinguish the link from others of the same type between the same objects.',
                ),
              ),
            ]),
            IdentityAttributeOrder: v.intersect([
              AttributeNameListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The set of attributes that distinguish links made from this facet from each other, in the order of significance. Listing typed links can filter on the values of these attributes. See <a>ListOutgoingTypedLinks</a> and <a>ListIncomingTypedLinks</a> for details.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Defines the typed links structure and its attributes. To create a typed link facet, use the <a>CreateTypedLinkFacet</a> API.',
        ),
      ),
    }),
    response: CreateTypedLinkFacetResponseSchema,
  })

export const putAmazonclouddirectory20170111DirectoryXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  response: DeleteDirectoryResponseSchema,
})

export const putAmazonclouddirectory20170111FacetDeleteXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    Name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('The name of the facet to delete.'),
    ),
  }),
  response: DeleteFacetResponseSchema,
})

export const putAmazonclouddirectory20170111ObjectDeleteXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    ObjectReference: v.pipe(
      v.partial(
        v.object({
          Selector: v.intersect([
            SelectorObjectReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description('The reference that identifies an object.'),
    ),
  }),
  response: DeleteObjectResponseSchema,
})

export const putAmazonclouddirectory20170111SchemaXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  response: DeleteSchemaResponseSchema,
})

export const putAmazonclouddirectory20170111TypedlinkFacetDeleteXAmzDataPartitionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
    }),
    json: v.object({
      Name: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/)),
        v.description('The unique name of the typed link facet.'),
      ),
    }),
    response: DeleteTypedLinkFacetResponseSchema,
  })

export const putAmazonclouddirectory20170111IndexDetachXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    IndexReference: v.pipe(
      v.partial(
        v.object({
          Selector: v.intersect([
            SelectorObjectReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description('The reference that identifies an object.'),
    ),
    TargetReference: v.pipe(
      v.partial(
        v.object({
          Selector: v.intersect([
            SelectorObjectReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description('The reference that identifies an object.'),
    ),
  }),
  response: DetachFromIndexResponseSchema,
})

export const putAmazonclouddirectory20170111ObjectDetachXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    ParentReference: v.pipe(
      v.partial(
        v.object({
          Selector: v.intersect([
            SelectorObjectReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description('The reference that identifies an object.'),
    ),
    LinkName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('The link name associated with the object that needs to be detached.'),
    ),
  }),
  response: DetachObjectResponseSchema,
})

export const putAmazonclouddirectory20170111PolicyDetachXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    PolicyReference: v.pipe(
      v.partial(
        v.object({
          Selector: v.intersect([
            SelectorObjectReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description('The reference that identifies an object.'),
    ),
    ObjectReference: v.pipe(
      v.partial(
        v.object({
          Selector: v.intersect([
            SelectorObjectReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description('The reference that identifies an object.'),
    ),
  }),
  response: DetachPolicyResponseSchema,
})

export const putAmazonclouddirectory20170111TypedlinkDetachXAmzDataPartitionHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
    }),
    json: v.object({
      TypedLinkSpecifier: v.pipe(
        v.partial(
          v.object({
            TypedLinkFacet: v.intersect([
              TypedLinkSchemaAndFacetNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Identifies the typed link facet that is associated with the typed link.',
                ),
              ),
            ]),
            SourceObjectReference: v.intersect([
              ObjectReferenceSchema,
              v.pipe(
                v.any(),
                v.description('Identifies the source object that the typed link will attach to.'),
              ),
            ]),
            TargetObjectReference: v.intersect([
              ObjectReferenceSchema,
              v.pipe(
                v.any(),
                v.description('Identifies the target object that the typed link will attach to.'),
              ),
            ]),
            IdentityAttributeValues: v.intersect([
              AttributeNameAndValueListSchema,
              v.pipe(v.any(), v.description('Identifies the attribute value to update.')),
            ]),
          }),
        ),
        v.description(
          'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
        ),
      ),
    }),
  },
)

export const putAmazonclouddirectory20170111DirectoryDisableXAmzDataPartitionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
    }),
    response: DisableDirectoryResponseSchema,
  })

export const putAmazonclouddirectory20170111DirectoryEnableXAmzDataPartitionHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
    }),
    response: EnableDirectoryResponseSchema,
  },
)

export const postAmazonclouddirectory20170111SchemaGetappliedschemaHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    SchemaArn: v.pipe(v.string(), v.description('The ARN of the applied schema.')),
  }),
  response: GetAppliedSchemaVersionResponseSchema,
})

export const postAmazonclouddirectory20170111DirectoryGetXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  response: GetDirectoryResponseSchema,
})

export const putAmazonclouddirectory20170111FacetXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    Name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('The name of the facet.'),
    ),
    AttributeUpdates: v.optional(
      v.pipe(
        v.array(FacetAttributeUpdateSchema),
        v.description(
          'List of attributes that need to be updated in a given schema <a>Facet</a>. Each attribute is followed by <code>AttributeAction</code>, which specifies the type of update operation to perform. ',
        ),
      ),
    ),
    ObjectType: v.optional(
      v.pipe(
        v.picklist(['NODE', 'LEAF_NODE', 'POLICY', 'INDEX']),
        v.description(
          'The object type that is associated with the facet. See <a>CreateFacetRequest$ObjectType</a> for more details.',
        ),
      ),
    ),
  }),
  response: UpdateFacetResponseSchema,
})

export const postAmazonclouddirectory20170111FacetXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    Name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('The name of the facet to retrieve.'),
    ),
  }),
  response: GetFacetResponseSchema,
})

export const postAmazonclouddirectory20170111TypedlinkAttributesGetXAmzDataPartitionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
    }),
    json: v.object({
      TypedLinkSpecifier: v.pipe(
        v.partial(
          v.object({
            TypedLinkFacet: v.intersect([
              TypedLinkSchemaAndFacetNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Identifies the typed link facet that is associated with the typed link.',
                ),
              ),
            ]),
            SourceObjectReference: v.intersect([
              ObjectReferenceSchema,
              v.pipe(
                v.any(),
                v.description('Identifies the source object that the typed link will attach to.'),
              ),
            ]),
            TargetObjectReference: v.intersect([
              ObjectReferenceSchema,
              v.pipe(
                v.any(),
                v.description('Identifies the target object that the typed link will attach to.'),
              ),
            ]),
            IdentityAttributeValues: v.intersect([
              AttributeNameAndValueListSchema,
              v.pipe(v.any(), v.description('Identifies the attribute value to update.')),
            ]),
          }),
        ),
        v.description(
          'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
        ),
      ),
      AttributeNames: v.pipe(
        v.array(AttributeNameSchema),
        v.description('A list of attribute names whose values will be retrieved.'),
      ),
      ConsistencyLevel: v.optional(
        v.pipe(
          v.picklist(['SERIALIZABLE', 'EVENTUAL']),
          v.description(
            'The consistency level at which to retrieve the attributes on a typed link.',
          ),
        ),
      ),
    }),
    response: GetLinkAttributesResponseSchema,
  })

export const postAmazonclouddirectory20170111ObjectAttributesGetXAmzDataPartitionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
      'x-amz-consistency-level': v.optional(v.picklist(['SERIALIZABLE', 'EVENTUAL'])),
    }),
    json: v.object({
      ObjectReference: v.pipe(
        v.partial(
          v.object({
            Selector: v.intersect([
              SelectorObjectReferenceSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description('The reference that identifies an object.'),
      ),
      SchemaFacet: v.pipe(
        v.partial(
          v.object({
            SchemaArn: v.intersect([
              ArnSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                ),
              ),
            ]),
            FacetName: v.intersect([
              FacetNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the facet. If this value is set, SchemaArn must also be set.',
                ),
              ),
            ]),
          }),
        ),
        v.description('A facet.'),
      ),
      AttributeNames: v.pipe(
        v.array(AttributeNameSchema),
        v.description('List of attribute names whose values will be retrieved.'),
      ),
    }),
    response: GetObjectAttributesResponseSchema,
  })

export const postAmazonclouddirectory20170111ObjectInformationXAmzDataPartitionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
      'x-amz-consistency-level': v.optional(v.picklist(['SERIALIZABLE', 'EVENTUAL'])),
    }),
    json: v.object({
      ObjectReference: v.pipe(
        v.partial(
          v.object({
            Selector: v.intersect([
              SelectorObjectReferenceSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description('The reference that identifies an object.'),
      ),
    }),
    response: GetObjectInformationResponseSchema,
  })

export const putAmazonclouddirectory20170111SchemaJsonXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({ Document: v.pipe(v.string(), v.description('The replacement JSON schema.')) }),
  response: PutSchemaFromJsonResponseSchema,
})

export const postAmazonclouddirectory20170111SchemaJsonXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  response: GetSchemaAsJsonResponseSchema,
})

export const postAmazonclouddirectory20170111TypedlinkFacetGetXAmzDataPartitionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
    }),
    json: v.object({
      Name: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/)),
        v.description('The unique name of the typed link facet.'),
      ),
    }),
    response: GetTypedLinkFacetInformationResponseSchema,
  })

export const postAmazonclouddirectory20170111SchemaAppliedHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    DirectoryArn: v.pipe(v.string(), v.description('The ARN of the directory you are listing.')),
    SchemaArn: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The response for <code>ListAppliedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
        ),
      ),
    ),
    NextToken: v.optional(v.pipe(v.string(), v.description('The pagination token.'))),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The maximum number of results to retrieve.'),
      ),
    ),
  }),
  response: ListAppliedSchemaArnsResponseSchema,
})

export const postAmazonclouddirectory20170111ObjectIndicesXAmzDataPartitionHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
    'x-amz-consistency-level': v.optional(v.picklist(['SERIALIZABLE', 'EVENTUAL'])),
  }),
  json: v.object({
    TargetReference: v.pipe(
      v.partial(
        v.object({
          Selector: v.intersect([
            SelectorObjectReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description('The reference that identifies an object.'),
    ),
    NextToken: v.optional(v.pipe(v.string(), v.description('The pagination token.'))),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The maximum number of results to retrieve.'),
      ),
    ),
  }),
  response: ListAttachedIndicesResponseSchema,
})

export const postAmazonclouddirectory20170111SchemaDevelopmentHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      NextToken: v.pipe(v.string(), v.description('The pagination token.')),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The maximum number of results to retrieve.'),
      ),
    }),
  ),
  response: ListDevelopmentSchemaArnsResponseSchema,
})

export const postAmazonclouddirectory20170111DirectoryListHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      NextToken: v.pipe(v.string(), v.description('The pagination token.')),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The maximum number of results to retrieve.'),
      ),
      state: v.pipe(
        v.picklist(['ENABLED', 'DISABLED', 'DELETED']),
        v.description(
          'The state of the directories in the list. Can be either Enabled, Disabled, or Deleted.',
        ),
      ),
    }),
  ),
  response: ListDirectoriesResponseSchema,
})

export const postAmazonclouddirectory20170111FacetAttributesXAmzDataPartitionHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
    }),
    json: v.object({
      Name: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The name of the facet whose attributes will be retrieved.'),
      ),
      NextToken: v.optional(v.pipe(v.string(), v.description('The pagination token.'))),
      MaxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The maximum number of results to retrieve.'),
        ),
      ),
    }),
    response: ListFacetAttributesResponseSchema,
  })

export const postAmazonclouddirectory20170111FacetListXAmzDataPartitionHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.partial(
    v.object({
      NextToken: v.pipe(v.string(), v.description('The pagination token.')),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The maximum number of results to retrieve.'),
      ),
    }),
  ),
  response: ListFacetNamesResponseSchema,
})

export const postAmazonclouddirectory20170111TypedlinkIncomingXAmzDataPartitionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
    }),
    json: v.object({
      ObjectReference: v.pipe(
        v.partial(
          v.object({
            Selector: v.intersect([
              SelectorObjectReferenceSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description('The reference that identifies an object.'),
      ),
      FilterAttributeRanges: v.optional(
        v.pipe(
          v.array(TypedLinkAttributeRangeSchema),
          v.description(
            'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
          ),
        ),
      ),
      FilterTypedLink: v.optional(
        v.pipe(
          v.partial(
            v.object({
              SchemaArn: v.intersect([
                ArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                  ),
                ),
              ]),
              TypedLinkName: v.intersect([
                TypedLinkNameSchema,
                v.pipe(v.any(), v.description('The unique name of the typed link facet.')),
              ]),
            }),
          ),
          v.description(
            'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
          ),
        ),
      ),
      NextToken: v.optional(v.pipe(v.string(), v.description('The pagination token.'))),
      MaxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The maximum number of results to retrieve.'),
        ),
      ),
      ConsistencyLevel: v.optional(
        v.pipe(
          v.picklist(['SERIALIZABLE', 'EVENTUAL']),
          v.description('The consistency level to execute the request at.'),
        ),
      ),
    }),
    response: ListIncomingTypedLinksResponseSchema,
  })

export const postAmazonclouddirectory20170111IndexTargetsXAmzDataPartitionHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
    'x-amz-consistency-level': v.optional(v.picklist(['SERIALIZABLE', 'EVENTUAL'])),
  }),
  json: v.object({
    RangesOnIndexedValues: v.optional(
      v.pipe(
        v.array(ObjectAttributeRangeSchema),
        v.description('Specifies the ranges of indexed values that you want to query.'),
      ),
    ),
    IndexReference: v.pipe(
      v.partial(
        v.object({
          Selector: v.intersect([
            SelectorObjectReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description('The reference that identifies an object.'),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'The maximum number of objects in a single page to retrieve from the index during a request. For more information, see <a href="http://docs.aws.amazon.com/clouddirectory/latest/developerguide/limits.html">Amazon Cloud Directory Limits</a>.',
        ),
      ),
    ),
    NextToken: v.optional(v.pipe(v.string(), v.description('The pagination token.'))),
  }),
  response: ListIndexResponseSchema,
})

export const postAmazonclouddirectory20170111SchemaManagedHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      SchemaArn: v.pipe(
        v.string(),
        v.description(
          'The response for ListManagedSchemaArns. When this parameter is used, all minor version ARNs for a major version are listed.',
        ),
      ),
      NextToken: v.pipe(v.string(), v.description('The pagination token.')),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The maximum number of results to retrieve.'),
      ),
    }),
  ),
  response: ListManagedSchemaArnsResponseSchema,
})

export const postAmazonclouddirectory20170111ObjectAttributesXAmzDataPartitionHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
      'x-amz-consistency-level': v.optional(v.picklist(['SERIALIZABLE', 'EVENTUAL'])),
    }),
    json: v.object({
      ObjectReference: v.pipe(
        v.partial(
          v.object({
            Selector: v.intersect([
              SelectorObjectReferenceSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description('The reference that identifies an object.'),
      ),
      NextToken: v.optional(v.pipe(v.string(), v.description('The pagination token.'))),
      MaxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          ),
        ),
      ),
      FacetFilter: v.optional(
        v.pipe(
          v.partial(
            v.object({
              SchemaArn: v.intersect([
                ArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                  ),
                ),
              ]),
              FacetName: v.intersect([
                FacetNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The name of the facet. If this value is set, SchemaArn must also be set.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('A facet.'),
        ),
      ),
    }),
    response: ListObjectAttributesResponseSchema,
  })

export const postAmazonclouddirectory20170111ObjectChildrenXAmzDataPartitionHandler = defineHandler(
  {
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
      'x-amz-consistency-level': v.optional(v.picklist(['SERIALIZABLE', 'EVENTUAL'])),
    }),
    json: v.object({
      ObjectReference: v.pipe(
        v.partial(
          v.object({
            Selector: v.intersect([
              SelectorObjectReferenceSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description('The reference that identifies an object.'),
      ),
      NextToken: v.optional(v.pipe(v.string(), v.description('The pagination token.'))),
      MaxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          ),
        ),
      ),
    }),
    response: ListObjectChildrenResponseSchema,
  },
)

export const postAmazonclouddirectory20170111ObjectParentpathsXAmzDataPartitionHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
    }),
    json: v.object({
      ObjectReference: v.pipe(
        v.partial(
          v.object({
            Selector: v.intersect([
              SelectorObjectReferenceSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description('The reference that identifies an object.'),
      ),
      NextToken: v.optional(v.pipe(v.string(), v.description('The pagination token.'))),
      MaxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          ),
        ),
      ),
    }),
    response: ListObjectParentPathsResponseSchema,
  })

export const postAmazonclouddirectory20170111ObjectParentXAmzDataPartitionHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
    'x-amz-consistency-level': v.optional(v.picklist(['SERIALIZABLE', 'EVENTUAL'])),
  }),
  json: v.object({
    ObjectReference: v.pipe(
      v.partial(
        v.object({
          Selector: v.intersect([
            SelectorObjectReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description('The reference that identifies an object.'),
    ),
    NextToken: v.optional(v.pipe(v.string(), v.description('The pagination token.'))),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        ),
      ),
    ),
    IncludeAllLinksToEachParent: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When set to True, returns all <a>ListObjectParentsResponse$ParentLinks</a>. There could be multiple links between a parent-child pair.',
        ),
      ),
    ),
  }),
  response: ListObjectParentsResponseSchema,
})

export const postAmazonclouddirectory20170111ObjectPolicyXAmzDataPartitionHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
    'x-amz-consistency-level': v.optional(v.picklist(['SERIALIZABLE', 'EVENTUAL'])),
  }),
  json: v.object({
    ObjectReference: v.pipe(
      v.partial(
        v.object({
          Selector: v.intersect([
            SelectorObjectReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description('The reference that identifies an object.'),
    ),
    NextToken: v.optional(v.pipe(v.string(), v.description('The pagination token.'))),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        ),
      ),
    ),
  }),
  response: ListObjectPoliciesResponseSchema,
})

export const postAmazonclouddirectory20170111TypedlinkOutgoingXAmzDataPartitionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
    }),
    json: v.object({
      ObjectReference: v.pipe(
        v.partial(
          v.object({
            Selector: v.intersect([
              SelectorObjectReferenceSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description('The reference that identifies an object.'),
      ),
      FilterAttributeRanges: v.optional(
        v.pipe(
          v.array(TypedLinkAttributeRangeSchema),
          v.description(
            'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
          ),
        ),
      ),
      FilterTypedLink: v.optional(
        v.pipe(
          v.partial(
            v.object({
              SchemaArn: v.intersect([
                ArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                  ),
                ),
              ]),
              TypedLinkName: v.intersect([
                TypedLinkNameSchema,
                v.pipe(v.any(), v.description('The unique name of the typed link facet.')),
              ]),
            }),
          ),
          v.description(
            'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
          ),
        ),
      ),
      NextToken: v.optional(v.pipe(v.string(), v.description('The pagination token.'))),
      MaxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The maximum number of results to retrieve.'),
        ),
      ),
      ConsistencyLevel: v.optional(
        v.pipe(
          v.picklist(['SERIALIZABLE', 'EVENTUAL']),
          v.description('The consistency level to execute the request at.'),
        ),
      ),
    }),
    response: ListOutgoingTypedLinksResponseSchema,
  })

export const postAmazonclouddirectory20170111PolicyAttachmentXAmzDataPartitionHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
      'x-amz-consistency-level': v.optional(v.picklist(['SERIALIZABLE', 'EVENTUAL'])),
    }),
    json: v.object({
      PolicyReference: v.pipe(
        v.partial(
          v.object({
            Selector: v.intersect([
              SelectorObjectReferenceSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description('The reference that identifies an object.'),
      ),
      NextToken: v.optional(v.pipe(v.string(), v.description('The pagination token.'))),
      MaxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
          ),
        ),
      ),
    }),
    response: ListPolicyAttachmentsResponseSchema,
  })

export const postAmazonclouddirectory20170111SchemaPublishedHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      SchemaArn: v.pipe(
        v.string(),
        v.description(
          'The response for <code>ListPublishedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
        ),
      ),
      NextToken: v.pipe(v.string(), v.description('The pagination token.')),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The maximum number of results to retrieve.'),
      ),
    }),
  ),
  response: ListPublishedSchemaArnsResponseSchema,
})

export const postAmazonclouddirectory20170111TagsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    ResourceArn: v.pipe(
      v.string(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
      ),
    ),
    NextToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The pagination token. This is for future use. Currently pagination is not supported for tagging.',
        ),
      ),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(50)),
        v.description(
          'The <code>MaxResults</code> parameter sets the maximum number of results returned in a single page. This is for future use and is not supported currently.',
        ),
      ),
    ),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postAmazonclouddirectory20170111TypedlinkFacetAttributesXAmzDataPartitionHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
    }),
    json: v.object({
      Name: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/)),
        v.description('The unique name of the typed link facet.'),
      ),
      NextToken: v.optional(v.pipe(v.string(), v.description('The pagination token.'))),
      MaxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The maximum number of results to retrieve.'),
        ),
      ),
    }),
    response: ListTypedLinkFacetAttributesResponseSchema,
  })

export const postAmazonclouddirectory20170111TypedlinkFacetListXAmzDataPartitionHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
    }),
    json: v.partial(
      v.object({
        NextToken: v.pipe(v.string(), v.description('The pagination token.')),
        MaxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The maximum number of results to retrieve.'),
        ),
      }),
    ),
    response: ListTypedLinkFacetNamesResponseSchema,
  })

export const postAmazonclouddirectory20170111PolicyLookupXAmzDataPartitionHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    ObjectReference: v.pipe(
      v.partial(
        v.object({
          Selector: v.intersect([
            SelectorObjectReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description('The reference that identifies an object.'),
    ),
    NextToken: v.optional(
      v.pipe(v.string(), v.description('The token to request the next page of results.')),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        ),
      ),
    ),
  }),
  response: LookupPolicyResponseSchema,
})

export const putAmazonclouddirectory20170111SchemaPublishXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    Version: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(10)),
      v.description(
        'The major version under which the schema will be published. Schemas have both a major and minor version associated with them.',
      ),
    ),
    MinorVersion: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(10)),
        v.description(
          'The minor version under which the schema will be published. This parameter is recommended. Schemas have both a major and minor version associated with them.',
        ),
      ),
    ),
    Name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          'The new name under which the schema will be published. If this is not provided, the development schema is considered.',
        ),
      ),
    ),
  }),
  response: PublishSchemaResponseSchema,
})

export const putAmazonclouddirectory20170111ObjectFacetsDeleteXAmzDataPartitionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
    }),
    json: v.object({
      SchemaFacet: v.pipe(
        v.partial(
          v.object({
            SchemaArn: v.intersect([
              ArnSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                ),
              ),
            ]),
            FacetName: v.intersect([
              FacetNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the facet. If this value is set, SchemaArn must also be set.',
                ),
              ),
            ]),
          }),
        ),
        v.description('A facet.'),
      ),
      ObjectReference: v.pipe(
        v.partial(
          v.object({
            Selector: v.intersect([
              SelectorObjectReferenceSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description('The reference that identifies an object.'),
      ),
    }),
    response: RemoveFacetFromObjectResponseSchema,
  })

export const putAmazonclouddirectory20170111TagsAddHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    ResourceArn: v.pipe(
      v.string(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
      ),
    ),
    Tags: v.pipe(v.array(TagSchema), v.description('A list of tag key-value pairs.')),
  }),
  response: TagResourceResponseSchema,
})

export const putAmazonclouddirectory20170111TagsRemoveHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    ResourceArn: v.pipe(
      v.string(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
      ),
    ),
    TagKeys: v.pipe(
      v.array(TagKeySchema),
      v.description('Keys of the tag that need to be removed from the resource.'),
    ),
  }),
  response: UntagResourceResponseSchema,
})

export const postAmazonclouddirectory20170111TypedlinkAttributesUpdateXAmzDataPartitionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-data-partition': v.string(),
    }),
    json: v.object({
      TypedLinkSpecifier: v.pipe(
        v.partial(
          v.object({
            TypedLinkFacet: v.intersect([
              TypedLinkSchemaAndFacetNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Identifies the typed link facet that is associated with the typed link.',
                ),
              ),
            ]),
            SourceObjectReference: v.intersect([
              ObjectReferenceSchema,
              v.pipe(
                v.any(),
                v.description('Identifies the source object that the typed link will attach to.'),
              ),
            ]),
            TargetObjectReference: v.intersect([
              ObjectReferenceSchema,
              v.pipe(
                v.any(),
                v.description('Identifies the target object that the typed link will attach to.'),
              ),
            ]),
            IdentityAttributeValues: v.intersect([
              AttributeNameAndValueListSchema,
              v.pipe(v.any(), v.description('Identifies the attribute value to update.')),
            ]),
          }),
        ),
        v.description(
          'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
        ),
      ),
      AttributeUpdates: v.pipe(
        v.array(LinkAttributeUpdateSchema),
        v.description('The attributes update structure.'),
      ),
    }),
    response: UpdateLinkAttributesResponseSchema,
  })

export const putAmazonclouddirectory20170111ObjectUpdateXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    ObjectReference: v.pipe(
      v.partial(
        v.object({
          Selector: v.intersect([
            SelectorObjectReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
      v.description('The reference that identifies an object.'),
    ),
    AttributeUpdates: v.pipe(
      v.array(ObjectAttributeUpdateSchema),
      v.description('The attributes update structure.'),
    ),
  }),
  response: UpdateObjectAttributesResponseSchema,
})

export const putAmazonclouddirectory20170111SchemaUpdateXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    Name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(32)),
      v.description('The name of the schema.'),
    ),
  }),
  response: UpdateSchemaResponseSchema,
})

export const putAmazonclouddirectory20170111TypedlinkFacetXAmzDataPartitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-data-partition': v.string(),
  }),
  json: v.object({
    Name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/)),
      v.description('The unique name of the typed link facet.'),
    ),
    AttributeUpdates: v.pipe(
      v.array(TypedLinkFacetAttributeUpdateSchema),
      v.description('Attributes update structure.'),
    ),
    IdentityAttributeOrder: v.pipe(
      v.array(AttributeNameSchema),
      v.description(
        'The order of identity attributes for the facet, from most significant to least significant. The ability to filter typed links considers the order that the attributes are defined on the typed link facet. When providing ranges to a typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range. Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls. For more information about identity attributes, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
      ),
    ),
  }),
  response: UpdateTypedLinkFacetResponseSchema,
})

export const putAmazonclouddirectory20170111SchemaUpgradeappliedHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    PublishedSchemaArn: v.pipe(
      v.string(),
      v.description('The revision of the published schema to upgrade the directory to.'),
    ),
    DirectoryArn: v.pipe(
      v.string(),
      v.description('The ARN for the directory to which the upgraded schema will be applied.'),
    ),
    DryRun: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Used for testing whether the major version schemas are backward compatible or not. If schema compatibility fails, an exception would be thrown else the call would succeed but no changes will be saved. This parameter is optional.',
        ),
      ),
    ),
  }),
  response: UpgradeAppliedSchemaResponseSchema,
})

export const putAmazonclouddirectory20170111SchemaUpgradepublishedHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    DevelopmentSchemaArn: v.pipe(
      v.string(),
      v.description('The ARN of the development schema with the changes used for the upgrade.'),
    ),
    PublishedSchemaArn: v.pipe(
      v.string(),
      v.description('The ARN of the published schema to be upgraded.'),
    ),
    MinorVersion: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(10)),
      v.description(
        'Identifies the minor version of the published schema that will be created. This parameter is NOT optional.',
      ),
    ),
    DryRun: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Used for testing whether the Development schema provided is backwards compatible, or not, with the publish schema provided by the user to be upgraded. If schema compatibility fails, an exception would be thrown else the call would succeed. This parameter is optional and defaults to false.',
        ),
      ),
    ),
  }),
  response: UpgradePublishedSchemaResponseSchema,
})
