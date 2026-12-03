import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const DiscovererStateSchema = v.picklist(['STARTED', 'STOPPED'])

export type DiscovererState = v.InferOutput<typeof DiscovererStateSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const TagsSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.description('Key-value pairs associated with a resource.'),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const CreateDiscovererResponseSchema = v.partial(
  v.object({
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the discoverer.')),
    ]),
    DiscovererArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the discoverer.')),
    ]),
    DiscovererId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the discoverer.')),
    ]),
    SourceArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the event bus.')),
    ]),
    State: v.intersect([
      DiscovererStateSchema,
      v.pipe(v.any(), v.description('The state of the discoverer.')),
    ]),
    CrossAccount: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Status if the discoverer will discover schemas from events sent from another account.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags associated with the resource.')),
    ]),
  }),
)

export type CreateDiscovererResponse = v.InferOutput<typeof CreateDiscovererResponseSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = v.any()

export type InternalServerErrorException = v.InferOutput<typeof InternalServerErrorExceptionSchema>

export const UnauthorizedExceptionSchema = v.any()

export type UnauthorizedException = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const ForbiddenExceptionSchema = v.any()

export type ForbiddenException = v.InferOutput<typeof ForbiddenExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const CreateRegistryResponseSchema = v.partial(
  v.object({
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the registry.')),
    ]),
    RegistryArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the registry.')),
    ]),
    RegistryName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the registry.')),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags associated with the registry.')),
    ]),
  }),
)

export type CreateRegistryResponse = v.InferOutput<typeof CreateRegistryResponseSchema>

export const TimestampIso8601Schema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampIso8601 = v.InferOutput<typeof TimestampIso8601Schema>

export const CreateSchemaResponseSchema = v.partial(
  v.object({
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the schema.')),
    ]),
    LastModified: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date and time that schema was modified.')),
    ]),
    SchemaArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the schema.')),
    ]),
    SchemaName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the schema.')),
    ]),
    SchemaVersion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The version number of the schema')),
    ]),
    Tags: v.intersect([TagsSchema, v.any()]),
    Type: v.intersect([StringSchema, v.pipe(v.any(), v.description('The type of the schema.'))]),
    VersionCreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date the schema version was created.')),
    ]),
  }),
)

export type CreateSchemaResponse = v.InferOutput<typeof CreateSchemaResponseSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const CodeGenerationStatusSchema = v.picklist([
  'CREATE_IN_PROGRESS',
  'CREATE_COMPLETE',
  'CREATE_FAILED',
])

export type CodeGenerationStatus = v.InferOutput<typeof CodeGenerationStatusSchema>

export const DescribeCodeBindingResponseSchema = v.partial(
  v.object({
    CreationDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The time and date that the code binding was created.')),
    ]),
    LastModified: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date and time that code bindings were modified.')),
    ]),
    SchemaVersion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The version number of the schema.')),
    ]),
    Status: v.intersect([
      CodeGenerationStatusSchema,
      v.pipe(v.any(), v.description('The current status of code binding generation.')),
    ]),
  }),
)

export type DescribeCodeBindingResponse = v.InferOutput<typeof DescribeCodeBindingResponseSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const DescribeDiscovererResponseSchema = v.partial(
  v.object({
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the discoverer.')),
    ]),
    DiscovererArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the discoverer.')),
    ]),
    DiscovererId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the discoverer.')),
    ]),
    SourceArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the event bus.')),
    ]),
    State: v.intersect([
      DiscovererStateSchema,
      v.pipe(v.any(), v.description('The state of the discoverer.')),
    ]),
    CrossAccount: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Status if the discoverer will discover schemas from events sent from another account.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags associated with the resource.')),
    ]),
  }),
)

export type DescribeDiscovererResponse = v.InferOutput<typeof DescribeDiscovererResponseSchema>

export const DescribeRegistryResponseSchema = v.partial(
  v.object({
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the registry.')),
    ]),
    RegistryArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the registry.')),
    ]),
    RegistryName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the registry.')),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags associated with the registry.')),
    ]),
  }),
)

export type DescribeRegistryResponse = v.InferOutput<typeof DescribeRegistryResponseSchema>

export const DescribeSchemaResponseSchema = v.partial(
  v.object({
    Content: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The source of the schema definition.')),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the schema.')),
    ]),
    LastModified: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date and time that schema was modified.')),
    ]),
    SchemaArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the schema.')),
    ]),
    SchemaName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the schema.')),
    ]),
    SchemaVersion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The version number of the schema')),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags associated with the resource.')),
    ]),
    Type: v.intersect([StringSchema, v.pipe(v.any(), v.description('The type of the schema.'))]),
    VersionCreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date the schema version was created.')),
    ]),
  }),
)

export type DescribeSchemaResponse = v.InferOutput<typeof DescribeSchemaResponseSchema>

export const ExportSchemaResponseSchema = v.partial(
  v.object({
    Content: StringSchema,
    SchemaArn: StringSchema,
    SchemaName: StringSchema,
    SchemaVersion: StringSchema,
    Type: StringSchema,
  }),
)

export type ExportSchemaResponse = v.InferOutput<typeof ExportSchemaResponseSchema>

export const BodySchema = v.string()

export type Body = v.InferOutput<typeof BodySchema>

export const GetCodeBindingSourceResponseSchema = v.partial(v.object({ Body: BodySchema }))

export type GetCodeBindingSourceResponse = v.InferOutput<typeof GetCodeBindingSourceResponseSchema>

export const GetDiscoveredSchemaResponseSchema = v.partial(
  v.object({
    Content: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The source of the schema definition.')),
    ]),
  }),
)

export type GetDiscoveredSchemaResponse = v.InferOutput<typeof GetDiscoveredSchemaResponseSchema>

export const GetDiscoveredSchemaVersionItemInputSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(100000),
)

export type GetDiscoveredSchemaVersionItemInput = v.InferOutput<
  typeof GetDiscoveredSchemaVersionItemInputSchema
>

export const GetResourcePolicyResponseSchema = v.partial(
  v.object({
    Policy: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The resource-based policy.')),
    ]),
    RevisionId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The revision ID.'))]),
  }),
)

export type GetResourcePolicyResponse = v.InferOutput<typeof GetResourcePolicyResponseSchema>

export const DiscovererSummarySchema = v.partial(
  v.object({
    DiscovererArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the discoverer.')),
    ]),
    DiscovererId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the discoverer.')),
    ]),
    SourceArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the event bus.')),
    ]),
    State: v.intersect([
      DiscovererStateSchema,
      v.pipe(v.any(), v.description('The state of the discoverer.')),
    ]),
    CrossAccount: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Status if the discoverer will discover schemas from events sent from another account.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags associated with the resource.')),
    ]),
  }),
)

export type DiscovererSummary = v.InferOutput<typeof DiscovererSummarySchema>

export const ListOfDiscovererSummarySchema = v.array(DiscovererSummarySchema)

export type ListOfDiscovererSummary = v.InferOutput<typeof ListOfDiscovererSummarySchema>

export const ListDiscoverersResponseSchema = v.partial(
  v.object({
    Discoverers: v.intersect([
      ListOfDiscovererSummarySchema,
      v.pipe(v.any(), v.description('An array of DiscovererSummary information.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
        ),
      ),
    ]),
  }),
)

export type ListDiscoverersResponse = v.InferOutput<typeof ListDiscoverersResponseSchema>

export const RegistrySummarySchema = v.partial(
  v.object({
    RegistryArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the registry.')),
    ]),
    RegistryName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the registry.')),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags associated with the registry.')),
    ]),
  }),
)

export type RegistrySummary = v.InferOutput<typeof RegistrySummarySchema>

export const ListOfRegistrySummarySchema = v.array(RegistrySummarySchema)

export type ListOfRegistrySummary = v.InferOutput<typeof ListOfRegistrySummarySchema>

export const ListRegistriesResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
        ),
      ),
    ]),
    Registries: v.intersect([
      ListOfRegistrySummarySchema,
      v.pipe(v.any(), v.description('An array of registry summaries.')),
    ]),
  }),
)

export type ListRegistriesResponse = v.InferOutput<typeof ListRegistriesResponseSchema>

export const TypeSchema = v.picklist(['OpenApi3', 'JSONSchemaDraft4'])

export type Type = v.InferOutput<typeof TypeSchema>

export const SchemaVersionSummarySchema = v.partial(
  v.object({
    SchemaArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the schema version.')),
    ]),
    SchemaName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the schema.')),
    ]),
    SchemaVersion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The version number of the schema.')),
    ]),
    Type: v.intersect([TypeSchema, v.pipe(v.any(), v.description('The type of schema.'))]),
  }),
)

export type SchemaVersionSummary = v.InferOutput<typeof SchemaVersionSummarySchema>

export const ListOfSchemaVersionSummarySchema = v.array(SchemaVersionSummarySchema)

export type ListOfSchemaVersionSummary = v.InferOutput<typeof ListOfSchemaVersionSummarySchema>

export const ListSchemaVersionsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
        ),
      ),
    ]),
    SchemaVersions: v.intersect([
      ListOfSchemaVersionSummarySchema,
      v.pipe(v.any(), v.description('An array of schema version summaries.')),
    ]),
  }),
)

export type ListSchemaVersionsResponse = v.InferOutput<typeof ListSchemaVersionsResponseSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const SchemaSummarySchema = v.pipe(
  v.partial(
    v.object({
      LastModified: v.intersect([
        TimestampIso8601Schema,
        v.pipe(v.any(), v.description('The date and time that schema was modified.')),
      ]),
      SchemaArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the schema.')),
      ]),
      SchemaName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the schema.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tags associated with the schema.')),
      ]),
      VersionCount: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of versions available for the schema.')),
      ]),
    }),
  ),
  v.description('A summary of schema details.'),
)

export type SchemaSummary = v.InferOutput<typeof SchemaSummarySchema>

export const ListOfSchemaSummarySchema = v.array(SchemaSummarySchema)

export type ListOfSchemaSummary = v.InferOutput<typeof ListOfSchemaSummarySchema>

export const ListSchemasResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
        ),
      ),
    ]),
    Schemas: v.intersect([
      ListOfSchemaSummarySchema,
      v.pipe(v.any(), v.description('An array of schema summaries.')),
    ]),
  }),
)

export type ListSchemasResponse = v.InferOutput<typeof ListSchemasResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({ Tags: v.intersect([TagsSchema, v.any()]) }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const PutCodeBindingResponseSchema = v.partial(
  v.object({
    CreationDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The time and date that the code binding was created.')),
    ]),
    LastModified: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date and time that code bindings were modified.')),
    ]),
    SchemaVersion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The version number of the schema.')),
    ]),
    Status: v.intersect([
      CodeGenerationStatusSchema,
      v.pipe(v.any(), v.description('The current status of code binding generation.')),
    ]),
  }),
)

export type PutCodeBindingResponse = v.InferOutput<typeof PutCodeBindingResponseSchema>

export const GoneExceptionSchema = v.any()

export type GoneException = v.InferOutput<typeof GoneExceptionSchema>

export const PutResourcePolicyResponseSchema = v.partial(
  v.object({
    Policy: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The resource-based policy.')),
    ]),
    RevisionId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The revision ID of the policy.')),
    ]),
  }),
)

export type PutResourcePolicyResponse = v.InferOutput<typeof PutResourcePolicyResponseSchema>

export const PreconditionFailedExceptionSchema = v.any()

export type PreconditionFailedException = v.InferOutput<typeof PreconditionFailedExceptionSchema>

export const SearchSchemaVersionSummarySchema = v.partial(
  v.object({
    CreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date the schema version was created.')),
    ]),
    SchemaVersion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The version number of the schema')),
    ]),
    Type: v.intersect([TypeSchema, v.pipe(v.any(), v.description('The type of schema.'))]),
  }),
)

export type SearchSchemaVersionSummary = v.InferOutput<typeof SearchSchemaVersionSummarySchema>

export const ListOfSearchSchemaVersionSummarySchema = v.array(SearchSchemaVersionSummarySchema)

export type ListOfSearchSchemaVersionSummary = v.InferOutput<
  typeof ListOfSearchSchemaVersionSummarySchema
>

export const SearchSchemaSummarySchema = v.partial(
  v.object({
    RegistryName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the registry.')),
    ]),
    SchemaArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the schema.')),
    ]),
    SchemaName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the schema.')),
    ]),
    SchemaVersions: v.intersect([
      ListOfSearchSchemaVersionSummarySchema,
      v.pipe(v.any(), v.description('An array of schema version summaries.')),
    ]),
  }),
)

export type SearchSchemaSummary = v.InferOutput<typeof SearchSchemaSummarySchema>

export const ListOfSearchSchemaSummarySchema = v.array(SearchSchemaSummarySchema)

export type ListOfSearchSchemaSummary = v.InferOutput<typeof ListOfSearchSchemaSummarySchema>

export const SearchSchemasResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
        ),
      ),
    ]),
    Schemas: v.intersect([
      ListOfSearchSchemaSummarySchema,
      v.pipe(v.any(), v.description('An array of SearchSchemaSummary information.')),
    ]),
  }),
)

export type SearchSchemasResponse = v.InferOutput<typeof SearchSchemasResponseSchema>

export const StartDiscovererResponseSchema = v.partial(
  v.object({
    DiscovererId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the discoverer.')),
    ]),
    State: v.intersect([
      DiscovererStateSchema,
      v.pipe(v.any(), v.description('The state of the discoverer.')),
    ]),
  }),
)

export type StartDiscovererResponse = v.InferOutput<typeof StartDiscovererResponseSchema>

export const StopDiscovererResponseSchema = v.partial(
  v.object({
    DiscovererId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the discoverer.')),
    ]),
    State: v.intersect([
      DiscovererStateSchema,
      v.pipe(v.any(), v.description('The state of the discoverer.')),
    ]),
  }),
)

export type StopDiscovererResponse = v.InferOutput<typeof StopDiscovererResponseSchema>

export const UpdateDiscovererResponseSchema = v.partial(
  v.object({
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the discoverer.')),
    ]),
    DiscovererArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the discoverer.')),
    ]),
    DiscovererId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the discoverer.')),
    ]),
    SourceArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the event bus.')),
    ]),
    State: v.intersect([
      DiscovererStateSchema,
      v.pipe(v.any(), v.description('The state of the discoverer.')),
    ]),
    CrossAccount: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Status if the discoverer will discover schemas from events sent from another account.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags associated with the resource.')),
    ]),
  }),
)

export type UpdateDiscovererResponse = v.InferOutput<typeof UpdateDiscovererResponseSchema>

export const UpdateRegistryResponseSchema = v.partial(
  v.object({
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the registry.')),
    ]),
    RegistryArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the registry.')),
    ]),
    RegistryName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the registry.')),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags associated with the registry.')),
    ]),
  }),
)

export type UpdateRegistryResponse = v.InferOutput<typeof UpdateRegistryResponseSchema>

export const UpdateSchemaResponseSchema = v.partial(
  v.object({
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the schema.')),
    ]),
    LastModified: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date and time that schema was modified.')),
    ]),
    SchemaArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the schema.')),
    ]),
    SchemaName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the schema.')),
    ]),
    SchemaVersion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The version number of the schema')),
    ]),
    Tags: v.intersect([TagsSchema, v.any()]),
    Type: v.intersect([StringSchema, v.pipe(v.any(), v.description('The type of the schema.'))]),
    VersionCreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date the schema version was created.')),
    ]),
  }),
)

export type UpdateSchemaResponse = v.InferOutput<typeof UpdateSchemaResponseSchema>

export const StringMin0Max256Schema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type StringMin0Max256 = v.InferOutput<typeof StringMin0Max256Schema>

export const StringMin20Max1600Schema = v.pipe(
  v.string(),
  v.minCodePoints(20),
  v.maxCodePoints(1600),
)

export type StringMin20Max1600 = v.InferOutput<typeof StringMin20Max1600Schema>

export const CreateDiscovererRequestSchema = v.pipe(
  v.object({
    Description: v.optional(
      v.intersect([
        StringMin0Max256Schema,
        v.pipe(v.any(), v.description('A description for the discoverer.')),
      ]),
    ),
    SourceArn: v.intersect([
      StringMin20Max1600Schema,
      v.pipe(v.any(), v.description('The ARN of the event bus.')),
    ]),
    CrossAccount: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Support discovery of schemas in events sent to the bus from another account. (default: true).',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tags associated with the resource.')),
      ]),
    ),
  }),
  v.description(''),
)

export type CreateDiscovererRequest = v.InferOutput<typeof CreateDiscovererRequestSchema>

export const CreateRegistryRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      StringMin0Max256Schema,
      v.pipe(v.any(), v.description('A description of the registry to be created.')),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags to associate with the registry.')),
    ]),
  }),
)

export type CreateRegistryRequest = v.InferOutput<typeof CreateRegistryRequestSchema>

export const StringMin1Max100000Schema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(100000),
)

export type StringMin1Max100000 = v.InferOutput<typeof StringMin1Max100000Schema>

export const CreateSchemaRequestSchema = v.object({
  Content: v.intersect([
    StringMin1Max100000Schema,
    v.pipe(v.any(), v.description('The source of the schema definition.')),
  ]),
  Description: v.optional(
    v.intersect([
      StringMin0Max256Schema,
      v.pipe(v.any(), v.description('A description of the schema.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([TagsSchema, v.pipe(v.any(), v.description('Tags associated with the schema.'))]),
  ),
  Type: v.intersect([TypeSchema, v.pipe(v.any(), v.description('The type of schema.'))]),
})

export type CreateSchemaRequest = v.InferOutput<typeof CreateSchemaRequestSchema>

export const DeleteDiscovererRequestSchema = v.partial(v.object({}))

export type DeleteDiscovererRequest = v.InferOutput<typeof DeleteDiscovererRequestSchema>

export const DeleteRegistryRequestSchema = v.partial(v.object({}))

export type DeleteRegistryRequest = v.InferOutput<typeof DeleteRegistryRequestSchema>

export const DeleteResourcePolicyRequestSchema = v.partial(v.object({}))

export type DeleteResourcePolicyRequest = v.InferOutput<typeof DeleteResourcePolicyRequestSchema>

export const DeleteSchemaRequestSchema = v.partial(v.object({}))

export type DeleteSchemaRequest = v.InferOutput<typeof DeleteSchemaRequestSchema>

export const DeleteSchemaVersionRequestSchema = v.partial(v.object({}))

export type DeleteSchemaVersionRequest = v.InferOutput<typeof DeleteSchemaVersionRequestSchema>

export const DescribeCodeBindingRequestSchema = v.partial(v.object({}))

export type DescribeCodeBindingRequest = v.InferOutput<typeof DescribeCodeBindingRequestSchema>

export const DescribeDiscovererRequestSchema = v.partial(v.object({}))

export type DescribeDiscovererRequest = v.InferOutput<typeof DescribeDiscovererRequestSchema>

export const DescribeRegistryRequestSchema = v.partial(v.object({}))

export type DescribeRegistryRequest = v.InferOutput<typeof DescribeRegistryRequestSchema>

export const DescribeSchemaRequestSchema = v.partial(v.object({}))

export type DescribeSchemaRequest = v.InferOutput<typeof DescribeSchemaRequestSchema>

export const ExportSchemaRequestSchema = v.partial(v.object({}))

export type ExportSchemaRequest = v.InferOutput<typeof ExportSchemaRequestSchema>

export const GetCodeBindingSourceRequestSchema = v.partial(v.object({}))

export type GetCodeBindingSourceRequest = v.InferOutput<typeof GetCodeBindingSourceRequestSchema>

export const ListOfGetDiscoveredSchemaVersionItemInputSchema = v.pipe(
  v.array(GetDiscoveredSchemaVersionItemInputSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type ListOfGetDiscoveredSchemaVersionItemInput = v.InferOutput<
  typeof ListOfGetDiscoveredSchemaVersionItemInputSchema
>

export const GetDiscoveredSchemaRequestSchema = v.object({
  Events: v.intersect([
    ListOfGetDiscoveredSchemaVersionItemInputSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of strings where each string is a JSON event. These are the events that were used to generate the schema. The array includes a single type of event and has a maximum size of 10 events.',
      ),
    ),
  ]),
  Type: v.intersect([TypeSchema, v.pipe(v.any(), v.description('The type of event.'))]),
})

export type GetDiscoveredSchemaRequest = v.InferOutput<typeof GetDiscoveredSchemaRequestSchema>

export const GetResourcePolicyRequestSchema = v.partial(v.object({}))

export type GetResourcePolicyRequest = v.InferOutput<typeof GetResourcePolicyRequestSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ListDiscoverersRequestSchema = v.partial(v.object({}))

export type ListDiscoverersRequest = v.InferOutput<typeof ListDiscoverersRequestSchema>

export const ListRegistriesRequestSchema = v.partial(v.object({}))

export type ListRegistriesRequest = v.InferOutput<typeof ListRegistriesRequestSchema>

export const ListSchemaVersionsRequestSchema = v.partial(v.object({}))

export type ListSchemaVersionsRequest = v.InferOutput<typeof ListSchemaVersionsRequestSchema>

export const ListSchemasRequestSchema = v.partial(v.object({}))

export type ListSchemasRequest = v.InferOutput<typeof ListSchemasRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PutCodeBindingRequestSchema = v.partial(v.object({}))

export type PutCodeBindingRequest = v.InferOutput<typeof PutCodeBindingRequestSchema>

export const PutResourcePolicyRequestSchema = v.pipe(
  v.object({
    Policy: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The resource-based policy.')),
    ]),
    RevisionId: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The revision ID of the policy.'))]),
    ),
  }),
  v.description('The name of the policy.'),
)

export type PutResourcePolicyRequest = v.InferOutput<typeof PutResourcePolicyRequestSchema>

export const SearchSchemasRequestSchema = v.partial(v.object({}))

export type SearchSchemasRequest = v.InferOutput<typeof SearchSchemasRequestSchema>

export const StartDiscovererRequestSchema = v.partial(v.object({}))

export type StartDiscovererRequest = v.InferOutput<typeof StartDiscovererRequestSchema>

export const StopDiscovererRequestSchema = v.partial(v.object({}))

export type StopDiscovererRequest = v.InferOutput<typeof StopDiscovererRequestSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Tags associated with the resource.')),
    ]),
  }),
  v.description(''),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const ListOfStringSchema = v.array(StringSchema)

export type ListOfString = v.InferOutput<typeof ListOfStringSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDiscovererRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      StringMin0Max256Schema,
      v.pipe(v.any(), v.description('The description of the discoverer to update.')),
    ]),
    CrossAccount: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Support discovery of schemas in events sent to the bus from another account. (default: true)',
        ),
      ),
    ]),
  }),
)

export type UpdateDiscovererRequest = v.InferOutput<typeof UpdateDiscovererRequestSchema>

export const UpdateRegistryRequestSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        StringMin0Max256Schema,
        v.pipe(v.any(), v.description('The description of the registry to update.')),
      ]),
    }),
  ),
  v.description('Updates the registry.'),
)

export type UpdateRegistryRequest = v.InferOutput<typeof UpdateRegistryRequestSchema>

export const StringMin0Max36Schema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(36))

export type StringMin0Max36 = v.InferOutput<typeof StringMin0Max36Schema>

export const UpdateSchemaRequestSchema = v.partial(
  v.object({
    ClientTokenId: v.intersect([
      StringMin0Max36Schema,
      v.pipe(v.any(), v.description('The ID of the client token.')),
    ]),
    Content: v.intersect([
      StringMin1Max100000Schema,
      v.pipe(v.any(), v.description('The source of the schema definition.')),
    ]),
    Description: v.intersect([
      StringMin0Max256Schema,
      v.pipe(v.any(), v.description('The description of the schema.')),
    ]),
    Type: v.intersect([
      TypeSchema,
      v.pipe(v.any(), v.description('The schema type for the events schema.')),
    ]),
  }),
)

export type UpdateSchemaRequest = v.InferOutput<typeof UpdateSchemaRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getV1DiscoverersHandler = defineHandler({
  query: v.partial(
    v.object({
      discovererIdPrefix: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      nextToken: v.string(),
      sourceArnPrefix: v.string(),
      Limit: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListDiscoverersResponseSchema,
})

export const postV1DiscoverersHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
        v.description('A description for the discoverer.'),
      ),
    ),
    SourceArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(1600)),
      v.description('The ARN of the event bus.'),
    ),
    CrossAccount: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Support discovery of schemas in events sent to the bus from another account. (default: true).',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description('Key-value pairs associated with a resource.'),
      ),
    ),
  }),
  response: CreateDiscovererResponseSchema,
})

export const getV1RegistriesNameRegistryNameHandler = defineHandler({
  param: v.object({ registryName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeRegistryResponseSchema,
})

export const putV1RegistriesNameRegistryNameHandler = defineHandler({
  param: v.object({ registryName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
        v.description('The description of the registry to update.'),
      ),
    }),
  ),
  response: UpdateRegistryResponseSchema,
})

export const postV1RegistriesNameRegistryNameHandler = defineHandler({
  param: v.object({ registryName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
        v.description('A description of the registry to be created.'),
      ),
      tags: v.pipe(
        v.record(v.string(), StringSchema),
        v.description('Key-value pairs associated with a resource.'),
      ),
    }),
  ),
  response: CreateRegistryResponseSchema,
})

export const deleteV1RegistriesNameRegistryNameHandler = defineHandler({
  param: v.object({ registryName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getV1RegistriesNameRegistryNameSchemasNameSchemaNameHandler = defineHandler({
  param: v.object({ registryName: v.string(), schemaName: v.string() }),
  query: v.partial(v.object({ schemaVersion: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeSchemaResponseSchema,
})

export const putV1RegistriesNameRegistryNameSchemasNameSchemaNameHandler = defineHandler({
  param: v.object({ registryName: v.string(), schemaName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      ClientTokenId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(36)),
        v.description('The ID of the client token.'),
      ),
      Content: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000)),
        v.description('The source of the schema definition.'),
      ),
      Description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
        v.description('The description of the schema.'),
      ),
      Type: v.pipe(
        v.picklist(['OpenApi3', 'JSONSchemaDraft4']),
        v.description('The schema type for the events schema.'),
      ),
    }),
  ),
  response: UpdateSchemaResponseSchema,
})

export const postV1RegistriesNameRegistryNameSchemasNameSchemaNameHandler = defineHandler({
  param: v.object({ registryName: v.string(), schemaName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Content: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000)),
      v.description('The source of the schema definition.'),
    ),
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
        v.description('A description of the schema.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description('Key-value pairs associated with a resource.'),
      ),
    ),
    Type: v.pipe(
      v.picklist(['OpenApi3', 'JSONSchemaDraft4']),
      v.description('The type of schema.'),
    ),
  }),
  response: CreateSchemaResponseSchema,
})

export const deleteV1RegistriesNameRegistryNameSchemasNameSchemaNameHandler = defineHandler({
  param: v.object({ registryName: v.string(), schemaName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getV1DiscoverersIdDiscovererIdHandler = defineHandler({
  param: v.object({ discovererId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeDiscovererResponseSchema,
})

export const putV1DiscoverersIdDiscovererIdHandler = defineHandler({
  param: v.object({ discovererId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
        v.description('The description of the discoverer to update.'),
      ),
      CrossAccount: v.pipe(
        v.boolean(),
        v.description(
          'Support discovery of schemas in events sent to the bus from another account. (default: true)',
        ),
      ),
    }),
  ),
  response: UpdateDiscovererResponseSchema,
})

export const deleteV1DiscoverersIdDiscovererIdHandler = defineHandler({
  param: v.object({ discovererId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getV1PolicyHandler = defineHandler({
  query: v.partial(v.object({ registryName: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetResourcePolicyResponseSchema,
})

export const putV1PolicyHandler = defineHandler({
  query: v.partial(v.object({ registryName: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Policy: v.pipe(v.string(), v.description('The resource-based policy.')),
    RevisionId: v.optional(v.pipe(v.string(), v.description('The revision ID of the policy.'))),
  }),
  response: PutResourcePolicyResponseSchema,
})

export const deleteV1PolicyHandler = defineHandler({
  query: v.partial(v.object({ registryName: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const deleteV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionSchemaVersionHandler =
  defineHandler({
    param: v.object({
      registryName: v.string(),
      schemaName: v.string(),
      schemaVersion: v.string(),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  })

export const getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageHandler =
  defineHandler({
    param: v.object({ language: v.string(), registryName: v.string(), schemaName: v.string() }),
    query: v.partial(v.object({ schemaVersion: v.string() })),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: DescribeCodeBindingResponseSchema,
  })

export const postV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageHandler =
  defineHandler({
    param: v.object({ language: v.string(), registryName: v.string(), schemaName: v.string() }),
    query: v.partial(v.object({ schemaVersion: v.string() })),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: PutCodeBindingResponseSchema,
  })

export const getV1RegistriesNameRegistryNameSchemasNameSchemaNameExportTypeHandler = defineHandler({
  param: v.object({ registryName: v.string(), schemaName: v.string() }),
  query: v.object({ schemaVersion: v.optional(v.string()), type: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ExportSchemaResponseSchema,
})

export const getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSourceHandler =
  defineHandler({
    param: v.object({ language: v.string(), registryName: v.string(), schemaName: v.string() }),
    query: v.partial(v.object({ schemaVersion: v.string() })),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: GetCodeBindingSourceResponseSchema,
  })

export const postV1DiscoverHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Events: v.pipe(
      v.pipe(v.array(GetDiscoveredSchemaVersionItemInputSchema), v.minLength(1), v.maxLength(10)),
      v.description(
        'An array of strings where each string is a JSON event. These are the events that were used to generate the schema. The array includes a single type of event and has a maximum size of 10 events.',
      ),
    ),
    Type: v.pipe(v.picklist(['OpenApi3', 'JSONSchemaDraft4']), v.description('The type of event.')),
  }),
  response: GetDiscoveredSchemaResponseSchema,
})

export const getV1RegistriesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      nextToken: v.string(),
      registryNamePrefix: v.string(),
      scope: v.string(),
      Limit: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListRegistriesResponseSchema,
})

export const getV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionsHandler = defineHandler({
  param: v.object({ registryName: v.string(), schemaName: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      nextToken: v.string(),
      Limit: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListSchemaVersionsResponseSchema,
})

export const getV1RegistriesNameRegistryNameSchemasHandler = defineHandler({
  param: v.object({ registryName: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      nextToken: v.string(),
      schemaNamePrefix: v.string(),
      Limit: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListSchemasResponseSchema,
})

export const getV1RegistriesNameRegistryNameSchemasSearchKeywordsHandler = defineHandler({
  param: v.object({ registryName: v.string() }),
  query: v.object({
    keywords: v.string(),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    nextToken: v.optional(v.string()),
    Limit: v.optional(v.string()),
    NextToken: v.optional(v.string()),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: SearchSchemasResponseSchema,
})

export const postV1DiscoverersIdDiscovererIdStartHandler = defineHandler({
  param: v.object({ discovererId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: StartDiscovererResponseSchema,
})

export const postV1DiscoverersIdDiscovererIdStopHandler = defineHandler({
  param: v.object({ discovererId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: StopDiscovererResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({ 'resource-arn': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({ 'resource-arn': v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    tags: v.pipe(
      v.record(v.string(), StringSchema),
      v.description('Key-value pairs associated with a resource.'),
    ),
  }),
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({ 'resource-arn': v.string() }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(StringSchema),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})
