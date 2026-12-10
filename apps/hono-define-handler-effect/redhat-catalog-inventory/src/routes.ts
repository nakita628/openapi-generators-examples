import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AppliedInventoriesParametersServicePlanSchema = Schema.StructWithRest(
  Schema.Struct({
    service_parameters: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'The provider specific parameters needed to compute list of used service inventories',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['service_parameters'].includes(key)),
  ),
)

export type AppliedInventoriesParametersServicePlan = Schema.Schema.Type<
  typeof AppliedInventoriesParametersServicePlanSchema
>

export const CollectionLinksSchema = Schema.Struct({
  first: Schema.optionalKey(Schema.String),
  last: Schema.optionalKey(Schema.String),
  next: Schema.optionalKey(Schema.String),
  prev: Schema.optionalKey(Schema.String),
})

export type CollectionLinks = Schema.Schema.Type<typeof CollectionLinksSchema>

export const CollectionMetadataSchema = Schema.Struct({
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type CollectionMetadata = Schema.Schema.Type<typeof CollectionMetadataSchema>

export const ErrorNotFoundSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['404'] })),
        detail: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Record not found'] }),
        ),
      }),
    ),
  ),
})

export type ErrorNotFound = Schema.Schema.Type<typeof ErrorNotFoundSchema>

export const GraphQLRequestSchema = Schema.Struct({
  query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{}'))).annotate({
    description: 'The GraphQL query',
  }),
  operationName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'If the Query contains several named operations, the operationName controls which one should be executed',
  }),
  variables: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'Optional Query variables' }),
  ),
})

export type GraphQLRequest = Schema.Schema.Type<typeof GraphQLRequestSchema>

export const GraphQLResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Results from the GraphQL query' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'Errors resulting from the GraphQL query',
    }),
  ),
})

export type GraphQLResponse = Schema.Schema.Type<typeof GraphQLResponseSchema>

export const IDSchema = Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
  description: 'ID of the resource',
  readOnly: true,
})

export type ID = Schema.Schema.Type<typeof IDSchema>

export const UUIDSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'UUID of task',
  readOnly: true,
})

export type UUID = Schema.Schema.Type<typeof UUIDSchema>

export const OrderParametersServiceOfferingSchema = Schema.StructWithRest(
  Schema.Struct({
    service_parameters: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'JSON object with provisioning parameters' }),
    ),
    provider_control_parameters: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'The provider specific parameters needed to provision this service. This might include namespaces, special keys',
      }),
    ),
    service_plan_id: Schema.optionalKey(IDSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['service_parameters', 'provider_control_parameters', 'service_plan_id'].includes(key),
    ),
  ),
)

export type OrderParametersServiceOffering = Schema.Schema.Type<
  typeof OrderParametersServiceOfferingSchema
>

export const OrderParametersServicePlanSchema = Schema.StructWithRest(
  Schema.Struct({
    service_parameters: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'JSON object with provisioning parameters' }),
    ),
    provider_control_parameters: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'The provider specific parameters needed to provision this service. This might include namespaces, special keys',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['service_parameters', 'provider_control_parameters'].includes(key),
    ),
  ),
)

export type OrderParametersServicePlan = Schema.Schema.Type<typeof OrderParametersServicePlanSchema>

export const ServiceCredentialSchema = Schema.StructWithRest(
  Schema.Struct({
    archived_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    description: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    id: Schema.optionalKey(IDSchema),
    last_seen_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    refresh_state_part_id: Schema.optionalKey(IDSchema),
    service_credential_type_id: Schema.optionalKey(IDSchema),
    source_created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    source_id: Schema.optionalKey(IDSchema),
    source_ref: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    source_updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    type_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'archived_at',
        'created_at',
        'description',
        'id',
        'last_seen_at',
        'name',
        'refresh_state_part_id',
        'service_credential_type_id',
        'source_created_at',
        'source_id',
        'source_ref',
        'source_updated_at',
        'type_name',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type ServiceCredential = Schema.Schema.Type<typeof ServiceCredentialSchema>

export const ServiceCredentialTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    archived_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    description: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    id: Schema.optionalKey(IDSchema),
    kind: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    last_seen_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    namespace: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    refresh_state_part_id: Schema.optionalKey(IDSchema),
    source_created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    source_deleted_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    source_id: Schema.optionalKey(IDSchema),
    source_ref: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'archived_at',
        'created_at',
        'description',
        'id',
        'kind',
        'last_seen_at',
        'name',
        'namespace',
        'refresh_state_part_id',
        'source_created_at',
        'source_deleted_at',
        'source_id',
        'source_ref',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type ServiceCredentialType = Schema.Schema.Type<typeof ServiceCredentialTypeSchema>

export const ServiceCredentialTypesCollectionSchema = Schema.Struct({
  meta: Schema.optionalKey(CollectionMetadataSchema),
  links: Schema.optionalKey(CollectionLinksSchema),
  data: Schema.optionalKey(Schema.Array(ServiceCredentialTypeSchema)),
})

export type ServiceCredentialTypesCollection = Schema.Schema.Type<
  typeof ServiceCredentialTypesCollectionSchema
>

export const ServiceCredentialsCollectionSchema = Schema.Struct({
  meta: Schema.optionalKey(CollectionMetadataSchema),
  links: Schema.optionalKey(CollectionLinksSchema),
  data: Schema.optionalKey(Schema.Array(ServiceCredentialSchema)),
})

export type ServiceCredentialsCollection = Schema.Schema.Type<
  typeof ServiceCredentialsCollectionSchema
>

export const ServiceInstanceSchema = Schema.StructWithRest(
  Schema.Struct({
    archived_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    external_url: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    extra: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'Extra information about this object in JSON format',
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(IDSchema),
    last_seen_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['Sample ServiceInstance'], readOnly: true }),
    ),
    refresh_state_part_id: Schema.optionalKey(IDSchema),
    root_service_instance_id: Schema.optionalKey(IDSchema),
    service_inventory_id: Schema.optionalKey(IDSchema),
    service_offering_id: Schema.optionalKey(IDSchema),
    service_plan_id: Schema.optionalKey(IDSchema),
    source_created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    source_deleted_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    source_id: Schema.optionalKey(IDSchema),
    source_ref: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'archived_at',
        'created_at',
        'external_url',
        'extra',
        'id',
        'last_seen_at',
        'name',
        'refresh_state_part_id',
        'root_service_instance_id',
        'service_inventory_id',
        'service_offering_id',
        'service_plan_id',
        'source_created_at',
        'source_deleted_at',
        'source_id',
        'source_ref',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type ServiceInstance = Schema.Schema.Type<typeof ServiceInstanceSchema>

export const ServiceInstanceNodeSchema = Schema.StructWithRest(
  Schema.Struct({
    archived_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    extra: Schema.optionalKey(Schema.Struct({})),
    id: Schema.optionalKey(IDSchema),
    last_seen_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    name: Schema.optionalKey(Schema.String),
    refresh_state_part_id: Schema.optionalKey(IDSchema),
    root_service_instance_id: Schema.optionalKey(IDSchema),
    service_instance_id: Schema.optionalKey(IDSchema),
    service_inventory_id: Schema.optionalKey(IDSchema),
    source_created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    source_id: Schema.optionalKey(IDSchema),
    source_ref: Schema.optionalKey(Schema.String),
    source_updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'archived_at',
        'created_at',
        'extra',
        'id',
        'last_seen_at',
        'name',
        'refresh_state_part_id',
        'root_service_instance_id',
        'service_instance_id',
        'service_inventory_id',
        'source_created_at',
        'source_id',
        'source_ref',
        'source_updated_at',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type ServiceInstanceNode = Schema.Schema.Type<typeof ServiceInstanceNodeSchema>

export const ServiceInstanceNodesCollectionSchema = Schema.Struct({
  meta: Schema.optionalKey(CollectionMetadataSchema),
  links: Schema.optionalKey(CollectionLinksSchema),
  data: Schema.optionalKey(Schema.Array(ServiceInstanceNodeSchema)),
})

export type ServiceInstanceNodesCollection = Schema.Schema.Type<
  typeof ServiceInstanceNodesCollectionSchema
>

export const ServiceInstancesCollectionSchema = Schema.Struct({
  meta: Schema.optionalKey(CollectionMetadataSchema),
  links: Schema.optionalKey(CollectionLinksSchema),
  data: Schema.optionalKey(Schema.Array(ServiceInstanceSchema)),
})

export type ServiceInstancesCollection = Schema.Schema.Type<typeof ServiceInstancesCollectionSchema>

export const ServiceInventorySchema = Schema.StructWithRest(
  Schema.Struct({
    archived_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    description: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    extra: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
    id: Schema.optionalKey(IDSchema),
    last_seen_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    refresh_state_part_id: Schema.optionalKey(IDSchema),
    source_created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    source_id: Schema.optionalKey(IDSchema),
    source_ref: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    source_updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'archived_at',
        'created_at',
        'description',
        'extra',
        'id',
        'last_seen_at',
        'name',
        'refresh_state_part_id',
        'source_created_at',
        'source_id',
        'source_ref',
        'source_updated_at',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type ServiceInventory = Schema.Schema.Type<typeof ServiceInventorySchema>

export const ServiceInventoriesCollectionSchema = Schema.Struct({
  meta: Schema.optionalKey(CollectionMetadataSchema),
  links: Schema.optionalKey(CollectionLinksSchema),
  data: Schema.optionalKey(Schema.Array(ServiceInventorySchema)),
})

export type ServiceInventoriesCollection = Schema.Schema.Type<
  typeof ServiceInventoriesCollectionSchema
>

export const ServiceOfferingSchema = Schema.StructWithRest(
  Schema.Struct({
    archived_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        jsonSchemaExamples: ['This is a short description'],
        readOnly: true,
      }),
    ),
    display_name: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['MariaDB (Ephemeral)'], readOnly: true }),
    ),
    distributor: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['Red Hat, Inc.'], readOnly: true }),
    ),
    documentation_url: Schema.optionalKey(
      Schema.String.annotate({
        jsonSchemaExamples: [
          'https://github.com/sclorg/mariadb-container/blob/master/10.2/root/usr/share/container-scripts/mysql/README.md',
        ],
        readOnly: true,
      }),
    ),
    extra: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'Extra information about this object in JSON format',
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(IDSchema),
    last_seen_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    long_description: Schema.optionalKey(
      Schema.String.annotate({
        jsonSchemaExamples: [
          'This template provides a standalone MariaDB server with a database created...',
        ],
        readOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['Sample Service Offering'], readOnly: true }),
    ),
    refresh_state_part_id: Schema.optionalKey(IDSchema),
    service_inventory_id: Schema.optionalKey(IDSchema),
    source_created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    source_deleted_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    source_id: Schema.optionalKey(IDSchema),
    source_ref: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The native reference used by the Source to refer to this object',
        jsonSchemaExamples: ['object-12345_67890'],
        readOnly: true,
      }),
    ),
    support_url: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['https://access.redhat.com'], readOnly: true }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'archived_at',
        'created_at',
        'description',
        'display_name',
        'distributor',
        'documentation_url',
        'extra',
        'id',
        'last_seen_at',
        'long_description',
        'name',
        'refresh_state_part_id',
        'service_inventory_id',
        'source_created_at',
        'source_deleted_at',
        'source_id',
        'source_ref',
        'support_url',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type ServiceOffering = Schema.Schema.Type<typeof ServiceOfferingSchema>

export const ServiceOfferingIconSchema = Schema.StructWithRest(
  Schema.Struct({
    archived_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    data: Schema.optionalKey(
      Schema.String.annotate({ description: 'Raw icon data', readOnly: true }),
    ),
    id: Schema.optionalKey(IDSchema),
    last_seen_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    refresh_state_part_id: Schema.optionalKey(IDSchema),
    source_id: Schema.optionalKey(IDSchema),
    source_ref: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['icon-mariadb'], readOnly: true }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'archived_at',
        'created_at',
        'data',
        'id',
        'last_seen_at',
        'refresh_state_part_id',
        'source_id',
        'source_ref',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type ServiceOfferingIcon = Schema.Schema.Type<typeof ServiceOfferingIconSchema>

export const ServiceOfferingIconsCollectionSchema = Schema.Struct({
  meta: Schema.optionalKey(CollectionMetadataSchema),
  links: Schema.optionalKey(CollectionLinksSchema),
  data: Schema.optionalKey(Schema.Array(ServiceOfferingIconSchema)),
})

export type ServiceOfferingIconsCollection = Schema.Schema.Type<
  typeof ServiceOfferingIconsCollectionSchema
>

export const ServiceOfferingNodeSchema = Schema.StructWithRest(
  Schema.Struct({
    archived_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    extra: Schema.optionalKey(Schema.Struct({})),
    id: Schema.optionalKey(IDSchema),
    last_seen_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    name: Schema.optionalKey(Schema.String),
    refresh_state_part_id: Schema.optionalKey(IDSchema),
    root_service_offering_id: Schema.optionalKey(IDSchema),
    service_inventory_id: Schema.optionalKey(IDSchema),
    service_offering_id: Schema.optionalKey(IDSchema),
    source_created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    source_id: Schema.optionalKey(IDSchema),
    source_ref: Schema.optionalKey(Schema.String),
    source_updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'archived_at',
        'created_at',
        'extra',
        'id',
        'last_seen_at',
        'name',
        'refresh_state_part_id',
        'root_service_offering_id',
        'service_inventory_id',
        'service_offering_id',
        'source_created_at',
        'source_id',
        'source_ref',
        'source_updated_at',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type ServiceOfferingNode = Schema.Schema.Type<typeof ServiceOfferingNodeSchema>

export const ServiceOfferingNodesCollectionSchema = Schema.Struct({
  meta: Schema.optionalKey(CollectionMetadataSchema),
  links: Schema.optionalKey(CollectionLinksSchema),
  data: Schema.optionalKey(Schema.Array(ServiceOfferingNodeSchema)),
})

export type ServiceOfferingNodesCollection = Schema.Schema.Type<
  typeof ServiceOfferingNodesCollectionSchema
>

export const ServiceOfferingsCollectionSchema = Schema.Struct({
  meta: Schema.optionalKey(CollectionMetadataSchema),
  links: Schema.optionalKey(CollectionLinksSchema),
  data: Schema.optionalKey(Schema.Array(ServiceOfferingSchema)),
})

export type ServiceOfferingsCollection = Schema.Schema.Type<typeof ServiceOfferingsCollectionSchema>

export const ServicePlanSchema = Schema.StructWithRest(
  Schema.Struct({
    archived_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    create_json_schema: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        jsonSchemaExamples: ['This is a sample description for a provider'],
        readOnly: true,
      }),
    ),
    extra: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'Extra information about this object in JSON format',
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(IDSchema),
    last_seen_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['Sample Provider'], readOnly: true }),
    ),
    refresh_state_part_id: Schema.optionalKey(IDSchema),
    resource_version: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    service_offering_id: Schema.optionalKey(IDSchema),
    source_created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    source_deleted_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    source_id: Schema.optionalKey(IDSchema),
    source_ref: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
    ),
    update_json_schema: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'archived_at',
        'create_json_schema',
        'created_at',
        'description',
        'extra',
        'id',
        'last_seen_at',
        'name',
        'refresh_state_part_id',
        'resource_version',
        'service_offering_id',
        'source_created_at',
        'source_deleted_at',
        'source_id',
        'source_ref',
        'update_json_schema',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type ServicePlan = Schema.Schema.Type<typeof ServicePlanSchema>

export const ServicePlansCollectionSchema = Schema.Struct({
  meta: Schema.optionalKey(CollectionMetadataSchema),
  links: Schema.optionalKey(CollectionLinksSchema),
  data: Schema.optionalKey(Schema.Array(ServicePlanSchema)),
})

export type ServicePlansCollection = Schema.Schema.Type<typeof ServicePlansCollectionSchema>

export const SourceSchema = Schema.StructWithRest(
  Schema.Struct({
    archived_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    id: Schema.optionalKey(IDSchema),
    info: Schema.optionalKey(
      Schema.Struct({}).annotate({
        jsonSchemaExamples: ['The version of Tower being used'],
        readOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['The Source Name'], readOnly: true }),
    ),
    cloud_connector_id: Schema.optionalKey(
      Schema.String.annotate({
        jsonSchemaExamples: ['The GUID of the RedHat connect client being used'],
        readOnly: true,
      }),
    ),
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      readOnly: true,
    }),
    refresh_state: Schema.optionalKey(Schema.String),
    refresh_started_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    refresh_finished_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    last_refresh_message: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    refresh_task_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
    ),
    availability_status: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['The availability status of source'] }),
    ),
    availability_message: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    last_successful_refresh_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    last_checked_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    last_available_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    previous_sha: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    previous_size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
    ),
    uid: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'archived_at',
        'created_at',
        'id',
        'info',
        'name',
        'cloud_connector_id',
        'enabled',
        'refresh_state',
        'refresh_started_at',
        'refresh_finished_at',
        'last_refresh_message',
        'refresh_task_id',
        'availability_status',
        'availability_message',
        'last_successful_refresh_at',
        'last_checked_at',
        'last_available_at',
        'previous_sha',
        'previous_size',
        'uid',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type Source = Schema.Schema.Type<typeof SourceSchema>

export const SourcesCollectionSchema = Schema.Struct({
  meta: Schema.optionalKey(CollectionMetadataSchema),
  links: Schema.optionalKey(CollectionLinksSchema),
  data: Schema.optionalKey(Schema.Array(SourceSchema)),
})

export type SourcesCollection = Schema.Schema.Type<typeof SourcesCollectionSchema>

export const TagSchema = Schema.StructWithRest(
  Schema.Struct({
    tag: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['/namespace/architecture=x86_64'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['tag'].includes(key))))

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const TagsCollectionSchema = Schema.Struct({
  meta: Schema.optionalKey(CollectionMetadataSchema),
  links: Schema.optionalKey(CollectionLinksSchema),
  data: Schema.optionalKey(Schema.Array(TagSchema)),
})

export type TagsCollection = Schema.Schema.Type<typeof TagsCollectionSchema>

export const TaskSchema = Schema.StructWithRest(
  Schema.Struct({
    archived_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    completed_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    input: Schema.optionalKey(
      Schema.Struct({}).annotate({
        jsonSchemaExamples: ['Task payload input content'],
        readOnly: true,
      }),
    ),
    output: Schema.optionalKey(
      Schema.Struct({}).annotate({ jsonSchemaExamples: ['Result of Task Execution'] }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    id: Schema.optionalKey(UUIDSchema),
    name: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['Order Service Plan'] }),
    ),
    source_id: Schema.optionalKey(IDSchema),
    state: Schema.optionalKey(
      Schema.Literals(['pending', 'queued', 'running', 'timedout', 'completed']).annotate({
        jsonSchemaExamples: ['running'],
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['ok', 'warn', 'unchanged', 'error']).annotate({
        jsonSchemaExamples: ['error'],
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['CloudConnectorTask'] }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({
        jsonSchemaExamples: ['received message starting inventory collection'],
      }),
    ),
    controller_message_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
    ),
    child_task_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
    ),
    target_source_ref: Schema.optionalKey(Schema.String),
    target_type: Schema.optionalKey(Schema.String),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    owner: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['jdoe'], readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'archived_at',
        'completed_at',
        'input',
        'output',
        'created_at',
        'id',
        'name',
        'source_id',
        'state',
        'status',
        'type',
        'message',
        'controller_message_id',
        'child_task_id',
        'target_source_ref',
        'target_type',
        'updated_at',
        'owner',
      ].includes(key),
    ),
  ),
)

export type Task = Schema.Schema.Type<typeof TaskSchema>

export const IncrementalRefreshUploadTaskSchema = TaskSchema

export type IncrementalRefreshUploadTask = Schema.Schema.Type<
  typeof IncrementalRefreshUploadTaskSchema
>

export const FullRefreshUploadTaskSchema = TaskSchema

export type FullRefreshUploadTask = Schema.Schema.Type<typeof FullRefreshUploadTaskSchema>

export const CheckAvailabilityTaskSchema = TaskSchema

export type CheckAvailabilityTask = Schema.Schema.Type<typeof CheckAvailabilityTaskSchema>

export const LaunchJobTaskSchema = TaskSchema

export type LaunchJobTask = Schema.Schema.Type<typeof LaunchJobTaskSchema>

export const TowingTaskSchema = TaskSchema

export type TowingTask = Schema.Schema.Type<typeof TowingTaskSchema>

export const FullRefreshPersisterTaskSchema = TaskSchema

export type FullRefreshPersisterTask = Schema.Schema.Type<typeof FullRefreshPersisterTaskSchema>

export const TasksCollectionSchema = Schema.Struct({
  meta: Schema.optionalKey(CollectionMetadataSchema),
  links: Schema.optionalKey(CollectionLinksSchema),
  data: Schema.optionalKey(Schema.Array(TaskSchema)),
})

export type TasksCollection = Schema.Schema.Type<typeof TasksCollectionSchema>

export const TenantSchema = Schema.Struct({
  id: Schema.optionalKey(IDSchema),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Sample Tenant'], readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Description of the Tenant'], readOnly: true }),
  ),
  external_tenant: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['External tenant identifier'], readOnly: true }),
  ),
})

export type Tenant = Schema.Schema.Type<typeof TenantSchema>

export const IDParamsSchema = Schema.String.check(Schema.isPattern(/^\d+$/))
export const UUIDParamsSchema = Schema.String.check(
  Schema.isPattern(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
)
export const QueryFilterParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
        const out = Object.entries(input).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
          const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
          return name === undefined ? acc : { ...acc, [name]: value }
        }, {})
        return Object.keys(out).length > 0 ? out : input
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Struct({})),
)
export const QueryLimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
export const QueryOffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const QuerySortByParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
        const out = Object.entries(input).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
          const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
          return name === undefined ? acc : { ...acc, [name]: value }
        }, {})
        return Object.keys(out).length > 0 ? out : input
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Struct({})),
)

export const UserSecuritySecurityScheme = { type: 'http', scheme: 'basic' }

export const postGraphqlHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GraphQLRequestSchema),
  response: Schema.toStandardSchemaV1(GraphQLResponseSchema),
})

export const getOpenapiJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getServiceCredentialTypesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Struct({})),
      sort_by: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceCredentialTypesCollectionSchema),
})

export const getServiceCredentialTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  response: Schema.toStandardSchemaV1(ServiceCredentialTypeSchema),
})

export const getServiceCredentialsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Struct({})),
      sort_by: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceCredentialsCollectionSchema),
})

export const getServiceCredentialsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  response: Schema.toStandardSchemaV1(ServiceCredentialSchema),
})

export const getServiceInstancesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Struct({})),
      sort_by: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceInstancesCollectionSchema),
})

export const getServiceInstancesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  response: Schema.toStandardSchemaV1(ServiceInstanceSchema),
})

export const getServiceInventoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Struct({})),
      sort_by: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceInventoriesCollectionSchema),
})

export const getServiceInventoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  response: Schema.toStandardSchemaV1(ServiceInventorySchema),
})

export const postServiceInventoriesIdTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(TagSchema)),
  response: Schema.toStandardSchemaV1(Schema.Array(TagSchema)),
})

export const getServiceInventoriesIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Struct({})),
      sort_by: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagsCollectionSchema),
})

export const postServiceInventoriesIdUntagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(TagSchema)),
})

export const getServiceOfferingNodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Struct({})),
      sort_by: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceOfferingNodesCollectionSchema),
})

export const getServiceOfferingNodesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  response: Schema.toStandardSchemaV1(ServiceOfferingNodeSchema),
})

export const getServiceOfferingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Struct({})),
      sort_by: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceOfferingsCollectionSchema),
})

export const getServiceOfferingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  response: Schema.toStandardSchemaV1(ServiceOfferingSchema),
})

export const postServiceOfferingsIdAppliedInventoriesTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  json: Schema.toStandardSchemaV1(AppliedInventoriesParametersServicePlanSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(TagSchema)),
})

export const postServiceOfferingsIdOrderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  json: Schema.toStandardSchemaV1(OrderParametersServiceOfferingSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ task_id: Schema.optionalKey(Schema.String) }),
  ),
})

export const getServiceOfferingsIdServiceInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Struct({})),
      sort_by: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceInstancesCollectionSchema),
})

export const getServiceOfferingsIdServiceOfferingNodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Struct({})),
      sort_by: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceOfferingNodesCollectionSchema),
})

export const getServiceOfferingsIdServicePlansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Struct({})),
      sort_by: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServicePlansCollectionSchema),
})

export const getServicePlansHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Struct({})),
      sort_by: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServicePlansCollectionSchema),
})

export const getServicePlansIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  response: Schema.toStandardSchemaV1(ServicePlanSchema),
})

export const getSourcesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Struct({})),
      sort_by: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(SourcesCollectionSchema),
})

export const getSourcesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  response: Schema.toStandardSchemaV1(SourceSchema),
})

export const patchSourcesIdRefreshHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
})

export const patchSourcesIdIncrementalRefreshHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
})

export const getSourcesIdServiceInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Struct({})),
      sort_by: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceInstancesCollectionSchema),
})

export const getSourcesIdServiceInventoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Struct({})),
      sort_by: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceInventoriesCollectionSchema),
})

export const getSourcesIdServiceOfferingNodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Struct({})),
      sort_by: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceOfferingNodesCollectionSchema),
})

export const getSourcesIdServiceOfferingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Struct({})),
      sort_by: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceOfferingsCollectionSchema),
})

export const getSourcesIdServicePlansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Struct({})),
      sort_by: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServicePlansCollectionSchema),
})

export const getSourcesIdTasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Struct({})),
      sort_by: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(TasksCollectionSchema),
})

export const getTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Struct({})),
      sort_by: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagsCollectionSchema),
})

export const getTasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Struct({})),
      sort_by: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(TasksCollectionSchema),
})

export const getTasksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskSchema),
})

export const patchTasksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TaskSchema),
})
