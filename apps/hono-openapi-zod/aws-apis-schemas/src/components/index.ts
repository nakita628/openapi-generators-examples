import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const StringSchema = z.string().meta({ ref: '__string' })

export type String = z.infer<typeof StringSchema>

export const DiscovererStateSchema = z.enum(['STARTED', 'STOPPED']).meta({ ref: 'DiscovererState' })

export type DiscovererState = z.infer<typeof DiscovererStateSchema>

export const BooleanSchema = z.boolean().meta({ ref: '__boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const TagsSchema = z
  .record(z.string(), StringSchema)
  .meta({ description: 'Key-value pairs associated with a resource.' })
  .meta({ ref: 'Tags' })

export type Tags = z.infer<typeof TagsSchema>

export const CreateDiscovererResponseSchema = z
  .object({
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the discoverer.' }),
      )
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
  .meta({ ref: 'CreateDiscovererResponse' })

export type CreateDiscovererResponse = z.infer<typeof CreateDiscovererResponseSchema>

export const BadRequestExceptionSchema = z.any().meta({ ref: 'BadRequestException' })

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = z
  .any()
  .meta({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = z.infer<typeof InternalServerErrorExceptionSchema>

export const UnauthorizedExceptionSchema = z.any().meta({ ref: 'UnauthorizedException' })

export type UnauthorizedException = z.infer<typeof UnauthorizedExceptionSchema>

export const ForbiddenExceptionSchema = z.any().meta({ ref: 'ForbiddenException' })

export type ForbiddenException = z.infer<typeof ForbiddenExceptionSchema>

export const ServiceUnavailableExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const CreateRegistryResponseSchema = z
  .object({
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
  .meta({ ref: 'CreateRegistryResponse' })

export type CreateRegistryResponse = z.infer<typeof CreateRegistryResponseSchema>

export const TimestampIso8601Schema = z.iso
  .datetime({ offset: true })
  .meta({ ref: '__timestampIso8601' })

export type TimestampIso8601 = z.infer<typeof TimestampIso8601Schema>

export const CreateSchemaResponseSchema = z
  .object({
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
  .meta({ ref: 'CreateSchemaResponse' })

export type CreateSchemaResponse = z.infer<typeof CreateSchemaResponseSchema>

export const NotFoundExceptionSchema = z.any().meta({ ref: 'NotFoundException' })

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const CodeGenerationStatusSchema = z
  .enum(['CREATE_IN_PROGRESS', 'CREATE_COMPLETE', 'CREATE_FAILED'])
  .meta({ ref: 'CodeGenerationStatus' })

export type CodeGenerationStatus = z.infer<typeof CodeGenerationStatusSchema>

export const DescribeCodeBindingResponseSchema = z
  .object({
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
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version number of the schema.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        CodeGenerationStatusSchema,
        z.any().meta({ description: 'The current status of code binding generation.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeCodeBindingResponse' })

export type DescribeCodeBindingResponse = z.infer<typeof DescribeCodeBindingResponseSchema>

export const TooManyRequestsExceptionSchema = z.any().meta({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const DescribeDiscovererResponseSchema = z
  .object({
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the discoverer.' }),
      )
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
  .meta({ ref: 'DescribeDiscovererResponse' })

export type DescribeDiscovererResponse = z.infer<typeof DescribeDiscovererResponseSchema>

export const DescribeRegistryResponseSchema = z
  .object({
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
  .meta({ ref: 'DescribeRegistryResponse' })

export type DescribeRegistryResponse = z.infer<typeof DescribeRegistryResponseSchema>

export const DescribeSchemaResponseSchema = z
  .object({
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
  .meta({ ref: 'DescribeSchemaResponse' })

export type DescribeSchemaResponse = z.infer<typeof DescribeSchemaResponseSchema>

export const ExportSchemaResponseSchema = z
  .object({
    Content: StringSchema.exactOptional(),
    SchemaArn: StringSchema.exactOptional(),
    SchemaName: StringSchema.exactOptional(),
    SchemaVersion: StringSchema.exactOptional(),
    Type: StringSchema.exactOptional(),
  })
  .meta({ ref: 'ExportSchemaResponse' })

export type ExportSchemaResponse = z.infer<typeof ExportSchemaResponseSchema>

export const BodySchema = z.string().meta({ ref: 'Body' })

export type Body = z.infer<typeof BodySchema>

export const GetCodeBindingSourceResponseSchema = z
  .object({ Body: BodySchema.exactOptional() })
  .meta({ ref: 'GetCodeBindingSourceResponse' })

export type GetCodeBindingSourceResponse = z.infer<typeof GetCodeBindingSourceResponseSchema>

export const GetDiscoveredSchemaResponseSchema = z
  .object({
    Content: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The source of the schema definition.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetDiscoveredSchemaResponse' })

export type GetDiscoveredSchemaResponse = z.infer<typeof GetDiscoveredSchemaResponseSchema>

export const GetDiscoveredSchemaVersionItemInputSchema = z
  .string()
  .min(1)
  .max(100000)
  .meta({ ref: 'GetDiscoveredSchemaVersionItemInput' })

export type GetDiscoveredSchemaVersionItemInput = z.infer<
  typeof GetDiscoveredSchemaVersionItemInputSchema
>

export const GetResourcePolicyResponseSchema = z
  .object({
    Policy: z
      .intersection(StringSchema, z.any().meta({ description: 'The resource-based policy.' }))
      .exactOptional(),
    RevisionId: z
      .intersection(StringSchema, z.any().meta({ description: 'The revision ID.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetResourcePolicyResponse' })

export type GetResourcePolicyResponse = z.infer<typeof GetResourcePolicyResponseSchema>

export const DiscovererSummarySchema = z
  .object({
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
  .meta({ ref: 'DiscovererSummary' })

export type DiscovererSummary = z.infer<typeof DiscovererSummarySchema>

export const ListOfDiscovererSummarySchema = z
  .array(DiscovererSummarySchema)
  .meta({ ref: '__listOfDiscovererSummary' })

export type ListOfDiscovererSummary = z.infer<typeof ListOfDiscovererSummarySchema>

export const ListDiscoverersResponseSchema = z
  .object({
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
  .meta({ ref: 'ListDiscoverersResponse' })

export type ListDiscoverersResponse = z.infer<typeof ListDiscoverersResponseSchema>

export const RegistrySummarySchema = z
  .object({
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
  .meta({ ref: 'RegistrySummary' })

export type RegistrySummary = z.infer<typeof RegistrySummarySchema>

export const ListOfRegistrySummarySchema = z
  .array(RegistrySummarySchema)
  .meta({ ref: '__listOfRegistrySummary' })

export type ListOfRegistrySummary = z.infer<typeof ListOfRegistrySummarySchema>

export const ListRegistriesResponseSchema = z
  .object({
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
  .meta({ ref: 'ListRegistriesResponse' })

export type ListRegistriesResponse = z.infer<typeof ListRegistriesResponseSchema>

export const TypeSchema = z.enum(['OpenApi3', 'JSONSchemaDraft4']).meta({ ref: 'Type' })

export type Type = z.infer<typeof TypeSchema>

export const SchemaVersionSummarySchema = z
  .object({
    SchemaArn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the schema version.' }))
      .exactOptional(),
    SchemaName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the schema.' }))
      .exactOptional(),
    SchemaVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version number of the schema.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(TypeSchema, z.any().meta({ description: 'The type of schema.' }))
      .exactOptional(),
  })
  .meta({ ref: 'SchemaVersionSummary' })

export type SchemaVersionSummary = z.infer<typeof SchemaVersionSummarySchema>

export const ListOfSchemaVersionSummarySchema = z
  .array(SchemaVersionSummarySchema)
  .meta({ ref: '__listOfSchemaVersionSummary' })

export type ListOfSchemaVersionSummary = z.infer<typeof ListOfSchemaVersionSummarySchema>

export const ListSchemaVersionsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListSchemaVersionsResponse' })

export type ListSchemaVersionsResponse = z.infer<typeof ListSchemaVersionsResponseSchema>

export const LongSchema = z.int().meta({ ref: '__long' })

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
  .meta({ ref: 'SchemaSummary' })

export type SchemaSummary = z.infer<typeof SchemaSummarySchema>

export const ListOfSchemaSummarySchema = z
  .array(SchemaSummarySchema)
  .meta({ ref: '__listOfSchemaSummary' })

export type ListOfSchemaSummary = z.infer<typeof ListOfSchemaSummarySchema>

export const ListSchemasResponseSchema = z
  .object({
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
  .meta({ ref: 'ListSchemasResponse' })

export type ListSchemasResponse = z.infer<typeof ListSchemasResponseSchema>

export const ListTagsForResourceResponseSchema = z
  .object({ Tags: z.intersection(TagsSchema, z.any()).exactOptional() })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const PutCodeBindingResponseSchema = z
  .object({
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
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version number of the schema.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        CodeGenerationStatusSchema,
        z.any().meta({ description: 'The current status of code binding generation.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutCodeBindingResponse' })

export type PutCodeBindingResponse = z.infer<typeof PutCodeBindingResponseSchema>

export const GoneExceptionSchema = z.any().meta({ ref: 'GoneException' })

export type GoneException = z.infer<typeof GoneExceptionSchema>

export const PutResourcePolicyResponseSchema = z
  .object({
    Policy: z
      .intersection(StringSchema, z.any().meta({ description: 'The resource-based policy.' }))
      .exactOptional(),
    RevisionId: z
      .intersection(StringSchema, z.any().meta({ description: 'The revision ID of the policy.' }))
      .exactOptional(),
  })
  .meta({ ref: 'PutResourcePolicyResponse' })

export type PutResourcePolicyResponse = z.infer<typeof PutResourcePolicyResponseSchema>

export const PreconditionFailedExceptionSchema = z
  .any()
  .meta({ ref: 'PreconditionFailedException' })

export type PreconditionFailedException = z.infer<typeof PreconditionFailedExceptionSchema>

export const SearchSchemaVersionSummarySchema = z
  .object({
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
  .meta({ ref: 'SearchSchemaVersionSummary' })

export type SearchSchemaVersionSummary = z.infer<typeof SearchSchemaVersionSummarySchema>

export const ListOfSearchSchemaVersionSummarySchema = z
  .array(SearchSchemaVersionSummarySchema)
  .meta({ ref: '__listOfSearchSchemaVersionSummary' })

export type ListOfSearchSchemaVersionSummary = z.infer<
  typeof ListOfSearchSchemaVersionSummarySchema
>

export const SearchSchemaSummarySchema = z
  .object({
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
  .meta({ ref: 'SearchSchemaSummary' })

export type SearchSchemaSummary = z.infer<typeof SearchSchemaSummarySchema>

export const ListOfSearchSchemaSummarySchema = z
  .array(SearchSchemaSummarySchema)
  .meta({ ref: '__listOfSearchSchemaSummary' })

export type ListOfSearchSchemaSummary = z.infer<typeof ListOfSearchSchemaSummarySchema>

export const SearchSchemasResponseSchema = z
  .object({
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
  .meta({ ref: 'SearchSchemasResponse' })

export type SearchSchemasResponse = z.infer<typeof SearchSchemasResponseSchema>

export const StartDiscovererResponseSchema = z
  .object({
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
  .meta({ ref: 'StartDiscovererResponse' })

export type StartDiscovererResponse = z.infer<typeof StartDiscovererResponseSchema>

export const StopDiscovererResponseSchema = z
  .object({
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
  .meta({ ref: 'StopDiscovererResponse' })

export type StopDiscovererResponse = z.infer<typeof StopDiscovererResponseSchema>

export const UpdateDiscovererResponseSchema = z
  .object({
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the discoverer.' }),
      )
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
  .meta({ ref: 'UpdateDiscovererResponse' })

export type UpdateDiscovererResponse = z.infer<typeof UpdateDiscovererResponseSchema>

export const UpdateRegistryResponseSchema = z
  .object({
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
  .meta({ ref: 'UpdateRegistryResponse' })

export type UpdateRegistryResponse = z.infer<typeof UpdateRegistryResponseSchema>

export const UpdateSchemaResponseSchema = z
  .object({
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
  .meta({ ref: 'UpdateSchemaResponse' })

export type UpdateSchemaResponse = z.infer<typeof UpdateSchemaResponseSchema>

export const StringMin0Max256Schema = z.string().min(0).max(256).meta({ ref: '__stringMin0Max256' })

export type StringMin0Max256 = z.infer<typeof StringMin0Max256Schema>

export const StringMin20Max1600Schema = z
  .string()
  .min(20)
  .max(1600)
  .meta({ ref: '__stringMin20Max1600' })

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
  .meta({ ref: 'CreateDiscovererRequest' })

export type CreateDiscovererRequest = z.infer<typeof CreateDiscovererRequestSchema>

export const CreateRegistryRequestSchema = z
  .object({
    Description: z
      .intersection(
        StringMin0Max256Schema,
        z.any().meta({ description: 'A description of the registry to be created.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'Tags to associate with the registry.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateRegistryRequest' })

export type CreateRegistryRequest = z.infer<typeof CreateRegistryRequestSchema>

export const StringMin1Max100000Schema = z
  .string()
  .min(1)
  .max(100000)
  .meta({ ref: '__stringMin1Max100000' })

export type StringMin1Max100000 = z.infer<typeof StringMin1Max100000Schema>

export const CreateSchemaRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateSchemaRequest' })

export type CreateSchemaRequest = z.infer<typeof CreateSchemaRequestSchema>

export const DeleteDiscovererRequestSchema = z.object({}).meta({ ref: 'DeleteDiscovererRequest' })

export type DeleteDiscovererRequest = z.infer<typeof DeleteDiscovererRequestSchema>

export const DeleteRegistryRequestSchema = z.object({}).meta({ ref: 'DeleteRegistryRequest' })

export type DeleteRegistryRequest = z.infer<typeof DeleteRegistryRequestSchema>

export const DeleteResourcePolicyRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteResourcePolicyRequest' })

export type DeleteResourcePolicyRequest = z.infer<typeof DeleteResourcePolicyRequestSchema>

export const DeleteSchemaRequestSchema = z.object({}).meta({ ref: 'DeleteSchemaRequest' })

export type DeleteSchemaRequest = z.infer<typeof DeleteSchemaRequestSchema>

export const DeleteSchemaVersionRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteSchemaVersionRequest' })

export type DeleteSchemaVersionRequest = z.infer<typeof DeleteSchemaVersionRequestSchema>

export const DescribeCodeBindingRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeCodeBindingRequest' })

export type DescribeCodeBindingRequest = z.infer<typeof DescribeCodeBindingRequestSchema>

export const DescribeDiscovererRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeDiscovererRequest' })

export type DescribeDiscovererRequest = z.infer<typeof DescribeDiscovererRequestSchema>

export const DescribeRegistryRequestSchema = z.object({}).meta({ ref: 'DescribeRegistryRequest' })

export type DescribeRegistryRequest = z.infer<typeof DescribeRegistryRequestSchema>

export const DescribeSchemaRequestSchema = z.object({}).meta({ ref: 'DescribeSchemaRequest' })

export type DescribeSchemaRequest = z.infer<typeof DescribeSchemaRequestSchema>

export const ExportSchemaRequestSchema = z.object({}).meta({ ref: 'ExportSchemaRequest' })

export type ExportSchemaRequest = z.infer<typeof ExportSchemaRequestSchema>

export const GetCodeBindingSourceRequestSchema = z
  .object({})
  .meta({ ref: 'GetCodeBindingSourceRequest' })

export type GetCodeBindingSourceRequest = z.infer<typeof GetCodeBindingSourceRequestSchema>

export const ListOfGetDiscoveredSchemaVersionItemInputSchema = z
  .array(GetDiscoveredSchemaVersionItemInputSchema)
  .min(1)
  .max(10)
  .meta({ ref: '__listOfGetDiscoveredSchemaVersionItemInput' })

export type ListOfGetDiscoveredSchemaVersionItemInput = z.infer<
  typeof ListOfGetDiscoveredSchemaVersionItemInputSchema
>

export const GetDiscoveredSchemaRequestSchema = z
  .object({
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
  .meta({ ref: 'GetDiscoveredSchemaRequest' })

export type GetDiscoveredSchemaRequest = z.infer<typeof GetDiscoveredSchemaRequestSchema>

export const GetResourcePolicyRequestSchema = z.object({}).meta({ ref: 'GetResourcePolicyRequest' })

export type GetResourcePolicyRequest = z.infer<typeof GetResourcePolicyRequestSchema>

export const IntegerSchema = z.int().meta({ ref: '__integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const ListDiscoverersRequestSchema = z.object({}).meta({ ref: 'ListDiscoverersRequest' })

export type ListDiscoverersRequest = z.infer<typeof ListDiscoverersRequestSchema>

export const ListRegistriesRequestSchema = z.object({}).meta({ ref: 'ListRegistriesRequest' })

export type ListRegistriesRequest = z.infer<typeof ListRegistriesRequestSchema>

export const ListSchemaVersionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListSchemaVersionsRequest' })

export type ListSchemaVersionsRequest = z.infer<typeof ListSchemaVersionsRequestSchema>

export const ListSchemasRequestSchema = z.object({}).meta({ ref: 'ListSchemasRequest' })

export type ListSchemasRequest = z.infer<typeof ListSchemasRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutCodeBindingRequestSchema = z.object({}).meta({ ref: 'PutCodeBindingRequest' })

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
  .meta({ ref: 'PutResourcePolicyRequest' })

export type PutResourcePolicyRequest = z.infer<typeof PutResourcePolicyRequestSchema>

export const SearchSchemasRequestSchema = z.object({}).meta({ ref: 'SearchSchemasRequest' })

export type SearchSchemasRequest = z.infer<typeof SearchSchemasRequestSchema>

export const StartDiscovererRequestSchema = z.object({}).meta({ ref: 'StartDiscovererRequest' })

export type StartDiscovererRequest = z.infer<typeof StartDiscovererRequestSchema>

export const StopDiscovererRequestSchema = z.object({}).meta({ ref: 'StopDiscovererRequest' })

export type StopDiscovererRequest = z.infer<typeof StopDiscovererRequestSchema>

export const TagResourceRequestSchema = z
  .object({
    Tags: z.intersection(
      TagsSchema,
      z.any().meta({ description: 'Tags associated with the resource.' }),
    ),
  })
  .meta({ description: '' })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const ListOfStringSchema = z.array(StringSchema).meta({ ref: '__listOf__string' })

export type ListOfString = z.infer<typeof ListOfStringSchema>

export const UntagResourceRequestSchema = z.object({}).meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateDiscovererRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateDiscovererRequest' })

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
  .meta({ ref: 'UpdateRegistryRequest' })

export type UpdateRegistryRequest = z.infer<typeof UpdateRegistryRequestSchema>

export const StringMin0Max36Schema = z.string().min(0).max(36).meta({ ref: '__stringMin0Max36' })

export type StringMin0Max36 = z.infer<typeof StringMin0Max36Schema>

export const UpdateSchemaRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateSchemaRequest' })

export type UpdateSchemaRequest = z.infer<typeof UpdateSchemaRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
