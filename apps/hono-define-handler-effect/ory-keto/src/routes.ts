import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const DefaultErrorSchema = Schema.Unknown.annotate({
  description:
    'From https://go.dev/wiki/CodeReviewComments#receiver-type:\n> Can function or methods, either concurrently or when called from this method, be mutating the receiver? A value type creates a copy of the receiver when the method is invoked, so outside updates will not be applied to this receiver. If changes must be visible in the original receiver, the receiver must be a pointer.\n> If the receiver is a struct, array or slice and any of its elements is a pointer to something that might be mutating,\n> prefer a pointer receiver, as it will make the intention clearer to the reader.\n> Don’t mix receiver types. Choose either pointers or struct types for all available methods.',
})

export type DefaultError = Schema.Schema.Type<typeof DefaultErrorSchema>

export const SourcePositionSchema = Schema.Struct({
  Line: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  column: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type SourcePosition = Schema.Schema.Type<typeof SourcePositionSchema>

export const ParseErrorSchema = Schema.Struct({
  end: Schema.optionalKey(SourcePositionSchema),
  message: Schema.optionalKey(Schema.String),
  start: Schema.optionalKey(SourcePositionSchema),
})

export type ParseError = Schema.Schema.Type<typeof ParseErrorSchema>

export const UUIDSchema = Schema.String

export type UUID = Schema.Schema.Type<typeof UUIDSchema>

export const SubjectSetSchema = Schema.Struct({
  namespace: Schema.String.annotate({ description: 'Namespace of the Subject Set' }),
  object: Schema.String.annotate({ description: 'Object of the Subject Set' }),
  relation: Schema.String.annotate({ description: 'Relation of the Subject Set' }),
})

export type SubjectSet = Schema.Schema.Type<typeof SubjectSetSchema>

export const RelationshipSchema = Schema.Struct({
  namespace: Schema.String.annotate({ description: 'Namespace of the Relation Tuple' }),
  object: Schema.String.annotate({ description: 'Object of the Relation Tuple' }),
  relation: Schema.String.annotate({ description: 'Relation of the Relation Tuple' }),
  subject_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SubjectID of the Relation Tuple\n\nEither SubjectSet or SubjectID can be provided.',
    }),
  ),
  subject_set: Schema.optionalKey(SubjectSetSchema),
}).annotate({ description: 'Relationship' })

export type Relationship = Schema.Schema.Type<typeof RelationshipSchema>

export const BatchCheckPermissionBodySchema = Schema.Struct({
  tuples: Schema.optionalKey(Schema.Array(RelationshipSchema)),
}).annotate({ description: 'Batch Check Permission Body' })

export type BatchCheckPermissionBody = Schema.Schema.Type<typeof BatchCheckPermissionBodySchema>

export const CheckPermissionResultWithErrorSchema = Schema.Struct({
  allowed: Schema.Boolean.annotate({ description: 'whether the relation tuple is allowed' }),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'any error generated while checking the relation tuple',
    }),
  ),
}).annotate({ description: 'Check Permission Result With Error' })

export type CheckPermissionResultWithError = Schema.Schema.Type<
  typeof CheckPermissionResultWithErrorSchema
>

export const BatchCheckPermissionResultSchema = Schema.Struct({
  results: Schema.Array(CheckPermissionResultWithErrorSchema).annotate({
    description: 'An array of check results. The order aligns with the input order.',
  }),
}).annotate({ description: 'Batch Check Permission Result' })

export type BatchCheckPermissionResult = Schema.Schema.Type<typeof BatchCheckPermissionResultSchema>

export const CheckOplSyntaxBodySchema = Schema.String.annotate({
  description: 'Ory Permission Language Document',
})

export type CheckOplSyntaxBody = Schema.Schema.Type<typeof CheckOplSyntaxBodySchema>

export const CheckOplSyntaxResultSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(ParseErrorSchema).annotate({ description: 'The list of syntax errors' }),
  ),
})

export type CheckOplSyntaxResult = Schema.Schema.Type<typeof CheckOplSyntaxResultSchema>

export const CheckPermissionResultSchema = Schema.Struct({
  allowed: Schema.Boolean.annotate({ description: 'whether the relation tuple is allowed' }),
}).annotate({
  description: 'The content of the allowed field is mirrored in the HTTP status code.',
})

export type CheckPermissionResult = Schema.Schema.Type<typeof CheckPermissionResultSchema>

export const CreateRelationshipBodySchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String.annotate({ description: 'Namespace to query' })),
  object: Schema.optionalKey(Schema.String.annotate({ description: 'Object to query' })),
  relation: Schema.optionalKey(Schema.String.annotate({ description: 'Relation to query' })),
  subject_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
    }),
  ),
  subject_set: Schema.optionalKey(SubjectSetSchema),
}).annotate({ description: 'Create Relationship Request Body' })

export type CreateRelationshipBody = Schema.Schema.Type<typeof CreateRelationshipBodySchema>

export const GenericErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The status code', jsonSchemaExamples: [404] }),
  ),
  debug: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Debug information\n\nThis field is often not exposed to protect against leaking\nsensitive information.',
      jsonSchemaExamples: ['SQL field "foo" is not a bool.'],
    }),
  ),
  details: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({ description: 'Further error details' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The error ID\n\nUseful when trying to identify various errors in application logic.',
    }),
  ),
  message: Schema.String.annotate({
    description: "Error message\n\nThe error's message.",
    jsonSchemaExamples: ['The resource could not be found'],
  }),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable reason for the error',
      jsonSchemaExamples: ['User with ID 1234 does not exist.'],
    }),
  ),
  request: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The request ID\n\nThe request ID is often exposed internally in order to trace\nerrors across service architectures. This is often a UUID.',
      jsonSchemaExamples: ['d7ef54b1-ec15-46e6-bccb-524b82c035e6'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status description',
      jsonSchemaExamples: ['Not Found'],
    }),
  ),
})

export type GenericError = Schema.Schema.Type<typeof GenericErrorSchema>

export const ErrorGenericSchema = Schema.Struct({ error: GenericErrorSchema }).annotate({
  description: 'The standard Ory JSON API error format.',
})

export type ErrorGeneric = Schema.Schema.Type<typeof ErrorGenericSchema>

type ExpandedPermissionTreeType = {
  children?: readonly ExpandedPermissionTreeType[]
  tuple?: Schema.Schema.Type<typeof RelationshipSchema>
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

export const ExpandedPermissionTreeSchema: Schema.Codec<ExpandedPermissionTreeType, unknown> =
  Schema.Struct({
    children: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => ExpandedPermissionTreeSchema)).annotate({
        description: 'The children of the node, possibly none.',
      }),
    ),
    tuple: Schema.optionalKey(RelationshipSchema),
    type: Schema.Literals([
      'union',
      'exclusion',
      'intersection',
      'leaf',
      'tuple_to_subject_set',
      'computed_subject_set',
      'not',
      'unspecified',
    ]).annotate({
      description:
        'The type of the node.\nunion TreeNodeUnion\nexclusion TreeNodeExclusion\nintersection TreeNodeIntersection\nleaf TreeNodeLeaf\ntuple_to_subject_set TreeNodeTupleToSubjectSet\ncomputed_subject_set TreeNodeComputedSubjectSet\nnot TreeNodeNot\nunspecified TreeNodeUnspecified',
    }),
  })

export type ExpandedPermissionTree = Schema.Schema.Type<typeof ExpandedPermissionTreeSchema>

export const HealthNotReadyStatusSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Errors contains a list of errors that caused the not ready status.',
    }),
  ),
})

export type HealthNotReadyStatus = Schema.Schema.Type<typeof HealthNotReadyStatusSchema>

export const HealthStatusSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Status always contains "ok".' }),
  ),
})

export type HealthStatus = Schema.Schema.Type<typeof HealthStatusSchema>

export const NamespaceSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the namespace.' })),
})

export type Namespace = Schema.Schema.Type<typeof NamespaceSchema>

export const PostCheckPermissionBodySchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String.annotate({ description: 'Namespace to query' })),
  object: Schema.optionalKey(Schema.String.annotate({ description: 'Object to query' })),
  relation: Schema.optionalKey(Schema.String.annotate({ description: 'Relation to query' })),
  subject_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
    }),
  ),
  subject_set: Schema.optionalKey(SubjectSetSchema),
}).annotate({ description: 'Check Permission using Post Request Body' })

export type PostCheckPermissionBody = Schema.Schema.Type<typeof PostCheckPermissionBodySchema>

export const PostCheckPermissionOrErrorBodySchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String.annotate({ description: 'Namespace to query' })),
  object: Schema.optionalKey(Schema.String.annotate({ description: 'Object to query' })),
  relation: Schema.optionalKey(Schema.String.annotate({ description: 'Relation to query' })),
  subject_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
    }),
  ),
  subject_set: Schema.optionalKey(SubjectSetSchema),
}).annotate({ description: 'Post Check Permission Or Error Body' })

export type PostCheckPermissionOrErrorBody = Schema.Schema.Type<
  typeof PostCheckPermissionOrErrorBodySchema
>

export const RelationQuerySchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String.annotate({ description: 'Namespace to query' })),
  object: Schema.optionalKey(Schema.String.annotate({ description: 'Object to query' })),
  relation: Schema.optionalKey(Schema.String.annotate({ description: 'Relation to query' })),
  subject_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
    }),
  ),
  subject_set: Schema.optionalKey(SubjectSetSchema),
}).annotate({ description: 'Relation Query' })

export type RelationQuery = Schema.Schema.Type<typeof RelationQuerySchema>

export const RelationshipNamespacesSchema = Schema.Struct({
  namespaces: Schema.optionalKey(Schema.Array(NamespaceSchema)),
}).annotate({ description: 'Relationship Namespace List' })

export type RelationshipNamespaces = Schema.Schema.Type<typeof RelationshipNamespacesSchema>

export const RelationshipPatchSchema = Schema.Struct({
  action: Schema.optionalKey(Schema.Literals(['insert', 'delete'])),
  relation_tuple: Schema.optionalKey(RelationshipSchema),
}).annotate({ description: 'Payload for patching a relationship' })

export type RelationshipPatch = Schema.Schema.Type<typeof RelationshipPatchSchema>

export const RelationshipsSchema = Schema.Struct({
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The opaque token to provide in a subsequent request\nto get the next page. It is the empty string iff this is\nthe last page.',
    }),
  ),
  relation_tuples: Schema.optionalKey(Schema.Array(RelationshipSchema)),
}).annotate({ description: 'Paginated Relationship List' })

export type Relationships = Schema.Schema.Type<typeof RelationshipsSchema>

export const UnexpectedErrorSchema = Schema.String

export type UnexpectedError = Schema.Schema.Type<typeof UnexpectedErrorSchema>

export const VersionSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.String.annotate({ description: "Version is the service's version." }),
  ),
})

export type Version = Schema.Schema.Type<typeof VersionSchema>

export const EmptyResponseResponse = {
  description:
    'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
}

export const putAdminRelationTuplesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateRelationshipBodySchema),
  response: Schema.toStandardSchemaV1(RelationshipSchema),
})

export const deleteAdminRelationTuplesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      namespace: Schema.optionalKey(Schema.String),
      object: Schema.optionalKey(Schema.String),
      relation: Schema.optionalKey(Schema.String),
      subject_id: Schema.optionalKey(Schema.String),
      'subject_set.namespace': Schema.optionalKey(Schema.String),
      'subject_set.object': Schema.optionalKey(Schema.String),
      'subject_set.relation': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchAdminRelationTuplesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(RelationshipPatchSchema)),
})

export const getHealthAliveHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.String.annotate({ description: 'Always "ok".' }) }),
  ),
})

export const getHealthReadyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.String.annotate({ description: 'Always "ok".' }) }),
  ),
})

export const getNamespacesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(RelationshipNamespacesSchema),
})

export const postOplSyntaxCheckHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CheckOplSyntaxResultSchema),
})

export const getRelationTuplesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(250n))),
      page_token: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      object: Schema.optionalKey(Schema.String),
      relation: Schema.optionalKey(Schema.String),
      subject_id: Schema.optionalKey(Schema.String),
      'subject_set.namespace': Schema.optionalKey(Schema.String),
      'subject_set.object': Schema.optionalKey(Schema.String),
      'subject_set.relation': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RelationshipsSchema),
})

export const postRelationTuplesBatchCheckHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'max-depth': Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchCheckPermissionBodySchema),
  response: Schema.toStandardSchemaV1(BatchCheckPermissionResultSchema),
})

export const getRelationTuplesCheckHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      namespace: Schema.optionalKey(Schema.String),
      object: Schema.optionalKey(Schema.String),
      relation: Schema.optionalKey(Schema.String),
      subject_id: Schema.optionalKey(Schema.String),
      'subject_set.namespace': Schema.optionalKey(Schema.String),
      'subject_set.object': Schema.optionalKey(Schema.String),
      'subject_set.relation': Schema.optionalKey(Schema.String),
      'max-depth': Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CheckPermissionResultSchema),
})

export const postRelationTuplesCheckHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'max-depth': Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PostCheckPermissionOrErrorBodySchema),
  response: Schema.toStandardSchemaV1(CheckPermissionResultSchema),
})

export const getRelationTuplesCheckOpenapiHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      namespace: Schema.optionalKey(Schema.String),
      object: Schema.optionalKey(Schema.String),
      relation: Schema.optionalKey(Schema.String),
      subject_id: Schema.optionalKey(Schema.String),
      'subject_set.namespace': Schema.optionalKey(Schema.String),
      'subject_set.object': Schema.optionalKey(Schema.String),
      'subject_set.relation': Schema.optionalKey(Schema.String),
      'max-depth': Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CheckPermissionResultSchema),
})

export const postRelationTuplesCheckOpenapiHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'max-depth': Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PostCheckPermissionBodySchema),
  response: Schema.toStandardSchemaV1(CheckPermissionResultSchema),
})

export const getRelationTuplesExpandHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      namespace: Schema.String,
      object: Schema.String,
      relation: Schema.String,
      'max-depth': Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExpandedPermissionTreeSchema),
})

export const getVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ version: Schema.String.annotate({ description: 'The version of Ory Keto.' }) }),
  ),
})
