import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AppliedInventoriesParametersServicePlanSchema = z.strictObject({
  service_parameters: z
    .object({})
    .meta({
      description:
        'The provider specific parameters needed to compute list of used service inventories',
    })
    .exactOptional(),
})

export type AppliedInventoriesParametersServicePlan = z.infer<
  typeof AppliedInventoriesParametersServicePlanSchema
>

export const CollectionLinksSchema = z.object({
  first: z.string().exactOptional(),
  last: z.string().exactOptional(),
  next: z.string().exactOptional(),
  prev: z.string().exactOptional(),
})

export type CollectionLinks = z.infer<typeof CollectionLinksSchema>

export const CollectionMetadataSchema = z.object({
  count: z.int().exactOptional(),
  limit: z.int().exactOptional(),
  offset: z.int().exactOptional(),
})

export type CollectionMetadata = z.infer<typeof CollectionMetadataSchema>

export const ErrorNotFoundSchema = z.object({
  errors: z
    .array(
      z.object({
        status: z
          .string()
          .meta({ examples: ['404'] })
          .exactOptional(),
        detail: z
          .string()
          .meta({ examples: ['Record not found'] })
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type ErrorNotFound = z.infer<typeof ErrorNotFoundSchema>

export const GraphQLRequestSchema = z.object({
  query: z.string().default('{}').meta({ description: 'The GraphQL query' }),
  operationName: z
    .string()
    .default('')
    .meta({
      description:
        'If the Query contains several named operations, the operationName controls which one should be executed',
    })
    .exactOptional(),
  variables: z
    .object({})
    .nullable()
    .meta({ description: 'Optional Query variables' })
    .exactOptional(),
})

export type GraphQLRequest = z.infer<typeof GraphQLRequestSchema>

export const GraphQLResponseSchema = z.object({
  data: z.object({}).meta({ description: 'Results from the GraphQL query' }).exactOptional(),
  errors: z
    .array(z.object({}))
    .meta({ description: 'Errors resulting from the GraphQL query' })
    .exactOptional(),
})

export type GraphQLResponse = z.infer<typeof GraphQLResponseSchema>

export const IDSchema = z
  .string()
  .regex(/^\d+$/)
  .meta({ description: 'ID of the resource', readOnly: true })

export type ID = z.infer<typeof IDSchema>

export const UUIDSchema = z.uuid().meta({ description: 'UUID of task', readOnly: true })

export type UUID = z.infer<typeof UUIDSchema>

export const OrderParametersServiceOfferingSchema = z.strictObject({
  service_parameters: z
    .object({})
    .meta({ description: 'JSON object with provisioning parameters' })
    .exactOptional(),
  provider_control_parameters: z
    .object({})
    .meta({
      description:
        'The provider specific parameters needed to provision this service. This might include namespaces, special keys',
    })
    .exactOptional(),
  service_plan_id: IDSchema.exactOptional(),
})

export type OrderParametersServiceOffering = z.infer<typeof OrderParametersServiceOfferingSchema>

export const OrderParametersServicePlanSchema = z.strictObject({
  service_parameters: z
    .object({})
    .meta({ description: 'JSON object with provisioning parameters' })
    .exactOptional(),
  provider_control_parameters: z
    .object({})
    .meta({
      description:
        'The provider specific parameters needed to provision this service. This might include namespaces, special keys',
    })
    .exactOptional(),
})

export type OrderParametersServicePlan = z.infer<typeof OrderParametersServicePlanSchema>

export const ServiceCredentialSchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z.string().meta({ readOnly: true }).exactOptional(),
  id: IDSchema.exactOptional(),
  last_seen_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().meta({ readOnly: true }).exactOptional(),
  refresh_state_part_id: IDSchema.exactOptional(),
  service_credential_type_id: IDSchema.exactOptional(),
  source_created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  source_id: IDSchema.exactOptional(),
  source_ref: z.string().meta({ readOnly: true }).exactOptional(),
  source_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  type_name: z.string().meta({ readOnly: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type ServiceCredential = z.infer<typeof ServiceCredentialSchema>

export const ServiceCredentialTypeSchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z.string().meta({ readOnly: true }).exactOptional(),
  id: IDSchema.exactOptional(),
  kind: z.string().meta({ readOnly: true }).exactOptional(),
  last_seen_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().meta({ readOnly: true }).exactOptional(),
  namespace: z.string().meta({ readOnly: true }).exactOptional(),
  refresh_state_part_id: IDSchema.exactOptional(),
  source_created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  source_deleted_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  source_id: IDSchema.exactOptional(),
  source_ref: z.string().meta({ readOnly: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type ServiceCredentialType = z.infer<typeof ServiceCredentialTypeSchema>

export const ServiceCredentialTypesCollectionSchema = z.object({
  meta: CollectionMetadataSchema.exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  data: z.array(ServiceCredentialTypeSchema).exactOptional(),
})

export type ServiceCredentialTypesCollection = z.infer<
  typeof ServiceCredentialTypesCollectionSchema
>

export const ServiceCredentialsCollectionSchema = z.object({
  meta: CollectionMetadataSchema.exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  data: z.array(ServiceCredentialSchema).exactOptional(),
})

export type ServiceCredentialsCollection = z.infer<typeof ServiceCredentialsCollectionSchema>

export const ServiceInstanceSchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  external_url: z.string().meta({ readOnly: true }).exactOptional(),
  extra: z
    .object({})
    .meta({ description: 'Extra information about this object in JSON format', readOnly: true })
    .exactOptional(),
  id: IDSchema.exactOptional(),
  last_seen_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Sample ServiceInstance'], readOnly: true })
    .exactOptional(),
  refresh_state_part_id: IDSchema.exactOptional(),
  root_service_instance_id: IDSchema.exactOptional(),
  service_inventory_id: IDSchema.exactOptional(),
  service_offering_id: IDSchema.exactOptional(),
  service_plan_id: IDSchema.exactOptional(),
  source_created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  source_deleted_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  source_id: IDSchema.exactOptional(),
  source_ref: z.uuid().meta({ readOnly: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type ServiceInstance = z.infer<typeof ServiceInstanceSchema>

export const ServiceInstanceNodeSchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  extra: z.object({}).exactOptional(),
  id: IDSchema.exactOptional(),
  last_seen_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().exactOptional(),
  refresh_state_part_id: IDSchema.exactOptional(),
  root_service_instance_id: IDSchema.exactOptional(),
  service_instance_id: IDSchema.exactOptional(),
  service_inventory_id: IDSchema.exactOptional(),
  source_created_at: z.iso.datetime({ offset: true }).exactOptional(),
  source_id: IDSchema.exactOptional(),
  source_ref: z.string().exactOptional(),
  source_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type ServiceInstanceNode = z.infer<typeof ServiceInstanceNodeSchema>

export const ServiceInstanceNodesCollectionSchema = z.object({
  meta: CollectionMetadataSchema.exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  data: z.array(ServiceInstanceNodeSchema).exactOptional(),
})

export type ServiceInstanceNodesCollection = z.infer<typeof ServiceInstanceNodesCollectionSchema>

export const ServiceInstancesCollectionSchema = z.object({
  meta: CollectionMetadataSchema.exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  data: z.array(ServiceInstanceSchema).exactOptional(),
})

export type ServiceInstancesCollection = z.infer<typeof ServiceInstancesCollectionSchema>

export const ServiceInventorySchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z.string().meta({ readOnly: true }).exactOptional(),
  extra: z.object({}).meta({ readOnly: true }).exactOptional(),
  id: IDSchema.exactOptional(),
  last_seen_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().meta({ readOnly: true }).exactOptional(),
  refresh_state_part_id: IDSchema.exactOptional(),
  source_created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  source_id: IDSchema.exactOptional(),
  source_ref: z.string().meta({ readOnly: true }).exactOptional(),
  source_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type ServiceInventory = z.infer<typeof ServiceInventorySchema>

export const ServiceInventoriesCollectionSchema = z.object({
  meta: CollectionMetadataSchema.exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  data: z.array(ServiceInventorySchema).exactOptional(),
})

export type ServiceInventoriesCollection = z.infer<typeof ServiceInventoriesCollectionSchema>

export const ServiceOfferingSchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z
    .string()
    .meta({ examples: ['This is a short description'], readOnly: true })
    .exactOptional(),
  display_name: z
    .string()
    .meta({ examples: ['MariaDB (Ephemeral)'], readOnly: true })
    .exactOptional(),
  distributor: z
    .string()
    .meta({ examples: ['Red Hat, Inc.'], readOnly: true })
    .exactOptional(),
  documentation_url: z
    .string()
    .meta({
      examples: [
        'https://github.com/sclorg/mariadb-container/blob/master/10.2/root/usr/share/container-scripts/mysql/README.md',
      ],
      readOnly: true,
    })
    .exactOptional(),
  extra: z
    .object({})
    .meta({ description: 'Extra information about this object in JSON format', readOnly: true })
    .exactOptional(),
  id: IDSchema.exactOptional(),
  last_seen_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  long_description: z
    .string()
    .meta({
      examples: ['This template provides a standalone MariaDB server with a database created...'],
      readOnly: true,
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Sample Service Offering'], readOnly: true })
    .exactOptional(),
  refresh_state_part_id: IDSchema.exactOptional(),
  service_inventory_id: IDSchema.exactOptional(),
  source_created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  source_deleted_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  source_id: IDSchema.exactOptional(),
  source_ref: z
    .string()
    .meta({
      description: 'The native reference used by the Source to refer to this object',
      examples: ['object-12345_67890'],
      readOnly: true,
    })
    .exactOptional(),
  support_url: z
    .string()
    .meta({ examples: ['https://access.redhat.com'], readOnly: true })
    .exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type ServiceOffering = z.infer<typeof ServiceOfferingSchema>

export const ServiceOfferingIconSchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  data: z.string().meta({ description: 'Raw icon data', readOnly: true }).exactOptional(),
  id: IDSchema.exactOptional(),
  last_seen_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  refresh_state_part_id: IDSchema.exactOptional(),
  source_id: IDSchema.exactOptional(),
  source_ref: z
    .string()
    .meta({ examples: ['icon-mariadb'], readOnly: true })
    .exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type ServiceOfferingIcon = z.infer<typeof ServiceOfferingIconSchema>

export const ServiceOfferingIconsCollectionSchema = z.object({
  meta: CollectionMetadataSchema.exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  data: z.array(ServiceOfferingIconSchema).exactOptional(),
})

export type ServiceOfferingIconsCollection = z.infer<typeof ServiceOfferingIconsCollectionSchema>

export const ServiceOfferingNodeSchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  extra: z.object({}).exactOptional(),
  id: IDSchema.exactOptional(),
  last_seen_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z.string().exactOptional(),
  refresh_state_part_id: IDSchema.exactOptional(),
  root_service_offering_id: IDSchema.exactOptional(),
  service_inventory_id: IDSchema.exactOptional(),
  service_offering_id: IDSchema.exactOptional(),
  source_created_at: z.iso.datetime({ offset: true }).exactOptional(),
  source_id: IDSchema.exactOptional(),
  source_ref: z.string().exactOptional(),
  source_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type ServiceOfferingNode = z.infer<typeof ServiceOfferingNodeSchema>

export const ServiceOfferingNodesCollectionSchema = z.object({
  meta: CollectionMetadataSchema.exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  data: z.array(ServiceOfferingNodeSchema).exactOptional(),
})

export type ServiceOfferingNodesCollection = z.infer<typeof ServiceOfferingNodesCollectionSchema>

export const ServiceOfferingsCollectionSchema = z.object({
  meta: CollectionMetadataSchema.exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  data: z.array(ServiceOfferingSchema).exactOptional(),
})

export type ServiceOfferingsCollection = z.infer<typeof ServiceOfferingsCollectionSchema>

export const ServicePlanSchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  create_json_schema: z.object({}).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z
    .string()
    .meta({ examples: ['This is a sample description for a provider'], readOnly: true })
    .exactOptional(),
  extra: z
    .object({})
    .meta({ description: 'Extra information about this object in JSON format', readOnly: true })
    .exactOptional(),
  id: IDSchema.exactOptional(),
  last_seen_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Sample Provider'], readOnly: true })
    .exactOptional(),
  refresh_state_part_id: IDSchema.exactOptional(),
  resource_version: z.string().meta({ readOnly: true }).exactOptional(),
  service_offering_id: IDSchema.exactOptional(),
  source_created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  source_deleted_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  source_id: IDSchema.exactOptional(),
  source_ref: z.uuid().meta({ readOnly: true }).exactOptional(),
  update_json_schema: z.string().meta({ readOnly: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type ServicePlan = z.infer<typeof ServicePlanSchema>

export const ServicePlansCollectionSchema = z.object({
  meta: CollectionMetadataSchema.exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  data: z.array(ServicePlanSchema).exactOptional(),
})

export type ServicePlansCollection = z.infer<typeof ServicePlansCollectionSchema>

export const SourceSchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  id: IDSchema.exactOptional(),
  info: z
    .object({})
    .meta({ examples: ['The version of Tower being used'], readOnly: true })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['The Source Name'], readOnly: true })
    .exactOptional(),
  cloud_connector_id: z
    .string()
    .meta({ examples: ['The GUID of the RedHat connect client being used'], readOnly: true })
    .exactOptional(),
  enabled: z.boolean().default(false).meta({ readOnly: true }).exactOptional(),
  refresh_state: z.string().exactOptional(),
  refresh_started_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  refresh_finished_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  last_refresh_message: z.string().meta({ readOnly: true }).exactOptional(),
  refresh_task_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  availability_status: z
    .string()
    .meta({ examples: ['The availability status of source'] })
    .exactOptional(),
  availability_message: z.string().meta({ readOnly: true }).exactOptional(),
  last_successful_refresh_at: z.iso
    .datetime({ offset: true })
    .meta({ readOnly: true })
    .exactOptional(),
  last_checked_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  last_available_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  previous_sha: z.string().meta({ readOnly: true }).exactOptional(),
  previous_size: z.int().meta({ readOnly: true }).exactOptional(),
  uid: z.string().meta({ readOnly: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type Source = z.infer<typeof SourceSchema>

export const SourcesCollectionSchema = z.object({
  meta: CollectionMetadataSchema.exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  data: z.array(SourceSchema).exactOptional(),
})

export type SourcesCollection = z.infer<typeof SourcesCollectionSchema>

export const TagSchema = z.strictObject({
  tag: z
    .string()
    .meta({ examples: ['/namespace/architecture=x86_64'] })
    .exactOptional(),
})

export type Tag = z.infer<typeof TagSchema>

export const TagsCollectionSchema = z.object({
  meta: CollectionMetadataSchema.exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  data: z.array(TagSchema).exactOptional(),
})

export type TagsCollection = z.infer<typeof TagsCollectionSchema>

export const TaskSchema = z.strictObject({
  archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  completed_at: z.iso.datetime({ offset: true }).exactOptional(),
  input: z
    .object({})
    .meta({ examples: ['Task payload input content'], readOnly: true })
    .exactOptional(),
  output: z
    .object({})
    .meta({ examples: ['Result of Task Execution'] })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  id: UUIDSchema.exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Order Service Plan'] })
    .exactOptional(),
  source_id: IDSchema.exactOptional(),
  state: z
    .enum(['pending', 'queued', 'running', 'timedout', 'completed'])
    .meta({ examples: ['running'] })
    .exactOptional(),
  status: z
    .enum(['ok', 'warn', 'unchanged', 'error'])
    .meta({ examples: ['error'] })
    .exactOptional(),
  type: z
    .string()
    .meta({ examples: ['CloudConnectorTask'] })
    .exactOptional(),
  message: z
    .string()
    .meta({ examples: ['received message starting inventory collection'] })
    .exactOptional(),
  controller_message_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  child_task_id: z.uuid().meta({ readOnly: true }).exactOptional(),
  target_source_ref: z.string().exactOptional(),
  target_type: z.string().exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  owner: z
    .string()
    .meta({ examples: ['jdoe'], readOnly: true })
    .exactOptional(),
})

export type Task = z.infer<typeof TaskSchema>

export const IncrementalRefreshUploadTaskSchema = TaskSchema

export type IncrementalRefreshUploadTask = z.infer<typeof IncrementalRefreshUploadTaskSchema>

export const FullRefreshUploadTaskSchema = TaskSchema

export type FullRefreshUploadTask = z.infer<typeof FullRefreshUploadTaskSchema>

export const CheckAvailabilityTaskSchema = TaskSchema

export type CheckAvailabilityTask = z.infer<typeof CheckAvailabilityTaskSchema>

export const LaunchJobTaskSchema = TaskSchema

export type LaunchJobTask = z.infer<typeof LaunchJobTaskSchema>

export const TowingTaskSchema = TaskSchema

export type TowingTask = z.infer<typeof TowingTaskSchema>

export const FullRefreshPersisterTaskSchema = TaskSchema

export type FullRefreshPersisterTask = z.infer<typeof FullRefreshPersisterTaskSchema>

export const TasksCollectionSchema = z.object({
  meta: CollectionMetadataSchema.exactOptional(),
  links: CollectionLinksSchema.exactOptional(),
  data: z.array(TaskSchema).exactOptional(),
})

export type TasksCollection = z.infer<typeof TasksCollectionSchema>

export const TenantSchema = z.object({
  id: IDSchema.exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Sample Tenant'], readOnly: true })
    .exactOptional(),
  description: z
    .string()
    .meta({ examples: ['Description of the Tenant'], readOnly: true })
    .exactOptional(),
  external_tenant: z
    .string()
    .meta({ examples: ['External tenant identifier'], readOnly: true })
    .exactOptional(),
})

export type Tenant = z.infer<typeof TenantSchema>

export const IDParamsSchema = z.string().regex(/^\d+$/)
export const UUIDParamsSchema = z
  .string()
  .regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)
export const QueryFilterParamsSchema = z.preprocess((val) => {
  if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
  const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
    const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
    return name === undefined ? acc : { ...acc, [name]: value }
  }, {})
  return Object.keys(out).length > 0 ? out : val
}, z.object({}))
export const QueryLimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(1000),
  )
  .default(100)
export const QueryOffsetParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(0),
  )
  .default(0)
export const QuerySortByParamsSchema = z.preprocess((val) => {
  if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
  const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
    const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
    return name === undefined ? acc : { ...acc, [name]: value }
  }, {})
  return Object.keys(out).length > 0 ? out : val
}, z.object({}))

export const UserSecuritySecurityScheme = { type: 'http', scheme: 'basic' }

export const postGraphqlHandler = defineHandler({
  json: GraphQLRequestSchema,
  response: GraphQLResponseSchema,
})

export const getOpenapiJsonHandler = defineHandler({ response: z.object({}) })

export const getServiceCredentialTypesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: ServiceCredentialTypesCollectionSchema,
})

export const getServiceCredentialTypesIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  response: ServiceCredentialTypeSchema,
})

export const getServiceCredentialsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: ServiceCredentialsCollectionSchema,
})

export const getServiceCredentialsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  response: ServiceCredentialSchema,
})

export const getServiceInstancesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: ServiceInstancesCollectionSchema,
})

export const getServiceInstancesIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  response: ServiceInstanceSchema,
})

export const getServiceInventoriesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: ServiceInventoriesCollectionSchema,
})

export const getServiceInventoriesIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  response: ServiceInventorySchema,
})

export const postServiceInventoriesIdTagHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  json: z.array(TagSchema),
  response: z.array(TagSchema),
})

export const getServiceInventoriesIdTagsHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: TagsCollectionSchema,
})

export const postServiceInventoriesIdUntagHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  json: z.array(TagSchema),
})

export const getServiceOfferingNodesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: ServiceOfferingNodesCollectionSchema,
})

export const getServiceOfferingNodesIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  response: ServiceOfferingNodeSchema,
})

export const getServiceOfferingsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: ServiceOfferingsCollectionSchema,
})

export const getServiceOfferingsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  response: ServiceOfferingSchema,
})

export const postServiceOfferingsIdAppliedInventoriesTagsHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  json: AppliedInventoriesParametersServicePlanSchema,
  response: z.array(TagSchema),
})

export const postServiceOfferingsIdOrderHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  json: OrderParametersServiceOfferingSchema,
  response: z.object({ task_id: z.string().exactOptional() }),
})

export const getServiceOfferingsIdServiceInstancesHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: ServiceInstancesCollectionSchema,
})

export const getServiceOfferingsIdServiceOfferingNodesHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: ServiceOfferingNodesCollectionSchema,
})

export const getServiceOfferingsIdServicePlansHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: ServicePlansCollectionSchema,
})

export const getServicePlansHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: ServicePlansCollectionSchema,
})

export const getServicePlansIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  response: ServicePlanSchema,
})

export const getSourcesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: SourcesCollectionSchema,
})

export const getSourcesIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  response: SourceSchema,
})

export const patchSourcesIdRefreshHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
})

export const patchSourcesIdIncrementalRefreshHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
})

export const getSourcesIdServiceInstancesHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: ServiceInstancesCollectionSchema,
})

export const getSourcesIdServiceInventoriesHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: ServiceInventoriesCollectionSchema,
})

export const getSourcesIdServiceOfferingNodesHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: ServiceOfferingNodesCollectionSchema,
})

export const getSourcesIdServiceOfferingsHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: ServiceOfferingsCollectionSchema,
})

export const getSourcesIdServicePlansHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: ServicePlansCollectionSchema,
})

export const getSourcesIdTasksHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d+$/) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: TasksCollectionSchema,
})

export const getTagsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: TagsCollectionSchema,
})

export const getTasksHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    filter: z.object({}).exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: TasksCollectionSchema,
})

export const getTasksIdHandler = defineHandler({
  param: z.object({
    id: z.string().regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
  }),
  response: TaskSchema,
})

export const patchTasksIdHandler = defineHandler({
  param: z.object({
    id: z.string().regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
  }),
  json: TaskSchema,
})
