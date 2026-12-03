import { t } from 'elysia'

export const ArnSchema = t.String({
  pattern:
    '^arn:aws:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$',
  minLength: 1,
  maxLength: 2048,
})

export const UUIDSchema = t.String({
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
})

export const NameSchema = t.String({
  pattern: '^[a-zA-Z0-9\\/\\._\\-]+$',
  minLength: 1,
  maxLength: 255,
})

export const DescriptionSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 1000 })

export const NonBlankStringSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 255 })

export const SourceURISchema = t.String({
  pattern:
    '^(\\w+\\:\\/\\/[\\w.-]+[\\w/!@#+=.-]+$)|(\\w+\\:\\/\\/[\\w.-]+[\\w/!@#+=.-]+[\\w/!@#+=.-]+[\\w/!@#+=.,-]+$)',
  minLength: 1,
  maxLength: 1000,
})

export const ObjectSchema = t.String({
  pattern: '^[a-zA-Z0-9\\/\\._\\-]+$',
  minLength: 1,
  maxLength: 255,
})

export const ScheduleConfigurationSchema = t.Object(
  {
    FirstExecutionFrom: t.Optional(t.Intersect([NonBlankStringSchema, t.Unknown()])),
    Object: t.Optional(t.Intersect([ObjectSchema, t.Unknown()])),
    ScheduleExpression: t.Intersect([NonBlankStringSchema, t.Unknown()]),
  },
  { description: 'The name of the data and how often it should be pulled from the source.' },
)

export const TagValueSchema = t.String({ maxLength: 256 })

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 200,
})

export const IdempotencyTokenSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 2048 })

export const NonBlankLongStringSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 200,
})

export const FolderListSchema = t.Array(NonBlankLongStringSchema, { minItems: 1, maxItems: 10 })

export const FieldsSchema = t.String({
  pattern: '^[a-zA-Z0-9\\/\\._\\-]+$',
  minLength: 1,
  maxLength: 255,
})

export const FieldsListSchema = t.Array(FieldsSchema, { minItems: 1, maxItems: 2048 })

export const FieldsMapSchema = t.Record(t.String(), FieldsListSchema)

export const FileConfigurationSchema = t.Object(
  {
    Folders: t.Intersect([FolderListSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FieldsMapSchema, t.Unknown()])),
  },
  { description: 'The configuration for what files should be pulled from the source.' },
)

export const ObjectConfigurationSchema = t.Record(t.String(), FieldsMapSchema, {
  description: 'The configuration for what data should be pulled from the source.',
})

export const CreateDataIntegrationResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  KmsKey: t.Optional(t.Intersect([NonBlankStringSchema, t.Unknown()])),
  SourceURI: t.Optional(t.Intersect([SourceURISchema, t.Unknown()])),
  ScheduleConfiguration: t.Optional(t.Intersect([ScheduleConfigurationSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  ClientToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
  FileConfiguration: t.Optional(t.Intersect([FileConfigurationSchema, t.Unknown()])),
  ObjectConfiguration: t.Optional(t.Intersect([ObjectConfigurationSchema, t.Unknown()])),
})

export const InternalServiceErrorSchema = t.Unknown()

export const ResourceQuotaExceededExceptionSchema = t.Unknown()

export const DuplicateResourceExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const InvalidRequestExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const CreateEventIntegrationResponseSchema = t.Object({
  EventIntegrationArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const SourceSchema = t.String({
  pattern: '^aws\\.partner\\/.*$',
  minLength: 1,
  maxLength: 256,
})

export const DeleteDataIntegrationResponseSchema = t.Object({})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const DeleteEventIntegrationResponseSchema = t.Object({})

export const GetDataIntegrationResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  KmsKey: t.Optional(t.Intersect([NonBlankStringSchema, t.Unknown()])),
  SourceURI: t.Optional(t.Intersect([SourceURISchema, t.Unknown()])),
  ScheduleConfiguration: t.Optional(t.Intersect([ScheduleConfigurationSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  FileConfiguration: t.Optional(t.Intersect([FileConfigurationSchema, t.Unknown()])),
  ObjectConfiguration: t.Optional(t.Intersect([ObjectConfigurationSchema, t.Unknown()])),
})

export const EventBridgeBusSchema = t.String({
  pattern: '^[a-zA-Z0-9\\/\\._\\-]+$',
  minLength: 1,
  maxLength: 255,
})

export const EventFilterSchema = t.Object(
  { Source: t.Intersect([SourceSchema, t.Unknown()]) },
  { description: 'The event filter.' },
)

export const GetEventIntegrationResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  EventIntegrationArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  EventBridgeBus: t.Optional(t.Intersect([EventBridgeBusSchema, t.Unknown()])),
  EventFilter: t.Optional(t.Intersect([EventFilterSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const ClientIdSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 255 })

export const DataIntegrationAssociationSummarySchema = t.Object(
  {
    DataIntegrationAssociationArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DataIntegrationArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ClientId: t.Optional(t.Intersect([ClientIdSchema, t.Unknown()])),
  },
  { description: 'Summary information about the DataIntegration association.' },
)

export const DataIntegrationAssociationsListSchema = t.Array(
  DataIntegrationAssociationSummarySchema,
  { minItems: 1, maxItems: 50 },
)

export const NextTokenSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 1000 })

export const ListDataIntegrationAssociationsResponseSchema = t.Object({
  DataIntegrationAssociations: t.Optional(
    t.Intersect([DataIntegrationAssociationsListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DataIntegrationSummarySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    SourceURI: t.Optional(t.Intersect([SourceURISchema, t.Unknown()])),
  },
  { description: 'Summary information about the DataIntegration.' },
)

export const DataIntegrationsListSchema = t.Array(DataIntegrationSummarySchema, {
  minItems: 1,
  maxItems: 50,
})

export const ListDataIntegrationsResponseSchema = t.Object({
  DataIntegrations: t.Optional(t.Intersect([DataIntegrationsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const EventBridgeRuleNameSchema = t.String({
  pattern: '^[a-zA-Z0-9\\/\\._\\-]+$',
  minLength: 1,
  maxLength: 2048,
})

export const ClientAssociationMetadataSchema = t.Record(t.String(), NonBlankStringSchema)

export const EventIntegrationAssociationSchema = t.Object(
  {
    EventIntegrationAssociationArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    EventIntegrationAssociationId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    EventIntegrationName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    ClientId: t.Optional(t.Intersect([ClientIdSchema, t.Unknown()])),
    EventBridgeRuleName: t.Optional(t.Intersect([EventBridgeRuleNameSchema, t.Unknown()])),
    ClientAssociationMetadata: t.Optional(
      t.Intersect([ClientAssociationMetadataSchema, t.Unknown()]),
    ),
  },
  { description: 'The event integration association.' },
)

export const EventIntegrationAssociationsListSchema = t.Array(EventIntegrationAssociationSchema, {
  minItems: 1,
  maxItems: 50,
})

export const ListEventIntegrationAssociationsResponseSchema = t.Object({
  EventIntegrationAssociations: t.Optional(
    t.Intersect([EventIntegrationAssociationsListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const EventIntegrationSchema = t.Object(
  {
    EventIntegrationArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    EventFilter: t.Optional(t.Intersect([EventFilterSchema, t.Unknown()])),
    EventBridgeBus: t.Optional(t.Intersect([EventBridgeBusSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'The event integration.' },
)

export const EventIntegrationsListSchema = t.Array(EventIntegrationSchema, {
  minItems: 1,
  maxItems: 50,
})

export const ListEventIntegrationsResponseSchema = t.Object({
  EventIntegrations: t.Optional(t.Intersect([EventIntegrationsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export const UpdateDataIntegrationResponseSchema = t.Object({})

export const UpdateEventIntegrationResponseSchema = t.Object({})

export const CreateDataIntegrationRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    KmsKey: t.Intersect([NonBlankStringSchema, t.Unknown()]),
    SourceURI: t.Intersect([SourceURISchema, t.Unknown()]),
    ScheduleConfig: t.Intersect([ScheduleConfigurationSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
    FileConfiguration: t.Optional(t.Intersect([FileConfigurationSchema, t.Unknown()])),
    ObjectConfiguration: t.Optional(t.Intersect([ObjectConfigurationSchema, t.Unknown()])),
  },
  { title: 'CreateDataIntegrationRequest' },
)

export const CreateEventIntegrationRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    EventFilter: t.Intersect([EventFilterSchema, t.Unknown()]),
    EventBridgeBus: t.Intersect([EventBridgeBusSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateEventIntegrationRequest' },
)

export const IdentifierSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 255 })

export const DeleteDataIntegrationRequestSchema = t.Object(
  {},
  { title: 'DeleteDataIntegrationRequest' },
)

export const DeleteEventIntegrationRequestSchema = t.Object(
  {},
  { title: 'DeleteEventIntegrationRequest' },
)

export const GetDataIntegrationRequestSchema = t.Object({}, { title: 'GetDataIntegrationRequest' })

export const GetEventIntegrationRequestSchema = t.Object(
  {},
  { title: 'GetEventIntegrationRequest' },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListDataIntegrationAssociationsRequestSchema = t.Object(
  {},
  { title: 'ListDataIntegrationAssociationsRequest' },
)

export const ListDataIntegrationsRequestSchema = t.Object(
  {},
  { title: 'ListDataIntegrationsRequest' },
)

export const ListEventIntegrationAssociationsRequestSchema = t.Object(
  {},
  { title: 'ListEventIntegrationAssociationsRequest' },
)

export const ListEventIntegrationsRequestSchema = t.Object(
  {},
  { title: 'ListEventIntegrationsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 200 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateDataIntegrationRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateDataIntegrationRequest' },
)

export const UpdateEventIntegrationRequestSchema = t.Object(
  { Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])) },
  { title: 'UpdateEventIntegrationRequest' },
)
