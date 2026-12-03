import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DefaultErrorSchema = v.pipe(
  v.any(),
  v.description(
    'From https://go.dev/wiki/CodeReviewComments#receiver-type:\n> Can function or methods, either concurrently or when called from this method, be mutating the receiver? A value type creates a copy of the receiver when the method is invoked, so outside updates will not be applied to this receiver. If changes must be visible in the original receiver, the receiver must be a pointer.\n> If the receiver is a struct, array or slice and any of its elements is a pointer to something that might be mutating,\n> prefer a pointer receiver, as it will make the intention clearer to the reader.\n> Don’t mix receiver types. Choose either pointers or struct types for all available methods.',
  ),
)

export type DefaultError = v.InferOutput<typeof DefaultErrorSchema>

export const SourcePositionSchema = v.partial(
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
)

export type SourcePosition = v.InferOutput<typeof SourcePositionSchema>

export const ParseErrorSchema = v.partial(
  v.object({ end: SourcePositionSchema, message: v.string(), start: SourcePositionSchema }),
)

export type ParseError = v.InferOutput<typeof ParseErrorSchema>

export const UUIDSchema = v.string()

export type UUID = v.InferOutput<typeof UUIDSchema>

export const SubjectSetSchema = v.object({
  namespace: v.pipe(v.string(), v.description('Namespace of the Subject Set')),
  object: v.pipe(v.string(), v.description('Object of the Subject Set')),
  relation: v.pipe(v.string(), v.description('Relation of the Subject Set')),
})

export type SubjectSet = v.InferOutput<typeof SubjectSetSchema>

export const RelationshipSchema = v.pipe(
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
)

export type Relationship = v.InferOutput<typeof RelationshipSchema>

export const BatchCheckPermissionBodySchema = v.pipe(
  v.partial(v.object({ tuples: v.array(RelationshipSchema) })),
  v.description('Batch Check Permission Body'),
)

export type BatchCheckPermissionBody = v.InferOutput<typeof BatchCheckPermissionBodySchema>

export const CheckPermissionResultWithErrorSchema = v.pipe(
  v.object({
    allowed: v.pipe(v.boolean(), v.description('whether the relation tuple is allowed')),
    error: v.optional(
      v.pipe(v.string(), v.description('any error generated while checking the relation tuple')),
    ),
  }),
  v.description('Check Permission Result With Error'),
)

export type CheckPermissionResultWithError = v.InferOutput<
  typeof CheckPermissionResultWithErrorSchema
>

export const BatchCheckPermissionResultSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(CheckPermissionResultWithErrorSchema),
      v.description('An array of check results. The order aligns with the input order.'),
    ),
  }),
  v.description('Batch Check Permission Result'),
)

export type BatchCheckPermissionResult = v.InferOutput<typeof BatchCheckPermissionResultSchema>

export const CheckOplSyntaxBodySchema = v.pipe(
  v.string(),
  v.description('Ory Permission Language Document'),
)

export type CheckOplSyntaxBody = v.InferOutput<typeof CheckOplSyntaxBodySchema>

export const CheckOplSyntaxResultSchema = v.partial(
  v.object({
    errors: v.pipe(v.array(ParseErrorSchema), v.description('The list of syntax errors')),
  }),
)

export type CheckOplSyntaxResult = v.InferOutput<typeof CheckOplSyntaxResultSchema>

export const CheckPermissionResultSchema = v.pipe(
  v.object({
    allowed: v.pipe(v.boolean(), v.description('whether the relation tuple is allowed')),
  }),
  v.description('The content of the allowed field is mirrored in the HTTP status code.'),
)

export type CheckPermissionResult = v.InferOutput<typeof CheckPermissionResultSchema>

export const CreateRelationshipBodySchema = v.pipe(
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
)

export type CreateRelationshipBody = v.InferOutput<typeof CreateRelationshipBodySchema>

export const GenericErrorSchema = v.object({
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
})

export type GenericError = v.InferOutput<typeof GenericErrorSchema>

export const ErrorGenericSchema = v.pipe(
  v.object({ error: GenericErrorSchema }),
  v.description('The standard Ory JSON API error format.'),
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

export const ExpandedPermissionTreeSchema: v.GenericSchema<ExpandedPermissionTreeType> = v.object({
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
})

export type ExpandedPermissionTree = v.InferOutput<typeof ExpandedPermissionTreeSchema>

export const HealthNotReadyStatusSchema = v.partial(
  v.object({
    errors: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Errors contains a list of errors that caused the not ready status.'),
    ),
  }),
)

export type HealthNotReadyStatus = v.InferOutput<typeof HealthNotReadyStatusSchema>

export const HealthStatusSchema = v.partial(
  v.object({ status: v.pipe(v.string(), v.description('Status always contains "ok".')) }),
)

export type HealthStatus = v.InferOutput<typeof HealthStatusSchema>

export const NamespaceSchema = v.partial(
  v.object({ name: v.pipe(v.string(), v.description('Name of the namespace.')) }),
)

export type Namespace = v.InferOutput<typeof NamespaceSchema>

export const PostCheckPermissionBodySchema = v.pipe(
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
)

export type PostCheckPermissionBody = v.InferOutput<typeof PostCheckPermissionBodySchema>

export const PostCheckPermissionOrErrorBodySchema = v.pipe(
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
)

export type PostCheckPermissionOrErrorBody = v.InferOutput<
  typeof PostCheckPermissionOrErrorBodySchema
>

export const RelationQuerySchema = v.pipe(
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
)

export type RelationQuery = v.InferOutput<typeof RelationQuerySchema>

export const RelationshipNamespacesSchema = v.pipe(
  v.partial(v.object({ namespaces: v.array(NamespaceSchema) })),
  v.description('Relationship Namespace List'),
)

export type RelationshipNamespaces = v.InferOutput<typeof RelationshipNamespacesSchema>

export const RelationshipPatchSchema = v.pipe(
  v.partial(
    v.object({ action: v.picklist(['insert', 'delete']), relation_tuple: RelationshipSchema }),
  ),
  v.description('Payload for patching a relationship'),
)

export type RelationshipPatch = v.InferOutput<typeof RelationshipPatchSchema>

export const RelationshipsSchema = v.pipe(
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
)

export type Relationships = v.InferOutput<typeof RelationshipsSchema>

export const UnexpectedErrorSchema = v.string()

export type UnexpectedError = v.InferOutput<typeof UnexpectedErrorSchema>

export const VersionSchema = v.partial(
  v.object({ version: v.pipe(v.string(), v.description("Version is the service's version.")) }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const EmptyResponseResponse = {
  description:
    'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
}

export const putAdminRelationTuplesHandler = defineHandler({
  json: CreateRelationshipBodySchema,
  response: RelationshipSchema,
})

export const deleteAdminRelationTuplesHandler = defineHandler({
  query: v.partial(
    v.object({
      namespace: v.string(),
      object: v.string(),
      relation: v.string(),
      subject_id: v.string(),
      'subject_set.namespace': v.string(),
      'subject_set.object': v.string(),
      'subject_set.relation': v.string(),
    }),
  ),
})

export const patchAdminRelationTuplesHandler = defineHandler({
  json: v.array(RelationshipPatchSchema),
})

export const getHealthAliveHandler = defineHandler({
  response: v.object({ status: v.pipe(v.string(), v.description('Always "ok".')) }),
})

export const getHealthReadyHandler = defineHandler({
  response: v.object({ status: v.pipe(v.string(), v.description('Always "ok".')) }),
})

export const getNamespacesHandler = defineHandler({ response: RelationshipNamespacesSchema })

export const postOplSyntaxCheckHandler = defineHandler({ response: CheckOplSyntaxResultSchema })

export const getRelationTuplesHandler = defineHandler({
  query: v.object({
    page_size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(1000n),
      ),
      '250',
    ),
    page_token: v.optional(v.string()),
    namespace: v.optional(v.string()),
    object: v.optional(v.string()),
    relation: v.optional(v.string()),
    subject_id: v.optional(v.string()),
    'subject_set.namespace': v.optional(v.string()),
    'subject_set.object': v.optional(v.string()),
    'subject_set.relation': v.optional(v.string()),
  }),
  response: RelationshipsSchema,
})

export const postRelationTuplesBatchCheckHandler = defineHandler({
  query: v.partial(
    v.object({
      'max-depth': v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  json: BatchCheckPermissionBodySchema,
  response: BatchCheckPermissionResultSchema,
})

export const getRelationTuplesCheckHandler = defineHandler({
  query: v.partial(
    v.object({
      namespace: v.string(),
      object: v.string(),
      relation: v.string(),
      subject_id: v.string(),
      'subject_set.namespace': v.string(),
      'subject_set.object': v.string(),
      'subject_set.relation': v.string(),
      'max-depth': v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  response: CheckPermissionResultSchema,
})

export const postRelationTuplesCheckHandler = defineHandler({
  query: v.partial(
    v.object({
      'max-depth': v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  json: PostCheckPermissionOrErrorBodySchema,
  response: CheckPermissionResultSchema,
})

export const getRelationTuplesCheckOpenapiHandler = defineHandler({
  query: v.partial(
    v.object({
      namespace: v.string(),
      object: v.string(),
      relation: v.string(),
      subject_id: v.string(),
      'subject_set.namespace': v.string(),
      'subject_set.object': v.string(),
      'subject_set.relation': v.string(),
      'max-depth': v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  response: CheckPermissionResultSchema,
})

export const postRelationTuplesCheckOpenapiHandler = defineHandler({
  query: v.partial(
    v.object({
      'max-depth': v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  json: PostCheckPermissionBodySchema,
  response: CheckPermissionResultSchema,
})

export const getRelationTuplesExpandHandler = defineHandler({
  query: v.object({
    namespace: v.string(),
    object: v.string(),
    relation: v.string(),
    'max-depth': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
  response: ExpandedPermissionTreeSchema,
})

export const getVersionHandler = defineHandler({
  response: v.object({ version: v.pipe(v.string(), v.description('The version of Ory Keto.')) }),
})
