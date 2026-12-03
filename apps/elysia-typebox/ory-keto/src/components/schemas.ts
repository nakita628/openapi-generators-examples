import { t } from 'elysia'

export const DefaultErrorSchema = t.Unknown()

export const SourcePositionSchema = t.Object({
  Line: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  column: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ParseErrorSchema = t.Object({
  end: t.Optional(SourcePositionSchema),
  message: t.Optional(t.String()),
  start: t.Optional(SourcePositionSchema),
})

export const UUIDSchema = t.String()

export const SubjectSetSchema = t.Object({
  namespace: t.String({ description: 'Namespace of the Subject Set' }),
  object: t.String({ description: 'Object of the Subject Set' }),
  relation: t.String({ description: 'Relation of the Subject Set' }),
})

export const RelationshipSchema = t.Object(
  {
    namespace: t.String({ description: 'Namespace of the Relation Tuple' }),
    object: t.String({ description: 'Object of the Relation Tuple' }),
    relation: t.String({ description: 'Relation of the Relation Tuple' }),
    subject_id: t.Optional(
      t.String({
        description:
          'SubjectID of the Relation Tuple\n\nEither SubjectSet or SubjectID can be provided.',
      }),
    ),
    subject_set: t.Optional(SubjectSetSchema),
  },
  { description: 'Relationship' },
)

export const BatchCheckPermissionBodySchema = t.Object(
  { tuples: t.Optional(t.Array(RelationshipSchema)) },
  { description: 'Batch Check Permission Body' },
)

export const CheckPermissionResultWithErrorSchema = t.Object(
  {
    allowed: t.Boolean({ description: 'whether the relation tuple is allowed' }),
    error: t.Optional(
      t.String({ description: 'any error generated while checking the relation tuple' }),
    ),
  },
  { description: 'Check Permission Result With Error' },
)

export const BatchCheckPermissionResultSchema = t.Object(
  {
    results: t.Array(CheckPermissionResultWithErrorSchema, {
      description: 'An array of check results. The order aligns with the input order.',
    }),
  },
  { description: 'Batch Check Permission Result' },
)

export const CheckOplSyntaxBodySchema = t.String({
  description: 'Ory Permission Language Document',
})

export const CheckOplSyntaxResultSchema = t.Object(
  { errors: t.Optional(t.Array(ParseErrorSchema, { description: 'The list of syntax errors' })) },
  { title: 'CheckOPLSyntaxResponse represents the response for an OPL syntax check request.' },
)

export const CheckPermissionResultSchema = t.Object(
  { allowed: t.Boolean({ description: 'whether the relation tuple is allowed' }) },
  {
    title: 'Check Permission Result',
    description: 'The content of the allowed field is mirrored in the HTTP status code.',
  },
)

export const CreateRelationshipBodySchema = t.Object(
  {
    namespace: t.Optional(t.String({ description: 'Namespace to query' })),
    object: t.Optional(t.String({ description: 'Object to query' })),
    relation: t.Optional(t.String({ description: 'Relation to query' })),
    subject_id: t.Optional(
      t.String({
        description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
      }),
    ),
    subject_set: t.Optional(SubjectSetSchema),
  },
  { description: 'Create Relationship Request Body' },
)

export const GenericErrorSchema = t.Object({
  code: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 404,
      description: 'The status code',
    }),
  ),
  debug: t.Optional(
    t.String({
      example: 'SQL field "foo" is not a bool.',
      description:
        'Debug information\n\nThis field is often not exposed to protect against leaking\nsensitive information.',
    }),
  ),
  details: t.Optional(t.Record(t.String(), t.Unknown(), { description: 'Further error details' })),
  id: t.Optional(
    t.String({
      description:
        'The error ID\n\nUseful when trying to identify various errors in application logic.',
    }),
  ),
  message: t.String({
    example: 'The resource could not be found',
    description: "Error message\n\nThe error's message.",
  }),
  reason: t.Optional(
    t.String({
      example: 'User with ID 1234 does not exist.',
      description: 'A human-readable reason for the error',
    }),
  ),
  request: t.Optional(
    t.String({
      example: 'd7ef54b1-ec15-46e6-bccb-524b82c035e6',
      description:
        'The request ID\n\nThe request ID is often exposed internally in order to trace\nerrors across service architectures. This is often a UUID.',
    }),
  ),
  status: t.Optional(t.String({ example: 'Not Found', description: 'The status description' })),
})

export const ErrorGenericSchema = t.Object(
  { error: GenericErrorSchema },
  { title: 'JSON API Error Response', description: 'The standard Ory JSON API error format.' },
)

export const ExpandedPermissionTreeSchema = t.Recursive((Self) =>
  t.Object({
    children: t.Optional(
      t.Array(Self, { description: 'The children of the node, possibly none.' }),
    ),
    tuple: t.Optional(RelationshipSchema),
    type: t.UnionEnum(
      [
        'union',
        'exclusion',
        'intersection',
        'leaf',
        'tuple_to_subject_set',
        'computed_subject_set',
        'not',
        'unspecified',
      ],
      {
        description:
          'The type of the node.\nunion TreeNodeUnion\nexclusion TreeNodeExclusion\nintersection TreeNodeIntersection\nleaf TreeNodeLeaf\ntuple_to_subject_set TreeNodeTupleToSubjectSet\ncomputed_subject_set TreeNodeComputedSubjectSet\nnot TreeNodeNot\nunspecified TreeNodeUnspecified',
        default: undefined,
      },
    ),
  }),
)

export const HealthNotReadyStatusSchema = t.Object(
  {
    errors: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Errors contains a list of errors that caused the not ready status.',
      }),
    ),
  },
  { title: 'The not ready status of the service.' },
)

export const HealthStatusSchema = t.Object(
  { status: t.Optional(t.String({ description: 'Status always contains "ok".' })) },
  { title: 'The health status of the service.' },
)

export const NamespaceSchema = t.Object({
  name: t.Optional(t.String({ description: 'Name of the namespace.' })),
})

export const PostCheckPermissionBodySchema = t.Object(
  {
    namespace: t.Optional(t.String({ description: 'Namespace to query' })),
    object: t.Optional(t.String({ description: 'Object to query' })),
    relation: t.Optional(t.String({ description: 'Relation to query' })),
    subject_id: t.Optional(
      t.String({
        description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
      }),
    ),
    subject_set: t.Optional(SubjectSetSchema),
  },
  { description: 'Check Permission using Post Request Body' },
)

export const PostCheckPermissionOrErrorBodySchema = t.Object(
  {
    namespace: t.Optional(t.String({ description: 'Namespace to query' })),
    object: t.Optional(t.String({ description: 'Object to query' })),
    relation: t.Optional(t.String({ description: 'Relation to query' })),
    subject_id: t.Optional(
      t.String({
        description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
      }),
    ),
    subject_set: t.Optional(SubjectSetSchema),
  },
  { description: 'Post Check Permission Or Error Body' },
)

export const RelationQuerySchema = t.Object(
  {
    namespace: t.Optional(t.String({ description: 'Namespace to query' })),
    object: t.Optional(t.String({ description: 'Object to query' })),
    relation: t.Optional(t.String({ description: 'Relation to query' })),
    subject_id: t.Optional(
      t.String({
        description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
      }),
    ),
    subject_set: t.Optional(SubjectSetSchema),
  },
  { description: 'Relation Query' },
)

export const RelationshipNamespacesSchema = t.Object(
  { namespaces: t.Optional(t.Array(NamespaceSchema)) },
  { description: 'Relationship Namespace List' },
)

export const RelationshipPatchSchema = t.Object(
  {
    action: t.Optional(t.UnionEnum(['insert', 'delete'], { default: undefined })),
    relation_tuple: t.Optional(RelationshipSchema),
  },
  { description: 'Payload for patching a relationship' },
)

export const RelationshipsSchema = t.Object(
  {
    next_page_token: t.Optional(
      t.String({
        description:
          'The opaque token to provide in a subsequent request\nto get the next page. It is the empty string iff this is\nthe last page.',
      }),
    ),
    relation_tuples: t.Optional(t.Array(RelationshipSchema)),
  },
  { description: 'Paginated Relationship List' },
)

export const UnexpectedErrorSchema = t.String()

export const VersionSchema = t.Object({
  version: t.Optional(t.String({ description: "Version is the service's version." })),
})
