import * as v from 'valibot'

export const DefaultErrorSchema = v.pipe(
  v.pipe(
    v.any(),
    v.description(
      'From https://go.dev/wiki/CodeReviewComments#receiver-type:\n> Can function or methods, either concurrently or when called from this method, be mutating the receiver? A value type creates a copy of the receiver when the method is invoked, so outside updates will not be applied to this receiver. If changes must be visible in the original receiver, the receiver must be a pointer.\n> If the receiver is a struct, array or slice and any of its elements is a pointer to something that might be mutating,\n> prefer a pointer receiver, as it will make the intention clearer to the reader.\n> Don’t mix receiver types. Choose either pointers or struct types for all available methods.',
    ),
  ),
  v.metadata({ ref: 'DefaultError' }),
)

export type DefaultError = v.InferOutput<typeof DefaultErrorSchema>

export const SourcePositionSchema = v.pipe(
  v.partial(
    v.object({
      Line: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      column: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'SourcePosition' }),
)

export type SourcePosition = v.InferOutput<typeof SourcePositionSchema>

export const ParseErrorSchema = v.pipe(
  v.partial(
    v.object({ end: SourcePositionSchema, message: v.string(), start: SourcePositionSchema }),
  ),
  v.metadata({ ref: 'ParseError' }),
)

export type ParseError = v.InferOutput<typeof ParseErrorSchema>

export const UUIDSchema = v.pipe(v.string(), v.metadata({ ref: 'UUID' }))

export type UUID = v.InferOutput<typeof UUIDSchema>

export const SubjectSetSchema = v.pipe(
  v.object({
    namespace: v.pipe(v.string(), v.description('Namespace of the Subject Set')),
    object: v.pipe(v.string(), v.description('Object of the Subject Set')),
    relation: v.pipe(v.string(), v.description('Relation of the Subject Set')),
  }),
  v.metadata({ ref: 'subjectSet' }),
)

export type SubjectSet = v.InferOutput<typeof SubjectSetSchema>

export const RelationshipSchema = v.pipe(
  v.pipe(
    v.object({
      namespace: v.pipe(v.string(), v.description('Namespace of the Relation Tuple')),
      object: v.pipe(v.string(), v.description('Object of the Relation Tuple')),
      relation: v.pipe(v.string(), v.description('Relation of the Relation Tuple')),
      subject_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'SubjectID of the Relation Tuple\n\nEither SubjectSet or SubjectID can be provided.',
          ),
        ),
      ),
      subject_set: v.optional(SubjectSetSchema),
    }),
    v.description('Relationship'),
  ),
  v.metadata({ ref: 'relationship' }),
)

export type Relationship = v.InferOutput<typeof RelationshipSchema>

export const BatchCheckPermissionBodySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ tuples: v.array(RelationshipSchema) })),
    v.description('Batch Check Permission Body'),
  ),
  v.metadata({ ref: 'batchCheckPermissionBody' }),
)

export type BatchCheckPermissionBody = v.InferOutput<typeof BatchCheckPermissionBodySchema>

export const CheckPermissionResultWithErrorSchema = v.pipe(
  v.pipe(
    v.object({
      allowed: v.pipe(v.boolean(), v.description('whether the relation tuple is allowed')),
      error: v.optional(
        v.pipe(v.string(), v.description('any error generated while checking the relation tuple')),
      ),
    }),
    v.description('Check Permission Result With Error'),
  ),
  v.metadata({ ref: 'checkPermissionResultWithError' }),
)

export type CheckPermissionResultWithError = v.InferOutput<
  typeof CheckPermissionResultWithErrorSchema
>

export const BatchCheckPermissionResultSchema = v.pipe(
  v.pipe(
    v.object({
      results: v.pipe(
        v.array(CheckPermissionResultWithErrorSchema),
        v.description('An array of check results. The order aligns with the input order.'),
      ),
    }),
    v.description('Batch Check Permission Result'),
  ),
  v.metadata({ ref: 'batchCheckPermissionResult' }),
)

export type BatchCheckPermissionResult = v.InferOutput<typeof BatchCheckPermissionResultSchema>

export const CheckOplSyntaxBodySchema = v.pipe(
  v.pipe(v.string(), v.description('Ory Permission Language Document')),
  v.metadata({ ref: 'checkOplSyntaxBody' }),
)

export type CheckOplSyntaxBody = v.InferOutput<typeof CheckOplSyntaxBodySchema>

export const CheckOplSyntaxResultSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.pipe(v.array(ParseErrorSchema), v.description('The list of syntax errors')),
    }),
  ),
  v.metadata({ ref: 'checkOplSyntaxResult' }),
)

export type CheckOplSyntaxResult = v.InferOutput<typeof CheckOplSyntaxResultSchema>

export const CheckPermissionResultSchema = v.pipe(
  v.pipe(
    v.object({
      allowed: v.pipe(v.boolean(), v.description('whether the relation tuple is allowed')),
    }),
    v.description('The content of the allowed field is mirrored in the HTTP status code.'),
  ),
  v.metadata({ ref: 'checkPermissionResult' }),
)

export type CheckPermissionResult = v.InferOutput<typeof CheckPermissionResultSchema>

export const CreateRelationshipBodySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        namespace: v.pipe(v.string(), v.description('Namespace to query')),
        object: v.pipe(v.string(), v.description('Object to query')),
        relation: v.pipe(v.string(), v.description('Relation to query')),
        subject_id: v.pipe(
          v.string(),
          v.description('SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.'),
        ),
        subject_set: SubjectSetSchema,
      }),
    ),
    v.description('Create Relationship Request Body'),
  ),
  v.metadata({ ref: 'createRelationshipBody' }),
)

export type CreateRelationshipBody = v.InferOutput<typeof CreateRelationshipBodySchema>

export const GenericErrorSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The status code'),
        v.metadata({ examples: [404] }),
      ),
    ),
    debug: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Debug information\n\nThis field is often not exposed to protect against leaking\nsensitive information.',
        ),
        v.metadata({ examples: ['SQL field "foo" is not a bool.'] }),
      ),
    ),
    details: v.optional(
      v.pipe(v.record(v.string(), v.any()), v.description('Further error details')),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The error ID\n\nUseful when trying to identify various errors in application logic.',
        ),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description("Error message\n\nThe error's message."),
      v.metadata({ examples: ['The resource could not be found'] }),
    ),
    reason: v.optional(
      v.pipe(
        v.string(),
        v.description('A human-readable reason for the error'),
        v.metadata({ examples: ['User with ID 1234 does not exist.'] }),
      ),
    ),
    request: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The request ID\n\nThe request ID is often exposed internally in order to trace\nerrors across service architectures. This is often a UUID.',
        ),
        v.metadata({ examples: ['d7ef54b1-ec15-46e6-bccb-524b82c035e6'] }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description('The status description'),
        v.metadata({ examples: ['Not Found'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'genericError' }),
)

export type GenericError = v.InferOutput<typeof GenericErrorSchema>

export const ErrorGenericSchema = v.pipe(
  v.pipe(
    v.object({ error: GenericErrorSchema }),
    v.description('The standard Ory JSON API error format.'),
  ),
  v.metadata({ ref: 'errorGeneric' }),
)

export type ErrorGeneric = v.InferOutput<typeof ErrorGenericSchema>

type ExpandedPermissionTreeType = {
  children?: ExpandedPermissionTreeType[] | undefined
  tuple?: v.InferOutput<typeof RelationshipSchema> | undefined
  type:
    | 'union'
    | 'exclusion'
    | 'intersection'
    | 'leaf'
    | 'tuple_to_subject_set'
    | 'computed_subject_set'
    | 'not'
    | 'unspecified'
}

export const ExpandedPermissionTreeSchema: v.GenericSchema<ExpandedPermissionTreeType> = v.pipe(
  v.object({
    children: v.optional(
      v.pipe(
        v.array(v.lazy(() => ExpandedPermissionTreeSchema)),
        v.description('The children of the node, possibly none.'),
      ),
    ),
    tuple: v.optional(RelationshipSchema),
    type: v.pipe(
      v.picklist([
        'union',
        'exclusion',
        'intersection',
        'leaf',
        'tuple_to_subject_set',
        'computed_subject_set',
        'not',
        'unspecified',
      ]),
      v.description(
        'The type of the node.\nunion TreeNodeUnion\nexclusion TreeNodeExclusion\nintersection TreeNodeIntersection\nleaf TreeNodeLeaf\ntuple_to_subject_set TreeNodeTupleToSubjectSet\ncomputed_subject_set TreeNodeComputedSubjectSet\nnot TreeNodeNot\nunspecified TreeNodeUnspecified',
      ),
    ),
  }),
  v.metadata({ ref: 'expandedPermissionTree' }),
)

export type ExpandedPermissionTree = v.InferOutput<typeof ExpandedPermissionTreeSchema>

export const HealthNotReadyStatusSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Errors contains a list of errors that caused the not ready status.'),
      ),
    }),
  ),
  v.metadata({ ref: 'healthNotReadyStatus' }),
)

export type HealthNotReadyStatus = v.InferOutput<typeof HealthNotReadyStatusSchema>

export const HealthStatusSchema = v.pipe(
  v.partial(
    v.object({ status: v.pipe(v.string(), v.description('Status always contains "ok".')) }),
  ),
  v.metadata({ ref: 'healthStatus' }),
)

export type HealthStatus = v.InferOutput<typeof HealthStatusSchema>

export const NamespaceSchema = v.pipe(
  v.partial(v.object({ name: v.pipe(v.string(), v.description('Name of the namespace.')) })),
  v.metadata({ ref: 'namespace' }),
)

export type Namespace = v.InferOutput<typeof NamespaceSchema>

export const PostCheckPermissionBodySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        namespace: v.pipe(v.string(), v.description('Namespace to query')),
        object: v.pipe(v.string(), v.description('Object to query')),
        relation: v.pipe(v.string(), v.description('Relation to query')),
        subject_id: v.pipe(
          v.string(),
          v.description('SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.'),
        ),
        subject_set: SubjectSetSchema,
      }),
    ),
    v.description('Check Permission using Post Request Body'),
  ),
  v.metadata({ ref: 'postCheckPermissionBody' }),
)

export type PostCheckPermissionBody = v.InferOutput<typeof PostCheckPermissionBodySchema>

export const PostCheckPermissionOrErrorBodySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        namespace: v.pipe(v.string(), v.description('Namespace to query')),
        object: v.pipe(v.string(), v.description('Object to query')),
        relation: v.pipe(v.string(), v.description('Relation to query')),
        subject_id: v.pipe(
          v.string(),
          v.description('SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.'),
        ),
        subject_set: SubjectSetSchema,
      }),
    ),
    v.description('Post Check Permission Or Error Body'),
  ),
  v.metadata({ ref: 'postCheckPermissionOrErrorBody' }),
)

export type PostCheckPermissionOrErrorBody = v.InferOutput<
  typeof PostCheckPermissionOrErrorBodySchema
>

export const RelationQuerySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        namespace: v.pipe(v.string(), v.description('Namespace to query')),
        object: v.pipe(v.string(), v.description('Object to query')),
        relation: v.pipe(v.string(), v.description('Relation to query')),
        subject_id: v.pipe(
          v.string(),
          v.description('SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.'),
        ),
        subject_set: SubjectSetSchema,
      }),
    ),
    v.description('Relation Query'),
  ),
  v.metadata({ ref: 'relationQuery' }),
)

export type RelationQuery = v.InferOutput<typeof RelationQuerySchema>

export const RelationshipNamespacesSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ namespaces: v.array(NamespaceSchema) })),
    v.description('Relationship Namespace List'),
  ),
  v.metadata({ ref: 'relationshipNamespaces' }),
)

export type RelationshipNamespaces = v.InferOutput<typeof RelationshipNamespacesSchema>

export const RelationshipPatchSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ action: v.picklist(['insert', 'delete']), relation_tuple: RelationshipSchema }),
    ),
    v.description('Payload for patching a relationship'),
  ),
  v.metadata({ ref: 'relationshipPatch' }),
)

export type RelationshipPatch = v.InferOutput<typeof RelationshipPatchSchema>

export const RelationshipsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        next_page_token: v.pipe(
          v.string(),
          v.description(
            'The opaque token to provide in a subsequent request\nto get the next page. It is the empty string iff this is\nthe last page.',
          ),
        ),
        relation_tuples: v.array(RelationshipSchema),
      }),
    ),
    v.description('Paginated Relationship List'),
  ),
  v.metadata({ ref: 'relationships' }),
)

export type Relationships = v.InferOutput<typeof RelationshipsSchema>

export const UnexpectedErrorSchema = v.pipe(v.string(), v.metadata({ ref: 'unexpectedError' }))

export type UnexpectedError = v.InferOutput<typeof UnexpectedErrorSchema>

export const VersionSchema = v.pipe(
  v.partial(
    v.object({ version: v.pipe(v.string(), v.description("Version is the service's version.")) }),
  ),
  v.metadata({ ref: 'version' }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const EmptyResponseResponse = {
  description:
    'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
}
