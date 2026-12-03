import { Type, type Static } from 'typebox'

export const StringSchema = Type.String()

export type String = Static<typeof StringSchema>

export const DiscovererStateSchema = Type.Union([Type.Literal('STARTED'), Type.Literal('STOPPED')])

export type DiscovererState = Static<typeof DiscovererStateSchema>

export const BooleanSchema = Type.Boolean()

export type Boolean = Static<typeof BooleanSchema>

export const TagsSchema = Type.Record(Type.String(), StringSchema, {
  description: 'Key-value pairs associated with a resource.',
})

export type Tags = Static<typeof TagsSchema>

export const CreateDiscovererResponseSchema = Type.Object({
  Description: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The description of the discoverer.' })]),
  ),
  DiscovererArn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the discoverer.' })]),
  ),
  DiscovererId: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the discoverer.' })]),
  ),
  SourceArn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the event bus.' })]),
  ),
  State: Type.Optional(
    Type.Intersect([
      DiscovererStateSchema,
      Type.Any({ description: 'The state of the discoverer.' }),
    ]),
  ),
  CrossAccount: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'The Status if the discoverer will discover schemas from events sent from another account.',
      }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tags associated with the resource.' })]),
  ),
})

export type CreateDiscovererResponse = Static<typeof CreateDiscovererResponseSchema>

export const BadRequestExceptionSchema = Type.Any()

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = Type.Any()

export type InternalServerErrorException = Static<typeof InternalServerErrorExceptionSchema>

export const UnauthorizedExceptionSchema = Type.Any()

export type UnauthorizedException = Static<typeof UnauthorizedExceptionSchema>

export const ForbiddenExceptionSchema = Type.Any()

export type ForbiddenException = Static<typeof ForbiddenExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any()

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const ConflictExceptionSchema = Type.Any()

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const CreateRegistryResponseSchema = Type.Object({
  Description: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The description of the registry.' })]),
  ),
  RegistryArn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the registry.' })]),
  ),
  RegistryName: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the registry.' })]),
  ),
  Tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tags associated with the registry.' })]),
  ),
})

export type CreateRegistryResponse = Static<typeof CreateRegistryResponseSchema>

export const TimestampIso8601Schema = Type.String({ format: 'date-time' })

export type TimestampIso8601 = Static<typeof TimestampIso8601Schema>

export const CreateSchemaResponseSchema = Type.Object({
  Description: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The description of the schema.' })]),
  ),
  LastModified: Type.Optional(
    Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({ description: 'The date and time that schema was modified.' }),
    ]),
  ),
  SchemaArn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the schema.' })]),
  ),
  SchemaName: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the schema.' })]),
  ),
  SchemaVersion: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The version number of the schema' })]),
  ),
  Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  Type: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The type of the schema.' })]),
  ),
  VersionCreatedDate: Type.Optional(
    Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({ description: 'The date the schema version was created.' }),
    ]),
  ),
})

export type CreateSchemaResponse = Static<typeof CreateSchemaResponseSchema>

export const NotFoundExceptionSchema = Type.Any()

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const CodeGenerationStatusSchema = Type.Union([
  Type.Literal('CREATE_IN_PROGRESS'),
  Type.Literal('CREATE_COMPLETE'),
  Type.Literal('CREATE_FAILED'),
])

export type CodeGenerationStatus = Static<typeof CodeGenerationStatusSchema>

export const DescribeCodeBindingResponseSchema = Type.Object({
  CreationDate: Type.Optional(
    Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({ description: 'The time and date that the code binding was created.' }),
    ]),
  ),
  LastModified: Type.Optional(
    Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({ description: 'The date and time that code bindings were modified.' }),
    ]),
  ),
  SchemaVersion: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The version number of the schema.' })]),
  ),
  Status: Type.Optional(
    Type.Intersect([
      CodeGenerationStatusSchema,
      Type.Any({ description: 'The current status of code binding generation.' }),
    ]),
  ),
})

export type DescribeCodeBindingResponse = Static<typeof DescribeCodeBindingResponseSchema>

export const TooManyRequestsExceptionSchema = Type.Any()

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const DescribeDiscovererResponseSchema = Type.Object({
  Description: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The description of the discoverer.' })]),
  ),
  DiscovererArn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the discoverer.' })]),
  ),
  DiscovererId: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the discoverer.' })]),
  ),
  SourceArn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the event bus.' })]),
  ),
  State: Type.Optional(
    Type.Intersect([
      DiscovererStateSchema,
      Type.Any({ description: 'The state of the discoverer.' }),
    ]),
  ),
  CrossAccount: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'The Status if the discoverer will discover schemas from events sent from another account.',
      }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tags associated with the resource.' })]),
  ),
})

export type DescribeDiscovererResponse = Static<typeof DescribeDiscovererResponseSchema>

export const DescribeRegistryResponseSchema = Type.Object({
  Description: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The description of the registry.' })]),
  ),
  RegistryArn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the registry.' })]),
  ),
  RegistryName: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the registry.' })]),
  ),
  Tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tags associated with the registry.' })]),
  ),
})

export type DescribeRegistryResponse = Static<typeof DescribeRegistryResponseSchema>

export const DescribeSchemaResponseSchema = Type.Object({
  Content: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The source of the schema definition.' }),
    ]),
  ),
  Description: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The description of the schema.' })]),
  ),
  LastModified: Type.Optional(
    Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({ description: 'The date and time that schema was modified.' }),
    ]),
  ),
  SchemaArn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the schema.' })]),
  ),
  SchemaName: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the schema.' })]),
  ),
  SchemaVersion: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The version number of the schema' })]),
  ),
  Tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tags associated with the resource.' })]),
  ),
  Type: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The type of the schema.' })]),
  ),
  VersionCreatedDate: Type.Optional(
    Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({ description: 'The date the schema version was created.' }),
    ]),
  ),
})

export type DescribeSchemaResponse = Static<typeof DescribeSchemaResponseSchema>

export const ExportSchemaResponseSchema = Type.Object({
  Content: Type.Optional(StringSchema),
  SchemaArn: Type.Optional(StringSchema),
  SchemaName: Type.Optional(StringSchema),
  SchemaVersion: Type.Optional(StringSchema),
  Type: Type.Optional(StringSchema),
})

export type ExportSchemaResponse = Static<typeof ExportSchemaResponseSchema>

export const BodySchema = Type.String()

export type Body = Static<typeof BodySchema>

export const GetCodeBindingSourceResponseSchema = Type.Object({ Body: Type.Optional(BodySchema) })

export type GetCodeBindingSourceResponse = Static<typeof GetCodeBindingSourceResponseSchema>

export const GetDiscoveredSchemaResponseSchema = Type.Object({
  Content: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The source of the schema definition.' }),
    ]),
  ),
})

export type GetDiscoveredSchemaResponse = Static<typeof GetDiscoveredSchemaResponseSchema>

export const GetDiscoveredSchemaVersionItemInputSchema = Type.String({
  minLength: 1,
  maxLength: 100000,
})

export type GetDiscoveredSchemaVersionItemInput = Static<
  typeof GetDiscoveredSchemaVersionItemInputSchema
>

export const GetResourcePolicyResponseSchema = Type.Object({
  Policy: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The resource-based policy.' })]),
  ),
  RevisionId: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The revision ID.' })]),
  ),
})

export type GetResourcePolicyResponse = Static<typeof GetResourcePolicyResponseSchema>

export const DiscovererSummarySchema = Type.Object({
  DiscovererArn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the discoverer.' })]),
  ),
  DiscovererId: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the discoverer.' })]),
  ),
  SourceArn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the event bus.' })]),
  ),
  State: Type.Optional(
    Type.Intersect([
      DiscovererStateSchema,
      Type.Any({ description: 'The state of the discoverer.' }),
    ]),
  ),
  CrossAccount: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'The Status if the discoverer will discover schemas from events sent from another account.',
      }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tags associated with the resource.' })]),
  ),
})

export type DiscovererSummary = Static<typeof DiscovererSummarySchema>

export const ListOfDiscovererSummarySchema = Type.Array(DiscovererSummarySchema)

export type ListOfDiscovererSummary = Static<typeof ListOfDiscovererSummarySchema>

export const ListDiscoverersResponseSchema = Type.Object({
  Discoverers: Type.Optional(
    Type.Intersect([
      ListOfDiscovererSummarySchema,
      Type.Any({ description: 'An array of DiscovererSummary information.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
      }),
    ]),
  ),
})

export type ListDiscoverersResponse = Static<typeof ListDiscoverersResponseSchema>

export const RegistrySummarySchema = Type.Object({
  RegistryArn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the registry.' })]),
  ),
  RegistryName: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the registry.' })]),
  ),
  Tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tags associated with the registry.' })]),
  ),
})

export type RegistrySummary = Static<typeof RegistrySummarySchema>

export const ListOfRegistrySummarySchema = Type.Array(RegistrySummarySchema)

export type ListOfRegistrySummary = Static<typeof ListOfRegistrySummarySchema>

export const ListRegistriesResponseSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
      }),
    ]),
  ),
  Registries: Type.Optional(
    Type.Intersect([
      ListOfRegistrySummarySchema,
      Type.Any({ description: 'An array of registry summaries.' }),
    ]),
  ),
})

export type ListRegistriesResponse = Static<typeof ListRegistriesResponseSchema>

export const TypeSchema = Type.Union([Type.Literal('OpenApi3'), Type.Literal('JSONSchemaDraft4')])

export type TypeType = Static<typeof TypeSchema>

export const SchemaVersionSummarySchema = Type.Object({
  SchemaArn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the schema version.' })]),
  ),
  SchemaName: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the schema.' })]),
  ),
  SchemaVersion: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The version number of the schema.' })]),
  ),
  Type: Type.Optional(
    Type.Intersect([TypeSchema, Type.Any({ description: 'The type of schema.' })]),
  ),
})

export type SchemaVersionSummary = Static<typeof SchemaVersionSummarySchema>

export const ListOfSchemaVersionSummarySchema = Type.Array(SchemaVersionSummarySchema)

export type ListOfSchemaVersionSummary = Static<typeof ListOfSchemaVersionSummarySchema>

export const ListSchemaVersionsResponseSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
      }),
    ]),
  ),
  SchemaVersions: Type.Optional(
    Type.Intersect([
      ListOfSchemaVersionSummarySchema,
      Type.Any({ description: 'An array of schema version summaries.' }),
    ]),
  ),
})

export type ListSchemaVersionsResponse = Static<typeof ListSchemaVersionsResponseSchema>

export const LongSchema = Type.Integer()

export type Long = Static<typeof LongSchema>

export const SchemaSummarySchema = Type.Object(
  {
    LastModified: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The date and time that schema was modified.' }),
      ]),
    ),
    SchemaArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the schema.' })]),
    ),
    SchemaName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the schema.' })]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'Tags associated with the schema.' })]),
    ),
    VersionCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of versions available for the schema.' }),
      ]),
    ),
  },
  { description: 'A summary of schema details.' },
)

export type SchemaSummary = Static<typeof SchemaSummarySchema>

export const ListOfSchemaSummarySchema = Type.Array(SchemaSummarySchema)

export type ListOfSchemaSummary = Static<typeof ListOfSchemaSummarySchema>

export const ListSchemasResponseSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
      }),
    ]),
  ),
  Schemas: Type.Optional(
    Type.Intersect([
      ListOfSchemaSummarySchema,
      Type.Any({ description: 'An array of schema summaries.' }),
    ]),
  ),
})

export type ListSchemasResponse = Static<typeof ListSchemasResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object({
  Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
})

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const PutCodeBindingResponseSchema = Type.Object({
  CreationDate: Type.Optional(
    Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({ description: 'The time and date that the code binding was created.' }),
    ]),
  ),
  LastModified: Type.Optional(
    Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({ description: 'The date and time that code bindings were modified.' }),
    ]),
  ),
  SchemaVersion: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The version number of the schema.' })]),
  ),
  Status: Type.Optional(
    Type.Intersect([
      CodeGenerationStatusSchema,
      Type.Any({ description: 'The current status of code binding generation.' }),
    ]),
  ),
})

export type PutCodeBindingResponse = Static<typeof PutCodeBindingResponseSchema>

export const GoneExceptionSchema = Type.Any()

export type GoneException = Static<typeof GoneExceptionSchema>

export const PutResourcePolicyResponseSchema = Type.Object({
  Policy: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The resource-based policy.' })]),
  ),
  RevisionId: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The revision ID of the policy.' })]),
  ),
})

export type PutResourcePolicyResponse = Static<typeof PutResourcePolicyResponseSchema>

export const PreconditionFailedExceptionSchema = Type.Any()

export type PreconditionFailedException = Static<typeof PreconditionFailedExceptionSchema>

export const SearchSchemaVersionSummarySchema = Type.Object({
  CreatedDate: Type.Optional(
    Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({ description: 'The date the schema version was created.' }),
    ]),
  ),
  SchemaVersion: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The version number of the schema' })]),
  ),
  Type: Type.Optional(
    Type.Intersect([TypeSchema, Type.Any({ description: 'The type of schema.' })]),
  ),
})

export type SearchSchemaVersionSummary = Static<typeof SearchSchemaVersionSummarySchema>

export const ListOfSearchSchemaVersionSummarySchema = Type.Array(SearchSchemaVersionSummarySchema)

export type ListOfSearchSchemaVersionSummary = Static<typeof ListOfSearchSchemaVersionSummarySchema>

export const SearchSchemaSummarySchema = Type.Object({
  RegistryName: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the registry.' })]),
  ),
  SchemaArn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the schema.' })]),
  ),
  SchemaName: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the schema.' })]),
  ),
  SchemaVersions: Type.Optional(
    Type.Intersect([
      ListOfSearchSchemaVersionSummarySchema,
      Type.Any({ description: 'An array of schema version summaries.' }),
    ]),
  ),
})

export type SearchSchemaSummary = Static<typeof SearchSchemaSummarySchema>

export const ListOfSearchSchemaSummarySchema = Type.Array(SearchSchemaSummarySchema)

export type ListOfSearchSchemaSummary = Static<typeof ListOfSearchSchemaSummarySchema>

export const SearchSchemasResponseSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
      }),
    ]),
  ),
  Schemas: Type.Optional(
    Type.Intersect([
      ListOfSearchSchemaSummarySchema,
      Type.Any({ description: 'An array of SearchSchemaSummary information.' }),
    ]),
  ),
})

export type SearchSchemasResponse = Static<typeof SearchSchemasResponseSchema>

export const StartDiscovererResponseSchema = Type.Object({
  DiscovererId: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the discoverer.' })]),
  ),
  State: Type.Optional(
    Type.Intersect([
      DiscovererStateSchema,
      Type.Any({ description: 'The state of the discoverer.' }),
    ]),
  ),
})

export type StartDiscovererResponse = Static<typeof StartDiscovererResponseSchema>

export const StopDiscovererResponseSchema = Type.Object({
  DiscovererId: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the discoverer.' })]),
  ),
  State: Type.Optional(
    Type.Intersect([
      DiscovererStateSchema,
      Type.Any({ description: 'The state of the discoverer.' }),
    ]),
  ),
})

export type StopDiscovererResponse = Static<typeof StopDiscovererResponseSchema>

export const UpdateDiscovererResponseSchema = Type.Object({
  Description: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The description of the discoverer.' })]),
  ),
  DiscovererArn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the discoverer.' })]),
  ),
  DiscovererId: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the discoverer.' })]),
  ),
  SourceArn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the event bus.' })]),
  ),
  State: Type.Optional(
    Type.Intersect([
      DiscovererStateSchema,
      Type.Any({ description: 'The state of the discoverer.' }),
    ]),
  ),
  CrossAccount: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'The Status if the discoverer will discover schemas from events sent from another account.',
      }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tags associated with the resource.' })]),
  ),
})

export type UpdateDiscovererResponse = Static<typeof UpdateDiscovererResponseSchema>

export const UpdateRegistryResponseSchema = Type.Object({
  Description: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The description of the registry.' })]),
  ),
  RegistryArn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the registry.' })]),
  ),
  RegistryName: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the registry.' })]),
  ),
  Tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tags associated with the registry.' })]),
  ),
})

export type UpdateRegistryResponse = Static<typeof UpdateRegistryResponseSchema>

export const UpdateSchemaResponseSchema = Type.Object({
  Description: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The description of the schema.' })]),
  ),
  LastModified: Type.Optional(
    Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({ description: 'The date and time that schema was modified.' }),
    ]),
  ),
  SchemaArn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the schema.' })]),
  ),
  SchemaName: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the schema.' })]),
  ),
  SchemaVersion: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The version number of the schema' })]),
  ),
  Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  Type: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The type of the schema.' })]),
  ),
  VersionCreatedDate: Type.Optional(
    Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({ description: 'The date the schema version was created.' }),
    ]),
  ),
})

export type UpdateSchemaResponse = Static<typeof UpdateSchemaResponseSchema>

export const StringMin0Max256Schema = Type.String({ minLength: 0, maxLength: 256 })

export type StringMin0Max256 = Static<typeof StringMin0Max256Schema>

export const StringMin20Max1600Schema = Type.String({ minLength: 20, maxLength: 1600 })

export type StringMin20Max1600 = Static<typeof StringMin20Max1600Schema>

export const CreateDiscovererRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        StringMin0Max256Schema,
        Type.Any({ description: 'A description for the discoverer.' }),
      ]),
    ),
    SourceArn: Type.Intersect([
      StringMin20Max1600Schema,
      Type.Any({ description: 'The ARN of the event bus.' }),
    ]),
    CrossAccount: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Support discovery of schemas in events sent to the bus from another account. (default: true).',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'Tags associated with the resource.' })]),
    ),
  },
  { description: '' },
)

export type CreateDiscovererRequest = Static<typeof CreateDiscovererRequestSchema>

export const CreateRegistryRequestSchema = Type.Object({
  Description: Type.Optional(
    Type.Intersect([
      StringMin0Max256Schema,
      Type.Any({ description: 'A description of the registry to be created.' }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tags to associate with the registry.' })]),
  ),
})

export type CreateRegistryRequest = Static<typeof CreateRegistryRequestSchema>

export const StringMin1Max100000Schema = Type.String({ minLength: 1, maxLength: 100000 })

export type StringMin1Max100000 = Static<typeof StringMin1Max100000Schema>

export const CreateSchemaRequestSchema = Type.Object({
  Content: Type.Intersect([
    StringMin1Max100000Schema,
    Type.Any({ description: 'The source of the schema definition.' }),
  ]),
  Description: Type.Optional(
    Type.Intersect([
      StringMin0Max256Schema,
      Type.Any({ description: 'A description of the schema.' }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tags associated with the schema.' })]),
  ),
  Type: Type.Intersect([TypeSchema, Type.Any({ description: 'The type of schema.' })]),
})

export type CreateSchemaRequest = Static<typeof CreateSchemaRequestSchema>

export const DeleteDiscovererRequestSchema = Type.Object({})

export type DeleteDiscovererRequest = Static<typeof DeleteDiscovererRequestSchema>

export const DeleteRegistryRequestSchema = Type.Object({})

export type DeleteRegistryRequest = Static<typeof DeleteRegistryRequestSchema>

export const DeleteResourcePolicyRequestSchema = Type.Object({})

export type DeleteResourcePolicyRequest = Static<typeof DeleteResourcePolicyRequestSchema>

export const DeleteSchemaRequestSchema = Type.Object({})

export type DeleteSchemaRequest = Static<typeof DeleteSchemaRequestSchema>

export const DeleteSchemaVersionRequestSchema = Type.Object({})

export type DeleteSchemaVersionRequest = Static<typeof DeleteSchemaVersionRequestSchema>

export const DescribeCodeBindingRequestSchema = Type.Object({})

export type DescribeCodeBindingRequest = Static<typeof DescribeCodeBindingRequestSchema>

export const DescribeDiscovererRequestSchema = Type.Object({})

export type DescribeDiscovererRequest = Static<typeof DescribeDiscovererRequestSchema>

export const DescribeRegistryRequestSchema = Type.Object({})

export type DescribeRegistryRequest = Static<typeof DescribeRegistryRequestSchema>

export const DescribeSchemaRequestSchema = Type.Object({})

export type DescribeSchemaRequest = Static<typeof DescribeSchemaRequestSchema>

export const ExportSchemaRequestSchema = Type.Object({})

export type ExportSchemaRequest = Static<typeof ExportSchemaRequestSchema>

export const GetCodeBindingSourceRequestSchema = Type.Object({})

export type GetCodeBindingSourceRequest = Static<typeof GetCodeBindingSourceRequestSchema>

export const ListOfGetDiscoveredSchemaVersionItemInputSchema = Type.Array(
  GetDiscoveredSchemaVersionItemInputSchema,
  { minItems: 1, maxItems: 10 },
)

export type ListOfGetDiscoveredSchemaVersionItemInput = Static<
  typeof ListOfGetDiscoveredSchemaVersionItemInputSchema
>

export const GetDiscoveredSchemaRequestSchema = Type.Object({
  Events: Type.Intersect([
    ListOfGetDiscoveredSchemaVersionItemInputSchema,
    Type.Any({
      description:
        'An array of strings where each string is a JSON event. These are the events that were used to generate the schema. The array includes a single type of event and has a maximum size of 10 events.',
    }),
  ]),
  Type: Type.Intersect([TypeSchema, Type.Any({ description: 'The type of event.' })]),
})

export type GetDiscoveredSchemaRequest = Static<typeof GetDiscoveredSchemaRequestSchema>

export const GetResourcePolicyRequestSchema = Type.Object({})

export type GetResourcePolicyRequest = Static<typeof GetResourcePolicyRequestSchema>

export const IntegerSchema = Type.Integer()

export type Integer = Static<typeof IntegerSchema>

export const ListDiscoverersRequestSchema = Type.Object({})

export type ListDiscoverersRequest = Static<typeof ListDiscoverersRequestSchema>

export const ListRegistriesRequestSchema = Type.Object({})

export type ListRegistriesRequest = Static<typeof ListRegistriesRequestSchema>

export const ListSchemaVersionsRequestSchema = Type.Object({})

export type ListSchemaVersionsRequest = Static<typeof ListSchemaVersionsRequestSchema>

export const ListSchemasRequestSchema = Type.Object({})

export type ListSchemasRequest = Static<typeof ListSchemasRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object({})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PutCodeBindingRequestSchema = Type.Object({})

export type PutCodeBindingRequest = Static<typeof PutCodeBindingRequestSchema>

export const PutResourcePolicyRequestSchema = Type.Object(
  {
    Policy: Type.Intersect([StringSchema, Type.Any({ description: 'The resource-based policy.' })]),
    RevisionId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The revision ID of the policy.' })]),
    ),
  },
  { description: 'The name of the policy.' },
)

export type PutResourcePolicyRequest = Static<typeof PutResourcePolicyRequestSchema>

export const SearchSchemasRequestSchema = Type.Object({})

export type SearchSchemasRequest = Static<typeof SearchSchemasRequestSchema>

export const StartDiscovererRequestSchema = Type.Object({})

export type StartDiscovererRequest = Static<typeof StartDiscovererRequestSchema>

export const StopDiscovererRequestSchema = Type.Object({})

export type StopDiscovererRequest = Static<typeof StopDiscovererRequestSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({ description: 'Tags associated with the resource.' }),
    ]),
  },
  { description: '' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const ListOfStringSchema = Type.Array(StringSchema)

export type ListOfString = Static<typeof ListOfStringSchema>

export const UntagResourceRequestSchema = Type.Object({})

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateDiscovererRequestSchema = Type.Object({
  Description: Type.Optional(
    Type.Intersect([
      StringMin0Max256Schema,
      Type.Any({ description: 'The description of the discoverer to update.' }),
    ]),
  ),
  CrossAccount: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Support discovery of schemas in events sent to the bus from another account. (default: true)',
      }),
    ]),
  ),
})

export type UpdateDiscovererRequest = Static<typeof UpdateDiscovererRequestSchema>

export const UpdateRegistryRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        StringMin0Max256Schema,
        Type.Any({ description: 'The description of the registry to update.' }),
      ]),
    ),
  },
  { description: 'Updates the registry.' },
)

export type UpdateRegistryRequest = Static<typeof UpdateRegistryRequestSchema>

export const StringMin0Max36Schema = Type.String({ minLength: 0, maxLength: 36 })

export type StringMin0Max36 = Static<typeof StringMin0Max36Schema>

export const UpdateSchemaRequestSchema = Type.Object({
  ClientTokenId: Type.Optional(
    Type.Intersect([
      StringMin0Max36Schema,
      Type.Any({ description: 'The ID of the client token.' }),
    ]),
  ),
  Content: Type.Optional(
    Type.Intersect([
      StringMin1Max100000Schema,
      Type.Any({ description: 'The source of the schema definition.' }),
    ]),
  ),
  Description: Type.Optional(
    Type.Intersect([
      StringMin0Max256Schema,
      Type.Any({ description: 'The description of the schema.' }),
    ]),
  ),
  Type: Type.Optional(
    Type.Intersect([
      TypeSchema,
      Type.Any({ description: 'The schema type for the events schema.' }),
    ]),
  ),
})

export type UpdateSchemaRequest = Static<typeof UpdateSchemaRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
