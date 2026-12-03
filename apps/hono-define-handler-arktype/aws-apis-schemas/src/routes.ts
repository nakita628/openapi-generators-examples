import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const DiscovererStateSchema = type("'STARTED' | 'STOPPED'")

export type DiscovererState = typeof DiscovererStateSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const TagsSchema = type({ '[string]': StringSchema }).describe(
  'Key-value pairs associated with a resource.',
)

export type Tags = typeof TagsSchema.infer

export const CreateDiscovererResponseSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the discoverer.'),
  ),
  'DiscovererArn?': type(StringSchema).and(type('unknown').describe('The ARN of the discoverer.')),
  'DiscovererId?': type(StringSchema).and(type('unknown').describe('The ID of the discoverer.')),
  'SourceArn?': type(StringSchema).and(type('unknown').describe('The ARN of the event bus.')),
  'State?': type(DiscovererStateSchema).and(
    type('unknown').describe('The state of the discoverer.'),
  ),
  'CrossAccount?': type(BooleanSchema).and(
    type('unknown').describe(
      'The Status if the discoverer will discover schemas from events sent from another account.',
    ),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags associated with the resource.')),
})

export type CreateDiscovererResponse = typeof CreateDiscovererResponseSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown')

export type InternalServerErrorException = typeof InternalServerErrorExceptionSchema.infer

export const UnauthorizedExceptionSchema = type('unknown')

export type UnauthorizedException = typeof UnauthorizedExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown')

export type ForbiddenException = typeof ForbiddenExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const CreateRegistryResponseSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the registry.'),
  ),
  'RegistryArn?': type(StringSchema).and(type('unknown').describe('The ARN of the registry.')),
  'RegistryName?': type(StringSchema).and(type('unknown').describe('The name of the registry.')),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags associated with the registry.')),
})

export type CreateRegistryResponse = typeof CreateRegistryResponseSchema.infer

export const TimestampIso8601Schema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampIso8601 = typeof TimestampIso8601Schema.infer

export const CreateSchemaResponseSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the schema.'),
  ),
  'LastModified?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The date and time that schema was modified.'),
  ),
  'SchemaArn?': type(StringSchema).and(type('unknown').describe('The ARN of the schema.')),
  'SchemaName?': type(StringSchema).and(type('unknown').describe('The name of the schema.')),
  'SchemaVersion?': type(StringSchema).and(
    type('unknown').describe('The version number of the schema'),
  ),
  'Tags?': type(TagsSchema).and('unknown'),
  'Type?': type(StringSchema).and(type('unknown').describe('The type of the schema.')),
  'VersionCreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The date the schema version was created.'),
  ),
})

export type CreateSchemaResponse = typeof CreateSchemaResponseSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const CodeGenerationStatusSchema = type(
  "'CREATE_IN_PROGRESS' | 'CREATE_COMPLETE' | 'CREATE_FAILED'",
)

export type CodeGenerationStatus = typeof CodeGenerationStatusSchema.infer

export const DescribeCodeBindingResponseSchema = type({
  'CreationDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The time and date that the code binding was created.'),
  ),
  'LastModified?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The date and time that code bindings were modified.'),
  ),
  'SchemaVersion?': type(StringSchema).and(
    type('unknown').describe('The version number of the schema.'),
  ),
  'Status?': type(CodeGenerationStatusSchema).and(
    type('unknown').describe('The current status of code binding generation.'),
  ),
})

export type DescribeCodeBindingResponse = typeof DescribeCodeBindingResponseSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const DescribeDiscovererResponseSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the discoverer.'),
  ),
  'DiscovererArn?': type(StringSchema).and(type('unknown').describe('The ARN of the discoverer.')),
  'DiscovererId?': type(StringSchema).and(type('unknown').describe('The ID of the discoverer.')),
  'SourceArn?': type(StringSchema).and(type('unknown').describe('The ARN of the event bus.')),
  'State?': type(DiscovererStateSchema).and(
    type('unknown').describe('The state of the discoverer.'),
  ),
  'CrossAccount?': type(BooleanSchema).and(
    type('unknown').describe(
      'The Status if the discoverer will discover schemas from events sent from another account.',
    ),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags associated with the resource.')),
})

export type DescribeDiscovererResponse = typeof DescribeDiscovererResponseSchema.infer

export const DescribeRegistryResponseSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the registry.'),
  ),
  'RegistryArn?': type(StringSchema).and(type('unknown').describe('The ARN of the registry.')),
  'RegistryName?': type(StringSchema).and(type('unknown').describe('The name of the registry.')),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags associated with the registry.')),
})

export type DescribeRegistryResponse = typeof DescribeRegistryResponseSchema.infer

export const DescribeSchemaResponseSchema = type({
  'Content?': type(StringSchema).and(
    type('unknown').describe('The source of the schema definition.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the schema.'),
  ),
  'LastModified?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The date and time that schema was modified.'),
  ),
  'SchemaArn?': type(StringSchema).and(type('unknown').describe('The ARN of the schema.')),
  'SchemaName?': type(StringSchema).and(type('unknown').describe('The name of the schema.')),
  'SchemaVersion?': type(StringSchema).and(
    type('unknown').describe('The version number of the schema'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags associated with the resource.')),
  'Type?': type(StringSchema).and(type('unknown').describe('The type of the schema.')),
  'VersionCreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The date the schema version was created.'),
  ),
})

export type DescribeSchemaResponse = typeof DescribeSchemaResponseSchema.infer

export const ExportSchemaResponseSchema = type({
  'Content?': StringSchema,
  'SchemaArn?': StringSchema,
  'SchemaName?': StringSchema,
  'SchemaVersion?': StringSchema,
  'Type?': StringSchema,
})

export type ExportSchemaResponse = typeof ExportSchemaResponseSchema.infer

export const BodySchema = type('string')

export type Body = typeof BodySchema.infer

export const GetCodeBindingSourceResponseSchema = type({ 'Body?': BodySchema })

export type GetCodeBindingSourceResponse = typeof GetCodeBindingSourceResponseSchema.infer

export const GetDiscoveredSchemaResponseSchema = type({
  'Content?': type(StringSchema).and(
    type('unknown').describe('The source of the schema definition.'),
  ),
})

export type GetDiscoveredSchemaResponse = typeof GetDiscoveredSchemaResponseSchema.infer

export const GetDiscoveredSchemaVersionItemInputSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'))

export type GetDiscoveredSchemaVersionItemInput =
  typeof GetDiscoveredSchemaVersionItemInputSchema.infer

export const GetResourcePolicyResponseSchema = type({
  'Policy?': type(StringSchema).and(type('unknown').describe('The resource-based policy.')),
  'RevisionId?': type(StringSchema).and(type('unknown').describe('The revision ID.')),
})

export type GetResourcePolicyResponse = typeof GetResourcePolicyResponseSchema.infer

export const DiscovererSummarySchema = type({
  'DiscovererArn?': type(StringSchema).and(type('unknown').describe('The ARN of the discoverer.')),
  'DiscovererId?': type(StringSchema).and(type('unknown').describe('The ID of the discoverer.')),
  'SourceArn?': type(StringSchema).and(type('unknown').describe('The ARN of the event bus.')),
  'State?': type(DiscovererStateSchema).and(
    type('unknown').describe('The state of the discoverer.'),
  ),
  'CrossAccount?': type(BooleanSchema).and(
    type('unknown').describe(
      'The Status if the discoverer will discover schemas from events sent from another account.',
    ),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags associated with the resource.')),
})

export type DiscovererSummary = typeof DiscovererSummarySchema.infer

export const ListOfDiscovererSummarySchema = type(DiscovererSummarySchema).array()

export type ListOfDiscovererSummary = typeof ListOfDiscovererSummarySchema.infer

export const ListDiscoverersResponseSchema = type({
  'Discoverers?': type(ListOfDiscovererSummarySchema).and(
    type('unknown').describe('An array of DiscovererSummary information.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
    ),
  ),
})

export type ListDiscoverersResponse = typeof ListDiscoverersResponseSchema.infer

export const RegistrySummarySchema = type({
  'RegistryArn?': type(StringSchema).and(type('unknown').describe('The ARN of the registry.')),
  'RegistryName?': type(StringSchema).and(type('unknown').describe('The name of the registry.')),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags associated with the registry.')),
})

export type RegistrySummary = typeof RegistrySummarySchema.infer

export const ListOfRegistrySummarySchema = type(RegistrySummarySchema).array()

export type ListOfRegistrySummary = typeof ListOfRegistrySummarySchema.infer

export const ListRegistriesResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
    ),
  ),
  'Registries?': type(ListOfRegistrySummarySchema).and(
    type('unknown').describe('An array of registry summaries.'),
  ),
})

export type ListRegistriesResponse = typeof ListRegistriesResponseSchema.infer

export const TypeSchema = type("'OpenApi3' | 'JSONSchemaDraft4'")

export type Type = typeof TypeSchema.infer

export const SchemaVersionSummarySchema = type({
  'SchemaArn?': type(StringSchema).and(type('unknown').describe('The ARN of the schema version.')),
  'SchemaName?': type(StringSchema).and(type('unknown').describe('The name of the schema.')),
  'SchemaVersion?': type(StringSchema).and(
    type('unknown').describe('The version number of the schema.'),
  ),
  'Type?': type(TypeSchema).and(type('unknown').describe('The type of schema.')),
})

export type SchemaVersionSummary = typeof SchemaVersionSummarySchema.infer

export const ListOfSchemaVersionSummarySchema = type(SchemaVersionSummarySchema).array()

export type ListOfSchemaVersionSummary = typeof ListOfSchemaVersionSummarySchema.infer

export const ListSchemaVersionsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
    ),
  ),
  'SchemaVersions?': type(ListOfSchemaVersionSummarySchema).and(
    type('unknown').describe('An array of schema version summaries.'),
  ),
})

export type ListSchemaVersionsResponse = typeof ListSchemaVersionsResponseSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const SchemaSummarySchema = type({
  'LastModified?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The date and time that schema was modified.'),
  ),
  'SchemaArn?': type(StringSchema).and(type('unknown').describe('The ARN of the schema.')),
  'SchemaName?': type(StringSchema).and(type('unknown').describe('The name of the schema.')),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags associated with the schema.')),
  'VersionCount?': type(LongSchema).and(
    type('unknown').describe('The number of versions available for the schema.'),
  ),
}).describe('A summary of schema details.')

export type SchemaSummary = typeof SchemaSummarySchema.infer

export const ListOfSchemaSummarySchema = type(SchemaSummarySchema).array()

export type ListOfSchemaSummary = typeof ListOfSchemaSummarySchema.infer

export const ListSchemasResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
    ),
  ),
  'Schemas?': type(ListOfSchemaSummarySchema).and(
    type('unknown').describe('An array of schema summaries.'),
  ),
})

export type ListSchemasResponse = typeof ListSchemasResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({ 'Tags?': type(TagsSchema).and('unknown') })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const PutCodeBindingResponseSchema = type({
  'CreationDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The time and date that the code binding was created.'),
  ),
  'LastModified?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The date and time that code bindings were modified.'),
  ),
  'SchemaVersion?': type(StringSchema).and(
    type('unknown').describe('The version number of the schema.'),
  ),
  'Status?': type(CodeGenerationStatusSchema).and(
    type('unknown').describe('The current status of code binding generation.'),
  ),
})

export type PutCodeBindingResponse = typeof PutCodeBindingResponseSchema.infer

export const GoneExceptionSchema = type('unknown')

export type GoneException = typeof GoneExceptionSchema.infer

export const PutResourcePolicyResponseSchema = type({
  'Policy?': type(StringSchema).and(type('unknown').describe('The resource-based policy.')),
  'RevisionId?': type(StringSchema).and(type('unknown').describe('The revision ID of the policy.')),
})

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponseSchema.infer

export const PreconditionFailedExceptionSchema = type('unknown')

export type PreconditionFailedException = typeof PreconditionFailedExceptionSchema.infer

export const SearchSchemaVersionSummarySchema = type({
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The date the schema version was created.'),
  ),
  'SchemaVersion?': type(StringSchema).and(
    type('unknown').describe('The version number of the schema'),
  ),
  'Type?': type(TypeSchema).and(type('unknown').describe('The type of schema.')),
})

export type SearchSchemaVersionSummary = typeof SearchSchemaVersionSummarySchema.infer

export const ListOfSearchSchemaVersionSummarySchema = type(SearchSchemaVersionSummarySchema).array()

export type ListOfSearchSchemaVersionSummary = typeof ListOfSearchSchemaVersionSummarySchema.infer

export const SearchSchemaSummarySchema = type({
  'RegistryName?': type(StringSchema).and(type('unknown').describe('The name of the registry.')),
  'SchemaArn?': type(StringSchema).and(type('unknown').describe('The ARN of the schema.')),
  'SchemaName?': type(StringSchema).and(type('unknown').describe('The name of the schema.')),
  'SchemaVersions?': type(ListOfSearchSchemaVersionSummarySchema).and(
    type('unknown').describe('An array of schema version summaries.'),
  ),
})

export type SearchSchemaSummary = typeof SearchSchemaSummarySchema.infer

export const ListOfSearchSchemaSummarySchema = type(SearchSchemaSummarySchema).array()

export type ListOfSearchSchemaSummary = typeof ListOfSearchSchemaSummarySchema.infer

export const SearchSchemasResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.',
    ),
  ),
  'Schemas?': type(ListOfSearchSchemaSummarySchema).and(
    type('unknown').describe('An array of SearchSchemaSummary information.'),
  ),
})

export type SearchSchemasResponse = typeof SearchSchemasResponseSchema.infer

export const StartDiscovererResponseSchema = type({
  'DiscovererId?': type(StringSchema).and(type('unknown').describe('The ID of the discoverer.')),
  'State?': type(DiscovererStateSchema).and(
    type('unknown').describe('The state of the discoverer.'),
  ),
})

export type StartDiscovererResponse = typeof StartDiscovererResponseSchema.infer

export const StopDiscovererResponseSchema = type({
  'DiscovererId?': type(StringSchema).and(type('unknown').describe('The ID of the discoverer.')),
  'State?': type(DiscovererStateSchema).and(
    type('unknown').describe('The state of the discoverer.'),
  ),
})

export type StopDiscovererResponse = typeof StopDiscovererResponseSchema.infer

export const UpdateDiscovererResponseSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the discoverer.'),
  ),
  'DiscovererArn?': type(StringSchema).and(type('unknown').describe('The ARN of the discoverer.')),
  'DiscovererId?': type(StringSchema).and(type('unknown').describe('The ID of the discoverer.')),
  'SourceArn?': type(StringSchema).and(type('unknown').describe('The ARN of the event bus.')),
  'State?': type(DiscovererStateSchema).and(
    type('unknown').describe('The state of the discoverer.'),
  ),
  'CrossAccount?': type(BooleanSchema).and(
    type('unknown').describe(
      'The Status if the discoverer will discover schemas from events sent from another account.',
    ),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags associated with the resource.')),
})

export type UpdateDiscovererResponse = typeof UpdateDiscovererResponseSchema.infer

export const UpdateRegistryResponseSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the registry.'),
  ),
  'RegistryArn?': type(StringSchema).and(type('unknown').describe('The ARN of the registry.')),
  'RegistryName?': type(StringSchema).and(type('unknown').describe('The name of the registry.')),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags associated with the registry.')),
})

export type UpdateRegistryResponse = typeof UpdateRegistryResponseSchema.infer

export const UpdateSchemaResponseSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the schema.'),
  ),
  'LastModified?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The date and time that schema was modified.'),
  ),
  'SchemaArn?': type(StringSchema).and(type('unknown').describe('The ARN of the schema.')),
  'SchemaName?': type(StringSchema).and(type('unknown').describe('The name of the schema.')),
  'SchemaVersion?': type(StringSchema).and(
    type('unknown').describe('The version number of the schema'),
  ),
  'Tags?': type(TagsSchema).and('unknown'),
  'Type?': type(StringSchema).and(type('unknown').describe('The type of the schema.')),
  'VersionCreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The date the schema version was created.'),
  ),
})

export type UpdateSchemaResponse = typeof UpdateSchemaResponseSchema.infer

export const StringMin0Max256Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type StringMin0Max256 = typeof StringMin0Max256Schema.infer

export const StringMin20Max1600Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type StringMin20Max1600 = typeof StringMin20Max1600Schema.infer

export const CreateDiscovererRequestSchema = type({
  'Description?': type(StringMin0Max256Schema).and(
    type('unknown').describe('A description for the discoverer.'),
  ),
  SourceArn: type(StringMin20Max1600Schema).and(
    type('unknown').describe('The ARN of the event bus.'),
  ),
  'CrossAccount?': type(BooleanSchema).and(
    type('unknown').describe(
      'Support discovery of schemas in events sent to the bus from another account. (default: true).',
    ),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags associated with the resource.')),
}).describe('')

export type CreateDiscovererRequest = typeof CreateDiscovererRequestSchema.infer

export const CreateRegistryRequestSchema = type({
  'Description?': type(StringMin0Max256Schema).and(
    type('unknown').describe('A description of the registry to be created.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags to associate with the registry.')),
})

export type CreateRegistryRequest = typeof CreateRegistryRequestSchema.infer

export const StringMin1Max100000Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'))

export type StringMin1Max100000 = typeof StringMin1Max100000Schema.infer

export const CreateSchemaRequestSchema = type({
  Content: type(StringMin1Max100000Schema).and(
    type('unknown').describe('The source of the schema definition.'),
  ),
  'Description?': type(StringMin0Max256Schema).and(
    type('unknown').describe('A description of the schema.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags associated with the schema.')),
  Type: type(TypeSchema).and(type('unknown').describe('The type of schema.')),
})

export type CreateSchemaRequest = typeof CreateSchemaRequestSchema.infer

export const DeleteDiscovererRequestSchema = type({})

export type DeleteDiscovererRequest = typeof DeleteDiscovererRequestSchema.infer

export const DeleteRegistryRequestSchema = type({})

export type DeleteRegistryRequest = typeof DeleteRegistryRequestSchema.infer

export const DeleteResourcePolicyRequestSchema = type({})

export type DeleteResourcePolicyRequest = typeof DeleteResourcePolicyRequestSchema.infer

export const DeleteSchemaRequestSchema = type({})

export type DeleteSchemaRequest = typeof DeleteSchemaRequestSchema.infer

export const DeleteSchemaVersionRequestSchema = type({})

export type DeleteSchemaVersionRequest = typeof DeleteSchemaVersionRequestSchema.infer

export const DescribeCodeBindingRequestSchema = type({})

export type DescribeCodeBindingRequest = typeof DescribeCodeBindingRequestSchema.infer

export const DescribeDiscovererRequestSchema = type({})

export type DescribeDiscovererRequest = typeof DescribeDiscovererRequestSchema.infer

export const DescribeRegistryRequestSchema = type({})

export type DescribeRegistryRequest = typeof DescribeRegistryRequestSchema.infer

export const DescribeSchemaRequestSchema = type({})

export type DescribeSchemaRequest = typeof DescribeSchemaRequestSchema.infer

export const ExportSchemaRequestSchema = type({})

export type ExportSchemaRequest = typeof ExportSchemaRequestSchema.infer

export const GetCodeBindingSourceRequestSchema = type({})

export type GetCodeBindingSourceRequest = typeof GetCodeBindingSourceRequestSchema.infer

export const ListOfGetDiscoveredSchemaVersionItemInputSchema = type(
  type(GetDiscoveredSchemaVersionItemInputSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type ListOfGetDiscoveredSchemaVersionItemInput =
  typeof ListOfGetDiscoveredSchemaVersionItemInputSchema.infer

export const GetDiscoveredSchemaRequestSchema = type({
  Events: type(ListOfGetDiscoveredSchemaVersionItemInputSchema).and(
    type('unknown').describe(
      'An array of strings where each string is a JSON event. These are the events that were used to generate the schema. The array includes a single type of event and has a maximum size of 10 events.',
    ),
  ),
  Type: type(TypeSchema).and(type('unknown').describe('The type of event.')),
})

export type GetDiscoveredSchemaRequest = typeof GetDiscoveredSchemaRequestSchema.infer

export const GetResourcePolicyRequestSchema = type({})

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequestSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const ListDiscoverersRequestSchema = type({})

export type ListDiscoverersRequest = typeof ListDiscoverersRequestSchema.infer

export const ListRegistriesRequestSchema = type({})

export type ListRegistriesRequest = typeof ListRegistriesRequestSchema.infer

export const ListSchemaVersionsRequestSchema = type({})

export type ListSchemaVersionsRequest = typeof ListSchemaVersionsRequestSchema.infer

export const ListSchemasRequestSchema = type({})

export type ListSchemasRequest = typeof ListSchemasRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PutCodeBindingRequestSchema = type({})

export type PutCodeBindingRequest = typeof PutCodeBindingRequestSchema.infer

export const PutResourcePolicyRequestSchema = type({
  Policy: type(StringSchema).and(type('unknown').describe('The resource-based policy.')),
  'RevisionId?': type(StringSchema).and(type('unknown').describe('The revision ID of the policy.')),
}).describe('The name of the policy.')

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequestSchema.infer

export const SearchSchemasRequestSchema = type({})

export type SearchSchemasRequest = typeof SearchSchemasRequestSchema.infer

export const StartDiscovererRequestSchema = type({})

export type StartDiscovererRequest = typeof StartDiscovererRequestSchema.infer

export const StopDiscovererRequestSchema = type({})

export type StopDiscovererRequest = typeof StopDiscovererRequestSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagsSchema).and(type('unknown').describe('Tags associated with the resource.')),
}).describe('')

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const ListOfStringSchema = type(StringSchema).array()

export type ListOfString = typeof ListOfStringSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateDiscovererRequestSchema = type({
  'Description?': type(StringMin0Max256Schema).and(
    type('unknown').describe('The description of the discoverer to update.'),
  ),
  'CrossAccount?': type(BooleanSchema).and(
    type('unknown').describe(
      'Support discovery of schemas in events sent to the bus from another account. (default: true)',
    ),
  ),
})

export type UpdateDiscovererRequest = typeof UpdateDiscovererRequestSchema.infer

export const UpdateRegistryRequestSchema = type({
  'Description?': type(StringMin0Max256Schema).and(
    type('unknown').describe('The description of the registry to update.'),
  ),
}).describe('Updates the registry.')

export type UpdateRegistryRequest = typeof UpdateRegistryRequestSchema.infer

export const StringMin0Max36Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type StringMin0Max36 = typeof StringMin0Max36Schema.infer

export const UpdateSchemaRequestSchema = type({
  'ClientTokenId?': type(StringMin0Max36Schema).and(
    type('unknown').describe('The ID of the client token.'),
  ),
  'Content?': type(StringMin1Max100000Schema).and(
    type('unknown').describe('The source of the schema definition.'),
  ),
  'Description?': type(StringMin0Max256Schema).and(
    type('unknown').describe('The description of the schema.'),
  ),
  'Type?': type(TypeSchema).and(type('unknown').describe('The schema type for the events schema.')),
})

export type UpdateSchemaRequest = typeof UpdateSchemaRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getV1DiscoverersHandler = defineHandler({
  query: {
    '~standard': type({
      'discovererIdPrefix?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'nextToken?': 'string',
      'sourceArnPrefix?': 'string',
      'Limit?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDiscoverersResponseSchema['~standard'] },
})

export const postV1DiscoverersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A description for the discoverer.'),
      SourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe('The ARN of the event bus.'),
      'CrossAccount?': type('boolean').describe(
        'Support discovery of schemas in events sent to the bus from another account. (default: true).',
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'Key-value pairs associated with a resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateDiscovererResponseSchema['~standard'] },
})

export const getV1RegistriesNameRegistryNameHandler = defineHandler({
  param: { '~standard': type({ registryName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeRegistryResponseSchema['~standard'] },
})

export const putV1RegistriesNameRegistryNameHandler = defineHandler({
  param: { '~standard': type({ registryName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The description of the registry to update.'),
    })['~standard'],
  },
  response: { '~standard': UpdateRegistryResponseSchema['~standard'] },
})

export const postV1RegistriesNameRegistryNameHandler = defineHandler({
  param: { '~standard': type({ registryName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A description of the registry to be created.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'Key-value pairs associated with a resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateRegistryResponseSchema['~standard'] },
})

export const deleteV1RegistriesNameRegistryNameHandler = defineHandler({
  param: { '~standard': type({ registryName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getV1RegistriesNameRegistryNameSchemasNameSchemaNameHandler = defineHandler({
  param: { '~standard': type({ registryName: 'string', schemaName: 'string' })['~standard'] },
  query: { '~standard': type({ 'schemaVersion?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeSchemaResponseSchema['~standard'] },
})

export const putV1RegistriesNameRegistryNameSchemasNameSchemaNameHandler = defineHandler({
  param: { '~standard': type({ registryName: 'string', schemaName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'ClientTokenId?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The ID of the client token.'),
      'Content?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
        )
        .describe('The source of the schema definition.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The description of the schema.'),
      'Type?': type("'OpenApi3' | 'JSONSchemaDraft4'").describe(
        'The schema type for the events schema.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateSchemaResponseSchema['~standard'] },
})

export const postV1RegistriesNameRegistryNameSchemasNameSchemaNameHandler = defineHandler({
  param: { '~standard': type({ registryName: 'string', schemaName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Content: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
        )
        .describe('The source of the schema definition.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A description of the schema.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'Key-value pairs associated with a resource.',
      ),
      Type: type("'OpenApi3' | 'JSONSchemaDraft4'").describe('The type of schema.'),
    })['~standard'],
  },
  response: { '~standard': CreateSchemaResponseSchema['~standard'] },
})

export const deleteV1RegistriesNameRegistryNameSchemasNameSchemaNameHandler = defineHandler({
  param: { '~standard': type({ registryName: 'string', schemaName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getV1DiscoverersIdDiscovererIdHandler = defineHandler({
  param: { '~standard': type({ discovererId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeDiscovererResponseSchema['~standard'] },
})

export const putV1DiscoverersIdDiscovererIdHandler = defineHandler({
  param: { '~standard': type({ discovererId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The description of the discoverer to update.'),
      'CrossAccount?': type('boolean').describe(
        'Support discovery of schemas in events sent to the bus from another account. (default: true)',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateDiscovererResponseSchema['~standard'] },
})

export const deleteV1DiscoverersIdDiscovererIdHandler = defineHandler({
  param: { '~standard': type({ discovererId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getV1PolicyHandler = defineHandler({
  query: { '~standard': type({ 'registryName?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetResourcePolicyResponseSchema['~standard'] },
})

export const putV1PolicyHandler = defineHandler({
  query: { '~standard': type({ 'registryName?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Policy: type('string').describe('The resource-based policy.'),
      'RevisionId?': type('string').describe('The revision ID of the policy.'),
    })['~standard'],
  },
  response: { '~standard': PutResourcePolicyResponseSchema['~standard'] },
})

export const deleteV1PolicyHandler = defineHandler({
  query: { '~standard': type({ 'registryName?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const deleteV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionSchemaVersionHandler =
  defineHandler({
    param: {
      '~standard': type({ registryName: 'string', schemaName: 'string', schemaVersion: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
  })

export const getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageHandler =
  defineHandler({
    param: {
      '~standard': type({ language: 'string', registryName: 'string', schemaName: 'string' })[
        '~standard'
      ],
    },
    query: { '~standard': type({ 'schemaVersion?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': DescribeCodeBindingResponseSchema['~standard'] },
  })

export const postV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageHandler =
  defineHandler({
    param: {
      '~standard': type({ language: 'string', registryName: 'string', schemaName: 'string' })[
        '~standard'
      ],
    },
    query: { '~standard': type({ 'schemaVersion?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': PutCodeBindingResponseSchema['~standard'] },
  })

export const getV1RegistriesNameRegistryNameSchemasNameSchemaNameExportTypeHandler = defineHandler({
  param: { '~standard': type({ registryName: 'string', schemaName: 'string' })['~standard'] },
  query: { '~standard': type({ 'schemaVersion?': 'string', type: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ExportSchemaResponseSchema['~standard'] },
})

export const getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSourceHandler =
  defineHandler({
    param: {
      '~standard': type({ language: 'string', registryName: 'string', schemaName: 'string' })[
        '~standard'
      ],
    },
    query: { '~standard': type({ 'schemaVersion?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetCodeBindingSourceResponseSchema['~standard'] },
  })

export const postV1DiscoverHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Events: type(type(GetDiscoveredSchemaVersionItemInputSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          'An array of strings where each string is a JSON event. These are the events that were used to generate the schema. The array includes a single type of event and has a maximum size of 10 events.',
        ),
      Type: type("'OpenApi3' | 'JSONSchemaDraft4'").describe('The type of event.'),
    })['~standard'],
  },
  response: { '~standard': GetDiscoveredSchemaResponseSchema['~standard'] },
})

export const getV1RegistriesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'nextToken?': 'string',
      'registryNamePrefix?': 'string',
      'scope?': 'string',
      'Limit?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListRegistriesResponseSchema['~standard'] },
})

export const getV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionsHandler = defineHandler({
  param: { '~standard': type({ registryName: 'string', schemaName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'nextToken?': 'string',
      'Limit?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSchemaVersionsResponseSchema['~standard'] },
})

export const getV1RegistriesNameRegistryNameSchemasHandler = defineHandler({
  param: { '~standard': type({ registryName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'nextToken?': 'string',
      'schemaNamePrefix?': 'string',
      'Limit?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSchemasResponseSchema['~standard'] },
})

export const getV1RegistriesNameRegistryNameSchemasSearchKeywordsHandler = defineHandler({
  param: { '~standard': type({ registryName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      keywords: 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'nextToken?': 'string',
      'Limit?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': SearchSchemasResponseSchema['~standard'] },
})

export const postV1DiscoverersIdDiscovererIdStartHandler = defineHandler({
  param: { '~standard': type({ discovererId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': StartDiscovererResponseSchema['~standard'] },
})

export const postV1DiscoverersIdDiscovererIdStopHandler = defineHandler({
  param: { '~standard': type({ discovererId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': StopDiscovererResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ 'resource-arn': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ 'resource-arn': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': StringSchema }).describe(
        'Key-value pairs associated with a resource.',
      ),
    })['~standard'],
  },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: { '~standard': type({ 'resource-arn': 'string' })['~standard'] },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})
