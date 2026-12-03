import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const GoogleCloudServicebrokerV1beta1BindingSchema = Type.Object(
  {
    bind_resource: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'A JSON object that contains data for platform resources associated with\nthe binding to be created.',
      }),
    ),
    binding_id: Type.Optional(
      Type.String({
        description:
          'The id of the binding. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Timestamp for when the binding was created.' }),
    ),
    deploymentName: Type.Optional(
      Type.String({
        description:
          'Output only. String containing the Deployment Manager deployment name that was created\nfor this binding,',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Configuration options for the service binding.',
      }),
    ),
    plan_id: Type.Optional(
      Type.String({
        description:
          'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the binding, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id/bindings/binding_id.',
      }),
    ),
    service_id: Type.Optional(
      Type.String({
        description:
          'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
      }),
    ),
  },
  { ref: 'GoogleCloudServicebrokerV1beta1__Binding', description: 'Describes the binding.' },
)

export type GoogleCloudServicebrokerV1beta1Binding = Static<
  typeof GoogleCloudServicebrokerV1beta1BindingSchema
>

export const GoogleCloudServicebrokerV1beta1BrokerSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Timestamp for when the broker was created.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the broker in the format:\n<projects>/<project-id>/brokers/<broker>.\nThis allows for multiple brokers per project which can be used to\nenable having custom brokers per GKE cluster, for example.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'User friendly title of the broker.\nLimited to 1024 characters. Requests with longer titles will be rejected.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'Output only. URL of the broker OSB-compliant endpoint, for example:\nhttps://servicebroker.googleapis.com/projects/<project>/brokers/<broker>',
      }),
    ),
  },
  {
    ref: 'GoogleCloudServicebrokerV1beta1__Broker',
    description:
      'Broker represents a consumable collection of Service Registry catalogs\nexposed as an OSB Broker.',
  },
)

export type GoogleCloudServicebrokerV1beta1Broker = Static<
  typeof GoogleCloudServicebrokerV1beta1BrokerSchema
>

export const GoogleCloudServicebrokerV1beta1CreateBindingResponseSchema = Type.Object(
  {
    credentials: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Credentials to use the binding.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      }),
    ),
    operation: Type.Optional(
      Type.String({
        description:
          'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.\nThis broker always executes all create/delete operations asynchronously.',
      }),
    ),
    route_service_url: Type.Optional(
      Type.String({
        description:
          'A URL to which the platform may proxy requests for the address sent with\nbind_resource.route',
      }),
    ),
    syslog_drain_url: Type.Optional(
      Type.String({ description: 'From where to read system logs.' }),
    ),
    volume_mounts: Type.Optional(
      Type.Array(
        Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' })),
        { description: 'An array of configuration for mounting volumes.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudServicebrokerV1beta1__CreateBindingResponse',
    description: 'Response for the `CreateBinding()` method.',
  },
)

export type GoogleCloudServicebrokerV1beta1CreateBindingResponse = Static<
  typeof GoogleCloudServicebrokerV1beta1CreateBindingResponseSchema
>

export const GoogleCloudServicebrokerV1beta1CreateServiceInstanceResponseSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      }),
    ),
    operation: Type.Optional(
      Type.String({
        description:
          'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.\nThis broker always will return a non-empty operation on success.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudServicebrokerV1beta1__CreateServiceInstanceResponse',
    description: 'Response for the `CreateServiceInstance()` method.',
  },
)

export type GoogleCloudServicebrokerV1beta1CreateServiceInstanceResponse = Static<
  typeof GoogleCloudServicebrokerV1beta1CreateServiceInstanceResponseSchema
>

export const GoogleCloudServicebrokerV1beta1DashboardClientSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The id of the Oauth client that the dashboard will use.' }),
    ),
    redirect_uri: Type.Optional(
      Type.String({
        description:
          'A URI for the service dashboard.\nValidated by the OAuth token server when the dashboard requests a token.',
      }),
    ),
    secret: Type.Optional(Type.String({ description: 'A secret for the dashboard client.' })),
  },
  {
    ref: 'GoogleCloudServicebrokerV1beta1__DashboardClient',
    description: 'Message containing information required to activate Dashboard SSO feature.',
  },
)

export type GoogleCloudServicebrokerV1beta1DashboardClient = Static<
  typeof GoogleCloudServicebrokerV1beta1DashboardClientSchema
>

export const GoogleCloudServicebrokerV1beta1DeleteBindingResponseSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      }),
    ),
    operation: Type.Optional(
      Type.String({
        description:
          'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudServicebrokerV1beta1__DeleteBindingResponse',
    description: 'Response for the `DeleteBinding()` method.',
  },
)

export type GoogleCloudServicebrokerV1beta1DeleteBindingResponse = Static<
  typeof GoogleCloudServicebrokerV1beta1DeleteBindingResponseSchema
>

export const GoogleCloudServicebrokerV1beta1DeleteServiceInstanceResponseSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      }),
    ),
    operation: Type.Optional(
      Type.String({
        description:
          'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudServicebrokerV1beta1__DeleteServiceInstanceResponse',
    description: 'Response for the `DeleteServiceInstance()` method.',
  },
)

export type GoogleCloudServicebrokerV1beta1DeleteServiceInstanceResponse = Static<
  typeof GoogleCloudServicebrokerV1beta1DeleteServiceInstanceResponseSchema
>

export const GoogleCloudServicebrokerV1beta1GetBindingResponseSchema = Type.Object(
  {
    credentials: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Credentials to use the binding.',
      }),
    ),
    deploymentName: Type.Optional(
      Type.String({
        description:
          'String containing the Deployment Manager deployment name that was created\nfor this binding,',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the binding, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id/bindings/binding_id.',
      }),
    ),
    route_service_url: Type.Optional(
      Type.String({
        description:
          'A URL to which the platform may proxy requests for the address sent with\nbind_resource.route',
      }),
    ),
    syslog_drain_url: Type.Optional(
      Type.String({ description: 'From where to read system logs.' }),
    ),
    volume_mounts: Type.Optional(
      Type.Array(
        Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' })),
        { description: 'An array of configurations for mounting volumes.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudServicebrokerV1beta1__GetBindingResponse',
    description: 'Response for the `GetBinding()` method.',
  },
)

export type GoogleCloudServicebrokerV1beta1GetBindingResponse = Static<
  typeof GoogleCloudServicebrokerV1beta1GetBindingResponseSchema
>

export const GoogleCloudServicebrokerV1beta1ListBindingsResponseSchema = Type.Object(
  {
    bindings: Type.Optional(
      Type.Array(GoogleCloudServicebrokerV1beta1BindingSchema, {
        description: 'The list of bindings in the instance.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
      }),
    ),
  },
  {
    ref: 'GoogleCloudServicebrokerV1beta1__ListBindingsResponse',
    description: 'The response for the `ListBindings()` method.',
  },
)

export type GoogleCloudServicebrokerV1beta1ListBindingsResponse = Static<
  typeof GoogleCloudServicebrokerV1beta1ListBindingsResponseSchema
>

export const GoogleCloudServicebrokerV1beta1ListBrokersResponseSchema = Type.Object(
  {
    brokers: Type.Optional(
      Type.Array(GoogleCloudServicebrokerV1beta1BrokerSchema, {
        description: 'The list of brokers in the container.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
      }),
    ),
  },
  {
    ref: 'GoogleCloudServicebrokerV1beta1__ListBrokersResponse',
    description: 'The response for the `ListBrokers()` method.',
  },
)

export type GoogleCloudServicebrokerV1beta1ListBrokersResponse = Static<
  typeof GoogleCloudServicebrokerV1beta1ListBrokersResponseSchema
>

export const GoogleCloudServicebrokerV1beta1PlanSchema = Type.Object(
  {
    bindable: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether instances of the service can be bound to applications.\nIf not specified, `Service.bindable` will be presumed.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Textual description of the plan. Optional.' }),
    ),
    free: Type.Optional(Type.Boolean({ description: 'Whether the service is free.' })),
    id: Type.Optional(
      Type.String({
        description:
          'ID is a globally unique identifier used to uniquely identify the plan.\nUser must make no presumption about the format of this field.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'A list of metadata for a service offering.\nMetadata is an arbitrary JSON object.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'User friendly name of the plan.\nThe name must be globally unique within GCP project.\nNote, which is different from ("This must be globally unique within a\nplatform marketplace").',
      }),
    ),
    schemas: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Schema definitions for service instances and bindings for the plan.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudServicebrokerV1beta1__Plan',
    description: 'Plan message describes a Service Plan.',
  },
)

export type GoogleCloudServicebrokerV1beta1Plan = Static<
  typeof GoogleCloudServicebrokerV1beta1PlanSchema
>

export const GoogleCloudServicebrokerV1beta1ServiceSchema = Type.Object(
  {
    bindable: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether instances of the service can be bound to applications.\nRequired.',
      }),
    ),
    binding_retrievable: Type.Optional(
      Type.Boolean({
        description: 'Whether the service provides an endpoint to get service bindings.',
      }),
    ),
    bindings_retrievable: Type.Optional(
      Type.Boolean({
        description: 'Whether the service provides an endpoint to get service bindings.',
      }),
    ),
    dashboard_client: Type.Optional(GoogleCloudServicebrokerV1beta1DashboardClientSchema),
    description: Type.Optional(
      Type.String({ description: 'Textual description of the service. Required.' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'ID is a globally unique identifier used to uniquely identify the service.\nID is an opaque string.',
      }),
    ),
    instances_retrievable: Type.Optional(
      Type.Boolean({
        description: 'Whether the service provides an endpoint to get service instances.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'A list of metadata for a service offering.\nMetadata is an arbitrary JSON object.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'User friendly service name.\nName must match [a-z0-9]+ regexp.\nThe name must be globally unique within GCP project.\nNote, which is different from ("This must be globally unique within a\nplatform marketplace").\nRequired.',
      }),
    ),
    plan_updateable: Type.Optional(
      Type.Boolean({
        description: 'Whether the service supports upgrade/downgrade for some plans.',
      }),
    ),
    plans: Type.Optional(
      Type.Array(GoogleCloudServicebrokerV1beta1PlanSchema, {
        description: 'A list of plans for this service.\nAt least one plan is required.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Tags provide a flexible mechanism to expose a classification, attribute, or\nbase technology of a service.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudServicebrokerV1beta1__Service',
    description:
      'The resource model mostly follows the Open Service Broker API, as\ndescribed here:\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/_spec.md\nThough due to Google Specifics it has additional optional fields.',
  },
)

export type GoogleCloudServicebrokerV1beta1Service = Static<
  typeof GoogleCloudServicebrokerV1beta1ServiceSchema
>

export const GoogleCloudServicebrokerV1beta1ListCatalogResponseSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
      }),
    ),
    services: Type.Optional(
      Type.Array(GoogleCloudServicebrokerV1beta1ServiceSchema, {
        description: 'The services available for the requested GCP project.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudServicebrokerV1beta1__ListCatalogResponse',
    description: 'Response message for the `ListCatalog()` method.',
  },
)

export type GoogleCloudServicebrokerV1beta1ListCatalogResponse = Static<
  typeof GoogleCloudServicebrokerV1beta1ListCatalogResponseSchema
>

export const GoogleCloudServicebrokerV1beta1ServiceInstanceSchema = Type.Object(
  {
    context: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Platform specific contextual information under which the service instance\nis to be provisioned. This replaces organization_guid and space_guid.\nBut can also contain anything.\nCurrently only used for logging context information.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Timestamp for when the instance was created.' }),
    ),
    deploymentName: Type.Optional(
      Type.String({
        description:
          'Output only. String containing the Deployment Manager deployment name that was created\nfor this instance,',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'To return errors when GetInstance call is done via HTTP to be unified with\nother methods.',
      }),
    ),
    instance_id: Type.Optional(
      Type.String({
        description:
          'The id of the service instance. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.',
      }),
    ),
    organization_guid: Type.Optional(
      Type.String({
        description:
          'The platform GUID for the organization under which the service is to be\nprovisioned.\nRequired.',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Configuration options for the service instance.\nParameters is JSON object serialized to string.',
      }),
    ),
    plan_id: Type.Optional(
      Type.String({
        description:
          'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
      }),
    ),
    previous_values: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Used only in UpdateServiceInstance request to optionally specify previous\nfields.',
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the instance, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id',
      }),
    ),
    service_id: Type.Optional(
      Type.String({
        description:
          'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
      }),
    ),
    space_guid: Type.Optional(
      Type.String({
        description:
          'The identifier for the project space within the platform organization.\nRequired.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudServicebrokerV1beta1__ServiceInstance',
    description: 'Message describing inputs to Provision and Update Service instance requests.',
  },
)

export type GoogleCloudServicebrokerV1beta1ServiceInstance = Static<
  typeof GoogleCloudServicebrokerV1beta1ServiceInstanceSchema
>

export const GoogleCloudServicebrokerV1beta1ListServiceInstancesResponseSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      }),
    ),
    instances: Type.Optional(
      Type.Array(GoogleCloudServicebrokerV1beta1ServiceInstanceSchema, {
        description: 'The list of instances in the broker.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
      }),
    ),
  },
  {
    ref: 'GoogleCloudServicebrokerV1beta1__ListServiceInstancesResponse',
    description: 'The response for the `ListServiceInstances()` method.',
  },
)

export type GoogleCloudServicebrokerV1beta1ListServiceInstancesResponse = Static<
  typeof GoogleCloudServicebrokerV1beta1ListServiceInstancesResponseSchema
>

export const GoogleCloudServicebrokerV1beta1OperationSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Optional description of the Operation state.' }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          'The state of the operation.\nValid values are: "in progress", "succeeded", and "failed".',
      }),
    ),
  },
  {
    ref: 'GoogleCloudServicebrokerV1beta1__Operation',
    description: 'Describes a long running operation, which conforms to OpenService API.',
  },
)

export type GoogleCloudServicebrokerV1beta1Operation = Static<
  typeof GoogleCloudServicebrokerV1beta1OperationSchema
>

export const GoogleCloudServicebrokerV1beta1UpdateServiceInstanceResponseSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      }),
    ),
    operation: Type.Optional(
      Type.String({
        description:
          'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudServicebrokerV1beta1__UpdateServiceInstanceResponse',
    description: 'Response for the `UpdateServiceInstance()` method.',
  },
)

export type GoogleCloudServicebrokerV1beta1UpdateServiceInstanceResponse = Static<
  typeof GoogleCloudServicebrokerV1beta1UpdateServiceInstanceResponseSchema
>

export const GoogleTypeExprSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'An optional description of the expression. This is a longer text which\ndescribes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'Textual representation of an expression in\nCommon Expression Language syntax.\n\nThe application context of the containing message determines which\nwell-known feature set of CEL is supported.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'An optional string indicating the location of the expression for error\nreporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'An optional title for the expression, i.e. a short string describing\nits purpose. This can be used e.g. in UIs which allow to enter the\nexpression.',
      }),
    ),
  },
  {
    ref: 'GoogleType__Expr',
    description:
      'Represents an expression text. Example:\n\n    title: "User account presence"\n    description: "Determines whether the request has a user account"\n    expression: "size(request.user) > 0"',
  },
)

export type GoogleTypeExpr = Static<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = Type.Object(
  {
    condition: Type.Optional(GoogleTypeExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the identities requesting access for a Cloud Platform resource.\n`members` can have the following values:\n\n* `allUsers`: A special identifier that represents anyone who is\n   on the internet; with or without a Google account.\n\n* `allAuthenticatedUsers`: A special identifier that represents anyone\n   who is authenticated with a Google account or a service account.\n\n* `user:{emailid}`: An email address that represents a specific Google\n   account. For example, `alice@example.com` .\n\n\n* `serviceAccount:{emailid}`: An email address that represents a service\n   account. For example, `my-other-app@appspot.gserviceaccount.com`.\n\n* `group:{emailid}`: An email address that represents a Google group.\n   For example, `admins@example.com`.\n\n* `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique\n   identifier) representing a user that has been recently deleted. For\n   example, `alice@example.com?uid=123456789012345678901`. If the user is\n   recovered, this value reverts to `user:{emailid}` and the recovered user\n   retains the role in the binding.\n\n* `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus\n   unique identifier) representing a service account that has been recently\n   deleted. For example,\n   `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`.\n   If the service account is undeleted, this value reverts to\n   `serviceAccount:{emailid}` and the undeleted service account retains the\n   role in the binding.\n\n* `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique\n   identifier) representing a Google group that has been recently\n   deleted. For example, `admins@example.com?uid=123456789012345678901`. If\n   the group is recovered, this value reverts to `group:{emailid}` and the\n   recovered group retains the role in the binding.\n\n\n* `domain:{domain}`: The G Suite domain (primary) that represents all the    users of that domain. For example, `google.com` or `example.com`.\n\n',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to `members`.\nFor example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { ref: 'GoogleIamV1__Binding', description: 'Associates `members` with a `role`.' },
)

export type GoogleIamV1Binding = Static<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1PolicySchema = Type.Object(
  {
    bindings: Type.Optional(
      Type.Array(GoogleIamV1BindingSchema, {
        description:
          'Associates a list of `members` to a `role`. Optionally, may specify a\n`condition` that determines how and when the `bindings` are applied. Each\nof the `bindings` must contain at least one member.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          '`etag` is used for optimistic concurrency control as a way to help\nprevent simultaneous updates of a policy from overwriting each other.\nIt is strongly suggested that systems make use of the `etag` in the\nread-modify-write cycle to perform policy updates in order to avoid race\nconditions: An `etag` is returned in the response to `getIamPolicy`, and\nsystems are expected to put that etag in the request to `setIamPolicy` to\nensure that their change will be applied to the same version of the policy.\n\n**Important:** If you use IAM Conditions, you must include the `etag` field\nwhenever you call `setIamPolicy`. If you omit this field, then IAM allows\nyou to overwrite a version `3` policy with a version `1` policy, and all of\nthe conditions in the version `3` policy are lost.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Specifies the format of the policy.\n\nValid values are `0`, `1`, and `3`. Requests that specify an invalid value\nare rejected.\n\nAny operation that affects conditional role bindings must specify version\n`3`. This requirement applies to the following operations:\n\n* Getting a policy that includes a conditional role binding\n* Adding a conditional role binding to a policy\n* Changing a conditional role binding in a policy\n* Removing any role binding, with or without a condition, from a policy\n  that includes conditions\n\n**Important:** If you use IAM Conditions, you must include the `etag` field\nwhenever you call `setIamPolicy`. If you omit this field, then IAM allows\nyou to overwrite a version `3` policy with a version `1` policy, and all of\nthe conditions in the version `3` policy are lost.\n\nIf a policy does not include any conditions, operations on that policy may\nspecify any valid version or leave the field unset.',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1__Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access\ncontrols for Google Cloud resources.\n\n\nA `Policy` is a collection of `bindings`. A `binding` binds one or more\n`members` to a single `role`. Members can be user accounts, service accounts,\nGoogle groups, and domains (such as G Suite). A `role` is a named list of\npermissions; each `role` can be an IAM predefined role or a user-created\ncustom role.\n\nOptionally, a `binding` can specify a `condition`, which is a logical\nexpression that allows access to a resource only if the expression evaluates\nto `true`. A condition can add constraints based on attributes of the\nrequest, the resource, or both.\n\n**JSON example:**\n\n    {\n      "bindings": [\n        {\n          "role": "roles/resourcemanager.organizationAdmin",\n          "members": [\n            "user:mike@example.com",\n            "group:admins@example.com",\n            "domain:google.com",\n            "serviceAccount:my-project-id@appspot.gserviceaccount.com"\n          ]\n        },\n        {\n          "role": "roles/resourcemanager.organizationViewer",\n          "members": ["user:eve@example.com"],\n          "condition": {\n            "title": "expirable access",\n            "description": "Does not grant access after Sep 2020",\n            "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')",\n          }\n        }\n      ],\n      "etag": "BwWWja0YfJA=",\n      "version": 3\n    }\n\n**YAML example:**\n\n    bindings:\n    - members:\n      - user:mike@example.com\n      - group:admins@example.com\n      - domain:google.com\n      - serviceAccount:my-project-id@appspot.gserviceaccount.com\n      role: roles/resourcemanager.organizationAdmin\n    - members:\n      - user:eve@example.com\n      role: roles/resourcemanager.organizationViewer\n      condition:\n        title: expirable access\n        description: Does not grant access after Sep 2020\n        expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\')\n    - etag: BwWWja0YfJA=\n    - version: 3\n\nFor a description of IAM and its features, see the\n[IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type GoogleIamV1Policy = Static<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = Type.Object(
  { policy: Type.Optional(GoogleIamV1PolicySchema) },
  {
    ref: 'GoogleIamV1__SetIamPolicyRequest',
    description: 'Request message for `SetIamPolicy` method.',
  },
)

export type GoogleIamV1SetIamPolicyRequest = Static<typeof GoogleIamV1SetIamPolicyRequestSchema>

export const GoogleIamV1TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The set of permissions to check for the `resource`. Permissions with\nwildcards (such as '*' or 'storage.*') are not allowed. For more\ninformation see\n[IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).",
      }),
    ),
  },
  {
    ref: 'GoogleIamV1__TestIamPermissionsRequest',
    description: 'Request message for `TestIamPermissions` method.',
  },
)

export type GoogleIamV1TestIamPermissionsRequest = Static<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A subset of `TestPermissionsRequest.permissions` that the caller is\nallowed.',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1__TestIamPermissionsResponse',
    description: 'Response message for `TestIamPermissions` method.',
  },
)

export type GoogleIamV1TestIamPermissionsResponse = Static<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobuf__Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated\nempty messages in your APIs. A typical example is to use it as the request\nor the response type of an API method. For instance:\n\n    service Foo {\n      rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty);\n    }\n\nThe JSON representation for `Empty` is empty JSON object `{}`.',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')], {
        default: 'json',
      }),
    ),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'true',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'View and manage your data across Google Cloud Platform services',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 accessCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'View and manage your data across Google Cloud Platform services',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const GoogleCloudServicebrokerV1beta1ServiceInstanceRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GoogleCloudServicebrokerV1beta1ServiceInstanceSchema)),
    },
  },
}
