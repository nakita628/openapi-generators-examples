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

export const AddFacetToObjectResponseSchema = Type.Object({}, { ref: 'AddFacetToObjectResponse' })

export type AddFacetToObjectResponse = Static<typeof AddFacetToObjectResponseSchema>

export const ArnSchema = Type.String({ ref: 'Arn' })

export type Arn = Static<typeof ArnSchema>

export const FacetNameSchema = Type.String({
  ref: 'FacetName',
  pattern: '^[a-zA-Z0-9._-]*$',
  minLength: 1,
  maxLength: 64,
})

export type FacetName = Static<typeof FacetNameSchema>

export const AttributeNameSchema = Type.String({
  ref: 'AttributeName',
  pattern: '^[a-zA-Z0-9._:-]*$',
  minLength: 1,
  maxLength: 230,
})

export type AttributeName = Static<typeof AttributeNameSchema>

export const AttributeKeySchema = Type.Object(
  {
    SchemaArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the schema that contains the facet and attribute.',
      }),
    ]),
    FacetName: Type.Intersect([
      FacetNameSchema,
      Type.Any({ description: 'The name of the facet that the attribute exists within.' }),
    ]),
    Name: Type.Intersect([
      AttributeNameSchema,
      Type.Any({ description: 'The name of the attribute.' }),
    ]),
  },
  { ref: 'AttributeKey', description: 'A unique identifier for an attribute.' },
)

export type AttributeKey = Static<typeof AttributeKeySchema>

export const StringAttributeValueSchema = Type.String({ ref: 'StringAttributeValue' })

export type StringAttributeValue = Static<typeof StringAttributeValueSchema>

export const BinaryAttributeValueSchema = Type.String({ ref: 'BinaryAttributeValue' })

export type BinaryAttributeValue = Static<typeof BinaryAttributeValueSchema>

export const BooleanAttributeValueSchema = Type.Boolean({ ref: 'BooleanAttributeValue' })

export type BooleanAttributeValue = Static<typeof BooleanAttributeValueSchema>

export const NumberAttributeValueSchema = Type.String({ ref: 'NumberAttributeValue' })

export type NumberAttributeValue = Static<typeof NumberAttributeValueSchema>

export const DatetimeAttributeValueSchema = Type.String({
  ref: 'DatetimeAttributeValue',
  format: 'date-time',
})

export type DatetimeAttributeValue = Static<typeof DatetimeAttributeValueSchema>

export const TypedAttributeValueSchema = Type.Object(
  {
    StringValue: Type.Optional(
      Type.Intersect([
        StringAttributeValueSchema,
        Type.Any({ description: 'A string data value.' }),
      ]),
    ),
    BinaryValue: Type.Optional(
      Type.Intersect([
        BinaryAttributeValueSchema,
        Type.Any({ description: 'A binary data value.' }),
      ]),
    ),
    BooleanValue: Type.Optional(
      Type.Intersect([
        BooleanAttributeValueSchema,
        Type.Any({ description: 'A Boolean data value.' }),
      ]),
    ),
    NumberValue: Type.Optional(
      Type.Intersect([
        NumberAttributeValueSchema,
        Type.Any({ description: 'A number data value.' }),
      ]),
    ),
    DatetimeValue: Type.Optional(
      Type.Intersect([
        DatetimeAttributeValueSchema,
        Type.Any({ description: 'A date and time value.' }),
      ]),
    ),
  },
  {
    ref: 'TypedAttributeValue',
    description:
      'Represents the data for a typed attribute. You can set one, and only one, of the elements. Each attribute in an item is a name-value pair. Attributes have a single value.',
  },
)

export type TypedAttributeValue = Static<typeof TypedAttributeValueSchema>

export const AttributeKeyAndValueSchema = Type.Object(
  {
    Key: Type.Intersect([
      AttributeKeySchema,
      Type.Any({ description: 'The key of the attribute.' }),
    ]),
    Value: Type.Intersect([
      TypedAttributeValueSchema,
      Type.Any({ description: 'The value of the attribute.' }),
    ]),
  },
  {
    ref: 'AttributeKeyAndValue',
    description: 'The combination of an attribute key and an attribute value.',
  },
)

export type AttributeKeyAndValue = Static<typeof AttributeKeyAndValueSchema>

export const SelectorObjectReferenceSchema = Type.String({ ref: 'SelectorObjectReference' })

export type SelectorObjectReference = Static<typeof SelectorObjectReferenceSchema>

export const InternalServiceExceptionSchema = Type.Any({ ref: 'InternalServiceException' })

export type InternalServiceException = Static<typeof InternalServiceExceptionSchema>

export const InvalidArnExceptionSchema = Type.Any({ ref: 'InvalidArnException' })

export type InvalidArnException = Static<typeof InvalidArnExceptionSchema>

export const RetryableConflictExceptionSchema = Type.Any({ ref: 'RetryableConflictException' })

export type RetryableConflictException = Static<typeof RetryableConflictExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const DirectoryNotEnabledExceptionSchema = Type.Any({ ref: 'DirectoryNotEnabledException' })

export type DirectoryNotEnabledException = Static<typeof DirectoryNotEnabledExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const FacetValidationExceptionSchema = Type.Any({ ref: 'FacetValidationException' })

export type FacetValidationException = Static<typeof FacetValidationExceptionSchema>

export const ApplySchemaResponseSchema = Type.Object(
  {
    AppliedSchemaArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The applied schema ARN that is associated with the copied schema in the <a>Directory</a>. You can use this ARN to describe the schema information applied on this directory. For more information, see <a>arns</a>.',
        }),
      ]),
    ),
    DirectoryArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN that is associated with the <a>Directory</a>. For more information, see <a>arns</a>.',
        }),
      ]),
    ),
  },
  { ref: 'ApplySchemaResponse' },
)

export type ApplySchemaResponse = Static<typeof ApplySchemaResponseSchema>

export const SchemaAlreadyExistsExceptionSchema = Type.Any({ ref: 'SchemaAlreadyExistsException' })

export type SchemaAlreadyExistsException = Static<typeof SchemaAlreadyExistsExceptionSchema>

export const InvalidAttachmentExceptionSchema = Type.Any({ ref: 'InvalidAttachmentException' })

export type InvalidAttachmentException = Static<typeof InvalidAttachmentExceptionSchema>

export const ObjectIdentifierSchema = Type.String({ ref: 'ObjectIdentifier' })

export type ObjectIdentifier = Static<typeof ObjectIdentifierSchema>

export const AttachObjectResponseSchema = Type.Object(
  {
    AttachedObjectIdentifier: Type.Optional(
      Type.Intersect([
        ObjectIdentifierSchema,
        Type.Any({
          description:
            'The attached <code>ObjectIdentifier</code>, which is the child <code>ObjectIdentifier</code>.',
        }),
      ]),
    ),
  },
  { ref: 'AttachObjectResponse' },
)

export type AttachObjectResponse = Static<typeof AttachObjectResponseSchema>

export const LinkNameAlreadyInUseExceptionSchema = Type.Any({
  ref: 'LinkNameAlreadyInUseException',
})

export type LinkNameAlreadyInUseException = Static<typeof LinkNameAlreadyInUseExceptionSchema>

export const AttachPolicyResponseSchema = Type.Object({}, { ref: 'AttachPolicyResponse' })

export type AttachPolicyResponse = Static<typeof AttachPolicyResponseSchema>

export const NotPolicyExceptionSchema = Type.Any({ ref: 'NotPolicyException' })

export type NotPolicyException = Static<typeof NotPolicyExceptionSchema>

export const AttachToIndexResponseSchema = Type.Object(
  {
    AttachedObjectIdentifier: Type.Optional(
      Type.Intersect([
        ObjectIdentifierSchema,
        Type.Any({
          description:
            'The <code>ObjectIdentifier</code> of the object that was attached to the index.',
        }),
      ]),
    ),
  },
  { ref: 'AttachToIndexResponse' },
)

export type AttachToIndexResponse = Static<typeof AttachToIndexResponseSchema>

export const IndexedAttributeMissingExceptionSchema = Type.Any({
  ref: 'IndexedAttributeMissingException',
})

export type IndexedAttributeMissingException = Static<typeof IndexedAttributeMissingExceptionSchema>

export const NotIndexExceptionSchema = Type.Any({ ref: 'NotIndexException' })

export type NotIndexException = Static<typeof NotIndexExceptionSchema>

export const TypedLinkNameSchema = Type.String({
  ref: 'TypedLinkName',
  pattern: '^[a-zA-Z0-9._-]*$',
})

export type TypedLinkName = Static<typeof TypedLinkNameSchema>

export const TypedLinkSchemaAndFacetNameSchema = Type.Object(
  {
    SchemaArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
      }),
    ]),
    TypedLinkName: Type.Intersect([
      TypedLinkNameSchema,
      Type.Any({ description: 'The unique name of the typed link facet.' }),
    ]),
  },
  {
    ref: 'TypedLinkSchemaAndFacetName',
    description:
      'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
  },
)

export type TypedLinkSchemaAndFacetName = Static<typeof TypedLinkSchemaAndFacetNameSchema>

export const ObjectReferenceSchema = Type.Object(
  {
    Selector: Type.Optional(
      Type.Intersect([
        SelectorObjectReferenceSchema,
        Type.Any({
          description:
            '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ObjectReference', description: 'The reference that identifies an object.' },
)

export type ObjectReference = Static<typeof ObjectReferenceSchema>

export const AttributeNameAndValueSchema = Type.Object(
  {
    AttributeName: Type.Intersect([
      AttributeNameSchema,
      Type.Any({ description: 'The attribute name of the typed link.' }),
    ]),
    Value: Type.Intersect([
      TypedAttributeValueSchema,
      Type.Any({ description: 'The value for the typed link.' }),
    ]),
  },
  {
    ref: 'AttributeNameAndValue',
    description: 'Identifies the attribute name and value for a typed link.',
  },
)

export type AttributeNameAndValue = Static<typeof AttributeNameAndValueSchema>

export const AttributeNameAndValueListSchema = Type.Array(AttributeNameAndValueSchema, {
  ref: 'AttributeNameAndValueList',
})

export type AttributeNameAndValueList = Static<typeof AttributeNameAndValueListSchema>

export const TypedLinkSpecifierSchema = Type.Object(
  {
    TypedLinkFacet: Type.Intersect([
      TypedLinkSchemaAndFacetNameSchema,
      Type.Any({
        description: 'Identifies the typed link facet that is associated with the typed link.',
      }),
    ]),
    SourceObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'Identifies the source object that the typed link will attach to.' }),
    ]),
    TargetObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'Identifies the target object that the typed link will attach to.' }),
    ]),
    IdentityAttributeValues: Type.Intersect([
      AttributeNameAndValueListSchema,
      Type.Any({ description: 'Identifies the attribute value to update.' }),
    ]),
  },
  {
    ref: 'TypedLinkSpecifier',
    description:
      'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
  },
)

export type TypedLinkSpecifier = Static<typeof TypedLinkSpecifierSchema>

export const AttachTypedLinkResponseSchema = Type.Object(
  {
    TypedLinkSpecifier: Type.Optional(
      Type.Intersect([
        TypedLinkSpecifierSchema,
        Type.Any({ description: 'Returns a typed link specifier as output.' }),
      ]),
    ),
  },
  { ref: 'AttachTypedLinkResponse' },
)

export type AttachTypedLinkResponse = Static<typeof AttachTypedLinkResponseSchema>

export const AttributeKeyAndValueListSchema = Type.Array(AttributeKeyAndValueSchema, {
  ref: 'AttributeKeyAndValueList',
})

export type AttributeKeyAndValueList = Static<typeof AttributeKeyAndValueListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const BatchListObjectAttributesResponseSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        AttributeKeyAndValueListSchema,
        Type.Any({
          description:
            'The attributes map that is associated with the object. <code>AttributeArn</code> is the key; attribute value is the value.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  {
    ref: 'BatchListObjectAttributesResponse',
    description: 'Represents the output of a <a>ListObjectAttributes</a> response operation.',
  },
)

export type BatchListObjectAttributesResponse = Static<
  typeof BatchListObjectAttributesResponseSchema
>

export const LinkNameToObjectIdentifierMapSchema = Type.Record(
  Type.String(),
  ObjectIdentifierSchema,
  { ref: 'LinkNameToObjectIdentifierMap' },
)

export type LinkNameToObjectIdentifierMap = Static<typeof LinkNameToObjectIdentifierMapSchema>

export const BatchListObjectChildrenResponseSchema = Type.Object(
  {
    Children: Type.Optional(
      Type.Intersect([
        LinkNameToObjectIdentifierMapSchema,
        Type.Any({
          description:
            'The children structure, which is a map with the key as the <code>LinkName</code> and <code>ObjectIdentifier</code> as the value.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  {
    ref: 'BatchListObjectChildrenResponse',
    description: 'Represents the output of a <a>ListObjectChildren</a> response operation.',
  },
)

export type BatchListObjectChildrenResponse = Static<typeof BatchListObjectChildrenResponseSchema>

export const SchemaFacetSchema = Type.Object(
  {
    SchemaArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
        }),
      ]),
    ),
    FacetName: Type.Optional(
      Type.Intersect([
        FacetNameSchema,
        Type.Any({
          description: 'The name of the facet. If this value is set, SchemaArn must also be set.',
        }),
      ]),
    ),
  },
  { ref: 'SchemaFacet', description: 'A facet.' },
)

export type SchemaFacet = Static<typeof SchemaFacetSchema>

export const SchemaFacetListSchema = Type.Array(SchemaFacetSchema, { ref: 'SchemaFacetList' })

export type SchemaFacetList = Static<typeof SchemaFacetListSchema>

export const BatchGetObjectInformationResponseSchema = Type.Object(
  {
    SchemaFacets: Type.Optional(
      Type.Intersect([
        SchemaFacetListSchema,
        Type.Any({ description: 'The facets attached to the specified object.' }),
      ]),
    ),
    ObjectIdentifier: Type.Optional(
      Type.Intersect([
        ObjectIdentifierSchema,
        Type.Any({ description: 'The <code>ObjectIdentifier</code> of the specified object.' }),
      ]),
    ),
  },
  {
    ref: 'BatchGetObjectInformationResponse',
    description: 'Represents the output of a <a>GetObjectInformation</a> response operation.',
  },
)

export type BatchGetObjectInformationResponse = Static<
  typeof BatchGetObjectInformationResponseSchema
>

export const BatchGetObjectAttributesResponseSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        AttributeKeyAndValueListSchema,
        Type.Any({ description: 'The attribute values that are associated with an object.' }),
      ]),
    ),
  },
  {
    ref: 'BatchGetObjectAttributesResponse',
    description: 'Represents the output of a <a>GetObjectAttributes</a> response operation.',
  },
)

export type BatchGetObjectAttributesResponse = Static<typeof BatchGetObjectAttributesResponseSchema>

export const IndexAttachmentSchema = Type.Object(
  {
    IndexedAttributes: Type.Optional(
      Type.Intersect([
        AttributeKeyAndValueListSchema,
        Type.Any({ description: 'The indexed attribute values.' }),
      ]),
    ),
    ObjectIdentifier: Type.Optional(
      Type.Intersect([
        ObjectIdentifierSchema,
        Type.Any({
          description:
            'In response to <a>ListIndex</a>, the <code>ObjectIdentifier</code> of the object attached to the index. In response to <a>ListAttachedIndices</a>, the <code>ObjectIdentifier</code> of the index attached to the object. This field will always contain the <code>ObjectIdentifier</code> of the object on the opposite side of the attachment specified in the query.',
        }),
      ]),
    ),
  },
  { ref: 'IndexAttachment', description: 'Represents an index and an attached object.' },
)

export type IndexAttachment = Static<typeof IndexAttachmentSchema>

export const IndexAttachmentListSchema = Type.Array(IndexAttachmentSchema, {
  ref: 'IndexAttachmentList',
})

export type IndexAttachmentList = Static<typeof IndexAttachmentListSchema>

export const BatchListAttachedIndicesResponseSchema = Type.Object(
  {
    IndexAttachments: Type.Optional(
      Type.Intersect([
        IndexAttachmentListSchema,
        Type.Any({ description: 'The indices attached to the specified object.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  {
    ref: 'BatchListAttachedIndicesResponse',
    description: 'Represents the output of a <a>ListAttachedIndices</a> response operation.',
  },
)

export type BatchListAttachedIndicesResponse = Static<typeof BatchListAttachedIndicesResponseSchema>

export const PathStringSchema = Type.String({ ref: 'PathString' })

export type PathString = Static<typeof PathStringSchema>

export const ObjectIdentifierListSchema = Type.Array(ObjectIdentifierSchema, {
  ref: 'ObjectIdentifierList',
})

export type ObjectIdentifierList = Static<typeof ObjectIdentifierListSchema>

export const PathToObjectIdentifiersSchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Intersect([
        PathStringSchema,
        Type.Any({
          description: 'The path that is used to identify the object starting from directory root.',
        }),
      ]),
    ),
    ObjectIdentifiers: Type.Optional(
      Type.Intersect([
        ObjectIdentifierListSchema,
        Type.Any({
          description:
            'Lists <code>ObjectIdentifiers</code> starting from directory root to the object in the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'PathToObjectIdentifiers',
    description:
      'Returns the path to the <code>ObjectIdentifiers</code> that is associated with the directory.',
  },
)

export type PathToObjectIdentifiers = Static<typeof PathToObjectIdentifiersSchema>

export const PathToObjectIdentifiersListSchema = Type.Array(PathToObjectIdentifiersSchema, {
  ref: 'PathToObjectIdentifiersList',
})

export type PathToObjectIdentifiersList = Static<typeof PathToObjectIdentifiersListSchema>

export const BatchListObjectParentPathsResponseSchema = Type.Object(
  {
    PathToObjectIdentifiersList: Type.Optional(
      Type.Intersect([
        PathToObjectIdentifiersListSchema,
        Type.Any({
          description:
            'Returns the path to the <code>ObjectIdentifiers</code> that are associated with the directory.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  {
    ref: 'BatchListObjectParentPathsResponse',
    description: 'Represents the output of a <a>ListObjectParentPaths</a> response operation.',
  },
)

export type BatchListObjectParentPathsResponse = Static<
  typeof BatchListObjectParentPathsResponseSchema
>

export const BatchListObjectPoliciesResponseSchema = Type.Object(
  {
    AttachedPolicyIds: Type.Optional(
      Type.Intersect([
        ObjectIdentifierListSchema,
        Type.Any({
          description:
            'A list of policy <code>ObjectIdentifiers</code>, that are attached to the object.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  {
    ref: 'BatchListObjectPoliciesResponse',
    description: 'Represents the output of a <a>ListObjectPolicies</a> response operation.',
  },
)

export type BatchListObjectPoliciesResponse = Static<typeof BatchListObjectPoliciesResponseSchema>

export const BatchListPolicyAttachmentsResponseSchema = Type.Object(
  {
    ObjectIdentifiers: Type.Optional(
      Type.Intersect([
        ObjectIdentifierListSchema,
        Type.Any({
          description: 'A list of <code>ObjectIdentifiers</code> to which the policy is attached.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  {
    ref: 'BatchListPolicyAttachmentsResponse',
    description: 'Represents the output of a <a>ListPolicyAttachments</a> response operation.',
  },
)

export type BatchListPolicyAttachmentsResponse = Static<
  typeof BatchListPolicyAttachmentsResponseSchema
>

export const PolicyTypeSchema = Type.String({ ref: 'PolicyType' })

export type PolicyType = Static<typeof PolicyTypeSchema>

export const PolicyAttachmentSchema = Type.Object(
  {
    PolicyId: Type.Optional(
      Type.Intersect([
        ObjectIdentifierSchema,
        Type.Any({ description: 'The ID of <code>PolicyAttachment</code>.' }),
      ]),
    ),
    ObjectIdentifier: Type.Optional(
      Type.Intersect([
        ObjectIdentifierSchema,
        Type.Any({
          description:
            'The <code>ObjectIdentifier</code> that is associated with <code>PolicyAttachment</code>.',
        }),
      ]),
    ),
    PolicyType: Type.Optional(
      Type.Intersect([
        PolicyTypeSchema,
        Type.Any({
          description:
            'The type of policy that can be associated with <code>PolicyAttachment</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'PolicyAttachment',
    description:
      'Contains the <code>PolicyType</code>, <code>PolicyId</code>, and the <code>ObjectIdentifier</code> to which it is attached. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
  },
)

export type PolicyAttachment = Static<typeof PolicyAttachmentSchema>

export const PolicyAttachmentListSchema = Type.Array(PolicyAttachmentSchema, {
  ref: 'PolicyAttachmentList',
})

export type PolicyAttachmentList = Static<typeof PolicyAttachmentListSchema>

export const PolicyToPathSchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Intersect([
        PathStringSchema,
        Type.Any({ description: 'The path that is referenced from the root.' }),
      ]),
    ),
    Policies: Type.Optional(
      Type.Intersect([
        PolicyAttachmentListSchema,
        Type.Any({ description: 'List of policy objects.' }),
      ]),
    ),
  },
  {
    ref: 'PolicyToPath',
    description:
      'Used when a regular object exists in a <a>Directory</a> and you want to find all of the policies that are associated with that object and the parent to that object.',
  },
)

export type PolicyToPath = Static<typeof PolicyToPathSchema>

export const PolicyToPathListSchema = Type.Array(PolicyToPathSchema, { ref: 'PolicyToPathList' })

export type PolicyToPathList = Static<typeof PolicyToPathListSchema>

export const BatchLookupPolicyResponseSchema = Type.Object(
  {
    PolicyToPathList: Type.Optional(
      Type.Intersect([
        PolicyToPathListSchema,
        Type.Any({
          description:
            'Provides list of path to policies. Policies contain <code>PolicyId</code>, <code>ObjectIdentifier</code>, and <code>PolicyType</code>. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  {
    ref: 'BatchLookupPolicyResponse',
    description: 'Represents the output of a <a>LookupPolicy</a> response operation.',
  },
)

export type BatchLookupPolicyResponse = Static<typeof BatchLookupPolicyResponseSchema>

export const BatchListIndexResponseSchema = Type.Object(
  {
    IndexAttachments: Type.Optional(
      Type.Intersect([
        IndexAttachmentListSchema,
        Type.Any({ description: 'The objects and indexed values attached to the index.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  {
    ref: 'BatchListIndexResponse',
    description: 'Represents the output of a <a>ListIndex</a> response operation.',
  },
)

export type BatchListIndexResponse = Static<typeof BatchListIndexResponseSchema>

export const TypedLinkSpecifierListSchema = Type.Array(TypedLinkSpecifierSchema, {
  ref: 'TypedLinkSpecifierList',
})

export type TypedLinkSpecifierList = Static<typeof TypedLinkSpecifierListSchema>

export const BatchListOutgoingTypedLinksResponseSchema = Type.Object(
  {
    TypedLinkSpecifiers: Type.Optional(
      Type.Intersect([
        TypedLinkSpecifierListSchema,
        Type.Any({ description: 'Returns a typed link specifier as output.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  {
    ref: 'BatchListOutgoingTypedLinksResponse',
    description: 'Represents the output of a <a>ListOutgoingTypedLinks</a> response operation.',
  },
)

export type BatchListOutgoingTypedLinksResponse = Static<
  typeof BatchListOutgoingTypedLinksResponseSchema
>

export const BatchListIncomingTypedLinksResponseSchema = Type.Object(
  {
    LinkSpecifiers: Type.Optional(
      Type.Intersect([
        TypedLinkSpecifierListSchema,
        Type.Any({ description: 'Returns one or more typed link specifiers as output.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  {
    ref: 'BatchListIncomingTypedLinksResponse',
    description: 'Represents the output of a <a>ListIncomingTypedLinks</a> response operation.',
  },
)

export type BatchListIncomingTypedLinksResponse = Static<
  typeof BatchListIncomingTypedLinksResponseSchema
>

export const BatchGetLinkAttributesResponseSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        AttributeKeyAndValueListSchema,
        Type.Any({ description: 'The attributes that are associated with the typed link.' }),
      ]),
    ),
  },
  {
    ref: 'BatchGetLinkAttributesResponse',
    description: 'Represents the output of a <a>GetLinkAttributes</a> response operation.',
  },
)

export type BatchGetLinkAttributesResponse = Static<typeof BatchGetLinkAttributesResponseSchema>

export const LinkNameSchema = Type.String({
  ref: 'LinkName',
  pattern: '[^\\/\\[\\]\\(\\):\\{\\}#@!?\\s\\\\;]+',
  minLength: 1,
  maxLength: 64,
})

export type LinkName = Static<typeof LinkNameSchema>

export const ObjectIdentifierAndLinkNameTupleSchema = Type.Object(
  {
    ObjectIdentifier: Type.Optional(
      Type.Intersect([
        ObjectIdentifierSchema,
        Type.Any({ description: 'The ID that is associated with the object.' }),
      ]),
    ),
    LinkName: Type.Optional(
      Type.Intersect([
        LinkNameSchema,
        Type.Any({ description: 'The name of the link between the parent and the child object.' }),
      ]),
    ),
  },
  {
    ref: 'ObjectIdentifierAndLinkNameTuple',
    description: 'A pair of ObjectIdentifier and LinkName.',
  },
)

export type ObjectIdentifierAndLinkNameTuple = Static<typeof ObjectIdentifierAndLinkNameTupleSchema>

export const ObjectIdentifierAndLinkNameListSchema = Type.Array(
  ObjectIdentifierAndLinkNameTupleSchema,
  { ref: 'ObjectIdentifierAndLinkNameList' },
)

export type ObjectIdentifierAndLinkNameList = Static<typeof ObjectIdentifierAndLinkNameListSchema>

export const BatchListObjectParentsResponseSchema = Type.Object(
  {
    ParentLinks: Type.Optional(
      Type.Intersect([
        ObjectIdentifierAndLinkNameListSchema,
        Type.Any({ description: 'Returns a list of parent reference and LinkName Tuples.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  {
    ref: 'BatchListObjectParentsResponse',
    description: 'Represents the output of a <a>ListObjectParents</a> response operation.',
  },
)

export type BatchListObjectParentsResponse = Static<typeof BatchListObjectParentsResponseSchema>

export const BatchReadSuccessfulResponseSchema = Type.Object(
  {
    ListObjectAttributes: Type.Optional(
      Type.Intersect([
        BatchListObjectAttributesResponseSchema,
        Type.Any({ description: 'Lists all attributes that are associated with an object.' }),
      ]),
    ),
    ListObjectChildren: Type.Optional(
      Type.Intersect([
        BatchListObjectChildrenResponseSchema,
        Type.Any({
          description:
            'Returns a paginated list of child objects that are associated with a given object.',
        }),
      ]),
    ),
    GetObjectInformation: Type.Optional(
      Type.Intersect([
        BatchGetObjectInformationResponseSchema,
        Type.Any({ description: 'Retrieves metadata about an object.' }),
      ]),
    ),
    GetObjectAttributes: Type.Optional(
      Type.Intersect([
        BatchGetObjectAttributesResponseSchema,
        Type.Any({
          description: 'Retrieves attributes within a facet that are associated with an object.',
        }),
      ]),
    ),
    ListAttachedIndices: Type.Optional(
      Type.Intersect([
        BatchListAttachedIndicesResponseSchema,
        Type.Any({ description: 'Lists indices attached to an object.' }),
      ]),
    ),
    ListObjectParentPaths: Type.Optional(
      Type.Intersect([
        BatchListObjectParentPathsResponseSchema,
        Type.Any({
          description:
            'Retrieves all available parent paths for any object type such as node, leaf node, policy node, and index node objects. For more information about objects, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directorystructure.html">Directory Structure</a>.',
        }),
      ]),
    ),
    ListObjectPolicies: Type.Optional(
      Type.Intersect([
        BatchListObjectPoliciesResponseSchema,
        Type.Any({ description: 'Returns policies attached to an object in pagination fashion.' }),
      ]),
    ),
    ListPolicyAttachments: Type.Optional(
      Type.Intersect([
        BatchListPolicyAttachmentsResponseSchema,
        Type.Any({
          description:
            'Returns all of the <code>ObjectIdentifiers</code> to which a given policy is attached.',
        }),
      ]),
    ),
    LookupPolicy: Type.Optional(
      Type.Intersect([
        BatchLookupPolicyResponseSchema,
        Type.Any({
          description:
            'Lists all policies from the root of the <a>Directory</a> to the object specified. If there are no policies present, an empty list is returned. If policies are present, and if some objects don\'t have the policies attached, it returns the <code>ObjectIdentifier</code> for such objects. If policies are present, it returns <code>ObjectIdentifier</code>, <code>policyId</code>, and <code>policyType</code>. Paths that don\'t lead to the root from the target object are ignored. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
        }),
      ]),
    ),
    ListIndex: Type.Optional(
      Type.Intersect([
        BatchListIndexResponseSchema,
        Type.Any({ description: 'Lists objects attached to the specified index.' }),
      ]),
    ),
    ListOutgoingTypedLinks: Type.Optional(
      Type.Intersect([
        BatchListOutgoingTypedLinksResponseSchema,
        Type.Any({
          description:
            'Returns a paginated list of all the outgoing <a>TypedLinkSpecifier</a> information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
        }),
      ]),
    ),
    ListIncomingTypedLinks: Type.Optional(
      Type.Intersect([
        BatchListIncomingTypedLinksResponseSchema,
        Type.Any({
          description:
            'Returns a paginated list of all the incoming <a>TypedLinkSpecifier</a> information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
        }),
      ]),
    ),
    GetLinkAttributes: Type.Optional(
      Type.Intersect([
        BatchGetLinkAttributesResponseSchema,
        Type.Any({ description: 'The list of attributes to retrieve from the typed link.' }),
      ]),
    ),
    ListObjectParents: Type.Optional(
      Type.Intersect([
        BatchListObjectParentsResponseSchema,
        Type.Any({ description: 'The list of parent objects to retrieve.' }),
      ]),
    ),
  },
  {
    ref: 'BatchReadSuccessfulResponse',
    description: 'Represents the output of a <code>BatchRead</code> success response operation.',
  },
)

export type BatchReadSuccessfulResponse = Static<typeof BatchReadSuccessfulResponseSchema>

export const BatchReadExceptionTypeSchema = Type.Union(
  [
    Type.Literal('ValidationException'),
    Type.Literal('InvalidArnException'),
    Type.Literal('ResourceNotFoundException'),
    Type.Literal('InvalidNextTokenException'),
    Type.Literal('AccessDeniedException'),
    Type.Literal('NotNodeException'),
    Type.Literal('FacetValidationException'),
    Type.Literal('CannotListParentOfRootException'),
    Type.Literal('NotIndexException'),
    Type.Literal('NotPolicyException'),
    Type.Literal('DirectoryNotEnabledException'),
    Type.Literal('LimitExceededException'),
    Type.Literal('InternalServiceException'),
  ],
  { ref: 'BatchReadExceptionType' },
)

export type BatchReadExceptionType = Static<typeof BatchReadExceptionTypeSchema>

export const ExceptionMessageSchema = Type.String({ ref: 'ExceptionMessage' })

export type ExceptionMessage = Static<typeof ExceptionMessageSchema>

export const BatchReadExceptionSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        BatchReadExceptionTypeSchema,
        Type.Any({ description: 'A type of exception, such as <code>InvalidArnException</code>.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        ExceptionMessageSchema,
        Type.Any({ description: 'An exception message that is associated with the failure.' }),
      ]),
    ),
  },
  {
    ref: 'BatchReadException',
    description:
      'The batch read exception structure, which contains the exception type and message.',
  },
)

export type BatchReadException = Static<typeof BatchReadExceptionSchema>

export const BatchReadOperationResponseSchema = Type.Object(
  {
    SuccessfulResponse: Type.Optional(
      Type.Intersect([
        BatchReadSuccessfulResponseSchema,
        Type.Any({ description: 'Identifies which operation in a batch has succeeded.' }),
      ]),
    ),
    ExceptionResponse: Type.Optional(
      Type.Intersect([
        BatchReadExceptionSchema,
        Type.Any({ description: 'Identifies which operation in a batch has failed.' }),
      ]),
    ),
  },
  {
    ref: 'BatchReadOperationResponse',
    description: 'Represents the output of a <code>BatchRead</code> response operation.',
  },
)

export type BatchReadOperationResponse = Static<typeof BatchReadOperationResponseSchema>

export const BatchReadOperationResponseListSchema = Type.Array(BatchReadOperationResponseSchema, {
  ref: 'BatchReadOperationResponseList',
})

export type BatchReadOperationResponseList = Static<typeof BatchReadOperationResponseListSchema>

export const BatchReadResponseSchema = Type.Object(
  {
    Responses: Type.Optional(
      Type.Intersect([
        BatchReadOperationResponseListSchema,
        Type.Any({ description: 'A list of all the responses for each batch read.' }),
      ]),
    ),
  },
  { ref: 'BatchReadResponse' },
)

export type BatchReadResponse = Static<typeof BatchReadResponseSchema>

export const NumberResultsSchema = Type.Integer({ ref: 'NumberResults', minimum: 1 })

export type NumberResults = Static<typeof NumberResultsSchema>

export const BatchListObjectAttributesSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'Reference of the object whose attributes need to be listed.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        }),
      ]),
    ),
    FacetFilter: Type.Optional(
      Type.Intersect([
        SchemaFacetSchema,
        Type.Any({
          description:
            'Used to filter the list of object attributes that are associated with a certain facet.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchListObjectAttributes',
    description: 'Represents the output of a <a>ListObjectAttributes</a> operation.',
  },
)

export type BatchListObjectAttributes = Static<typeof BatchListObjectAttributesSchema>

export const BatchListObjectChildrenSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description: 'Reference of the object for which child objects are being listed.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({
          description:
            'Maximum number of items to be retrieved in a single call. This is an approximate number.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchListObjectChildren',
    description: 'Represents the output of a <a>ListObjectChildren</a> operation.',
  },
)

export type BatchListObjectChildren = Static<typeof BatchListObjectChildrenSchema>

export const BatchListAttachedIndicesSchema = Type.Object(
  {
    TargetReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'A reference to the object that has indices attached.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({ description: 'The maximum number of results to retrieve.' }),
      ]),
    ),
  },
  {
    ref: 'BatchListAttachedIndices',
    description:
      'Lists indices attached to an object inside a <a>BatchRead</a> operation. For more information, see <a>ListAttachedIndices</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export type BatchListAttachedIndices = Static<typeof BatchListAttachedIndicesSchema>

export const BatchListObjectParentPathsSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description: 'The reference that identifies the object whose attributes will be listed.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({ description: 'The maximum number of results to retrieve.' }),
      ]),
    ),
  },
  {
    ref: 'BatchListObjectParentPaths',
    description:
      'Retrieves all available parent paths for any object type such as node, leaf node, policy node, and index node objects inside a <a>BatchRead</a> operation. For more information, see <a>ListObjectParentPaths</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export type BatchListObjectParentPaths = Static<typeof BatchListObjectParentPathsSchema>

export const BatchGetObjectInformationSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'A reference to the object.' }),
    ]),
  },
  {
    ref: 'BatchGetObjectInformation',
    description:
      'Retrieves metadata about an object inside a <a>BatchRead</a> operation. For more information, see <a>GetObjectInformation</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export type BatchGetObjectInformation = Static<typeof BatchGetObjectInformationSchema>

export const AttributeNameListSchema = Type.Array(AttributeNameSchema, { ref: 'AttributeNameList' })

export type AttributeNameList = Static<typeof AttributeNameListSchema>

export const BatchGetObjectAttributesSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description: 'Reference that identifies the object whose attributes will be retrieved.',
      }),
    ]),
    SchemaFacet: Type.Intersect([
      SchemaFacetSchema,
      Type.Any({
        description:
          'Identifier for the facet whose attributes will be retrieved. See <a>SchemaFacet</a> for details.',
      }),
    ]),
    AttributeNames: Type.Intersect([
      AttributeNameListSchema,
      Type.Any({ description: 'List of attribute names whose values will be retrieved.' }),
    ]),
  },
  {
    ref: 'BatchGetObjectAttributes',
    description:
      'Retrieves attributes within a facet that are associated with an object inside an <a>BatchRead</a> operation. For more information, see <a>GetObjectAttributes</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export type BatchGetObjectAttributes = Static<typeof BatchGetObjectAttributesSchema>

export const BatchListObjectParentsSchema = Type.Object(
  {
    ObjectReference: ObjectReferenceSchema,
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchListObjectParents',
    description:
      'Lists parent objects that are associated with a given object in pagination fashion.',
  },
)

export type BatchListObjectParents = Static<typeof BatchListObjectParentsSchema>

export const BatchListObjectPoliciesSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description: 'The reference that identifies the object whose attributes will be listed.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({ description: 'The maximum number of results to retrieve.' }),
      ]),
    ),
  },
  {
    ref: 'BatchListObjectPolicies',
    description:
      'Returns policies attached to an object in pagination fashion inside a <a>BatchRead</a> operation. For more information, see <a>ListObjectPolicies</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export type BatchListObjectPolicies = Static<typeof BatchListObjectPoliciesSchema>

export const BatchListPolicyAttachmentsSchema = Type.Object(
  {
    PolicyReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'The reference that identifies the policy object.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({ description: 'The maximum number of results to retrieve.' }),
      ]),
    ),
  },
  {
    ref: 'BatchListPolicyAttachments',
    description:
      'Returns all of the <code>ObjectIdentifiers</code> to which a given policy is attached inside a <a>BatchRead</a> operation. For more information, see <a>ListPolicyAttachments</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export type BatchListPolicyAttachments = Static<typeof BatchListPolicyAttachmentsSchema>

export const BatchLookupPolicySchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description: 'Reference that identifies the object whose policies will be looked up.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({ description: 'The maximum number of results to retrieve.' }),
      ]),
    ),
  },
  {
    ref: 'BatchLookupPolicy',
    description:
      'Lists all policies from the root of the Directory to the object specified inside a <a>BatchRead</a> operation. For more information, see <a>LookupPolicy</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export type BatchLookupPolicy = Static<typeof BatchLookupPolicySchema>

export const RangeModeSchema = Type.Union(
  [
    Type.Literal('FIRST'),
    Type.Literal('LAST'),
    Type.Literal('LAST_BEFORE_MISSING_VALUES'),
    Type.Literal('INCLUSIVE'),
    Type.Literal('EXCLUSIVE'),
  ],
  { ref: 'RangeMode' },
)

export type RangeMode = Static<typeof RangeModeSchema>

export const TypedAttributeValueRangeSchema = Type.Object(
  {
    StartMode: Type.Intersect([
      RangeModeSchema,
      Type.Any({ description: 'The inclusive or exclusive range start.' }),
    ]),
    StartValue: Type.Optional(
      Type.Intersect([
        TypedAttributeValueSchema,
        Type.Any({ description: 'The value to start the range at.' }),
      ]),
    ),
    EndMode: Type.Intersect([
      RangeModeSchema,
      Type.Any({ description: 'The inclusive or exclusive range end.' }),
    ]),
    EndValue: Type.Optional(
      Type.Intersect([
        TypedAttributeValueSchema,
        Type.Any({ description: 'The attribute value to terminate the range at.' }),
      ]),
    ),
  },
  {
    ref: 'TypedAttributeValueRange',
    description:
      'A range of attribute values. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_range_filters.html">Range Filters</a>.',
  },
)

export type TypedAttributeValueRange = Static<typeof TypedAttributeValueRangeSchema>

export const ObjectAttributeRangeSchema = Type.Object(
  {
    AttributeKey: Type.Optional(
      Type.Intersect([
        AttributeKeySchema,
        Type.Any({ description: 'The key of the attribute that the attribute range covers.' }),
      ]),
    ),
    Range: Type.Optional(
      Type.Intersect([
        TypedAttributeValueRangeSchema,
        Type.Any({ description: 'The range of attribute values being selected.' }),
      ]),
    ),
  },
  { ref: 'ObjectAttributeRange', description: 'A range of attributes.' },
)

export type ObjectAttributeRange = Static<typeof ObjectAttributeRangeSchema>

export const ObjectAttributeRangeListSchema = Type.Array(ObjectAttributeRangeSchema, {
  ref: 'ObjectAttributeRangeList',
})

export type ObjectAttributeRangeList = Static<typeof ObjectAttributeRangeListSchema>

export const BatchListIndexSchema = Type.Object(
  {
    RangesOnIndexedValues: Type.Optional(
      Type.Intersect([
        ObjectAttributeRangeListSchema,
        Type.Any({ description: 'Specifies the ranges of indexed values that you want to query.' }),
      ]),
    ),
    IndexReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'The reference to the index to list.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({ description: 'The maximum number of results to retrieve.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  {
    ref: 'BatchListIndex',
    description:
      'Lists objects attached to the specified index inside a <a>BatchRead</a> operation. For more information, see <a>ListIndex</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export type BatchListIndex = Static<typeof BatchListIndexSchema>

export const TypedLinkAttributeRangeSchema = Type.Object(
  {
    AttributeName: Type.Optional(
      Type.Intersect([
        AttributeNameSchema,
        Type.Any({ description: 'The unique name of the typed link attribute.' }),
      ]),
    ),
    Range: Type.Intersect([
      TypedAttributeValueRangeSchema,
      Type.Any({ description: 'The range of attribute values that are being selected.' }),
    ]),
  },
  {
    ref: 'TypedLinkAttributeRange',
    description: 'Identifies the range of attributes that are used by a specified filter.',
  },
)

export type TypedLinkAttributeRange = Static<typeof TypedLinkAttributeRangeSchema>

export const TypedLinkAttributeRangeListSchema = Type.Array(TypedLinkAttributeRangeSchema, {
  ref: 'TypedLinkAttributeRangeList',
})

export type TypedLinkAttributeRangeList = Static<typeof TypedLinkAttributeRangeListSchema>

export const BatchListOutgoingTypedLinksSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description: 'The reference that identifies the object whose attributes will be listed.',
      }),
    ]),
    FilterAttributeRanges: Type.Optional(
      Type.Intersect([
        TypedLinkAttributeRangeListSchema,
        Type.Any({
          description:
            'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
        }),
      ]),
    ),
    FilterTypedLink: Type.Optional(
      Type.Intersect([
        TypedLinkSchemaAndFacetNameSchema,
        Type.Any({
          description:
            'Filters are interpreted in the order of the attributes defined on the typed link facet, not the order they are supplied to any API calls.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({ description: 'The maximum number of results to retrieve.' }),
      ]),
    ),
  },
  {
    ref: 'BatchListOutgoingTypedLinks',
    description:
      'Returns a paginated list of all the outgoing <a>TypedLinkSpecifier</a> information for an object inside a <a>BatchRead</a> operation. For more information, see <a>ListOutgoingTypedLinks</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export type BatchListOutgoingTypedLinks = Static<typeof BatchListOutgoingTypedLinksSchema>

export const BatchListIncomingTypedLinksSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description: 'The reference that identifies the object whose attributes will be listed.',
      }),
    ]),
    FilterAttributeRanges: Type.Optional(
      Type.Intersect([
        TypedLinkAttributeRangeListSchema,
        Type.Any({
          description:
            'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
        }),
      ]),
    ),
    FilterTypedLink: Type.Optional(
      Type.Intersect([
        TypedLinkSchemaAndFacetNameSchema,
        Type.Any({
          description:
            'Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({ description: 'The maximum number of results to retrieve.' }),
      ]),
    ),
  },
  {
    ref: 'BatchListIncomingTypedLinks',
    description:
      'Returns a paginated list of all the incoming <a>TypedLinkSpecifier</a> information for an object inside a <a>BatchRead</a> operation. For more information, see <a>ListIncomingTypedLinks</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export type BatchListIncomingTypedLinks = Static<typeof BatchListIncomingTypedLinksSchema>

export const BatchGetLinkAttributesSchema = Type.Object(
  {
    TypedLinkSpecifier: Type.Intersect([
      TypedLinkSpecifierSchema,
      Type.Any({ description: 'Allows a typed link specifier to be accepted as input.' }),
    ]),
    AttributeNames: Type.Intersect([
      AttributeNameListSchema,
      Type.Any({ description: 'A list of attribute names whose values will be retrieved.' }),
    ]),
  },
  {
    ref: 'BatchGetLinkAttributes',
    description:
      'Retrieves attributes that are associated with a typed link inside a <a>BatchRead</a> operation. For more information, see <a>GetLinkAttributes</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export type BatchGetLinkAttributes = Static<typeof BatchGetLinkAttributesSchema>

export const BatchReadOperationSchema = Type.Object(
  {
    ListObjectAttributes: Type.Optional(
      Type.Intersect([
        BatchListObjectAttributesSchema,
        Type.Any({ description: 'Lists all attributes that are associated with an object.' }),
      ]),
    ),
    ListObjectChildren: Type.Optional(
      Type.Intersect([
        BatchListObjectChildrenSchema,
        Type.Any({
          description:
            'Returns a paginated list of child objects that are associated with a given object.',
        }),
      ]),
    ),
    ListAttachedIndices: Type.Optional(
      Type.Intersect([
        BatchListAttachedIndicesSchema,
        Type.Any({ description: 'Lists indices attached to an object.' }),
      ]),
    ),
    ListObjectParentPaths: Type.Optional(
      Type.Intersect([
        BatchListObjectParentPathsSchema,
        Type.Any({
          description:
            'Retrieves all available parent paths for any object type such as node, leaf node, policy node, and index node objects. For more information about objects, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directorystructure.html">Directory Structure</a>.',
        }),
      ]),
    ),
    GetObjectInformation: Type.Optional(
      Type.Intersect([
        BatchGetObjectInformationSchema,
        Type.Any({ description: 'Retrieves metadata about an object.' }),
      ]),
    ),
    GetObjectAttributes: Type.Optional(
      Type.Intersect([
        BatchGetObjectAttributesSchema,
        Type.Any({
          description: 'Retrieves attributes within a facet that are associated with an object.',
        }),
      ]),
    ),
    ListObjectParents: Type.Optional(
      Type.Intersect([
        BatchListObjectParentsSchema,
        Type.Any({
          description:
            'Lists parent objects that are associated with a given object in pagination fashion.',
        }),
      ]),
    ),
    ListObjectPolicies: Type.Optional(
      Type.Intersect([
        BatchListObjectPoliciesSchema,
        Type.Any({ description: 'Returns policies attached to an object in pagination fashion.' }),
      ]),
    ),
    ListPolicyAttachments: Type.Optional(
      Type.Intersect([
        BatchListPolicyAttachmentsSchema,
        Type.Any({
          description:
            'Returns all of the <code>ObjectIdentifiers</code> to which a given policy is attached.',
        }),
      ]),
    ),
    LookupPolicy: Type.Optional(
      Type.Intersect([
        BatchLookupPolicySchema,
        Type.Any({
          description:
            'Lists all policies from the root of the <a>Directory</a> to the object specified. If there are no policies present, an empty list is returned. If policies are present, and if some objects don\'t have the policies attached, it returns the <code>ObjectIdentifier</code> for such objects. If policies are present, it returns <code>ObjectIdentifier</code>, <code>policyId</code>, and <code>policyType</code>. Paths that don\'t lead to the root from the target object are ignored. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
        }),
      ]),
    ),
    ListIndex: Type.Optional(
      Type.Intersect([
        BatchListIndexSchema,
        Type.Any({ description: 'Lists objects attached to the specified index.' }),
      ]),
    ),
    ListOutgoingTypedLinks: Type.Optional(
      Type.Intersect([
        BatchListOutgoingTypedLinksSchema,
        Type.Any({
          description:
            'Returns a paginated list of all the outgoing <a>TypedLinkSpecifier</a> information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
        }),
      ]),
    ),
    ListIncomingTypedLinks: Type.Optional(
      Type.Intersect([
        BatchListIncomingTypedLinksSchema,
        Type.Any({
          description:
            'Returns a paginated list of all the incoming <a>TypedLinkSpecifier</a> information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
        }),
      ]),
    ),
    GetLinkAttributes: Type.Optional(
      Type.Intersect([
        BatchGetLinkAttributesSchema,
        Type.Any({ description: 'Retrieves attributes that are associated with a typed link.' }),
      ]),
    ),
  },
  {
    ref: 'BatchReadOperation',
    description: 'Represents the output of a <code>BatchRead</code> operation.',
  },
)

export type BatchReadOperation = Static<typeof BatchReadOperationSchema>

export const BatchCreateObjectResponseSchema = Type.Object(
  {
    ObjectIdentifier: Type.Optional(
      Type.Intersect([
        ObjectIdentifierSchema,
        Type.Any({ description: 'The ID that is associated with the object.' }),
      ]),
    ),
  },
  {
    ref: 'BatchCreateObjectResponse',
    description: 'Represents the output of a <a>CreateObject</a> response operation.',
  },
)

export type BatchCreateObjectResponse = Static<typeof BatchCreateObjectResponseSchema>

export const BatchAttachObjectResponseSchema = Type.Object(
  {
    attachedObjectIdentifier: Type.Optional(
      Type.Intersect([
        ObjectIdentifierSchema,
        Type.Any({
          description: 'The <code>ObjectIdentifier</code> of the object that has been attached.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchAttachObjectResponse',
    description: 'Represents the output batch <a>AttachObject</a> response operation.',
  },
)

export type BatchAttachObjectResponse = Static<typeof BatchAttachObjectResponseSchema>

export const BatchDetachObjectResponseSchema = Type.Object(
  {
    detachedObjectIdentifier: Type.Optional(
      Type.Intersect([
        ObjectIdentifierSchema,
        Type.Any({ description: 'The <code>ObjectIdentifier</code> of the detached object.' }),
      ]),
    ),
  },
  {
    ref: 'BatchDetachObjectResponse',
    description: 'Represents the output of a <a>DetachObject</a> response operation.',
  },
)

export type BatchDetachObjectResponse = Static<typeof BatchDetachObjectResponseSchema>

export const BatchUpdateObjectAttributesResponseSchema = Type.Object(
  {
    ObjectIdentifier: Type.Optional(
      Type.Intersect([
        ObjectIdentifierSchema,
        Type.Any({ description: 'ID that is associated with the object.' }),
      ]),
    ),
  },
  {
    ref: 'BatchUpdateObjectAttributesResponse',
    description: 'Represents the output of a <code>BatchUpdate</code> response operation.',
  },
)

export type BatchUpdateObjectAttributesResponse = Static<
  typeof BatchUpdateObjectAttributesResponseSchema
>

export const BatchDeleteObjectResponseSchema = Type.Object(
  {},
  {
    ref: 'BatchDeleteObjectResponse',
    description: 'Represents the output of a <a>DeleteObject</a> response operation.',
  },
)

export type BatchDeleteObjectResponse = Static<typeof BatchDeleteObjectResponseSchema>

export const BatchAddFacetToObjectResponseSchema = Type.Object(
  {},
  {
    ref: 'BatchAddFacetToObjectResponse',
    description: 'The result of a batch add facet to object operation.',
  },
)

export type BatchAddFacetToObjectResponse = Static<typeof BatchAddFacetToObjectResponseSchema>

export const BatchRemoveFacetFromObjectResponseSchema = Type.Object(
  {},
  {
    ref: 'BatchRemoveFacetFromObjectResponse',
    description: 'An empty result that represents success.',
  },
)

export type BatchRemoveFacetFromObjectResponse = Static<
  typeof BatchRemoveFacetFromObjectResponseSchema
>

export const BatchAttachPolicyResponseSchema = Type.Object(
  {},
  {
    ref: 'BatchAttachPolicyResponse',
    description: 'Represents the output of an <a>AttachPolicy</a> response operation.',
  },
)

export type BatchAttachPolicyResponse = Static<typeof BatchAttachPolicyResponseSchema>

export const BatchDetachPolicyResponseSchema = Type.Object(
  {},
  {
    ref: 'BatchDetachPolicyResponse',
    description: 'Represents the output of a <a>DetachPolicy</a> response operation.',
  },
)

export type BatchDetachPolicyResponse = Static<typeof BatchDetachPolicyResponseSchema>

export const BatchCreateIndexResponseSchema = Type.Object(
  {
    ObjectIdentifier: Type.Optional(
      Type.Intersect([
        ObjectIdentifierSchema,
        Type.Any({
          description: 'The <code>ObjectIdentifier</code> of the index created by this operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchCreateIndexResponse',
    description: 'Represents the output of a <a>CreateIndex</a> response operation.',
  },
)

export type BatchCreateIndexResponse = Static<typeof BatchCreateIndexResponseSchema>

export const BatchAttachToIndexResponseSchema = Type.Object(
  {
    AttachedObjectIdentifier: Type.Optional(
      Type.Intersect([
        ObjectIdentifierSchema,
        Type.Any({
          description:
            'The <code>ObjectIdentifier</code> of the object that was attached to the index.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchAttachToIndexResponse',
    description: 'Represents the output of a <a>AttachToIndex</a> response operation.',
  },
)

export type BatchAttachToIndexResponse = Static<typeof BatchAttachToIndexResponseSchema>

export const BatchDetachFromIndexResponseSchema = Type.Object(
  {
    DetachedObjectIdentifier: Type.Optional(
      Type.Intersect([
        ObjectIdentifierSchema,
        Type.Any({
          description:
            'The <code>ObjectIdentifier</code> of the object that was detached from the index.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchDetachFromIndexResponse',
    description: 'Represents the output of a <a>DetachFromIndex</a> response operation.',
  },
)

export type BatchDetachFromIndexResponse = Static<typeof BatchDetachFromIndexResponseSchema>

export const BatchAttachTypedLinkResponseSchema = Type.Object(
  {
    TypedLinkSpecifier: Type.Optional(
      Type.Intersect([
        TypedLinkSpecifierSchema,
        Type.Any({ description: 'Returns a typed link specifier as output.' }),
      ]),
    ),
  },
  {
    ref: 'BatchAttachTypedLinkResponse',
    description: 'Represents the output of a <a>AttachTypedLink</a> response operation.',
  },
)

export type BatchAttachTypedLinkResponse = Static<typeof BatchAttachTypedLinkResponseSchema>

export const BatchDetachTypedLinkResponseSchema = Type.Object(
  {},
  {
    ref: 'BatchDetachTypedLinkResponse',
    description: 'Represents the output of a <a>DetachTypedLink</a> response operation.',
  },
)

export type BatchDetachTypedLinkResponse = Static<typeof BatchDetachTypedLinkResponseSchema>

export const BatchUpdateLinkAttributesResponseSchema = Type.Object(
  {},
  {
    ref: 'BatchUpdateLinkAttributesResponse',
    description: 'Represents the output of a <a>UpdateLinkAttributes</a> response operation.',
  },
)

export type BatchUpdateLinkAttributesResponse = Static<
  typeof BatchUpdateLinkAttributesResponseSchema
>

export const BatchWriteOperationResponseSchema = Type.Object(
  {
    CreateObject: Type.Optional(
      Type.Intersect([
        BatchCreateObjectResponseSchema,
        Type.Any({ description: 'Creates an object in a <a>Directory</a>.' }),
      ]),
    ),
    AttachObject: Type.Optional(
      Type.Intersect([
        BatchAttachObjectResponseSchema,
        Type.Any({ description: 'Attaches an object to a <a>Directory</a>.' }),
      ]),
    ),
    DetachObject: Type.Optional(
      Type.Intersect([
        BatchDetachObjectResponseSchema,
        Type.Any({ description: 'Detaches an object from a <a>Directory</a>.' }),
      ]),
    ),
    UpdateObjectAttributes: Type.Optional(
      Type.Intersect([
        BatchUpdateObjectAttributesResponseSchema,
        Type.Any({ description: 'Updates a given object’s attributes.' }),
      ]),
    ),
    DeleteObject: Type.Optional(
      Type.Intersect([
        BatchDeleteObjectResponseSchema,
        Type.Any({ description: 'Deletes an object in a <a>Directory</a>.' }),
      ]),
    ),
    AddFacetToObject: Type.Optional(
      Type.Intersect([
        BatchAddFacetToObjectResponseSchema,
        Type.Any({ description: 'The result of an add facet to object batch operation.' }),
      ]),
    ),
    RemoveFacetFromObject: Type.Optional(
      Type.Intersect([
        BatchRemoveFacetFromObjectResponseSchema,
        Type.Any({ description: 'The result of a batch remove facet from object operation.' }),
      ]),
    ),
    AttachPolicy: Type.Optional(
      Type.Intersect([
        BatchAttachPolicyResponseSchema,
        Type.Any({
          description:
            'Attaches a policy object to a regular object. An object can have a limited number of attached policies.',
        }),
      ]),
    ),
    DetachPolicy: Type.Optional(
      Type.Intersect([
        BatchDetachPolicyResponseSchema,
        Type.Any({ description: 'Detaches a policy from a <a>Directory</a>.' }),
      ]),
    ),
    CreateIndex: Type.Optional(
      Type.Intersect([
        BatchCreateIndexResponseSchema,
        Type.Any({
          description:
            'Creates an index object. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/indexing_search.htm">Indexing and search</a> for more information.',
        }),
      ]),
    ),
    AttachToIndex: Type.Optional(
      Type.Intersect([
        BatchAttachToIndexResponseSchema,
        Type.Any({ description: 'Attaches the specified object to the specified index.' }),
      ]),
    ),
    DetachFromIndex: Type.Optional(
      Type.Intersect([
        BatchDetachFromIndexResponseSchema,
        Type.Any({ description: 'Detaches the specified object from the specified index.' }),
      ]),
    ),
    AttachTypedLink: Type.Optional(
      Type.Intersect([
        BatchAttachTypedLinkResponseSchema,
        Type.Any({
          description:
            'Attaches a typed link to a specified source and target object. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
        }),
      ]),
    ),
    DetachTypedLink: Type.Optional(
      Type.Intersect([
        BatchDetachTypedLinkResponseSchema,
        Type.Any({
          description:
            'Detaches a typed link from a specified source and target object. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
        }),
      ]),
    ),
    UpdateLinkAttributes: Type.Optional(
      Type.Intersect([
        BatchUpdateLinkAttributesResponseSchema,
        Type.Any({
          description: 'Represents the output of a <code>BatchWrite</code> response operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchWriteOperationResponse',
    description: 'Represents the output of a <code>BatchWrite</code> response operation.',
  },
)

export type BatchWriteOperationResponse = Static<typeof BatchWriteOperationResponseSchema>

export const BatchWriteOperationResponseListSchema = Type.Array(BatchWriteOperationResponseSchema, {
  ref: 'BatchWriteOperationResponseList',
})

export type BatchWriteOperationResponseList = Static<typeof BatchWriteOperationResponseListSchema>

export const BatchWriteResponseSchema = Type.Object(
  {
    Responses: Type.Optional(
      Type.Intersect([
        BatchWriteOperationResponseListSchema,
        Type.Any({ description: 'A list of all the responses for each batch write.' }),
      ]),
    ),
  },
  { ref: 'BatchWriteResponse' },
)

export type BatchWriteResponse = Static<typeof BatchWriteResponseSchema>

export const BatchReferenceNameSchema = Type.String({ ref: 'BatchReferenceName' })

export type BatchReferenceName = Static<typeof BatchReferenceNameSchema>

export const BatchCreateObjectSchema = Type.Object(
  {
    SchemaFacet: Type.Intersect([
      SchemaFacetListSchema,
      Type.Any({
        description:
          'A list of <code>FacetArns</code> that will be associated with the object. For more information, see <a>arns</a>.',
      }),
    ]),
    ObjectAttributeList: Type.Intersect([
      AttributeKeyAndValueListSchema,
      Type.Any({
        description:
          'An attribute map, which contains an attribute ARN as the key and attribute value as the map value.',
      }),
    ]),
    ParentReference: Type.Optional(
      Type.Intersect([
        ObjectReferenceSchema,
        Type.Any({
          description: 'If specified, the parent reference to which this object will be attached.',
        }),
      ]),
    ),
    LinkName: Type.Optional(
      Type.Intersect([LinkNameSchema, Type.Any({ description: 'The name of the link.' })]),
    ),
    BatchReferenceName: Type.Optional(
      Type.Intersect([
        BatchReferenceNameSchema,
        Type.Any({
          description:
            'The batch reference name. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/transaction_support.html">Transaction Support</a> for more information.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchCreateObject',
    description: 'Represents the output of a <a>CreateObject</a> operation.',
  },
)

export type BatchCreateObject = Static<typeof BatchCreateObjectSchema>

export const BatchAttachObjectSchema = Type.Object(
  {
    ParentReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'The parent object reference.' }),
    ]),
    ChildReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'The child object reference that is to be attached to the object.' }),
    ]),
    LinkName: Type.Intersect([LinkNameSchema, Type.Any({ description: 'The name of the link.' })]),
  },
  {
    ref: 'BatchAttachObject',
    description: 'Represents the output of an <a>AttachObject</a> operation.',
  },
)

export type BatchAttachObject = Static<typeof BatchAttachObjectSchema>

export const BatchDetachObjectSchema = Type.Object(
  {
    ParentReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description:
          'Parent reference from which the object with the specified link name is detached.',
      }),
    ]),
    LinkName: Type.Intersect([LinkNameSchema, Type.Any({ description: 'The name of the link.' })]),
    BatchReferenceName: Type.Optional(
      Type.Intersect([
        BatchReferenceNameSchema,
        Type.Any({
          description:
            'The batch reference name. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/transaction_support.html">Transaction Support</a> for more information.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchDetachObject',
    description: 'Represents the output of a <a>DetachObject</a> operation.',
  },
)

export type BatchDetachObject = Static<typeof BatchDetachObjectSchema>

export const UpdateActionTypeSchema = Type.Union(
  [Type.Literal('CREATE_OR_UPDATE'), Type.Literal('DELETE')],
  { ref: 'UpdateActionType' },
)

export type UpdateActionType = Static<typeof UpdateActionTypeSchema>

export const ObjectAttributeActionSchema = Type.Object(
  {
    ObjectAttributeActionType: Type.Optional(
      Type.Intersect([
        UpdateActionTypeSchema,
        Type.Any({
          description: 'A type that can be either <code>Update</code> or <code>Delete</code>.',
        }),
      ]),
    ),
    ObjectAttributeUpdateValue: Type.Optional(
      Type.Intersect([
        TypedAttributeValueSchema,
        Type.Any({ description: 'The value that you want to update to.' }),
      ]),
    ),
  },
  { ref: 'ObjectAttributeAction', description: 'The action to take on the object attribute.' },
)

export type ObjectAttributeAction = Static<typeof ObjectAttributeActionSchema>

export const ObjectAttributeUpdateSchema = Type.Object(
  {
    ObjectAttributeKey: Type.Optional(
      Type.Intersect([
        AttributeKeySchema,
        Type.Any({ description: 'The key of the attribute being updated.' }),
      ]),
    ),
    ObjectAttributeAction: Type.Optional(
      Type.Intersect([
        ObjectAttributeActionSchema,
        Type.Any({ description: 'The action to perform as part of the attribute update.' }),
      ]),
    ),
  },
  {
    ref: 'ObjectAttributeUpdate',
    description: 'Structure that contains attribute update information.',
  },
)

export type ObjectAttributeUpdate = Static<typeof ObjectAttributeUpdateSchema>

export const ObjectAttributeUpdateListSchema = Type.Array(ObjectAttributeUpdateSchema, {
  ref: 'ObjectAttributeUpdateList',
})

export type ObjectAttributeUpdateList = Static<typeof ObjectAttributeUpdateListSchema>

export const BatchUpdateObjectAttributesSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'Reference that identifies the object.' }),
    ]),
    AttributeUpdates: Type.Intersect([
      ObjectAttributeUpdateListSchema,
      Type.Any({ description: 'Attributes update structure.' }),
    ]),
  },
  {
    ref: 'BatchUpdateObjectAttributes',
    description: 'Represents the output of a <code>BatchUpdate</code> operation. ',
  },
)

export type BatchUpdateObjectAttributes = Static<typeof BatchUpdateObjectAttributesSchema>

export const BatchDeleteObjectSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'The reference that identifies the object.' }),
    ]),
  },
  {
    ref: 'BatchDeleteObject',
    description: 'Represents the output of a <a>DeleteObject</a> operation.',
  },
)

export type BatchDeleteObject = Static<typeof BatchDeleteObjectSchema>

export const BatchAddFacetToObjectSchema = Type.Object(
  {
    SchemaFacet: Type.Intersect([
      SchemaFacetSchema,
      Type.Any({ description: 'Represents the facet being added to the object.' }),
    ]),
    ObjectAttributeList: Type.Intersect([
      AttributeKeyAndValueListSchema,
      Type.Any({ description: 'The attributes to set on the object.' }),
    ]),
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'A reference to the object being mutated.' }),
    ]),
  },
  {
    ref: 'BatchAddFacetToObject',
    description: 'Represents the output of a batch add facet to object operation.',
  },
)

export type BatchAddFacetToObject = Static<typeof BatchAddFacetToObjectSchema>

export const BatchRemoveFacetFromObjectSchema = Type.Object(
  {
    SchemaFacet: Type.Intersect([
      SchemaFacetSchema,
      Type.Any({ description: 'The facet to remove from the object.' }),
    ]),
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'A reference to the object whose facet will be removed.' }),
    ]),
  },
  {
    ref: 'BatchRemoveFacetFromObject',
    description: 'A batch operation to remove a facet from an object.',
  },
)

export type BatchRemoveFacetFromObject = Static<typeof BatchRemoveFacetFromObjectSchema>

export const BatchAttachPolicySchema = Type.Object(
  {
    PolicyReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'The reference that is associated with the policy object.' }),
    ]),
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description:
          'The reference that identifies the object to which the policy will be attached.',
      }),
    ]),
  },
  {
    ref: 'BatchAttachPolicy',
    description:
      'Attaches a policy object to a regular object inside a <a>BatchRead</a> operation. For more information, see <a>AttachPolicy</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export type BatchAttachPolicy = Static<typeof BatchAttachPolicySchema>

export const BatchDetachPolicySchema = Type.Object(
  {
    PolicyReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'Reference that identifies the policy object.' }),
    ]),
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description: 'Reference that identifies the object whose policy object will be detached.',
      }),
    ]),
  },
  {
    ref: 'BatchDetachPolicy',
    description:
      'Detaches the specified policy from the specified directory inside a <a>BatchWrite</a> operation. For more information, see <a>DetachPolicy</a> and <a>BatchWriteRequest$Operations</a>.',
  },
)

export type BatchDetachPolicy = Static<typeof BatchDetachPolicySchema>

export const AttributeKeyListSchema = Type.Array(AttributeKeySchema, { ref: 'AttributeKeyList' })

export type AttributeKeyList = Static<typeof AttributeKeyListSchema>

export const BoolSchema = Type.Boolean({ ref: 'Bool' })

export type Bool = Static<typeof BoolSchema>

export const BatchCreateIndexSchema = Type.Object(
  {
    OrderedIndexedAttributeList: Type.Intersect([
      AttributeKeyListSchema,
      Type.Any({
        description:
          'Specifies the attributes that should be indexed on. Currently only a single attribute is supported.',
      }),
    ]),
    IsUnique: Type.Intersect([
      BoolSchema,
      Type.Any({
        description:
          'Indicates whether the attribute that is being indexed has unique values or not.',
      }),
    ]),
    ParentReference: Type.Optional(
      Type.Intersect([
        ObjectReferenceSchema,
        Type.Any({
          description: 'A reference to the parent object that contains the index object.',
        }),
      ]),
    ),
    LinkName: Type.Optional(
      Type.Intersect([
        LinkNameSchema,
        Type.Any({
          description: 'The name of the link between the parent object and the index object.',
        }),
      ]),
    ),
    BatchReferenceName: Type.Optional(
      Type.Intersect([
        BatchReferenceNameSchema,
        Type.Any({
          description:
            'The batch reference name. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/transaction_support.html">Transaction Support</a> for more information.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchCreateIndex',
    description:
      'Creates an index object inside of a <a>BatchRead</a> operation. For more information, see <a>CreateIndex</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export type BatchCreateIndex = Static<typeof BatchCreateIndexSchema>

export const BatchAttachToIndexSchema = Type.Object(
  {
    IndexReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'A reference to the index that you are attaching the object to.' }),
    ]),
    TargetReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'A reference to the object that you are attaching to the index.' }),
    ]),
  },
  {
    ref: 'BatchAttachToIndex',
    description:
      'Attaches the specified object to the specified index inside a <a>BatchRead</a> operation. For more information, see <a>AttachToIndex</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export type BatchAttachToIndex = Static<typeof BatchAttachToIndexSchema>

export const BatchDetachFromIndexSchema = Type.Object(
  {
    IndexReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'A reference to the index object.' }),
    ]),
    TargetReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'A reference to the object being detached from the index.' }),
    ]),
  },
  {
    ref: 'BatchDetachFromIndex',
    description:
      'Detaches the specified object from the specified index inside a <a>BatchRead</a> operation. For more information, see <a>DetachFromIndex</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export type BatchDetachFromIndex = Static<typeof BatchDetachFromIndexSchema>

export const BatchAttachTypedLinkSchema = Type.Object(
  {
    SourceObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'Identifies the source object that the typed link will attach to.' }),
    ]),
    TargetObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'Identifies the target object that the typed link will attach to.' }),
    ]),
    TypedLinkFacet: Type.Intersect([
      TypedLinkSchemaAndFacetNameSchema,
      Type.Any({
        description: 'Identifies the typed link facet that is associated with the typed link.',
      }),
    ]),
    Attributes: Type.Intersect([
      AttributeNameAndValueListSchema,
      Type.Any({ description: 'A set of attributes that are associated with the typed link.' }),
    ]),
  },
  {
    ref: 'BatchAttachTypedLink',
    description:
      'Attaches a typed link to a specified source and target object inside a <a>BatchRead</a> operation. For more information, see <a>AttachTypedLink</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export type BatchAttachTypedLink = Static<typeof BatchAttachTypedLinkSchema>

export const BatchDetachTypedLinkSchema = Type.Object(
  {
    TypedLinkSpecifier: Type.Intersect([
      TypedLinkSpecifierSchema,
      Type.Any({ description: 'Used to accept a typed link specifier as input.' }),
    ]),
  },
  {
    ref: 'BatchDetachTypedLink',
    description:
      'Detaches a typed link from a specified source and target object inside a <a>BatchRead</a> operation. For more information, see <a>DetachTypedLink</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export type BatchDetachTypedLink = Static<typeof BatchDetachTypedLinkSchema>

export const LinkAttributeActionSchema = Type.Object(
  {
    AttributeActionType: Type.Optional(
      Type.Intersect([
        UpdateActionTypeSchema,
        Type.Any({
          description:
            'A type that can be either <code>UPDATE_OR_CREATE</code> or <code>DELETE</code>.',
        }),
      ]),
    ),
    AttributeUpdateValue: Type.Optional(
      Type.Intersect([
        TypedAttributeValueSchema,
        Type.Any({ description: 'The value that you want to update to.' }),
      ]),
    ),
  },
  {
    ref: 'LinkAttributeAction',
    description:
      'The action to take on a typed link attribute value. Updates are only supported for attributes which don’t contribute to link identity.',
  },
)

export type LinkAttributeAction = Static<typeof LinkAttributeActionSchema>

export const LinkAttributeUpdateSchema = Type.Object(
  {
    AttributeKey: Type.Optional(
      Type.Intersect([
        AttributeKeySchema,
        Type.Any({ description: 'The key of the attribute being updated.' }),
      ]),
    ),
    AttributeAction: Type.Optional(
      Type.Intersect([
        LinkAttributeActionSchema,
        Type.Any({ description: 'The action to perform as part of the attribute update.' }),
      ]),
    ),
  },
  {
    ref: 'LinkAttributeUpdate',
    description: 'Structure that contains attribute update information.',
  },
)

export type LinkAttributeUpdate = Static<typeof LinkAttributeUpdateSchema>

export const LinkAttributeUpdateListSchema = Type.Array(LinkAttributeUpdateSchema, {
  ref: 'LinkAttributeUpdateList',
})

export type LinkAttributeUpdateList = Static<typeof LinkAttributeUpdateListSchema>

export const BatchUpdateLinkAttributesSchema = Type.Object(
  {
    TypedLinkSpecifier: Type.Intersect([
      TypedLinkSpecifierSchema,
      Type.Any({ description: 'Allows a typed link specifier to be accepted as input.' }),
    ]),
    AttributeUpdates: Type.Intersect([
      LinkAttributeUpdateListSchema,
      Type.Any({ description: 'The attributes update structure.' }),
    ]),
  },
  {
    ref: 'BatchUpdateLinkAttributes',
    description:
      'Updates a given typed link’s attributes inside a <a>BatchRead</a> operation. Attributes to be updated must not contribute to the typed link’s identity, as defined by its <code>IdentityAttributeOrder</code>. For more information, see <a>UpdateLinkAttributes</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export type BatchUpdateLinkAttributes = Static<typeof BatchUpdateLinkAttributesSchema>

export const BatchWriteOperationSchema = Type.Object(
  {
    CreateObject: Type.Optional(
      Type.Intersect([BatchCreateObjectSchema, Type.Any({ description: 'Creates an object.' })]),
    ),
    AttachObject: Type.Optional(
      Type.Intersect([
        BatchAttachObjectSchema,
        Type.Any({ description: 'Attaches an object to a <a>Directory</a>.' }),
      ]),
    ),
    DetachObject: Type.Optional(
      Type.Intersect([
        BatchDetachObjectSchema,
        Type.Any({ description: 'Detaches an object from a <a>Directory</a>.' }),
      ]),
    ),
    UpdateObjectAttributes: Type.Optional(
      Type.Intersect([
        BatchUpdateObjectAttributesSchema,
        Type.Any({ description: "Updates a given object's attributes." }),
      ]),
    ),
    DeleteObject: Type.Optional(
      Type.Intersect([
        BatchDeleteObjectSchema,
        Type.Any({ description: 'Deletes an object in a <a>Directory</a>.' }),
      ]),
    ),
    AddFacetToObject: Type.Optional(
      Type.Intersect([
        BatchAddFacetToObjectSchema,
        Type.Any({ description: 'A batch operation that adds a facet to an object.' }),
      ]),
    ),
    RemoveFacetFromObject: Type.Optional(
      Type.Intersect([
        BatchRemoveFacetFromObjectSchema,
        Type.Any({ description: 'A batch operation that removes a facet from an object.' }),
      ]),
    ),
    AttachPolicy: Type.Optional(
      Type.Intersect([
        BatchAttachPolicySchema,
        Type.Any({
          description:
            'Attaches a policy object to a regular object. An object can have a limited number of attached policies.',
        }),
      ]),
    ),
    DetachPolicy: Type.Optional(
      Type.Intersect([
        BatchDetachPolicySchema,
        Type.Any({ description: 'Detaches a policy from a <a>Directory</a>.' }),
      ]),
    ),
    CreateIndex: Type.Optional(
      Type.Intersect([
        BatchCreateIndexSchema,
        Type.Any({
          description:
            'Creates an index object. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/indexing_search.htm">Indexing and search</a> for more information.',
        }),
      ]),
    ),
    AttachToIndex: Type.Optional(
      Type.Intersect([
        BatchAttachToIndexSchema,
        Type.Any({ description: 'Attaches the specified object to the specified index.' }),
      ]),
    ),
    DetachFromIndex: Type.Optional(
      Type.Intersect([
        BatchDetachFromIndexSchema,
        Type.Any({ description: 'Detaches the specified object from the specified index.' }),
      ]),
    ),
    AttachTypedLink: Type.Optional(
      Type.Intersect([
        BatchAttachTypedLinkSchema,
        Type.Any({
          description:
            'Attaches a typed link to a specified source and target object. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
        }),
      ]),
    ),
    DetachTypedLink: Type.Optional(
      Type.Intersect([
        BatchDetachTypedLinkSchema,
        Type.Any({
          description:
            'Detaches a typed link from a specified source and target object. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
        }),
      ]),
    ),
    UpdateLinkAttributes: Type.Optional(
      Type.Intersect([
        BatchUpdateLinkAttributesSchema,
        Type.Any({ description: "Updates a given object's attributes." }),
      ]),
    ),
  },
  {
    ref: 'BatchWriteOperation',
    description: 'Represents the output of a <code>BatchWrite</code> operation. ',
  },
)

export type BatchWriteOperation = Static<typeof BatchWriteOperationSchema>

export const BatchWriteExceptionSchema = Type.Any({ ref: 'BatchWriteException' })

export type BatchWriteException = Static<typeof BatchWriteExceptionSchema>

export const DirectoryArnSchema = Type.String({ ref: 'DirectoryArn' })

export type DirectoryArn = Static<typeof DirectoryArnSchema>

export const DirectoryNameSchema = Type.String({
  ref: 'DirectoryName',
  pattern: '^[a-zA-Z0-9._-]*$',
  minLength: 1,
  maxLength: 64,
})

export type DirectoryName = Static<typeof DirectoryNameSchema>

export const CreateDirectoryResponseSchema = Type.Object(
  {
    DirectoryArn: Type.Intersect([
      DirectoryArnSchema,
      Type.Any({
        description:
          'The ARN that is associated with the <a>Directory</a>. For more information, see <a>arns</a>.',
      }),
    ]),
    Name: Type.Intersect([
      DirectoryNameSchema,
      Type.Any({ description: 'The name of the <a>Directory</a>.' }),
    ]),
    ObjectIdentifier: Type.Intersect([
      ObjectIdentifierSchema,
      Type.Any({ description: 'The root object node of the created directory.' }),
    ]),
    AppliedSchemaArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN of the published schema in the <a>Directory</a>. Once a published schema is copied into the directory, it has its own ARN, which is referred to applied schema ARN. For more information, see <a>arns</a>.',
      }),
    ]),
  },
  { ref: 'CreateDirectoryResponse' },
)

export type CreateDirectoryResponse = Static<typeof CreateDirectoryResponseSchema>

export const DirectoryAlreadyExistsExceptionSchema = Type.Any({
  ref: 'DirectoryAlreadyExistsException',
})

export type DirectoryAlreadyExistsException = Static<typeof DirectoryAlreadyExistsExceptionSchema>

export const CreateFacetResponseSchema = Type.Object({}, { ref: 'CreateFacetResponse' })

export type CreateFacetResponse = Static<typeof CreateFacetResponseSchema>

export const FacetAttributeTypeSchema = Type.Union(
  [
    Type.Literal('STRING'),
    Type.Literal('BINARY'),
    Type.Literal('BOOLEAN'),
    Type.Literal('NUMBER'),
    Type.Literal('DATETIME'),
    Type.Literal('VARIANT'),
  ],
  { ref: 'FacetAttributeType' },
)

export type FacetAttributeType = Static<typeof FacetAttributeTypeSchema>

export const RuleTypeSchema = Type.Union(
  [
    Type.Literal('BINARY_LENGTH'),
    Type.Literal('NUMBER_COMPARISON'),
    Type.Literal('STRING_FROM_SET'),
    Type.Literal('STRING_LENGTH'),
  ],
  { ref: 'RuleType' },
)

export type RuleType = Static<typeof RuleTypeSchema>

export const RuleParameterValueSchema = Type.String({ ref: 'RuleParameterValue' })

export type RuleParameterValue = Static<typeof RuleParameterValueSchema>

export const RuleParameterMapSchema = Type.Record(Type.String(), RuleParameterValueSchema, {
  ref: 'RuleParameterMap',
})

export type RuleParameterMap = Static<typeof RuleParameterMapSchema>

export const RuleSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        RuleTypeSchema,
        Type.Any({ description: 'The type of attribute validation rule.' }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        RuleParameterMapSchema,
        Type.Any({
          description: 'The minimum and maximum parameters that are associated with the rule.',
        }),
      ]),
    ),
  },
  {
    ref: 'Rule',
    description:
      'Contains an Amazon Resource Name (ARN) and parameters that are associated with the rule.',
  },
)

export type Rule = Static<typeof RuleSchema>

export const RuleMapSchema = Type.Record(Type.String(), RuleSchema, { ref: 'RuleMap' })

export type RuleMap = Static<typeof RuleMapSchema>

export const FacetAttributeDefinitionSchema = Type.Object(
  {
    Type: Type.Intersect([
      FacetAttributeTypeSchema,
      Type.Any({ description: 'The type of the attribute.' }),
    ]),
    DefaultValue: Type.Optional(
      Type.Intersect([
        TypedAttributeValueSchema,
        Type.Any({ description: 'The default value of the attribute (if configured).' }),
      ]),
    ),
    IsImmutable: Type.Optional(
      Type.Intersect([
        BoolSchema,
        Type.Any({ description: 'Whether the attribute is mutable or not.' }),
      ]),
    ),
    Rules: Type.Optional(
      Type.Intersect([
        RuleMapSchema,
        Type.Any({ description: 'Validation rules attached to the attribute definition.' }),
      ]),
    ),
  },
  {
    ref: 'FacetAttributeDefinition',
    description:
      'A facet attribute definition. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
  },
)

export type FacetAttributeDefinition = Static<typeof FacetAttributeDefinitionSchema>

export const FacetAttributeReferenceSchema = Type.Object(
  {
    TargetFacetName: Type.Intersect([
      FacetNameSchema,
      Type.Any({
        description:
          'The target facet name that is associated with the facet reference. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
      }),
    ]),
    TargetAttributeName: Type.Intersect([
      AttributeNameSchema,
      Type.Any({
        description:
          'The target attribute name that is associated with the facet reference. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
      }),
    ]),
  },
  {
    ref: 'FacetAttributeReference',
    description:
      'The facet attribute reference that specifies the attribute definition that contains the attribute facet name and attribute name.',
  },
)

export type FacetAttributeReference = Static<typeof FacetAttributeReferenceSchema>

export const RequiredAttributeBehaviorSchema = Type.Union(
  [Type.Literal('REQUIRED_ALWAYS'), Type.Literal('NOT_REQUIRED')],
  { ref: 'RequiredAttributeBehavior' },
)

export type RequiredAttributeBehavior = Static<typeof RequiredAttributeBehaviorSchema>

export const FacetAttributeSchema = Type.Object(
  {
    Name: Type.Intersect([
      AttributeNameSchema,
      Type.Any({ description: 'The name of the facet attribute.' }),
    ]),
    AttributeDefinition: Type.Optional(
      Type.Intersect([
        FacetAttributeDefinitionSchema,
        Type.Any({
          description:
            'A facet attribute consists of either a definition or a reference. This structure contains the attribute definition. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
        }),
      ]),
    ),
    AttributeReference: Type.Optional(
      Type.Intersect([
        FacetAttributeReferenceSchema,
        Type.Any({
          description:
            'An attribute reference that is associated with the attribute. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
        }),
      ]),
    ),
    RequiredBehavior: Type.Optional(
      Type.Intersect([
        RequiredAttributeBehaviorSchema,
        Type.Any({ description: 'The required behavior of the <code>FacetAttribute</code>.' }),
      ]),
    ),
  },
  { ref: 'FacetAttribute', description: 'An attribute that is associated with the <a>Facet</a>.' },
)

export type FacetAttribute = Static<typeof FacetAttributeSchema>

export const FacetAlreadyExistsExceptionSchema = Type.Any({ ref: 'FacetAlreadyExistsException' })

export type FacetAlreadyExistsException = Static<typeof FacetAlreadyExistsExceptionSchema>

export const InvalidRuleExceptionSchema = Type.Any({ ref: 'InvalidRuleException' })

export type InvalidRuleException = Static<typeof InvalidRuleExceptionSchema>

export const CreateIndexResponseSchema = Type.Object(
  {
    ObjectIdentifier: Type.Optional(
      Type.Intersect([
        ObjectIdentifierSchema,
        Type.Any({
          description: 'The <code>ObjectIdentifier</code> of the index created by this operation.',
        }),
      ]),
    ),
  },
  { ref: 'CreateIndexResponse' },
)

export type CreateIndexResponse = Static<typeof CreateIndexResponseSchema>

export const UnsupportedIndexTypeExceptionSchema = Type.Any({
  ref: 'UnsupportedIndexTypeException',
})

export type UnsupportedIndexTypeException = Static<typeof UnsupportedIndexTypeExceptionSchema>

export const CreateObjectResponseSchema = Type.Object(
  {
    ObjectIdentifier: Type.Optional(
      Type.Intersect([
        ObjectIdentifierSchema,
        Type.Any({ description: 'The identifier that is associated with the object.' }),
      ]),
    ),
  },
  { ref: 'CreateObjectResponse' },
)

export type CreateObjectResponse = Static<typeof CreateObjectResponseSchema>

export const CreateSchemaResponseSchema = Type.Object(
  {
    SchemaArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateSchemaResponse' },
)

export type CreateSchemaResponse = Static<typeof CreateSchemaResponseSchema>

export const CreateTypedLinkFacetResponseSchema = Type.Object(
  {},
  { ref: 'CreateTypedLinkFacetResponse' },
)

export type CreateTypedLinkFacetResponse = Static<typeof CreateTypedLinkFacetResponseSchema>

export const TypedLinkAttributeDefinitionSchema = Type.Object(
  {
    Name: Type.Intersect([
      AttributeNameSchema,
      Type.Any({ description: 'The unique name of the typed link attribute.' }),
    ]),
    Type: Type.Intersect([
      FacetAttributeTypeSchema,
      Type.Any({ description: 'The type of the attribute.' }),
    ]),
    DefaultValue: Type.Optional(
      Type.Intersect([
        TypedAttributeValueSchema,
        Type.Any({ description: 'The default value of the attribute (if configured).' }),
      ]),
    ),
    IsImmutable: Type.Optional(
      Type.Intersect([
        BoolSchema,
        Type.Any({ description: 'Whether the attribute is mutable or not.' }),
      ]),
    ),
    Rules: Type.Optional(
      Type.Intersect([
        RuleMapSchema,
        Type.Any({
          description: 'Validation rules that are attached to the attribute definition.',
        }),
      ]),
    ),
    RequiredBehavior: Type.Intersect([
      RequiredAttributeBehaviorSchema,
      Type.Any({
        description: 'The required behavior of the <code>TypedLinkAttributeDefinition</code>.',
      }),
    ]),
  },
  { ref: 'TypedLinkAttributeDefinition', description: 'A typed link attribute definition.' },
)

export type TypedLinkAttributeDefinition = Static<typeof TypedLinkAttributeDefinitionSchema>

export const TypedLinkAttributeDefinitionListSchema = Type.Array(
  TypedLinkAttributeDefinitionSchema,
  { ref: 'TypedLinkAttributeDefinitionList' },
)

export type TypedLinkAttributeDefinitionList = Static<typeof TypedLinkAttributeDefinitionListSchema>

export const DeleteDirectoryResponseSchema = Type.Object(
  {
    DirectoryArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the deleted directory.' }),
    ]),
  },
  { ref: 'DeleteDirectoryResponse' },
)

export type DeleteDirectoryResponse = Static<typeof DeleteDirectoryResponseSchema>

export const DirectoryNotDisabledExceptionSchema = Type.Any({
  ref: 'DirectoryNotDisabledException',
})

export type DirectoryNotDisabledException = Static<typeof DirectoryNotDisabledExceptionSchema>

export const DirectoryDeletedExceptionSchema = Type.Any({ ref: 'DirectoryDeletedException' })

export type DirectoryDeletedException = Static<typeof DirectoryDeletedExceptionSchema>

export const DeleteFacetResponseSchema = Type.Object({}, { ref: 'DeleteFacetResponse' })

export type DeleteFacetResponse = Static<typeof DeleteFacetResponseSchema>

export const FacetNotFoundExceptionSchema = Type.Any({ ref: 'FacetNotFoundException' })

export type FacetNotFoundException = Static<typeof FacetNotFoundExceptionSchema>

export const FacetInUseExceptionSchema = Type.Any({ ref: 'FacetInUseException' })

export type FacetInUseException = Static<typeof FacetInUseExceptionSchema>

export const DeleteObjectResponseSchema = Type.Object({}, { ref: 'DeleteObjectResponse' })

export type DeleteObjectResponse = Static<typeof DeleteObjectResponseSchema>

export const ObjectNotDetachedExceptionSchema = Type.Any({ ref: 'ObjectNotDetachedException' })

export type ObjectNotDetachedException = Static<typeof ObjectNotDetachedExceptionSchema>

export const DeleteSchemaResponseSchema = Type.Object(
  {
    SchemaArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The input ARN that is returned as part of the response. For more information, see <a>arns</a>.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteSchemaResponse' },
)

export type DeleteSchemaResponse = Static<typeof DeleteSchemaResponseSchema>

export const StillContainsLinksExceptionSchema = Type.Any({ ref: 'StillContainsLinksException' })

export type StillContainsLinksException = Static<typeof StillContainsLinksExceptionSchema>

export const DeleteTypedLinkFacetResponseSchema = Type.Object(
  {},
  { ref: 'DeleteTypedLinkFacetResponse' },
)

export type DeleteTypedLinkFacetResponse = Static<typeof DeleteTypedLinkFacetResponseSchema>

export const DetachFromIndexResponseSchema = Type.Object(
  {
    DetachedObjectIdentifier: Type.Optional(
      Type.Intersect([
        ObjectIdentifierSchema,
        Type.Any({
          description:
            'The <code>ObjectIdentifier</code> of the object that was detached from the index.',
        }),
      ]),
    ),
  },
  { ref: 'DetachFromIndexResponse' },
)

export type DetachFromIndexResponse = Static<typeof DetachFromIndexResponseSchema>

export const ObjectAlreadyDetachedExceptionSchema = Type.Any({
  ref: 'ObjectAlreadyDetachedException',
})

export type ObjectAlreadyDetachedException = Static<typeof ObjectAlreadyDetachedExceptionSchema>

export const DetachObjectResponseSchema = Type.Object(
  {
    DetachedObjectIdentifier: Type.Optional(
      Type.Intersect([
        ObjectIdentifierSchema,
        Type.Any({
          description: 'The <code>ObjectIdentifier</code> that was detached from the object.',
        }),
      ]),
    ),
  },
  { ref: 'DetachObjectResponse' },
)

export type DetachObjectResponse = Static<typeof DetachObjectResponseSchema>

export const NotNodeExceptionSchema = Type.Any({ ref: 'NotNodeException' })

export type NotNodeException = Static<typeof NotNodeExceptionSchema>

export const DetachPolicyResponseSchema = Type.Object({}, { ref: 'DetachPolicyResponse' })

export type DetachPolicyResponse = Static<typeof DetachPolicyResponseSchema>

export const DisableDirectoryResponseSchema = Type.Object(
  {
    DirectoryArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the directory that has been disabled.' }),
    ]),
  },
  { ref: 'DisableDirectoryResponse' },
)

export type DisableDirectoryResponse = Static<typeof DisableDirectoryResponseSchema>

export const EnableDirectoryResponseSchema = Type.Object(
  {
    DirectoryArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the enabled directory.' }),
    ]),
  },
  { ref: 'EnableDirectoryResponse' },
)

export type EnableDirectoryResponse = Static<typeof EnableDirectoryResponseSchema>

export const GetAppliedSchemaVersionResponseSchema = Type.Object(
  {
    AppliedSchemaArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'Current applied schema ARN, including the minor version in use if one was provided.',
        }),
      ]),
    ),
  },
  { ref: 'GetAppliedSchemaVersionResponse' },
)

export type GetAppliedSchemaVersionResponse = Static<typeof GetAppliedSchemaVersionResponseSchema>

export const DirectoryStateSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED'), Type.Literal('DELETED')],
  { ref: 'DirectoryState' },
)

export type DirectoryState = Static<typeof DirectoryStateSchema>

export const DateSchema = Type.String({ ref: 'Date', format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const DirectorySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        DirectoryNameSchema,
        Type.Any({ description: 'The name of the directory.' }),
      ]),
    ),
    DirectoryArn: Type.Optional(
      Type.Intersect([
        DirectoryArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that is associated with the directory. For more information, see <a>arns</a>.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        DirectoryStateSchema,
        Type.Any({
          description:
            'The state of the directory. Can be either <code>Enabled</code>, <code>Disabled</code>, or <code>Deleted</code>.',
        }),
      ]),
    ),
    CreationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time when the directory was created.' }),
      ]),
    ),
  },
  {
    ref: 'Directory',
    description: 'Directory structure that includes the directory name and directory ARN.',
  },
)

export type Directory = Static<typeof DirectorySchema>

export const GetDirectoryResponseSchema = Type.Object(
  {
    Directory: Type.Intersect([
      DirectorySchema,
      Type.Any({ description: 'Metadata about the directory.' }),
    ]),
  },
  { ref: 'GetDirectoryResponse' },
)

export type GetDirectoryResponse = Static<typeof GetDirectoryResponseSchema>

export const ObjectTypeSchema = Type.Union(
  [Type.Literal('NODE'), Type.Literal('LEAF_NODE'), Type.Literal('POLICY'), Type.Literal('INDEX')],
  { ref: 'ObjectType' },
)

export type ObjectType = Static<typeof ObjectTypeSchema>

export const FacetStyleSchema = Type.Union([Type.Literal('STATIC'), Type.Literal('DYNAMIC')], {
  ref: 'FacetStyle',
})

export type FacetStyle = Static<typeof FacetStyleSchema>

export const FacetSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([FacetNameSchema, Type.Any({ description: 'The name of the <a>Facet</a>.' })]),
    ),
    ObjectType: Type.Optional(
      Type.Intersect([
        ObjectTypeSchema,
        Type.Any({
          description:
            'The object type that is associated with the facet. See <a>CreateFacetRequest$ObjectType</a> for more details.',
        }),
      ]),
    ),
    FacetStyle: Type.Optional(
      Type.Intersect([
        FacetStyleSchema,
        Type.Any({
          description:
            'There are two different styles that you can define on any given facet, <code>Static</code> and <code>Dynamic</code>. For static facets, all attributes must be defined in the schema. For dynamic facets, attributes can be defined during data plane operations.',
        }),
      ]),
    ),
  },
  {
    ref: 'Facet',
    description:
      'A structure that contains <code>Name</code>, <code>ARN</code>, <code>Attributes</code>, <code> <a>Rule</a>s</code>, and <code>ObjectTypes</code>. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_whatarefacets.html">Facets</a> for more information.',
  },
)

export type Facet = Static<typeof FacetSchema>

export const GetFacetResponseSchema = Type.Object(
  {
    Facet: Type.Optional(
      Type.Intersect([
        FacetSchema,
        Type.Any({ description: 'The <a>Facet</a> structure that is associated with the facet.' }),
      ]),
    ),
  },
  { ref: 'GetFacetResponse' },
)

export type GetFacetResponse = Static<typeof GetFacetResponseSchema>

export const GetLinkAttributesResponseSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        AttributeKeyAndValueListSchema,
        Type.Any({ description: 'The attributes that are associated with the typed link.' }),
      ]),
    ),
  },
  { ref: 'GetLinkAttributesResponse' },
)

export type GetLinkAttributesResponse = Static<typeof GetLinkAttributesResponseSchema>

export const GetObjectAttributesResponseSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        AttributeKeyAndValueListSchema,
        Type.Any({ description: 'The attributes that are associated with the object.' }),
      ]),
    ),
  },
  { ref: 'GetObjectAttributesResponse' },
)

export type GetObjectAttributesResponse = Static<typeof GetObjectAttributesResponseSchema>

export const GetObjectInformationResponseSchema = Type.Object(
  {
    SchemaFacets: Type.Optional(
      Type.Intersect([
        SchemaFacetListSchema,
        Type.Any({
          description:
            'The facets attached to the specified object. Although the response does not include minor version information, the most recently applied minor version of each Facet is in effect. See <a>GetAppliedSchemaVersion</a> for details.',
        }),
      ]),
    ),
    ObjectIdentifier: Type.Optional(
      Type.Intersect([
        ObjectIdentifierSchema,
        Type.Any({ description: 'The <code>ObjectIdentifier</code> of the specified object.' }),
      ]),
    ),
  },
  { ref: 'GetObjectInformationResponse' },
)

export type GetObjectInformationResponse = Static<typeof GetObjectInformationResponseSchema>

export const SchemaNameSchema = Type.String({
  ref: 'SchemaName',
  pattern: '^[a-zA-Z0-9._-]*$',
  minLength: 1,
  maxLength: 32,
})

export type SchemaName = Static<typeof SchemaNameSchema>

export const SchemaJsonDocumentSchema = Type.String({ ref: 'SchemaJsonDocument' })

export type SchemaJsonDocument = Static<typeof SchemaJsonDocumentSchema>

export const GetSchemaAsJsonResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        SchemaNameSchema,
        Type.Any({ description: 'The name of the retrieved schema.' }),
      ]),
    ),
    Document: Type.Optional(
      Type.Intersect([
        SchemaJsonDocumentSchema,
        Type.Any({ description: 'The JSON representation of the schema document.' }),
      ]),
    ),
  },
  { ref: 'GetSchemaAsJsonResponse' },
)

export type GetSchemaAsJsonResponse = Static<typeof GetSchemaAsJsonResponseSchema>

export const GetTypedLinkFacetInformationResponseSchema = Type.Object(
  {
    IdentityAttributeOrder: Type.Optional(
      Type.Intersect([
        AttributeNameListSchema,
        Type.Any({
          description:
            'The order of identity attributes for the facet, from most significant to least significant. The ability to filter typed links considers the order that the attributes are defined on the typed link facet. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range. Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls. For more information about identity attributes, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
        }),
      ]),
    ),
  },
  { ref: 'GetTypedLinkFacetInformationResponse' },
)

export type GetTypedLinkFacetInformationResponse = Static<
  typeof GetTypedLinkFacetInformationResponseSchema
>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const ArnsSchema = Type.Array(ArnSchema, { ref: 'Arns' })

export type Arns = Static<typeof ArnsSchema>

export const ListAppliedSchemaArnsResponseSchema = Type.Object(
  {
    SchemaArns: Type.Optional(
      Type.Intersect([
        ArnsSchema,
        Type.Any({ description: 'The ARNs of schemas that are applied to the directory.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  { ref: 'ListAppliedSchemaArnsResponse' },
)

export type ListAppliedSchemaArnsResponse = Static<typeof ListAppliedSchemaArnsResponseSchema>

export const ListAttachedIndicesResponseSchema = Type.Object(
  {
    IndexAttachments: Type.Optional(
      Type.Intersect([
        IndexAttachmentListSchema,
        Type.Any({ description: 'The indices attached to the specified object.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  { ref: 'ListAttachedIndicesResponse' },
)

export type ListAttachedIndicesResponse = Static<typeof ListAttachedIndicesResponseSchema>

export const ListDevelopmentSchemaArnsResponseSchema = Type.Object(
  {
    SchemaArns: Type.Optional(
      Type.Intersect([
        ArnsSchema,
        Type.Any({ description: 'The ARNs of retrieved development schemas.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  { ref: 'ListDevelopmentSchemaArnsResponse' },
)

export type ListDevelopmentSchemaArnsResponse = Static<
  typeof ListDevelopmentSchemaArnsResponseSchema
>

export const DirectoryListSchema = Type.Array(DirectorySchema, { ref: 'DirectoryList' })

export type DirectoryList = Static<typeof DirectoryListSchema>

export const ListDirectoriesResponseSchema = Type.Object(
  {
    Directories: Type.Intersect([
      DirectoryListSchema,
      Type.Any({
        description:
          'Lists all directories that are associated with your account in pagination fashion.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  { ref: 'ListDirectoriesResponse' },
)

export type ListDirectoriesResponse = Static<typeof ListDirectoriesResponseSchema>

export const FacetAttributeListSchema = Type.Array(FacetAttributeSchema, {
  ref: 'FacetAttributeList',
})

export type FacetAttributeList = Static<typeof FacetAttributeListSchema>

export const ListFacetAttributesResponseSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        FacetAttributeListSchema,
        Type.Any({ description: 'The attributes attached to the facet.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  { ref: 'ListFacetAttributesResponse' },
)

export type ListFacetAttributesResponse = Static<typeof ListFacetAttributesResponseSchema>

export const FacetNameListSchema = Type.Array(FacetNameSchema, { ref: 'FacetNameList' })

export type FacetNameList = Static<typeof FacetNameListSchema>

export const ListFacetNamesResponseSchema = Type.Object(
  {
    FacetNames: Type.Optional(
      Type.Intersect([
        FacetNameListSchema,
        Type.Any({ description: 'The names of facets that exist within the schema.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  { ref: 'ListFacetNamesResponse' },
)

export type ListFacetNamesResponse = Static<typeof ListFacetNamesResponseSchema>

export const ListIncomingTypedLinksResponseSchema = Type.Object(
  {
    LinkSpecifiers: Type.Optional(
      Type.Intersect([
        TypedLinkSpecifierListSchema,
        Type.Any({ description: 'Returns one or more typed link specifiers as output.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  { ref: 'ListIncomingTypedLinksResponse' },
)

export type ListIncomingTypedLinksResponse = Static<typeof ListIncomingTypedLinksResponseSchema>

export const ListIndexResponseSchema = Type.Object(
  {
    IndexAttachments: Type.Optional(
      Type.Intersect([
        IndexAttachmentListSchema,
        Type.Any({ description: 'The objects and indexed values attached to the index.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  { ref: 'ListIndexResponse' },
)

export type ListIndexResponse = Static<typeof ListIndexResponseSchema>

export const ListManagedSchemaArnsResponseSchema = Type.Object(
  {
    SchemaArns: Type.Optional(
      Type.Intersect([
        ArnsSchema,
        Type.Any({ description: 'The ARNs for all AWS managed schemas.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  { ref: 'ListManagedSchemaArnsResponse' },
)

export type ListManagedSchemaArnsResponse = Static<typeof ListManagedSchemaArnsResponseSchema>

export const ListObjectAttributesResponseSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        AttributeKeyAndValueListSchema,
        Type.Any({
          description:
            'Attributes map that is associated with the object. <code>AttributeArn</code> is the key, and attribute value is the value.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  { ref: 'ListObjectAttributesResponse' },
)

export type ListObjectAttributesResponse = Static<typeof ListObjectAttributesResponseSchema>

export const ListObjectChildrenResponseSchema = Type.Object(
  {
    Children: Type.Optional(
      Type.Intersect([
        LinkNameToObjectIdentifierMapSchema,
        Type.Any({
          description:
            'Children structure, which is a map with key as the <code>LinkName</code> and <code>ObjectIdentifier</code> as the value.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  { ref: 'ListObjectChildrenResponse' },
)

export type ListObjectChildrenResponse = Static<typeof ListObjectChildrenResponseSchema>

export const ListObjectParentPathsResponseSchema = Type.Object(
  {
    PathToObjectIdentifiersList: Type.Optional(
      Type.Intersect([
        PathToObjectIdentifiersListSchema,
        Type.Any({
          description:
            'Returns the path to the <code>ObjectIdentifiers</code> that are associated with the directory.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  { ref: 'ListObjectParentPathsResponse' },
)

export type ListObjectParentPathsResponse = Static<typeof ListObjectParentPathsResponseSchema>

export const ObjectIdentifierToLinkNameMapSchema = Type.Record(Type.String(), LinkNameSchema, {
  ref: 'ObjectIdentifierToLinkNameMap',
})

export type ObjectIdentifierToLinkNameMap = Static<typeof ObjectIdentifierToLinkNameMapSchema>

export const ListObjectParentsResponseSchema = Type.Object(
  {
    Parents: Type.Optional(
      Type.Intersect([
        ObjectIdentifierToLinkNameMapSchema,
        Type.Any({
          description:
            'The parent structure, which is a map with key as the <code>ObjectIdentifier</code> and LinkName as the value.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    ParentLinks: Type.Optional(
      Type.Intersect([
        ObjectIdentifierAndLinkNameListSchema,
        Type.Any({ description: 'Returns a list of parent reference and LinkName Tuples.' }),
      ]),
    ),
  },
  { ref: 'ListObjectParentsResponse' },
)

export type ListObjectParentsResponse = Static<typeof ListObjectParentsResponseSchema>

export const CannotListParentOfRootExceptionSchema = Type.Any({
  ref: 'CannotListParentOfRootException',
})

export type CannotListParentOfRootException = Static<typeof CannotListParentOfRootExceptionSchema>

export const ListObjectPoliciesResponseSchema = Type.Object(
  {
    AttachedPolicyIds: Type.Optional(
      Type.Intersect([
        ObjectIdentifierListSchema,
        Type.Any({
          description:
            'A list of policy <code>ObjectIdentifiers</code>, that are attached to the object.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  { ref: 'ListObjectPoliciesResponse' },
)

export type ListObjectPoliciesResponse = Static<typeof ListObjectPoliciesResponseSchema>

export const ListOutgoingTypedLinksResponseSchema = Type.Object(
  {
    TypedLinkSpecifiers: Type.Optional(
      Type.Intersect([
        TypedLinkSpecifierListSchema,
        Type.Any({ description: 'Returns a typed link specifier as output.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  { ref: 'ListOutgoingTypedLinksResponse' },
)

export type ListOutgoingTypedLinksResponse = Static<typeof ListOutgoingTypedLinksResponseSchema>

export const ListPolicyAttachmentsResponseSchema = Type.Object(
  {
    ObjectIdentifiers: Type.Optional(
      Type.Intersect([
        ObjectIdentifierListSchema,
        Type.Any({
          description: 'A list of <code>ObjectIdentifiers</code> to which the policy is attached.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  { ref: 'ListPolicyAttachmentsResponse' },
)

export type ListPolicyAttachmentsResponse = Static<typeof ListPolicyAttachmentsResponseSchema>

export const ListPublishedSchemaArnsResponseSchema = Type.Object(
  {
    SchemaArns: Type.Optional(
      Type.Intersect([ArnsSchema, Type.Any({ description: 'The ARNs of published schemas.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  { ref: 'ListPublishedSchemaArnsResponse' },
)

export type ListPublishedSchemaArnsResponse = Static<typeof ListPublishedSchemaArnsResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey' })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue' })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        TagKeySchema,
        Type.Any({ description: 'The key that is associated with the tag.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({ description: 'The value that is associated with the tag.' }),
      ]),
    ),
  },
  { ref: 'Tag', description: 'The tag structure that contains a tag key and value.' },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'A list of tag key value pairs that are associated with the response.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const InvalidTaggingRequestExceptionSchema = Type.Any({
  ref: 'InvalidTaggingRequestException',
})

export type InvalidTaggingRequestException = Static<typeof InvalidTaggingRequestExceptionSchema>

export const ListTypedLinkFacetAttributesResponseSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        TypedLinkAttributeDefinitionListSchema,
        Type.Any({ description: 'An ordered set of attributes associate with the typed link.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  { ref: 'ListTypedLinkFacetAttributesResponse' },
)

export type ListTypedLinkFacetAttributesResponse = Static<
  typeof ListTypedLinkFacetAttributesResponseSchema
>

export const TypedLinkNameListSchema = Type.Array(TypedLinkNameSchema, { ref: 'TypedLinkNameList' })

export type TypedLinkNameList = Static<typeof TypedLinkNameListSchema>

export const ListTypedLinkFacetNamesResponseSchema = Type.Object(
  {
    FacetNames: Type.Optional(
      Type.Intersect([
        TypedLinkNameListSchema,
        Type.Any({ description: 'The names of typed link facets that exist within the schema.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  { ref: 'ListTypedLinkFacetNamesResponse' },
)

export type ListTypedLinkFacetNamesResponse = Static<typeof ListTypedLinkFacetNamesResponseSchema>

export const LookupPolicyResponseSchema = Type.Object(
  {
    PolicyToPathList: Type.Optional(
      Type.Intersect([
        PolicyToPathListSchema,
        Type.Any({
          description:
            'Provides list of path to policies. Policies contain <code>PolicyId</code>, <code>ObjectIdentifier</code>, and <code>PolicyType</code>. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  { ref: 'LookupPolicyResponse' },
)

export type LookupPolicyResponse = Static<typeof LookupPolicyResponseSchema>

export const PublishSchemaResponseSchema = Type.Object(
  {
    PublishedSchemaArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN that is associated with the published schema. For more information, see <a>arns</a>.',
        }),
      ]),
    ),
  },
  { ref: 'PublishSchemaResponse' },
)

export type PublishSchemaResponse = Static<typeof PublishSchemaResponseSchema>

export const SchemaAlreadyPublishedExceptionSchema = Type.Any({
  ref: 'SchemaAlreadyPublishedException',
})

export type SchemaAlreadyPublishedException = Static<typeof SchemaAlreadyPublishedExceptionSchema>

export const PutSchemaFromJsonResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the schema to update.' })]),
    ),
  },
  { ref: 'PutSchemaFromJsonResponse' },
)

export type PutSchemaFromJsonResponse = Static<typeof PutSchemaFromJsonResponseSchema>

export const InvalidSchemaDocExceptionSchema = Type.Any({ ref: 'InvalidSchemaDocException' })

export type InvalidSchemaDocException = Static<typeof InvalidSchemaDocExceptionSchema>

export const RemoveFacetFromObjectResponseSchema = Type.Object(
  {},
  { ref: 'RemoveFacetFromObjectResponse' },
)

export type RemoveFacetFromObjectResponse = Static<typeof RemoveFacetFromObjectResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const UpdateFacetResponseSchema = Type.Object({}, { ref: 'UpdateFacetResponse' })

export type UpdateFacetResponse = Static<typeof UpdateFacetResponseSchema>

export const FacetAttributeUpdateSchema = Type.Object(
  {
    Attribute: Type.Optional(
      Type.Intersect([FacetAttributeSchema, Type.Any({ description: 'The attribute to update.' })]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        UpdateActionTypeSchema,
        Type.Any({ description: 'The action to perform when updating the attribute.' }),
      ]),
    ),
  },
  {
    ref: 'FacetAttributeUpdate',
    description: 'A structure that contains information used to update an attribute.',
  },
)

export type FacetAttributeUpdate = Static<typeof FacetAttributeUpdateSchema>

export const InvalidFacetUpdateExceptionSchema = Type.Any({ ref: 'InvalidFacetUpdateException' })

export type InvalidFacetUpdateException = Static<typeof InvalidFacetUpdateExceptionSchema>

export const UpdateLinkAttributesResponseSchema = Type.Object(
  {},
  { ref: 'UpdateLinkAttributesResponse' },
)

export type UpdateLinkAttributesResponse = Static<typeof UpdateLinkAttributesResponseSchema>

export const UpdateObjectAttributesResponseSchema = Type.Object(
  {
    ObjectIdentifier: Type.Optional(
      Type.Intersect([
        ObjectIdentifierSchema,
        Type.Any({ description: 'The <code>ObjectIdentifier</code> of the updated object.' }),
      ]),
    ),
  },
  { ref: 'UpdateObjectAttributesResponse' },
)

export type UpdateObjectAttributesResponse = Static<typeof UpdateObjectAttributesResponseSchema>

export const UpdateSchemaResponseSchema = Type.Object(
  {
    SchemaArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN that is associated with the updated schema. For more information, see <a>arns</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSchemaResponse' },
)

export type UpdateSchemaResponse = Static<typeof UpdateSchemaResponseSchema>

export const UpdateTypedLinkFacetResponseSchema = Type.Object(
  {},
  { ref: 'UpdateTypedLinkFacetResponse' },
)

export type UpdateTypedLinkFacetResponse = Static<typeof UpdateTypedLinkFacetResponseSchema>

export const TypedLinkFacetAttributeUpdateSchema = Type.Object(
  {
    Attribute: Type.Intersect([
      TypedLinkAttributeDefinitionSchema,
      Type.Any({ description: 'The attribute to update.' }),
    ]),
    Action: Type.Intersect([
      UpdateActionTypeSchema,
      Type.Any({ description: 'The action to perform when updating the attribute.' }),
    ]),
  },
  { ref: 'TypedLinkFacetAttributeUpdate', description: 'A typed link facet attribute update.' },
)

export type TypedLinkFacetAttributeUpdate = Static<typeof TypedLinkFacetAttributeUpdateSchema>

export const UpgradeAppliedSchemaResponseSchema = Type.Object(
  {
    UpgradedSchemaArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The ARN of the upgraded schema that is returned as part of the response.',
        }),
      ]),
    ),
    DirectoryArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The ARN of the directory that is returned as part of the response.',
        }),
      ]),
    ),
  },
  { ref: 'UpgradeAppliedSchemaResponse' },
)

export type UpgradeAppliedSchemaResponse = Static<typeof UpgradeAppliedSchemaResponseSchema>

export const IncompatibleSchemaExceptionSchema = Type.Any({ ref: 'IncompatibleSchemaException' })

export type IncompatibleSchemaException = Static<typeof IncompatibleSchemaExceptionSchema>

export const UpgradePublishedSchemaResponseSchema = Type.Object(
  {
    UpgradedSchemaArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The ARN of the upgraded schema that is returned as part of the response.',
        }),
      ]),
    ),
  },
  { ref: 'UpgradePublishedSchemaResponse' },
)

export type UpgradePublishedSchemaResponse = Static<typeof UpgradePublishedSchemaResponseSchema>

export const AddFacetToObjectRequestSchema = Type.Object(
  {
    SchemaFacet: Type.Intersect([
      SchemaFacetSchema,
      Type.Any({
        description:
          'Identifiers for the facet that you are adding to the object. See <a>SchemaFacet</a> for details.',
      }),
    ]),
    ObjectAttributeList: Type.Optional(
      Type.Intersect([
        AttributeKeyAndValueListSchema,
        Type.Any({ description: 'Attributes on the facet that you are adding to the object.' }),
      ]),
    ),
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'A reference to the object you are adding the specified facet to.' }),
    ]),
  },
  { ref: 'AddFacetToObjectRequest' },
)

export type AddFacetToObjectRequest = Static<typeof AddFacetToObjectRequestSchema>

export const ApplySchemaRequestSchema = Type.Object(
  {
    PublishedSchemaArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'Published schema Amazon Resource Name (ARN) that needs to be copied. For more information, see <a>arns</a>.',
      }),
    ]),
  },
  { ref: 'ApplySchemaRequest' },
)

export type ApplySchemaRequest = Static<typeof ApplySchemaRequestSchema>

export const AttachObjectRequestSchema = Type.Object(
  {
    ParentReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'The parent object reference.' }),
    ]),
    ChildReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'The child object reference to be attached to the object.' }),
    ]),
    LinkName: Type.Intersect([
      LinkNameSchema,
      Type.Any({
        description: 'The link name with which the child object is attached to the parent.',
      }),
    ]),
  },
  { ref: 'AttachObjectRequest' },
)

export type AttachObjectRequest = Static<typeof AttachObjectRequestSchema>

export const AttachPolicyRequestSchema = Type.Object(
  {
    PolicyReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'The reference that is associated with the policy object.' }),
    ]),
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description:
          'The reference that identifies the object to which the policy will be attached.',
      }),
    ]),
  },
  { ref: 'AttachPolicyRequest' },
)

export type AttachPolicyRequest = Static<typeof AttachPolicyRequestSchema>

export const AttachToIndexRequestSchema = Type.Object(
  {
    IndexReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'A reference to the index that you are attaching the object to.' }),
    ]),
    TargetReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'A reference to the object that you are attaching to the index.' }),
    ]),
  },
  { ref: 'AttachToIndexRequest' },
)

export type AttachToIndexRequest = Static<typeof AttachToIndexRequestSchema>

export const AttachTypedLinkRequestSchema = Type.Object(
  {
    SourceObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'Identifies the source object that the typed link will attach to.' }),
    ]),
    TargetObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'Identifies the target object that the typed link will attach to.' }),
    ]),
    TypedLinkFacet: Type.Intersect([
      TypedLinkSchemaAndFacetNameSchema,
      Type.Any({
        description: 'Identifies the typed link facet that is associated with the typed link.',
      }),
    ]),
    Attributes: Type.Intersect([
      AttributeNameAndValueListSchema,
      Type.Any({ description: 'A set of attributes that are associated with the typed link.' }),
    ]),
  },
  { ref: 'AttachTypedLinkRequest' },
)

export type AttachTypedLinkRequest = Static<typeof AttachTypedLinkRequestSchema>

export const BatchReadOperationListSchema = Type.Array(BatchReadOperationSchema, {
  ref: 'BatchReadOperationList',
})

export type BatchReadOperationList = Static<typeof BatchReadOperationListSchema>

export const ConsistencyLevelSchema = Type.Union(
  [Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')],
  { ref: 'ConsistencyLevel' },
)

export type ConsistencyLevel = Static<typeof ConsistencyLevelSchema>

export const BatchReadRequestSchema = Type.Object(
  {
    Operations: Type.Intersect([
      BatchReadOperationListSchema,
      Type.Any({ description: 'A list of operations that are part of the batch.' }),
    ]),
  },
  { ref: 'BatchReadRequest' },
)

export type BatchReadRequest = Static<typeof BatchReadRequestSchema>

export const BatchWriteOperationListSchema = Type.Array(BatchWriteOperationSchema, {
  ref: 'BatchWriteOperationList',
})

export type BatchWriteOperationList = Static<typeof BatchWriteOperationListSchema>

export const BatchWriteRequestSchema = Type.Object(
  {
    Operations: Type.Intersect([
      BatchWriteOperationListSchema,
      Type.Any({ description: 'A list of operations that are part of the batch.' }),
    ]),
  },
  { ref: 'BatchWriteRequest' },
)

export type BatchWriteRequest = Static<typeof BatchWriteRequestSchema>

export const CreateDirectoryRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DirectoryNameSchema,
      Type.Any({
        description: 'The name of the <a>Directory</a>. Should be unique per account, per region.',
      }),
    ]),
  },
  { ref: 'CreateDirectoryRequest' },
)

export type CreateDirectoryRequest = Static<typeof CreateDirectoryRequestSchema>

export const CreateFacetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      FacetNameSchema,
      Type.Any({
        description: 'The name of the <a>Facet</a>, which is unique for a given schema.',
      }),
    ]),
    Attributes: Type.Optional(
      Type.Intersect([
        FacetAttributeListSchema,
        Type.Any({ description: 'The attributes that are associated with the <a>Facet</a>.' }),
      ]),
    ),
    ObjectType: Type.Optional(
      Type.Intersect([
        ObjectTypeSchema,
        Type.Any({
          description:
            '<p>Specifies whether a given object created from this facet is of type node, leaf node, policy or index.</p> <ul> <li> <p>Node: Can have multiple children but one parent.</p> </li> </ul> <ul> <li> <p>Leaf node: Cannot have children but can have multiple parents.</p> </li> </ul> <ul> <li> <p>Policy: Allows you to store a policy document and policy type. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.</p> </li> </ul> <ul> <li> <p>Index: Can be created with the Index API.</p> </li> </ul>',
        }),
      ]),
    ),
    FacetStyle: Type.Optional(
      Type.Intersect([
        FacetStyleSchema,
        Type.Any({
          description:
            'There are two different styles that you can define on any given facet, <code>Static</code> and <code>Dynamic</code>. For static facets, all attributes must be defined in the schema. For dynamic facets, attributes can be defined during data plane operations.',
        }),
      ]),
    ),
  },
  { ref: 'CreateFacetRequest' },
)

export type CreateFacetRequest = Static<typeof CreateFacetRequestSchema>

export const CreateIndexRequestSchema = Type.Object(
  {
    OrderedIndexedAttributeList: Type.Intersect([
      AttributeKeyListSchema,
      Type.Any({
        description:
          'Specifies the attributes that should be indexed on. Currently only a single attribute is supported.',
      }),
    ]),
    IsUnique: Type.Intersect([
      BoolSchema,
      Type.Any({
        description:
          'Indicates whether the attribute that is being indexed has unique values or not.',
      }),
    ]),
    ParentReference: Type.Optional(
      Type.Intersect([
        ObjectReferenceSchema,
        Type.Any({
          description: 'A reference to the parent object that contains the index object.',
        }),
      ]),
    ),
    LinkName: Type.Optional(
      Type.Intersect([
        LinkNameSchema,
        Type.Any({
          description: 'The name of the link between the parent object and the index object.',
        }),
      ]),
    ),
  },
  { ref: 'CreateIndexRequest' },
)

export type CreateIndexRequest = Static<typeof CreateIndexRequestSchema>

export const CreateObjectRequestSchema = Type.Object(
  {
    SchemaFacets: Type.Intersect([
      SchemaFacetListSchema,
      Type.Any({
        description:
          'A list of schema facets to be associated with the object. Do not provide minor version components. See <a>SchemaFacet</a> for details.',
      }),
    ]),
    ObjectAttributeList: Type.Optional(
      Type.Intersect([
        AttributeKeyAndValueListSchema,
        Type.Any({
          description:
            'The attribute map whose attribute ARN contains the key and attribute value as the map value.',
        }),
      ]),
    ),
    ParentReference: Type.Optional(
      Type.Intersect([
        ObjectReferenceSchema,
        Type.Any({
          description: 'If specified, the parent reference to which this object will be attached.',
        }),
      ]),
    ),
    LinkName: Type.Optional(
      Type.Intersect([
        LinkNameSchema,
        Type.Any({
          description: 'The name of link that is used to attach this object to a parent.',
        }),
      ]),
    ),
  },
  { ref: 'CreateObjectRequest' },
)

export type CreateObjectRequest = Static<typeof CreateObjectRequestSchema>

export const CreateSchemaRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      SchemaNameSchema,
      Type.Any({
        description:
          'The name that is associated with the schema. This is unique to each account and in each region.',
      }),
    ]),
  },
  { ref: 'CreateSchemaRequest' },
)

export type CreateSchemaRequest = Static<typeof CreateSchemaRequestSchema>

export const TypedLinkFacetSchema = Type.Object(
  {
    Name: Type.Intersect([
      TypedLinkNameSchema,
      Type.Any({ description: 'The unique name of the typed link facet.' }),
    ]),
    Attributes: Type.Intersect([
      TypedLinkAttributeDefinitionListSchema,
      Type.Any({
        description:
          'A set of key-value pairs associated with the typed link. Typed link attributes are used when you have data values that are related to the link itself, and not to one of the two objects being linked. Identity attributes also serve to distinguish the link from others of the same type between the same objects.',
      }),
    ]),
    IdentityAttributeOrder: Type.Intersect([
      AttributeNameListSchema,
      Type.Any({
        description:
          'The set of attributes that distinguish links made from this facet from each other, in the order of significance. Listing typed links can filter on the values of these attributes. See <a>ListOutgoingTypedLinks</a> and <a>ListIncomingTypedLinks</a> for details.',
      }),
    ]),
  },
  {
    ref: 'TypedLinkFacet',
    description:
      'Defines the typed links structure and its attributes. To create a typed link facet, use the <a>CreateTypedLinkFacet</a> API.',
  },
)

export type TypedLinkFacet = Static<typeof TypedLinkFacetSchema>

export const CreateTypedLinkFacetRequestSchema = Type.Object(
  {
    Facet: Type.Intersect([
      TypedLinkFacetSchema,
      Type.Any({
        description: ' <a>Facet</a> structure that is associated with the typed link facet.',
      }),
    ]),
  },
  { ref: 'CreateTypedLinkFacetRequest' },
)

export type CreateTypedLinkFacetRequest = Static<typeof CreateTypedLinkFacetRequestSchema>

export const DeleteDirectoryRequestSchema = Type.Object({}, { ref: 'DeleteDirectoryRequest' })

export type DeleteDirectoryRequest = Static<typeof DeleteDirectoryRequestSchema>

export const DeleteFacetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      FacetNameSchema,
      Type.Any({ description: 'The name of the facet to delete.' }),
    ]),
  },
  { ref: 'DeleteFacetRequest' },
)

export type DeleteFacetRequest = Static<typeof DeleteFacetRequestSchema>

export const DeleteObjectRequestSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'A reference that identifies the object.' }),
    ]),
  },
  { ref: 'DeleteObjectRequest' },
)

export type DeleteObjectRequest = Static<typeof DeleteObjectRequestSchema>

export const DeleteSchemaRequestSchema = Type.Object({}, { ref: 'DeleteSchemaRequest' })

export type DeleteSchemaRequest = Static<typeof DeleteSchemaRequestSchema>

export const DeleteTypedLinkFacetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      TypedLinkNameSchema,
      Type.Any({ description: 'The unique name of the typed link facet.' }),
    ]),
  },
  { ref: 'DeleteTypedLinkFacetRequest' },
)

export type DeleteTypedLinkFacetRequest = Static<typeof DeleteTypedLinkFacetRequestSchema>

export const DetachFromIndexRequestSchema = Type.Object(
  {
    IndexReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'A reference to the index object.' }),
    ]),
    TargetReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'A reference to the object being detached from the index.' }),
    ]),
  },
  { ref: 'DetachFromIndexRequest' },
)

export type DetachFromIndexRequest = Static<typeof DetachFromIndexRequestSchema>

export const DetachObjectRequestSchema = Type.Object(
  {
    ParentReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description:
          'The parent reference from which the object with the specified link name is detached.',
      }),
    ]),
    LinkName: Type.Intersect([
      LinkNameSchema,
      Type.Any({
        description: 'The link name associated with the object that needs to be detached.',
      }),
    ]),
  },
  { ref: 'DetachObjectRequest' },
)

export type DetachObjectRequest = Static<typeof DetachObjectRequestSchema>

export const DetachPolicyRequestSchema = Type.Object(
  {
    PolicyReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'Reference that identifies the policy object.' }),
    ]),
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description: 'Reference that identifies the object whose policy object will be detached.',
      }),
    ]),
  },
  { ref: 'DetachPolicyRequest' },
)

export type DetachPolicyRequest = Static<typeof DetachPolicyRequestSchema>

export const DetachTypedLinkRequestSchema = Type.Object(
  {
    TypedLinkSpecifier: Type.Intersect([
      TypedLinkSpecifierSchema,
      Type.Any({ description: 'Used to accept a typed link specifier as input.' }),
    ]),
  },
  { ref: 'DetachTypedLinkRequest' },
)

export type DetachTypedLinkRequest = Static<typeof DetachTypedLinkRequestSchema>

export const DisableDirectoryRequestSchema = Type.Object({}, { ref: 'DisableDirectoryRequest' })

export type DisableDirectoryRequest = Static<typeof DisableDirectoryRequestSchema>

export const EnableDirectoryRequestSchema = Type.Object({}, { ref: 'EnableDirectoryRequest' })

export type EnableDirectoryRequest = Static<typeof EnableDirectoryRequestSchema>

export const FacetAttributeUpdateListSchema = Type.Array(FacetAttributeUpdateSchema, {
  ref: 'FacetAttributeUpdateList',
})

export type FacetAttributeUpdateList = Static<typeof FacetAttributeUpdateListSchema>

export const GetAppliedSchemaVersionRequestSchema = Type.Object(
  {
    SchemaArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the applied schema.' }),
    ]),
  },
  { ref: 'GetAppliedSchemaVersionRequest' },
)

export type GetAppliedSchemaVersionRequest = Static<typeof GetAppliedSchemaVersionRequestSchema>

export const GetDirectoryRequestSchema = Type.Object({}, { ref: 'GetDirectoryRequest' })

export type GetDirectoryRequest = Static<typeof GetDirectoryRequestSchema>

export const GetFacetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      FacetNameSchema,
      Type.Any({ description: 'The name of the facet to retrieve.' }),
    ]),
  },
  { ref: 'GetFacetRequest' },
)

export type GetFacetRequest = Static<typeof GetFacetRequestSchema>

export const GetLinkAttributesRequestSchema = Type.Object(
  {
    TypedLinkSpecifier: Type.Intersect([
      TypedLinkSpecifierSchema,
      Type.Any({ description: 'Allows a typed link specifier to be accepted as input.' }),
    ]),
    AttributeNames: Type.Intersect([
      AttributeNameListSchema,
      Type.Any({ description: 'A list of attribute names whose values will be retrieved.' }),
    ]),
    ConsistencyLevel: Type.Optional(
      Type.Intersect([
        ConsistencyLevelSchema,
        Type.Any({
          description: 'The consistency level at which to retrieve the attributes on a typed link.',
        }),
      ]),
    ),
  },
  { ref: 'GetLinkAttributesRequest' },
)

export type GetLinkAttributesRequest = Static<typeof GetLinkAttributesRequestSchema>

export const GetObjectAttributesRequestSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description: 'Reference that identifies the object whose attributes will be retrieved.',
      }),
    ]),
    SchemaFacet: Type.Intersect([
      SchemaFacetSchema,
      Type.Any({
        description:
          'Identifier for the facet whose attributes will be retrieved. See <a>SchemaFacet</a> for details.',
      }),
    ]),
    AttributeNames: Type.Intersect([
      AttributeNameListSchema,
      Type.Any({ description: 'List of attribute names whose values will be retrieved.' }),
    ]),
  },
  { ref: 'GetObjectAttributesRequest' },
)

export type GetObjectAttributesRequest = Static<typeof GetObjectAttributesRequestSchema>

export const GetObjectInformationRequestSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'A reference to the object.' }),
    ]),
  },
  { ref: 'GetObjectInformationRequest' },
)

export type GetObjectInformationRequest = Static<typeof GetObjectInformationRequestSchema>

export const GetSchemaAsJsonRequestSchema = Type.Object({}, { ref: 'GetSchemaAsJsonRequest' })

export type GetSchemaAsJsonRequest = Static<typeof GetSchemaAsJsonRequestSchema>

export const GetTypedLinkFacetInformationRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      TypedLinkNameSchema,
      Type.Any({ description: 'The unique name of the typed link facet.' }),
    ]),
  },
  { ref: 'GetTypedLinkFacetInformationRequest' },
)

export type GetTypedLinkFacetInformationRequest = Static<
  typeof GetTypedLinkFacetInformationRequestSchema
>

export const ListAppliedSchemaArnsRequestSchema = Type.Object(
  {
    DirectoryArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the directory you are listing.' }),
    ]),
    SchemaArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The response for <code>ListAppliedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({ description: 'The maximum number of results to retrieve.' }),
      ]),
    ),
  },
  { ref: 'ListAppliedSchemaArnsRequest' },
)

export type ListAppliedSchemaArnsRequest = Static<typeof ListAppliedSchemaArnsRequestSchema>

export const ListAttachedIndicesRequestSchema = Type.Object(
  {
    TargetReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'A reference to the object that has indices attached.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({ description: 'The maximum number of results to retrieve.' }),
      ]),
    ),
  },
  { ref: 'ListAttachedIndicesRequest' },
)

export type ListAttachedIndicesRequest = Static<typeof ListAttachedIndicesRequestSchema>

export const ListDevelopmentSchemaArnsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({ description: 'The maximum number of results to retrieve.' }),
      ]),
    ),
  },
  { ref: 'ListDevelopmentSchemaArnsRequest' },
)

export type ListDevelopmentSchemaArnsRequest = Static<typeof ListDevelopmentSchemaArnsRequestSchema>

export const ListDirectoriesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({ description: 'The maximum number of results to retrieve.' }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        DirectoryStateSchema,
        Type.Any({
          description:
            'The state of the directories in the list. Can be either Enabled, Disabled, or Deleted.',
        }),
      ]),
    ),
  },
  { ref: 'ListDirectoriesRequest' },
)

export type ListDirectoriesRequest = Static<typeof ListDirectoriesRequestSchema>

export const ListFacetAttributesRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      FacetNameSchema,
      Type.Any({ description: 'The name of the facet whose attributes will be retrieved.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({ description: 'The maximum number of results to retrieve.' }),
      ]),
    ),
  },
  { ref: 'ListFacetAttributesRequest' },
)

export type ListFacetAttributesRequest = Static<typeof ListFacetAttributesRequestSchema>

export const ListFacetNamesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({ description: 'The maximum number of results to retrieve.' }),
      ]),
    ),
  },
  { ref: 'ListFacetNamesRequest' },
)

export type ListFacetNamesRequest = Static<typeof ListFacetNamesRequestSchema>

export const ListIncomingTypedLinksRequestSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description: 'Reference that identifies the object whose attributes will be listed.',
      }),
    ]),
    FilterAttributeRanges: Type.Optional(
      Type.Intersect([
        TypedLinkAttributeRangeListSchema,
        Type.Any({
          description:
            'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
        }),
      ]),
    ),
    FilterTypedLink: Type.Optional(
      Type.Intersect([
        TypedLinkSchemaAndFacetNameSchema,
        Type.Any({
          description:
            'Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({ description: 'The maximum number of results to retrieve.' }),
      ]),
    ),
    ConsistencyLevel: Type.Optional(
      Type.Intersect([
        ConsistencyLevelSchema,
        Type.Any({ description: 'The consistency level to execute the request at.' }),
      ]),
    ),
  },
  { ref: 'ListIncomingTypedLinksRequest' },
)

export type ListIncomingTypedLinksRequest = Static<typeof ListIncomingTypedLinksRequestSchema>

export const ListIndexRequestSchema = Type.Object(
  {
    RangesOnIndexedValues: Type.Optional(
      Type.Intersect([
        ObjectAttributeRangeListSchema,
        Type.Any({ description: 'Specifies the ranges of indexed values that you want to query.' }),
      ]),
    ),
    IndexReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'The reference to the index to list.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({
          description:
            'The maximum number of objects in a single page to retrieve from the index during a request. For more information, see <a href="http://docs.aws.amazon.com/clouddirectory/latest/developerguide/limits.html">Amazon Cloud Directory Limits</a>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
  },
  { ref: 'ListIndexRequest' },
)

export type ListIndexRequest = Static<typeof ListIndexRequestSchema>

export const ListManagedSchemaArnsRequestSchema = Type.Object(
  {
    SchemaArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The response for ListManagedSchemaArns. When this parameter is used, all minor version ARNs for a major version are listed.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({ description: 'The maximum number of results to retrieve.' }),
      ]),
    ),
  },
  { ref: 'ListManagedSchemaArnsRequest' },
)

export type ListManagedSchemaArnsRequest = Static<typeof ListManagedSchemaArnsRequestSchema>

export const ListObjectAttributesRequestSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description: 'The reference that identifies the object whose attributes will be listed.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        }),
      ]),
    ),
    FacetFilter: Type.Optional(
      Type.Intersect([
        SchemaFacetSchema,
        Type.Any({
          description:
            'Used to filter the list of object attributes that are associated with a certain facet.',
        }),
      ]),
    ),
  },
  { ref: 'ListObjectAttributesRequest' },
)

export type ListObjectAttributesRequest = Static<typeof ListObjectAttributesRequestSchema>

export const ListObjectChildrenRequestSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description:
          'The reference that identifies the object for which child objects are being listed.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        }),
      ]),
    ),
  },
  { ref: 'ListObjectChildrenRequest' },
)

export type ListObjectChildrenRequest = Static<typeof ListObjectChildrenRequestSchema>

export const ListObjectParentPathsRequestSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description: 'The reference that identifies the object whose parent paths are listed.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        }),
      ]),
    ),
  },
  { ref: 'ListObjectParentPathsRequest' },
)

export type ListObjectParentPathsRequest = Static<typeof ListObjectParentPathsRequestSchema>

export const ListObjectParentsRequestSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description:
          'The reference that identifies the object for which parent objects are being listed.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        }),
      ]),
    ),
    IncludeAllLinksToEachParent: Type.Optional(
      Type.Intersect([
        BoolSchema,
        Type.Any({
          description:
            'When set to True, returns all <a>ListObjectParentsResponse$ParentLinks</a>. There could be multiple links between a parent-child pair.',
        }),
      ]),
    ),
  },
  { ref: 'ListObjectParentsRequest' },
)

export type ListObjectParentsRequest = Static<typeof ListObjectParentsRequestSchema>

export const ListObjectPoliciesRequestSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description: 'Reference that identifies the object for which policies will be listed.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        }),
      ]),
    ),
  },
  { ref: 'ListObjectPoliciesRequest' },
)

export type ListObjectPoliciesRequest = Static<typeof ListObjectPoliciesRequestSchema>

export const ListOutgoingTypedLinksRequestSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description: 'A reference that identifies the object whose attributes will be listed.',
      }),
    ]),
    FilterAttributeRanges: Type.Optional(
      Type.Intersect([
        TypedLinkAttributeRangeListSchema,
        Type.Any({
          description:
            'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
        }),
      ]),
    ),
    FilterTypedLink: Type.Optional(
      Type.Intersect([
        TypedLinkSchemaAndFacetNameSchema,
        Type.Any({
          description:
            'Filters are interpreted in the order of the attributes defined on the typed link facet, not the order they are supplied to any API calls.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({ description: 'The maximum number of results to retrieve.' }),
      ]),
    ),
    ConsistencyLevel: Type.Optional(
      Type.Intersect([
        ConsistencyLevelSchema,
        Type.Any({ description: 'The consistency level to execute the request at.' }),
      ]),
    ),
  },
  { ref: 'ListOutgoingTypedLinksRequest' },
)

export type ListOutgoingTypedLinksRequest = Static<typeof ListOutgoingTypedLinksRequestSchema>

export const ListPolicyAttachmentsRequestSchema = Type.Object(
  {
    PolicyReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'The reference that identifies the policy object.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        }),
      ]),
    ),
  },
  { ref: 'ListPolicyAttachmentsRequest' },
)

export type ListPolicyAttachmentsRequest = Static<typeof ListPolicyAttachmentsRequestSchema>

export const ListPublishedSchemaArnsRequestSchema = Type.Object(
  {
    SchemaArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The response for <code>ListPublishedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({ description: 'The maximum number of results to retrieve.' }),
      ]),
    ),
  },
  { ref: 'ListPublishedSchemaArnsRequest' },
)

export type ListPublishedSchemaArnsRequest = Static<typeof ListPublishedSchemaArnsRequestSchema>

export const TagsNumberResultsSchema = Type.Integer({ ref: 'TagsNumberResults', minimum: 50 })

export type TagsNumberResults = Static<typeof TagsNumberResultsSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The pagination token. This is for future use. Currently pagination is not supported for tagging.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        TagsNumberResultsSchema,
        Type.Any({
          description:
            'The <code>MaxResults</code> parameter sets the maximum number of results returned in a single page. This is for future use and is not supported currently.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListTypedLinkFacetAttributesRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      TypedLinkNameSchema,
      Type.Any({ description: 'The unique name of the typed link facet.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({ description: 'The maximum number of results to retrieve.' }),
      ]),
    ),
  },
  { ref: 'ListTypedLinkFacetAttributesRequest' },
)

export type ListTypedLinkFacetAttributesRequest = Static<
  typeof ListTypedLinkFacetAttributesRequestSchema
>

export const ListTypedLinkFacetNamesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({ description: 'The maximum number of results to retrieve.' }),
      ]),
    ),
  },
  { ref: 'ListTypedLinkFacetNamesRequest' },
)

export type ListTypedLinkFacetNamesRequest = Static<typeof ListTypedLinkFacetNamesRequestSchema>

export const LookupPolicyRequestSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({
        description: 'Reference that identifies the object whose policies will be looked up.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token to request the next page of results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        NumberResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to be retrieved in a single call. This is an approximate number.',
        }),
      ]),
    ),
  },
  { ref: 'LookupPolicyRequest' },
)

export type LookupPolicyRequest = Static<typeof LookupPolicyRequestSchema>

export const VersionSchema = Type.String({
  ref: 'Version',
  pattern: '^[a-zA-Z0-9._-]*$',
  minLength: 1,
  maxLength: 10,
})

export type Version = Static<typeof VersionSchema>

export const PublishSchemaRequestSchema = Type.Object(
  {
    Version: Type.Intersect([
      VersionSchema,
      Type.Any({
        description:
          'The major version under which the schema will be published. Schemas have both a major and minor version associated with them.',
      }),
    ]),
    MinorVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            'The minor version under which the schema will be published. This parameter is recommended. Schemas have both a major and minor version associated with them.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        SchemaNameSchema,
        Type.Any({
          description:
            'The new name under which the schema will be published. If this is not provided, the development schema is considered.',
        }),
      ]),
    ),
  },
  { ref: 'PublishSchemaRequest' },
)

export type PublishSchemaRequest = Static<typeof PublishSchemaRequestSchema>

export const PutSchemaFromJsonRequestSchema = Type.Object(
  {
    Document: Type.Intersect([
      SchemaJsonDocumentSchema,
      Type.Any({ description: 'The replacement JSON schema.' }),
    ]),
  },
  { ref: 'PutSchemaFromJsonRequest' },
)

export type PutSchemaFromJsonRequest = Static<typeof PutSchemaFromJsonRequestSchema>

export const RemoveFacetFromObjectRequestSchema = Type.Object(
  {
    SchemaFacet: Type.Intersect([
      SchemaFacetSchema,
      Type.Any({ description: 'The facet to remove. See <a>SchemaFacet</a> for details.' }),
    ]),
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'A reference to the object to remove the facet from.' }),
    ]),
  },
  { ref: 'RemoveFacetFromObjectRequest' },
)

export type RemoveFacetFromObjectRequest = Static<typeof RemoveFacetFromObjectRequestSchema>

export const RuleKeySchema = Type.String({
  ref: 'RuleKey',
  pattern: '^[a-zA-Z0-9._-]*$',
  minLength: 1,
  maxLength: 64,
})

export type RuleKey = Static<typeof RuleKeySchema>

export const RuleParameterKeySchema = Type.String({ ref: 'RuleParameterKey' })

export type RuleParameterKey = Static<typeof RuleParameterKeySchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'A list of tag key-value pairs.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TypedLinkFacetAttributeUpdateListSchema = Type.Array(
  TypedLinkFacetAttributeUpdateSchema,
  { ref: 'TypedLinkFacetAttributeUpdateList' },
)

export type TypedLinkFacetAttributeUpdateList = Static<
  typeof TypedLinkFacetAttributeUpdateListSchema
>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'Keys of the tag that need to be removed from the resource.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateFacetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([FacetNameSchema, Type.Any({ description: 'The name of the facet.' })]),
    AttributeUpdates: Type.Optional(
      Type.Intersect([
        FacetAttributeUpdateListSchema,
        Type.Any({
          description:
            'List of attributes that need to be updated in a given schema <a>Facet</a>. Each attribute is followed by <code>AttributeAction</code>, which specifies the type of update operation to perform. ',
        }),
      ]),
    ),
    ObjectType: Type.Optional(
      Type.Intersect([
        ObjectTypeSchema,
        Type.Any({
          description:
            'The object type that is associated with the facet. See <a>CreateFacetRequest$ObjectType</a> for more details.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFacetRequest' },
)

export type UpdateFacetRequest = Static<typeof UpdateFacetRequestSchema>

export const UpdateLinkAttributesRequestSchema = Type.Object(
  {
    TypedLinkSpecifier: Type.Intersect([
      TypedLinkSpecifierSchema,
      Type.Any({ description: 'Allows a typed link specifier to be accepted as input.' }),
    ]),
    AttributeUpdates: Type.Intersect([
      LinkAttributeUpdateListSchema,
      Type.Any({ description: 'The attributes update structure.' }),
    ]),
  },
  { ref: 'UpdateLinkAttributesRequest' },
)

export type UpdateLinkAttributesRequest = Static<typeof UpdateLinkAttributesRequestSchema>

export const UpdateObjectAttributesRequestSchema = Type.Object(
  {
    ObjectReference: Type.Intersect([
      ObjectReferenceSchema,
      Type.Any({ description: 'The reference that identifies the object.' }),
    ]),
    AttributeUpdates: Type.Intersect([
      ObjectAttributeUpdateListSchema,
      Type.Any({ description: 'The attributes update structure.' }),
    ]),
  },
  { ref: 'UpdateObjectAttributesRequest' },
)

export type UpdateObjectAttributesRequest = Static<typeof UpdateObjectAttributesRequestSchema>

export const UpdateSchemaRequestSchema = Type.Object(
  {
    Name: Type.Intersect([SchemaNameSchema, Type.Any({ description: 'The name of the schema.' })]),
  },
  { ref: 'UpdateSchemaRequest' },
)

export type UpdateSchemaRequest = Static<typeof UpdateSchemaRequestSchema>

export const UpdateTypedLinkFacetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      TypedLinkNameSchema,
      Type.Any({ description: 'The unique name of the typed link facet.' }),
    ]),
    AttributeUpdates: Type.Intersect([
      TypedLinkFacetAttributeUpdateListSchema,
      Type.Any({ description: 'Attributes update structure.' }),
    ]),
    IdentityAttributeOrder: Type.Intersect([
      AttributeNameListSchema,
      Type.Any({
        description:
          'The order of identity attributes for the facet, from most significant to least significant. The ability to filter typed links considers the order that the attributes are defined on the typed link facet. When providing ranges to a typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range. Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls. For more information about identity attributes, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
      }),
    ]),
  },
  { ref: 'UpdateTypedLinkFacetRequest' },
)

export type UpdateTypedLinkFacetRequest = Static<typeof UpdateTypedLinkFacetRequestSchema>

export const UpgradeAppliedSchemaRequestSchema = Type.Object(
  {
    PublishedSchemaArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The revision of the published schema to upgrade the directory to.',
      }),
    ]),
    DirectoryArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN for the directory to which the upgraded schema will be applied.',
      }),
    ]),
    DryRun: Type.Optional(
      Type.Intersect([
        BoolSchema,
        Type.Any({
          description:
            'Used for testing whether the major version schemas are backward compatible or not. If schema compatibility fails, an exception would be thrown else the call would succeed but no changes will be saved. This parameter is optional.',
        }),
      ]),
    ),
  },
  { ref: 'UpgradeAppliedSchemaRequest' },
)

export type UpgradeAppliedSchemaRequest = Static<typeof UpgradeAppliedSchemaRequestSchema>

export const UpgradePublishedSchemaRequestSchema = Type.Object(
  {
    DevelopmentSchemaArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN of the development schema with the changes used for the upgrade.',
      }),
    ]),
    PublishedSchemaArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the published schema to be upgraded.' }),
    ]),
    MinorVersion: Type.Intersect([
      VersionSchema,
      Type.Any({
        description:
          'Identifies the minor version of the published schema that will be created. This parameter is NOT optional.',
      }),
    ]),
    DryRun: Type.Optional(
      Type.Intersect([
        BoolSchema,
        Type.Any({
          description:
            'Used for testing whether the Development schema provided is backwards compatible, or not, with the publish schema provided by the user to be upgraded. If schema compatibility fails, an exception would be thrown else the call would succeed. This parameter is optional and defaults to false.',
        }),
      ]),
    ),
  },
  { ref: 'UpgradePublishedSchemaRequest' },
)

export type UpgradePublishedSchemaRequest = Static<typeof UpgradePublishedSchemaRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
