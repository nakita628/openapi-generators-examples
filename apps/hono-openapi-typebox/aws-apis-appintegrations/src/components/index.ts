import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ArnSchema = Type.String({
  ref: 'Arn',
  pattern:
    '^arn:aws:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$',
  minLength: 1,
  maxLength: 2048,
})

export type Arn = Static<typeof ArnSchema>

export const UUIDSchema = Type.String({
  ref: 'UUID',
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
})

export type UUID = Static<typeof UUIDSchema>

export const NameSchema = Type.String({
  ref: 'Name',
  pattern: '^[a-zA-Z0-9\\/\\._\\-]+$',
  minLength: 1,
  maxLength: 255,
})

export type Name = Static<typeof NameSchema>

export const DescriptionSchema = Type.String({
  ref: 'Description',
  pattern: '.*',
  minLength: 1,
  maxLength: 1000,
})

export type Description = Static<typeof DescriptionSchema>

export const NonBlankStringSchema = Type.String({
  ref: 'NonBlankString',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 255,
})

export type NonBlankString = Static<typeof NonBlankStringSchema>

export const SourceURISchema = Type.String({
  ref: 'SourceURI',
  pattern:
    '^(\\w+\\:\\/\\/[\\w.-]+[\\w/!@#+=.-]+$)|(\\w+\\:\\/\\/[\\w.-]+[\\w/!@#+=.-]+[\\w/!@#+=.-]+[\\w/!@#+=.,-]+$)',
  minLength: 1,
  maxLength: 1000,
})

export type SourceURI = Static<typeof SourceURISchema>

export const ObjectSchema = Type.String({
  ref: 'Object',
  pattern: '^[a-zA-Z0-9\\/\\._\\-]+$',
  minLength: 1,
  maxLength: 255,
})

export type Object = Static<typeof ObjectSchema>

export const ScheduleConfigurationSchema = Type.Object(
  {
    FirstExecutionFrom: Type.Optional(
      Type.Intersect([
        NonBlankStringSchema,
        Type.Any({
          description:
            'The start date for objects to import in the first flow run as an Unix/epoch timestamp in milliseconds or in ISO-8601 format.',
        }),
      ]),
    ),
    Object: Type.Optional(
      Type.Intersect([
        ObjectSchema,
        Type.Any({ description: 'The name of the object to pull from the data source.' }),
      ]),
    ),
    ScheduleExpression: Type.Intersect([
      NonBlankStringSchema,
      Type.Any({ description: 'How often the data should be pulled from data source.' }),
    ]),
  },
  {
    ref: 'ScheduleConfiguration',
    description: 'The name of the data and how often it should be pulled from the source.',
  },
)

export type ScheduleConfiguration = Static<typeof ScheduleConfigurationSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 200,
})

export type TagMap = Static<typeof TagMapSchema>

export const IdempotencyTokenSchema = Type.String({
  ref: 'IdempotencyToken',
  pattern: '.*',
  minLength: 1,
  maxLength: 2048,
})

export type IdempotencyToken = Static<typeof IdempotencyTokenSchema>

export const NonBlankLongStringSchema = Type.String({
  ref: 'NonBlankLongString',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 200,
})

export type NonBlankLongString = Static<typeof NonBlankLongStringSchema>

export const FolderListSchema = Type.Array(NonBlankLongStringSchema, {
  ref: 'FolderList',
  minItems: 1,
  maxItems: 10,
})

export type FolderList = Static<typeof FolderListSchema>

export const FieldsSchema = Type.String({
  ref: 'Fields',
  pattern: '^[a-zA-Z0-9\\/\\._\\-]+$',
  minLength: 1,
  maxLength: 255,
})

export type Fields = Static<typeof FieldsSchema>

export const FieldsListSchema = Type.Array(FieldsSchema, {
  ref: 'FieldsList',
  minItems: 1,
  maxItems: 2048,
})

export type FieldsList = Static<typeof FieldsListSchema>

export const FieldsMapSchema = Type.Record(Type.String(), FieldsListSchema, { ref: 'FieldsMap' })

export type FieldsMap = Static<typeof FieldsMapSchema>

export const FileConfigurationSchema = Type.Object(
  {
    Folders: Type.Intersect([
      FolderListSchema,
      Type.Any({
        description: 'Identifiers for the source folders to pull all files from recursively.',
      }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        FieldsMapSchema,
        Type.Any({ description: 'Restrictions for what files should be pulled from the source.' }),
      ]),
    ),
  },
  {
    ref: 'FileConfiguration',
    description: 'The configuration for what files should be pulled from the source.',
  },
)

export type FileConfiguration = Static<typeof FileConfigurationSchema>

export const ObjectConfigurationSchema = Type.Record(Type.String(), FieldsMapSchema, {
  ref: 'ObjectConfiguration',
  description: 'The configuration for what data should be pulled from the source.',
})

export type ObjectConfiguration = Static<typeof ObjectConfigurationSchema>

export const CreateDataIntegrationResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The Amazon Resource Name (ARN)' })]),
    ),
    Id: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: 'A unique identifier.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the DataIntegration.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the DataIntegration.' }),
      ]),
    ),
    KmsKey: Type.Optional(
      Type.Intersect([
        NonBlankStringSchema,
        Type.Any({ description: 'The KMS key for the DataIntegration.' }),
      ]),
    ),
    SourceURI: Type.Optional(
      Type.Intersect([SourceURISchema, Type.Any({ description: 'The URI of the data source.' })]),
    ),
    ScheduleConfiguration: Type.Optional(
      Type.Intersect([
        ScheduleConfigurationSchema,
        Type.Any({
          description: 'The name of the data and how often it should be pulled from the source.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
      ]),
    ),
    FileConfiguration: Type.Optional(
      Type.Intersect([
        FileConfigurationSchema,
        Type.Any({
          description: 'The configuration for what files should be pulled from the source.',
        }),
      ]),
    ),
    ObjectConfiguration: Type.Optional(
      Type.Intersect([
        ObjectConfigurationSchema,
        Type.Any({
          description: 'The configuration for what data should be pulled from the source.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDataIntegrationResponse' },
)

export type CreateDataIntegrationResponse = Static<typeof CreateDataIntegrationResponseSchema>

export const InternalServiceErrorSchema = Type.Any({ ref: 'InternalServiceError' })

export type InternalServiceError = Static<typeof InternalServiceErrorSchema>

export const ResourceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ResourceQuotaExceededException',
})

export type ResourceQuotaExceededException = Static<typeof ResourceQuotaExceededExceptionSchema>

export const DuplicateResourceExceptionSchema = Type.Any({ ref: 'DuplicateResourceException' })

export type DuplicateResourceException = Static<typeof DuplicateResourceExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const CreateEventIntegrationResponseSchema = Type.Object(
  {
    EventIntegrationArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the event integration. ' }),
      ]),
    ),
  },
  { ref: 'CreateEventIntegrationResponse' },
)

export type CreateEventIntegrationResponse = Static<typeof CreateEventIntegrationResponseSchema>

export const SourceSchema = Type.String({
  ref: 'Source',
  pattern: '^aws\\.partner\\/.*$',
  minLength: 1,
  maxLength: 256,
})

export type Source = Static<typeof SourceSchema>

export const DeleteDataIntegrationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteDataIntegrationResponse' },
)

export type DeleteDataIntegrationResponse = Static<typeof DeleteDataIntegrationResponseSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const DeleteEventIntegrationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteEventIntegrationResponse' },
)

export type DeleteEventIntegrationResponse = Static<typeof DeleteEventIntegrationResponseSchema>

export const GetDataIntegrationResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the DataIntegration.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: 'A unique identifier.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the DataIntegration.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The KMS key for the DataIntegration.' }),
      ]),
    ),
    KmsKey: Type.Optional(
      Type.Intersect([
        NonBlankStringSchema,
        Type.Any({ description: 'The KMS key for the DataIntegration.' }),
      ]),
    ),
    SourceURI: Type.Optional(
      Type.Intersect([SourceURISchema, Type.Any({ description: 'The URI of the data source.' })]),
    ),
    ScheduleConfiguration: Type.Optional(
      Type.Intersect([
        ScheduleConfigurationSchema,
        Type.Any({
          description: 'The name of the data and how often it should be pulled from the source.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
    FileConfiguration: Type.Optional(
      Type.Intersect([
        FileConfigurationSchema,
        Type.Any({
          description: 'The configuration for what files should be pulled from the source.',
        }),
      ]),
    ),
    ObjectConfiguration: Type.Optional(
      Type.Intersect([
        ObjectConfigurationSchema,
        Type.Any({
          description: 'The configuration for what data should be pulled from the source.',
        }),
      ]),
    ),
  },
  { ref: 'GetDataIntegrationResponse' },
)

export type GetDataIntegrationResponse = Static<typeof GetDataIntegrationResponseSchema>

export const EventBridgeBusSchema = Type.String({
  ref: 'EventBridgeBus',
  pattern: '^[a-zA-Z0-9\\/\\._\\-]+$',
  minLength: 1,
  maxLength: 255,
})

export type EventBridgeBus = Static<typeof EventBridgeBusSchema>

export const EventFilterSchema = Type.Object(
  {
    Source: Type.Intersect([SourceSchema, Type.Any({ description: 'The source of the events.' })]),
  },
  { ref: 'EventFilter', description: 'The event filter.' },
)

export type EventFilter = Static<typeof EventFilterSchema>

export const GetEventIntegrationResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the event integration. ' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the event integration.' }),
      ]),
    ),
    EventIntegrationArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the event integration.' }),
      ]),
    ),
    EventBridgeBus: Type.Optional(
      Type.Intersect([EventBridgeBusSchema, Type.Any({ description: 'The EventBridge bus.' })]),
    ),
    EventFilter: Type.Optional(
      Type.Intersect([EventFilterSchema, Type.Any({ description: 'The event filter.' })]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'GetEventIntegrationResponse' },
)

export type GetEventIntegrationResponse = Static<typeof GetEventIntegrationResponseSchema>

export const ClientIdSchema = Type.String({
  ref: 'ClientId',
  pattern: '.*',
  minLength: 1,
  maxLength: 255,
})

export type ClientId = Static<typeof ClientIdSchema>

export const DataIntegrationAssociationSummarySchema = Type.Object(
  {
    DataIntegrationAssociationArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the DataIntegration association.',
        }),
      ]),
    ),
    DataIntegrationArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the DataIntegration.' }),
      ]),
    ),
    ClientId: Type.Optional(
      Type.Intersect([
        ClientIdSchema,
        Type.Any({
          description:
            'The identifier for the client that is associated with the DataIntegration association.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataIntegrationAssociationSummary',
    description: 'Summary information about the DataIntegration association.',
  },
)

export type DataIntegrationAssociationSummary = Static<
  typeof DataIntegrationAssociationSummarySchema
>

export const DataIntegrationAssociationsListSchema = Type.Array(
  DataIntegrationAssociationSummarySchema,
  { ref: 'DataIntegrationAssociationsList', minItems: 1, maxItems: 50 },
)

export type DataIntegrationAssociationsList = Static<typeof DataIntegrationAssociationsListSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '.*',
  minLength: 1,
  maxLength: 1000,
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListDataIntegrationAssociationsResponseSchema = Type.Object(
  {
    DataIntegrationAssociations: Type.Optional(
      Type.Intersect([
        DataIntegrationAssociationsListSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) and unique ID of the DataIntegration association.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListDataIntegrationAssociationsResponse' },
)

export type ListDataIntegrationAssociationsResponse = Static<
  typeof ListDataIntegrationAssociationsResponseSchema
>

export const DataIntegrationSummarySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the DataIntegration.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the DataIntegration.' })]),
    ),
    SourceURI: Type.Optional(
      Type.Intersect([SourceURISchema, Type.Any({ description: 'The URI of the data source.' })]),
    ),
  },
  { ref: 'DataIntegrationSummary', description: 'Summary information about the DataIntegration.' },
)

export type DataIntegrationSummary = Static<typeof DataIntegrationSummarySchema>

export const DataIntegrationsListSchema = Type.Array(DataIntegrationSummarySchema, {
  ref: 'DataIntegrationsList',
  minItems: 1,
  maxItems: 50,
})

export type DataIntegrationsList = Static<typeof DataIntegrationsListSchema>

export const ListDataIntegrationsResponseSchema = Type.Object(
  {
    DataIntegrations: Type.Optional(
      Type.Intersect([
        DataIntegrationsListSchema,
        Type.Any({ description: 'The DataIntegrations associated with this account.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListDataIntegrationsResponse' },
)

export type ListDataIntegrationsResponse = Static<typeof ListDataIntegrationsResponseSchema>

export const EventBridgeRuleNameSchema = Type.String({
  ref: 'EventBridgeRuleName',
  pattern: '^[a-zA-Z0-9\\/\\._\\-]+$',
  minLength: 1,
  maxLength: 2048,
})

export type EventBridgeRuleName = Static<typeof EventBridgeRuleNameSchema>

export const ClientAssociationMetadataSchema = Type.Record(Type.String(), NonBlankStringSchema, {
  ref: 'ClientAssociationMetadata',
})

export type ClientAssociationMetadata = Static<typeof ClientAssociationMetadataSchema>

export const EventIntegrationAssociationSchema = Type.Object(
  {
    EventIntegrationAssociationArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) for the event integration association.',
        }),
      ]),
    ),
    EventIntegrationAssociationId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: 'The identifier for the event integration association.' }),
      ]),
    ),
    EventIntegrationName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the event integration.' })]),
    ),
    ClientId: Type.Optional(
      Type.Intersect([
        ClientIdSchema,
        Type.Any({
          description:
            'The identifier for the client that is associated with the event integration.',
        }),
      ]),
    ),
    EventBridgeRuleName: Type.Optional(
      Type.Intersect([
        EventBridgeRuleNameSchema,
        Type.Any({ description: 'The name of the EventBridge rule.' }),
      ]),
    ),
    ClientAssociationMetadata: Type.Optional(
      Type.Intersect([
        ClientAssociationMetadataSchema,
        Type.Any({ description: 'The metadata associated with the client.' }),
      ]),
    ),
  },
  { ref: 'EventIntegrationAssociation', description: 'The event integration association.' },
)

export type EventIntegrationAssociation = Static<typeof EventIntegrationAssociationSchema>

export const EventIntegrationAssociationsListSchema = Type.Array(
  EventIntegrationAssociationSchema,
  { ref: 'EventIntegrationAssociationsList', minItems: 1, maxItems: 50 },
)

export type EventIntegrationAssociationsList = Static<typeof EventIntegrationAssociationsListSchema>

export const ListEventIntegrationAssociationsResponseSchema = Type.Object(
  {
    EventIntegrationAssociations: Type.Optional(
      Type.Intersect([
        EventIntegrationAssociationsListSchema,
        Type.Any({ description: 'The event integration associations.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListEventIntegrationAssociationsResponse' },
)

export type ListEventIntegrationAssociationsResponse = Static<
  typeof ListEventIntegrationAssociationsResponseSchema
>

export const EventIntegrationSchema = Type.Object(
  {
    EventIntegrationArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the event integration.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the event integration.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The event integration description.' }),
      ]),
    ),
    EventFilter: Type.Optional(
      Type.Intersect([
        EventFilterSchema,
        Type.Any({ description: 'The event integration filter.' }),
      ]),
    ),
    EventBridgeBus: Type.Optional(
      Type.Intersect([
        EventBridgeBusSchema,
        Type.Any({ description: 'The Amazon EventBridge bus for the event integration.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'EventIntegration', description: 'The event integration.' },
)

export type EventIntegration = Static<typeof EventIntegrationSchema>

export const EventIntegrationsListSchema = Type.Array(EventIntegrationSchema, {
  ref: 'EventIntegrationsList',
  minItems: 1,
  maxItems: 50,
})

export type EventIntegrationsList = Static<typeof EventIntegrationsListSchema>

export const ListEventIntegrationsResponseSchema = Type.Object(
  {
    EventIntegrations: Type.Optional(
      Type.Intersect([
        EventIntegrationsListSchema,
        Type.Any({ description: 'The event integrations.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListEventIntegrationsResponse' },
)

export type ListEventIntegrationsResponse = Static<typeof ListEventIntegrationsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'Information about the tags.' })]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateDataIntegrationResponseSchema = Type.Object(
  {},
  { ref: 'UpdateDataIntegrationResponse' },
)

export type UpdateDataIntegrationResponse = Static<typeof UpdateDataIntegrationResponseSchema>

export const UpdateEventIntegrationResponseSchema = Type.Object(
  {},
  { ref: 'UpdateEventIntegrationResponse' },
)

export type UpdateEventIntegrationResponse = Static<typeof UpdateEventIntegrationResponseSchema>

export const CreateDataIntegrationRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the DataIntegration.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the DataIntegration.' }),
      ]),
    ),
    KmsKey: Type.Intersect([
      NonBlankStringSchema,
      Type.Any({ description: 'The KMS key for the DataIntegration.' }),
    ]),
    SourceURI: Type.Intersect([
      SourceURISchema,
      Type.Any({ description: 'The URI of the data source.' }),
    ]),
    ScheduleConfig: Type.Intersect([
      ScheduleConfigurationSchema,
      Type.Any({
        description: 'The name of the data and how often it should be pulled from the source.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
      ]),
    ),
    FileConfiguration: Type.Optional(
      Type.Intersect([
        FileConfigurationSchema,
        Type.Any({
          description: 'The configuration for what files should be pulled from the source.',
        }),
      ]),
    ),
    ObjectConfiguration: Type.Optional(
      Type.Intersect([
        ObjectConfigurationSchema,
        Type.Any({
          description: 'The configuration for what data should be pulled from the source.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDataIntegrationRequest' },
)

export type CreateDataIntegrationRequest = Static<typeof CreateDataIntegrationRequestSchema>

export const CreateEventIntegrationRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the event integration.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the event integration.' }),
      ]),
    ),
    EventFilter: Type.Intersect([
      EventFilterSchema,
      Type.Any({ description: 'The event filter.' }),
    ]),
    EventBridgeBus: Type.Intersect([
      EventBridgeBusSchema,
      Type.Any({ description: 'The EventBridge bus.' }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'CreateEventIntegrationRequest' },
)

export type CreateEventIntegrationRequest = Static<typeof CreateEventIntegrationRequestSchema>

export const IdentifierSchema = Type.String({
  ref: 'Identifier',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 255,
})

export type Identifier = Static<typeof IdentifierSchema>

export const DeleteDataIntegrationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteDataIntegrationRequest' },
)

export type DeleteDataIntegrationRequest = Static<typeof DeleteDataIntegrationRequestSchema>

export const DeleteEventIntegrationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteEventIntegrationRequest' },
)

export type DeleteEventIntegrationRequest = Static<typeof DeleteEventIntegrationRequestSchema>

export const GetDataIntegrationRequestSchema = Type.Object({}, { ref: 'GetDataIntegrationRequest' })

export type GetDataIntegrationRequest = Static<typeof GetDataIntegrationRequestSchema>

export const GetEventIntegrationRequestSchema = Type.Object(
  {},
  { ref: 'GetEventIntegrationRequest' },
)

export type GetEventIntegrationRequest = Static<typeof GetEventIntegrationRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 50 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListDataIntegrationAssociationsRequestSchema = Type.Object(
  {},
  { ref: 'ListDataIntegrationAssociationsRequest' },
)

export type ListDataIntegrationAssociationsRequest = Static<
  typeof ListDataIntegrationAssociationsRequestSchema
>

export const ListDataIntegrationsRequestSchema = Type.Object(
  {},
  { ref: 'ListDataIntegrationsRequest' },
)

export type ListDataIntegrationsRequest = Static<typeof ListDataIntegrationsRequestSchema>

export const ListEventIntegrationAssociationsRequestSchema = Type.Object(
  {},
  { ref: 'ListEventIntegrationAssociationsRequest' },
)

export type ListEventIntegrationAssociationsRequest = Static<
  typeof ListEventIntegrationAssociationsRequestSchema
>

export const ListEventIntegrationsRequestSchema = Type.Object(
  {},
  { ref: 'ListEventIntegrationsRequest' },
)

export type ListEventIntegrationsRequest = Static<typeof ListEventIntegrationsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({
        description:
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateDataIntegrationRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the DataIntegration.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the DataIntegration.' }),
      ]),
    ),
  },
  { ref: 'UpdateDataIntegrationRequest' },
)

export type UpdateDataIntegrationRequest = Static<typeof UpdateDataIntegrationRequestSchema>

export const UpdateEventIntegrationRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the event inegration.' }),
      ]),
    ),
  },
  { ref: 'UpdateEventIntegrationRequest' },
)

export type UpdateEventIntegrationRequest = Static<typeof UpdateEventIntegrationRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
