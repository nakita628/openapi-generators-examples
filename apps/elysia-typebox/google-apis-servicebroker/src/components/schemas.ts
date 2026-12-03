import { t } from 'elysia'

export const GoogleCloudServicebrokerV1beta1BindingSchema = t.Object(
  {
    bind_resource: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'A JSON object that contains data for platform resources associated with\nthe binding to be created.',
      }),
    ),
    binding_id: t.Optional(
      t.String({
        description:
          'The id of the binding. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.',
      }),
    ),
    createTime: t.Optional(
      t.String({ description: 'Output only. Timestamp for when the binding was created.' }),
    ),
    deploymentName: t.Optional(
      t.String({
        description:
          'Output only. String containing the Deployment Manager deployment name that was created\nfor this binding,',
      }),
    ),
    parameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Configuration options for the service binding.',
      }),
    ),
    plan_id: t.Optional(
      t.String({
        description:
          'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
      }),
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'Output only. The resource name of the binding, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id/bindings/binding_id.',
      }),
    ),
    service_id: t.Optional(
      t.String({
        description:
          'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
      }),
    ),
  },
  { description: 'Describes the binding.' },
)

export const GoogleCloudServicebrokerV1beta1BrokerSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'Output only. Timestamp for when the broker was created.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of the broker in the format:\n<projects>/<project-id>/brokers/<broker>.\nThis allows for multiple brokers per project which can be used to\nenable having custom brokers per GKE cluster, for example.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'User friendly title of the broker.\nLimited to 1024 characters. Requests with longer titles will be rejected.',
      }),
    ),
    url: t.Optional(
      t.String({
        description:
          'Output only. URL of the broker OSB-compliant endpoint, for example:\nhttps://servicebroker.googleapis.com/projects/<project>/brokers/<broker>',
      }),
    ),
  },
  {
    description:
      'Broker represents a consumable collection of Service Registry catalogs\nexposed as an OSB Broker.',
  },
)

export const GoogleCloudServicebrokerV1beta1CreateBindingResponseSchema = t.Object(
  {
    credentials: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'Credentials to use the binding.' }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      }),
    ),
    operation: t.Optional(
      t.String({
        description:
          'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.\nThis broker always executes all create/delete operations asynchronously.',
      }),
    ),
    route_service_url: t.Optional(
      t.String({
        description:
          'A URL to which the platform may proxy requests for the address sent with\nbind_resource.route',
      }),
    ),
    syslog_drain_url: t.Optional(t.String({ description: 'From where to read system logs.' })),
    volume_mounts: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description: 'An array of configuration for mounting volumes.',
      }),
    ),
  },
  { description: 'Response for the `CreateBinding()` method.' },
)

export const GoogleCloudServicebrokerV1beta1CreateServiceInstanceResponseSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      }),
    ),
    operation: t.Optional(
      t.String({
        description:
          'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.\nThis broker always will return a non-empty operation on success.',
      }),
    ),
  },
  { description: 'Response for the `CreateServiceInstance()` method.' },
)

export const GoogleCloudServicebrokerV1beta1DashboardClientSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: 'The id of the Oauth client that the dashboard will use.' }),
    ),
    redirect_uri: t.Optional(
      t.String({
        description:
          'A URI for the service dashboard.\nValidated by the OAuth token server when the dashboard requests a token.',
      }),
    ),
    secret: t.Optional(t.String({ description: 'A secret for the dashboard client.' })),
  },
  { description: 'Message containing information required to activate Dashboard SSO feature.' },
)

export const GoogleCloudServicebrokerV1beta1DeleteBindingResponseSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      }),
    ),
    operation: t.Optional(
      t.String({
        description:
          'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.',
      }),
    ),
  },
  { description: 'Response for the `DeleteBinding()` method.' },
)

export const GoogleCloudServicebrokerV1beta1DeleteServiceInstanceResponseSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      }),
    ),
    operation: t.Optional(
      t.String({
        description:
          'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.',
      }),
    ),
  },
  { description: 'Response for the `DeleteServiceInstance()` method.' },
)

export const GoogleCloudServicebrokerV1beta1GetBindingResponseSchema = t.Object(
  {
    credentials: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'Credentials to use the binding.' }),
    ),
    deploymentName: t.Optional(
      t.String({
        description:
          'String containing the Deployment Manager deployment name that was created\nfor this binding,',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      }),
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'Output only. The resource name of the binding, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id/bindings/binding_id.',
      }),
    ),
    route_service_url: t.Optional(
      t.String({
        description:
          'A URL to which the platform may proxy requests for the address sent with\nbind_resource.route',
      }),
    ),
    syslog_drain_url: t.Optional(t.String({ description: 'From where to read system logs.' })),
    volume_mounts: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description: 'An array of configurations for mounting volumes.',
      }),
    ),
  },
  { description: 'Response for the `GetBinding()` method.' },
)

export const GoogleCloudServicebrokerV1beta1ListBindingsResponseSchema = t.Object(
  {
    bindings: t.Optional(
      t.Array(GoogleCloudServicebrokerV1beta1BindingSchema, {
        description: 'The list of bindings in the instance.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
      }),
    ),
  },
  { description: 'The response for the `ListBindings()` method.' },
)

export const GoogleCloudServicebrokerV1beta1ListBrokersResponseSchema = t.Object(
  {
    brokers: t.Optional(
      t.Array(GoogleCloudServicebrokerV1beta1BrokerSchema, {
        description: 'The list of brokers in the container.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
      }),
    ),
  },
  { description: 'The response for the `ListBrokers()` method.' },
)

export const GoogleCloudServicebrokerV1beta1PlanSchema = t.Object(
  {
    bindable: t.Optional(
      t.Boolean({
        description:
          'Specifies whether instances of the service can be bound to applications.\nIf not specified, `Service.bindable` will be presumed.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Textual description of the plan. Optional.' }),
    ),
    free: t.Optional(t.Boolean({ description: 'Whether the service is free.' })),
    id: t.Optional(
      t.String({
        description:
          'ID is a globally unique identifier used to uniquely identify the plan.\nUser must make no presumption about the format of this field.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'A list of metadata for a service offering.\nMetadata is an arbitrary JSON object.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'User friendly name of the plan.\nThe name must be globally unique within GCP project.\nNote, which is different from ("This must be globally unique within a\nplatform marketplace").',
      }),
    ),
    schemas: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Schema definitions for service instances and bindings for the plan.',
      }),
    ),
  },
  { description: 'Plan message describes a Service Plan.' },
)

export const GoogleCloudServicebrokerV1beta1ServiceSchema = t.Object(
  {
    bindable: t.Optional(
      t.Boolean({
        description:
          'Specifies whether instances of the service can be bound to applications.\nRequired.',
      }),
    ),
    binding_retrievable: t.Optional(
      t.Boolean({
        description: 'Whether the service provides an endpoint to get service bindings.',
      }),
    ),
    bindings_retrievable: t.Optional(
      t.Boolean({
        description: 'Whether the service provides an endpoint to get service bindings.',
      }),
    ),
    dashboard_client: t.Optional(GoogleCloudServicebrokerV1beta1DashboardClientSchema),
    description: t.Optional(
      t.String({ description: 'Textual description of the service. Required.' }),
    ),
    id: t.Optional(
      t.String({
        description:
          'ID is a globally unique identifier used to uniquely identify the service.\nID is an opaque string.',
      }),
    ),
    instances_retrievable: t.Optional(
      t.Boolean({
        description: 'Whether the service provides an endpoint to get service instances.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'A list of metadata for a service offering.\nMetadata is an arbitrary JSON object.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'User friendly service name.\nName must match [a-z0-9]+ regexp.\nThe name must be globally unique within GCP project.\nNote, which is different from ("This must be globally unique within a\nplatform marketplace").\nRequired.',
      }),
    ),
    plan_updateable: t.Optional(
      t.Boolean({ description: 'Whether the service supports upgrade/downgrade for some plans.' }),
    ),
    plans: t.Optional(
      t.Array(GoogleCloudServicebrokerV1beta1PlanSchema, {
        description: 'A list of plans for this service.\nAt least one plan is required.',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          'Tags provide a flexible mechanism to expose a classification, attribute, or\nbase technology of a service.',
      }),
    ),
  },
  {
    description:
      'The resource model mostly follows the Open Service Broker API, as\ndescribed here:\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/_spec.md\nThough due to Google Specifics it has additional optional fields.',
  },
)

export const GoogleCloudServicebrokerV1beta1ListCatalogResponseSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
      }),
    ),
    services: t.Optional(
      t.Array(GoogleCloudServicebrokerV1beta1ServiceSchema, {
        description: 'The services available for the requested GCP project.',
      }),
    ),
  },
  { description: 'Response message for the `ListCatalog()` method.' },
)

export const GoogleCloudServicebrokerV1beta1ServiceInstanceSchema = t.Object(
  {
    context: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Platform specific contextual information under which the service instance\nis to be provisioned. This replaces organization_guid and space_guid.\nBut can also contain anything.\nCurrently only used for logging context information.',
      }),
    ),
    createTime: t.Optional(
      t.String({ description: 'Output only. Timestamp for when the instance was created.' }),
    ),
    deploymentName: t.Optional(
      t.String({
        description:
          'Output only. String containing the Deployment Manager deployment name that was created\nfor this instance,',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'To return errors when GetInstance call is done via HTTP to be unified with\nother methods.',
      }),
    ),
    instance_id: t.Optional(
      t.String({
        description:
          'The id of the service instance. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.',
      }),
    ),
    organization_guid: t.Optional(
      t.String({
        description:
          'The platform GUID for the organization under which the service is to be\nprovisioned.\nRequired.',
      }),
    ),
    parameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Configuration options for the service instance.\nParameters is JSON object serialized to string.',
      }),
    ),
    plan_id: t.Optional(
      t.String({
        description:
          'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
      }),
    ),
    previous_values: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Used only in UpdateServiceInstance request to optionally specify previous\nfields.',
      }),
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'Output only. The resource name of the instance, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id',
      }),
    ),
    service_id: t.Optional(
      t.String({
        description:
          'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
      }),
    ),
    space_guid: t.Optional(
      t.String({
        description:
          'The identifier for the project space within the platform organization.\nRequired.',
      }),
    ),
  },
  { description: 'Message describing inputs to Provision and Update Service instance requests.' },
)

export const GoogleCloudServicebrokerV1beta1ListServiceInstancesResponseSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      }),
    ),
    instances: t.Optional(
      t.Array(GoogleCloudServicebrokerV1beta1ServiceInstanceSchema, {
        description: 'The list of instances in the broker.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
      }),
    ),
  },
  { description: 'The response for the `ListServiceInstances()` method.' },
)

export const GoogleCloudServicebrokerV1beta1OperationSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Optional description of the Operation state.' }),
    ),
    state: t.Optional(
      t.String({
        description:
          'The state of the operation.\nValid values are: "in progress", "succeeded", and "failed".',
      }),
    ),
  },
  { description: 'Describes a long running operation, which conforms to OpenService API.' },
)

export const GoogleCloudServicebrokerV1beta1UpdateServiceInstanceResponseSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      }),
    ),
    operation: t.Optional(
      t.String({
        description:
          'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.',
      }),
    ),
  },
  { description: 'Response for the `UpdateServiceInstance()` method.' },
)

export const GoogleTypeExprSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'An optional description of the expression. This is a longer text which\ndescribes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: t.Optional(
      t.String({
        description:
          'Textual representation of an expression in\nCommon Expression Language syntax.\n\nThe application context of the containing message determines which\nwell-known feature set of CEL is supported.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'An optional string indicating the location of the expression for error\nreporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'An optional title for the expression, i.e. a short string describing\nits purpose. This can be used e.g. in UIs which allow to enter the\nexpression.',
      }),
    ),
  },
  {
    description:
      'Represents an expression text. Example:\n\n    title: "User account presence"\n    description: "Determines whether the request has a user account"\n    expression: "size(request.user) > 0"',
  },
)

export const GoogleIamV1BindingSchema = t.Object(
  {
    condition: t.Optional(GoogleTypeExprSchema),
    members: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the identities requesting access for a Cloud Platform resource.\n`members` can have the following values:\n\n* `allUsers`: A special identifier that represents anyone who is\n   on the internet; with or without a Google account.\n\n* `allAuthenticatedUsers`: A special identifier that represents anyone\n   who is authenticated with a Google account or a service account.\n\n* `user:{emailid}`: An email address that represents a specific Google\n   account. For example, `alice@example.com` .\n\n\n* `serviceAccount:{emailid}`: An email address that represents a service\n   account. For example, `my-other-app@appspot.gserviceaccount.com`.\n\n* `group:{emailid}`: An email address that represents a Google group.\n   For example, `admins@example.com`.\n\n* `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique\n   identifier) representing a user that has been recently deleted. For\n   example, `alice@example.com?uid=123456789012345678901`. If the user is\n   recovered, this value reverts to `user:{emailid}` and the recovered user\n   retains the role in the binding.\n\n* `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus\n   unique identifier) representing a service account that has been recently\n   deleted. For example,\n   `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`.\n   If the service account is undeleted, this value reverts to\n   `serviceAccount:{emailid}` and the undeleted service account retains the\n   role in the binding.\n\n* `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique\n   identifier) representing a Google group that has been recently\n   deleted. For example, `admins@example.com?uid=123456789012345678901`. If\n   the group is recovered, this value reverts to `group:{emailid}` and the\n   recovered group retains the role in the binding.\n\n\n* `domain:{domain}`: The G Suite domain (primary) that represents all the    users of that domain. For example, `google.com` or `example.com`.\n\n',
      }),
    ),
    role: t.Optional(
      t.String({
        description:
          'Role that is assigned to `members`.\nFor example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { description: 'Associates `members` with a `role`.' },
)

export const GoogleIamV1PolicySchema = t.Object(
  {
    bindings: t.Optional(
      t.Array(GoogleIamV1BindingSchema, {
        description:
          'Associates a list of `members` to a `role`. Optionally, may specify a\n`condition` that determines how and when the `bindings` are applied. Each\nof the `bindings` must contain at least one member.',
      }),
    ),
    etag: t.Optional(
      t.String({
        format: 'byte',
        description:
          '`etag` is used for optimistic concurrency control as a way to help\nprevent simultaneous updates of a policy from overwriting each other.\nIt is strongly suggested that systems make use of the `etag` in the\nread-modify-write cycle to perform policy updates in order to avoid race\nconditions: An `etag` is returned in the response to `getIamPolicy`, and\nsystems are expected to put that etag in the request to `setIamPolicy` to\nensure that their change will be applied to the same version of the policy.\n\n**Important:** If you use IAM Conditions, you must include the `etag` field\nwhenever you call `setIamPolicy`. If you omit this field, then IAM allows\nyou to overwrite a version `3` policy with a version `1` policy, and all of\nthe conditions in the version `3` policy are lost.',
      }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the format of the policy.\n\nValid values are `0`, `1`, and `3`. Requests that specify an invalid value\nare rejected.\n\nAny operation that affects conditional role bindings must specify version\n`3`. This requirement applies to the following operations:\n\n* Getting a policy that includes a conditional role binding\n* Adding a conditional role binding to a policy\n* Changing a conditional role binding in a policy\n* Removing any role binding, with or without a condition, from a policy\n  that includes conditions\n\n**Important:** If you use IAM Conditions, you must include the `etag` field\nwhenever you call `setIamPolicy`. If you omit this field, then IAM allows\nyou to overwrite a version `3` policy with a version `1` policy, and all of\nthe conditions in the version `3` policy are lost.\n\nIf a policy does not include any conditions, operations on that policy may\nspecify any valid version or leave the field unset.',
      }),
    ),
  },
  {
    description:
      'An Identity and Access Management (IAM) policy, which specifies access\ncontrols for Google Cloud resources.\n\n\nA `Policy` is a collection of `bindings`. A `binding` binds one or more\n`members` to a single `role`. Members can be user accounts, service accounts,\nGoogle groups, and domains (such as G Suite). A `role` is a named list of\npermissions; each `role` can be an IAM predefined role or a user-created\ncustom role.\n\nOptionally, a `binding` can specify a `condition`, which is a logical\nexpression that allows access to a resource only if the expression evaluates\nto `true`. A condition can add constraints based on attributes of the\nrequest, the resource, or both.\n\n**JSON example:**\n\n    {\n      "bindings": [\n        {\n          "role": "roles/resourcemanager.organizationAdmin",\n          "members": [\n            "user:mike@example.com",\n            "group:admins@example.com",\n            "domain:google.com",\n            "serviceAccount:my-project-id@appspot.gserviceaccount.com"\n          ]\n        },\n        {\n          "role": "roles/resourcemanager.organizationViewer",\n          "members": ["user:eve@example.com"],\n          "condition": {\n            "title": "expirable access",\n            "description": "Does not grant access after Sep 2020",\n            "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')",\n          }\n        }\n      ],\n      "etag": "BwWWja0YfJA=",\n      "version": 3\n    }\n\n**YAML example:**\n\n    bindings:\n    - members:\n      - user:mike@example.com\n      - group:admins@example.com\n      - domain:google.com\n      - serviceAccount:my-project-id@appspot.gserviceaccount.com\n      role: roles/resourcemanager.organizationAdmin\n    - members:\n      - user:eve@example.com\n      role: roles/resourcemanager.organizationViewer\n      condition:\n        title: expirable access\n        description: Does not grant access after Sep 2020\n        expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\')\n    - etag: BwWWja0YfJA=\n    - version: 3\n\nFor a description of IAM and its features, see the\n[IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export const GoogleIamV1SetIamPolicyRequestSchema = t.Object(
  { policy: t.Optional(GoogleIamV1PolicySchema) },
  { description: 'Request message for `SetIamPolicy` method.' },
)

export const GoogleIamV1TestIamPermissionsRequestSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          "The set of permissions to check for the `resource`. Permissions with\nwildcards (such as '*' or 'storage.*') are not allowed. For more\ninformation see\n[IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).",
      }),
    ),
  },
  { description: 'Request message for `TestIamPermissions` method.' },
)

export const GoogleIamV1TestIamPermissionsResponseSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'A subset of `TestPermissionsRequest.permissions` that the caller is\nallowed.',
      }),
    ),
  },
  { description: 'Response message for `TestIamPermissions` method.' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated\nempty messages in your APIs. A typical example is to use it as the request\nor the response type of an API method. For instance:\n\n    service Foo {\n      rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty);\n    }\n\nThe JSON representation for `Empty` is empty JSON object `{}`.',
  },
)
