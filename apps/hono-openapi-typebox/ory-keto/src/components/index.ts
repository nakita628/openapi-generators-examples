import { Type, type Static } from 'typebox'

export const DefaultErrorSchema = Type.Any({
  ref: 'DefaultError',
  description:
    'From https://go.dev/wiki/CodeReviewComments#receiver-type:\n> Can function or methods, either concurrently or when called from this method, be mutating the receiver? A value type creates a copy of the receiver when the method is invoked, so outside updates will not be applied to this receiver. If changes must be visible in the original receiver, the receiver must be a pointer.\n> If the receiver is a struct, array or slice and any of its elements is a pointer to something that might be mutating,\n> prefer a pointer receiver, as it will make the intention clearer to the reader.\n> Don’t mix receiver types. Choose either pointers or struct types for all available methods.',
})

export type DefaultError = Static<typeof DefaultErrorSchema>

export const SourcePositionSchema = Type.Object(
  { Line: Type.Optional(Type.Integer()), column: Type.Optional(Type.Integer()) },
  { ref: 'SourcePosition' },
)

export type SourcePosition = Static<typeof SourcePositionSchema>

export const ParseErrorSchema = Type.Object(
  {
    end: Type.Optional(SourcePositionSchema),
    message: Type.Optional(Type.String()),
    start: Type.Optional(SourcePositionSchema),
  },
  { ref: 'ParseError' },
)

export type ParseError = Static<typeof ParseErrorSchema>

export const UUIDSchema = Type.String({ ref: 'UUID' })

export type UUID = Static<typeof UUIDSchema>

export const SubjectSetSchema = Type.Object(
  {
    namespace: Type.String({ description: 'Namespace of the Subject Set' }),
    object: Type.String({ description: 'Object of the Subject Set' }),
    relation: Type.String({ description: 'Relation of the Subject Set' }),
  },
  { ref: 'subjectSet' },
)

export type SubjectSet = Static<typeof SubjectSetSchema>

export const RelationshipSchema = Type.Object(
  {
    namespace: Type.String({ description: 'Namespace of the Relation Tuple' }),
    object: Type.String({ description: 'Object of the Relation Tuple' }),
    relation: Type.String({ description: 'Relation of the Relation Tuple' }),
    subject_id: Type.Optional(
      Type.String({
        description:
          'SubjectID of the Relation Tuple\n\nEither SubjectSet or SubjectID can be provided.',
      }),
    ),
    subject_set: Type.Optional(SubjectSetSchema),
  },
  { ref: 'relationship', description: 'Relationship' },
)

export type Relationship = Static<typeof RelationshipSchema>

export const BatchCheckPermissionBodySchema = Type.Object(
  { tuples: Type.Optional(Type.Array(RelationshipSchema)) },
  { ref: 'batchCheckPermissionBody', description: 'Batch Check Permission Body' },
)

export type BatchCheckPermissionBody = Static<typeof BatchCheckPermissionBodySchema>

export const CheckPermissionResultWithErrorSchema = Type.Object(
  {
    allowed: Type.Boolean({ description: 'whether the relation tuple is allowed' }),
    error: Type.Optional(
      Type.String({ description: 'any error generated while checking the relation tuple' }),
    ),
  },
  { ref: 'checkPermissionResultWithError', description: 'Check Permission Result With Error' },
)

export type CheckPermissionResultWithError = Static<typeof CheckPermissionResultWithErrorSchema>

export const BatchCheckPermissionResultSchema = Type.Object(
  {
    results: Type.Array(CheckPermissionResultWithErrorSchema, {
      description: 'An array of check results. The order aligns with the input order.',
    }),
  },
  { ref: 'batchCheckPermissionResult', description: 'Batch Check Permission Result' },
)

export type BatchCheckPermissionResult = Static<typeof BatchCheckPermissionResultSchema>

export const CheckOplSyntaxBodySchema = Type.String({
  ref: 'checkOplSyntaxBody',
  description: 'Ory Permission Language Document',
})

export type CheckOplSyntaxBody = Static<typeof CheckOplSyntaxBodySchema>

export const CheckOplSyntaxResultSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(ParseErrorSchema, { description: 'The list of syntax errors' }),
    ),
  },
  { ref: 'checkOplSyntaxResult' },
)

export type CheckOplSyntaxResult = Static<typeof CheckOplSyntaxResultSchema>

export const CheckPermissionResultSchema = Type.Object(
  { allowed: Type.Boolean({ description: 'whether the relation tuple is allowed' }) },
  {
    ref: 'checkPermissionResult',
    description: 'The content of the allowed field is mirrored in the HTTP status code.',
  },
)

export type CheckPermissionResult = Static<typeof CheckPermissionResultSchema>

export const CreateRelationshipBodySchema = Type.Object(
  {
    namespace: Type.Optional(Type.String({ description: 'Namespace to query' })),
    object: Type.Optional(Type.String({ description: 'Object to query' })),
    relation: Type.Optional(Type.String({ description: 'Relation to query' })),
    subject_id: Type.Optional(
      Type.String({
        description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
      }),
    ),
    subject_set: Type.Optional(SubjectSetSchema),
  },
  { ref: 'createRelationshipBody', description: 'Create Relationship Request Body' },
)

export type CreateRelationshipBody = Static<typeof CreateRelationshipBodySchema>

export const GenericErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer({ description: 'The status code', examples: [404] })),
    debug: Type.Optional(
      Type.String({
        description:
          'Debug information\n\nThis field is often not exposed to protect against leaking\nsensitive information.',
        examples: ['SQL field "foo" is not a bool.'],
      }),
    ),
    details: Type.Optional(
      Type.Record(Type.String(), Type.Any(), { description: 'Further error details' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The error ID\n\nUseful when trying to identify various errors in application logic.',
      }),
    ),
    message: Type.String({
      description: "Error message\n\nThe error's message.",
      examples: ['The resource could not be found'],
    }),
    reason: Type.Optional(
      Type.String({
        description: 'A human-readable reason for the error',
        examples: ['User with ID 1234 does not exist.'],
      }),
    ),
    request: Type.Optional(
      Type.String({
        description:
          'The request ID\n\nThe request ID is often exposed internally in order to trace\nerrors across service architectures. This is often a UUID.',
        examples: ['d7ef54b1-ec15-46e6-bccb-524b82c035e6'],
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status description', examples: ['Not Found'] }),
    ),
  },
  { ref: 'genericError' },
)

export type GenericError = Static<typeof GenericErrorSchema>

export const ErrorGenericSchema = Type.Object(
  { error: GenericErrorSchema },
  { ref: 'errorGeneric', description: 'The standard Ory JSON API error format.' },
)

export type ErrorGeneric = Static<typeof ErrorGenericSchema>

export const ExpandedPermissionTreeSchema = Type.Cyclic(
  {
    ExpandedPermissionTreeSchema: Type.Object({
      children: Type.Optional(
        Type.Array(Type.Ref('ExpandedPermissionTreeSchema'), {
          description: 'The children of the node, possibly none.',
        }),
      ),
      tuple: Type.Optional(RelationshipSchema),
      type: Type.Union(
        [
          Type.Literal('union'),
          Type.Literal('exclusion'),
          Type.Literal('intersection'),
          Type.Literal('leaf'),
          Type.Literal('tuple_to_subject_set'),
          Type.Literal('computed_subject_set'),
          Type.Literal('not'),
          Type.Literal('unspecified'),
        ],
        {
          description:
            'The type of the node.\nunion TreeNodeUnion\nexclusion TreeNodeExclusion\nintersection TreeNodeIntersection\nleaf TreeNodeLeaf\ntuple_to_subject_set TreeNodeTupleToSubjectSet\ncomputed_subject_set TreeNodeComputedSubjectSet\nnot TreeNodeNot\nunspecified TreeNodeUnspecified',
        },
      ),
    }),
  },
  'ExpandedPermissionTreeSchema',
  { ref: 'expandedPermissionTree' },
)

export type ExpandedPermissionTree = Static<typeof ExpandedPermissionTreeSchema>

export const HealthNotReadyStatusSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Errors contains a list of errors that caused the not ready status.',
      }),
    ),
  },
  { ref: 'healthNotReadyStatus' },
)

export type HealthNotReadyStatus = Static<typeof HealthNotReadyStatusSchema>

export const HealthStatusSchema = Type.Object(
  { status: Type.Optional(Type.String({ description: 'Status always contains "ok".' })) },
  { ref: 'healthStatus' },
)

export type HealthStatus = Static<typeof HealthStatusSchema>

export const NamespaceSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'Name of the namespace.' })) },
  { ref: 'namespace' },
)

export type Namespace = Static<typeof NamespaceSchema>

export const PostCheckPermissionBodySchema = Type.Object(
  {
    namespace: Type.Optional(Type.String({ description: 'Namespace to query' })),
    object: Type.Optional(Type.String({ description: 'Object to query' })),
    relation: Type.Optional(Type.String({ description: 'Relation to query' })),
    subject_id: Type.Optional(
      Type.String({
        description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
      }),
    ),
    subject_set: Type.Optional(SubjectSetSchema),
  },
  { ref: 'postCheckPermissionBody', description: 'Check Permission using Post Request Body' },
)

export type PostCheckPermissionBody = Static<typeof PostCheckPermissionBodySchema>

export const PostCheckPermissionOrErrorBodySchema = Type.Object(
  {
    namespace: Type.Optional(Type.String({ description: 'Namespace to query' })),
    object: Type.Optional(Type.String({ description: 'Object to query' })),
    relation: Type.Optional(Type.String({ description: 'Relation to query' })),
    subject_id: Type.Optional(
      Type.String({
        description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
      }),
    ),
    subject_set: Type.Optional(SubjectSetSchema),
  },
  { ref: 'postCheckPermissionOrErrorBody', description: 'Post Check Permission Or Error Body' },
)

export type PostCheckPermissionOrErrorBody = Static<typeof PostCheckPermissionOrErrorBodySchema>

export const RelationQuerySchema = Type.Object(
  {
    namespace: Type.Optional(Type.String({ description: 'Namespace to query' })),
    object: Type.Optional(Type.String({ description: 'Object to query' })),
    relation: Type.Optional(Type.String({ description: 'Relation to query' })),
    subject_id: Type.Optional(
      Type.String({
        description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
      }),
    ),
    subject_set: Type.Optional(SubjectSetSchema),
  },
  { ref: 'relationQuery', description: 'Relation Query' },
)

export type RelationQuery = Static<typeof RelationQuerySchema>

export const RelationshipNamespacesSchema = Type.Object(
  { namespaces: Type.Optional(Type.Array(NamespaceSchema)) },
  { ref: 'relationshipNamespaces', description: 'Relationship Namespace List' },
)

export type RelationshipNamespaces = Static<typeof RelationshipNamespacesSchema>

export const RelationshipPatchSchema = Type.Object(
  {
    action: Type.Optional(Type.Union([Type.Literal('insert'), Type.Literal('delete')])),
    relation_tuple: Type.Optional(RelationshipSchema),
  },
  { ref: 'relationshipPatch', description: 'Payload for patching a relationship' },
)

export type RelationshipPatch = Static<typeof RelationshipPatchSchema>

export const RelationshipsSchema = Type.Object(
  {
    next_page_token: Type.Optional(
      Type.String({
        description:
          'The opaque token to provide in a subsequent request\nto get the next page. It is the empty string iff this is\nthe last page.',
      }),
    ),
    relation_tuples: Type.Optional(Type.Array(RelationshipSchema)),
  },
  { ref: 'relationships', description: 'Paginated Relationship List' },
)

export type Relationships = Static<typeof RelationshipsSchema>

export const UnexpectedErrorSchema = Type.String({ ref: 'unexpectedError' })

export type UnexpectedError = Static<typeof UnexpectedErrorSchema>

export const VersionSchema = Type.Object(
  { version: Type.Optional(Type.String({ description: "Version is the service's version." })) },
  { ref: 'version' },
)

export type Version = Static<typeof VersionSchema>

export const EmptyResponseResponse = {
  description:
    'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
}
