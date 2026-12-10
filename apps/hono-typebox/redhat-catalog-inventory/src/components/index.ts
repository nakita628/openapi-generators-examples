import { Type, Codec, type Static } from 'typebox'

export const AppliedInventoriesParametersServicePlanSchema = Type.Object(
  {
    service_parameters: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'The provider specific parameters needed to compute list of used service inventories',
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export type AppliedInventoriesParametersServicePlan = Static<
  typeof AppliedInventoriesParametersServicePlanSchema
>

export const CollectionLinksSchema = Type.Object({
  first: Type.Optional(Type.String()),
  last: Type.Optional(Type.String()),
  next: Type.Optional(Type.String()),
  prev: Type.Optional(Type.String()),
})

export type CollectionLinks = Static<typeof CollectionLinksSchema>

export const CollectionMetadataSchema = Type.Object({
  count: Type.Optional(Type.Integer()),
  limit: Type.Optional(Type.Integer()),
  offset: Type.Optional(Type.Integer()),
})

export type CollectionMetadata = Static<typeof CollectionMetadataSchema>

export const ErrorNotFoundSchema = Type.Object({
  errors: Type.Optional(
    Type.Array(
      Type.Object({
        status: Type.Optional(Type.String({ examples: ['404'] })),
        detail: Type.Optional(Type.String({ examples: ['Record not found'] })),
      }),
    ),
  ),
})

export type ErrorNotFound = Static<typeof ErrorNotFoundSchema>

export const GraphQLRequestSchema = Type.Object({
  query: Type.Optional(Type.String({ description: 'The GraphQL query', default: '{}' })),
  operationName: Type.Optional(
    Type.String({
      description:
        'If the Query contains several named operations, the operationName controls which one should be executed',
      default: '',
    }),
  ),
  variables: Type.Optional(
    Type.Union([Type.Object({}, { description: 'Optional Query variables' }), Type.Null()]),
  ),
})

export type GraphQLRequest = Static<typeof GraphQLRequestSchema>

export const GraphQLResponseSchema = Type.Object({
  data: Type.Optional(Type.Object({}, { description: 'Results from the GraphQL query' })),
  errors: Type.Optional(
    Type.Array(Type.Object({}), { description: 'Errors resulting from the GraphQL query' }),
  ),
})

export type GraphQLResponse = Static<typeof GraphQLResponseSchema>

export const IDSchema = Type.String({
  pattern: '^\\d+$',
  description: 'ID of the resource',
  readOnly: true,
})

export type ID = Static<typeof IDSchema>

export const UUIDSchema = Type.String({
  format: 'uuid',
  description: 'UUID of task',
  readOnly: true,
})

export type UUID = Static<typeof UUIDSchema>

export const OrderParametersServiceOfferingSchema = Type.Object(
  {
    service_parameters: Type.Optional(
      Type.Object({}, { description: 'JSON object with provisioning parameters' }),
    ),
    provider_control_parameters: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'The provider specific parameters needed to provision this service. This might include namespaces, special keys',
        },
      ),
    ),
    service_plan_id: Type.Optional(IDSchema),
  },
  { additionalProperties: false },
)

export type OrderParametersServiceOffering = Static<typeof OrderParametersServiceOfferingSchema>

export const OrderParametersServicePlanSchema = Type.Object(
  {
    service_parameters: Type.Optional(
      Type.Object({}, { description: 'JSON object with provisioning parameters' }),
    ),
    provider_control_parameters: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'The provider specific parameters needed to provision this service. This might include namespaces, special keys',
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export type OrderParametersServicePlan = Static<typeof OrderParametersServicePlanSchema>

export const ServiceCredentialSchema = Type.Object(
  {
    archived_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(IDSchema),
    last_seen_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    name: Type.Optional(Type.String({ readOnly: true })),
    refresh_state_part_id: Type.Optional(IDSchema),
    service_credential_type_id: Type.Optional(IDSchema),
    source_created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    source_id: Type.Optional(IDSchema),
    source_ref: Type.Optional(Type.String({ readOnly: true })),
    source_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    type_name: Type.Optional(Type.String({ readOnly: true })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { additionalProperties: false },
)

export type ServiceCredential = Static<typeof ServiceCredentialSchema>

export const ServiceCredentialTypeSchema = Type.Object(
  {
    archived_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(IDSchema),
    kind: Type.Optional(Type.String({ readOnly: true })),
    last_seen_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    name: Type.Optional(Type.String({ readOnly: true })),
    namespace: Type.Optional(Type.String({ readOnly: true })),
    refresh_state_part_id: Type.Optional(IDSchema),
    source_created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    source_deleted_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    source_id: Type.Optional(IDSchema),
    source_ref: Type.Optional(Type.String({ readOnly: true })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { additionalProperties: false },
)

export type ServiceCredentialType = Static<typeof ServiceCredentialTypeSchema>

export const ServiceCredentialTypesCollectionSchema = Type.Object({
  meta: Type.Optional(CollectionMetadataSchema),
  links: Type.Optional(CollectionLinksSchema),
  data: Type.Optional(Type.Array(ServiceCredentialTypeSchema)),
})

export type ServiceCredentialTypesCollection = Static<typeof ServiceCredentialTypesCollectionSchema>

export const ServiceCredentialsCollectionSchema = Type.Object({
  meta: Type.Optional(CollectionMetadataSchema),
  links: Type.Optional(CollectionLinksSchema),
  data: Type.Optional(Type.Array(ServiceCredentialSchema)),
})

export type ServiceCredentialsCollection = Static<typeof ServiceCredentialsCollectionSchema>

export const ServiceInstanceSchema = Type.Object(
  {
    archived_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    external_url: Type.Optional(Type.String({ readOnly: true })),
    extra: Type.Optional(
      Type.Object(
        {},
        { description: 'Extra information about this object in JSON format', readOnly: true },
      ),
    ),
    id: Type.Optional(IDSchema),
    last_seen_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    name: Type.Optional(Type.String({ examples: ['Sample ServiceInstance'], readOnly: true })),
    refresh_state_part_id: Type.Optional(IDSchema),
    root_service_instance_id: Type.Optional(IDSchema),
    service_inventory_id: Type.Optional(IDSchema),
    service_offering_id: Type.Optional(IDSchema),
    service_plan_id: Type.Optional(IDSchema),
    source_created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    source_deleted_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    source_id: Type.Optional(IDSchema),
    source_ref: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { additionalProperties: false },
)

export type ServiceInstance = Static<typeof ServiceInstanceSchema>

export const ServiceInstanceNodeSchema = Type.Object(
  {
    archived_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    extra: Type.Optional(Type.Object({})),
    id: Type.Optional(IDSchema),
    last_seen_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    name: Type.Optional(Type.String()),
    refresh_state_part_id: Type.Optional(IDSchema),
    root_service_instance_id: Type.Optional(IDSchema),
    service_instance_id: Type.Optional(IDSchema),
    service_inventory_id: Type.Optional(IDSchema),
    source_created_at: Type.Optional(Type.String({ format: 'date-time' })),
    source_id: Type.Optional(IDSchema),
    source_ref: Type.Optional(Type.String()),
    source_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { additionalProperties: false },
)

export type ServiceInstanceNode = Static<typeof ServiceInstanceNodeSchema>

export const ServiceInstanceNodesCollectionSchema = Type.Object({
  meta: Type.Optional(CollectionMetadataSchema),
  links: Type.Optional(CollectionLinksSchema),
  data: Type.Optional(Type.Array(ServiceInstanceNodeSchema)),
})

export type ServiceInstanceNodesCollection = Static<typeof ServiceInstanceNodesCollectionSchema>

export const ServiceInstancesCollectionSchema = Type.Object({
  meta: Type.Optional(CollectionMetadataSchema),
  links: Type.Optional(CollectionLinksSchema),
  data: Type.Optional(Type.Array(ServiceInstanceSchema)),
})

export type ServiceInstancesCollection = Static<typeof ServiceInstancesCollectionSchema>

export const ServiceInventorySchema = Type.Object(
  {
    archived_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(Type.String({ readOnly: true })),
    extra: Type.Optional(Type.Object({}, { readOnly: true })),
    id: Type.Optional(IDSchema),
    last_seen_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    name: Type.Optional(Type.String({ readOnly: true })),
    refresh_state_part_id: Type.Optional(IDSchema),
    source_created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    source_id: Type.Optional(IDSchema),
    source_ref: Type.Optional(Type.String({ readOnly: true })),
    source_updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { additionalProperties: false },
)

export type ServiceInventory = Static<typeof ServiceInventorySchema>

export const ServiceInventoriesCollectionSchema = Type.Object({
  meta: Type.Optional(CollectionMetadataSchema),
  links: Type.Optional(CollectionLinksSchema),
  data: Type.Optional(Type.Array(ServiceInventorySchema)),
})

export type ServiceInventoriesCollection = Static<typeof ServiceInventoriesCollectionSchema>

export const ServiceOfferingSchema = Type.Object(
  {
    archived_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(
      Type.String({ examples: ['This is a short description'], readOnly: true }),
    ),
    display_name: Type.Optional(Type.String({ examples: ['MariaDB (Ephemeral)'], readOnly: true })),
    distributor: Type.Optional(Type.String({ examples: ['Red Hat, Inc.'], readOnly: true })),
    documentation_url: Type.Optional(
      Type.String({
        examples: [
          'https://github.com/sclorg/mariadb-container/blob/master/10.2/root/usr/share/container-scripts/mysql/README.md',
        ],
        readOnly: true,
      }),
    ),
    extra: Type.Optional(
      Type.Object(
        {},
        { description: 'Extra information about this object in JSON format', readOnly: true },
      ),
    ),
    id: Type.Optional(IDSchema),
    last_seen_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    long_description: Type.Optional(
      Type.String({
        examples: ['This template provides a standalone MariaDB server with a database created...'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(Type.String({ examples: ['Sample Service Offering'], readOnly: true })),
    refresh_state_part_id: Type.Optional(IDSchema),
    service_inventory_id: Type.Optional(IDSchema),
    source_created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    source_deleted_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    source_id: Type.Optional(IDSchema),
    source_ref: Type.Optional(
      Type.String({
        description: 'The native reference used by the Source to refer to this object',
        examples: ['object-12345_67890'],
        readOnly: true,
      }),
    ),
    support_url: Type.Optional(
      Type.String({ examples: ['https://access.redhat.com'], readOnly: true }),
    ),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { additionalProperties: false },
)

export type ServiceOffering = Static<typeof ServiceOfferingSchema>

export const ServiceOfferingIconSchema = Type.Object(
  {
    archived_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    data: Type.Optional(Type.String({ description: 'Raw icon data', readOnly: true })),
    id: Type.Optional(IDSchema),
    last_seen_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    refresh_state_part_id: Type.Optional(IDSchema),
    source_id: Type.Optional(IDSchema),
    source_ref: Type.Optional(Type.String({ examples: ['icon-mariadb'], readOnly: true })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { additionalProperties: false },
)

export type ServiceOfferingIcon = Static<typeof ServiceOfferingIconSchema>

export const ServiceOfferingIconsCollectionSchema = Type.Object({
  meta: Type.Optional(CollectionMetadataSchema),
  links: Type.Optional(CollectionLinksSchema),
  data: Type.Optional(Type.Array(ServiceOfferingIconSchema)),
})

export type ServiceOfferingIconsCollection = Static<typeof ServiceOfferingIconsCollectionSchema>

export const ServiceOfferingNodeSchema = Type.Object(
  {
    archived_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    extra: Type.Optional(Type.Object({})),
    id: Type.Optional(IDSchema),
    last_seen_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    name: Type.Optional(Type.String()),
    refresh_state_part_id: Type.Optional(IDSchema),
    root_service_offering_id: Type.Optional(IDSchema),
    service_inventory_id: Type.Optional(IDSchema),
    service_offering_id: Type.Optional(IDSchema),
    source_created_at: Type.Optional(Type.String({ format: 'date-time' })),
    source_id: Type.Optional(IDSchema),
    source_ref: Type.Optional(Type.String()),
    source_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { additionalProperties: false },
)

export type ServiceOfferingNode = Static<typeof ServiceOfferingNodeSchema>

export const ServiceOfferingNodesCollectionSchema = Type.Object({
  meta: Type.Optional(CollectionMetadataSchema),
  links: Type.Optional(CollectionLinksSchema),
  data: Type.Optional(Type.Array(ServiceOfferingNodeSchema)),
})

export type ServiceOfferingNodesCollection = Static<typeof ServiceOfferingNodesCollectionSchema>

export const ServiceOfferingsCollectionSchema = Type.Object({
  meta: Type.Optional(CollectionMetadataSchema),
  links: Type.Optional(CollectionLinksSchema),
  data: Type.Optional(Type.Array(ServiceOfferingSchema)),
})

export type ServiceOfferingsCollection = Static<typeof ServiceOfferingsCollectionSchema>

export const ServicePlanSchema = Type.Object(
  {
    archived_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    create_json_schema: Type.Optional(Type.Object({}, { readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(
      Type.String({ examples: ['This is a sample description for a provider'], readOnly: true }),
    ),
    extra: Type.Optional(
      Type.Object(
        {},
        { description: 'Extra information about this object in JSON format', readOnly: true },
      ),
    ),
    id: Type.Optional(IDSchema),
    last_seen_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    name: Type.Optional(Type.String({ examples: ['Sample Provider'], readOnly: true })),
    refresh_state_part_id: Type.Optional(IDSchema),
    resource_version: Type.Optional(Type.String({ readOnly: true })),
    service_offering_id: Type.Optional(IDSchema),
    source_created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    source_deleted_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    source_id: Type.Optional(IDSchema),
    source_ref: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    update_json_schema: Type.Optional(Type.String({ readOnly: true })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { additionalProperties: false },
)

export type ServicePlan = Static<typeof ServicePlanSchema>

export const ServicePlansCollectionSchema = Type.Object({
  meta: Type.Optional(CollectionMetadataSchema),
  links: Type.Optional(CollectionLinksSchema),
  data: Type.Optional(Type.Array(ServicePlanSchema)),
})

export type ServicePlansCollection = Static<typeof ServicePlansCollectionSchema>

export const SourceSchema = Type.Object(
  {
    archived_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    id: Type.Optional(IDSchema),
    info: Type.Optional(
      Type.Object({}, { examples: ['The version of Tower being used'], readOnly: true }),
    ),
    name: Type.Optional(Type.String({ examples: ['The Source Name'], readOnly: true })),
    cloud_connector_id: Type.Optional(
      Type.String({
        examples: ['The GUID of the RedHat connect client being used'],
        readOnly: true,
      }),
    ),
    enabled: Type.Optional(Type.Boolean({ readOnly: true, default: false })),
    refresh_state: Type.Optional(Type.String()),
    refresh_started_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    refresh_finished_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_refresh_message: Type.Optional(Type.String({ readOnly: true })),
    refresh_task_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    availability_status: Type.Optional(
      Type.String({ examples: ['The availability status of source'] }),
    ),
    availability_message: Type.Optional(Type.String({ readOnly: true })),
    last_successful_refresh_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_checked_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_available_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    previous_sha: Type.Optional(Type.String({ readOnly: true })),
    previous_size: Type.Optional(Type.Integer({ readOnly: true })),
    uid: Type.Optional(Type.String({ readOnly: true })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { additionalProperties: false },
)

export type Source = Static<typeof SourceSchema>

export const SourcesCollectionSchema = Type.Object({
  meta: Type.Optional(CollectionMetadataSchema),
  links: Type.Optional(CollectionLinksSchema),
  data: Type.Optional(Type.Array(SourceSchema)),
})

export type SourcesCollection = Static<typeof SourcesCollectionSchema>

export const TagSchema = Type.Object(
  { tag: Type.Optional(Type.String({ examples: ['/namespace/architecture=x86_64'] })) },
  { additionalProperties: false },
)

export type Tag = Static<typeof TagSchema>

export const TagsCollectionSchema = Type.Object({
  meta: Type.Optional(CollectionMetadataSchema),
  links: Type.Optional(CollectionLinksSchema),
  data: Type.Optional(Type.Array(TagSchema)),
})

export type TagsCollection = Static<typeof TagsCollectionSchema>

export const TaskSchema = Type.Object(
  {
    archived_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    completed_at: Type.Optional(Type.String({ format: 'date-time' })),
    input: Type.Optional(
      Type.Object({}, { examples: ['Task payload input content'], readOnly: true }),
    ),
    output: Type.Optional(Type.Object({}, { examples: ['Result of Task Execution'] })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    id: Type.Optional(UUIDSchema),
    name: Type.Optional(Type.String({ examples: ['Order Service Plan'] })),
    source_id: Type.Optional(IDSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('queued'),
          Type.Literal('running'),
          Type.Literal('timedout'),
          Type.Literal('completed'),
        ],
        { examples: ['running'] },
      ),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('ok'),
          Type.Literal('warn'),
          Type.Literal('unchanged'),
          Type.Literal('error'),
        ],
        { examples: ['error'] },
      ),
    ),
    type: Type.Optional(Type.String({ examples: ['CloudConnectorTask'] })),
    message: Type.Optional(
      Type.String({ examples: ['received message starting inventory collection'] }),
    ),
    controller_message_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    child_task_id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    target_source_ref: Type.Optional(Type.String()),
    target_type: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    owner: Type.Optional(Type.String({ examples: ['jdoe'], readOnly: true })),
  },
  { additionalProperties: false },
)

export type Task = Static<typeof TaskSchema>

export const IncrementalRefreshUploadTaskSchema = TaskSchema

export type IncrementalRefreshUploadTask = Static<typeof IncrementalRefreshUploadTaskSchema>

export const FullRefreshUploadTaskSchema = TaskSchema

export type FullRefreshUploadTask = Static<typeof FullRefreshUploadTaskSchema>

export const CheckAvailabilityTaskSchema = TaskSchema

export type CheckAvailabilityTask = Static<typeof CheckAvailabilityTaskSchema>

export const LaunchJobTaskSchema = TaskSchema

export type LaunchJobTask = Static<typeof LaunchJobTaskSchema>

export const TowingTaskSchema = TaskSchema

export type TowingTask = Static<typeof TowingTaskSchema>

export const FullRefreshPersisterTaskSchema = TaskSchema

export type FullRefreshPersisterTask = Static<typeof FullRefreshPersisterTaskSchema>

export const TasksCollectionSchema = Type.Object({
  meta: Type.Optional(CollectionMetadataSchema),
  links: Type.Optional(CollectionLinksSchema),
  data: Type.Optional(Type.Array(TaskSchema)),
})

export type TasksCollection = Static<typeof TasksCollectionSchema>

export const TenantSchema = Type.Object({
  id: Type.Optional(IDSchema),
  name: Type.Optional(Type.String({ examples: ['Sample Tenant'], readOnly: true })),
  description: Type.Optional(
    Type.String({ examples: ['Description of the Tenant'], readOnly: true }),
  ),
  external_tenant: Type.Optional(
    Type.String({ examples: ['External tenant identifier'], readOnly: true }),
  ),
})

export type Tenant = Static<typeof TenantSchema>

export const IDParamsSchema = Type.String({ pattern: '^\\d+$' })
export const UUIDParamsSchema = Type.String({
  pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
})
export const QueryFilterParamsSchema = Type.Object({})
export const QueryLimitParamsSchema = Type.Optional(
  Codec(
    Type.Refine(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 1,
        () => 'must be >= 1',
      ),
      (value) => Number(value) <= 1000,
      () => 'must be <= 1000',
    ),
  )
    .Decode((value) => Number(value))
    .Encode((value) => String(value)),
)
export const QueryOffsetParamsSchema = Type.Optional(
  Codec(
    Type.Refine(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
      (value) => Number(value) >= 0,
      () => 'must be >= 0',
    ),
  )
    .Decode((value) => Number(value))
    .Encode((value) => String(value)),
)
export const QuerySortByParamsSchema = Type.Object({})

export const UserSecuritySecurityScheme = { type: 'http', scheme: 'basic' }
