import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const DiscovererStateSchema = z.enum(['STARTED', 'STOPPED'])

export type DiscovererState = z.infer<typeof DiscovererStateSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const TagsSchema = z
  .record(z.string(), StringSchema)
  .meta({ description: 'Key-value pairs associated with a resource.' })

export type Tags = z.infer<typeof TagsSchema>

export const CreateDiscovererResponseSchema = z.object({
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'The description of the discoverer.' }))
    .exactOptional(),
  DiscovererArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the discoverer.' }))
    .exactOptional(),
  DiscovererId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the discoverer.' }))
    .exactOptional(),
  SourceArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the event bus.' }))
    .exactOptional(),
  State: z
    .intersection(
      DiscovererStateSchema,
      z.any().meta({ description: 'The state of the discoverer.' }),
    )
    .exactOptional(),
  CrossAccount: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'The Status if the discoverer will discover schemas from events sent from another account.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the resource.' }))
    .exactOptional(),
})

export type CreateDiscovererResponse = z.infer<typeof CreateDiscovererResponseSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = z.any()

export type InternalServerErrorException = z.infer<typeof InternalServerErrorExceptionSchema>

export const UnauthorizedExceptionSchema = z.any()

export type UnauthorizedException = z.infer<typeof UnauthorizedExceptionSchema>

export const ForbiddenExceptionSchema = z.any()

export type ForbiddenException = z.infer<typeof ForbiddenExceptionSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const CreateRegistryResponseSchema = z.object({
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'The description of the registry.' }))
    .exactOptional(),
  RegistryArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the registry.' }))
    .exactOptional(),
  RegistryName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the registry.' }))
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the registry.' }))
    .exactOptional(),
})

export type CreateRegistryResponse = z.infer<typeof CreateRegistryResponseSchema>

export const TimestampIso8601Schema = z.iso.datetime({ offset: true })

export type TimestampIso8601 = z.infer<typeof TimestampIso8601Schema>

export const CreateSchemaResponseSchema = z.object({
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'The description of the schema.' }))
    .exactOptional(),
  LastModified: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date and time that schema was modified.' }),
    )
    .exactOptional(),
  SchemaArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the schema.' }))
    .exactOptional(),
  SchemaName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the schema.' }))
    .exactOptional(),
  SchemaVersion: z
    .intersection(StringSchema, z.any().meta({ description: 'The version number of the schema' }))
    .exactOptional(),
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
  Type: z
    .intersection(StringSchema, z.any().meta({ description: 'The type of the schema.' }))
    .exactOptional(),
  VersionCreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date the schema version was created.' }),
    )
    .exactOptional(),
})

export type CreateSchemaResponse = z.infer<typeof CreateSchemaResponseSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const CodeGenerationStatusSchema = z.enum([
  'CREATE_IN_PROGRESS',
  'CREATE_COMPLETE',
  'CREATE_FAILED',
])

export type CodeGenerationStatus = z.infer<typeof CodeGenerationStatusSchema>

export const DescribeCodeBindingResponseSchema = z.object({
  CreationDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The time and date that the code binding was created.' }),
    )
    .exactOptional(),
  LastModified: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date and time that code bindings were modified.' }),
    )
    .exactOptional(),
  SchemaVersion: z
    .intersection(StringSchema, z.any().meta({ description: 'The version number of the schema.' }))
    .exactOptional(),
  Status: z
    .intersection(
      CodeGenerationStatusSchema,
      z.any().meta({ description: 'The current status of code binding generation.' }),
    )
    .exactOptional(),
})

export type DescribeCodeBindingResponse = z.infer<typeof DescribeCodeBindingResponseSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const DescribeDiscovererResponseSchema = z.object({
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'The description of the discoverer.' }))
    .exactOptional(),
  DiscovererArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the discoverer.' }))
    .exactOptional(),
  DiscovererId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the discoverer.' }))
    .exactOptional(),
  SourceArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the event bus.' }))
    .exactOptional(),
  State: z
    .intersection(
      DiscovererStateSchema,
      z.any().meta({ description: 'The state of the discoverer.' }),
    )
    .exactOptional(),
  CrossAccount: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'The Status if the discoverer will discover schemas from events sent from another account.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the resource.' }))
    .exactOptional(),
})

export type DescribeDiscovererResponse = z.infer<typeof DescribeDiscovererResponseSchema>

export const DescribeRegistryResponseSchema = z.object({
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'The description of the registry.' }))
    .exactOptional(),
  RegistryArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the registry.' }))
    .exactOptional(),
  RegistryName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the registry.' }))
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the registry.' }))
    .exactOptional(),
})

export type DescribeRegistryResponse = z.infer<typeof DescribeRegistryResponseSchema>

export const DescribeSchemaResponseSchema = z.object({
  Content: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The source of the schema definition.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'The description of the schema.' }))
    .exactOptional(),
  LastModified: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date and time that schema was modified.' }),
    )
    .exactOptional(),
  SchemaArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the schema.' }))
    .exactOptional(),
  SchemaName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the schema.' }))
    .exactOptional(),
  SchemaVersion: z
    .intersection(StringSchema, z.any().meta({ description: 'The version number of the schema' }))
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the resource.' }))
    .exactOptional(),
  Type: z
    .intersection(StringSchema, z.any().meta({ description: 'The type of the schema.' }))
    .exactOptional(),
  VersionCreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date the schema version was created.' }),
    )
    .exactOptional(),
})

export type DescribeSchemaResponse = z.infer<typeof DescribeSchemaResponseSchema>

export const ExportSchemaResponseSchema = z.object({
  Content: StringSchema.exactOptional(),
  SchemaArn: StringSchema.exactOptional(),
  SchemaName: StringSchema.exactOptional(),
  SchemaVersion: StringSchema.exactOptional(),
  Type: StringSchema.exactOptional(),
})

export type ExportSchemaResponse = z.infer<typeof ExportSchemaResponseSchema>

export const BodySchema = z.string()

export type Body = z.infer<typeof BodySchema>

export const GetCodeBindingSourceResponseSchema = z.object({ Body: BodySchema.exactOptional() })

export type GetCodeBindingSourceResponse = z.infer<typeof GetCodeBindingSourceResponseSchema>

export const GetDiscoveredSchemaResponseSchema = z.object({
  Content: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The source of the schema definition.' }),
    )
    .exactOptional(),
})

export type GetDiscoveredSchemaResponse = z.infer<typeof GetDiscoveredSchemaResponseSchema>

export const GetDiscoveredSchemaVersionItemInputSchema = z.string().min(1).max(100000)

export type GetDiscoveredSchemaVersionItemInput = z.infer<
  typeof GetDiscoveredSchemaVersionItemInputSchema
>

export const GetResourcePolicyResponseSchema = z.object({
  Policy: z
    .intersection(StringSchema, z.any().meta({ description: 'The resource-based policy.' }))
    .exactOptional(),
  RevisionId: z
    .intersection(StringSchema, z.any().meta({ description: 'The revision ID.' }))
    .exactOptional(),
})

export type GetResourcePolicyResponse = z.infer<typeof GetResourcePolicyResponseSchema>

export const DiscovererSummarySchema = z.object({
  DiscovererArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the discoverer.' }))
    .exactOptional(),
  DiscovererId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the discoverer.' }))
    .exactOptional(),
  SourceArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the event bus.' }))
    .exactOptional(),
  State: z
    .intersection(
      DiscovererStateSchema,
      z.any().meta({ description: 'The state of the discoverer.' }),
    )
    .exactOptional(),
  CrossAccount: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'The Status if the discoverer will discover schemas from events sent from another account.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the resource.' }))
    .exactOptional(),
})

export type DiscovererSummary = z.infer<typeof DiscovererSummarySchema>

export const ListOfDiscovererSummarySchema = z.array(DiscovererSummarySchema)

export type ListOfDiscovererSummary = z.infer<typeof ListOfDiscovererSummarySchema>

export const ListDiscoverersResponseSchema = z.object({
  Discoverers: z
    .intersection(
      ListOfDiscovererSummarySchema,
      z.any().meta({ description: 'An array of DiscovererSummary information.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
        }),
    )
    .exactOptional(),
})

export type ListDiscoverersResponse = z.infer<typeof ListDiscoverersResponseSchema>

export const RegistrySummarySchema = z.object({
  RegistryArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the registry.' }))
    .exactOptional(),
  RegistryName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the registry.' }))
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the registry.' }))
    .exactOptional(),
})

export type RegistrySummary = z.infer<typeof RegistrySummarySchema>

export const ListOfRegistrySummarySchema = z.array(RegistrySummarySchema)

export type ListOfRegistrySummary = z.infer<typeof ListOfRegistrySummarySchema>

export const ListRegistriesResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
        }),
    )
    .exactOptional(),
  Registries: z
    .intersection(
      ListOfRegistrySummarySchema,
      z.any().meta({ description: 'An array of registry summaries.' }),
    )
    .exactOptional(),
})

export type ListRegistriesResponse = z.infer<typeof ListRegistriesResponseSchema>

export const TypeSchema = z.enum(['OpenApi3', 'JSONSchemaDraft4'])

export type Type = z.infer<typeof TypeSchema>

export const SchemaVersionSummarySchema = z.object({
  SchemaArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the schema version.' }))
    .exactOptional(),
  SchemaName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the schema.' }))
    .exactOptional(),
  SchemaVersion: z
    .intersection(StringSchema, z.any().meta({ description: 'The version number of the schema.' }))
    .exactOptional(),
  Type: z
    .intersection(TypeSchema, z.any().meta({ description: 'The type of schema.' }))
    .exactOptional(),
})

export type SchemaVersionSummary = z.infer<typeof SchemaVersionSummarySchema>

export const ListOfSchemaVersionSummarySchema = z.array(SchemaVersionSummarySchema)

export type ListOfSchemaVersionSummary = z.infer<typeof ListOfSchemaVersionSummarySchema>

export const ListSchemaVersionsResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
        }),
    )
    .exactOptional(),
  SchemaVersions: z
    .intersection(
      ListOfSchemaVersionSummarySchema,
      z.any().meta({ description: 'An array of schema version summaries.' }),
    )
    .exactOptional(),
})

export type ListSchemaVersionsResponse = z.infer<typeof ListSchemaVersionsResponseSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const SchemaSummarySchema = z
  .object({
    LastModified: z
      .intersection(
        TimestampIso8601Schema,
        z.any().meta({ description: 'The date and time that schema was modified.' }),
      )
      .exactOptional(),
    SchemaArn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the schema.' }))
      .exactOptional(),
    SchemaName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the schema.' }))
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the schema.' }))
      .exactOptional(),
    VersionCount: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of versions available for the schema.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of schema details.' })

export type SchemaSummary = z.infer<typeof SchemaSummarySchema>

export const ListOfSchemaSummarySchema = z.array(SchemaSummarySchema)

export type ListOfSchemaSummary = z.infer<typeof ListOfSchemaSummarySchema>

export const ListSchemasResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
        }),
    )
    .exactOptional(),
  Schemas: z
    .intersection(
      ListOfSchemaSummarySchema,
      z.any().meta({ description: 'An array of schema summaries.' }),
    )
    .exactOptional(),
})

export type ListSchemasResponse = z.infer<typeof ListSchemasResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const PutCodeBindingResponseSchema = z.object({
  CreationDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The time and date that the code binding was created.' }),
    )
    .exactOptional(),
  LastModified: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date and time that code bindings were modified.' }),
    )
    .exactOptional(),
  SchemaVersion: z
    .intersection(StringSchema, z.any().meta({ description: 'The version number of the schema.' }))
    .exactOptional(),
  Status: z
    .intersection(
      CodeGenerationStatusSchema,
      z.any().meta({ description: 'The current status of code binding generation.' }),
    )
    .exactOptional(),
})

export type PutCodeBindingResponse = z.infer<typeof PutCodeBindingResponseSchema>

export const GoneExceptionSchema = z.any()

export type GoneException = z.infer<typeof GoneExceptionSchema>

export const PutResourcePolicyResponseSchema = z.object({
  Policy: z
    .intersection(StringSchema, z.any().meta({ description: 'The resource-based policy.' }))
    .exactOptional(),
  RevisionId: z
    .intersection(StringSchema, z.any().meta({ description: 'The revision ID of the policy.' }))
    .exactOptional(),
})

export type PutResourcePolicyResponse = z.infer<typeof PutResourcePolicyResponseSchema>

export const PreconditionFailedExceptionSchema = z.any()

export type PreconditionFailedException = z.infer<typeof PreconditionFailedExceptionSchema>

export const SearchSchemaVersionSummarySchema = z.object({
  CreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date the schema version was created.' }),
    )
    .exactOptional(),
  SchemaVersion: z
    .intersection(StringSchema, z.any().meta({ description: 'The version number of the schema' }))
    .exactOptional(),
  Type: z
    .intersection(TypeSchema, z.any().meta({ description: 'The type of schema.' }))
    .exactOptional(),
})

export type SearchSchemaVersionSummary = z.infer<typeof SearchSchemaVersionSummarySchema>

export const ListOfSearchSchemaVersionSummarySchema = z.array(SearchSchemaVersionSummarySchema)

export type ListOfSearchSchemaVersionSummary = z.infer<
  typeof ListOfSearchSchemaVersionSummarySchema
>

export const SearchSchemaSummarySchema = z.object({
  RegistryName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the registry.' }))
    .exactOptional(),
  SchemaArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the schema.' }))
    .exactOptional(),
  SchemaName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the schema.' }))
    .exactOptional(),
  SchemaVersions: z
    .intersection(
      ListOfSearchSchemaVersionSummarySchema,
      z.any().meta({ description: 'An array of schema version summaries.' }),
    )
    .exactOptional(),
})

export type SearchSchemaSummary = z.infer<typeof SearchSchemaSummarySchema>

export const ListOfSearchSchemaSummarySchema = z.array(SearchSchemaSummarySchema)

export type ListOfSearchSchemaSummary = z.infer<typeof ListOfSearchSchemaSummarySchema>

export const SearchSchemasResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
        }),
    )
    .exactOptional(),
  Schemas: z
    .intersection(
      ListOfSearchSchemaSummarySchema,
      z.any().meta({ description: 'An array of SearchSchemaSummary information.' }),
    )
    .exactOptional(),
})

export type SearchSchemasResponse = z.infer<typeof SearchSchemasResponseSchema>

export const StartDiscovererResponseSchema = z.object({
  DiscovererId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the discoverer.' }))
    .exactOptional(),
  State: z
    .intersection(
      DiscovererStateSchema,
      z.any().meta({ description: 'The state of the discoverer.' }),
    )
    .exactOptional(),
})

export type StartDiscovererResponse = z.infer<typeof StartDiscovererResponseSchema>

export const StopDiscovererResponseSchema = z.object({
  DiscovererId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the discoverer.' }))
    .exactOptional(),
  State: z
    .intersection(
      DiscovererStateSchema,
      z.any().meta({ description: 'The state of the discoverer.' }),
    )
    .exactOptional(),
})

export type StopDiscovererResponse = z.infer<typeof StopDiscovererResponseSchema>

export const UpdateDiscovererResponseSchema = z.object({
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'The description of the discoverer.' }))
    .exactOptional(),
  DiscovererArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the discoverer.' }))
    .exactOptional(),
  DiscovererId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the discoverer.' }))
    .exactOptional(),
  SourceArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the event bus.' }))
    .exactOptional(),
  State: z
    .intersection(
      DiscovererStateSchema,
      z.any().meta({ description: 'The state of the discoverer.' }),
    )
    .exactOptional(),
  CrossAccount: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'The Status if the discoverer will discover schemas from events sent from another account.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the resource.' }))
    .exactOptional(),
})

export type UpdateDiscovererResponse = z.infer<typeof UpdateDiscovererResponseSchema>

export const UpdateRegistryResponseSchema = z.object({
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'The description of the registry.' }))
    .exactOptional(),
  RegistryArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the registry.' }))
    .exactOptional(),
  RegistryName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the registry.' }))
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the registry.' }))
    .exactOptional(),
})

export type UpdateRegistryResponse = z.infer<typeof UpdateRegistryResponseSchema>

export const UpdateSchemaResponseSchema = z.object({
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'The description of the schema.' }))
    .exactOptional(),
  LastModified: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date and time that schema was modified.' }),
    )
    .exactOptional(),
  SchemaArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the schema.' }))
    .exactOptional(),
  SchemaName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the schema.' }))
    .exactOptional(),
  SchemaVersion: z
    .intersection(StringSchema, z.any().meta({ description: 'The version number of the schema' }))
    .exactOptional(),
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
  Type: z
    .intersection(StringSchema, z.any().meta({ description: 'The type of the schema.' }))
    .exactOptional(),
  VersionCreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date the schema version was created.' }),
    )
    .exactOptional(),
})

export type UpdateSchemaResponse = z.infer<typeof UpdateSchemaResponseSchema>

export const StringMin0Max256Schema = z.string().min(0).max(256)

export type StringMin0Max256 = z.infer<typeof StringMin0Max256Schema>

export const StringMin20Max1600Schema = z.string().min(20).max(1600)

export type StringMin20Max1600 = z.infer<typeof StringMin20Max1600Schema>

export const CreateDiscovererRequestSchema = z
  .object({
    Description: z
      .intersection(
        StringMin0Max256Schema,
        z.any().meta({ description: 'A description for the discoverer.' }),
      )
      .exactOptional(),
    SourceArn: z.intersection(
      StringMin20Max1600Schema,
      z.any().meta({ description: 'The ARN of the event bus.' }),
    ),
    CrossAccount: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Support discovery of schemas in events sent to the bus from another account. (default: true).',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the resource.' }))
      .exactOptional(),
  })
  .meta({ description: '' })

export type CreateDiscovererRequest = z.infer<typeof CreateDiscovererRequestSchema>

export const CreateRegistryRequestSchema = z.object({
  Description: z
    .intersection(
      StringMin0Max256Schema,
      z.any().meta({ description: 'A description of the registry to be created.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags to associate with the registry.' }))
    .exactOptional(),
})

export type CreateRegistryRequest = z.infer<typeof CreateRegistryRequestSchema>

export const StringMin1Max100000Schema = z.string().min(1).max(100000)

export type StringMin1Max100000 = z.infer<typeof StringMin1Max100000Schema>

export const CreateSchemaRequestSchema = z.object({
  Content: z.intersection(
    StringMin1Max100000Schema,
    z.any().meta({ description: 'The source of the schema definition.' }),
  ),
  Description: z
    .intersection(
      StringMin0Max256Schema,
      z.any().meta({ description: 'A description of the schema.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags associated with the schema.' }))
    .exactOptional(),
  Type: z.intersection(TypeSchema, z.any().meta({ description: 'The type of schema.' })),
})

export type CreateSchemaRequest = z.infer<typeof CreateSchemaRequestSchema>

export const DeleteDiscovererRequestSchema = z.object({})

export type DeleteDiscovererRequest = z.infer<typeof DeleteDiscovererRequestSchema>

export const DeleteRegistryRequestSchema = z.object({})

export type DeleteRegistryRequest = z.infer<typeof DeleteRegistryRequestSchema>

export const DeleteResourcePolicyRequestSchema = z.object({})

export type DeleteResourcePolicyRequest = z.infer<typeof DeleteResourcePolicyRequestSchema>

export const DeleteSchemaRequestSchema = z.object({})

export type DeleteSchemaRequest = z.infer<typeof DeleteSchemaRequestSchema>

export const DeleteSchemaVersionRequestSchema = z.object({})

export type DeleteSchemaVersionRequest = z.infer<typeof DeleteSchemaVersionRequestSchema>

export const DescribeCodeBindingRequestSchema = z.object({})

export type DescribeCodeBindingRequest = z.infer<typeof DescribeCodeBindingRequestSchema>

export const DescribeDiscovererRequestSchema = z.object({})

export type DescribeDiscovererRequest = z.infer<typeof DescribeDiscovererRequestSchema>

export const DescribeRegistryRequestSchema = z.object({})

export type DescribeRegistryRequest = z.infer<typeof DescribeRegistryRequestSchema>

export const DescribeSchemaRequestSchema = z.object({})

export type DescribeSchemaRequest = z.infer<typeof DescribeSchemaRequestSchema>

export const ExportSchemaRequestSchema = z.object({})

export type ExportSchemaRequest = z.infer<typeof ExportSchemaRequestSchema>

export const GetCodeBindingSourceRequestSchema = z.object({})

export type GetCodeBindingSourceRequest = z.infer<typeof GetCodeBindingSourceRequestSchema>

export const ListOfGetDiscoveredSchemaVersionItemInputSchema = z
  .array(GetDiscoveredSchemaVersionItemInputSchema)
  .min(1)
  .max(10)

export type ListOfGetDiscoveredSchemaVersionItemInput = z.infer<
  typeof ListOfGetDiscoveredSchemaVersionItemInputSchema
>

export const GetDiscoveredSchemaRequestSchema = z.object({
  Events: z.intersection(
    ListOfGetDiscoveredSchemaVersionItemInputSchema,
    z
      .any()
      .meta({
        description:
          'An array of strings where each string is a JSON event. These are the events that were used to generate the schema. The array includes a single type of event and has a maximum size of 10 events.',
      }),
  ),
  Type: z.intersection(TypeSchema, z.any().meta({ description: 'The type of event.' })),
})

export type GetDiscoveredSchemaRequest = z.infer<typeof GetDiscoveredSchemaRequestSchema>

export const GetResourcePolicyRequestSchema = z.object({})

export type GetResourcePolicyRequest = z.infer<typeof GetResourcePolicyRequestSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const ListDiscoverersRequestSchema = z.object({})

export type ListDiscoverersRequest = z.infer<typeof ListDiscoverersRequestSchema>

export const ListRegistriesRequestSchema = z.object({})

export type ListRegistriesRequest = z.infer<typeof ListRegistriesRequestSchema>

export const ListSchemaVersionsRequestSchema = z.object({})

export type ListSchemaVersionsRequest = z.infer<typeof ListSchemaVersionsRequestSchema>

export const ListSchemasRequestSchema = z.object({})

export type ListSchemasRequest = z.infer<typeof ListSchemasRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutCodeBindingRequestSchema = z.object({})

export type PutCodeBindingRequest = z.infer<typeof PutCodeBindingRequestSchema>

export const PutResourcePolicyRequestSchema = z
  .object({
    Policy: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The resource-based policy.' }),
    ),
    RevisionId: z
      .intersection(StringSchema, z.any().meta({ description: 'The revision ID of the policy.' }))
      .exactOptional(),
  })
  .meta({ description: 'The name of the policy.' })

export type PutResourcePolicyRequest = z.infer<typeof PutResourcePolicyRequestSchema>

export const SearchSchemasRequestSchema = z.object({})

export type SearchSchemasRequest = z.infer<typeof SearchSchemasRequestSchema>

export const StartDiscovererRequestSchema = z.object({})

export type StartDiscovererRequest = z.infer<typeof StartDiscovererRequestSchema>

export const StopDiscovererRequestSchema = z.object({})

export type StopDiscovererRequest = z.infer<typeof StopDiscovererRequestSchema>

export const TagResourceRequestSchema = z
  .object({
    Tags: z.intersection(
      TagsSchema,
      z.any().meta({ description: 'Tags associated with the resource.' }),
    ),
  })
  .meta({ description: '' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const ListOfStringSchema = z.array(StringSchema)

export type ListOfString = z.infer<typeof ListOfStringSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateDiscovererRequestSchema = z.object({
  Description: z
    .intersection(
      StringMin0Max256Schema,
      z.any().meta({ description: 'The description of the discoverer to update.' }),
    )
    .exactOptional(),
  CrossAccount: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Support discovery of schemas in events sent to the bus from another account. (default: true)',
        }),
    )
    .exactOptional(),
})

export type UpdateDiscovererRequest = z.infer<typeof UpdateDiscovererRequestSchema>

export const UpdateRegistryRequestSchema = z
  .object({
    Description: z
      .intersection(
        StringMin0Max256Schema,
        z.any().meta({ description: 'The description of the registry to update.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates the registry.' })

export type UpdateRegistryRequest = z.infer<typeof UpdateRegistryRequestSchema>

export const StringMin0Max36Schema = z.string().min(0).max(36)

export type StringMin0Max36 = z.infer<typeof StringMin0Max36Schema>

export const UpdateSchemaRequestSchema = z.object({
  ClientTokenId: z
    .intersection(
      StringMin0Max36Schema,
      z.any().meta({ description: 'The ID of the client token.' }),
    )
    .exactOptional(),
  Content: z
    .intersection(
      StringMin1Max100000Schema,
      z.any().meta({ description: 'The source of the schema definition.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringMin0Max256Schema,
      z.any().meta({ description: 'The description of the schema.' }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      TypeSchema,
      z.any().meta({ description: 'The schema type for the events schema.' }),
    )
    .exactOptional(),
})

export type UpdateSchemaRequest = z.infer<typeof UpdateSchemaRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getV1DiscoverersHandler = defineHandler({
  query: z.object({
    discovererIdPrefix: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    sourceArnPrefix: z.string().exactOptional(),
    Limit: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListDiscoverersResponseSchema,
})

export const postV1DiscoverersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Description: z
      .string()
      .min(0)
      .max(256)
      .meta({ description: 'A description for the discoverer.' })
      .exactOptional(),
    SourceArn: z.string().min(20).max(1600).meta({ description: 'The ARN of the event bus.' }),
    CrossAccount: z
      .boolean()
      .meta({
        description:
          'Support discovery of schemas in events sent to the bus from another account. (default: true).',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'Key-value pairs associated with a resource.' })
      .exactOptional(),
  }),
  response: CreateDiscovererResponseSchema,
})

export const getV1RegistriesNameRegistryNameHandler = defineHandler({
  param: z.object({ registryName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeRegistryResponseSchema,
})

export const putV1RegistriesNameRegistryNameHandler = defineHandler({
  param: z.object({ registryName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Description: z
      .string()
      .min(0)
      .max(256)
      .meta({ description: 'The description of the registry to update.' })
      .exactOptional(),
  }),
  response: UpdateRegistryResponseSchema,
})

export const postV1RegistriesNameRegistryNameHandler = defineHandler({
  param: z.object({ registryName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Description: z
      .string()
      .min(0)
      .max(256)
      .meta({ description: 'A description of the registry to be created.' })
      .exactOptional(),
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'Key-value pairs associated with a resource.' })
      .exactOptional(),
  }),
  response: CreateRegistryResponseSchema,
})

export const deleteV1RegistriesNameRegistryNameHandler = defineHandler({
  param: z.object({ registryName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getV1RegistriesNameRegistryNameSchemasNameSchemaNameHandler = defineHandler({
  param: z.object({ registryName: z.string(), schemaName: z.string() }),
  query: z.object({ schemaVersion: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeSchemaResponseSchema,
})

export const putV1RegistriesNameRegistryNameSchemasNameSchemaNameHandler = defineHandler({
  param: z.object({ registryName: z.string(), schemaName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ClientTokenId: z
      .string()
      .min(0)
      .max(36)
      .meta({ description: 'The ID of the client token.' })
      .exactOptional(),
    Content: z
      .string()
      .min(1)
      .max(100000)
      .meta({ description: 'The source of the schema definition.' })
      .exactOptional(),
    Description: z
      .string()
      .min(0)
      .max(256)
      .meta({ description: 'The description of the schema.' })
      .exactOptional(),
    Type: z
      .enum(['OpenApi3', 'JSONSchemaDraft4'])
      .meta({ description: 'The schema type for the events schema.' })
      .exactOptional(),
  }),
  response: UpdateSchemaResponseSchema,
})

export const postV1RegistriesNameRegistryNameSchemasNameSchemaNameHandler = defineHandler({
  param: z.object({ registryName: z.string(), schemaName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Content: z
      .string()
      .min(1)
      .max(100000)
      .meta({ description: 'The source of the schema definition.' }),
    Description: z
      .string()
      .min(0)
      .max(256)
      .meta({ description: 'A description of the schema.' })
      .exactOptional(),
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'Key-value pairs associated with a resource.' })
      .exactOptional(),
    Type: z.enum(['OpenApi3', 'JSONSchemaDraft4']).meta({ description: 'The type of schema.' }),
  }),
  response: CreateSchemaResponseSchema,
})

export const deleteV1RegistriesNameRegistryNameSchemasNameSchemaNameHandler = defineHandler({
  param: z.object({ registryName: z.string(), schemaName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getV1DiscoverersIdDiscovererIdHandler = defineHandler({
  param: z.object({ discovererId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeDiscovererResponseSchema,
})

export const putV1DiscoverersIdDiscovererIdHandler = defineHandler({
  param: z.object({ discovererId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Description: z
      .string()
      .min(0)
      .max(256)
      .meta({ description: 'The description of the discoverer to update.' })
      .exactOptional(),
    CrossAccount: z
      .boolean()
      .meta({
        description:
          'Support discovery of schemas in events sent to the bus from another account. (default: true)',
      })
      .exactOptional(),
  }),
  response: UpdateDiscovererResponseSchema,
})

export const deleteV1DiscoverersIdDiscovererIdHandler = defineHandler({
  param: z.object({ discovererId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getV1PolicyHandler = defineHandler({
  query: z.object({ registryName: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetResourcePolicyResponseSchema,
})

export const putV1PolicyHandler = defineHandler({
  query: z.object({ registryName: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Policy: z.string().meta({ description: 'The resource-based policy.' }),
    RevisionId: z.string().meta({ description: 'The revision ID of the policy.' }).exactOptional(),
  }),
  response: PutResourcePolicyResponseSchema,
})

export const deleteV1PolicyHandler = defineHandler({
  query: z.object({ registryName: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const deleteV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionSchemaVersionHandler =
  defineHandler({
    param: z.object({
      registryName: z.string(),
      schemaName: z.string(),
      schemaVersion: z.string(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  })

export const getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageHandler =
  defineHandler({
    param: z.object({ language: z.string(), registryName: z.string(), schemaName: z.string() }),
    query: z.object({ schemaVersion: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: DescribeCodeBindingResponseSchema,
  })

export const postV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageHandler =
  defineHandler({
    param: z.object({ language: z.string(), registryName: z.string(), schemaName: z.string() }),
    query: z.object({ schemaVersion: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: PutCodeBindingResponseSchema,
  })

export const getV1RegistriesNameRegistryNameSchemasNameSchemaNameExportTypeHandler = defineHandler({
  param: z.object({ registryName: z.string(), schemaName: z.string() }),
  query: z.object({ schemaVersion: z.string().exactOptional(), type: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ExportSchemaResponseSchema,
})

export const getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSourceHandler =
  defineHandler({
    param: z.object({ language: z.string(), registryName: z.string(), schemaName: z.string() }),
    query: z.object({ schemaVersion: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: GetCodeBindingSourceResponseSchema,
  })

export const postV1DiscoverHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Events: z
      .array(GetDiscoveredSchemaVersionItemInputSchema)
      .min(1)
      .max(10)
      .meta({
        description:
          'An array of strings where each string is a JSON event. These are the events that were used to generate the schema. The array includes a single type of event and has a maximum size of 10 events.',
      }),
    Type: z.enum(['OpenApi3', 'JSONSchemaDraft4']).meta({ description: 'The type of event.' }),
  }),
  response: GetDiscoveredSchemaResponseSchema,
})

export const getV1RegistriesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    registryNamePrefix: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    Limit: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListRegistriesResponseSchema,
})

export const getV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionsHandler = defineHandler({
  param: z.object({ registryName: z.string(), schemaName: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    Limit: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListSchemaVersionsResponseSchema,
})

export const getV1RegistriesNameRegistryNameSchemasHandler = defineHandler({
  param: z.object({ registryName: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    schemaNamePrefix: z.string().exactOptional(),
    Limit: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListSchemasResponseSchema,
})

export const getV1RegistriesNameRegistryNameSchemasSearchKeywordsHandler = defineHandler({
  param: z.object({ registryName: z.string() }),
  query: z.object({
    keywords: z.string(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    Limit: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: SearchSchemasResponseSchema,
})

export const postV1DiscoverersIdDiscovererIdStartHandler = defineHandler({
  param: z.object({ discovererId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: StartDiscovererResponseSchema,
})

export const postV1DiscoverersIdDiscovererIdStopHandler = defineHandler({
  param: z.object({ discovererId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: StopDiscovererResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({ 'resource-arn': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({ 'resource-arn': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'Key-value pairs associated with a resource.' }),
  }),
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({ 'resource-arn': z.string() }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(StringSchema),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})
