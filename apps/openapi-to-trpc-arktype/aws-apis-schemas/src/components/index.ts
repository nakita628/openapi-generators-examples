import { type } from 'arktype'

export const StringSchema = type('string')

export type StringSchema = typeof StringSchema.infer

export const DiscovererStateSchema = type("'STARTED' | 'STOPPED'")

export type DiscovererStateSchema = typeof DiscovererStateSchema.infer

export const BooleanSchema = type('boolean')

export type BooleanSchema = typeof BooleanSchema.infer

export const TagsSchema = type({ '[string]': StringSchema }).describe(
  'Key-value pairs associated with a resource.',
)

export type TagsSchema = typeof TagsSchema.infer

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

export type CreateDiscovererResponseSchema = typeof CreateDiscovererResponseSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestExceptionSchema = typeof BadRequestExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown')

export type InternalServerErrorExceptionSchema = typeof InternalServerErrorExceptionSchema.infer

export const UnauthorizedExceptionSchema = type('unknown')

export type UnauthorizedExceptionSchema = typeof UnauthorizedExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown')

export type ForbiddenExceptionSchema = typeof ForbiddenExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableExceptionSchema = typeof ServiceUnavailableExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictExceptionSchema = typeof ConflictExceptionSchema.infer

export const CreateRegistryResponseSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the registry.'),
  ),
  'RegistryArn?': type(StringSchema).and(type('unknown').describe('The ARN of the registry.')),
  'RegistryName?': type(StringSchema).and(type('unknown').describe('The name of the registry.')),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags associated with the registry.')),
})

export type CreateRegistryResponseSchema = typeof CreateRegistryResponseSchema.infer

export const TimestampIso8601Schema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampIso8601Schema = typeof TimestampIso8601Schema.infer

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

export type CreateSchemaResponseSchema = typeof CreateSchemaResponseSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundExceptionSchema = typeof NotFoundExceptionSchema.infer

export const CodeGenerationStatusSchema = type(
  "'CREATE_IN_PROGRESS' | 'CREATE_COMPLETE' | 'CREATE_FAILED'",
)

export type CodeGenerationStatusSchema = typeof CodeGenerationStatusSchema.infer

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

export type DescribeCodeBindingResponseSchema = typeof DescribeCodeBindingResponseSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsExceptionSchema = typeof TooManyRequestsExceptionSchema.infer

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

export type DescribeDiscovererResponseSchema = typeof DescribeDiscovererResponseSchema.infer

export const DescribeRegistryResponseSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the registry.'),
  ),
  'RegistryArn?': type(StringSchema).and(type('unknown').describe('The ARN of the registry.')),
  'RegistryName?': type(StringSchema).and(type('unknown').describe('The name of the registry.')),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags associated with the registry.')),
})

export type DescribeRegistryResponseSchema = typeof DescribeRegistryResponseSchema.infer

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

export type DescribeSchemaResponseSchema = typeof DescribeSchemaResponseSchema.infer

export const ExportSchemaResponseSchema = type({
  'Content?': StringSchema,
  'SchemaArn?': StringSchema,
  'SchemaName?': StringSchema,
  'SchemaVersion?': StringSchema,
  'Type?': StringSchema,
})

export type ExportSchemaResponseSchema = typeof ExportSchemaResponseSchema.infer

export const BodySchema = type('string')

export type BodySchema = typeof BodySchema.infer

export const GetCodeBindingSourceResponseSchema = type({ 'Body?': BodySchema })

export type GetCodeBindingSourceResponseSchema = typeof GetCodeBindingSourceResponseSchema.infer

export const GetDiscoveredSchemaResponseSchema = type({
  'Content?': type(StringSchema).and(
    type('unknown').describe('The source of the schema definition.'),
  ),
})

export type GetDiscoveredSchemaResponseSchema = typeof GetDiscoveredSchemaResponseSchema.infer

export const GetDiscoveredSchemaVersionItemInputSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'))

export type GetDiscoveredSchemaVersionItemInputSchema =
  typeof GetDiscoveredSchemaVersionItemInputSchema.infer

export const GetResourcePolicyResponseSchema = type({
  'Policy?': type(StringSchema).and(type('unknown').describe('The resource-based policy.')),
  'RevisionId?': type(StringSchema).and(type('unknown').describe('The revision ID.')),
})

export type GetResourcePolicyResponseSchema = typeof GetResourcePolicyResponseSchema.infer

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

export type DiscovererSummarySchema = typeof DiscovererSummarySchema.infer

export const ListOfDiscovererSummarySchema = type(DiscovererSummarySchema).array()

export type ListOfDiscovererSummarySchema = typeof ListOfDiscovererSummarySchema.infer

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

export type ListDiscoverersResponseSchema = typeof ListDiscoverersResponseSchema.infer

export const RegistrySummarySchema = type({
  'RegistryArn?': type(StringSchema).and(type('unknown').describe('The ARN of the registry.')),
  'RegistryName?': type(StringSchema).and(type('unknown').describe('The name of the registry.')),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags associated with the registry.')),
})

export type RegistrySummarySchema = typeof RegistrySummarySchema.infer

export const ListOfRegistrySummarySchema = type(RegistrySummarySchema).array()

export type ListOfRegistrySummarySchema = typeof ListOfRegistrySummarySchema.infer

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

export type ListRegistriesResponseSchema = typeof ListRegistriesResponseSchema.infer

export const TypeSchema = type("'OpenApi3' | 'JSONSchemaDraft4'")

export type TypeSchema = typeof TypeSchema.infer

export const SchemaVersionSummarySchema = type({
  'SchemaArn?': type(StringSchema).and(type('unknown').describe('The ARN of the schema version.')),
  'SchemaName?': type(StringSchema).and(type('unknown').describe('The name of the schema.')),
  'SchemaVersion?': type(StringSchema).and(
    type('unknown').describe('The version number of the schema.'),
  ),
  'Type?': type(TypeSchema).and(type('unknown').describe('The type of schema.')),
})

export type SchemaVersionSummarySchema = typeof SchemaVersionSummarySchema.infer

export const ListOfSchemaVersionSummarySchema = type(SchemaVersionSummarySchema).array()

export type ListOfSchemaVersionSummarySchema = typeof ListOfSchemaVersionSummarySchema.infer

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

export type ListSchemaVersionsResponseSchema = typeof ListSchemaVersionsResponseSchema.infer

export const LongSchema = type('number.integer')

export type LongSchema = typeof LongSchema.infer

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

export type SchemaSummarySchema = typeof SchemaSummarySchema.infer

export const ListOfSchemaSummarySchema = type(SchemaSummarySchema).array()

export type ListOfSchemaSummarySchema = typeof ListOfSchemaSummarySchema.infer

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

export type ListSchemasResponseSchema = typeof ListSchemasResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({ 'Tags?': type(TagsSchema).and('unknown') })

export type ListTagsForResourceResponseSchema = typeof ListTagsForResourceResponseSchema.infer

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

export type PutCodeBindingResponseSchema = typeof PutCodeBindingResponseSchema.infer

export const GoneExceptionSchema = type('unknown')

export type GoneExceptionSchema = typeof GoneExceptionSchema.infer

export const PutResourcePolicyResponseSchema = type({
  'Policy?': type(StringSchema).and(type('unknown').describe('The resource-based policy.')),
  'RevisionId?': type(StringSchema).and(type('unknown').describe('The revision ID of the policy.')),
})

export type PutResourcePolicyResponseSchema = typeof PutResourcePolicyResponseSchema.infer

export const PreconditionFailedExceptionSchema = type('unknown')

export type PreconditionFailedExceptionSchema = typeof PreconditionFailedExceptionSchema.infer

export const SearchSchemaVersionSummarySchema = type({
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The date the schema version was created.'),
  ),
  'SchemaVersion?': type(StringSchema).and(
    type('unknown').describe('The version number of the schema'),
  ),
  'Type?': type(TypeSchema).and(type('unknown').describe('The type of schema.')),
})

export type SearchSchemaVersionSummarySchema = typeof SearchSchemaVersionSummarySchema.infer

export const ListOfSearchSchemaVersionSummarySchema = type(SearchSchemaVersionSummarySchema).array()

export type ListOfSearchSchemaVersionSummarySchema =
  typeof ListOfSearchSchemaVersionSummarySchema.infer

export const SearchSchemaSummarySchema = type({
  'RegistryName?': type(StringSchema).and(type('unknown').describe('The name of the registry.')),
  'SchemaArn?': type(StringSchema).and(type('unknown').describe('The ARN of the schema.')),
  'SchemaName?': type(StringSchema).and(type('unknown').describe('The name of the schema.')),
  'SchemaVersions?': type(ListOfSearchSchemaVersionSummarySchema).and(
    type('unknown').describe('An array of schema version summaries.'),
  ),
})

export type SearchSchemaSummarySchema = typeof SearchSchemaSummarySchema.infer

export const ListOfSearchSchemaSummarySchema = type(SearchSchemaSummarySchema).array()

export type ListOfSearchSchemaSummarySchema = typeof ListOfSearchSchemaSummarySchema.infer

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

export type SearchSchemasResponseSchema = typeof SearchSchemasResponseSchema.infer

export const StartDiscovererResponseSchema = type({
  'DiscovererId?': type(StringSchema).and(type('unknown').describe('The ID of the discoverer.')),
  'State?': type(DiscovererStateSchema).and(
    type('unknown').describe('The state of the discoverer.'),
  ),
})

export type StartDiscovererResponseSchema = typeof StartDiscovererResponseSchema.infer

export const StopDiscovererResponseSchema = type({
  'DiscovererId?': type(StringSchema).and(type('unknown').describe('The ID of the discoverer.')),
  'State?': type(DiscovererStateSchema).and(
    type('unknown').describe('The state of the discoverer.'),
  ),
})

export type StopDiscovererResponseSchema = typeof StopDiscovererResponseSchema.infer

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

export type UpdateDiscovererResponseSchema = typeof UpdateDiscovererResponseSchema.infer

export const UpdateRegistryResponseSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the registry.'),
  ),
  'RegistryArn?': type(StringSchema).and(type('unknown').describe('The ARN of the registry.')),
  'RegistryName?': type(StringSchema).and(type('unknown').describe('The name of the registry.')),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags associated with the registry.')),
})

export type UpdateRegistryResponseSchema = typeof UpdateRegistryResponseSchema.infer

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

export type UpdateSchemaResponseSchema = typeof UpdateSchemaResponseSchema.infer

export const StringMin0Max256Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type StringMin0Max256Schema = typeof StringMin0Max256Schema.infer

export const StringMin20Max1600Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type StringMin20Max1600Schema = typeof StringMin20Max1600Schema.infer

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

export type CreateDiscovererRequestSchema = typeof CreateDiscovererRequestSchema.infer

export const CreateRegistryRequestSchema = type({
  'Description?': type(StringMin0Max256Schema).and(
    type('unknown').describe('A description of the registry to be created.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags to associate with the registry.')),
})

export type CreateRegistryRequestSchema = typeof CreateRegistryRequestSchema.infer

export const StringMin1Max100000Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'))

export type StringMin1Max100000Schema = typeof StringMin1Max100000Schema.infer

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

export type CreateSchemaRequestSchema = typeof CreateSchemaRequestSchema.infer

export const DeleteDiscovererRequestSchema = type({})

export type DeleteDiscovererRequestSchema = typeof DeleteDiscovererRequestSchema.infer

export const DeleteRegistryRequestSchema = type({})

export type DeleteRegistryRequestSchema = typeof DeleteRegistryRequestSchema.infer

export const DeleteResourcePolicyRequestSchema = type({})

export type DeleteResourcePolicyRequestSchema = typeof DeleteResourcePolicyRequestSchema.infer

export const DeleteSchemaRequestSchema = type({})

export type DeleteSchemaRequestSchema = typeof DeleteSchemaRequestSchema.infer

export const DeleteSchemaVersionRequestSchema = type({})

export type DeleteSchemaVersionRequestSchema = typeof DeleteSchemaVersionRequestSchema.infer

export const DescribeCodeBindingRequestSchema = type({})

export type DescribeCodeBindingRequestSchema = typeof DescribeCodeBindingRequestSchema.infer

export const DescribeDiscovererRequestSchema = type({})

export type DescribeDiscovererRequestSchema = typeof DescribeDiscovererRequestSchema.infer

export const DescribeRegistryRequestSchema = type({})

export type DescribeRegistryRequestSchema = typeof DescribeRegistryRequestSchema.infer

export const DescribeSchemaRequestSchema = type({})

export type DescribeSchemaRequestSchema = typeof DescribeSchemaRequestSchema.infer

export const ExportSchemaRequestSchema = type({})

export type ExportSchemaRequestSchema = typeof ExportSchemaRequestSchema.infer

export const GetCodeBindingSourceRequestSchema = type({})

export type GetCodeBindingSourceRequestSchema = typeof GetCodeBindingSourceRequestSchema.infer

export const ListOfGetDiscoveredSchemaVersionItemInputSchema = type(
  type(GetDiscoveredSchemaVersionItemInputSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type ListOfGetDiscoveredSchemaVersionItemInputSchema =
  typeof ListOfGetDiscoveredSchemaVersionItemInputSchema.infer

export const GetDiscoveredSchemaRequestSchema = type({
  Events: type(ListOfGetDiscoveredSchemaVersionItemInputSchema).and(
    type('unknown').describe(
      'An array of strings where each string is a JSON event. These are the events that were used to generate the schema. The array includes a single type of event and has a maximum size of 10 events.',
    ),
  ),
  Type: type(TypeSchema).and(type('unknown').describe('The type of event.')),
})

export type GetDiscoveredSchemaRequestSchema = typeof GetDiscoveredSchemaRequestSchema.infer

export const GetResourcePolicyRequestSchema = type({})

export type GetResourcePolicyRequestSchema = typeof GetResourcePolicyRequestSchema.infer

export const IntegerSchema = type('number.integer')

export type IntegerSchema = typeof IntegerSchema.infer

export const ListDiscoverersRequestSchema = type({})

export type ListDiscoverersRequestSchema = typeof ListDiscoverersRequestSchema.infer

export const ListRegistriesRequestSchema = type({})

export type ListRegistriesRequestSchema = typeof ListRegistriesRequestSchema.infer

export const ListSchemaVersionsRequestSchema = type({})

export type ListSchemaVersionsRequestSchema = typeof ListSchemaVersionsRequestSchema.infer

export const ListSchemasRequestSchema = type({})

export type ListSchemasRequestSchema = typeof ListSchemasRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const PutCodeBindingRequestSchema = type({})

export type PutCodeBindingRequestSchema = typeof PutCodeBindingRequestSchema.infer

export const PutResourcePolicyRequestSchema = type({
  Policy: type(StringSchema).and(type('unknown').describe('The resource-based policy.')),
  'RevisionId?': type(StringSchema).and(type('unknown').describe('The revision ID of the policy.')),
}).describe('The name of the policy.')

export type PutResourcePolicyRequestSchema = typeof PutResourcePolicyRequestSchema.infer

export const SearchSchemasRequestSchema = type({})

export type SearchSchemasRequestSchema = typeof SearchSchemasRequestSchema.infer

export const StartDiscovererRequestSchema = type({})

export type StartDiscovererRequestSchema = typeof StartDiscovererRequestSchema.infer

export const StopDiscovererRequestSchema = type({})

export type StopDiscovererRequestSchema = typeof StopDiscovererRequestSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagsSchema).and(type('unknown').describe('Tags associated with the resource.')),
}).describe('')

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const ListOfStringSchema = type(StringSchema).array()

export type ListOfStringSchema = typeof ListOfStringSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer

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

export type UpdateDiscovererRequestSchema = typeof UpdateDiscovererRequestSchema.infer

export const UpdateRegistryRequestSchema = type({
  'Description?': type(StringMin0Max256Schema).and(
    type('unknown').describe('The description of the registry to update.'),
  ),
}).describe('Updates the registry.')

export type UpdateRegistryRequestSchema = typeof UpdateRegistryRequestSchema.infer

export const StringMin0Max36Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type StringMin0Max36Schema = typeof StringMin0Max36Schema.infer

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

export type UpdateSchemaRequestSchema = typeof UpdateSchemaRequestSchema.infer
