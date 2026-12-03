import { t } from 'elysia'

export const StringSchema = t.String()

export const DiscovererStateSchema = t.UnionEnum(['STARTED', 'STOPPED'], { default: undefined })

export const BooleanSchema = t.Boolean()

export const TagsSchema = t.Record(t.String(), StringSchema, {
  description: 'Key-value pairs associated with a resource.',
})

export const CreateDiscovererResponseSchema = t.Object({
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DiscovererArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DiscovererId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([DiscovererStateSchema, t.Unknown()])),
  CrossAccount: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const BadRequestExceptionSchema = t.Unknown()

export const InternalServerErrorExceptionSchema = t.Unknown()

export const UnauthorizedExceptionSchema = t.Unknown()

export const ForbiddenExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const CreateRegistryResponseSchema = t.Object({
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RegistryArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RegistryName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const TimestampIso8601Schema = t.Date()

export const CreateSchemaResponseSchema = t.Object({
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastModified: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  SchemaArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SchemaName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SchemaVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  VersionCreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
})

export const NotFoundExceptionSchema = t.Unknown()

export const CodeGenerationStatusSchema = t.UnionEnum(
  ['CREATE_IN_PROGRESS', 'CREATE_COMPLETE', 'CREATE_FAILED'],
  { default: undefined },
)

export const DescribeCodeBindingResponseSchema = t.Object({
  CreationDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  LastModified: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  SchemaVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([CodeGenerationStatusSchema, t.Unknown()])),
})

export const TooManyRequestsExceptionSchema = t.Unknown()

export const DescribeDiscovererResponseSchema = t.Object({
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DiscovererArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DiscovererId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([DiscovererStateSchema, t.Unknown()])),
  CrossAccount: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const DescribeRegistryResponseSchema = t.Object({
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RegistryArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RegistryName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const DescribeSchemaResponseSchema = t.Object({
  Content: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastModified: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  SchemaArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SchemaName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SchemaVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  VersionCreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
})

export const ExportSchemaResponseSchema = t.Object({
  Content: t.Optional(StringSchema),
  SchemaArn: t.Optional(StringSchema),
  SchemaName: t.Optional(StringSchema),
  SchemaVersion: t.Optional(StringSchema),
  Type: t.Optional(StringSchema),
})

export const BodySchema = t.String()

export const GetCodeBindingSourceResponseSchema = t.Object({ Body: t.Optional(BodySchema) })

export const GetDiscoveredSchemaResponseSchema = t.Object({
  Content: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetDiscoveredSchemaVersionItemInputSchema = t.String({
  minLength: 1,
  maxLength: 100000,
})

export const GetResourcePolicyResponseSchema = t.Object({
  Policy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RevisionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DiscovererSummarySchema = t.Object({
  DiscovererArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DiscovererId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([DiscovererStateSchema, t.Unknown()])),
  CrossAccount: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const ListOfDiscovererSummarySchema = t.Array(DiscovererSummarySchema)

export const ListDiscoverersResponseSchema = t.Object({
  Discoverers: t.Optional(t.Intersect([ListOfDiscovererSummarySchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RegistrySummarySchema = t.Object({
  RegistryArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RegistryName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const ListOfRegistrySummarySchema = t.Array(RegistrySummarySchema)

export const ListRegistriesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Registries: t.Optional(t.Intersect([ListOfRegistrySummarySchema, t.Unknown()])),
})

export const TypeSchema = t.UnionEnum(['OpenApi3', 'JSONSchemaDraft4'], { default: undefined })

export const SchemaVersionSummarySchema = t.Object({
  SchemaArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SchemaName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SchemaVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
})

export const ListOfSchemaVersionSummarySchema = t.Array(SchemaVersionSummarySchema)

export const ListSchemaVersionsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SchemaVersions: t.Optional(t.Intersect([ListOfSchemaVersionSummarySchema, t.Unknown()])),
})

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const SchemaSummarySchema = t.Object(
  {
    LastModified: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    SchemaArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SchemaName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    VersionCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'A summary of schema details.' },
)

export const ListOfSchemaSummarySchema = t.Array(SchemaSummarySchema)

export const ListSchemasResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Schemas: t.Optional(t.Intersect([ListOfSchemaSummarySchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const PutCodeBindingResponseSchema = t.Object({
  CreationDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  LastModified: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  SchemaVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([CodeGenerationStatusSchema, t.Unknown()])),
})

export const GoneExceptionSchema = t.Unknown()

export const PutResourcePolicyResponseSchema = t.Object({
  Policy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RevisionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PreconditionFailedExceptionSchema = t.Unknown()

export const SearchSchemaVersionSummarySchema = t.Object({
  CreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  SchemaVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
})

export const ListOfSearchSchemaVersionSummarySchema = t.Array(SearchSchemaVersionSummarySchema)

export const SearchSchemaSummarySchema = t.Object({
  RegistryName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SchemaArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SchemaName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SchemaVersions: t.Optional(t.Intersect([ListOfSearchSchemaVersionSummarySchema, t.Unknown()])),
})

export const ListOfSearchSchemaSummarySchema = t.Array(SearchSchemaSummarySchema)

export const SearchSchemasResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Schemas: t.Optional(t.Intersect([ListOfSearchSchemaSummarySchema, t.Unknown()])),
})

export const StartDiscovererResponseSchema = t.Object({
  DiscovererId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([DiscovererStateSchema, t.Unknown()])),
})

export const StopDiscovererResponseSchema = t.Object({
  DiscovererId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([DiscovererStateSchema, t.Unknown()])),
})

export const UpdateDiscovererResponseSchema = t.Object({
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DiscovererArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DiscovererId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([DiscovererStateSchema, t.Unknown()])),
  CrossAccount: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const UpdateRegistryResponseSchema = t.Object({
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RegistryArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RegistryName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const UpdateSchemaResponseSchema = t.Object({
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastModified: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  SchemaArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SchemaName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SchemaVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  VersionCreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
})

export const StringMin0Max256Schema = t.String({ minLength: 0, maxLength: 256 })

export const StringMin20Max1600Schema = t.String({ minLength: 20, maxLength: 1600 })

export const CreateDiscovererRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringMin0Max256Schema, t.Unknown()])),
    SourceArn: t.Intersect([StringMin20Max1600Schema, t.Unknown()]),
    CrossAccount: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateDiscovererRequest', description: '' },
)

export const CreateRegistryRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringMin0Max256Schema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateRegistryRequest' },
)

export const StringMin1Max100000Schema = t.String({ minLength: 1, maxLength: 100000 })

export const CreateSchemaRequestSchema = t.Object(
  {
    Content: t.Intersect([StringMin1Max100000Schema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringMin0Max256Schema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Type: t.Intersect([TypeSchema, t.Unknown()]),
  },
  { title: 'CreateSchemaRequest' },
)

export const DeleteDiscovererRequestSchema = t.Object({}, { title: 'DeleteDiscovererRequest' })

export const DeleteRegistryRequestSchema = t.Object({}, { title: 'DeleteRegistryRequest' })

export const DeleteResourcePolicyRequestSchema = t.Object(
  {},
  { title: 'DeleteResourcePolicyRequest' },
)

export const DeleteSchemaRequestSchema = t.Object({}, { title: 'DeleteSchemaRequest' })

export const DeleteSchemaVersionRequestSchema = t.Object(
  {},
  { title: 'DeleteSchemaVersionRequest' },
)

export const DescribeCodeBindingRequestSchema = t.Object(
  {},
  { title: 'DescribeCodeBindingRequest' },
)

export const DescribeDiscovererRequestSchema = t.Object({}, { title: 'DescribeDiscovererRequest' })

export const DescribeRegistryRequestSchema = t.Object({}, { title: 'DescribeRegistryRequest' })

export const DescribeSchemaRequestSchema = t.Object({}, { title: 'DescribeSchemaRequest' })

export const ExportSchemaRequestSchema = t.Object({}, { title: 'ExportSchemaRequest' })

export const GetCodeBindingSourceRequestSchema = t.Object(
  {},
  { title: 'GetCodeBindingSourceRequest' },
)

export const ListOfGetDiscoveredSchemaVersionItemInputSchema = t.Array(
  GetDiscoveredSchemaVersionItemInputSchema,
  { minItems: 1, maxItems: 10 },
)

export const GetDiscoveredSchemaRequestSchema = t.Object(
  {
    Events: t.Intersect([ListOfGetDiscoveredSchemaVersionItemInputSchema, t.Unknown()]),
    Type: t.Intersect([TypeSchema, t.Unknown()]),
  },
  { title: 'GetDiscoveredSchemaRequest' },
)

export const GetResourcePolicyRequestSchema = t.Object({}, { title: 'GetResourcePolicyRequest' })

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ListDiscoverersRequestSchema = t.Object({}, { title: 'ListDiscoverersRequest' })

export const ListRegistriesRequestSchema = t.Object({}, { title: 'ListRegistriesRequest' })

export const ListSchemaVersionsRequestSchema = t.Object({}, { title: 'ListSchemaVersionsRequest' })

export const ListSchemasRequestSchema = t.Object({}, { title: 'ListSchemasRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const PutCodeBindingRequestSchema = t.Object({}, { title: 'PutCodeBindingRequest' })

export const PutResourcePolicyRequestSchema = t.Object(
  {
    Policy: t.Intersect([StringSchema, t.Unknown()]),
    RevisionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'PutResourcePolicyRequest', description: 'The name of the policy.' },
)

export const SearchSchemasRequestSchema = t.Object({}, { title: 'SearchSchemasRequest' })

export const StartDiscovererRequestSchema = t.Object({}, { title: 'StartDiscovererRequest' })

export const StopDiscovererRequestSchema = t.Object({}, { title: 'StopDiscovererRequest' })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagsSchema, t.Unknown()]) },
  { title: 'TagResourceRequest', description: '' },
)

export const ListOfStringSchema = t.Array(StringSchema)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateDiscovererRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringMin0Max256Schema, t.Unknown()])),
    CrossAccount: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateDiscovererRequest' },
)

export const UpdateRegistryRequestSchema = t.Object(
  { Description: t.Optional(t.Intersect([StringMin0Max256Schema, t.Unknown()])) },
  { title: 'UpdateRegistryRequest', description: 'Updates the registry.' },
)

export const StringMin0Max36Schema = t.String({ minLength: 0, maxLength: 36 })

export const UpdateSchemaRequestSchema = t.Object(
  {
    ClientTokenId: t.Optional(t.Intersect([StringMin0Max36Schema, t.Unknown()])),
    Content: t.Optional(t.Intersect([StringMin1Max100000Schema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringMin0Max256Schema, t.Unknown()])),
    Type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
  },
  { title: 'UpdateSchemaRequest' },
)
