import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ArnSchema = z
  .string()
  .regex(
    /^arn:aws:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}$/,
  )
  .min(1)
  .max(2048)

export type Arn = z.infer<typeof ArnSchema>

export const UUIDSchema = z
  .string()
  .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)

export type UUID = z.infer<typeof UUIDSchema>

export const NameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\/\._\-]+$/)
  .min(1)
  .max(255)

export type Name = z.infer<typeof NameSchema>

export const DescriptionSchema = z.string().regex(/.*/).min(1).max(1000)

export type Description = z.infer<typeof DescriptionSchema>

export const NonBlankStringSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(255)

export type NonBlankString = z.infer<typeof NonBlankStringSchema>

export const SourceURISchema = z
  .string()
  .regex(
    /^(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+$)|(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+[\w\/!@#+=.-]+[\w\/!@#+=.,-]+$)/,
  )
  .min(1)
  .max(1000)

export type SourceURI = z.infer<typeof SourceURISchema>

export const ObjectSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\/\._\-]+$/)
  .min(1)
  .max(255)

export type Object = z.infer<typeof ObjectSchema>

export const ScheduleConfigurationSchema = z
  .object({
    FirstExecutionFrom: z
      .intersection(
        NonBlankStringSchema,
        z
          .any()
          .meta({
            description:
              'The start date for objects to import in the first flow run as an Unix/epoch timestamp in milliseconds or in ISO-8601 format.',
          }),
      )
      .exactOptional(),
    Object: z
      .intersection(
        ObjectSchema,
        z.any().meta({ description: 'The name of the object to pull from the data source.' }),
      )
      .exactOptional(),
    ScheduleExpression: z.intersection(
      NonBlankStringSchema,
      z.any().meta({ description: 'How often the data should be pulled from data source.' }),
    ),
  })
  .meta({ description: 'The name of the data and how often it should be pulled from the source.' })

export type ScheduleConfiguration = z.infer<typeof ScheduleConfigurationSchema>

export const TagValueSchema = z.string().max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const IdempotencyTokenSchema = z.string().regex(/.*/).min(1).max(2048)

export type IdempotencyToken = z.infer<typeof IdempotencyTokenSchema>

export const NonBlankLongStringSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(200)

export type NonBlankLongString = z.infer<typeof NonBlankLongStringSchema>

export const FolderListSchema = z.array(NonBlankLongStringSchema).min(1).max(10)

export type FolderList = z.infer<typeof FolderListSchema>

export const FieldsSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\/\._\-]+$/)
  .min(1)
  .max(255)

export type Fields = z.infer<typeof FieldsSchema>

export const FieldsListSchema = z.array(FieldsSchema).min(1).max(2048)

export type FieldsList = z.infer<typeof FieldsListSchema>

export const FieldsMapSchema = z.record(z.string(), FieldsListSchema)

export type FieldsMap = z.infer<typeof FieldsMapSchema>

export const FileConfigurationSchema = z
  .object({
    Folders: z.intersection(
      FolderListSchema,
      z
        .any()
        .meta({
          description: 'Identifiers for the source folders to pull all files from recursively.',
        }),
    ),
    Filters: z
      .intersection(
        FieldsMapSchema,
        z
          .any()
          .meta({ description: 'Restrictions for what files should be pulled from the source.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration for what files should be pulled from the source.' })

export type FileConfiguration = z.infer<typeof FileConfigurationSchema>

export const ObjectConfigurationSchema = z
  .record(z.string(), FieldsMapSchema)
  .meta({ description: 'The configuration for what data should be pulled from the source.' })

export type ObjectConfiguration = z.infer<typeof ObjectConfigurationSchema>

export const CreateDataIntegrationResponseSchema = z.object({
  Arn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The Amazon Resource Name (ARN)' }))
    .exactOptional(),
  Id: z
    .intersection(UUIDSchema, z.any().meta({ description: 'A unique identifier.' }))
    .exactOptional(),
  Name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the DataIntegration.' }))
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the DataIntegration.' }),
    )
    .exactOptional(),
  KmsKey: z
    .intersection(
      NonBlankStringSchema,
      z.any().meta({ description: 'The KMS key for the DataIntegration.' }),
    )
    .exactOptional(),
  SourceURI: z
    .intersection(SourceURISchema, z.any().meta({ description: 'The URI of the data source.' }))
    .exactOptional(),
  ScheduleConfiguration: z
    .intersection(
      ScheduleConfigurationSchema,
      z
        .any()
        .meta({
          description: 'The name of the data and how often it should be pulled from the source.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
    )
    .exactOptional(),
  FileConfiguration: z
    .intersection(
      FileConfigurationSchema,
      z
        .any()
        .meta({
          description: 'The configuration for what files should be pulled from the source.',
        }),
    )
    .exactOptional(),
  ObjectConfiguration: z
    .intersection(
      ObjectConfigurationSchema,
      z
        .any()
        .meta({ description: 'The configuration for what data should be pulled from the source.' }),
    )
    .exactOptional(),
})

export type CreateDataIntegrationResponse = z.infer<typeof CreateDataIntegrationResponseSchema>

export const InternalServiceErrorSchema = z.any()

export type InternalServiceError = z.infer<typeof InternalServiceErrorSchema>

export const ResourceQuotaExceededExceptionSchema = z.any()

export type ResourceQuotaExceededException = z.infer<typeof ResourceQuotaExceededExceptionSchema>

export const DuplicateResourceExceptionSchema = z.any()

export type DuplicateResourceException = z.infer<typeof DuplicateResourceExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const CreateEventIntegrationResponseSchema = z.object({
  EventIntegrationArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the event integration. ' }),
    )
    .exactOptional(),
})

export type CreateEventIntegrationResponse = z.infer<typeof CreateEventIntegrationResponseSchema>

export const SourceSchema = z
  .string()
  .regex(/^aws\.partner\/.*$/)
  .min(1)
  .max(256)

export type Source = z.infer<typeof SourceSchema>

export const DeleteDataIntegrationResponseSchema = z.object({})

export type DeleteDataIntegrationResponse = z.infer<typeof DeleteDataIntegrationResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const DeleteEventIntegrationResponseSchema = z.object({})

export type DeleteEventIntegrationResponse = z.infer<typeof DeleteEventIntegrationResponseSchema>

export const GetDataIntegrationResponseSchema = z.object({
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the DataIntegration.' }),
    )
    .exactOptional(),
  Id: z
    .intersection(UUIDSchema, z.any().meta({ description: 'A unique identifier.' }))
    .exactOptional(),
  Name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the DataIntegration.' }))
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The KMS key for the DataIntegration.' }),
    )
    .exactOptional(),
  KmsKey: z
    .intersection(
      NonBlankStringSchema,
      z.any().meta({ description: 'The KMS key for the DataIntegration.' }),
    )
    .exactOptional(),
  SourceURI: z
    .intersection(SourceURISchema, z.any().meta({ description: 'The URI of the data source.' }))
    .exactOptional(),
  ScheduleConfiguration: z
    .intersection(
      ScheduleConfigurationSchema,
      z
        .any()
        .meta({
          description: 'The name of the data and how often it should be pulled from the source.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
    )
    .exactOptional(),
  FileConfiguration: z
    .intersection(
      FileConfigurationSchema,
      z
        .any()
        .meta({
          description: 'The configuration for what files should be pulled from the source.',
        }),
    )
    .exactOptional(),
  ObjectConfiguration: z
    .intersection(
      ObjectConfigurationSchema,
      z
        .any()
        .meta({ description: 'The configuration for what data should be pulled from the source.' }),
    )
    .exactOptional(),
})

export type GetDataIntegrationResponse = z.infer<typeof GetDataIntegrationResponseSchema>

export const EventBridgeBusSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\/\._\-]+$/)
  .min(1)
  .max(255)

export type EventBridgeBus = z.infer<typeof EventBridgeBusSchema>

export const EventFilterSchema = z
  .object({
    Source: z.intersection(
      SourceSchema,
      z.any().meta({ description: 'The source of the events.' }),
    ),
  })
  .meta({ description: 'The event filter.' })

export type EventFilter = z.infer<typeof EventFilterSchema>

export const GetEventIntegrationResponseSchema = z.object({
  Name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the event integration. ' }))
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the event integration.' }),
    )
    .exactOptional(),
  EventIntegrationArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the event integration.' }),
    )
    .exactOptional(),
  EventBridgeBus: z
    .intersection(EventBridgeBusSchema, z.any().meta({ description: 'The EventBridge bus.' }))
    .exactOptional(),
  EventFilter: z
    .intersection(EventFilterSchema, z.any().meta({ description: 'The event filter.' }))
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
    )
    .exactOptional(),
})

export type GetEventIntegrationResponse = z.infer<typeof GetEventIntegrationResponseSchema>

export const ClientIdSchema = z.string().regex(/.*/).min(1).max(255)

export type ClientId = z.infer<typeof ClientIdSchema>

export const DataIntegrationAssociationSummarySchema = z
  .object({
    DataIntegrationAssociationArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the DataIntegration association.',
          }),
      )
      .exactOptional(),
    DataIntegrationArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the DataIntegration.' }),
      )
      .exactOptional(),
    ClientId: z
      .intersection(
        ClientIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the client that is associated with the DataIntegration association.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about the DataIntegration association.' })

export type DataIntegrationAssociationSummary = z.infer<
  typeof DataIntegrationAssociationSummarySchema
>

export const DataIntegrationAssociationsListSchema = z
  .array(DataIntegrationAssociationSummarySchema)
  .min(1)
  .max(50)

export type DataIntegrationAssociationsList = z.infer<typeof DataIntegrationAssociationsListSchema>

export const NextTokenSchema = z.string().regex(/.*/).min(1).max(1000)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListDataIntegrationAssociationsResponseSchema = z.object({
  DataIntegrationAssociations: z
    .intersection(
      DataIntegrationAssociationsListSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) and unique ID of the DataIntegration association.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListDataIntegrationAssociationsResponse = z.infer<
  typeof ListDataIntegrationAssociationsResponseSchema
>

export const DataIntegrationSummarySchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the DataIntegration.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the DataIntegration.' }))
      .exactOptional(),
    SourceURI: z
      .intersection(SourceURISchema, z.any().meta({ description: 'The URI of the data source.' }))
      .exactOptional(),
  })
  .meta({ description: 'Summary information about the DataIntegration.' })

export type DataIntegrationSummary = z.infer<typeof DataIntegrationSummarySchema>

export const DataIntegrationsListSchema = z.array(DataIntegrationSummarySchema).min(1).max(50)

export type DataIntegrationsList = z.infer<typeof DataIntegrationsListSchema>

export const ListDataIntegrationsResponseSchema = z.object({
  DataIntegrations: z
    .intersection(
      DataIntegrationsListSchema,
      z.any().meta({ description: 'The DataIntegrations associated with this account.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListDataIntegrationsResponse = z.infer<typeof ListDataIntegrationsResponseSchema>

export const EventBridgeRuleNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\/\._\-]+$/)
  .min(1)
  .max(2048)

export type EventBridgeRuleName = z.infer<typeof EventBridgeRuleNameSchema>

export const ClientAssociationMetadataSchema = z.record(z.string(), NonBlankStringSchema)

export type ClientAssociationMetadata = z.infer<typeof ClientAssociationMetadataSchema>

export const EventIntegrationAssociationSchema = z
  .object({
    EventIntegrationAssociationArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) for the event integration association.',
          }),
      )
      .exactOptional(),
    EventIntegrationAssociationId: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: 'The identifier for the event integration association.' }),
      )
      .exactOptional(),
    EventIntegrationName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the event integration.' }))
      .exactOptional(),
    ClientId: z
      .intersection(
        ClientIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the client that is associated with the event integration.',
          }),
      )
      .exactOptional(),
    EventBridgeRuleName: z
      .intersection(
        EventBridgeRuleNameSchema,
        z.any().meta({ description: 'The name of the EventBridge rule.' }),
      )
      .exactOptional(),
    ClientAssociationMetadata: z
      .intersection(
        ClientAssociationMetadataSchema,
        z.any().meta({ description: 'The metadata associated with the client.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The event integration association.' })

export type EventIntegrationAssociation = z.infer<typeof EventIntegrationAssociationSchema>

export const EventIntegrationAssociationsListSchema = z
  .array(EventIntegrationAssociationSchema)
  .min(1)
  .max(50)

export type EventIntegrationAssociationsList = z.infer<
  typeof EventIntegrationAssociationsListSchema
>

export const ListEventIntegrationAssociationsResponseSchema = z.object({
  EventIntegrationAssociations: z
    .intersection(
      EventIntegrationAssociationsListSchema,
      z.any().meta({ description: 'The event integration associations.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListEventIntegrationAssociationsResponse = z.infer<
  typeof ListEventIntegrationAssociationsResponseSchema
>

export const EventIntegrationSchema = z
  .object({
    EventIntegrationArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the event integration.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the event integration.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The event integration description.' }),
      )
      .exactOptional(),
    EventFilter: z
      .intersection(
        EventFilterSchema,
        z.any().meta({ description: 'The event integration filter.' }),
      )
      .exactOptional(),
    EventBridgeBus: z
      .intersection(
        EventBridgeBusSchema,
        z.any().meta({ description: 'The Amazon EventBridge bus for the event integration.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The event integration.' })

export type EventIntegration = z.infer<typeof EventIntegrationSchema>

export const EventIntegrationsListSchema = z.array(EventIntegrationSchema).min(1).max(50)

export type EventIntegrationsList = z.infer<typeof EventIntegrationsListSchema>

export const ListEventIntegrationsResponseSchema = z.object({
  EventIntegrations: z
    .intersection(
      EventIntegrationsListSchema,
      z.any().meta({ description: 'The event integrations.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListEventIntegrationsResponse = z.infer<typeof ListEventIntegrationsResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(TagMapSchema, z.any().meta({ description: 'Information about the tags.' }))
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateDataIntegrationResponseSchema = z.object({})

export type UpdateDataIntegrationResponse = z.infer<typeof UpdateDataIntegrationResponseSchema>

export const UpdateEventIntegrationResponseSchema = z.object({})

export type UpdateEventIntegrationResponse = z.infer<typeof UpdateEventIntegrationResponseSchema>

export const CreateDataIntegrationRequestSchema = z.object({
  Name: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name of the DataIntegration.' }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the DataIntegration.' }),
    )
    .exactOptional(),
  KmsKey: z.intersection(
    NonBlankStringSchema,
    z.any().meta({ description: 'The KMS key for the DataIntegration.' }),
  ),
  SourceURI: z.intersection(
    SourceURISchema,
    z.any().meta({ description: 'The URI of the data source.' }),
  ),
  ScheduleConfig: z.intersection(
    ScheduleConfigurationSchema,
    z
      .any()
      .meta({
        description: 'The name of the data and how often it should be pulled from the source.',
      }),
  ),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
    )
    .exactOptional(),
  FileConfiguration: z
    .intersection(
      FileConfigurationSchema,
      z
        .any()
        .meta({
          description: 'The configuration for what files should be pulled from the source.',
        }),
    )
    .exactOptional(),
  ObjectConfiguration: z
    .intersection(
      ObjectConfigurationSchema,
      z
        .any()
        .meta({ description: 'The configuration for what data should be pulled from the source.' }),
    )
    .exactOptional(),
})

export type CreateDataIntegrationRequest = z.infer<typeof CreateDataIntegrationRequestSchema>

export const CreateEventIntegrationRequestSchema = z.object({
  Name: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name of the event integration.' }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the event integration.' }),
    )
    .exactOptional(),
  EventFilter: z.intersection(
    EventFilterSchema,
    z.any().meta({ description: 'The event filter.' }),
  ),
  EventBridgeBus: z.intersection(
    EventBridgeBusSchema,
    z.any().meta({ description: 'The EventBridge bus.' }),
  ),
  ClientToken: z
    .intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
    )
    .exactOptional(),
})

export type CreateEventIntegrationRequest = z.infer<typeof CreateEventIntegrationRequestSchema>

export const IdentifierSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(255)

export type Identifier = z.infer<typeof IdentifierSchema>

export const DeleteDataIntegrationRequestSchema = z.object({})

export type DeleteDataIntegrationRequest = z.infer<typeof DeleteDataIntegrationRequestSchema>

export const DeleteEventIntegrationRequestSchema = z.object({})

export type DeleteEventIntegrationRequest = z.infer<typeof DeleteEventIntegrationRequestSchema>

export const GetDataIntegrationRequestSchema = z.object({})

export type GetDataIntegrationRequest = z.infer<typeof GetDataIntegrationRequestSchema>

export const GetEventIntegrationRequestSchema = z.object({})

export type GetEventIntegrationRequest = z.infer<typeof GetEventIntegrationRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(50)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListDataIntegrationAssociationsRequestSchema = z.object({})

export type ListDataIntegrationAssociationsRequest = z.infer<
  typeof ListDataIntegrationAssociationsRequestSchema
>

export const ListDataIntegrationsRequestSchema = z.object({})

export type ListDataIntegrationsRequest = z.infer<typeof ListDataIntegrationsRequestSchema>

export const ListEventIntegrationAssociationsRequestSchema = z.object({})

export type ListEventIntegrationAssociationsRequest = z.infer<
  typeof ListEventIntegrationAssociationsRequestSchema
>

export const ListEventIntegrationsRequestSchema = z.object({})

export type ListEventIntegrationsRequest = z.infer<typeof ListEventIntegrationsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagMapSchema,
    z
      .any()
      .meta({
        description:
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateDataIntegrationRequestSchema = z.object({
  Name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the DataIntegration.' }))
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the DataIntegration.' }),
    )
    .exactOptional(),
})

export type UpdateDataIntegrationRequest = z.infer<typeof UpdateDataIntegrationRequestSchema>

export const UpdateEventIntegrationRequestSchema = z.object({
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the event inegration.' }),
    )
    .exactOptional(),
})

export type UpdateEventIntegrationRequest = z.infer<typeof UpdateEventIntegrationRequestSchema>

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

export const getDataIntegrationsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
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
  response: ListDataIntegrationsResponseSchema,
})

export const postDataIntegrationsHandler = defineHandler({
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
    Name: z
      .string()
      .regex(/^[a-zA-Z0-9\/\._\-]+$/)
      .min(1)
      .max(255)
      .meta({ description: 'The name of the DataIntegration.' }),
    Description: z
      .string()
      .regex(/.*/)
      .min(1)
      .max(1000)
      .meta({ description: 'A description of the DataIntegration.' })
      .exactOptional(),
    KmsKey: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(255)
      .meta({ description: 'The KMS key for the DataIntegration.' }),
    SourceURI: z
      .string()
      .regex(
        /^(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+$)|(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+[\w\/!@#+=.-]+[\w\/!@#+=.,-]+$)/,
      )
      .min(1)
      .max(1000)
      .meta({ description: 'The URI of the data source.' }),
    ScheduleConfig: z
      .object({
        FirstExecutionFrom: z
          .intersection(
            NonBlankStringSchema,
            z
              .any()
              .meta({
                description:
                  'The start date for objects to import in the first flow run as an Unix/epoch timestamp in milliseconds or in ISO-8601 format.',
              }),
          )
          .exactOptional(),
        Object: z
          .intersection(
            ObjectSchema,
            z.any().meta({ description: 'The name of the object to pull from the data source.' }),
          )
          .exactOptional(),
        ScheduleExpression: z
          .intersection(
            NonBlankStringSchema,
            z.any().meta({ description: 'How often the data should be pulled from data source.' }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'The name of the data and how often it should be pulled from the source.',
      }),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      })
      .exactOptional(),
    ClientToken: z
      .string()
      .regex(/.*/)
      .min(1)
      .max(2048)
      .meta({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
      })
      .exactOptional(),
    FileConfiguration: z
      .object({
        Folders: z
          .intersection(
            FolderListSchema,
            z
              .any()
              .meta({
                description:
                  'Identifiers for the source folders to pull all files from recursively.',
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            FieldsMapSchema,
            z
              .any()
              .meta({
                description: 'Restrictions for what files should be pulled from the source.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The configuration for what files should be pulled from the source.' })
      .exactOptional(),
    ObjectConfiguration: z
      .record(z.string(), FieldsMapSchema)
      .meta({ description: 'The configuration for what data should be pulled from the source.' })
      .exactOptional(),
  }),
  response: CreateDataIntegrationResponseSchema,
})

export const getDataIntegrationsIdentifierHandler = defineHandler({
  param: z.object({
    Identifier: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(255),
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
  response: GetDataIntegrationResponseSchema,
})

export const deleteDataIntegrationsIdentifierHandler = defineHandler({
  param: z.object({
    Identifier: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(255),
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
  response: DeleteDataIntegrationResponseSchema,
})

export const patchDataIntegrationsIdentifierHandler = defineHandler({
  param: z.object({
    Identifier: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(255),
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
  json: z.object({
    Name: z
      .string()
      .regex(/^[a-zA-Z0-9\/\._\-]+$/)
      .min(1)
      .max(255)
      .meta({ description: 'The name of the DataIntegration.' })
      .exactOptional(),
    Description: z
      .string()
      .regex(/.*/)
      .min(1)
      .max(1000)
      .meta({ description: 'A description of the DataIntegration.' })
      .exactOptional(),
  }),
  response: UpdateDataIntegrationResponseSchema,
})

export const getDataIntegrationsIdentifierAssociationsHandler = defineHandler({
  param: z.object({
    Identifier: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(255),
  }),
  query: z.object({
    nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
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
  response: ListDataIntegrationAssociationsResponseSchema,
})

export const getEventIntegrationsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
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
  response: ListEventIntegrationsResponseSchema,
})

export const postEventIntegrationsHandler = defineHandler({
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
    Name: z
      .string()
      .regex(/^[a-zA-Z0-9\/\._\-]+$/)
      .min(1)
      .max(255)
      .meta({ description: 'The name of the event integration.' }),
    Description: z
      .string()
      .regex(/.*/)
      .min(1)
      .max(1000)
      .meta({ description: 'The description of the event integration.' })
      .exactOptional(),
    EventFilter: z
      .object({
        Source: z
          .intersection(SourceSchema, z.any().meta({ description: 'The source of the events.' }))
          .exactOptional(),
      })
      .meta({ description: 'The event filter.' }),
    EventBridgeBus: z
      .string()
      .regex(/^[a-zA-Z0-9\/\._\-]+$/)
      .min(1)
      .max(255)
      .meta({ description: 'The EventBridge bus.' }),
    ClientToken: z
      .string()
      .regex(/.*/)
      .min(1)
      .max(2048)
      .meta({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
      })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      })
      .exactOptional(),
  }),
  response: CreateEventIntegrationResponseSchema,
})

export const getEventIntegrationsNameHandler = defineHandler({
  param: z.object({
    Name: z
      .string()
      .regex(/^[a-zA-Z0-9\/\._\-]+$/)
      .min(1)
      .max(255),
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
  response: GetEventIntegrationResponseSchema,
})

export const deleteEventIntegrationsNameHandler = defineHandler({
  param: z.object({
    Name: z
      .string()
      .regex(/^[a-zA-Z0-9\/\._\-]+$/)
      .min(1)
      .max(255),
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
  response: DeleteEventIntegrationResponseSchema,
})

export const patchEventIntegrationsNameHandler = defineHandler({
  param: z.object({
    Name: z
      .string()
      .regex(/^[a-zA-Z0-9\/\._\-]+$/)
      .min(1)
      .max(255),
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
  json: z.object({
    Description: z
      .string()
      .regex(/.*/)
      .min(1)
      .max(1000)
      .meta({ description: 'The description of the event inegration.' })
      .exactOptional(),
  }),
  response: UpdateEventIntegrationResponseSchema,
})

export const getEventIntegrationsNameAssociationsHandler = defineHandler({
  param: z.object({
    Name: z
      .string()
      .regex(/^[a-zA-Z0-9\/\._\-]+$/)
      .min(1)
      .max(255),
  }),
  query: z.object({
    nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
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
  response: ListEventIntegrationAssociationsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(
        /^arn:aws:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}$/,
      )
      .min(1)
      .max(2048),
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
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(
        /^arn:aws:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}$/,
      )
      .min(1)
      .max(2048),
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
  json: z.object({
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(
        /^arn:aws:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}$/,
      )
      .min(1)
      .max(2048),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(1).max(200),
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
  response: UntagResourceResponseSchema,
})
