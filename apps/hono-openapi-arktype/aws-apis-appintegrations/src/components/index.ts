import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ArnSchema = type('string')
  .and(
    /^arn:aws:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'Arn' })

export type Arn = typeof ArnSchema.infer

export const UUIDSchema = type('string')
  .and(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)
  .configure({ ref: 'UUID' })

export type UUID = typeof UUIDSchema.infer

export const NameSchema = type('string')
  .and(/^[a-zA-Z0-9\/\._\-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'Name' })

export type Name = typeof NameSchema.infer

export const DescriptionSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'Description' })

export type Description = typeof DescriptionSchema.infer

export const NonBlankStringSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'NonBlankString' })

export type NonBlankString = typeof NonBlankStringSchema.infer

export const SourceURISchema = type('string')
  .and(
    /^(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+$)|(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+[\w\/!@#+=.-]+[\w\/!@#+=.,-]+$)/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'SourceURI' })

export type SourceURI = typeof SourceURISchema.infer

export const ObjectSchema = type('string')
  .and(/^[a-zA-Z0-9\/\._\-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'Object' })

export type Object = typeof ObjectSchema.infer

export const ScheduleConfigurationSchema = type({
  'FirstExecutionFrom?': type(NonBlankStringSchema).and(
    type('unknown').describe(
      'The start date for objects to import in the first flow run as an Unix/epoch timestamp in milliseconds or in ISO-8601 format.',
    ),
  ),
  'Object?': type(ObjectSchema).and(
    type('unknown').describe('The name of the object to pull from the data source.'),
  ),
  ScheduleExpression: type(NonBlankStringSchema).and(
    type('unknown').describe('How often the data should be pulled from data source.'),
  ),
})
  .describe('The name of the data and how often it should be pulled from the source.')
  .configure({ ref: 'ScheduleConfiguration' })

export type ScheduleConfiguration = typeof ScheduleConfigurationSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema }).configure({ ref: 'TagMap' })

export type TagMap = typeof TagMapSchema.infer

export const IdempotencyTokenSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'IdempotencyToken' })

export type IdempotencyToken = typeof IdempotencyTokenSchema.infer

export const NonBlankLongStringSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .configure({ ref: 'NonBlankLongString' })

export type NonBlankLongString = typeof NonBlankLongStringSchema.infer

export const FolderListSchema = type(type(NonBlankLongStringSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'FolderList' })

export type FolderList = typeof FolderListSchema.infer

export const FieldsSchema = type('string')
  .and(/^[a-zA-Z0-9\/\._\-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'Fields' })

export type Fields = typeof FieldsSchema.infer

export const FieldsListSchema = type(type(FieldsSchema).array())
  .and(type('1 <= unknown[] <= 2048'))
  .configure({ ref: 'FieldsList' })

export type FieldsList = typeof FieldsListSchema.infer

export const FieldsMapSchema = type({ '[string]': FieldsListSchema }).configure({
  ref: 'FieldsMap',
})

export type FieldsMap = typeof FieldsMapSchema.infer

export const FileConfigurationSchema = type({
  Folders: type(FolderListSchema).and(
    type('unknown').describe(
      'Identifiers for the source folders to pull all files from recursively.',
    ),
  ),
  'Filters?': type(FieldsMapSchema).and(
    type('unknown').describe('Restrictions for what files should be pulled from the source.'),
  ),
})
  .describe('The configuration for what files should be pulled from the source.')
  .configure({ ref: 'FileConfiguration' })

export type FileConfiguration = typeof FileConfigurationSchema.infer

export const ObjectConfigurationSchema = type({ '[string]': FieldsMapSchema })
  .describe('The configuration for what data should be pulled from the source.')
  .configure({ ref: 'ObjectConfiguration' })

export type ObjectConfiguration = typeof ObjectConfigurationSchema.infer

export const CreateDataIntegrationResponseSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The Amazon Resource Name (ARN)')),
  'Id?': type(UUIDSchema).and(type('unknown').describe('A unique identifier.')),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the DataIntegration.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the DataIntegration.'),
  ),
  'KmsKey?': type(NonBlankStringSchema).and(
    type('unknown').describe('The KMS key for the DataIntegration.'),
  ),
  'SourceURI?': type(SourceURISchema).and(type('unknown').describe('The URI of the data source.')),
  'ScheduleConfiguration?': type(ScheduleConfigurationSchema).and(
    type('unknown').describe(
      'The name of the data and how often it should be pulled from the source.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
  'ClientToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
  'FileConfiguration?': type(FileConfigurationSchema).and(
    type('unknown').describe('The configuration for what files should be pulled from the source.'),
  ),
  'ObjectConfiguration?': type(ObjectConfigurationSchema).and(
    type('unknown').describe('The configuration for what data should be pulled from the source.'),
  ),
}).configure({ ref: 'CreateDataIntegrationResponse' })

export type CreateDataIntegrationResponse = typeof CreateDataIntegrationResponseSchema.infer

export const InternalServiceErrorSchema = type('unknown').configure({ ref: 'InternalServiceError' })

export type InternalServiceError = typeof InternalServiceErrorSchema.infer

export const ResourceQuotaExceededExceptionSchema = type('unknown').configure({
  ref: 'ResourceQuotaExceededException',
})

export type ResourceQuotaExceededException = typeof ResourceQuotaExceededExceptionSchema.infer

export const DuplicateResourceExceptionSchema = type('unknown').configure({
  ref: 'DuplicateResourceException',
})

export type DuplicateResourceException = typeof DuplicateResourceExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const InvalidRequestExceptionSchema = type('unknown').configure({
  ref: 'InvalidRequestException',
})

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedException',
})

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const CreateEventIntegrationResponseSchema = type({
  'EventIntegrationArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the event integration. '),
  ),
}).configure({ ref: 'CreateEventIntegrationResponse' })

export type CreateEventIntegrationResponse = typeof CreateEventIntegrationResponseSchema.infer

export const SourceSchema = type('string')
  .and(/^aws\.partner\/.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'Source' })

export type Source = typeof SourceSchema.infer

export const DeleteDataIntegrationResponseSchema = type({}).configure({
  ref: 'DeleteDataIntegrationResponse',
})

export type DeleteDataIntegrationResponse = typeof DeleteDataIntegrationResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const DeleteEventIntegrationResponseSchema = type({}).configure({
  ref: 'DeleteEventIntegrationResponse',
})

export type DeleteEventIntegrationResponse = typeof DeleteEventIntegrationResponseSchema.infer

export const GetDataIntegrationResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the DataIntegration.'),
  ),
  'Id?': type(UUIDSchema).and(type('unknown').describe('A unique identifier.')),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the DataIntegration.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The KMS key for the DataIntegration.'),
  ),
  'KmsKey?': type(NonBlankStringSchema).and(
    type('unknown').describe('The KMS key for the DataIntegration.'),
  ),
  'SourceURI?': type(SourceURISchema).and(type('unknown').describe('The URI of the data source.')),
  'ScheduleConfiguration?': type(ScheduleConfigurationSchema).and(
    type('unknown').describe(
      'The name of the data and how often it should be pulled from the source.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
  'FileConfiguration?': type(FileConfigurationSchema).and(
    type('unknown').describe('The configuration for what files should be pulled from the source.'),
  ),
  'ObjectConfiguration?': type(ObjectConfigurationSchema).and(
    type('unknown').describe('The configuration for what data should be pulled from the source.'),
  ),
}).configure({ ref: 'GetDataIntegrationResponse' })

export type GetDataIntegrationResponse = typeof GetDataIntegrationResponseSchema.infer

export const EventBridgeBusSchema = type('string')
  .and(/^[a-zA-Z0-9\/\._\-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'EventBridgeBus' })

export type EventBridgeBus = typeof EventBridgeBusSchema.infer

export const EventFilterSchema = type({
  Source: type(SourceSchema).and(type('unknown').describe('The source of the events.')),
})
  .describe('The event filter.')
  .configure({ ref: 'EventFilter' })

export type EventFilter = typeof EventFilterSchema.infer

export const GetEventIntegrationResponseSchema = type({
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the event integration. ')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the event integration.'),
  ),
  'EventIntegrationArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the event integration.'),
  ),
  'EventBridgeBus?': type(EventBridgeBusSchema).and(
    type('unknown').describe('The EventBridge bus.'),
  ),
  'EventFilter?': type(EventFilterSchema).and(type('unknown').describe('The event filter.')),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
}).configure({ ref: 'GetEventIntegrationResponse' })

export type GetEventIntegrationResponse = typeof GetEventIntegrationResponseSchema.infer

export const ClientIdSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ClientId' })

export type ClientId = typeof ClientIdSchema.infer

export const DataIntegrationAssociationSummarySchema = type({
  'DataIntegrationAssociationArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the DataIntegration association.'),
  ),
  'DataIntegrationArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the DataIntegration.'),
  ),
  'ClientId?': type(ClientIdSchema).and(
    type('unknown').describe(
      'The identifier for the client that is associated with the DataIntegration association.',
    ),
  ),
})
  .describe('Summary information about the DataIntegration association.')
  .configure({ ref: 'DataIntegrationAssociationSummary' })

export type DataIntegrationAssociationSummary = typeof DataIntegrationAssociationSummarySchema.infer

export const DataIntegrationAssociationsListSchema = type(
  type(DataIntegrationAssociationSummarySchema).array(),
)
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'DataIntegrationAssociationsList' })

export type DataIntegrationAssociationsList = typeof DataIntegrationAssociationsListSchema.infer

export const NextTokenSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const ListDataIntegrationAssociationsResponseSchema = type({
  'DataIntegrationAssociations?': type(DataIntegrationAssociationsListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) and unique ID of the DataIntegration association.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
}).configure({ ref: 'ListDataIntegrationAssociationsResponse' })

export type ListDataIntegrationAssociationsResponse =
  typeof ListDataIntegrationAssociationsResponseSchema.infer

export const DataIntegrationSummarySchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the DataIntegration.'),
  ),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the DataIntegration.')),
  'SourceURI?': type(SourceURISchema).and(type('unknown').describe('The URI of the data source.')),
})
  .describe('Summary information about the DataIntegration.')
  .configure({ ref: 'DataIntegrationSummary' })

export type DataIntegrationSummary = typeof DataIntegrationSummarySchema.infer

export const DataIntegrationsListSchema = type(type(DataIntegrationSummarySchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'DataIntegrationsList' })

export type DataIntegrationsList = typeof DataIntegrationsListSchema.infer

export const ListDataIntegrationsResponseSchema = type({
  'DataIntegrations?': type(DataIntegrationsListSchema).and(
    type('unknown').describe('The DataIntegrations associated with this account.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
}).configure({ ref: 'ListDataIntegrationsResponse' })

export type ListDataIntegrationsResponse = typeof ListDataIntegrationsResponseSchema.infer

export const EventBridgeRuleNameSchema = type('string')
  .and(/^[a-zA-Z0-9\/\._\-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'EventBridgeRuleName' })

export type EventBridgeRuleName = typeof EventBridgeRuleNameSchema.infer

export const ClientAssociationMetadataSchema = type({ '[string]': NonBlankStringSchema }).configure(
  { ref: 'ClientAssociationMetadata' },
)

export type ClientAssociationMetadata = typeof ClientAssociationMetadataSchema.infer

export const EventIntegrationAssociationSchema = type({
  'EventIntegrationAssociationArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the event integration association.',
    ),
  ),
  'EventIntegrationAssociationId?': type(UUIDSchema).and(
    type('unknown').describe('The identifier for the event integration association.'),
  ),
  'EventIntegrationName?': type(NameSchema).and(
    type('unknown').describe('The name of the event integration.'),
  ),
  'ClientId?': type(ClientIdSchema).and(
    type('unknown').describe(
      'The identifier for the client that is associated with the event integration.',
    ),
  ),
  'EventBridgeRuleName?': type(EventBridgeRuleNameSchema).and(
    type('unknown').describe('The name of the EventBridge rule.'),
  ),
  'ClientAssociationMetadata?': type(ClientAssociationMetadataSchema).and(
    type('unknown').describe('The metadata associated with the client.'),
  ),
})
  .describe('The event integration association.')
  .configure({ ref: 'EventIntegrationAssociation' })

export type EventIntegrationAssociation = typeof EventIntegrationAssociationSchema.infer

export const EventIntegrationAssociationsListSchema = type(
  type(EventIntegrationAssociationSchema).array(),
)
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'EventIntegrationAssociationsList' })

export type EventIntegrationAssociationsList = typeof EventIntegrationAssociationsListSchema.infer

export const ListEventIntegrationAssociationsResponseSchema = type({
  'EventIntegrationAssociations?': type(EventIntegrationAssociationsListSchema).and(
    type('unknown').describe('The event integration associations.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
}).configure({ ref: 'ListEventIntegrationAssociationsResponse' })

export type ListEventIntegrationAssociationsResponse =
  typeof ListEventIntegrationAssociationsResponseSchema.infer

export const EventIntegrationSchema = type({
  'EventIntegrationArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the event integration.'),
  ),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the event integration.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The event integration description.'),
  ),
  'EventFilter?': type(EventFilterSchema).and(
    type('unknown').describe('The event integration filter.'),
  ),
  'EventBridgeBus?': type(EventBridgeBusSchema).and(
    type('unknown').describe('The Amazon EventBridge bus for the event integration.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
})
  .describe('The event integration.')
  .configure({ ref: 'EventIntegration' })

export type EventIntegration = typeof EventIntegrationSchema.infer

export const EventIntegrationsListSchema = type(type(EventIntegrationSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'EventIntegrationsList' })

export type EventIntegrationsList = typeof EventIntegrationsListSchema.infer

export const ListEventIntegrationsResponseSchema = type({
  'EventIntegrations?': type(EventIntegrationsListSchema).and(
    type('unknown').describe('The event integrations.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
}).configure({ ref: 'ListEventIntegrationsResponse' })

export type ListEventIntegrationsResponse = typeof ListEventIntegrationsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(type('unknown').describe('Information about the tags.')),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const UpdateDataIntegrationResponseSchema = type({}).configure({
  ref: 'UpdateDataIntegrationResponse',
})

export type UpdateDataIntegrationResponse = typeof UpdateDataIntegrationResponseSchema.infer

export const UpdateEventIntegrationResponseSchema = type({}).configure({
  ref: 'UpdateEventIntegrationResponse',
})

export type UpdateEventIntegrationResponse = typeof UpdateEventIntegrationResponseSchema.infer

export const CreateDataIntegrationRequestSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('The name of the DataIntegration.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the DataIntegration.'),
  ),
  KmsKey: type(NonBlankStringSchema).and(
    type('unknown').describe('The KMS key for the DataIntegration.'),
  ),
  SourceURI: type(SourceURISchema).and(type('unknown').describe('The URI of the data source.')),
  ScheduleConfig: type(ScheduleConfigurationSchema).and(
    type('unknown').describe(
      'The name of the data and how often it should be pulled from the source.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
  'ClientToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
  'FileConfiguration?': type(FileConfigurationSchema).and(
    type('unknown').describe('The configuration for what files should be pulled from the source.'),
  ),
  'ObjectConfiguration?': type(ObjectConfigurationSchema).and(
    type('unknown').describe('The configuration for what data should be pulled from the source.'),
  ),
}).configure({ ref: 'CreateDataIntegrationRequest' })

export type CreateDataIntegrationRequest = typeof CreateDataIntegrationRequestSchema.infer

export const CreateEventIntegrationRequestSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('The name of the event integration.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the event integration.'),
  ),
  EventFilter: type(EventFilterSchema).and(type('unknown').describe('The event filter.')),
  EventBridgeBus: type(EventBridgeBusSchema).and(type('unknown').describe('The EventBridge bus.')),
  'ClientToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
}).configure({ ref: 'CreateEventIntegrationRequest' })

export type CreateEventIntegrationRequest = typeof CreateEventIntegrationRequestSchema.infer

export const IdentifierSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'Identifier' })

export type Identifier = typeof IdentifierSchema.infer

export const DeleteDataIntegrationRequestSchema = type({}).configure({
  ref: 'DeleteDataIntegrationRequest',
})

export type DeleteDataIntegrationRequest = typeof DeleteDataIntegrationRequestSchema.infer

export const DeleteEventIntegrationRequestSchema = type({}).configure({
  ref: 'DeleteEventIntegrationRequest',
})

export type DeleteEventIntegrationRequest = typeof DeleteEventIntegrationRequestSchema.infer

export const GetDataIntegrationRequestSchema = type({}).configure({
  ref: 'GetDataIntegrationRequest',
})

export type GetDataIntegrationRequest = typeof GetDataIntegrationRequestSchema.infer

export const GetEventIntegrationRequestSchema = type({}).configure({
  ref: 'GetEventIntegrationRequest',
})

export type GetEventIntegrationRequest = typeof GetEventIntegrationRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 50').configure({
  ref: 'MaxResults',
})

export type MaxResults = typeof MaxResultsSchema.infer

export const ListDataIntegrationAssociationsRequestSchema = type({}).configure({
  ref: 'ListDataIntegrationAssociationsRequest',
})

export type ListDataIntegrationAssociationsRequest =
  typeof ListDataIntegrationAssociationsRequestSchema.infer

export const ListDataIntegrationsRequestSchema = type({}).configure({
  ref: 'ListDataIntegrationsRequest',
})

export type ListDataIntegrationsRequest = typeof ListDataIntegrationsRequestSchema.infer

export const ListEventIntegrationAssociationsRequestSchema = type({}).configure({
  ref: 'ListEventIntegrationAssociationsRequest',
})

export type ListEventIntegrationAssociationsRequest =
  typeof ListEventIntegrationAssociationsRequestSchema.infer

export const ListEventIntegrationsRequestSchema = type({}).configure({
  ref: 'ListEventIntegrationsRequest',
})

export type ListEventIntegrationsRequest = typeof ListEventIntegrationsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array())
  .and(type('1 <= unknown[] <= 200'))
  .configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateDataIntegrationRequestSchema = type({
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the DataIntegration.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the DataIntegration.'),
  ),
}).configure({ ref: 'UpdateDataIntegrationRequest' })

export type UpdateDataIntegrationRequest = typeof UpdateDataIntegrationRequestSchema.infer

export const UpdateEventIntegrationRequestSchema = type({
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the event inegration.'),
  ),
}).configure({ ref: 'UpdateEventIntegrationRequest' })

export type UpdateEventIntegrationRequest = typeof UpdateEventIntegrationRequestSchema.infer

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
