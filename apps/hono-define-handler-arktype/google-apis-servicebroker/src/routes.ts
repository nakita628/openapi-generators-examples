import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleCloudServicebrokerV1beta1BindingSchema = type({
  'bind_resource?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    'A JSON object that contains data for platform resources associated with\nthe binding to be created.',
  ),
  'binding_id?': type('string').describe(
    'The id of the binding. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.',
  ),
  'createTime?': type('string').describe(
    'Output only. Timestamp for when the binding was created.',
  ),
  'deploymentName?': type('string').describe(
    'Output only. String containing the Deployment Manager deployment name that was created\nfor this binding,',
  ),
  'parameters?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe('Configuration options for the service binding.'),
  'plan_id?': type('string').describe(
    'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
  ),
  'resourceName?': type('string').describe(
    'Output only. The resource name of the binding, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id/bindings/binding_id.',
  ),
  'service_id?': type('string').describe(
    'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
  ),
}).describe('Describes the binding.')

export type GoogleCloudServicebrokerV1beta1Binding =
  typeof GoogleCloudServicebrokerV1beta1BindingSchema.infer

export const GoogleCloudServicebrokerV1beta1BrokerSchema = type({
  'createTime?': type('string').describe('Output only. Timestamp for when the broker was created.'),
  'name?': type('string').describe(
    'Name of the broker in the format:\n<projects>/<project-id>/brokers/<broker>.\nThis allows for multiple brokers per project which can be used to\nenable having custom brokers per GKE cluster, for example.',
  ),
  'title?': type('string').describe(
    'User friendly title of the broker.\nLimited to 1024 characters. Requests with longer titles will be rejected.',
  ),
  'url?': type('string').describe(
    'Output only. URL of the broker OSB-compliant endpoint, for example:\nhttps://servicebroker.googleapis.com/projects/<project>/brokers/<broker>',
  ),
}).describe(
  'Broker represents a consumable collection of Service Registry catalogs\nexposed as an OSB Broker.',
)

export type GoogleCloudServicebrokerV1beta1Broker =
  typeof GoogleCloudServicebrokerV1beta1BrokerSchema.infer

export const GoogleCloudServicebrokerV1beta1CreateBindingResponseSchema = type({
  'credentials?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe('Credentials to use the binding.'),
  'description?': type('string').describe(
    'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
  ),
  'operation?': type('string').describe(
    'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.\nThis broker always executes all create/delete operations asynchronously.',
  ),
  'route_service_url?': type('string').describe(
    'A URL to which the platform may proxy requests for the address sent with\nbind_resource.route',
  ),
  'syslog_drain_url?': type('string').describe('From where to read system logs.'),
  'volume_mounts?': type(
    type({ '[string]': type('unknown').describe('Properties of the object.') }),
  )
    .array()
    .describe('An array of configuration for mounting volumes.'),
}).describe('Response for the `CreateBinding()` method.')

export type GoogleCloudServicebrokerV1beta1CreateBindingResponse =
  typeof GoogleCloudServicebrokerV1beta1CreateBindingResponseSchema.infer

export const GoogleCloudServicebrokerV1beta1CreateServiceInstanceResponseSchema = type({
  'description?': type('string').describe(
    'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
  ),
  'operation?': type('string').describe(
    'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.\nThis broker always will return a non-empty operation on success.',
  ),
}).describe('Response for the `CreateServiceInstance()` method.')

export type GoogleCloudServicebrokerV1beta1CreateServiceInstanceResponse =
  typeof GoogleCloudServicebrokerV1beta1CreateServiceInstanceResponseSchema.infer

export const GoogleCloudServicebrokerV1beta1DashboardClientSchema = type({
  'id?': type('string').describe('The id of the Oauth client that the dashboard will use.'),
  'redirect_uri?': type('string').describe(
    'A URI for the service dashboard.\nValidated by the OAuth token server when the dashboard requests a token.',
  ),
  'secret?': type('string').describe('A secret for the dashboard client.'),
}).describe('Message containing information required to activate Dashboard SSO feature.')

export type GoogleCloudServicebrokerV1beta1DashboardClient =
  typeof GoogleCloudServicebrokerV1beta1DashboardClientSchema.infer

export const GoogleCloudServicebrokerV1beta1DeleteBindingResponseSchema = type({
  'description?': type('string').describe(
    'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
  ),
  'operation?': type('string').describe(
    'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.',
  ),
}).describe('Response for the `DeleteBinding()` method.')

export type GoogleCloudServicebrokerV1beta1DeleteBindingResponse =
  typeof GoogleCloudServicebrokerV1beta1DeleteBindingResponseSchema.infer

export const GoogleCloudServicebrokerV1beta1DeleteServiceInstanceResponseSchema = type({
  'description?': type('string').describe(
    'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
  ),
  'operation?': type('string').describe(
    'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.',
  ),
}).describe('Response for the `DeleteServiceInstance()` method.')

export type GoogleCloudServicebrokerV1beta1DeleteServiceInstanceResponse =
  typeof GoogleCloudServicebrokerV1beta1DeleteServiceInstanceResponseSchema.infer

export const GoogleCloudServicebrokerV1beta1GetBindingResponseSchema = type({
  'credentials?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe('Credentials to use the binding.'),
  'deploymentName?': type('string').describe(
    'String containing the Deployment Manager deployment name that was created\nfor this binding,',
  ),
  'description?': type('string').describe(
    'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
  ),
  'resourceName?': type('string').describe(
    'Output only. The resource name of the binding, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id/bindings/binding_id.',
  ),
  'route_service_url?': type('string').describe(
    'A URL to which the platform may proxy requests for the address sent with\nbind_resource.route',
  ),
  'syslog_drain_url?': type('string').describe('From where to read system logs.'),
  'volume_mounts?': type(
    type({ '[string]': type('unknown').describe('Properties of the object.') }),
  )
    .array()
    .describe('An array of configurations for mounting volumes.'),
}).describe('Response for the `GetBinding()` method.')

export type GoogleCloudServicebrokerV1beta1GetBindingResponse =
  typeof GoogleCloudServicebrokerV1beta1GetBindingResponseSchema.infer

export const GoogleCloudServicebrokerV1beta1ListBindingsResponseSchema = type({
  'bindings?': type(GoogleCloudServicebrokerV1beta1BindingSchema)
    .array()
    .describe('The list of bindings in the instance.'),
  'description?': type('string').describe(
    'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
  ),
  'nextPageToken?': type('string').describe(
    'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
  ),
}).describe('The response for the `ListBindings()` method.')

export type GoogleCloudServicebrokerV1beta1ListBindingsResponse =
  typeof GoogleCloudServicebrokerV1beta1ListBindingsResponseSchema.infer

export const GoogleCloudServicebrokerV1beta1ListBrokersResponseSchema = type({
  'brokers?': type(GoogleCloudServicebrokerV1beta1BrokerSchema)
    .array()
    .describe('The list of brokers in the container.'),
  'nextPageToken?': type('string').describe(
    'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
  ),
}).describe('The response for the `ListBrokers()` method.')

export type GoogleCloudServicebrokerV1beta1ListBrokersResponse =
  typeof GoogleCloudServicebrokerV1beta1ListBrokersResponseSchema.infer

export const GoogleCloudServicebrokerV1beta1PlanSchema = type({
  'bindable?': type('boolean').describe(
    'Specifies whether instances of the service can be bound to applications.\nIf not specified, `Service.bindable` will be presumed.',
  ),
  'description?': type('string').describe('Textual description of the plan. Optional.'),
  'free?': type('boolean').describe('Whether the service is free.'),
  'id?': type('string').describe(
    'ID is a globally unique identifier used to uniquely identify the plan.\nUser must make no presumption about the format of this field.',
  ),
  'metadata?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'A list of metadata for a service offering.\nMetadata is an arbitrary JSON object.',
  ),
  'name?': type('string').describe(
    'User friendly name of the plan.\nThe name must be globally unique within GCP project.\nNote, which is different from ("This must be globally unique within a\nplatform marketplace").',
  ),
  'schemas?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Schema definitions for service instances and bindings for the plan.',
  ),
}).describe('Plan message describes a Service Plan.')

export type GoogleCloudServicebrokerV1beta1Plan =
  typeof GoogleCloudServicebrokerV1beta1PlanSchema.infer

export const GoogleCloudServicebrokerV1beta1ServiceSchema = type({
  'bindable?': type('boolean').describe(
    'Specifies whether instances of the service can be bound to applications.\nRequired.',
  ),
  'binding_retrievable?': type('boolean').describe(
    'Whether the service provides an endpoint to get service bindings.',
  ),
  'bindings_retrievable?': type('boolean').describe(
    'Whether the service provides an endpoint to get service bindings.',
  ),
  'dashboard_client?': GoogleCloudServicebrokerV1beta1DashboardClientSchema.describe(
    'Information to activate Dashboard SSO feature.',
  ),
  'description?': type('string').describe('Textual description of the service. Required.'),
  'id?': type('string').describe(
    'ID is a globally unique identifier used to uniquely identify the service.\nID is an opaque string.',
  ),
  'instances_retrievable?': type('boolean').describe(
    'Whether the service provides an endpoint to get service instances.',
  ),
  'metadata?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'A list of metadata for a service offering.\nMetadata is an arbitrary JSON object.',
  ),
  'name?': type('string').describe(
    'User friendly service name.\nName must match [a-z0-9]+ regexp.\nThe name must be globally unique within GCP project.\nNote, which is different from ("This must be globally unique within a\nplatform marketplace").\nRequired.',
  ),
  'plan_updateable?': type('boolean').describe(
    'Whether the service supports upgrade/downgrade for some plans.',
  ),
  'plans?': type(GoogleCloudServicebrokerV1beta1PlanSchema)
    .array()
    .describe('A list of plans for this service.\nAt least one plan is required.'),
  'tags?': type('string[]').describe(
    'Tags provide a flexible mechanism to expose a classification, attribute, or\nbase technology of a service.',
  ),
}).describe(
  'The resource model mostly follows the Open Service Broker API, as\ndescribed here:\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/_spec.md\nThough due to Google Specifics it has additional optional fields.',
)

export type GoogleCloudServicebrokerV1beta1Service =
  typeof GoogleCloudServicebrokerV1beta1ServiceSchema.infer

export const GoogleCloudServicebrokerV1beta1ListCatalogResponseSchema = type({
  'description?': type('string').describe(
    'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
  ),
  'nextPageToken?': type('string').describe(
    'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
  ),
  'services?': type(GoogleCloudServicebrokerV1beta1ServiceSchema)
    .array()
    .describe('The services available for the requested GCP project.'),
}).describe('Response message for the `ListCatalog()` method.')

export type GoogleCloudServicebrokerV1beta1ListCatalogResponse =
  typeof GoogleCloudServicebrokerV1beta1ListCatalogResponseSchema.infer

export const GoogleCloudServicebrokerV1beta1ServiceInstanceSchema = type({
  'context?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Platform specific contextual information under which the service instance\nis to be provisioned. This replaces organization_guid and space_guid.\nBut can also contain anything.\nCurrently only used for logging context information.',
  ),
  'createTime?': type('string').describe(
    'Output only. Timestamp for when the instance was created.',
  ),
  'deploymentName?': type('string').describe(
    'Output only. String containing the Deployment Manager deployment name that was created\nfor this instance,',
  ),
  'description?': type('string').describe(
    'To return errors when GetInstance call is done via HTTP to be unified with\nother methods.',
  ),
  'instance_id?': type('string').describe(
    'The id of the service instance. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.',
  ),
  'organization_guid?': type('string').describe(
    'The platform GUID for the organization under which the service is to be\nprovisioned.\nRequired.',
  ),
  'parameters?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    'Configuration options for the service instance.\nParameters is JSON object serialized to string.',
  ),
  'plan_id?': type('string').describe(
    'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
  ),
  'previous_values?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe('Used only in UpdateServiceInstance request to optionally specify previous\nfields.'),
  'resourceName?': type('string').describe(
    'Output only. The resource name of the instance, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id',
  ),
  'service_id?': type('string').describe(
    'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
  ),
  'space_guid?': type('string').describe(
    'The identifier for the project space within the platform organization.\nRequired.',
  ),
}).describe('Message describing inputs to Provision and Update Service instance requests.')

export type GoogleCloudServicebrokerV1beta1ServiceInstance =
  typeof GoogleCloudServicebrokerV1beta1ServiceInstanceSchema.infer

export const GoogleCloudServicebrokerV1beta1ListServiceInstancesResponseSchema = type({
  'description?': type('string').describe(
    'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
  ),
  'instances?': type(GoogleCloudServicebrokerV1beta1ServiceInstanceSchema)
    .array()
    .describe('The list of instances in the broker.'),
  'nextPageToken?': type('string').describe(
    'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
  ),
}).describe('The response for the `ListServiceInstances()` method.')

export type GoogleCloudServicebrokerV1beta1ListServiceInstancesResponse =
  typeof GoogleCloudServicebrokerV1beta1ListServiceInstancesResponseSchema.infer

export const GoogleCloudServicebrokerV1beta1OperationSchema = type({
  'description?': type('string').describe('Optional description of the Operation state.'),
  'state?': type('string').describe(
    'The state of the operation.\nValid values are: "in progress", "succeeded", and "failed".',
  ),
}).describe('Describes a long running operation, which conforms to OpenService API.')

export type GoogleCloudServicebrokerV1beta1Operation =
  typeof GoogleCloudServicebrokerV1beta1OperationSchema.infer

export const GoogleCloudServicebrokerV1beta1UpdateServiceInstanceResponseSchema = type({
  'description?': type('string').describe(
    'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
  ),
  'operation?': type('string').describe(
    'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.',
  ),
}).describe('Response for the `UpdateServiceInstance()` method.')

export type GoogleCloudServicebrokerV1beta1UpdateServiceInstanceResponse =
  typeof GoogleCloudServicebrokerV1beta1UpdateServiceInstanceResponseSchema.infer

export const GoogleTypeExprSchema = type({
  'description?': type('string').describe(
    'An optional description of the expression. This is a longer text which\ndescribes the expression, e.g. when hovered over it in a UI.',
  ),
  'expression?': type('string').describe(
    'Textual representation of an expression in\nCommon Expression Language syntax.\n\nThe application context of the containing message determines which\nwell-known feature set of CEL is supported.',
  ),
  'location?': type('string').describe(
    'An optional string indicating the location of the expression for error\nreporting, e.g. a file name and a position in the file.',
  ),
  'title?': type('string').describe(
    'An optional title for the expression, i.e. a short string describing\nits purpose. This can be used e.g. in UIs which allow to enter the\nexpression.',
  ),
}).describe(
  'Represents an expression text. Example:\n\n    title: "User account presence"\n    description: "Determines whether the request has a user account"\n    expression: "size(request.user) > 0"',
)

export type GoogleTypeExpr = typeof GoogleTypeExprSchema.infer

export const GoogleIamV1BindingSchema = type({
  'condition?': GoogleTypeExprSchema.describe(
    'The condition that is associated with this binding.\nNOTE: An unsatisfied condition will not allow user access via current\nbinding. Different bindings, including their conditions, are examined\nindependently.',
  ),
  'members?': type('string[]').describe(
    'Specifies the identities requesting access for a Cloud Platform resource.\n`members` can have the following values:\n\n* `allUsers`: A special identifier that represents anyone who is\n   on the internet; with or without a Google account.\n\n* `allAuthenticatedUsers`: A special identifier that represents anyone\n   who is authenticated with a Google account or a service account.\n\n* `user:{emailid}`: An email address that represents a specific Google\n   account. For example, `alice@example.com` .\n\n\n* `serviceAccount:{emailid}`: An email address that represents a service\n   account. For example, `my-other-app@appspot.gserviceaccount.com`.\n\n* `group:{emailid}`: An email address that represents a Google group.\n   For example, `admins@example.com`.\n\n* `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique\n   identifier) representing a user that has been recently deleted. For\n   example, `alice@example.com?uid=123456789012345678901`. If the user is\n   recovered, this value reverts to `user:{emailid}` and the recovered user\n   retains the role in the binding.\n\n* `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus\n   unique identifier) representing a service account that has been recently\n   deleted. For example,\n   `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`.\n   If the service account is undeleted, this value reverts to\n   `serviceAccount:{emailid}` and the undeleted service account retains the\n   role in the binding.\n\n* `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique\n   identifier) representing a Google group that has been recently\n   deleted. For example, `admins@example.com?uid=123456789012345678901`. If\n   the group is recovered, this value reverts to `group:{emailid}` and the\n   recovered group retains the role in the binding.\n\n\n* `domain:{domain}`: The G Suite domain (primary) that represents all the    users of that domain. For example, `google.com` or `example.com`.\n\n',
  ),
  'role?': type('string').describe(
    'Role that is assigned to `members`.\nFor example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
  ),
}).describe('Associates `members` with a `role`.')

export type GoogleIamV1Binding = typeof GoogleIamV1BindingSchema.infer

export const GoogleIamV1PolicySchema = type({
  'bindings?': type(GoogleIamV1BindingSchema)
    .array()
    .describe(
      'Associates a list of `members` to a `role`. Optionally, may specify a\n`condition` that determines how and when the `bindings` are applied. Each\nof the `bindings` must contain at least one member.',
    ),
  'etag?': type('string').describe(
    '`etag` is used for optimistic concurrency control as a way to help\nprevent simultaneous updates of a policy from overwriting each other.\nIt is strongly suggested that systems make use of the `etag` in the\nread-modify-write cycle to perform policy updates in order to avoid race\nconditions: An `etag` is returned in the response to `getIamPolicy`, and\nsystems are expected to put that etag in the request to `setIamPolicy` to\nensure that their change will be applied to the same version of the policy.\n\n**Important:** If you use IAM Conditions, you must include the `etag` field\nwhenever you call `setIamPolicy`. If you omit this field, then IAM allows\nyou to overwrite a version `3` policy with a version `1` policy, and all of\nthe conditions in the version `3` policy are lost.',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the format of the policy.\n\nValid values are `0`, `1`, and `3`. Requests that specify an invalid value\nare rejected.\n\nAny operation that affects conditional role bindings must specify version\n`3`. This requirement applies to the following operations:\n\n* Getting a policy that includes a conditional role binding\n* Adding a conditional role binding to a policy\n* Changing a conditional role binding in a policy\n* Removing any role binding, with or without a condition, from a policy\n  that includes conditions\n\n**Important:** If you use IAM Conditions, you must include the `etag` field\nwhenever you call `setIamPolicy`. If you omit this field, then IAM allows\nyou to overwrite a version `3` policy with a version `1` policy, and all of\nthe conditions in the version `3` policy are lost.\n\nIf a policy does not include any conditions, operations on that policy may\nspecify any valid version or leave the field unset.',
  ),
}).describe(
  'An Identity and Access Management (IAM) policy, which specifies access\ncontrols for Google Cloud resources.\n\n\nA `Policy` is a collection of `bindings`. A `binding` binds one or more\n`members` to a single `role`. Members can be user accounts, service accounts,\nGoogle groups, and domains (such as G Suite). A `role` is a named list of\npermissions; each `role` can be an IAM predefined role or a user-created\ncustom role.\n\nOptionally, a `binding` can specify a `condition`, which is a logical\nexpression that allows access to a resource only if the expression evaluates\nto `true`. A condition can add constraints based on attributes of the\nrequest, the resource, or both.\n\n**JSON example:**\n\n    {\n      "bindings": [\n        {\n          "role": "roles/resourcemanager.organizationAdmin",\n          "members": [\n            "user:mike@example.com",\n            "group:admins@example.com",\n            "domain:google.com",\n            "serviceAccount:my-project-id@appspot.gserviceaccount.com"\n          ]\n        },\n        {\n          "role": "roles/resourcemanager.organizationViewer",\n          "members": ["user:eve@example.com"],\n          "condition": {\n            "title": "expirable access",\n            "description": "Does not grant access after Sep 2020",\n            "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')",\n          }\n        }\n      ],\n      "etag": "BwWWja0YfJA=",\n      "version": 3\n    }\n\n**YAML example:**\n\n    bindings:\n    - members:\n      - user:mike@example.com\n      - group:admins@example.com\n      - domain:google.com\n      - serviceAccount:my-project-id@appspot.gserviceaccount.com\n      role: roles/resourcemanager.organizationAdmin\n    - members:\n      - user:eve@example.com\n      role: roles/resourcemanager.organizationViewer\n      condition:\n        title: expirable access\n        description: Does not grant access after Sep 2020\n        expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\')\n    - etag: BwWWja0YfJA=\n    - version: 3\n\nFor a description of IAM and its features, see the\n[IAM documentation](https://cloud.google.com/iam/docs/).',
)

export type GoogleIamV1Policy = typeof GoogleIamV1PolicySchema.infer

export const GoogleIamV1SetIamPolicyRequestSchema = type({
  'policy?': GoogleIamV1PolicySchema.describe(
    'REQUIRED: The complete policy to be applied to the `resource`. The size of\nthe policy is limited to a few 10s of KB. An empty policy is a\nvalid policy but certain Cloud Platform services (such as Projects)\nmight reject them.',
  ),
}).describe('Request message for `SetIamPolicy` method.')

export type GoogleIamV1SetIamPolicyRequest = typeof GoogleIamV1SetIamPolicyRequestSchema.infer

export const GoogleIamV1TestIamPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe(
    "The set of permissions to check for the `resource`. Permissions with\nwildcards (such as '*' or 'storage.*') are not allowed. For more\ninformation see\n[IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).",
  ),
}).describe('Request message for `TestIamPermissions` method.')

export type GoogleIamV1TestIamPermissionsRequest =
  typeof GoogleIamV1TestIamPermissionsRequestSchema.infer

export const GoogleIamV1TestIamPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe(
    'A subset of `TestPermissionsRequest.permissions` that the caller is\nallowed.',
  ),
}).describe('Response message for `TestIamPermissions` method.')

export type GoogleIamV1TestIamPermissionsResponse =
  typeof GoogleIamV1TestIamPermissionsResponseSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated\nempty messages in your APIs. A typical example is to use it as the request\nor the response type of an API method. For instance:\n\n    service Foo {\n      rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty);\n    }\n\nThe JSON representation for `Empty` is empty JSON object `{}`.',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  content: { 'application/json': { schema: GoogleCloudServicebrokerV1beta1ServiceInstanceSchema } },
}

export const getV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
      'uploadType?': 'string',
      'callback?': 'string',
      'oauth_token?': 'string',
      '$.xgafv?': "'1' | '2'",
      'alt?': "'json' | 'media' | 'proto'",
      'access_token?': 'string',
      'key?': 'string',
      'upload_protocol?': 'string',
      'quotaUser?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'planId?': 'string',
      'serviceId?': 'string',
    })['~standard'],
  },
})

export const deleteV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
      'uploadType?': 'string',
      'callback?': 'string',
      'oauth_token?': 'string',
      '$.xgafv?': "'1' | '2'",
      'alt?': "'json' | 'media' | 'proto'",
      'access_token?': 'string',
      'key?': 'string',
      'upload_protocol?': 'string',
      'quotaUser?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'acceptsIncomplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'planId?': 'string',
      'serviceId?': 'string',
    })['~standard'],
  },
})

export const patchV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
      'uploadType?': 'string',
      'callback?': 'string',
      'oauth_token?': 'string',
      '$.xgafv?': "'1' | '2'",
      'alt?': "'json' | 'media' | 'proto'",
      'access_token?': 'string',
      'key?': 'string',
      'upload_protocol?': 'string',
      'quotaUser?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'acceptsIncomplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudServicebrokerV1beta1ServiceInstanceSchema['~standard'] },
})

export const getV1beta1NameLastOperationHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
      'uploadType?': 'string',
      'callback?': 'string',
      'oauth_token?': 'string',
      '$.xgafv?': "'1' | '2'",
      'alt?': "'json' | 'media' | 'proto'",
      'access_token?': 'string',
      'key?': 'string',
      'upload_protocol?': 'string',
      'quotaUser?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'operation?': 'string',
      'planId?': 'string',
      'serviceId?': 'string',
    })['~standard'],
  },
})

export const getV1beta1ParentBindingsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
      'uploadType?': 'string',
      'callback?': 'string',
      'oauth_token?': 'string',
      '$.xgafv?': "'1' | '2'",
      'alt?': "'json' | 'media' | 'proto'",
      'access_token?': 'string',
      'key?': 'string',
      'upload_protocol?': 'string',
      'quotaUser?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
})

export const getV1beta1ParentBrokersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
      'uploadType?': 'string',
      'callback?': 'string',
      'oauth_token?': 'string',
      '$.xgafv?': "'1' | '2'",
      'alt?': "'json' | 'media' | 'proto'",
      'access_token?': 'string',
      'key?': 'string',
      'upload_protocol?': 'string',
      'quotaUser?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
})

export const postV1beta1ParentBrokersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
      'uploadType?': 'string',
      'callback?': 'string',
      'oauth_token?': 'string',
      '$.xgafv?': "'1' | '2'",
      'alt?': "'json' | 'media' | 'proto'",
      'access_token?': 'string',
      'key?': 'string',
      'upload_protocol?': 'string',
      'quotaUser?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudServicebrokerV1beta1BrokerSchema['~standard'] },
})

export const getV1beta1ParentInstancesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
      'uploadType?': 'string',
      'callback?': 'string',
      'oauth_token?': 'string',
      '$.xgafv?': "'1' | '2'",
      'alt?': "'json' | 'media' | 'proto'",
      'access_token?': 'string',
      'key?': 'string',
      'upload_protocol?': 'string',
      'quotaUser?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
})

export const putV1beta1ParentServiceBindingsBindingIdHandler = defineHandler({
  param: { '~standard': type({ parent: 'string', binding_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
      'uploadType?': 'string',
      'callback?': 'string',
      'oauth_token?': 'string',
      '$.xgafv?': "'1' | '2'",
      'alt?': "'json' | 'media' | 'proto'",
      'access_token?': 'string',
      'key?': 'string',
      'upload_protocol?': 'string',
      'quotaUser?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'acceptsIncomplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudServicebrokerV1beta1BindingSchema['~standard'] },
})

export const getV1beta1ParentV2CatalogHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
      'uploadType?': 'string',
      'callback?': 'string',
      'oauth_token?': 'string',
      '$.xgafv?': "'1' | '2'",
      'alt?': "'json' | 'media' | 'proto'",
      'access_token?': 'string',
      'key?': 'string',
      'upload_protocol?': 'string',
      'quotaUser?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
})

export const putV1beta1ParentV2ServiceInstancesInstanceIdHandler = defineHandler({
  param: { '~standard': type({ parent: 'string', instance_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
      'uploadType?': 'string',
      'callback?': 'string',
      'oauth_token?': 'string',
      '$.xgafv?': "'1' | '2'",
      'alt?': "'json' | 'media' | 'proto'",
      'access_token?': 'string',
      'key?': 'string',
      'upload_protocol?': 'string',
      'quotaUser?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'acceptsIncomplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudServicebrokerV1beta1ServiceInstanceSchema['~standard'] },
})

export const getV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
      'uploadType?': 'string',
      'callback?': 'string',
      'oauth_token?': 'string',
      '$.xgafv?': "'1' | '2'",
      'alt?': "'json' | 'media' | 'proto'",
      'access_token?': 'string',
      'key?': 'string',
      'upload_protocol?': 'string',
      'quotaUser?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'options.requestedPolicyVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
      'uploadType?': 'string',
      'callback?': 'string',
      'oauth_token?': 'string',
      '$.xgafv?': "'1' | '2'",
      'alt?': "'json' | 'media' | 'proto'",
      'access_token?': 'string',
      'key?': 'string',
      'upload_protocol?': 'string',
      'quotaUser?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleIamV1SetIamPolicyRequestSchema['~standard'] },
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
      'uploadType?': 'string',
      'callback?': 'string',
      'oauth_token?': 'string',
      '$.xgafv?': "'1' | '2'",
      'alt?': "'json' | 'media' | 'proto'",
      'access_token?': 'string',
      'key?': 'string',
      'upload_protocol?': 'string',
      'quotaUser?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleIamV1TestIamPermissionsRequestSchema['~standard'] },
})
