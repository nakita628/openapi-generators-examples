import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const DefaultErrorSchema = type('unknown')
  .describe(
    'From https://go.dev/wiki/CodeReviewComments#receiver-type:\n> Can function or methods, either concurrently or when called from this method, be mutating the receiver? A value type creates a copy of the receiver when the method is invoked, so outside updates will not be applied to this receiver. If changes must be visible in the original receiver, the receiver must be a pointer.\n> If the receiver is a struct, array or slice and any of its elements is a pointer to something that might be mutating,\n> prefer a pointer receiver, as it will make the intention clearer to the reader.\n> Don’t mix receiver types. Choose either pointers or struct types for all available methods.',
  )
  .configure({ ref: 'DefaultError' })

export type DefaultError = typeof DefaultErrorSchema.infer

export const SourcePositionSchema = type({
  'Line?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'column?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'SourcePosition' })

export type SourcePosition = typeof SourcePositionSchema.infer

export const ParseErrorSchema = type({
  'end?': SourcePositionSchema,
  'message?': 'string',
  'start?': SourcePositionSchema,
}).configure({ ref: 'ParseError' })

export type ParseError = typeof ParseErrorSchema.infer

export const UUIDSchema = type('string').configure({ ref: 'UUID' })

export type UUID = typeof UUIDSchema.infer

export const SubjectSetSchema = type({
  namespace: type('string').describe('Namespace of the Subject Set'),
  object: type('string').describe('Object of the Subject Set'),
  relation: type('string').describe('Relation of the Subject Set'),
}).configure({ ref: 'subjectSet' })

export type SubjectSet = typeof SubjectSetSchema.infer

export const RelationshipSchema = type({
  namespace: type('string').describe('Namespace of the Relation Tuple'),
  object: type('string').describe('Object of the Relation Tuple'),
  relation: type('string').describe('Relation of the Relation Tuple'),
  'subject_id?': type('string').describe(
    'SubjectID of the Relation Tuple\n\nEither SubjectSet or SubjectID can be provided.',
  ),
  'subject_set?': SubjectSetSchema,
})
  .describe('Relationship')
  .configure({ ref: 'relationship' })

export type Relationship = typeof RelationshipSchema.infer

export const BatchCheckPermissionBodySchema = type({ 'tuples?': type(RelationshipSchema).array() })
  .describe('Batch Check Permission Body')
  .configure({ ref: 'batchCheckPermissionBody' })

export type BatchCheckPermissionBody = typeof BatchCheckPermissionBodySchema.infer

export const CheckPermissionResultWithErrorSchema = type({
  allowed: type('boolean').describe('whether the relation tuple is allowed'),
  'error?': type('string').describe('any error generated while checking the relation tuple'),
})
  .describe('Check Permission Result With Error')
  .configure({ ref: 'checkPermissionResultWithError' })

export type CheckPermissionResultWithError = typeof CheckPermissionResultWithErrorSchema.infer

export const BatchCheckPermissionResultSchema = type({
  results: type(CheckPermissionResultWithErrorSchema)
    .array()
    .describe('An array of check results. The order aligns with the input order.'),
})
  .describe('Batch Check Permission Result')
  .configure({ ref: 'batchCheckPermissionResult' })

export type BatchCheckPermissionResult = typeof BatchCheckPermissionResultSchema.infer

export const CheckOplSyntaxBodySchema = type('string')
  .describe('Ory Permission Language Document')
  .configure({ ref: 'checkOplSyntaxBody' })

export type CheckOplSyntaxBody = typeof CheckOplSyntaxBodySchema.infer

export const CheckOplSyntaxResultSchema = type({
  'errors?': type(ParseErrorSchema).array().describe('The list of syntax errors'),
}).configure({ ref: 'checkOplSyntaxResult' })

export type CheckOplSyntaxResult = typeof CheckOplSyntaxResultSchema.infer

export const CheckPermissionResultSchema = type({
  allowed: type('boolean').describe('whether the relation tuple is allowed'),
})
  .describe('The content of the allowed field is mirrored in the HTTP status code.')
  .configure({ ref: 'checkPermissionResult' })

export type CheckPermissionResult = typeof CheckPermissionResultSchema.infer

export const CreateRelationshipBodySchema = type({
  'namespace?': type('string').describe('Namespace to query'),
  'object?': type('string').describe('Object to query'),
  'relation?': type('string').describe('Relation to query'),
  'subject_id?': type('string').describe(
    'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
  ),
  'subject_set?': SubjectSetSchema,
})
  .describe('Create Relationship Request Body')
  .configure({ ref: 'createRelationshipBody' })

export type CreateRelationshipBody = typeof CreateRelationshipBodySchema.infer

export const GenericErrorSchema = type({
  'code?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The status code'),
  'debug?': type('string').describe(
    'Debug information\n\nThis field is often not exposed to protect against leaking\nsensitive information.',
  ),
  'details?': type({ '[string]': 'unknown' }).describe('Further error details'),
  'id?': type('string').describe(
    'The error ID\n\nUseful when trying to identify various errors in application logic.',
  ),
  message: type('string').describe("Error message\n\nThe error's message."),
  'reason?': type('string').describe('A human-readable reason for the error'),
  'request?': type('string').describe(
    'The request ID\n\nThe request ID is often exposed internally in order to trace\nerrors across service architectures. This is often a UUID.',
  ),
  'status?': type('string').describe('The status description'),
}).configure({ ref: 'genericError' })

export type GenericError = typeof GenericErrorSchema.infer

export const ErrorGenericSchema = type({ error: GenericErrorSchema })
  .describe('The standard Ory JSON API error format.')
  .configure({ ref: 'errorGeneric' })

export type ErrorGeneric = typeof ErrorGenericSchema.infer

export const ExpandedPermissionTreeSchema = scope({
  RelationshipSchema: RelationshipSchema,
  ExpandedPermissionTreeSchema: {
    'children?': [
      'ExpandedPermissionTreeSchema[]',
      '@',
      'The children of the node, possibly none.',
    ],
    'tuple?': 'RelationshipSchema',
    type: [
      "'union' | 'exclusion' | 'intersection' | 'leaf' | 'tuple_to_subject_set' | 'computed_subject_set' | 'not' | 'unspecified'",
      '@',
      'The type of the node.\nunion TreeNodeUnion\nexclusion TreeNodeExclusion\nintersection TreeNodeIntersection\nleaf TreeNodeLeaf\ntuple_to_subject_set TreeNodeTupleToSubjectSet\ncomputed_subject_set TreeNodeComputedSubjectSet\nnot TreeNodeNot\nunspecified TreeNodeUnspecified',
    ],
  },
})
  .export()
  .ExpandedPermissionTreeSchema.configure({ ref: 'expandedPermissionTree' })

export type ExpandedPermissionTree = typeof ExpandedPermissionTreeSchema.infer

export const HealthNotReadyStatusSchema = type({
  'errors?': type({ '[string]': 'string' }).describe(
    'Errors contains a list of errors that caused the not ready status.',
  ),
}).configure({ ref: 'healthNotReadyStatus' })

export type HealthNotReadyStatus = typeof HealthNotReadyStatusSchema.infer

export const HealthStatusSchema = type({
  'status?': type('string').describe('Status always contains "ok".'),
}).configure({ ref: 'healthStatus' })

export type HealthStatus = typeof HealthStatusSchema.infer

export const NamespaceSchema = type({
  'name?': type('string').describe('Name of the namespace.'),
}).configure({ ref: 'namespace' })

export type Namespace = typeof NamespaceSchema.infer

export const PostCheckPermissionBodySchema = type({
  'namespace?': type('string').describe('Namespace to query'),
  'object?': type('string').describe('Object to query'),
  'relation?': type('string').describe('Relation to query'),
  'subject_id?': type('string').describe(
    'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
  ),
  'subject_set?': SubjectSetSchema,
})
  .describe('Check Permission using Post Request Body')
  .configure({ ref: 'postCheckPermissionBody' })

export type PostCheckPermissionBody = typeof PostCheckPermissionBodySchema.infer

export const PostCheckPermissionOrErrorBodySchema = type({
  'namespace?': type('string').describe('Namespace to query'),
  'object?': type('string').describe('Object to query'),
  'relation?': type('string').describe('Relation to query'),
  'subject_id?': type('string').describe(
    'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
  ),
  'subject_set?': SubjectSetSchema,
})
  .describe('Post Check Permission Or Error Body')
  .configure({ ref: 'postCheckPermissionOrErrorBody' })

export type PostCheckPermissionOrErrorBody = typeof PostCheckPermissionOrErrorBodySchema.infer

export const RelationQuerySchema = type({
  'namespace?': type('string').describe('Namespace to query'),
  'object?': type('string').describe('Object to query'),
  'relation?': type('string').describe('Relation to query'),
  'subject_id?': type('string').describe(
    'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
  ),
  'subject_set?': SubjectSetSchema,
})
  .describe('Relation Query')
  .configure({ ref: 'relationQuery' })

export type RelationQuery = typeof RelationQuerySchema.infer

export const RelationshipNamespacesSchema = type({ 'namespaces?': type(NamespaceSchema).array() })
  .describe('Relationship Namespace List')
  .configure({ ref: 'relationshipNamespaces' })

export type RelationshipNamespaces = typeof RelationshipNamespacesSchema.infer

export const RelationshipPatchSchema = type({
  'action?': "'insert' | 'delete'",
  'relation_tuple?': RelationshipSchema,
})
  .describe('Payload for patching a relationship')
  .configure({ ref: 'relationshipPatch' })

export type RelationshipPatch = typeof RelationshipPatchSchema.infer

export const RelationshipsSchema = type({
  'next_page_token?': type('string').describe(
    'The opaque token to provide in a subsequent request\nto get the next page. It is the empty string iff this is\nthe last page.',
  ),
  'relation_tuples?': type(RelationshipSchema).array(),
})
  .describe('Paginated Relationship List')
  .configure({ ref: 'relationships' })

export type Relationships = typeof RelationshipsSchema.infer

export const UnexpectedErrorSchema = type('string').configure({ ref: 'unexpectedError' })

export type UnexpectedError = typeof UnexpectedErrorSchema.infer

export const VersionSchema = type({
  'version?': type('string').describe("Version is the service's version."),
}).configure({ ref: 'version' })

export type Version = typeof VersionSchema.infer

export const EmptyResponseResponse = {
  description:
    'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
}
