import { t } from 'elysia'

export const AppliedInventoriesParametersServicePlanSchema = t.Object(
  {
    service_parameters: t.Optional(
      t.Object(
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

export const UUIDSchema = t.String({ format: 'uuid', description: 'UUID of task', readOnly: true })

export const IDSchema = t.String({
  pattern: '^\\d+$',
  description: 'ID of the resource',
  readOnly: true,
})

export const TaskSchema = t.Object(
  {
    archived_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    child_task_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    completed_at: t.Optional(t.Date()),
    controller_message_id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    id: t.Optional(UUIDSchema),
    input: t.ReadonlyOptional(
      t.Object({}, { example: 'Task payload input content', title: 'Content', readOnly: true }),
    ),
    message: t.Optional(
      t.String({ example: 'received message starting inventory collection', title: 'Message' }),
    ),
    name: t.Optional(t.String({ example: 'Order Service Plan', title: 'Name' })),
    output: t.Optional(t.Object({}, { example: 'Result of Task Execution', title: 'Result' })),
    owner: t.ReadonlyOptional(t.String({ example: 'jdoe', title: 'Owner', readOnly: true })),
    source_id: t.Optional(IDSchema),
    state: t.Optional(
      t.UnionEnum(['pending', 'queued', 'running', 'timedout', 'completed'], {
        example: 'running',
        title: 'State',
        default: undefined,
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['ok', 'warn', 'unchanged', 'error'], {
        example: 'error',
        title: 'Status',
        default: undefined,
      }),
    ),
    target_source_ref: t.Optional(t.String()),
    target_type: t.Optional(t.String()),
    type: t.Optional(t.String({ example: 'CloudConnectorTask', title: 'Type' })),
    updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const CheckAvailabilityTaskSchema = TaskSchema

export const CollectionLinksSchema = t.Object({
  first: t.Optional(t.String()),
  last: t.Optional(t.String()),
  next: t.Optional(t.String()),
  prev: t.Optional(t.String()),
})

export const CollectionMetadataSchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ErrorNotFoundSchema = t.Object({
  errors: t.Optional(
    t.Array(
      t.Object({
        detail: t.Optional(t.String({ example: 'Record not found' })),
        status: t.Optional(t.String({ example: '404' })),
      }),
    ),
  ),
})

export const FullRefreshPersisterTaskSchema = TaskSchema

export const FullRefreshUploadTaskSchema = TaskSchema

export const GraphQLRequestSchema = t.Object({
  operationName: t.Optional(
    t.String({
      description:
        'If the Query contains several named operations, the operationName controls which one should be executed',
      default: '',
    }),
  ),
  query: t.String({ description: 'The GraphQL query', default: '{}' }),
  variables: t.Optional(
    t.Union([t.Object({}, { description: 'Optional Query variables' }), t.Null()]),
  ),
})

export const GraphQLResponseSchema = t.Object({
  data: t.Optional(t.Object({}, { description: 'Results from the GraphQL query' })),
  errors: t.Optional(
    t.Array(t.Object({}), { description: 'Errors resulting from the GraphQL query' }),
  ),
})

export const IncrementalRefreshUploadTaskSchema = TaskSchema

export const LaunchJobTaskSchema = TaskSchema

export const OrderParametersServiceOfferingSchema = t.Object(
  {
    provider_control_parameters: t.Optional(
      t.Object(
        {},
        {
          description:
            'The provider specific parameters needed to provision this service. This might include namespaces, special keys',
        },
      ),
    ),
    service_parameters: t.Optional(
      t.Object({}, { description: 'JSON object with provisioning parameters' }),
    ),
    service_plan_id: t.Optional(IDSchema),
  },
  { additionalProperties: false },
)

export const OrderParametersServicePlanSchema = t.Object(
  {
    provider_control_parameters: t.Optional(
      t.Object(
        {},
        {
          description:
            'The provider specific parameters needed to provision this service. This might include namespaces, special keys',
        },
      ),
    ),
    service_parameters: t.Optional(
      t.Object({}, { description: 'JSON object with provisioning parameters' }),
    ),
  },
  { additionalProperties: false },
)

export const ServiceCredentialSchema = t.Object(
  {
    archived_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    description: t.ReadonlyOptional(t.String({ readOnly: true })),
    id: t.Optional(IDSchema),
    last_seen_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    name: t.ReadonlyOptional(t.String({ readOnly: true })),
    refresh_state_part_id: t.Optional(IDSchema),
    service_credential_type_id: t.Optional(IDSchema),
    source_created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    source_id: t.Optional(IDSchema),
    source_ref: t.ReadonlyOptional(t.String({ readOnly: true })),
    source_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    type_name: t.ReadonlyOptional(t.String({ readOnly: true })),
    updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const ServiceCredentialTypeSchema = t.Object(
  {
    archived_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    description: t.ReadonlyOptional(t.String({ readOnly: true })),
    id: t.Optional(IDSchema),
    kind: t.ReadonlyOptional(t.String({ readOnly: true })),
    last_seen_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    name: t.ReadonlyOptional(t.String({ readOnly: true })),
    namespace: t.ReadonlyOptional(t.String({ readOnly: true })),
    refresh_state_part_id: t.Optional(IDSchema),
    source_created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    source_deleted_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    source_id: t.Optional(IDSchema),
    source_ref: t.ReadonlyOptional(t.String({ readOnly: true })),
    updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const ServiceCredentialTypesCollectionSchema = t.Object({
  data: t.Optional(t.Array(ServiceCredentialTypeSchema)),
  links: t.Optional(CollectionLinksSchema),
  meta: t.Optional(CollectionMetadataSchema),
})

export const ServiceCredentialsCollectionSchema = t.Object({
  data: t.Optional(t.Array(ServiceCredentialSchema)),
  links: t.Optional(CollectionLinksSchema),
  meta: t.Optional(CollectionMetadataSchema),
})

export const ServiceInstanceSchema = t.Object(
  {
    archived_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    external_url: t.ReadonlyOptional(t.String({ readOnly: true })),
    extra: t.ReadonlyOptional(
      t.Object(
        {},
        { description: 'Extra information about this object in JSON format', readOnly: true },
      ),
    ),
    id: t.Optional(IDSchema),
    last_seen_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    name: t.ReadonlyOptional(
      t.String({ example: 'Sample ServiceInstance', title: 'Name', readOnly: true }),
    ),
    refresh_state_part_id: t.Optional(IDSchema),
    root_service_instance_id: t.Optional(IDSchema),
    service_inventory_id: t.Optional(IDSchema),
    service_offering_id: t.Optional(IDSchema),
    service_plan_id: t.Optional(IDSchema),
    source_created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    source_deleted_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    source_id: t.Optional(IDSchema),
    source_ref: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const ServiceInstanceNodeSchema = t.Object(
  {
    archived_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    extra: t.Optional(t.Object({})),
    id: t.Optional(IDSchema),
    last_seen_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    name: t.Optional(t.String()),
    refresh_state_part_id: t.Optional(IDSchema),
    root_service_instance_id: t.Optional(IDSchema),
    service_instance_id: t.Optional(IDSchema),
    service_inventory_id: t.Optional(IDSchema),
    source_created_at: t.Optional(t.Date()),
    source_id: t.Optional(IDSchema),
    source_ref: t.Optional(t.String()),
    source_updated_at: t.Optional(t.Date()),
    updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const ServiceInstanceNodesCollectionSchema = t.Object({
  data: t.Optional(t.Array(ServiceInstanceNodeSchema)),
  links: t.Optional(CollectionLinksSchema),
  meta: t.Optional(CollectionMetadataSchema),
})

export const ServiceInstancesCollectionSchema = t.Object({
  data: t.Optional(t.Array(ServiceInstanceSchema)),
  links: t.Optional(CollectionLinksSchema),
  meta: t.Optional(CollectionMetadataSchema),
})

export const ServiceInventorySchema = t.Object(
  {
    archived_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    description: t.ReadonlyOptional(t.String({ readOnly: true })),
    extra: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
    id: t.Optional(IDSchema),
    last_seen_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    name: t.ReadonlyOptional(t.String({ readOnly: true })),
    refresh_state_part_id: t.Optional(IDSchema),
    source_created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    source_id: t.Optional(IDSchema),
    source_ref: t.ReadonlyOptional(t.String({ readOnly: true })),
    source_updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const ServiceInventoriesCollectionSchema = t.Object({
  data: t.Optional(t.Array(ServiceInventorySchema)),
  links: t.Optional(CollectionLinksSchema),
  meta: t.Optional(CollectionMetadataSchema),
})

export const ServiceOfferingSchema = t.Object(
  {
    archived_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    description: t.ReadonlyOptional(
      t.String({ example: 'This is a short description', title: 'Description', readOnly: true }),
    ),
    display_name: t.ReadonlyOptional(
      t.String({ example: 'MariaDB (Ephemeral)', title: 'Display Name', readOnly: true }),
    ),
    distributor: t.ReadonlyOptional(
      t.String({ example: 'Red Hat, Inc.', title: 'Distributor', readOnly: true }),
    ),
    documentation_url: t.ReadonlyOptional(
      t.String({
        example:
          'https://github.com/sclorg/mariadb-container/blob/master/10.2/root/usr/share/container-scripts/mysql/README.md',
        title: 'Documentation URL',
        readOnly: true,
      }),
    ),
    extra: t.ReadonlyOptional(
      t.Object(
        {},
        { description: 'Extra information about this object in JSON format', readOnly: true },
      ),
    ),
    id: t.Optional(IDSchema),
    last_seen_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    long_description: t.ReadonlyOptional(
      t.String({
        example: 'This template provides a standalone MariaDB server with a database created...',
        title: 'Long Description',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ example: 'Sample Service Offering', title: 'Name', readOnly: true }),
    ),
    refresh_state_part_id: t.Optional(IDSchema),
    service_inventory_id: t.Optional(IDSchema),
    source_created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    source_deleted_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    source_id: t.Optional(IDSchema),
    source_ref: t.ReadonlyOptional(
      t.String({
        example: 'object-12345_67890',
        title: 'Source reference',
        description: 'The native reference used by the Source to refer to this object',
        readOnly: true,
      }),
    ),
    support_url: t.ReadonlyOptional(
      t.String({ example: 'https://access.redhat.com', title: 'Support URL', readOnly: true }),
    ),
    updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const ServiceOfferingIconSchema = t.Object(
  {
    archived_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    data: t.ReadonlyOptional(
      t.String({ title: 'Icon Data', description: 'Raw icon data', readOnly: true }),
    ),
    id: t.Optional(IDSchema),
    last_seen_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    refresh_state_part_id: t.Optional(IDSchema),
    source_id: t.Optional(IDSchema),
    source_ref: t.ReadonlyOptional(t.String({ example: 'icon-mariadb', readOnly: true })),
    updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const ServiceOfferingIconsCollectionSchema = t.Object({
  data: t.Optional(t.Array(ServiceOfferingIconSchema)),
  links: t.Optional(CollectionLinksSchema),
  meta: t.Optional(CollectionMetadataSchema),
})

export const ServiceOfferingNodeSchema = t.Object(
  {
    archived_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    extra: t.Optional(t.Object({})),
    id: t.Optional(IDSchema),
    last_seen_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    name: t.Optional(t.String()),
    refresh_state_part_id: t.Optional(IDSchema),
    root_service_offering_id: t.Optional(IDSchema),
    service_inventory_id: t.Optional(IDSchema),
    service_offering_id: t.Optional(IDSchema),
    source_created_at: t.Optional(t.Date()),
    source_id: t.Optional(IDSchema),
    source_ref: t.Optional(t.String()),
    source_updated_at: t.Optional(t.Date()),
    updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const ServiceOfferingNodesCollectionSchema = t.Object({
  data: t.Optional(t.Array(ServiceOfferingNodeSchema)),
  links: t.Optional(CollectionLinksSchema),
  meta: t.Optional(CollectionMetadataSchema),
})

export const ServiceOfferingsCollectionSchema = t.Object({
  data: t.Optional(t.Array(ServiceOfferingSchema)),
  links: t.Optional(CollectionLinksSchema),
  meta: t.Optional(CollectionMetadataSchema),
})

export const ServicePlanSchema = t.Object(
  {
    archived_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    create_json_schema: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    description: t.ReadonlyOptional(
      t.String({
        example: 'This is a sample description for a provider',
        title: 'Description',
        readOnly: true,
      }),
    ),
    extra: t.ReadonlyOptional(
      t.Object(
        {},
        { description: 'Extra information about this object in JSON format', readOnly: true },
      ),
    ),
    id: t.Optional(IDSchema),
    last_seen_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    name: t.ReadonlyOptional(
      t.String({ example: 'Sample Provider', title: 'Name', readOnly: true }),
    ),
    refresh_state_part_id: t.Optional(IDSchema),
    resource_version: t.ReadonlyOptional(t.String({ readOnly: true })),
    service_offering_id: t.Optional(IDSchema),
    source_created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    source_deleted_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    source_id: t.Optional(IDSchema),
    source_ref: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    update_json_schema: t.ReadonlyOptional(t.String({ readOnly: true })),
    updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const ServicePlansCollectionSchema = t.Object({
  data: t.Optional(t.Array(ServicePlanSchema)),
  links: t.Optional(CollectionLinksSchema),
  meta: t.Optional(CollectionMetadataSchema),
})

export const SourceSchema = t.Object(
  {
    archived_at: t.ReadonlyOptional(t.Date({ title: 'Archived', readOnly: true })),
    availability_message: t.ReadonlyOptional(
      t.String({ title: 'Availability Message', readOnly: true }),
    ),
    availability_status: t.Optional(
      t.String({ example: 'The availability status of source', title: 'Availability Status' }),
    ),
    cloud_connector_id: t.ReadonlyOptional(
      t.String({
        example: 'The GUID of the RedHat connect client being used',
        title: 'RedHat Connect Client Id',
        readOnly: true,
      }),
    ),
    created_at: t.ReadonlyOptional(t.Date({ title: 'Created', readOnly: true })),
    enabled: t.ReadonlyOptional(t.Boolean({ title: 'Enabled', default: false, readOnly: true })),
    id: t.Optional(IDSchema),
    info: t.ReadonlyOptional(
      t.Object({}, { example: 'The version of Tower being used', title: 'Info', readOnly: true }),
    ),
    last_available_at: t.ReadonlyOptional(t.Date({ title: 'Last available', readOnly: true })),
    last_checked_at: t.ReadonlyOptional(t.Date({ title: 'Last checked', readOnly: true })),
    last_refresh_message: t.ReadonlyOptional(
      t.String({ title: 'Last refresh message', readOnly: true }),
    ),
    last_successful_refresh_at: t.ReadonlyOptional(
      t.Date({ title: 'Last successful refresh', readOnly: true }),
    ),
    name: t.ReadonlyOptional(
      t.String({ example: 'The Source Name', title: 'Name', readOnly: true }),
    ),
    previous_sha: t.ReadonlyOptional(
      t.String({ title: 'SHA of previous uploaded files', readOnly: true }),
    ),
    previous_size: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Size of previous uploaded files',
        readOnly: true,
      }),
    ),
    refresh_finished_at: t.ReadonlyOptional(t.Date({ title: 'Refresh finished', readOnly: true })),
    refresh_started_at: t.ReadonlyOptional(t.Date({ title: 'Refresh started', readOnly: true })),
    refresh_state: t.Optional(t.String({ title: 'Refresh state' })),
    refresh_task_id: t.ReadonlyOptional(
      t.String({ format: 'uuid', title: 'Refresh task', readOnly: true }),
    ),
    uid: t.ReadonlyOptional(
      t.String({ title: 'Unique ID of the inventory source installation', readOnly: true }),
    ),
    updated_at: t.ReadonlyOptional(t.Date({ title: 'Updated', readOnly: true })),
  },
  { additionalProperties: false },
)

export const SourcesCollectionSchema = t.Object({
  data: t.Optional(t.Array(SourceSchema)),
  links: t.Optional(CollectionLinksSchema),
  meta: t.Optional(CollectionMetadataSchema),
})

export const TagSchema = t.Object(
  { tag: t.Optional(t.String({ example: '/namespace/architecture=x86_64' })) },
  { additionalProperties: false },
)

export const TagsCollectionSchema = t.Object({
  data: t.Optional(t.Array(TagSchema)),
  links: t.Optional(CollectionLinksSchema),
  meta: t.Optional(CollectionMetadataSchema),
})

export const TasksCollectionSchema = t.Object({
  data: t.Optional(t.Array(TaskSchema)),
  links: t.Optional(CollectionLinksSchema),
  meta: t.Optional(CollectionMetadataSchema),
})

export const TenantSchema = t.Object({
  description: t.ReadonlyOptional(
    t.String({ example: 'Description of the Tenant', readOnly: true }),
  ),
  external_tenant: t.ReadonlyOptional(
    t.String({ example: 'External tenant identifier', readOnly: true }),
  ),
  id: t.Optional(IDSchema),
  name: t.ReadonlyOptional(t.String({ example: 'Sample Tenant', readOnly: true })),
})

export const TowingTaskSchema = TaskSchema
