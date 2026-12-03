import { t } from 'elysia'

export const AddFacetToObjectResponseSchema = t.Object({})

export const ArnSchema = t.String()

export const FacetNameSchema = t.String({
  pattern: '^[a-zA-Z0-9._-]*$',
  minLength: 1,
  maxLength: 64,
})

export const AttributeNameSchema = t.String({
  pattern: '^[a-zA-Z0-9._:-]*$',
  minLength: 1,
  maxLength: 230,
})

export const AttributeKeySchema = t.Object(
  {
    SchemaArn: t.Intersect([ArnSchema, t.Unknown()]),
    FacetName: t.Intersect([FacetNameSchema, t.Unknown()]),
    Name: t.Intersect([AttributeNameSchema, t.Unknown()]),
  },
  { description: 'A unique identifier for an attribute.' },
)

export const StringAttributeValueSchema = t.String()

export const BinaryAttributeValueSchema = t.String()

export const BooleanAttributeValueSchema = t.Boolean()

export const NumberAttributeValueSchema = t.String()

export const DatetimeAttributeValueSchema = t.Date()

export const TypedAttributeValueSchema = t.Object(
  {
    StringValue: t.Optional(t.Intersect([StringAttributeValueSchema, t.Unknown()])),
    BinaryValue: t.Optional(t.Intersect([BinaryAttributeValueSchema, t.Unknown()])),
    BooleanValue: t.Optional(t.Intersect([BooleanAttributeValueSchema, t.Unknown()])),
    NumberValue: t.Optional(t.Intersect([NumberAttributeValueSchema, t.Unknown()])),
    DatetimeValue: t.Optional(t.Intersect([DatetimeAttributeValueSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the data for a typed attribute. You can set one, and only one, of the elements. Each attribute in an item is a name-value pair. Attributes have a single value.',
  },
)

export const AttributeKeyAndValueSchema = t.Object(
  {
    Key: t.Intersect([AttributeKeySchema, t.Unknown()]),
    Value: t.Intersect([TypedAttributeValueSchema, t.Unknown()]),
  },
  { description: 'The combination of an attribute key and an attribute value.' },
)

export const SelectorObjectReferenceSchema = t.String()

export const InternalServiceExceptionSchema = t.Unknown()

export const InvalidArnExceptionSchema = t.Unknown()

export const RetryableConflictExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const DirectoryNotEnabledExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const FacetValidationExceptionSchema = t.Unknown()

export const ApplySchemaResponseSchema = t.Object({
  AppliedSchemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  DirectoryArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const SchemaAlreadyExistsExceptionSchema = t.Unknown()

export const InvalidAttachmentExceptionSchema = t.Unknown()

export const ObjectIdentifierSchema = t.String()

export const AttachObjectResponseSchema = t.Object({
  AttachedObjectIdentifier: t.Optional(t.Intersect([ObjectIdentifierSchema, t.Unknown()])),
})

export const LinkNameAlreadyInUseExceptionSchema = t.Unknown()

export const AttachPolicyResponseSchema = t.Object({})

export const NotPolicyExceptionSchema = t.Unknown()

export const AttachToIndexResponseSchema = t.Object({
  AttachedObjectIdentifier: t.Optional(t.Intersect([ObjectIdentifierSchema, t.Unknown()])),
})

export const IndexedAttributeMissingExceptionSchema = t.Unknown()

export const NotIndexExceptionSchema = t.Unknown()

export const TypedLinkNameSchema = t.String({ pattern: '^[a-zA-Z0-9._-]*$' })

export const TypedLinkSchemaAndFacetNameSchema = t.Object(
  {
    SchemaArn: t.Intersect([ArnSchema, t.Unknown()]),
    TypedLinkName: t.Intersect([TypedLinkNameSchema, t.Unknown()]),
  },
  {
    description:
      'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
  },
)

export const ObjectReferenceSchema = t.Object(
  { Selector: t.Optional(t.Intersect([SelectorObjectReferenceSchema, t.Unknown()])) },
  { description: 'The reference that identifies an object.' },
)

export const AttributeNameAndValueSchema = t.Object(
  {
    AttributeName: t.Intersect([AttributeNameSchema, t.Unknown()]),
    Value: t.Intersect([TypedAttributeValueSchema, t.Unknown()]),
  },
  { description: 'Identifies the attribute name and value for a typed link.' },
)

export const AttributeNameAndValueListSchema = t.Array(AttributeNameAndValueSchema)

export const TypedLinkSpecifierSchema = t.Object(
  {
    TypedLinkFacet: t.Intersect([TypedLinkSchemaAndFacetNameSchema, t.Unknown()]),
    SourceObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    TargetObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    IdentityAttributeValues: t.Intersect([AttributeNameAndValueListSchema, t.Unknown()]),
  },
  {
    description:
      'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
  },
)

export const AttachTypedLinkResponseSchema = t.Object({
  TypedLinkSpecifier: t.Optional(t.Intersect([TypedLinkSpecifierSchema, t.Unknown()])),
})

export const AttributeKeyAndValueListSchema = t.Array(AttributeKeyAndValueSchema)

export const NextTokenSchema = t.String()

export const BatchListObjectAttributesResponseSchema = t.Object(
  {
    Attributes: t.Optional(t.Intersect([AttributeKeyAndValueListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <a>ListObjectAttributes</a> response operation.' },
)

export const LinkNameToObjectIdentifierMapSchema = t.Record(t.String(), ObjectIdentifierSchema)

export const BatchListObjectChildrenResponseSchema = t.Object(
  {
    Children: t.Optional(t.Intersect([LinkNameToObjectIdentifierMapSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <a>ListObjectChildren</a> response operation.' },
)

export const SchemaFacetSchema = t.Object(
  {
    SchemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    FacetName: t.Optional(t.Intersect([FacetNameSchema, t.Unknown()])),
  },
  { description: 'A facet.' },
)

export const SchemaFacetListSchema = t.Array(SchemaFacetSchema)

export const BatchGetObjectInformationResponseSchema = t.Object(
  {
    SchemaFacets: t.Optional(t.Intersect([SchemaFacetListSchema, t.Unknown()])),
    ObjectIdentifier: t.Optional(t.Intersect([ObjectIdentifierSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <a>GetObjectInformation</a> response operation.' },
)

export const BatchGetObjectAttributesResponseSchema = t.Object(
  { Attributes: t.Optional(t.Intersect([AttributeKeyAndValueListSchema, t.Unknown()])) },
  { description: 'Represents the output of a <a>GetObjectAttributes</a> response operation.' },
)

export const IndexAttachmentSchema = t.Object(
  {
    IndexedAttributes: t.Optional(t.Intersect([AttributeKeyAndValueListSchema, t.Unknown()])),
    ObjectIdentifier: t.Optional(t.Intersect([ObjectIdentifierSchema, t.Unknown()])),
  },
  { description: 'Represents an index and an attached object.' },
)

export const IndexAttachmentListSchema = t.Array(IndexAttachmentSchema)

export const BatchListAttachedIndicesResponseSchema = t.Object(
  {
    IndexAttachments: t.Optional(t.Intersect([IndexAttachmentListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <a>ListAttachedIndices</a> response operation.' },
)

export const PathStringSchema = t.String()

export const ObjectIdentifierListSchema = t.Array(ObjectIdentifierSchema)

export const PathToObjectIdentifiersSchema = t.Object(
  {
    Path: t.Optional(t.Intersect([PathStringSchema, t.Unknown()])),
    ObjectIdentifiers: t.Optional(t.Intersect([ObjectIdentifierListSchema, t.Unknown()])),
  },
  {
    description:
      'Returns the path to the <code>ObjectIdentifiers</code> that is associated with the directory.',
  },
)

export const PathToObjectIdentifiersListSchema = t.Array(PathToObjectIdentifiersSchema)

export const BatchListObjectParentPathsResponseSchema = t.Object(
  {
    PathToObjectIdentifiersList: t.Optional(
      t.Intersect([PathToObjectIdentifiersListSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <a>ListObjectParentPaths</a> response operation.' },
)

export const BatchListObjectPoliciesResponseSchema = t.Object(
  {
    AttachedPolicyIds: t.Optional(t.Intersect([ObjectIdentifierListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <a>ListObjectPolicies</a> response operation.' },
)

export const BatchListPolicyAttachmentsResponseSchema = t.Object(
  {
    ObjectIdentifiers: t.Optional(t.Intersect([ObjectIdentifierListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <a>ListPolicyAttachments</a> response operation.' },
)

export const PolicyTypeSchema = t.String()

export const PolicyAttachmentSchema = t.Object(
  {
    PolicyId: t.Optional(t.Intersect([ObjectIdentifierSchema, t.Unknown()])),
    ObjectIdentifier: t.Optional(t.Intersect([ObjectIdentifierSchema, t.Unknown()])),
    PolicyType: t.Optional(t.Intersect([PolicyTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the <code>PolicyType</code>, <code>PolicyId</code>, and the <code>ObjectIdentifier</code> to which it is attached. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
  },
)

export const PolicyAttachmentListSchema = t.Array(PolicyAttachmentSchema)

export const PolicyToPathSchema = t.Object(
  {
    Path: t.Optional(t.Intersect([PathStringSchema, t.Unknown()])),
    Policies: t.Optional(t.Intersect([PolicyAttachmentListSchema, t.Unknown()])),
  },
  {
    description:
      'Used when a regular object exists in a <a>Directory</a> and you want to find all of the policies that are associated with that object and the parent to that object.',
  },
)

export const PolicyToPathListSchema = t.Array(PolicyToPathSchema)

export const BatchLookupPolicyResponseSchema = t.Object(
  {
    PolicyToPathList: t.Optional(t.Intersect([PolicyToPathListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <a>LookupPolicy</a> response operation.' },
)

export const BatchListIndexResponseSchema = t.Object(
  {
    IndexAttachments: t.Optional(t.Intersect([IndexAttachmentListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <a>ListIndex</a> response operation.' },
)

export const TypedLinkSpecifierListSchema = t.Array(TypedLinkSpecifierSchema)

export const BatchListOutgoingTypedLinksResponseSchema = t.Object(
  {
    TypedLinkSpecifiers: t.Optional(t.Intersect([TypedLinkSpecifierListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <a>ListOutgoingTypedLinks</a> response operation.' },
)

export const BatchListIncomingTypedLinksResponseSchema = t.Object(
  {
    LinkSpecifiers: t.Optional(t.Intersect([TypedLinkSpecifierListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <a>ListIncomingTypedLinks</a> response operation.' },
)

export const BatchGetLinkAttributesResponseSchema = t.Object(
  { Attributes: t.Optional(t.Intersect([AttributeKeyAndValueListSchema, t.Unknown()])) },
  { description: 'Represents the output of a <a>GetLinkAttributes</a> response operation.' },
)

export const LinkNameSchema = t.String({
  pattern: '[^\\/\\[\\]\\(\\):\\{\\}#@!?\\s\\\\;]+',
  minLength: 1,
  maxLength: 64,
})

export const ObjectIdentifierAndLinkNameTupleSchema = t.Object(
  {
    ObjectIdentifier: t.Optional(t.Intersect([ObjectIdentifierSchema, t.Unknown()])),
    LinkName: t.Optional(t.Intersect([LinkNameSchema, t.Unknown()])),
  },
  { description: 'A pair of ObjectIdentifier and LinkName.' },
)

export const ObjectIdentifierAndLinkNameListSchema = t.Array(ObjectIdentifierAndLinkNameTupleSchema)

export const BatchListObjectParentsResponseSchema = t.Object(
  {
    ParentLinks: t.Optional(t.Intersect([ObjectIdentifierAndLinkNameListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <a>ListObjectParents</a> response operation.' },
)

export const BatchReadSuccessfulResponseSchema = t.Object(
  {
    ListObjectAttributes: t.Optional(
      t.Intersect([BatchListObjectAttributesResponseSchema, t.Unknown()]),
    ),
    ListObjectChildren: t.Optional(
      t.Intersect([BatchListObjectChildrenResponseSchema, t.Unknown()]),
    ),
    GetObjectInformation: t.Optional(
      t.Intersect([BatchGetObjectInformationResponseSchema, t.Unknown()]),
    ),
    GetObjectAttributes: t.Optional(
      t.Intersect([BatchGetObjectAttributesResponseSchema, t.Unknown()]),
    ),
    ListAttachedIndices: t.Optional(
      t.Intersect([BatchListAttachedIndicesResponseSchema, t.Unknown()]),
    ),
    ListObjectParentPaths: t.Optional(
      t.Intersect([BatchListObjectParentPathsResponseSchema, t.Unknown()]),
    ),
    ListObjectPolicies: t.Optional(
      t.Intersect([BatchListObjectPoliciesResponseSchema, t.Unknown()]),
    ),
    ListPolicyAttachments: t.Optional(
      t.Intersect([BatchListPolicyAttachmentsResponseSchema, t.Unknown()]),
    ),
    LookupPolicy: t.Optional(t.Intersect([BatchLookupPolicyResponseSchema, t.Unknown()])),
    ListIndex: t.Optional(t.Intersect([BatchListIndexResponseSchema, t.Unknown()])),
    ListOutgoingTypedLinks: t.Optional(
      t.Intersect([BatchListOutgoingTypedLinksResponseSchema, t.Unknown()]),
    ),
    ListIncomingTypedLinks: t.Optional(
      t.Intersect([BatchListIncomingTypedLinksResponseSchema, t.Unknown()]),
    ),
    GetLinkAttributes: t.Optional(t.Intersect([BatchGetLinkAttributesResponseSchema, t.Unknown()])),
    ListObjectParents: t.Optional(t.Intersect([BatchListObjectParentsResponseSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>BatchRead</code> success response operation.' },
)

export const BatchReadExceptionTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ExceptionMessageSchema = t.String()

export const BatchReadExceptionSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([BatchReadExceptionTypeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([ExceptionMessageSchema, t.Unknown()])),
  },
  {
    description:
      'The batch read exception structure, which contains the exception type and message.',
  },
)

export const BatchReadOperationResponseSchema = t.Object(
  {
    SuccessfulResponse: t.Optional(t.Intersect([BatchReadSuccessfulResponseSchema, t.Unknown()])),
    ExceptionResponse: t.Optional(t.Intersect([BatchReadExceptionSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>BatchRead</code> response operation.' },
)

export const BatchReadOperationResponseListSchema = t.Array(BatchReadOperationResponseSchema)

export const BatchReadResponseSchema = t.Object({
  Responses: t.Optional(t.Intersect([BatchReadOperationResponseListSchema, t.Unknown()])),
})

export const NumberResultsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const BatchListObjectAttributesSchema = t.Object(
  {
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
    FacetFilter: t.Optional(t.Intersect([SchemaFacetSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <a>ListObjectAttributes</a> operation.' },
)

export const BatchListObjectChildrenSchema = t.Object(
  {
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <a>ListObjectChildren</a> operation.' },
)

export const BatchListAttachedIndicesSchema = t.Object(
  {
    TargetReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  {
    description:
      'Lists indices attached to an object inside a <a>BatchRead</a> operation. For more information, see <a>ListAttachedIndices</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export const BatchListObjectParentPathsSchema = t.Object(
  {
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  {
    description:
      'Retrieves all available parent paths for any object type such as node, leaf node, policy node, and index node objects inside a <a>BatchRead</a> operation. For more information, see <a>ListObjectParentPaths</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export const BatchGetObjectInformationSchema = t.Object(
  { ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]) },
  {
    description:
      'Retrieves metadata about an object inside a <a>BatchRead</a> operation. For more information, see <a>GetObjectInformation</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export const AttributeNameListSchema = t.Array(AttributeNameSchema)

export const BatchGetObjectAttributesSchema = t.Object(
  {
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    SchemaFacet: t.Intersect([SchemaFacetSchema, t.Unknown()]),
    AttributeNames: t.Intersect([AttributeNameListSchema, t.Unknown()]),
  },
  {
    description:
      'Retrieves attributes within a facet that are associated with an object inside an <a>BatchRead</a> operation. For more information, see <a>GetObjectAttributes</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export const BatchListObjectParentsSchema = t.Object(
  {
    ObjectReference: ObjectReferenceSchema,
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  {
    description:
      'Lists parent objects that are associated with a given object in pagination fashion.',
  },
)

export const BatchListObjectPoliciesSchema = t.Object(
  {
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  {
    description:
      'Returns policies attached to an object in pagination fashion inside a <a>BatchRead</a> operation. For more information, see <a>ListObjectPolicies</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export const BatchListPolicyAttachmentsSchema = t.Object(
  {
    PolicyReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  {
    description:
      'Returns all of the <code>ObjectIdentifiers</code> to which a given policy is attached inside a <a>BatchRead</a> operation. For more information, see <a>ListPolicyAttachments</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export const BatchLookupPolicySchema = t.Object(
  {
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  {
    description:
      'Lists all policies from the root of the Directory to the object specified inside a <a>BatchRead</a> operation. For more information, see <a>LookupPolicy</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export const RangeModeSchema = t.UnionEnum(
  ['FIRST', 'LAST', 'LAST_BEFORE_MISSING_VALUES', 'INCLUSIVE', 'EXCLUSIVE'],
  { default: undefined },
)

export const TypedAttributeValueRangeSchema = t.Object(
  {
    StartMode: t.Intersect([RangeModeSchema, t.Unknown()]),
    StartValue: t.Optional(t.Intersect([TypedAttributeValueSchema, t.Unknown()])),
    EndMode: t.Intersect([RangeModeSchema, t.Unknown()]),
    EndValue: t.Optional(t.Intersect([TypedAttributeValueSchema, t.Unknown()])),
  },
  {
    description:
      'A range of attribute values. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_range_filters.html">Range Filters</a>.',
  },
)

export const ObjectAttributeRangeSchema = t.Object(
  {
    AttributeKey: t.Optional(t.Intersect([AttributeKeySchema, t.Unknown()])),
    Range: t.Optional(t.Intersect([TypedAttributeValueRangeSchema, t.Unknown()])),
  },
  { description: 'A range of attributes.' },
)

export const ObjectAttributeRangeListSchema = t.Array(ObjectAttributeRangeSchema)

export const BatchListIndexSchema = t.Object(
  {
    RangesOnIndexedValues: t.Optional(t.Intersect([ObjectAttributeRangeListSchema, t.Unknown()])),
    IndexReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    description:
      'Lists objects attached to the specified index inside a <a>BatchRead</a> operation. For more information, see <a>ListIndex</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export const TypedLinkAttributeRangeSchema = t.Object(
  {
    AttributeName: t.Optional(t.Intersect([AttributeNameSchema, t.Unknown()])),
    Range: t.Intersect([TypedAttributeValueRangeSchema, t.Unknown()]),
  },
  { description: 'Identifies the range of attributes that are used by a specified filter.' },
)

export const TypedLinkAttributeRangeListSchema = t.Array(TypedLinkAttributeRangeSchema)

export const BatchListOutgoingTypedLinksSchema = t.Object(
  {
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    FilterAttributeRanges: t.Optional(
      t.Intersect([TypedLinkAttributeRangeListSchema, t.Unknown()]),
    ),
    FilterTypedLink: t.Optional(t.Intersect([TypedLinkSchemaAndFacetNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  {
    description:
      'Returns a paginated list of all the outgoing <a>TypedLinkSpecifier</a> information for an object inside a <a>BatchRead</a> operation. For more information, see <a>ListOutgoingTypedLinks</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export const BatchListIncomingTypedLinksSchema = t.Object(
  {
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    FilterAttributeRanges: t.Optional(
      t.Intersect([TypedLinkAttributeRangeListSchema, t.Unknown()]),
    ),
    FilterTypedLink: t.Optional(t.Intersect([TypedLinkSchemaAndFacetNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  {
    description:
      'Returns a paginated list of all the incoming <a>TypedLinkSpecifier</a> information for an object inside a <a>BatchRead</a> operation. For more information, see <a>ListIncomingTypedLinks</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export const BatchGetLinkAttributesSchema = t.Object(
  {
    TypedLinkSpecifier: t.Intersect([TypedLinkSpecifierSchema, t.Unknown()]),
    AttributeNames: t.Intersect([AttributeNameListSchema, t.Unknown()]),
  },
  {
    description:
      'Retrieves attributes that are associated with a typed link inside a <a>BatchRead</a> operation. For more information, see <a>GetLinkAttributes</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export const BatchReadOperationSchema = t.Object(
  {
    ListObjectAttributes: t.Optional(t.Intersect([BatchListObjectAttributesSchema, t.Unknown()])),
    ListObjectChildren: t.Optional(t.Intersect([BatchListObjectChildrenSchema, t.Unknown()])),
    ListAttachedIndices: t.Optional(t.Intersect([BatchListAttachedIndicesSchema, t.Unknown()])),
    ListObjectParentPaths: t.Optional(t.Intersect([BatchListObjectParentPathsSchema, t.Unknown()])),
    GetObjectInformation: t.Optional(t.Intersect([BatchGetObjectInformationSchema, t.Unknown()])),
    GetObjectAttributes: t.Optional(t.Intersect([BatchGetObjectAttributesSchema, t.Unknown()])),
    ListObjectParents: t.Optional(t.Intersect([BatchListObjectParentsSchema, t.Unknown()])),
    ListObjectPolicies: t.Optional(t.Intersect([BatchListObjectPoliciesSchema, t.Unknown()])),
    ListPolicyAttachments: t.Optional(t.Intersect([BatchListPolicyAttachmentsSchema, t.Unknown()])),
    LookupPolicy: t.Optional(t.Intersect([BatchLookupPolicySchema, t.Unknown()])),
    ListIndex: t.Optional(t.Intersect([BatchListIndexSchema, t.Unknown()])),
    ListOutgoingTypedLinks: t.Optional(
      t.Intersect([BatchListOutgoingTypedLinksSchema, t.Unknown()]),
    ),
    ListIncomingTypedLinks: t.Optional(
      t.Intersect([BatchListIncomingTypedLinksSchema, t.Unknown()]),
    ),
    GetLinkAttributes: t.Optional(t.Intersect([BatchGetLinkAttributesSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>BatchRead</code> operation.' },
)

export const BatchCreateObjectResponseSchema = t.Object(
  { ObjectIdentifier: t.Optional(t.Intersect([ObjectIdentifierSchema, t.Unknown()])) },
  { description: 'Represents the output of a <a>CreateObject</a> response operation.' },
)

export const BatchAttachObjectResponseSchema = t.Object(
  { attachedObjectIdentifier: t.Optional(t.Intersect([ObjectIdentifierSchema, t.Unknown()])) },
  { description: 'Represents the output batch <a>AttachObject</a> response operation.' },
)

export const BatchDetachObjectResponseSchema = t.Object(
  { detachedObjectIdentifier: t.Optional(t.Intersect([ObjectIdentifierSchema, t.Unknown()])) },
  { description: 'Represents the output of a <a>DetachObject</a> response operation.' },
)

export const BatchUpdateObjectAttributesResponseSchema = t.Object(
  { ObjectIdentifier: t.Optional(t.Intersect([ObjectIdentifierSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>BatchUpdate</code> response operation.' },
)

export const BatchDeleteObjectResponseSchema = t.Object(
  {},
  { description: 'Represents the output of a <a>DeleteObject</a> response operation.' },
)

export const BatchAddFacetToObjectResponseSchema = t.Object(
  {},
  { description: 'The result of a batch add facet to object operation.' },
)

export const BatchRemoveFacetFromObjectResponseSchema = t.Object(
  {},
  { description: 'An empty result that represents success.' },
)

export const BatchAttachPolicyResponseSchema = t.Object(
  {},
  { description: 'Represents the output of an <a>AttachPolicy</a> response operation.' },
)

export const BatchDetachPolicyResponseSchema = t.Object(
  {},
  { description: 'Represents the output of a <a>DetachPolicy</a> response operation.' },
)

export const BatchCreateIndexResponseSchema = t.Object(
  { ObjectIdentifier: t.Optional(t.Intersect([ObjectIdentifierSchema, t.Unknown()])) },
  { description: 'Represents the output of a <a>CreateIndex</a> response operation.' },
)

export const BatchAttachToIndexResponseSchema = t.Object(
  { AttachedObjectIdentifier: t.Optional(t.Intersect([ObjectIdentifierSchema, t.Unknown()])) },
  { description: 'Represents the output of a <a>AttachToIndex</a> response operation.' },
)

export const BatchDetachFromIndexResponseSchema = t.Object(
  { DetachedObjectIdentifier: t.Optional(t.Intersect([ObjectIdentifierSchema, t.Unknown()])) },
  { description: 'Represents the output of a <a>DetachFromIndex</a> response operation.' },
)

export const BatchAttachTypedLinkResponseSchema = t.Object(
  { TypedLinkSpecifier: t.Optional(t.Intersect([TypedLinkSpecifierSchema, t.Unknown()])) },
  { description: 'Represents the output of a <a>AttachTypedLink</a> response operation.' },
)

export const BatchDetachTypedLinkResponseSchema = t.Object(
  {},
  { description: 'Represents the output of a <a>DetachTypedLink</a> response operation.' },
)

export const BatchUpdateLinkAttributesResponseSchema = t.Object(
  {},
  { description: 'Represents the output of a <a>UpdateLinkAttributes</a> response operation.' },
)

export const BatchWriteOperationResponseSchema = t.Object(
  {
    CreateObject: t.Optional(t.Intersect([BatchCreateObjectResponseSchema, t.Unknown()])),
    AttachObject: t.Optional(t.Intersect([BatchAttachObjectResponseSchema, t.Unknown()])),
    DetachObject: t.Optional(t.Intersect([BatchDetachObjectResponseSchema, t.Unknown()])),
    UpdateObjectAttributes: t.Optional(
      t.Intersect([BatchUpdateObjectAttributesResponseSchema, t.Unknown()]),
    ),
    DeleteObject: t.Optional(t.Intersect([BatchDeleteObjectResponseSchema, t.Unknown()])),
    AddFacetToObject: t.Optional(t.Intersect([BatchAddFacetToObjectResponseSchema, t.Unknown()])),
    RemoveFacetFromObject: t.Optional(
      t.Intersect([BatchRemoveFacetFromObjectResponseSchema, t.Unknown()]),
    ),
    AttachPolicy: t.Optional(t.Intersect([BatchAttachPolicyResponseSchema, t.Unknown()])),
    DetachPolicy: t.Optional(t.Intersect([BatchDetachPolicyResponseSchema, t.Unknown()])),
    CreateIndex: t.Optional(t.Intersect([BatchCreateIndexResponseSchema, t.Unknown()])),
    AttachToIndex: t.Optional(t.Intersect([BatchAttachToIndexResponseSchema, t.Unknown()])),
    DetachFromIndex: t.Optional(t.Intersect([BatchDetachFromIndexResponseSchema, t.Unknown()])),
    AttachTypedLink: t.Optional(t.Intersect([BatchAttachTypedLinkResponseSchema, t.Unknown()])),
    DetachTypedLink: t.Optional(t.Intersect([BatchDetachTypedLinkResponseSchema, t.Unknown()])),
    UpdateLinkAttributes: t.Optional(
      t.Intersect([BatchUpdateLinkAttributesResponseSchema, t.Unknown()]),
    ),
  },
  { description: 'Represents the output of a <code>BatchWrite</code> response operation.' },
)

export const BatchWriteOperationResponseListSchema = t.Array(BatchWriteOperationResponseSchema)

export const BatchWriteResponseSchema = t.Object({
  Responses: t.Optional(t.Intersect([BatchWriteOperationResponseListSchema, t.Unknown()])),
})

export const BatchReferenceNameSchema = t.String()

export const BatchCreateObjectSchema = t.Object(
  {
    SchemaFacet: t.Intersect([SchemaFacetListSchema, t.Unknown()]),
    ObjectAttributeList: t.Intersect([AttributeKeyAndValueListSchema, t.Unknown()]),
    ParentReference: t.Optional(t.Intersect([ObjectReferenceSchema, t.Unknown()])),
    LinkName: t.Optional(t.Intersect([LinkNameSchema, t.Unknown()])),
    BatchReferenceName: t.Optional(t.Intersect([BatchReferenceNameSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <a>CreateObject</a> operation.' },
)

export const BatchAttachObjectSchema = t.Object(
  {
    ParentReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    ChildReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    LinkName: t.Intersect([LinkNameSchema, t.Unknown()]),
  },
  { description: 'Represents the output of an <a>AttachObject</a> operation.' },
)

export const BatchDetachObjectSchema = t.Object(
  {
    ParentReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    LinkName: t.Intersect([LinkNameSchema, t.Unknown()]),
    BatchReferenceName: t.Optional(t.Intersect([BatchReferenceNameSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <a>DetachObject</a> operation.' },
)

export const UpdateActionTypeSchema = t.UnionEnum(['CREATE_OR_UPDATE', 'DELETE'], {
  default: undefined,
})

export const ObjectAttributeActionSchema = t.Object(
  {
    ObjectAttributeActionType: t.Optional(t.Intersect([UpdateActionTypeSchema, t.Unknown()])),
    ObjectAttributeUpdateValue: t.Optional(t.Intersect([TypedAttributeValueSchema, t.Unknown()])),
  },
  { description: 'The action to take on the object attribute.' },
)

export const ObjectAttributeUpdateSchema = t.Object(
  {
    ObjectAttributeKey: t.Optional(t.Intersect([AttributeKeySchema, t.Unknown()])),
    ObjectAttributeAction: t.Optional(t.Intersect([ObjectAttributeActionSchema, t.Unknown()])),
  },
  { description: 'Structure that contains attribute update information.' },
)

export const ObjectAttributeUpdateListSchema = t.Array(ObjectAttributeUpdateSchema)

export const BatchUpdateObjectAttributesSchema = t.Object(
  {
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    AttributeUpdates: t.Intersect([ObjectAttributeUpdateListSchema, t.Unknown()]),
  },
  { description: 'Represents the output of a <code>BatchUpdate</code> operation. ' },
)

export const BatchDeleteObjectSchema = t.Object(
  { ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]) },
  { description: 'Represents the output of a <a>DeleteObject</a> operation.' },
)

export const BatchAddFacetToObjectSchema = t.Object(
  {
    SchemaFacet: t.Intersect([SchemaFacetSchema, t.Unknown()]),
    ObjectAttributeList: t.Intersect([AttributeKeyAndValueListSchema, t.Unknown()]),
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
  },
  { description: 'Represents the output of a batch add facet to object operation.' },
)

export const BatchRemoveFacetFromObjectSchema = t.Object(
  {
    SchemaFacet: t.Intersect([SchemaFacetSchema, t.Unknown()]),
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
  },
  { description: 'A batch operation to remove a facet from an object.' },
)

export const BatchAttachPolicySchema = t.Object(
  {
    PolicyReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
  },
  {
    description:
      'Attaches a policy object to a regular object inside a <a>BatchRead</a> operation. For more information, see <a>AttachPolicy</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export const BatchDetachPolicySchema = t.Object(
  {
    PolicyReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
  },
  {
    description:
      'Detaches the specified policy from the specified directory inside a <a>BatchWrite</a> operation. For more information, see <a>DetachPolicy</a> and <a>BatchWriteRequest$Operations</a>.',
  },
)

export const AttributeKeyListSchema = t.Array(AttributeKeySchema)

export const BoolSchema = t.Boolean()

export const BatchCreateIndexSchema = t.Object(
  {
    OrderedIndexedAttributeList: t.Intersect([AttributeKeyListSchema, t.Unknown()]),
    IsUnique: t.Intersect([BoolSchema, t.Unknown()]),
    ParentReference: t.Optional(t.Intersect([ObjectReferenceSchema, t.Unknown()])),
    LinkName: t.Optional(t.Intersect([LinkNameSchema, t.Unknown()])),
    BatchReferenceName: t.Optional(t.Intersect([BatchReferenceNameSchema, t.Unknown()])),
  },
  {
    description:
      'Creates an index object inside of a <a>BatchRead</a> operation. For more information, see <a>CreateIndex</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export const BatchAttachToIndexSchema = t.Object(
  {
    IndexReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    TargetReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
  },
  {
    description:
      'Attaches the specified object to the specified index inside a <a>BatchRead</a> operation. For more information, see <a>AttachToIndex</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export const BatchDetachFromIndexSchema = t.Object(
  {
    IndexReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    TargetReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
  },
  {
    description:
      'Detaches the specified object from the specified index inside a <a>BatchRead</a> operation. For more information, see <a>DetachFromIndex</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export const BatchAttachTypedLinkSchema = t.Object(
  {
    SourceObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    TargetObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    TypedLinkFacet: t.Intersect([TypedLinkSchemaAndFacetNameSchema, t.Unknown()]),
    Attributes: t.Intersect([AttributeNameAndValueListSchema, t.Unknown()]),
  },
  {
    description:
      'Attaches a typed link to a specified source and target object inside a <a>BatchRead</a> operation. For more information, see <a>AttachTypedLink</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export const BatchDetachTypedLinkSchema = t.Object(
  { TypedLinkSpecifier: t.Intersect([TypedLinkSpecifierSchema, t.Unknown()]) },
  {
    description:
      'Detaches a typed link from a specified source and target object inside a <a>BatchRead</a> operation. For more information, see <a>DetachTypedLink</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export const LinkAttributeActionSchema = t.Object(
  {
    AttributeActionType: t.Optional(t.Intersect([UpdateActionTypeSchema, t.Unknown()])),
    AttributeUpdateValue: t.Optional(t.Intersect([TypedAttributeValueSchema, t.Unknown()])),
  },
  {
    description:
      'The action to take on a typed link attribute value. Updates are only supported for attributes which don’t contribute to link identity.',
  },
)

export const LinkAttributeUpdateSchema = t.Object(
  {
    AttributeKey: t.Optional(t.Intersect([AttributeKeySchema, t.Unknown()])),
    AttributeAction: t.Optional(t.Intersect([LinkAttributeActionSchema, t.Unknown()])),
  },
  { description: 'Structure that contains attribute update information.' },
)

export const LinkAttributeUpdateListSchema = t.Array(LinkAttributeUpdateSchema)

export const BatchUpdateLinkAttributesSchema = t.Object(
  {
    TypedLinkSpecifier: t.Intersect([TypedLinkSpecifierSchema, t.Unknown()]),
    AttributeUpdates: t.Intersect([LinkAttributeUpdateListSchema, t.Unknown()]),
  },
  {
    description:
      'Updates a given typed link’s attributes inside a <a>BatchRead</a> operation. Attributes to be updated must not contribute to the typed link’s identity, as defined by its <code>IdentityAttributeOrder</code>. For more information, see <a>UpdateLinkAttributes</a> and <a>BatchReadRequest$Operations</a>.',
  },
)

export const BatchWriteOperationSchema = t.Object(
  {
    CreateObject: t.Optional(t.Intersect([BatchCreateObjectSchema, t.Unknown()])),
    AttachObject: t.Optional(t.Intersect([BatchAttachObjectSchema, t.Unknown()])),
    DetachObject: t.Optional(t.Intersect([BatchDetachObjectSchema, t.Unknown()])),
    UpdateObjectAttributes: t.Optional(
      t.Intersect([BatchUpdateObjectAttributesSchema, t.Unknown()]),
    ),
    DeleteObject: t.Optional(t.Intersect([BatchDeleteObjectSchema, t.Unknown()])),
    AddFacetToObject: t.Optional(t.Intersect([BatchAddFacetToObjectSchema, t.Unknown()])),
    RemoveFacetFromObject: t.Optional(t.Intersect([BatchRemoveFacetFromObjectSchema, t.Unknown()])),
    AttachPolicy: t.Optional(t.Intersect([BatchAttachPolicySchema, t.Unknown()])),
    DetachPolicy: t.Optional(t.Intersect([BatchDetachPolicySchema, t.Unknown()])),
    CreateIndex: t.Optional(t.Intersect([BatchCreateIndexSchema, t.Unknown()])),
    AttachToIndex: t.Optional(t.Intersect([BatchAttachToIndexSchema, t.Unknown()])),
    DetachFromIndex: t.Optional(t.Intersect([BatchDetachFromIndexSchema, t.Unknown()])),
    AttachTypedLink: t.Optional(t.Intersect([BatchAttachTypedLinkSchema, t.Unknown()])),
    DetachTypedLink: t.Optional(t.Intersect([BatchDetachTypedLinkSchema, t.Unknown()])),
    UpdateLinkAttributes: t.Optional(t.Intersect([BatchUpdateLinkAttributesSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>BatchWrite</code> operation. ' },
)

export const BatchWriteExceptionSchema = t.Unknown()

export const DirectoryArnSchema = t.String()

export const DirectoryNameSchema = t.String({
  pattern: '^[a-zA-Z0-9._-]*$',
  minLength: 1,
  maxLength: 64,
})

export const CreateDirectoryResponseSchema = t.Object({
  DirectoryArn: t.Intersect([DirectoryArnSchema, t.Unknown()]),
  Name: t.Intersect([DirectoryNameSchema, t.Unknown()]),
  ObjectIdentifier: t.Intersect([ObjectIdentifierSchema, t.Unknown()]),
  AppliedSchemaArn: t.Intersect([ArnSchema, t.Unknown()]),
})

export const DirectoryAlreadyExistsExceptionSchema = t.Unknown()

export const CreateFacetResponseSchema = t.Object({})

export const FacetAttributeTypeSchema = t.UnionEnum(
  ['STRING', 'BINARY', 'BOOLEAN', 'NUMBER', 'DATETIME', 'VARIANT'],
  { default: undefined },
)

export const RuleTypeSchema = t.UnionEnum(
  ['BINARY_LENGTH', 'NUMBER_COMPARISON', 'STRING_FROM_SET', 'STRING_LENGTH'],
  { default: undefined },
)

export const RuleParameterValueSchema = t.String()

export const RuleParameterMapSchema = t.Record(t.String(), RuleParameterValueSchema)

export const RuleSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([RuleTypeSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([RuleParameterMapSchema, t.Unknown()])),
  },
  {
    description:
      'Contains an Amazon Resource Name (ARN) and parameters that are associated with the rule.',
  },
)

export const RuleMapSchema = t.Record(t.String(), RuleSchema)

export const FacetAttributeDefinitionSchema = t.Object(
  {
    Type: t.Intersect([FacetAttributeTypeSchema, t.Unknown()]),
    DefaultValue: t.Optional(t.Intersect([TypedAttributeValueSchema, t.Unknown()])),
    IsImmutable: t.Optional(t.Intersect([BoolSchema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([RuleMapSchema, t.Unknown()])),
  },
  {
    description:
      'A facet attribute definition. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
  },
)

export const FacetAttributeReferenceSchema = t.Object(
  {
    TargetFacetName: t.Intersect([FacetNameSchema, t.Unknown()]),
    TargetAttributeName: t.Intersect([AttributeNameSchema, t.Unknown()]),
  },
  {
    description:
      'The facet attribute reference that specifies the attribute definition that contains the attribute facet name and attribute name.',
  },
)

export const RequiredAttributeBehaviorSchema = t.UnionEnum(['REQUIRED_ALWAYS', 'NOT_REQUIRED'], {
  default: undefined,
})

export const FacetAttributeSchema = t.Object(
  {
    Name: t.Intersect([AttributeNameSchema, t.Unknown()]),
    AttributeDefinition: t.Optional(t.Intersect([FacetAttributeDefinitionSchema, t.Unknown()])),
    AttributeReference: t.Optional(t.Intersect([FacetAttributeReferenceSchema, t.Unknown()])),
    RequiredBehavior: t.Optional(t.Intersect([RequiredAttributeBehaviorSchema, t.Unknown()])),
  },
  { description: 'An attribute that is associated with the <a>Facet</a>.' },
)

export const FacetAlreadyExistsExceptionSchema = t.Unknown()

export const InvalidRuleExceptionSchema = t.Unknown()

export const CreateIndexResponseSchema = t.Object({
  ObjectIdentifier: t.Optional(t.Intersect([ObjectIdentifierSchema, t.Unknown()])),
})

export const UnsupportedIndexTypeExceptionSchema = t.Unknown()

export const CreateObjectResponseSchema = t.Object({
  ObjectIdentifier: t.Optional(t.Intersect([ObjectIdentifierSchema, t.Unknown()])),
})

export const CreateSchemaResponseSchema = t.Object({
  SchemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const CreateTypedLinkFacetResponseSchema = t.Object({})

export const TypedLinkAttributeDefinitionSchema = t.Object(
  {
    Name: t.Intersect([AttributeNameSchema, t.Unknown()]),
    Type: t.Intersect([FacetAttributeTypeSchema, t.Unknown()]),
    DefaultValue: t.Optional(t.Intersect([TypedAttributeValueSchema, t.Unknown()])),
    IsImmutable: t.Optional(t.Intersect([BoolSchema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([RuleMapSchema, t.Unknown()])),
    RequiredBehavior: t.Intersect([RequiredAttributeBehaviorSchema, t.Unknown()]),
  },
  { description: 'A typed link attribute definition.' },
)

export const TypedLinkAttributeDefinitionListSchema = t.Array(TypedLinkAttributeDefinitionSchema)

export const DeleteDirectoryResponseSchema = t.Object({
  DirectoryArn: t.Intersect([ArnSchema, t.Unknown()]),
})

export const DirectoryNotDisabledExceptionSchema = t.Unknown()

export const DirectoryDeletedExceptionSchema = t.Unknown()

export const DeleteFacetResponseSchema = t.Object({})

export const FacetNotFoundExceptionSchema = t.Unknown()

export const FacetInUseExceptionSchema = t.Unknown()

export const DeleteObjectResponseSchema = t.Object({})

export const ObjectNotDetachedExceptionSchema = t.Unknown()

export const DeleteSchemaResponseSchema = t.Object({
  SchemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const StillContainsLinksExceptionSchema = t.Unknown()

export const DeleteTypedLinkFacetResponseSchema = t.Object({})

export const DetachFromIndexResponseSchema = t.Object({
  DetachedObjectIdentifier: t.Optional(t.Intersect([ObjectIdentifierSchema, t.Unknown()])),
})

export const ObjectAlreadyDetachedExceptionSchema = t.Unknown()

export const DetachObjectResponseSchema = t.Object({
  DetachedObjectIdentifier: t.Optional(t.Intersect([ObjectIdentifierSchema, t.Unknown()])),
})

export const NotNodeExceptionSchema = t.Unknown()

export const DetachPolicyResponseSchema = t.Object({})

export const DisableDirectoryResponseSchema = t.Object({
  DirectoryArn: t.Intersect([ArnSchema, t.Unknown()]),
})

export const EnableDirectoryResponseSchema = t.Object({
  DirectoryArn: t.Intersect([ArnSchema, t.Unknown()]),
})

export const GetAppliedSchemaVersionResponseSchema = t.Object({
  AppliedSchemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const DirectoryStateSchema = t.UnionEnum(['ENABLED', 'DISABLED', 'DELETED'], {
  default: undefined,
})

export const DateSchema = t.Date()

export const DirectorySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([DirectoryNameSchema, t.Unknown()])),
    DirectoryArn: t.Optional(t.Intersect([DirectoryArnSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([DirectoryStateSchema, t.Unknown()])),
    CreationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Directory structure that includes the directory name and directory ARN.' },
)

export const GetDirectoryResponseSchema = t.Object({
  Directory: t.Intersect([DirectorySchema, t.Unknown()]),
})

export const ObjectTypeSchema = t.UnionEnum(['NODE', 'LEAF_NODE', 'POLICY', 'INDEX'], {
  default: undefined,
})

export const FacetStyleSchema = t.UnionEnum(['STATIC', 'DYNAMIC'], { default: undefined })

export const FacetSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([FacetNameSchema, t.Unknown()])),
    ObjectType: t.Optional(t.Intersect([ObjectTypeSchema, t.Unknown()])),
    FacetStyle: t.Optional(t.Intersect([FacetStyleSchema, t.Unknown()])),
  },
  {
    description:
      'A structure that contains <code>Name</code>, <code>ARN</code>, <code>Attributes</code>, <code> <a>Rule</a>s</code>, and <code>ObjectTypes</code>. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_whatarefacets.html">Facets</a> for more information.',
  },
)

export const GetFacetResponseSchema = t.Object({
  Facet: t.Optional(t.Intersect([FacetSchema, t.Unknown()])),
})

export const GetLinkAttributesResponseSchema = t.Object({
  Attributes: t.Optional(t.Intersect([AttributeKeyAndValueListSchema, t.Unknown()])),
})

export const GetObjectAttributesResponseSchema = t.Object({
  Attributes: t.Optional(t.Intersect([AttributeKeyAndValueListSchema, t.Unknown()])),
})

export const GetObjectInformationResponseSchema = t.Object({
  SchemaFacets: t.Optional(t.Intersect([SchemaFacetListSchema, t.Unknown()])),
  ObjectIdentifier: t.Optional(t.Intersect([ObjectIdentifierSchema, t.Unknown()])),
})

export const SchemaNameSchema = t.String({
  pattern: '^[a-zA-Z0-9._-]*$',
  minLength: 1,
  maxLength: 32,
})

export const SchemaJsonDocumentSchema = t.String()

export const GetSchemaAsJsonResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([SchemaNameSchema, t.Unknown()])),
  Document: t.Optional(t.Intersect([SchemaJsonDocumentSchema, t.Unknown()])),
})

export const GetTypedLinkFacetInformationResponseSchema = t.Object({
  IdentityAttributeOrder: t.Optional(t.Intersect([AttributeNameListSchema, t.Unknown()])),
})

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const ArnsSchema = t.Array(ArnSchema)

export const ListAppliedSchemaArnsResponseSchema = t.Object({
  SchemaArns: t.Optional(t.Intersect([ArnsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListAttachedIndicesResponseSchema = t.Object({
  IndexAttachments: t.Optional(t.Intersect([IndexAttachmentListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListDevelopmentSchemaArnsResponseSchema = t.Object({
  SchemaArns: t.Optional(t.Intersect([ArnsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DirectoryListSchema = t.Array(DirectorySchema)

export const ListDirectoriesResponseSchema = t.Object({
  Directories: t.Intersect([DirectoryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const FacetAttributeListSchema = t.Array(FacetAttributeSchema)

export const ListFacetAttributesResponseSchema = t.Object({
  Attributes: t.Optional(t.Intersect([FacetAttributeListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const FacetNameListSchema = t.Array(FacetNameSchema)

export const ListFacetNamesResponseSchema = t.Object({
  FacetNames: t.Optional(t.Intersect([FacetNameListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListIncomingTypedLinksResponseSchema = t.Object({
  LinkSpecifiers: t.Optional(t.Intersect([TypedLinkSpecifierListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListIndexResponseSchema = t.Object({
  IndexAttachments: t.Optional(t.Intersect([IndexAttachmentListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListManagedSchemaArnsResponseSchema = t.Object({
  SchemaArns: t.Optional(t.Intersect([ArnsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListObjectAttributesResponseSchema = t.Object({
  Attributes: t.Optional(t.Intersect([AttributeKeyAndValueListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListObjectChildrenResponseSchema = t.Object({
  Children: t.Optional(t.Intersect([LinkNameToObjectIdentifierMapSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListObjectParentPathsResponseSchema = t.Object({
  PathToObjectIdentifiersList: t.Optional(
    t.Intersect([PathToObjectIdentifiersListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ObjectIdentifierToLinkNameMapSchema = t.Record(t.String(), LinkNameSchema)

export const ListObjectParentsResponseSchema = t.Object({
  Parents: t.Optional(t.Intersect([ObjectIdentifierToLinkNameMapSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  ParentLinks: t.Optional(t.Intersect([ObjectIdentifierAndLinkNameListSchema, t.Unknown()])),
})

export const CannotListParentOfRootExceptionSchema = t.Unknown()

export const ListObjectPoliciesResponseSchema = t.Object({
  AttachedPolicyIds: t.Optional(t.Intersect([ObjectIdentifierListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListOutgoingTypedLinksResponseSchema = t.Object({
  TypedLinkSpecifiers: t.Optional(t.Intersect([TypedLinkSpecifierListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListPolicyAttachmentsResponseSchema = t.Object({
  ObjectIdentifiers: t.Optional(t.Intersect([ObjectIdentifierListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListPublishedSchemaArnsResponseSchema = t.Object({
  SchemaArns: t.Optional(t.Intersect([ArnsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TagKeySchema = t.String()

export const TagValueSchema = t.String()

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  { description: 'The tag structure that contains a tag key and value.' },
)

export const TagListSchema = t.Array(TagSchema)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const InvalidTaggingRequestExceptionSchema = t.Unknown()

export const ListTypedLinkFacetAttributesResponseSchema = t.Object({
  Attributes: t.Optional(t.Intersect([TypedLinkAttributeDefinitionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TypedLinkNameListSchema = t.Array(TypedLinkNameSchema)

export const ListTypedLinkFacetNamesResponseSchema = t.Object({
  FacetNames: t.Optional(t.Intersect([TypedLinkNameListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const LookupPolicyResponseSchema = t.Object({
  PolicyToPathList: t.Optional(t.Intersect([PolicyToPathListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const PublishSchemaResponseSchema = t.Object({
  PublishedSchemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const SchemaAlreadyPublishedExceptionSchema = t.Unknown()

export const PutSchemaFromJsonResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const InvalidSchemaDocExceptionSchema = t.Unknown()

export const RemoveFacetFromObjectResponseSchema = t.Object({})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const UpdateFacetResponseSchema = t.Object({})

export const FacetAttributeUpdateSchema = t.Object(
  {
    Attribute: t.Optional(t.Intersect([FacetAttributeSchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([UpdateActionTypeSchema, t.Unknown()])),
  },
  { description: 'A structure that contains information used to update an attribute.' },
)

export const InvalidFacetUpdateExceptionSchema = t.Unknown()

export const UpdateLinkAttributesResponseSchema = t.Object({})

export const UpdateObjectAttributesResponseSchema = t.Object({
  ObjectIdentifier: t.Optional(t.Intersect([ObjectIdentifierSchema, t.Unknown()])),
})

export const UpdateSchemaResponseSchema = t.Object({
  SchemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const UpdateTypedLinkFacetResponseSchema = t.Object({})

export const TypedLinkFacetAttributeUpdateSchema = t.Object(
  {
    Attribute: t.Intersect([TypedLinkAttributeDefinitionSchema, t.Unknown()]),
    Action: t.Intersect([UpdateActionTypeSchema, t.Unknown()]),
  },
  { description: 'A typed link facet attribute update.' },
)

export const UpgradeAppliedSchemaResponseSchema = t.Object({
  UpgradedSchemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  DirectoryArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const IncompatibleSchemaExceptionSchema = t.Unknown()

export const UpgradePublishedSchemaResponseSchema = t.Object({
  UpgradedSchemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const AddFacetToObjectRequestSchema = t.Object(
  {
    SchemaFacet: t.Intersect([SchemaFacetSchema, t.Unknown()]),
    ObjectAttributeList: t.Optional(t.Intersect([AttributeKeyAndValueListSchema, t.Unknown()])),
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
  },
  { title: 'AddFacetToObjectRequest' },
)

export const ApplySchemaRequestSchema = t.Object(
  { PublishedSchemaArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'ApplySchemaRequest' },
)

export const AttachObjectRequestSchema = t.Object(
  {
    ParentReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    ChildReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    LinkName: t.Intersect([LinkNameSchema, t.Unknown()]),
  },
  { title: 'AttachObjectRequest' },
)

export const AttachPolicyRequestSchema = t.Object(
  {
    PolicyReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
  },
  { title: 'AttachPolicyRequest' },
)

export const AttachToIndexRequestSchema = t.Object(
  {
    IndexReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    TargetReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
  },
  { title: 'AttachToIndexRequest' },
)

export const AttachTypedLinkRequestSchema = t.Object(
  {
    SourceObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    TargetObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    TypedLinkFacet: t.Intersect([TypedLinkSchemaAndFacetNameSchema, t.Unknown()]),
    Attributes: t.Intersect([AttributeNameAndValueListSchema, t.Unknown()]),
  },
  { title: 'AttachTypedLinkRequest' },
)

export const BatchReadOperationListSchema = t.Array(BatchReadOperationSchema)

export const ConsistencyLevelSchema = t.UnionEnum(['SERIALIZABLE', 'EVENTUAL'], {
  default: undefined,
})

export const BatchReadRequestSchema = t.Object(
  { Operations: t.Intersect([BatchReadOperationListSchema, t.Unknown()]) },
  { title: 'BatchReadRequest' },
)

export const BatchWriteOperationListSchema = t.Array(BatchWriteOperationSchema)

export const BatchWriteRequestSchema = t.Object(
  { Operations: t.Intersect([BatchWriteOperationListSchema, t.Unknown()]) },
  { title: 'BatchWriteRequest' },
)

export const CreateDirectoryRequestSchema = t.Object(
  { Name: t.Intersect([DirectoryNameSchema, t.Unknown()]) },
  { title: 'CreateDirectoryRequest' },
)

export const CreateFacetRequestSchema = t.Object(
  {
    Name: t.Intersect([FacetNameSchema, t.Unknown()]),
    Attributes: t.Optional(t.Intersect([FacetAttributeListSchema, t.Unknown()])),
    ObjectType: t.Optional(t.Intersect([ObjectTypeSchema, t.Unknown()])),
    FacetStyle: t.Optional(t.Intersect([FacetStyleSchema, t.Unknown()])),
  },
  { title: 'CreateFacetRequest' },
)

export const CreateIndexRequestSchema = t.Object(
  {
    OrderedIndexedAttributeList: t.Intersect([AttributeKeyListSchema, t.Unknown()]),
    IsUnique: t.Intersect([BoolSchema, t.Unknown()]),
    ParentReference: t.Optional(t.Intersect([ObjectReferenceSchema, t.Unknown()])),
    LinkName: t.Optional(t.Intersect([LinkNameSchema, t.Unknown()])),
  },
  { title: 'CreateIndexRequest' },
)

export const CreateObjectRequestSchema = t.Object(
  {
    SchemaFacets: t.Intersect([SchemaFacetListSchema, t.Unknown()]),
    ObjectAttributeList: t.Optional(t.Intersect([AttributeKeyAndValueListSchema, t.Unknown()])),
    ParentReference: t.Optional(t.Intersect([ObjectReferenceSchema, t.Unknown()])),
    LinkName: t.Optional(t.Intersect([LinkNameSchema, t.Unknown()])),
  },
  { title: 'CreateObjectRequest' },
)

export const CreateSchemaRequestSchema = t.Object(
  { Name: t.Intersect([SchemaNameSchema, t.Unknown()]) },
  { title: 'CreateSchemaRequest' },
)

export const TypedLinkFacetSchema = t.Object(
  {
    Name: t.Intersect([TypedLinkNameSchema, t.Unknown()]),
    Attributes: t.Intersect([TypedLinkAttributeDefinitionListSchema, t.Unknown()]),
    IdentityAttributeOrder: t.Intersect([AttributeNameListSchema, t.Unknown()]),
  },
  {
    description:
      'Defines the typed links structure and its attributes. To create a typed link facet, use the <a>CreateTypedLinkFacet</a> API.',
  },
)

export const CreateTypedLinkFacetRequestSchema = t.Object(
  { Facet: t.Intersect([TypedLinkFacetSchema, t.Unknown()]) },
  { title: 'CreateTypedLinkFacetRequest' },
)

export const DeleteDirectoryRequestSchema = t.Object({}, { title: 'DeleteDirectoryRequest' })

export const DeleteFacetRequestSchema = t.Object(
  { Name: t.Intersect([FacetNameSchema, t.Unknown()]) },
  { title: 'DeleteFacetRequest' },
)

export const DeleteObjectRequestSchema = t.Object(
  { ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]) },
  { title: 'DeleteObjectRequest' },
)

export const DeleteSchemaRequestSchema = t.Object({}, { title: 'DeleteSchemaRequest' })

export const DeleteTypedLinkFacetRequestSchema = t.Object(
  { Name: t.Intersect([TypedLinkNameSchema, t.Unknown()]) },
  { title: 'DeleteTypedLinkFacetRequest' },
)

export const DetachFromIndexRequestSchema = t.Object(
  {
    IndexReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    TargetReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
  },
  { title: 'DetachFromIndexRequest' },
)

export const DetachObjectRequestSchema = t.Object(
  {
    ParentReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    LinkName: t.Intersect([LinkNameSchema, t.Unknown()]),
  },
  { title: 'DetachObjectRequest' },
)

export const DetachPolicyRequestSchema = t.Object(
  {
    PolicyReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
  },
  { title: 'DetachPolicyRequest' },
)

export const DetachTypedLinkRequestSchema = t.Object(
  { TypedLinkSpecifier: t.Intersect([TypedLinkSpecifierSchema, t.Unknown()]) },
  { title: 'DetachTypedLinkRequest' },
)

export const DisableDirectoryRequestSchema = t.Object({}, { title: 'DisableDirectoryRequest' })

export const EnableDirectoryRequestSchema = t.Object({}, { title: 'EnableDirectoryRequest' })

export const FacetAttributeUpdateListSchema = t.Array(FacetAttributeUpdateSchema)

export const GetAppliedSchemaVersionRequestSchema = t.Object(
  { SchemaArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'GetAppliedSchemaVersionRequest' },
)

export const GetDirectoryRequestSchema = t.Object({}, { title: 'GetDirectoryRequest' })

export const GetFacetRequestSchema = t.Object(
  { Name: t.Intersect([FacetNameSchema, t.Unknown()]) },
  { title: 'GetFacetRequest' },
)

export const GetLinkAttributesRequestSchema = t.Object(
  {
    TypedLinkSpecifier: t.Intersect([TypedLinkSpecifierSchema, t.Unknown()]),
    AttributeNames: t.Intersect([AttributeNameListSchema, t.Unknown()]),
    ConsistencyLevel: t.Optional(t.Intersect([ConsistencyLevelSchema, t.Unknown()])),
  },
  { title: 'GetLinkAttributesRequest' },
)

export const GetObjectAttributesRequestSchema = t.Object(
  {
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    SchemaFacet: t.Intersect([SchemaFacetSchema, t.Unknown()]),
    AttributeNames: t.Intersect([AttributeNameListSchema, t.Unknown()]),
  },
  { title: 'GetObjectAttributesRequest' },
)

export const GetObjectInformationRequestSchema = t.Object(
  { ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]) },
  { title: 'GetObjectInformationRequest' },
)

export const GetSchemaAsJsonRequestSchema = t.Object({}, { title: 'GetSchemaAsJsonRequest' })

export const GetTypedLinkFacetInformationRequestSchema = t.Object(
  { Name: t.Intersect([TypedLinkNameSchema, t.Unknown()]) },
  { title: 'GetTypedLinkFacetInformationRequest' },
)

export const ListAppliedSchemaArnsRequestSchema = t.Object(
  {
    DirectoryArn: t.Intersect([ArnSchema, t.Unknown()]),
    SchemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  { title: 'ListAppliedSchemaArnsRequest' },
)

export const ListAttachedIndicesRequestSchema = t.Object(
  {
    TargetReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  { title: 'ListAttachedIndicesRequest' },
)

export const ListDevelopmentSchemaArnsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  { title: 'ListDevelopmentSchemaArnsRequest' },
)

export const ListDirectoriesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([DirectoryStateSchema, t.Unknown()])),
  },
  { title: 'ListDirectoriesRequest' },
)

export const ListFacetAttributesRequestSchema = t.Object(
  {
    Name: t.Intersect([FacetNameSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  { title: 'ListFacetAttributesRequest' },
)

export const ListFacetNamesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  { title: 'ListFacetNamesRequest' },
)

export const ListIncomingTypedLinksRequestSchema = t.Object(
  {
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    FilterAttributeRanges: t.Optional(
      t.Intersect([TypedLinkAttributeRangeListSchema, t.Unknown()]),
    ),
    FilterTypedLink: t.Optional(t.Intersect([TypedLinkSchemaAndFacetNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
    ConsistencyLevel: t.Optional(t.Intersect([ConsistencyLevelSchema, t.Unknown()])),
  },
  { title: 'ListIncomingTypedLinksRequest' },
)

export const ListIndexRequestSchema = t.Object(
  {
    RangesOnIndexedValues: t.Optional(t.Intersect([ObjectAttributeRangeListSchema, t.Unknown()])),
    IndexReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListIndexRequest' },
)

export const ListManagedSchemaArnsRequestSchema = t.Object(
  {
    SchemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  { title: 'ListManagedSchemaArnsRequest' },
)

export const ListObjectAttributesRequestSchema = t.Object(
  {
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
    FacetFilter: t.Optional(t.Intersect([SchemaFacetSchema, t.Unknown()])),
  },
  { title: 'ListObjectAttributesRequest' },
)

export const ListObjectChildrenRequestSchema = t.Object(
  {
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  { title: 'ListObjectChildrenRequest' },
)

export const ListObjectParentPathsRequestSchema = t.Object(
  {
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  { title: 'ListObjectParentPathsRequest' },
)

export const ListObjectParentsRequestSchema = t.Object(
  {
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
    IncludeAllLinksToEachParent: t.Optional(t.Intersect([BoolSchema, t.Unknown()])),
  },
  { title: 'ListObjectParentsRequest' },
)

export const ListObjectPoliciesRequestSchema = t.Object(
  {
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  { title: 'ListObjectPoliciesRequest' },
)

export const ListOutgoingTypedLinksRequestSchema = t.Object(
  {
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    FilterAttributeRanges: t.Optional(
      t.Intersect([TypedLinkAttributeRangeListSchema, t.Unknown()]),
    ),
    FilterTypedLink: t.Optional(t.Intersect([TypedLinkSchemaAndFacetNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
    ConsistencyLevel: t.Optional(t.Intersect([ConsistencyLevelSchema, t.Unknown()])),
  },
  { title: 'ListOutgoingTypedLinksRequest' },
)

export const ListPolicyAttachmentsRequestSchema = t.Object(
  {
    PolicyReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  { title: 'ListPolicyAttachmentsRequest' },
)

export const ListPublishedSchemaArnsRequestSchema = t.Object(
  {
    SchemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  { title: 'ListPublishedSchemaArnsRequest' },
)

export const TagsNumberResultsSchema = t.Integer({ minimum: 50, maximum: 9007199254740991 })

export const ListTagsForResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([TagsNumberResultsSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceRequest' },
)

export const ListTypedLinkFacetAttributesRequestSchema = t.Object(
  {
    Name: t.Intersect([TypedLinkNameSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  { title: 'ListTypedLinkFacetAttributesRequest' },
)

export const ListTypedLinkFacetNamesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  { title: 'ListTypedLinkFacetNamesRequest' },
)

export const LookupPolicyRequestSchema = t.Object(
  {
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([NumberResultsSchema, t.Unknown()])),
  },
  { title: 'LookupPolicyRequest' },
)

export const VersionSchema = t.String({ pattern: '^[a-zA-Z0-9._-]*$', minLength: 1, maxLength: 10 })

export const PublishSchemaRequestSchema = t.Object(
  {
    Version: t.Intersect([VersionSchema, t.Unknown()]),
    MinorVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SchemaNameSchema, t.Unknown()])),
  },
  { title: 'PublishSchemaRequest' },
)

export const PutSchemaFromJsonRequestSchema = t.Object(
  { Document: t.Intersect([SchemaJsonDocumentSchema, t.Unknown()]) },
  { title: 'PutSchemaFromJsonRequest' },
)

export const RemoveFacetFromObjectRequestSchema = t.Object(
  {
    SchemaFacet: t.Intersect([SchemaFacetSchema, t.Unknown()]),
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
  },
  { title: 'RemoveFacetFromObjectRequest' },
)

export const RuleKeySchema = t.String({ pattern: '^[a-zA-Z0-9._-]*$', minLength: 1, maxLength: 64 })

export const RuleParameterKeySchema = t.String()

export const TagKeyListSchema = t.Array(TagKeySchema)

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const TypedLinkFacetAttributeUpdateListSchema = t.Array(TypedLinkFacetAttributeUpdateSchema)

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateFacetRequestSchema = t.Object(
  {
    Name: t.Intersect([FacetNameSchema, t.Unknown()]),
    AttributeUpdates: t.Optional(t.Intersect([FacetAttributeUpdateListSchema, t.Unknown()])),
    ObjectType: t.Optional(t.Intersect([ObjectTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateFacetRequest' },
)

export const UpdateLinkAttributesRequestSchema = t.Object(
  {
    TypedLinkSpecifier: t.Intersect([TypedLinkSpecifierSchema, t.Unknown()]),
    AttributeUpdates: t.Intersect([LinkAttributeUpdateListSchema, t.Unknown()]),
  },
  { title: 'UpdateLinkAttributesRequest' },
)

export const UpdateObjectAttributesRequestSchema = t.Object(
  {
    ObjectReference: t.Intersect([ObjectReferenceSchema, t.Unknown()]),
    AttributeUpdates: t.Intersect([ObjectAttributeUpdateListSchema, t.Unknown()]),
  },
  { title: 'UpdateObjectAttributesRequest' },
)

export const UpdateSchemaRequestSchema = t.Object(
  { Name: t.Intersect([SchemaNameSchema, t.Unknown()]) },
  { title: 'UpdateSchemaRequest' },
)

export const UpdateTypedLinkFacetRequestSchema = t.Object(
  {
    Name: t.Intersect([TypedLinkNameSchema, t.Unknown()]),
    AttributeUpdates: t.Intersect([TypedLinkFacetAttributeUpdateListSchema, t.Unknown()]),
    IdentityAttributeOrder: t.Intersect([AttributeNameListSchema, t.Unknown()]),
  },
  { title: 'UpdateTypedLinkFacetRequest' },
)

export const UpgradeAppliedSchemaRequestSchema = t.Object(
  {
    PublishedSchemaArn: t.Intersect([ArnSchema, t.Unknown()]),
    DirectoryArn: t.Intersect([ArnSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BoolSchema, t.Unknown()])),
  },
  { title: 'UpgradeAppliedSchemaRequest' },
)

export const UpgradePublishedSchemaRequestSchema = t.Object(
  {
    DevelopmentSchemaArn: t.Intersect([ArnSchema, t.Unknown()]),
    PublishedSchemaArn: t.Intersect([ArnSchema, t.Unknown()]),
    MinorVersion: t.Intersect([VersionSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BoolSchema, t.Unknown()])),
  },
  { title: 'UpgradePublishedSchemaRequest' },
)
