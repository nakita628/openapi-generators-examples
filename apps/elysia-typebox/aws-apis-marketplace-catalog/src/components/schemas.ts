import { t } from 'elysia'

export const ResourceIdSchema = t.String({ pattern: '^[\\w\\-]+$', minLength: 1, maxLength: 255 })

export const ARNSchema = t.String({ pattern: '^[a-zA-Z0-9:*/-]+$', minLength: 1, maxLength: 2048 })

export const CancelChangeSetResponseSchema = t.Object({
  ChangeSetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  ChangeSetArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
})

export const InternalServiceExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ResourceInUseExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const DeleteResourcePolicyResponseSchema = t.Object({})

export const ChangeSetNameSchema = t.String({
  pattern: '^[\\w\\s+=.:@-]+$',
  minLength: 1,
  maxLength: 100,
})

export const DateTimeISO8601Schema = t.String({
  pattern:
    '^([\\d]{4})\\-(1[0-2]|0[1-9])\\-(3[01]|0[1-9]|[12][\\d])T(2[0-3]|[01][\\d]):([0-5][\\d]):([0-5][\\d])Z$',
  minLength: 20,
  maxLength: 20,
})

export const ChangeStatusSchema = t.UnionEnum(
  ['PREPARING', 'APPLYING', 'SUCCEEDED', 'CANCELLED', 'FAILED'],
  { default: undefined },
)

export const FailureCodeSchema = t.UnionEnum(['CLIENT_ERROR', 'SERVER_FAULT'], {
  default: undefined,
})

export const ExceptionMessageContentSchema = t.String({
  pattern: '^(.)+$',
  minLength: 1,
  maxLength: 2048,
})

export const ChangeTypeSchema = t.String({ pattern: '^[A-Z][\\w]*$', minLength: 1, maxLength: 255 })

export const EntityTypeSchema = t.String({ pattern: '^[a-zA-Z]+$', minLength: 1, maxLength: 255 })

export const IdentifierSchema = t.String({ pattern: '^[\\w\\-@]+$', minLength: 1, maxLength: 255 })

export const EntitySchema = t.Object(
  {
    Type: t.Intersect([EntityTypeSchema, t.Unknown()]),
    Identifier: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
  },
  {
    description:
      'An entity contains data that describes your product, its supported features, and how it can be used or launched by your customer. ',
  },
)

export const JsonSchema = t.String({
  pattern: '^[\\s]*\\{[\\s\\S]*\\}[\\s]*$',
  minLength: 2,
  maxLength: 16384,
})

export const ErrorCodeStringSchema = t.String({
  pattern: '^[a-zA-Z_]+$',
  minLength: 1,
  maxLength: 72,
})

export const ErrorDetailSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([ErrorCodeStringSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ExceptionMessageContentSchema, t.Unknown()])),
  },
  { description: 'Details about the error.' },
)

export const ErrorDetailListSchema = t.Array(ErrorDetailSchema)

export const ChangeNameSchema = t.String({ pattern: '^[a-zA-Z]$', minLength: 1, maxLength: 72 })

export const ChangeSummarySchema = t.Object(
  {
    ChangeType: t.Optional(t.Intersect([ChangeTypeSchema, t.Unknown()])),
    Entity: t.Optional(t.Intersect([EntitySchema, t.Unknown()])),
    Details: t.Optional(t.Intersect([JsonSchema, t.Unknown()])),
    ErrorDetailList: t.Optional(t.Intersect([ErrorDetailListSchema, t.Unknown()])),
    ChangeName: t.Optional(t.Intersect([ChangeNameSchema, t.Unknown()])),
  },
  {
    description:
      "This object is a container for common summary information about the change. The summary doesn't contain the whole change structure.",
  },
)

export const ChangeSetDescriptionSchema = t.Array(ChangeSummarySchema)

export const DescribeChangeSetResponseSchema = t.Object({
  ChangeSetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  ChangeSetArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  ChangeSetName: t.Optional(t.Intersect([ChangeSetNameSchema, t.Unknown()])),
  StartTime: t.Optional(t.Intersect([DateTimeISO8601Schema, t.Unknown()])),
  EndTime: t.Optional(t.Intersect([DateTimeISO8601Schema, t.Unknown()])),
  Status: t.Optional(t.Intersect([ChangeStatusSchema, t.Unknown()])),
  FailureCode: t.Optional(t.Intersect([FailureCodeSchema, t.Unknown()])),
  FailureDescription: t.Optional(t.Intersect([ExceptionMessageContentSchema, t.Unknown()])),
  ChangeSet: t.Optional(t.Intersect([ChangeSetDescriptionSchema, t.Unknown()])),
})

export const DescribeEntityResponseSchema = t.Object({
  EntityType: t.Optional(t.Intersect([EntityTypeSchema, t.Unknown()])),
  EntityIdentifier: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
  EntityArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  LastModifiedDate: t.Optional(t.Intersect([DateTimeISO8601Schema, t.Unknown()])),
  Details: t.Optional(t.Intersect([JsonSchema, t.Unknown()])),
})

export const ResourceNotSupportedExceptionSchema = t.Unknown()

export const ResourcePolicyJsonSchema = t.String({
  pattern: '^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$',
  minLength: 1,
  maxLength: 10240,
})

export const GetResourcePolicyResponseSchema = t.Object({
  Policy: t.Optional(t.Intersect([ResourcePolicyJsonSchema, t.Unknown()])),
})

export const ResourceIdListSchema = t.Array(ResourceIdSchema)

export const ChangeSetSummaryListItemSchema = t.Object(
  {
    ChangeSetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ChangeSetArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    ChangeSetName: t.Optional(t.Intersect([ChangeSetNameSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateTimeISO8601Schema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([DateTimeISO8601Schema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ChangeStatusSchema, t.Unknown()])),
    EntityIdList: t.Optional(t.Intersect([ResourceIdListSchema, t.Unknown()])),
    FailureCode: t.Optional(t.Intersect([FailureCodeSchema, t.Unknown()])),
  },
  {
    description:
      'A summary of a change set returned in a list of change sets when the <code>ListChangeSets</code> action is called.',
  },
)

export const ChangeSetSummaryListSchema = t.Array(ChangeSetSummaryListItemSchema)

export const NextTokenSchema = t.String({
  pattern: '^[\\w+=.:@\\-\\/]$',
  minLength: 1,
  maxLength: 2048,
})

export const ListChangeSetsResponseSchema = t.Object({
  ChangeSetSummaryList: t.Optional(t.Intersect([ChangeSetSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const FilterNameSchema = t.String({ pattern: '^[a-zA-Z]+$', minLength: 1, maxLength: 255 })

export const FilterValueContentSchema = t.String({
  pattern: '^(.)+$',
  minLength: 1,
  maxLength: 255,
})

export const ValueListSchema = t.Array(FilterValueContentSchema, { minItems: 1, maxItems: 10 })

export const FilterSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([FilterNameSchema, t.Unknown()])),
    ValueList: t.Optional(t.Intersect([ValueListSchema, t.Unknown()])),
  },
  {
    description:
      'A filter object, used to optionally filter results from calls to the <code>ListEntities</code> and <code>ListChangeSets</code> actions.',
  },
)

export const SortBySchema = t.String({ pattern: '^[a-zA-Z]+$', minLength: 1, maxLength: 255 })

export const SortOrderSchema = t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })

export const EntityNameStringSchema = t.String({
  pattern: '^\\\\S+[\\\\S\\\\s]*',
  minLength: 1,
  maxLength: 255,
})

export const VisibilityValueSchema = t.String({
  pattern: '^[a-zA-Z]+$',
  minLength: 1,
  maxLength: 64,
})

export const EntitySummarySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([EntityNameStringSchema, t.Unknown()])),
    EntityType: t.Optional(t.Intersect([EntityTypeSchema, t.Unknown()])),
    EntityId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    EntityArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateTimeISO8601Schema, t.Unknown()])),
    Visibility: t.Optional(t.Intersect([VisibilityValueSchema, t.Unknown()])),
  },
  {
    description:
      "This object is a container for common summary information about the entity. The summary doesn't contain the whole entity structure, but it does contain information common across all entities.",
  },
)

export const EntitySummaryListSchema = t.Array(EntitySummarySchema)

export const ListEntitiesResponseSchema = t.Object({
  EntitySummaryList: t.Optional(t.Intersect([EntitySummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ResourceARNSchema = t.String({
  pattern: '^arn:[\\w+=/,.@-]+:aws-marketplace:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(/[\\w+=,.@-]+)*$',
  minLength: 1,
  maxLength: 255,
})

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  { description: 'A list of objects specifying each key name and value.' },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 1, maxItems: 200 })

export const ListTagsForResourceResponseSchema = t.Object({
  ResourceArn: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const PutResourcePolicyResponseSchema = t.Object({})

export const StartChangeSetResponseSchema = t.Object({
  ChangeSetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  ChangeSetArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
})

export const ChangeSchema = t.Object(
  {
    ChangeType: t.Intersect([ChangeTypeSchema, t.Unknown()]),
    Entity: t.Intersect([EntitySchema, t.Unknown()]),
    EntityTags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    Details: t.Intersect([JsonSchema, t.Unknown()]),
    ChangeName: t.Optional(t.Intersect([ChangeNameSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains the <code>ChangeType</code>, <code>Details</code>, and <code>Entity</code>.',
  },
)

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const CatalogSchema = t.String({ pattern: '^[a-zA-Z]+$', minLength: 1, maxLength: 64 })

export const CancelChangeSetRequestSchema = t.Object({}, { title: 'CancelChangeSetRequest' })

export const ClientRequestTokenSchema = t.String({
  pattern: '^[!-~]+$',
  minLength: 1,
  maxLength: 64,
})

export const DeleteResourcePolicyRequestSchema = t.Object(
  {},
  { title: 'DeleteResourcePolicyRequest' },
)

export const DescribeChangeSetRequestSchema = t.Object({}, { title: 'DescribeChangeSetRequest' })

export const DescribeEntityRequestSchema = t.Object({}, { title: 'DescribeEntityRequest' })

export const FilterListSchema = t.Array(FilterSchema, { minItems: 1, maxItems: 8 })

export const GetResourcePolicyRequestSchema = t.Object({}, { title: 'GetResourcePolicyRequest' })

export const ListChangeSetsMaxResultIntegerSchema = t.Integer({ minimum: 1, maximum: 20 })

export const SortSchema = t.Object(
  {
    SortBy: t.Optional(t.Intersect([SortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
  },
)

export const ListChangeSetsRequestSchema = t.Object(
  {
    Catalog: t.Intersect([CatalogSchema, t.Unknown()]),
    FilterList: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    Sort: t.Optional(t.Intersect([SortSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListChangeSetsMaxResultIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListChangeSetsRequest' },
)

export const ListEntitiesMaxResultIntegerSchema = t.Integer({ minimum: 1, maximum: 50 })

export const OwnershipTypeSchema = t.UnionEnum(['SELF', 'SHARED'], { default: undefined })

export const ListEntitiesRequestSchema = t.Object(
  {
    Catalog: t.Intersect([CatalogSchema, t.Unknown()]),
    EntityType: t.Intersect([EntityTypeSchema, t.Unknown()]),
    FilterList: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    Sort: t.Optional(t.Intersect([SortSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListEntitiesMaxResultIntegerSchema, t.Unknown()])),
    OwnershipType: t.Optional(OwnershipTypeSchema),
  },
  { title: 'ListEntitiesRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceARNSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const PutResourcePolicyRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceARNSchema, t.Unknown()]),
    Policy: t.Intersect([ResourcePolicyJsonSchema, t.Unknown()]),
  },
  { title: 'PutResourcePolicyRequest' },
)

export const RequestedChangeListSchema = t.Array(ChangeSchema, { minItems: 1, maxItems: 20 })

export const StartChangeSetRequestSchema = t.Object(
  {
    Catalog: t.Intersect([CatalogSchema, t.Unknown()]),
    ChangeSet: t.Intersect([RequestedChangeListSchema, t.Unknown()]),
    ChangeSetName: t.Optional(t.Intersect([ChangeSetNameSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    ChangeSetTags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'StartChangeSetRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 200 })

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceARNSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceARNSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)
