import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DefaultErrorSchema = z
  .any()
  .meta({
    description:
      'From https://go.dev/wiki/CodeReviewComments#receiver-type:\n> Can function or methods, either concurrently or when called from this method, be mutating the receiver? A value type creates a copy of the receiver when the method is invoked, so outside updates will not be applied to this receiver. If changes must be visible in the original receiver, the receiver must be a pointer.\n> If the receiver is a struct, array or slice and any of its elements is a pointer to something that might be mutating,\n> prefer a pointer receiver, as it will make the intention clearer to the reader.\n> Don’t mix receiver types. Choose either pointers or struct types for all available methods.',
  })

export type DefaultError = z.infer<typeof DefaultErrorSchema>

export const SourcePositionSchema = z.object({
  Line: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  column: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type SourcePosition = z.infer<typeof SourcePositionSchema>

export const ParseErrorSchema = z.object({
  end: SourcePositionSchema.exactOptional(),
  message: z.string().exactOptional(),
  start: SourcePositionSchema.exactOptional(),
})

export type ParseError = z.infer<typeof ParseErrorSchema>

export const UUIDSchema = z.string()

export type UUID = z.infer<typeof UUIDSchema>

export const SubjectSetSchema = z.object({
  namespace: z.string().meta({ description: 'Namespace of the Subject Set' }),
  object: z.string().meta({ description: 'Object of the Subject Set' }),
  relation: z.string().meta({ description: 'Relation of the Subject Set' }),
})

export type SubjectSet = z.infer<typeof SubjectSetSchema>

export const RelationshipSchema = z
  .object({
    namespace: z.string().meta({ description: 'Namespace of the Relation Tuple' }),
    object: z.string().meta({ description: 'Object of the Relation Tuple' }),
    relation: z.string().meta({ description: 'Relation of the Relation Tuple' }),
    subject_id: z
      .string()
      .meta({
        description:
          'SubjectID of the Relation Tuple\n\nEither SubjectSet or SubjectID can be provided.',
      })
      .exactOptional(),
    subject_set: SubjectSetSchema.exactOptional(),
  })
  .meta({ description: 'Relationship' })

export type Relationship = z.infer<typeof RelationshipSchema>

export const BatchCheckPermissionBodySchema = z
  .object({ tuples: z.array(RelationshipSchema).exactOptional() })
  .meta({ description: 'Batch Check Permission Body' })

export type BatchCheckPermissionBody = z.infer<typeof BatchCheckPermissionBodySchema>

export const CheckPermissionResultWithErrorSchema = z
  .object({
    allowed: z.boolean().meta({ description: 'whether the relation tuple is allowed' }),
    error: z
      .string()
      .meta({ description: 'any error generated while checking the relation tuple' })
      .exactOptional(),
  })
  .meta({ description: 'Check Permission Result With Error' })

export type CheckPermissionResultWithError = z.infer<typeof CheckPermissionResultWithErrorSchema>

export const BatchCheckPermissionResultSchema = z
  .object({
    results: z
      .array(CheckPermissionResultWithErrorSchema)
      .meta({ description: 'An array of check results. The order aligns with the input order.' }),
  })
  .meta({ description: 'Batch Check Permission Result' })

export type BatchCheckPermissionResult = z.infer<typeof BatchCheckPermissionResultSchema>

export const CheckOplSyntaxBodySchema = z
  .string()
  .meta({ description: 'Ory Permission Language Document' })

export type CheckOplSyntaxBody = z.infer<typeof CheckOplSyntaxBodySchema>

export const CheckOplSyntaxResultSchema = z.object({
  errors: z
    .array(ParseErrorSchema)
    .meta({ description: 'The list of syntax errors' })
    .exactOptional(),
})

export type CheckOplSyntaxResult = z.infer<typeof CheckOplSyntaxResultSchema>

export const CheckPermissionResultSchema = z
  .object({ allowed: z.boolean().meta({ description: 'whether the relation tuple is allowed' }) })
  .meta({ description: 'The content of the allowed field is mirrored in the HTTP status code.' })

export type CheckPermissionResult = z.infer<typeof CheckPermissionResultSchema>

export const CreateRelationshipBodySchema = z
  .object({
    namespace: z.string().meta({ description: 'Namespace to query' }).exactOptional(),
    object: z.string().meta({ description: 'Object to query' }).exactOptional(),
    relation: z.string().meta({ description: 'Relation to query' }).exactOptional(),
    subject_id: z
      .string()
      .meta({
        description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
      })
      .exactOptional(),
    subject_set: SubjectSetSchema.exactOptional(),
  })
  .meta({ description: 'Create Relationship Request Body' })

export type CreateRelationshipBody = z.infer<typeof CreateRelationshipBodySchema>

export const GenericErrorSchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The status code', examples: [404] })
    .exactOptional(),
  debug: z
    .string()
    .meta({
      description:
        'Debug information\n\nThis field is often not exposed to protect against leaking\nsensitive information.',
      examples: ['SQL field "foo" is not a bool.'],
    })
    .exactOptional(),
  details: z
    .record(z.string(), z.any())
    .meta({ description: 'Further error details' })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'The error ID\n\nUseful when trying to identify various errors in application logic.',
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: "Error message\n\nThe error's message.",
      examples: ['The resource could not be found'],
    }),
  reason: z
    .string()
    .meta({
      description: 'A human-readable reason for the error',
      examples: ['User with ID 1234 does not exist.'],
    })
    .exactOptional(),
  request: z
    .string()
    .meta({
      description:
        'The request ID\n\nThe request ID is often exposed internally in order to trace\nerrors across service architectures. This is often a UUID.',
      examples: ['d7ef54b1-ec15-46e6-bccb-524b82c035e6'],
    })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'The status description', examples: ['Not Found'] })
    .exactOptional(),
})

export type GenericError = z.infer<typeof GenericErrorSchema>

export const ErrorGenericSchema = z
  .object({ error: GenericErrorSchema })
  .meta({ description: 'The standard Ory JSON API error format.' })

export type ErrorGeneric = z.infer<typeof ErrorGenericSchema>

type ExpandedPermissionTreeType = {
  children?: ExpandedPermissionTreeType[]
  tuple?: z.infer<typeof RelationshipSchema>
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

export const ExpandedPermissionTreeSchema: z.ZodType<ExpandedPermissionTreeType> = z.object({
  children: z
    .array(z.lazy(() => ExpandedPermissionTreeSchema))
    .meta({ description: 'The children of the node, possibly none.' })
    .exactOptional(),
  tuple: RelationshipSchema.exactOptional(),
  type: z
    .enum([
      'union',
      'exclusion',
      'intersection',
      'leaf',
      'tuple_to_subject_set',
      'computed_subject_set',
      'not',
      'unspecified',
    ])
    .meta({
      description:
        'The type of the node.\nunion TreeNodeUnion\nexclusion TreeNodeExclusion\nintersection TreeNodeIntersection\nleaf TreeNodeLeaf\ntuple_to_subject_set TreeNodeTupleToSubjectSet\ncomputed_subject_set TreeNodeComputedSubjectSet\nnot TreeNodeNot\nunspecified TreeNodeUnspecified',
    }),
})

export type ExpandedPermissionTree = z.infer<typeof ExpandedPermissionTreeSchema>

export const HealthNotReadyStatusSchema = z.object({
  errors: z
    .record(z.string(), z.string())
    .meta({ description: 'Errors contains a list of errors that caused the not ready status.' })
    .exactOptional(),
})

export type HealthNotReadyStatus = z.infer<typeof HealthNotReadyStatusSchema>

export const HealthStatusSchema = z.object({
  status: z.string().meta({ description: 'Status always contains "ok".' }).exactOptional(),
})

export type HealthStatus = z.infer<typeof HealthStatusSchema>

export const NamespaceSchema = z.object({
  name: z.string().meta({ description: 'Name of the namespace.' }).exactOptional(),
})

export type Namespace = z.infer<typeof NamespaceSchema>

export const PostCheckPermissionBodySchema = z
  .object({
    namespace: z.string().meta({ description: 'Namespace to query' }).exactOptional(),
    object: z.string().meta({ description: 'Object to query' }).exactOptional(),
    relation: z.string().meta({ description: 'Relation to query' }).exactOptional(),
    subject_id: z
      .string()
      .meta({
        description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
      })
      .exactOptional(),
    subject_set: SubjectSetSchema.exactOptional(),
  })
  .meta({ description: 'Check Permission using Post Request Body' })

export type PostCheckPermissionBody = z.infer<typeof PostCheckPermissionBodySchema>

export const PostCheckPermissionOrErrorBodySchema = z
  .object({
    namespace: z.string().meta({ description: 'Namespace to query' }).exactOptional(),
    object: z.string().meta({ description: 'Object to query' }).exactOptional(),
    relation: z.string().meta({ description: 'Relation to query' }).exactOptional(),
    subject_id: z
      .string()
      .meta({
        description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
      })
      .exactOptional(),
    subject_set: SubjectSetSchema.exactOptional(),
  })
  .meta({ description: 'Post Check Permission Or Error Body' })

export type PostCheckPermissionOrErrorBody = z.infer<typeof PostCheckPermissionOrErrorBodySchema>

export const RelationQuerySchema = z
  .object({
    namespace: z.string().meta({ description: 'Namespace to query' }).exactOptional(),
    object: z.string().meta({ description: 'Object to query' }).exactOptional(),
    relation: z.string().meta({ description: 'Relation to query' }).exactOptional(),
    subject_id: z
      .string()
      .meta({
        description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
      })
      .exactOptional(),
    subject_set: SubjectSetSchema.exactOptional(),
  })
  .meta({ description: 'Relation Query' })

export type RelationQuery = z.infer<typeof RelationQuerySchema>

export const RelationshipNamespacesSchema = z
  .object({ namespaces: z.array(NamespaceSchema).exactOptional() })
  .meta({ description: 'Relationship Namespace List' })

export type RelationshipNamespaces = z.infer<typeof RelationshipNamespacesSchema>

export const RelationshipPatchSchema = z
  .object({
    action: z.enum(['insert', 'delete']).exactOptional(),
    relation_tuple: RelationshipSchema.exactOptional(),
  })
  .meta({ description: 'Payload for patching a relationship' })

export type RelationshipPatch = z.infer<typeof RelationshipPatchSchema>

export const RelationshipsSchema = z
  .object({
    next_page_token: z
      .string()
      .meta({
        description:
          'The opaque token to provide in a subsequent request\nto get the next page. It is the empty string iff this is\nthe last page.',
      })
      .exactOptional(),
    relation_tuples: z.array(RelationshipSchema).exactOptional(),
  })
  .meta({ description: 'Paginated Relationship List' })

export type Relationships = z.infer<typeof RelationshipsSchema>

export const UnexpectedErrorSchema = z.string()

export type UnexpectedError = z.infer<typeof UnexpectedErrorSchema>

export const VersionSchema = z.object({
  version: z.string().meta({ description: "Version is the service's version." }).exactOptional(),
})

export type Version = z.infer<typeof VersionSchema>

export const EmptyResponseResponse = {
  description:
    'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
}

export const putAdminRelationTuplesHandler = defineHandler({
  json: CreateRelationshipBodySchema,
  response: RelationshipSchema,
})

export const deleteAdminRelationTuplesHandler = defineHandler({
  query: z.object({
    namespace: z.string().exactOptional(),
    object: z.string().exactOptional(),
    relation: z.string().exactOptional(),
    subject_id: z.string().exactOptional(),
    'subject_set.namespace': z.string().exactOptional(),
    'subject_set.object': z.string().exactOptional(),
    'subject_set.relation': z.string().exactOptional(),
  }),
})

export const patchAdminRelationTuplesHandler = defineHandler({
  json: z.array(RelationshipPatchSchema),
})

export const getHealthAliveHandler = defineHandler({
  response: z.object({ status: z.string().meta({ description: 'Always "ok".' }) }),
})

export const getHealthReadyHandler = defineHandler({
  response: z.object({ status: z.string().meta({ description: 'Always "ok".' }) }),
})

export const getNamespacesHandler = defineHandler({ response: RelationshipNamespacesSchema })

export const postOplSyntaxCheckHandler = defineHandler({ response: CheckOplSyntaxResultSchema })

export const getRelationTuplesHandler = defineHandler({
  query: z.object({
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(250n).exactOptional(),
    page_token: z.string().exactOptional(),
    namespace: z.string().exactOptional(),
    object: z.string().exactOptional(),
    relation: z.string().exactOptional(),
    subject_id: z.string().exactOptional(),
    'subject_set.namespace': z.string().exactOptional(),
    'subject_set.object': z.string().exactOptional(),
    'subject_set.relation': z.string().exactOptional(),
  }),
  response: RelationshipsSchema,
})

export const postRelationTuplesBatchCheckHandler = defineHandler({
  query: z.object({ 'max-depth': z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  json: BatchCheckPermissionBodySchema,
  response: BatchCheckPermissionResultSchema,
})

export const getRelationTuplesCheckHandler = defineHandler({
  query: z.object({
    namespace: z.string().exactOptional(),
    object: z.string().exactOptional(),
    relation: z.string().exactOptional(),
    subject_id: z.string().exactOptional(),
    'subject_set.namespace': z.string().exactOptional(),
    'subject_set.object': z.string().exactOptional(),
    'subject_set.relation': z.string().exactOptional(),
    'max-depth': z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: CheckPermissionResultSchema,
})

export const postRelationTuplesCheckHandler = defineHandler({
  query: z.object({ 'max-depth': z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  json: PostCheckPermissionOrErrorBodySchema,
  response: CheckPermissionResultSchema,
})

export const getRelationTuplesCheckOpenapiHandler = defineHandler({
  query: z.object({
    namespace: z.string().exactOptional(),
    object: z.string().exactOptional(),
    relation: z.string().exactOptional(),
    subject_id: z.string().exactOptional(),
    'subject_set.namespace': z.string().exactOptional(),
    'subject_set.object': z.string().exactOptional(),
    'subject_set.relation': z.string().exactOptional(),
    'max-depth': z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: CheckPermissionResultSchema,
})

export const postRelationTuplesCheckOpenapiHandler = defineHandler({
  query: z.object({ 'max-depth': z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  json: PostCheckPermissionBodySchema,
  response: CheckPermissionResultSchema,
})

export const getRelationTuplesExpandHandler = defineHandler({
  query: z.object({
    namespace: z.string(),
    object: z.string(),
    relation: z.string(),
    'max-depth': z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: ExpandedPermissionTreeSchema,
})

export const getVersionHandler = defineHandler({
  response: z.object({ version: z.string().meta({ description: 'The version of Ory Keto.' }) }),
})
