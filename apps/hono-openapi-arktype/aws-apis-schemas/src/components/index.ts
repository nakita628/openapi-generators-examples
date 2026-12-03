import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const StringSchema = type('string').configure({ ref: '__string' })

export type String = typeof StringSchema.infer

export const DiscovererStateSchema = type("'STARTED' | 'STOPPED'").configure({
  ref: 'DiscovererState',
})

export type DiscovererState = typeof DiscovererStateSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: '__boolean' })

export type Boolean = typeof BooleanSchema.infer

export const TagsSchema = type({ '[string]': StringSchema })
  .describe('Key-value pairs associated with a resource.')
  .configure({ ref: 'Tags' })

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
}).configure({ ref: 'CreateDiscovererResponse' })

export type CreateDiscovererResponse = typeof CreateDiscovererResponseSchema.infer

export const BadRequestExceptionSchema = type('unknown').configure({ ref: 'BadRequestException' })

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown').configure({
  ref: 'InternalServerErrorException',
})

export type InternalServerErrorException = typeof InternalServerErrorExceptionSchema.infer

export const UnauthorizedExceptionSchema = type('unknown').configure({
  ref: 'UnauthorizedException',
})

export type UnauthorizedException = typeof UnauthorizedExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown').configure({ ref: 'ForbiddenException' })

export type ForbiddenException = typeof ForbiddenExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown').configure({
  ref: 'ServiceUnavailableException',
})

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown').configure({ ref: 'ConflictException' })

export type ConflictException = typeof ConflictExceptionSchema.infer

export const CreateRegistryResponseSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the registry.'),
  ),
  'RegistryArn?': type(StringSchema).and(type('unknown').describe('The ARN of the registry.')),
  'RegistryName?': type(StringSchema).and(type('unknown').describe('The name of the registry.')),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags associated with the registry.')),
}).configure({ ref: 'CreateRegistryResponse' })

export type CreateRegistryResponse = typeof CreateRegistryResponseSchema.infer

export const TimestampIso8601Schema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: '__timestampIso8601' })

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
}).configure({ ref: 'CreateSchemaResponse' })

export type CreateSchemaResponse = typeof CreateSchemaResponseSchema.infer

export const NotFoundExceptionSchema = type('unknown').configure({ ref: 'NotFoundException' })

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const CodeGenerationStatusSchema = type(
  "'CREATE_IN_PROGRESS' | 'CREATE_COMPLETE' | 'CREATE_FAILED'",
).configure({ ref: 'CodeGenerationStatus' })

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
}).configure({ ref: 'DescribeCodeBindingResponse' })

export type DescribeCodeBindingResponse = typeof DescribeCodeBindingResponseSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown').configure({
  ref: 'TooManyRequestsException',
})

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
}).configure({ ref: 'DescribeDiscovererResponse' })

export type DescribeDiscovererResponse = typeof DescribeDiscovererResponseSchema.infer

export const DescribeRegistryResponseSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the registry.'),
  ),
  'RegistryArn?': type(StringSchema).and(type('unknown').describe('The ARN of the registry.')),
  'RegistryName?': type(StringSchema).and(type('unknown').describe('The name of the registry.')),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags associated with the registry.')),
}).configure({ ref: 'DescribeRegistryResponse' })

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
}).configure({ ref: 'DescribeSchemaResponse' })

export type DescribeSchemaResponse = typeof DescribeSchemaResponseSchema.infer

export const ExportSchemaResponseSchema = type({
  'Content?': StringSchema,
  'SchemaArn?': StringSchema,
  'SchemaName?': StringSchema,
  'SchemaVersion?': StringSchema,
  'Type?': StringSchema,
}).configure({ ref: 'ExportSchemaResponse' })

export type ExportSchemaResponse = typeof ExportSchemaResponseSchema.infer

export const BodySchema = type('string').configure({ ref: 'Body' })

export type Body = typeof BodySchema.infer

export const GetCodeBindingSourceResponseSchema = type({ 'Body?': BodySchema }).configure({
  ref: 'GetCodeBindingSourceResponse',
})

export type GetCodeBindingSourceResponse = typeof GetCodeBindingSourceResponseSchema.infer

export const GetDiscoveredSchemaResponseSchema = type({
  'Content?': type(StringSchema).and(
    type('unknown').describe('The source of the schema definition.'),
  ),
}).configure({ ref: 'GetDiscoveredSchemaResponse' })

export type GetDiscoveredSchemaResponse = typeof GetDiscoveredSchemaResponseSchema.infer

export const GetDiscoveredSchemaVersionItemInputSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'))
  .configure({ ref: 'GetDiscoveredSchemaVersionItemInput' })

export type GetDiscoveredSchemaVersionItemInput =
  typeof GetDiscoveredSchemaVersionItemInputSchema.infer

export const GetResourcePolicyResponseSchema = type({
  'Policy?': type(StringSchema).and(type('unknown').describe('The resource-based policy.')),
  'RevisionId?': type(StringSchema).and(type('unknown').describe('The revision ID.')),
}).configure({ ref: 'GetResourcePolicyResponse' })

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
}).configure({ ref: 'DiscovererSummary' })

export type DiscovererSummary = typeof DiscovererSummarySchema.infer

export const ListOfDiscovererSummarySchema = type(DiscovererSummarySchema)
  .array()
  .configure({ ref: '__listOfDiscovererSummary' })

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
}).configure({ ref: 'ListDiscoverersResponse' })

export type ListDiscoverersResponse = typeof ListDiscoverersResponseSchema.infer

export const RegistrySummarySchema = type({
  'RegistryArn?': type(StringSchema).and(type('unknown').describe('The ARN of the registry.')),
  'RegistryName?': type(StringSchema).and(type('unknown').describe('The name of the registry.')),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags associated with the registry.')),
}).configure({ ref: 'RegistrySummary' })

export type RegistrySummary = typeof RegistrySummarySchema.infer

export const ListOfRegistrySummarySchema = type(RegistrySummarySchema)
  .array()
  .configure({ ref: '__listOfRegistrySummary' })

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
}).configure({ ref: 'ListRegistriesResponse' })

export type ListRegistriesResponse = typeof ListRegistriesResponseSchema.infer

export const TypeSchema = type("'OpenApi3' | 'JSONSchemaDraft4'").configure({ ref: 'Type' })

export type Type = typeof TypeSchema.infer

export const SchemaVersionSummarySchema = type({
  'SchemaArn?': type(StringSchema).and(type('unknown').describe('The ARN of the schema version.')),
  'SchemaName?': type(StringSchema).and(type('unknown').describe('The name of the schema.')),
  'SchemaVersion?': type(StringSchema).and(
    type('unknown').describe('The version number of the schema.'),
  ),
  'Type?': type(TypeSchema).and(type('unknown').describe('The type of schema.')),
}).configure({ ref: 'SchemaVersionSummary' })

export type SchemaVersionSummary = typeof SchemaVersionSummarySchema.infer

export const ListOfSchemaVersionSummarySchema = type(SchemaVersionSummarySchema)
  .array()
  .configure({ ref: '__listOfSchemaVersionSummary' })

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
}).configure({ ref: 'ListSchemaVersionsResponse' })

export type ListSchemaVersionsResponse = typeof ListSchemaVersionsResponseSchema.infer

export const LongSchema = type('number.integer').configure({ ref: '__long' })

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
})
  .describe('A summary of schema details.')
  .configure({ ref: 'SchemaSummary' })

export type SchemaSummary = typeof SchemaSummarySchema.infer

export const ListOfSchemaSummarySchema = type(SchemaSummarySchema)
  .array()
  .configure({ ref: '__listOfSchemaSummary' })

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
}).configure({ ref: 'ListSchemasResponse' })

export type ListSchemasResponse = typeof ListSchemasResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagsSchema).and('unknown'),
}).configure({ ref: 'ListTagsForResourceResponse' })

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
}).configure({ ref: 'PutCodeBindingResponse' })

export type PutCodeBindingResponse = typeof PutCodeBindingResponseSchema.infer

export const GoneExceptionSchema = type('unknown').configure({ ref: 'GoneException' })

export type GoneException = typeof GoneExceptionSchema.infer

export const PutResourcePolicyResponseSchema = type({
  'Policy?': type(StringSchema).and(type('unknown').describe('The resource-based policy.')),
  'RevisionId?': type(StringSchema).and(type('unknown').describe('The revision ID of the policy.')),
}).configure({ ref: 'PutResourcePolicyResponse' })

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponseSchema.infer

export const PreconditionFailedExceptionSchema = type('unknown').configure({
  ref: 'PreconditionFailedException',
})

export type PreconditionFailedException = typeof PreconditionFailedExceptionSchema.infer

export const SearchSchemaVersionSummarySchema = type({
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The date the schema version was created.'),
  ),
  'SchemaVersion?': type(StringSchema).and(
    type('unknown').describe('The version number of the schema'),
  ),
  'Type?': type(TypeSchema).and(type('unknown').describe('The type of schema.')),
}).configure({ ref: 'SearchSchemaVersionSummary' })

export type SearchSchemaVersionSummary = typeof SearchSchemaVersionSummarySchema.infer

export const ListOfSearchSchemaVersionSummarySchema = type(SearchSchemaVersionSummarySchema)
  .array()
  .configure({ ref: '__listOfSearchSchemaVersionSummary' })

export type ListOfSearchSchemaVersionSummary = typeof ListOfSearchSchemaVersionSummarySchema.infer

export const SearchSchemaSummarySchema = type({
  'RegistryName?': type(StringSchema).and(type('unknown').describe('The name of the registry.')),
  'SchemaArn?': type(StringSchema).and(type('unknown').describe('The ARN of the schema.')),
  'SchemaName?': type(StringSchema).and(type('unknown').describe('The name of the schema.')),
  'SchemaVersions?': type(ListOfSearchSchemaVersionSummarySchema).and(
    type('unknown').describe('An array of schema version summaries.'),
  ),
}).configure({ ref: 'SearchSchemaSummary' })

export type SearchSchemaSummary = typeof SearchSchemaSummarySchema.infer

export const ListOfSearchSchemaSummarySchema = type(SearchSchemaSummarySchema)
  .array()
  .configure({ ref: '__listOfSearchSchemaSummary' })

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
}).configure({ ref: 'SearchSchemasResponse' })

export type SearchSchemasResponse = typeof SearchSchemasResponseSchema.infer

export const StartDiscovererResponseSchema = type({
  'DiscovererId?': type(StringSchema).and(type('unknown').describe('The ID of the discoverer.')),
  'State?': type(DiscovererStateSchema).and(
    type('unknown').describe('The state of the discoverer.'),
  ),
}).configure({ ref: 'StartDiscovererResponse' })

export type StartDiscovererResponse = typeof StartDiscovererResponseSchema.infer

export const StopDiscovererResponseSchema = type({
  'DiscovererId?': type(StringSchema).and(type('unknown').describe('The ID of the discoverer.')),
  'State?': type(DiscovererStateSchema).and(
    type('unknown').describe('The state of the discoverer.'),
  ),
}).configure({ ref: 'StopDiscovererResponse' })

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
}).configure({ ref: 'UpdateDiscovererResponse' })

export type UpdateDiscovererResponse = typeof UpdateDiscovererResponseSchema.infer

export const UpdateRegistryResponseSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the registry.'),
  ),
  'RegistryArn?': type(StringSchema).and(type('unknown').describe('The ARN of the registry.')),
  'RegistryName?': type(StringSchema).and(type('unknown').describe('The name of the registry.')),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags associated with the registry.')),
}).configure({ ref: 'UpdateRegistryResponse' })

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
}).configure({ ref: 'UpdateSchemaResponse' })

export type UpdateSchemaResponse = typeof UpdateSchemaResponseSchema.infer

export const StringMin0Max256Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: '__stringMin0Max256' })

export type StringMin0Max256 = typeof StringMin0Max256Schema.infer

export const StringMin20Max1600Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
  .configure({ ref: '__stringMin20Max1600' })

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
})
  .describe('')
  .configure({ ref: 'CreateDiscovererRequest' })

export type CreateDiscovererRequest = typeof CreateDiscovererRequestSchema.infer

export const CreateRegistryRequestSchema = type({
  'Description?': type(StringMin0Max256Schema).and(
    type('unknown').describe('A description of the registry to be created.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags to associate with the registry.')),
}).configure({ ref: 'CreateRegistryRequest' })

export type CreateRegistryRequest = typeof CreateRegistryRequestSchema.infer

export const StringMin1Max100000Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'))
  .configure({ ref: '__stringMin1Max100000' })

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
}).configure({ ref: 'CreateSchemaRequest' })

export type CreateSchemaRequest = typeof CreateSchemaRequestSchema.infer

export const DeleteDiscovererRequestSchema = type({}).configure({ ref: 'DeleteDiscovererRequest' })

export type DeleteDiscovererRequest = typeof DeleteDiscovererRequestSchema.infer

export const DeleteRegistryRequestSchema = type({}).configure({ ref: 'DeleteRegistryRequest' })

export type DeleteRegistryRequest = typeof DeleteRegistryRequestSchema.infer

export const DeleteResourcePolicyRequestSchema = type({}).configure({
  ref: 'DeleteResourcePolicyRequest',
})

export type DeleteResourcePolicyRequest = typeof DeleteResourcePolicyRequestSchema.infer

export const DeleteSchemaRequestSchema = type({}).configure({ ref: 'DeleteSchemaRequest' })

export type DeleteSchemaRequest = typeof DeleteSchemaRequestSchema.infer

export const DeleteSchemaVersionRequestSchema = type({}).configure({
  ref: 'DeleteSchemaVersionRequest',
})

export type DeleteSchemaVersionRequest = typeof DeleteSchemaVersionRequestSchema.infer

export const DescribeCodeBindingRequestSchema = type({}).configure({
  ref: 'DescribeCodeBindingRequest',
})

export type DescribeCodeBindingRequest = typeof DescribeCodeBindingRequestSchema.infer

export const DescribeDiscovererRequestSchema = type({}).configure({
  ref: 'DescribeDiscovererRequest',
})

export type DescribeDiscovererRequest = typeof DescribeDiscovererRequestSchema.infer

export const DescribeRegistryRequestSchema = type({}).configure({ ref: 'DescribeRegistryRequest' })

export type DescribeRegistryRequest = typeof DescribeRegistryRequestSchema.infer

export const DescribeSchemaRequestSchema = type({}).configure({ ref: 'DescribeSchemaRequest' })

export type DescribeSchemaRequest = typeof DescribeSchemaRequestSchema.infer

export const ExportSchemaRequestSchema = type({}).configure({ ref: 'ExportSchemaRequest' })

export type ExportSchemaRequest = typeof ExportSchemaRequestSchema.infer

export const GetCodeBindingSourceRequestSchema = type({}).configure({
  ref: 'GetCodeBindingSourceRequest',
})

export type GetCodeBindingSourceRequest = typeof GetCodeBindingSourceRequestSchema.infer

export const ListOfGetDiscoveredSchemaVersionItemInputSchema = type(
  type(GetDiscoveredSchemaVersionItemInputSchema).array(),
)
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: '__listOfGetDiscoveredSchemaVersionItemInput' })

export type ListOfGetDiscoveredSchemaVersionItemInput =
  typeof ListOfGetDiscoveredSchemaVersionItemInputSchema.infer

export const GetDiscoveredSchemaRequestSchema = type({
  Events: type(ListOfGetDiscoveredSchemaVersionItemInputSchema).and(
    type('unknown').describe(
      'An array of strings where each string is a JSON event. These are the events that were used to generate the schema. The array includes a single type of event and has a maximum size of 10 events.',
    ),
  ),
  Type: type(TypeSchema).and(type('unknown').describe('The type of event.')),
}).configure({ ref: 'GetDiscoveredSchemaRequest' })

export type GetDiscoveredSchemaRequest = typeof GetDiscoveredSchemaRequestSchema.infer

export const GetResourcePolicyRequestSchema = type({}).configure({
  ref: 'GetResourcePolicyRequest',
})

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequestSchema.infer

export const IntegerSchema = type('number.integer').configure({ ref: '__integer' })

export type Integer = typeof IntegerSchema.infer

export const ListDiscoverersRequestSchema = type({}).configure({ ref: 'ListDiscoverersRequest' })

export type ListDiscoverersRequest = typeof ListDiscoverersRequestSchema.infer

export const ListRegistriesRequestSchema = type({}).configure({ ref: 'ListRegistriesRequest' })

export type ListRegistriesRequest = typeof ListRegistriesRequestSchema.infer

export const ListSchemaVersionsRequestSchema = type({}).configure({
  ref: 'ListSchemaVersionsRequest',
})

export type ListSchemaVersionsRequest = typeof ListSchemaVersionsRequestSchema.infer

export const ListSchemasRequestSchema = type({}).configure({ ref: 'ListSchemasRequest' })

export type ListSchemasRequest = typeof ListSchemasRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PutCodeBindingRequestSchema = type({}).configure({ ref: 'PutCodeBindingRequest' })

export type PutCodeBindingRequest = typeof PutCodeBindingRequestSchema.infer

export const PutResourcePolicyRequestSchema = type({
  Policy: type(StringSchema).and(type('unknown').describe('The resource-based policy.')),
  'RevisionId?': type(StringSchema).and(type('unknown').describe('The revision ID of the policy.')),
})
  .describe('The name of the policy.')
  .configure({ ref: 'PutResourcePolicyRequest' })

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequestSchema.infer

export const SearchSchemasRequestSchema = type({}).configure({ ref: 'SearchSchemasRequest' })

export type SearchSchemasRequest = typeof SearchSchemasRequestSchema.infer

export const StartDiscovererRequestSchema = type({}).configure({ ref: 'StartDiscovererRequest' })

export type StartDiscovererRequest = typeof StartDiscovererRequestSchema.infer

export const StopDiscovererRequestSchema = type({}).configure({ ref: 'StopDiscovererRequest' })

export type StopDiscovererRequest = typeof StopDiscovererRequestSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagsSchema).and(type('unknown').describe('Tags associated with the resource.')),
})
  .describe('')
  .configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const ListOfStringSchema = type(StringSchema).array().configure({ ref: '__listOf__string' })

export type ListOfString = typeof ListOfStringSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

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
}).configure({ ref: 'UpdateDiscovererRequest' })

export type UpdateDiscovererRequest = typeof UpdateDiscovererRequestSchema.infer

export const UpdateRegistryRequestSchema = type({
  'Description?': type(StringMin0Max256Schema).and(
    type('unknown').describe('The description of the registry to update.'),
  ),
})
  .describe('Updates the registry.')
  .configure({ ref: 'UpdateRegistryRequest' })

export type UpdateRegistryRequest = typeof UpdateRegistryRequestSchema.infer

export const StringMin0Max36Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
  .configure({ ref: '__stringMin0Max36' })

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
}).configure({ ref: 'UpdateSchemaRequest' })

export type UpdateSchemaRequest = typeof UpdateSchemaRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
