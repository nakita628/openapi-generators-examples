import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: '__string' }))

export type String = v.InferOutput<typeof StringSchema>

export const DiscovererStateSchema = v.pipe(
  v.picklist(['STARTED', 'STOPPED']),
  v.metadata({ ref: 'DiscovererState' }),
)

export type DiscovererState = v.InferOutput<typeof DiscovererStateSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: '__boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const TagsSchema = v.pipe(
  v.pipe(
    v.record(v.string(), StringSchema),
    v.description('Key-value pairs associated with a resource.'),
  ),
  v.metadata({ ref: 'Tags' }),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const CreateDiscovererResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CreateDiscovererResponse' }),
)

export type CreateDiscovererResponse = v.InferOutput<typeof CreateDiscovererResponseSchema>

export const BadRequestExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'BadRequestException' }))

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerErrorException' }),
)

export type InternalServerErrorException = v.InferOutput<typeof InternalServerErrorExceptionSchema>

export const UnauthorizedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnauthorizedException' }),
)

export type UnauthorizedException = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const ForbiddenExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ForbiddenException' }))

export type ForbiddenException = v.InferOutput<typeof ForbiddenExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceUnavailableException' }),
)

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const CreateRegistryResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CreateRegistryResponse' }),
)

export type CreateRegistryResponse = v.InferOutput<typeof CreateRegistryResponseSchema>

export const TimestampIso8601Schema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: '__timestampIso8601' }),
)

export type TimestampIso8601 = v.InferOutput<typeof TimestampIso8601Schema>

export const CreateSchemaResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CreateSchemaResponse' }),
)

export type CreateSchemaResponse = v.InferOutput<typeof CreateSchemaResponseSchema>

export const NotFoundExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'NotFoundException' }))

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const CodeGenerationStatusSchema = v.pipe(
  v.picklist(['CREATE_IN_PROGRESS', 'CREATE_COMPLETE', 'CREATE_FAILED']),
  v.metadata({ ref: 'CodeGenerationStatus' }),
)

export type CodeGenerationStatus = v.InferOutput<typeof CodeGenerationStatusSchema>

export const DescribeCodeBindingResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeCodeBindingResponse' }),
)

export type DescribeCodeBindingResponse = v.InferOutput<typeof DescribeCodeBindingResponseSchema>

export const TooManyRequestsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyRequestsException' }),
)

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const DescribeDiscovererResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeDiscovererResponse' }),
)

export type DescribeDiscovererResponse = v.InferOutput<typeof DescribeDiscovererResponseSchema>

export const DescribeRegistryResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeRegistryResponse' }),
)

export type DescribeRegistryResponse = v.InferOutput<typeof DescribeRegistryResponseSchema>

export const DescribeSchemaResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeSchemaResponse' }),
)

export type DescribeSchemaResponse = v.InferOutput<typeof DescribeSchemaResponseSchema>

export const ExportSchemaResponseSchema = v.pipe(
  v.partial(
    v.object({
      Content: StringSchema,
      SchemaArn: StringSchema,
      SchemaName: StringSchema,
      SchemaVersion: StringSchema,
      Type: StringSchema,
    }),
  ),
  v.metadata({ ref: 'ExportSchemaResponse' }),
)

export type ExportSchemaResponse = v.InferOutput<typeof ExportSchemaResponseSchema>

export const BodySchema = v.pipe(v.string(), v.metadata({ ref: 'Body' }))

export type Body = v.InferOutput<typeof BodySchema>

export const GetCodeBindingSourceResponseSchema = v.pipe(
  v.partial(v.object({ Body: BodySchema })),
  v.metadata({ ref: 'GetCodeBindingSourceResponse' }),
)

export type GetCodeBindingSourceResponse = v.InferOutput<typeof GetCodeBindingSourceResponseSchema>

export const GetDiscoveredSchemaResponseSchema = v.pipe(
  v.partial(
    v.object({
      Content: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The source of the schema definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDiscoveredSchemaResponse' }),
)

export type GetDiscoveredSchemaResponse = v.InferOutput<typeof GetDiscoveredSchemaResponseSchema>

export const GetDiscoveredSchemaVersionItemInputSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000)),
  v.metadata({ ref: 'GetDiscoveredSchemaVersionItemInput' }),
)

export type GetDiscoveredSchemaVersionItemInput = v.InferOutput<
  typeof GetDiscoveredSchemaVersionItemInputSchema
>

export const GetResourcePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      Policy: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The resource-based policy.')),
      ]),
      RevisionId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The revision ID.'))]),
    }),
  ),
  v.metadata({ ref: 'GetResourcePolicyResponse' }),
)

export type GetResourcePolicyResponse = v.InferOutput<typeof GetResourcePolicyResponseSchema>

export const DiscovererSummarySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DiscovererSummary' }),
)

export type DiscovererSummary = v.InferOutput<typeof DiscovererSummarySchema>

export const ListOfDiscovererSummarySchema = v.pipe(
  v.array(DiscovererSummarySchema),
  v.metadata({ ref: '__listOfDiscovererSummary' }),
)

export type ListOfDiscovererSummary = v.InferOutput<typeof ListOfDiscovererSummarySchema>

export const ListDiscoverersResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListDiscoverersResponse' }),
)

export type ListDiscoverersResponse = v.InferOutput<typeof ListDiscoverersResponseSchema>

export const RegistrySummarySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RegistrySummary' }),
)

export type RegistrySummary = v.InferOutput<typeof RegistrySummarySchema>

export const ListOfRegistrySummarySchema = v.pipe(
  v.array(RegistrySummarySchema),
  v.metadata({ ref: '__listOfRegistrySummary' }),
)

export type ListOfRegistrySummary = v.InferOutput<typeof ListOfRegistrySummarySchema>

export const ListRegistriesResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListRegistriesResponse' }),
)

export type ListRegistriesResponse = v.InferOutput<typeof ListRegistriesResponseSchema>

export const TypeSchema = v.pipe(
  v.picklist(['OpenApi3', 'JSONSchemaDraft4']),
  v.metadata({ ref: 'Type' }),
)

export type Type = v.InferOutput<typeof TypeSchema>

export const SchemaVersionSummarySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SchemaVersionSummary' }),
)

export type SchemaVersionSummary = v.InferOutput<typeof SchemaVersionSummarySchema>

export const ListOfSchemaVersionSummarySchema = v.pipe(
  v.array(SchemaVersionSummarySchema),
  v.metadata({ ref: '__listOfSchemaVersionSummary' }),
)

export type ListOfSchemaVersionSummary = v.InferOutput<typeof ListOfSchemaVersionSummarySchema>

export const ListSchemaVersionsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListSchemaVersionsResponse' }),
)

export type ListSchemaVersionsResponse = v.InferOutput<typeof ListSchemaVersionsResponseSchema>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: '__long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const SchemaSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SchemaSummary' }),
)

export type SchemaSummary = v.InferOutput<typeof SchemaSummarySchema>

export const ListOfSchemaSummarySchema = v.pipe(
  v.array(SchemaSummarySchema),
  v.metadata({ ref: '__listOfSchemaSummary' }),
)

export type ListOfSchemaSummary = v.InferOutput<typeof ListOfSchemaSummarySchema>

export const ListSchemasResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListSchemasResponse' }),
)

export type ListSchemasResponse = v.InferOutput<typeof ListSchemasResponseSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(v.object({ Tags: v.intersect([TagsSchema, v.any()]) })),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const PutCodeBindingResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PutCodeBindingResponse' }),
)

export type PutCodeBindingResponse = v.InferOutput<typeof PutCodeBindingResponseSchema>

export const GoneExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'GoneException' }))

export type GoneException = v.InferOutput<typeof GoneExceptionSchema>

export const PutResourcePolicyResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PutResourcePolicyResponse' }),
)

export type PutResourcePolicyResponse = v.InferOutput<typeof PutResourcePolicyResponseSchema>

export const PreconditionFailedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PreconditionFailedException' }),
)

export type PreconditionFailedException = v.InferOutput<typeof PreconditionFailedExceptionSchema>

export const SearchSchemaVersionSummarySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchSchemaVersionSummary' }),
)

export type SearchSchemaVersionSummary = v.InferOutput<typeof SearchSchemaVersionSummarySchema>

export const ListOfSearchSchemaVersionSummarySchema = v.pipe(
  v.array(SearchSchemaVersionSummarySchema),
  v.metadata({ ref: '__listOfSearchSchemaVersionSummary' }),
)

export type ListOfSearchSchemaVersionSummary = v.InferOutput<
  typeof ListOfSearchSchemaVersionSummarySchema
>

export const SearchSchemaSummarySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchSchemaSummary' }),
)

export type SearchSchemaSummary = v.InferOutput<typeof SearchSchemaSummarySchema>

export const ListOfSearchSchemaSummarySchema = v.pipe(
  v.array(SearchSchemaSummarySchema),
  v.metadata({ ref: '__listOfSearchSchemaSummary' }),
)

export type ListOfSearchSchemaSummary = v.InferOutput<typeof ListOfSearchSchemaSummarySchema>

export const SearchSchemasResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchSchemasResponse' }),
)

export type SearchSchemasResponse = v.InferOutput<typeof SearchSchemasResponseSchema>

export const StartDiscovererResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'StartDiscovererResponse' }),
)

export type StartDiscovererResponse = v.InferOutput<typeof StartDiscovererResponseSchema>

export const StopDiscovererResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'StopDiscovererResponse' }),
)

export type StopDiscovererResponse = v.InferOutput<typeof StopDiscovererResponseSchema>

export const UpdateDiscovererResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateDiscovererResponse' }),
)

export type UpdateDiscovererResponse = v.InferOutput<typeof UpdateDiscovererResponseSchema>

export const UpdateRegistryResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateRegistryResponse' }),
)

export type UpdateRegistryResponse = v.InferOutput<typeof UpdateRegistryResponseSchema>

export const UpdateSchemaResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateSchemaResponse' }),
)

export type UpdateSchemaResponse = v.InferOutput<typeof UpdateSchemaResponseSchema>

export const StringMin0Max256Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: '__stringMin0Max256' }),
)

export type StringMin0Max256 = v.InferOutput<typeof StringMin0Max256Schema>

export const StringMin20Max1600Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(1600)),
  v.metadata({ ref: '__stringMin20Max1600' }),
)

export type StringMin20Max1600 = v.InferOutput<typeof StringMin20Max1600Schema>

export const CreateDiscovererRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreateDiscovererRequest' }),
)

export type CreateDiscovererRequest = v.InferOutput<typeof CreateDiscovererRequestSchema>

export const CreateRegistryRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CreateRegistryRequest' }),
)

export type CreateRegistryRequest = v.InferOutput<typeof CreateRegistryRequestSchema>

export const StringMin1Max100000Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000)),
  v.metadata({ ref: '__stringMin1Max100000' }),
)

export type StringMin1Max100000 = v.InferOutput<typeof StringMin1Max100000Schema>

export const CreateSchemaRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateSchemaRequest' }),
)

export type CreateSchemaRequest = v.InferOutput<typeof CreateSchemaRequestSchema>

export const DeleteDiscovererRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDiscovererRequest' }),
)

export type DeleteDiscovererRequest = v.InferOutput<typeof DeleteDiscovererRequestSchema>

export const DeleteRegistryRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteRegistryRequest' }),
)

export type DeleteRegistryRequest = v.InferOutput<typeof DeleteRegistryRequestSchema>

export const DeleteResourcePolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteResourcePolicyRequest' }),
)

export type DeleteResourcePolicyRequest = v.InferOutput<typeof DeleteResourcePolicyRequestSchema>

export const DeleteSchemaRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteSchemaRequest' }),
)

export type DeleteSchemaRequest = v.InferOutput<typeof DeleteSchemaRequestSchema>

export const DeleteSchemaVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteSchemaVersionRequest' }),
)

export type DeleteSchemaVersionRequest = v.InferOutput<typeof DeleteSchemaVersionRequestSchema>

export const DescribeCodeBindingRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeCodeBindingRequest' }),
)

export type DescribeCodeBindingRequest = v.InferOutput<typeof DescribeCodeBindingRequestSchema>

export const DescribeDiscovererRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeDiscovererRequest' }),
)

export type DescribeDiscovererRequest = v.InferOutput<typeof DescribeDiscovererRequestSchema>

export const DescribeRegistryRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeRegistryRequest' }),
)

export type DescribeRegistryRequest = v.InferOutput<typeof DescribeRegistryRequestSchema>

export const DescribeSchemaRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeSchemaRequest' }),
)

export type DescribeSchemaRequest = v.InferOutput<typeof DescribeSchemaRequestSchema>

export const ExportSchemaRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ExportSchemaRequest' }),
)

export type ExportSchemaRequest = v.InferOutput<typeof ExportSchemaRequestSchema>

export const GetCodeBindingSourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetCodeBindingSourceRequest' }),
)

export type GetCodeBindingSourceRequest = v.InferOutput<typeof GetCodeBindingSourceRequestSchema>

export const ListOfGetDiscoveredSchemaVersionItemInputSchema = v.pipe(
  v.pipe(v.array(GetDiscoveredSchemaVersionItemInputSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: '__listOfGetDiscoveredSchemaVersionItemInput' }),
)

export type ListOfGetDiscoveredSchemaVersionItemInput = v.InferOutput<
  typeof ListOfGetDiscoveredSchemaVersionItemInputSchema
>

export const GetDiscoveredSchemaRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetDiscoveredSchemaRequest' }),
)

export type GetDiscoveredSchemaRequest = v.InferOutput<typeof GetDiscoveredSchemaRequestSchema>

export const GetResourcePolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetResourcePolicyRequest' }),
)

export type GetResourcePolicyRequest = v.InferOutput<typeof GetResourcePolicyRequestSchema>

export const IntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: '__integer' }),
)

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ListDiscoverersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListDiscoverersRequest' }),
)

export type ListDiscoverersRequest = v.InferOutput<typeof ListDiscoverersRequestSchema>

export const ListRegistriesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListRegistriesRequest' }),
)

export type ListRegistriesRequest = v.InferOutput<typeof ListRegistriesRequestSchema>

export const ListSchemaVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListSchemaVersionsRequest' }),
)

export type ListSchemaVersionsRequest = v.InferOutput<typeof ListSchemaVersionsRequestSchema>

export const ListSchemasRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListSchemasRequest' }),
)

export type ListSchemasRequest = v.InferOutput<typeof ListSchemasRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PutCodeBindingRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutCodeBindingRequest' }),
)

export type PutCodeBindingRequest = v.InferOutput<typeof PutCodeBindingRequestSchema>

export const PutResourcePolicyRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Policy: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The resource-based policy.')),
      ]),
      RevisionId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The revision ID of the policy.')),
        ]),
      ),
    }),
    v.description('The name of the policy.'),
  ),
  v.metadata({ ref: 'PutResourcePolicyRequest' }),
)

export type PutResourcePolicyRequest = v.InferOutput<typeof PutResourcePolicyRequestSchema>

export const SearchSchemasRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'SearchSchemasRequest' }),
)

export type SearchSchemasRequest = v.InferOutput<typeof SearchSchemasRequestSchema>

export const StartDiscovererRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartDiscovererRequest' }),
)

export type StartDiscovererRequest = v.InferOutput<typeof StartDiscovererRequestSchema>

export const StopDiscovererRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopDiscovererRequest' }),
)

export type StopDiscovererRequest = v.InferOutput<typeof StopDiscovererRequestSchema>

export const TagResourceRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tags associated with the resource.')),
      ]),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const ListOfStringSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: '__listOf__string' }),
)

export type ListOfString = v.InferOutput<typeof ListOfStringSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDiscovererRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateDiscovererRequest' }),
)

export type UpdateDiscovererRequest = v.InferOutput<typeof UpdateDiscovererRequestSchema>

export const UpdateRegistryRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Description: v.intersect([
          StringMin0Max256Schema,
          v.pipe(v.any(), v.description('The description of the registry to update.')),
        ]),
      }),
    ),
    v.description('Updates the registry.'),
  ),
  v.metadata({ ref: 'UpdateRegistryRequest' }),
)

export type UpdateRegistryRequest = v.InferOutput<typeof UpdateRegistryRequestSchema>

export const StringMin0Max36Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(36)),
  v.metadata({ ref: '__stringMin0Max36' }),
)

export type StringMin0Max36 = v.InferOutput<typeof StringMin0Max36Schema>

export const UpdateSchemaRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateSchemaRequest' }),
)

export type UpdateSchemaRequest = v.InferOutput<typeof UpdateSchemaRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
