import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}$/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const UUIDSchema = v.pipe(
  v.string(),
  v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
)

export type UUID = v.InferOutput<typeof UUIDSchema>

export const NameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type Name = v.InferOutput<typeof NameSchema>

export const DescriptionSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const NonBlankStringSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type NonBlankString = v.InferOutput<typeof NonBlankStringSchema>

export const SourceURISchema = v.pipe(
  v.string(),
  v.regex(
    /^(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+$)|(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+[\w\/!@#+=.-]+[\w\/!@#+=.,-]+$)/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type SourceURI = v.InferOutput<typeof SourceURISchema>

export const ObjectSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type Object = v.InferOutput<typeof ObjectSchema>

export const ScheduleConfigurationSchema = v.pipe(
  v.object({
    FirstExecutionFrom: v.optional(
      v.intersect([
        NonBlankStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The start date for objects to import in the first flow run as an Unix/epoch timestamp in milliseconds or in ISO-8601 format.',
          ),
        ),
      ]),
    ),
    Object: v.optional(
      v.intersect([
        ObjectSchema,
        v.pipe(v.any(), v.description('The name of the object to pull from the data source.')),
      ]),
    ),
    ScheduleExpression: v.intersect([
      NonBlankStringSchema,
      v.pipe(v.any(), v.description('How often the data should be pulled from data source.')),
    ]),
  }),
  v.description('The name of the data and how often it should be pulled from the source.'),
)

export type ScheduleConfiguration = v.InferOutput<typeof ScheduleConfigurationSchema>

export const TagValueSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const IdempotencyTokenSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type IdempotencyToken = v.InferOutput<typeof IdempotencyTokenSchema>

export const NonBlankLongStringSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type NonBlankLongString = v.InferOutput<typeof NonBlankLongStringSchema>

export const FolderListSchema = v.pipe(
  v.array(NonBlankLongStringSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type FolderList = v.InferOutput<typeof FolderListSchema>

export const FieldsSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type Fields = v.InferOutput<typeof FieldsSchema>

export const FieldsListSchema = v.pipe(v.array(FieldsSchema), v.minLength(1), v.maxLength(2048))

export type FieldsList = v.InferOutput<typeof FieldsListSchema>

export const FieldsMapSchema = v.record(v.string(), FieldsListSchema)

export type FieldsMap = v.InferOutput<typeof FieldsMapSchema>

export const FileConfigurationSchema = v.pipe(
  v.object({
    Folders: v.intersect([
      FolderListSchema,
      v.pipe(
        v.any(),
        v.description('Identifiers for the source folders to pull all files from recursively.'),
      ),
    ]),
    Filters: v.optional(
      v.intersect([
        FieldsMapSchema,
        v.pipe(
          v.any(),
          v.description('Restrictions for what files should be pulled from the source.'),
        ),
      ]),
    ),
  }),
  v.description('The configuration for what files should be pulled from the source.'),
)

export type FileConfiguration = v.InferOutput<typeof FileConfigurationSchema>

export const ObjectConfigurationSchema = v.pipe(
  v.record(v.string(), FieldsMapSchema),
  v.description('The configuration for what data should be pulled from the source.'),
)

export type ObjectConfiguration = v.InferOutput<typeof ObjectConfigurationSchema>

export const CreateDataIntegrationResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The Amazon Resource Name (ARN)'))]),
    Id: v.intersect([UUIDSchema, v.pipe(v.any(), v.description('A unique identifier.'))]),
    Name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the DataIntegration.')),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the DataIntegration.')),
    ]),
    KmsKey: v.intersect([
      NonBlankStringSchema,
      v.pipe(v.any(), v.description('The KMS key for the DataIntegration.')),
    ]),
    SourceURI: v.intersect([
      SourceURISchema,
      v.pipe(v.any(), v.description('The URI of the data source.')),
    ]),
    ScheduleConfiguration: v.intersect([
      ScheduleConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The name of the data and how often it should be pulled from the source.'),
      ),
    ]),
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      ),
    ]),
    ClientToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        ),
      ),
    ]),
    FileConfiguration: v.intersect([
      FileConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The configuration for what files should be pulled from the source.'),
      ),
    ]),
    ObjectConfiguration: v.intersect([
      ObjectConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The configuration for what data should be pulled from the source.'),
      ),
    ]),
  }),
)

export type CreateDataIntegrationResponse = v.InferOutput<
  typeof CreateDataIntegrationResponseSchema
>

export const InternalServiceErrorSchema = v.any()

export type InternalServiceError = v.InferOutput<typeof InternalServiceErrorSchema>

export const ResourceQuotaExceededExceptionSchema = v.any()

export type ResourceQuotaExceededException = v.InferOutput<
  typeof ResourceQuotaExceededExceptionSchema
>

export const DuplicateResourceExceptionSchema = v.any()

export type DuplicateResourceException = v.InferOutput<typeof DuplicateResourceExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const CreateEventIntegrationResponseSchema = v.partial(
  v.object({
    EventIntegrationArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the event integration. ')),
    ]),
  }),
)

export type CreateEventIntegrationResponse = v.InferOutput<
  typeof CreateEventIntegrationResponseSchema
>

export const SourceSchema = v.pipe(
  v.string(),
  v.regex(/^aws\.partner\/.*$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const DeleteDataIntegrationResponseSchema = v.partial(v.object({}))

export type DeleteDataIntegrationResponse = v.InferOutput<
  typeof DeleteDataIntegrationResponseSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const DeleteEventIntegrationResponseSchema = v.partial(v.object({}))

export type DeleteEventIntegrationResponse = v.InferOutput<
  typeof DeleteEventIntegrationResponseSchema
>

export const GetDataIntegrationResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the DataIntegration.')),
    ]),
    Id: v.intersect([UUIDSchema, v.pipe(v.any(), v.description('A unique identifier.'))]),
    Name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the DataIntegration.')),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The KMS key for the DataIntegration.')),
    ]),
    KmsKey: v.intersect([
      NonBlankStringSchema,
      v.pipe(v.any(), v.description('The KMS key for the DataIntegration.')),
    ]),
    SourceURI: v.intersect([
      SourceURISchema,
      v.pipe(v.any(), v.description('The URI of the data source.')),
    ]),
    ScheduleConfiguration: v.intersect([
      ScheduleConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The name of the data and how often it should be pulled from the source.'),
      ),
    ]),
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      ),
    ]),
    FileConfiguration: v.intersect([
      FileConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The configuration for what files should be pulled from the source.'),
      ),
    ]),
    ObjectConfiguration: v.intersect([
      ObjectConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The configuration for what data should be pulled from the source.'),
      ),
    ]),
  }),
)

export type GetDataIntegrationResponse = v.InferOutput<typeof GetDataIntegrationResponseSchema>

export const EventBridgeBusSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type EventBridgeBus = v.InferOutput<typeof EventBridgeBusSchema>

export const EventFilterSchema = v.pipe(
  v.object({
    Source: v.intersect([
      SourceSchema,
      v.pipe(v.any(), v.description('The source of the events.')),
    ]),
  }),
  v.description('The event filter.'),
)

export type EventFilter = v.InferOutput<typeof EventFilterSchema>

export const GetEventIntegrationResponseSchema = v.partial(
  v.object({
    Name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the event integration. ')),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the event integration.')),
    ]),
    EventIntegrationArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the event integration.')),
    ]),
    EventBridgeBus: v.intersect([
      EventBridgeBusSchema,
      v.pipe(v.any(), v.description('The EventBridge bus.')),
    ]),
    EventFilter: v.intersect([
      EventFilterSchema,
      v.pipe(v.any(), v.description('The event filter.')),
    ]),
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      ),
    ]),
  }),
)

export type GetEventIntegrationResponse = v.InferOutput<typeof GetEventIntegrationResponseSchema>

export const ClientIdSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type ClientId = v.InferOutput<typeof ClientIdSchema>

export const DataIntegrationAssociationSummarySchema = v.pipe(
  v.partial(
    v.object({
      DataIntegrationAssociationArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the DataIntegration association.'),
        ),
      ]),
      DataIntegrationArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the DataIntegration.')),
      ]),
      ClientId: v.intersect([
        ClientIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the client that is associated with the DataIntegration association.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Summary information about the DataIntegration association.'),
)

export type DataIntegrationAssociationSummary = v.InferOutput<
  typeof DataIntegrationAssociationSummarySchema
>

export const DataIntegrationAssociationsListSchema = v.pipe(
  v.array(DataIntegrationAssociationSummarySchema),
  v.minLength(1),
  v.maxLength(50),
)

export type DataIntegrationAssociationsList = v.InferOutput<
  typeof DataIntegrationAssociationsListSchema
>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListDataIntegrationAssociationsResponseSchema = v.partial(
  v.object({
    DataIntegrationAssociations: v.intersect([
      DataIntegrationAssociationsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) and unique ID of the DataIntegration association.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are additional results, this is the token for the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListDataIntegrationAssociationsResponse = v.InferOutput<
  typeof ListDataIntegrationAssociationsResponseSchema
>

export const DataIntegrationSummarySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the DataIntegration.')),
      ]),
      Name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the DataIntegration.')),
      ]),
      SourceURI: v.intersect([
        SourceURISchema,
        v.pipe(v.any(), v.description('The URI of the data source.')),
      ]),
    }),
  ),
  v.description('Summary information about the DataIntegration.'),
)

export type DataIntegrationSummary = v.InferOutput<typeof DataIntegrationSummarySchema>

export const DataIntegrationsListSchema = v.pipe(
  v.array(DataIntegrationSummarySchema),
  v.minLength(1),
  v.maxLength(50),
)

export type DataIntegrationsList = v.InferOutput<typeof DataIntegrationsListSchema>

export const ListDataIntegrationsResponseSchema = v.partial(
  v.object({
    DataIntegrations: v.intersect([
      DataIntegrationsListSchema,
      v.pipe(v.any(), v.description('The DataIntegrations associated with this account.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are additional results, this is the token for the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListDataIntegrationsResponse = v.InferOutput<typeof ListDataIntegrationsResponseSchema>

export const EventBridgeRuleNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type EventBridgeRuleName = v.InferOutput<typeof EventBridgeRuleNameSchema>

export const ClientAssociationMetadataSchema = v.record(v.string(), NonBlankStringSchema)

export type ClientAssociationMetadata = v.InferOutput<typeof ClientAssociationMetadataSchema>

export const EventIntegrationAssociationSchema = v.pipe(
  v.partial(
    v.object({
      EventIntegrationAssociationArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for the event integration association.'),
        ),
      ]),
      EventIntegrationAssociationId: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description('The identifier for the event integration association.')),
      ]),
      EventIntegrationName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the event integration.')),
      ]),
      ClientId: v.intersect([
        ClientIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the client that is associated with the event integration.',
          ),
        ),
      ]),
      EventBridgeRuleName: v.intersect([
        EventBridgeRuleNameSchema,
        v.pipe(v.any(), v.description('The name of the EventBridge rule.')),
      ]),
      ClientAssociationMetadata: v.intersect([
        ClientAssociationMetadataSchema,
        v.pipe(v.any(), v.description('The metadata associated with the client.')),
      ]),
    }),
  ),
  v.description('The event integration association.'),
)

export type EventIntegrationAssociation = v.InferOutput<typeof EventIntegrationAssociationSchema>

export const EventIntegrationAssociationsListSchema = v.pipe(
  v.array(EventIntegrationAssociationSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type EventIntegrationAssociationsList = v.InferOutput<
  typeof EventIntegrationAssociationsListSchema
>

export const ListEventIntegrationAssociationsResponseSchema = v.partial(
  v.object({
    EventIntegrationAssociations: v.intersect([
      EventIntegrationAssociationsListSchema,
      v.pipe(v.any(), v.description('The event integration associations.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are additional results, this is the token for the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListEventIntegrationAssociationsResponse = v.InferOutput<
  typeof ListEventIntegrationAssociationsResponseSchema
>

export const EventIntegrationSchema = v.pipe(
  v.partial(
    v.object({
      EventIntegrationArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the event integration.')),
      ]),
      Name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the event integration.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The event integration description.')),
      ]),
      EventFilter: v.intersect([
        EventFilterSchema,
        v.pipe(v.any(), v.description('The event integration filter.')),
      ]),
      EventBridgeBus: v.intersect([
        EventBridgeBusSchema,
        v.pipe(v.any(), v.description('The Amazon EventBridge bus for the event integration.')),
      ]),
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The event integration.'),
)

export type EventIntegration = v.InferOutput<typeof EventIntegrationSchema>

export const EventIntegrationsListSchema = v.pipe(
  v.array(EventIntegrationSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type EventIntegrationsList = v.InferOutput<typeof EventIntegrationsListSchema>

export const ListEventIntegrationsResponseSchema = v.partial(
  v.object({
    EventIntegrations: v.intersect([
      EventIntegrationsListSchema,
      v.pipe(v.any(), v.description('The event integrations.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are additional results, this is the token for the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListEventIntegrationsResponse = v.InferOutput<
  typeof ListEventIntegrationsResponseSchema
>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Information about the tags.')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateDataIntegrationResponseSchema = v.partial(v.object({}))

export type UpdateDataIntegrationResponse = v.InferOutput<
  typeof UpdateDataIntegrationResponseSchema
>

export const UpdateEventIntegrationResponseSchema = v.partial(v.object({}))

export type UpdateEventIntegrationResponse = v.InferOutput<
  typeof UpdateEventIntegrationResponseSchema
>

export const CreateDataIntegrationRequestSchema = v.object({
  Name: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The name of the DataIntegration.')),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the DataIntegration.')),
    ]),
  ),
  KmsKey: v.intersect([
    NonBlankStringSchema,
    v.pipe(v.any(), v.description('The KMS key for the DataIntegration.')),
  ]),
  SourceURI: v.intersect([
    SourceURISchema,
    v.pipe(v.any(), v.description('The URI of the data source.')),
  ]),
  ScheduleConfig: v.intersect([
    ScheduleConfigurationSchema,
    v.pipe(
      v.any(),
      v.description('The name of the data and how often it should be pulled from the source.'),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      ),
    ]),
  ),
  ClientToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        ),
      ),
    ]),
  ),
  FileConfiguration: v.optional(
    v.intersect([
      FileConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The configuration for what files should be pulled from the source.'),
      ),
    ]),
  ),
  ObjectConfiguration: v.optional(
    v.intersect([
      ObjectConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The configuration for what data should be pulled from the source.'),
      ),
    ]),
  ),
})

export type CreateDataIntegrationRequest = v.InferOutput<typeof CreateDataIntegrationRequestSchema>

export const CreateEventIntegrationRequestSchema = v.object({
  Name: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The name of the event integration.')),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the event integration.')),
    ]),
  ),
  EventFilter: v.intersect([
    EventFilterSchema,
    v.pipe(v.any(), v.description('The event filter.')),
  ]),
  EventBridgeBus: v.intersect([
    EventBridgeBusSchema,
    v.pipe(v.any(), v.description('The EventBridge bus.')),
  ]),
  ClientToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      ),
    ]),
  ),
})

export type CreateEventIntegrationRequest = v.InferOutput<
  typeof CreateEventIntegrationRequestSchema
>

export const IdentifierSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type Identifier = v.InferOutput<typeof IdentifierSchema>

export const DeleteDataIntegrationRequestSchema = v.partial(v.object({}))

export type DeleteDataIntegrationRequest = v.InferOutput<typeof DeleteDataIntegrationRequestSchema>

export const DeleteEventIntegrationRequestSchema = v.partial(v.object({}))

export type DeleteEventIntegrationRequest = v.InferOutput<
  typeof DeleteEventIntegrationRequestSchema
>

export const GetDataIntegrationRequestSchema = v.partial(v.object({}))

export type GetDataIntegrationRequest = v.InferOutput<typeof GetDataIntegrationRequestSchema>

export const GetEventIntegrationRequestSchema = v.partial(v.object({}))

export type GetEventIntegrationRequest = v.InferOutput<typeof GetEventIntegrationRequestSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListDataIntegrationAssociationsRequestSchema = v.partial(v.object({}))

export type ListDataIntegrationAssociationsRequest = v.InferOutput<
  typeof ListDataIntegrationAssociationsRequestSchema
>

export const ListDataIntegrationsRequestSchema = v.partial(v.object({}))

export type ListDataIntegrationsRequest = v.InferOutput<typeof ListDataIntegrationsRequestSchema>

export const ListEventIntegrationAssociationsRequestSchema = v.partial(v.object({}))

export type ListEventIntegrationAssociationsRequest = v.InferOutput<
  typeof ListEventIntegrationAssociationsRequestSchema
>

export const ListEventIntegrationsRequestSchema = v.partial(v.object({}))

export type ListEventIntegrationsRequest = v.InferOutput<typeof ListEventIntegrationsRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagMapSchema,
    v.pipe(
      v.any(),
      v.description(
        'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDataIntegrationRequestSchema = v.partial(
  v.object({
    Name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the DataIntegration.')),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the DataIntegration.')),
    ]),
  }),
)

export type UpdateDataIntegrationRequest = v.InferOutput<typeof UpdateDataIntegrationRequestSchema>

export const UpdateEventIntegrationRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the event inegration.')),
    ]),
  }),
)

export type UpdateEventIntegrationRequest = v.InferOutput<
  typeof UpdateEventIntegrationRequestSchema
>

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

export const getDataIntegrationsHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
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
  response: ListDataIntegrationsResponseSchema,
})

export const postDataIntegrationsHandler = defineHandler({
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
    Name: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      v.description('The name of the DataIntegration.'),
    ),
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
        v.description('A description of the DataIntegration.'),
      ),
    ),
    KmsKey: v.pipe(
      v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The KMS key for the DataIntegration.'),
    ),
    SourceURI: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+$)|(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+[\w\/!@#+=.-]+[\w\/!@#+=.,-]+$)/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(1000),
      ),
      v.description('The URI of the data source.'),
    ),
    ScheduleConfig: v.pipe(
      v.partial(
        v.object({
          FirstExecutionFrom: v.intersect([
            NonBlankStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The start date for objects to import in the first flow run as an Unix/epoch timestamp in milliseconds or in ISO-8601 format.',
              ),
            ),
          ]),
          Object: v.intersect([
            ObjectSchema,
            v.pipe(v.any(), v.description('The name of the object to pull from the data source.')),
          ]),
          ScheduleExpression: v.intersect([
            NonBlankStringSchema,
            v.pipe(v.any(), v.description('How often the data should be pulled from data source.')),
          ]),
        }),
      ),
      v.description('The name of the data and how often it should be pulled from the source.'),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      ),
    ),
    ClientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(2048)),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        ),
      ),
    ),
    FileConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Folders: v.intersect([
              FolderListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Identifiers for the source folders to pull all files from recursively.',
                ),
              ),
            ]),
            Filters: v.intersect([
              FieldsMapSchema,
              v.pipe(
                v.any(),
                v.description('Restrictions for what files should be pulled from the source.'),
              ),
            ]),
          }),
        ),
        v.description('The configuration for what files should be pulled from the source.'),
      ),
    ),
    ObjectConfiguration: v.optional(
      v.pipe(
        v.record(v.string(), FieldsMapSchema),
        v.description('The configuration for what data should be pulled from the source.'),
      ),
    ),
  }),
  response: CreateDataIntegrationResponseSchema,
})

export const getDataIntegrationsIdentifierHandler = defineHandler({
  param: v.object({
    Identifier: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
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
  response: GetDataIntegrationResponseSchema,
})

export const deleteDataIntegrationsIdentifierHandler = defineHandler({
  param: v.object({
    Identifier: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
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
  response: DeleteDataIntegrationResponseSchema,
})

export const patchDataIntegrationsIdentifierHandler = defineHandler({
  param: v.object({
    Identifier: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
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
  json: v.partial(
    v.object({
      Name: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description('The name of the DataIntegration.'),
      ),
      Description: v.pipe(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
        v.description('A description of the DataIntegration.'),
      ),
    }),
  ),
  response: UpdateDataIntegrationResponseSchema,
})

export const getDataIntegrationsIdentifierAssociationsHandler = defineHandler({
  param: v.object({
    Identifier: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  query: v.partial(
    v.object({
      nextToken: v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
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
  response: ListDataIntegrationAssociationsResponseSchema,
})

export const getEventIntegrationsHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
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
  response: ListEventIntegrationsResponseSchema,
})

export const postEventIntegrationsHandler = defineHandler({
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
    Name: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      v.description('The name of the event integration.'),
    ),
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
        v.description('The description of the event integration.'),
      ),
    ),
    EventFilter: v.pipe(
      v.partial(
        v.object({
          Source: v.intersect([
            SourceSchema,
            v.pipe(v.any(), v.description('The source of the events.')),
          ]),
        }),
      ),
      v.description('The event filter.'),
    ),
    EventBridgeBus: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      v.description('The EventBridge bus.'),
    ),
    ClientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(2048)),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      ),
    ),
  }),
  response: CreateEventIntegrationResponseSchema,
})

export const getEventIntegrationsNameHandler = defineHandler({
  param: v.object({
    Name: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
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
  response: GetEventIntegrationResponseSchema,
})

export const deleteEventIntegrationsNameHandler = defineHandler({
  param: v.object({
    Name: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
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
  response: DeleteEventIntegrationResponseSchema,
})

export const patchEventIntegrationsNameHandler = defineHandler({
  param: v.object({
    Name: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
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
  json: v.partial(
    v.object({
      Description: v.pipe(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
        v.description('The description of the event inegration.'),
      ),
    }),
  ),
  response: UpdateEventIntegrationResponseSchema,
})

export const getEventIntegrationsNameAssociationsHandler = defineHandler({
  param: v.object({
    Name: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
  }),
  query: v.partial(
    v.object({
      nextToken: v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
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
  response: ListEventIntegrationAssociationsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}$/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(2048),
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
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}$/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(2048),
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
  json: v.object({
    tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description(
        'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      ),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}$/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(2048),
    ),
  }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
      v.minLength(1),
      v.maxLength(200),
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
  response: UntagResourceResponseSchema,
})
