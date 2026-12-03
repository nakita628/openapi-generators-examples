import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleCloudServicebrokerV1beta1BindingSchema = v.pipe(
  v.partial(
    v.object({
      bind_resource: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'A JSON object that contains data for platform resources associated with\nthe binding to be created.',
        ),
      ),
      binding_id: v.pipe(
        v.string(),
        v.description(
          'The id of the binding. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp for when the binding was created.'),
      ),
      deploymentName: v.pipe(
        v.string(),
        v.description(
          'Output only. String containing the Deployment Manager deployment name that was created\nfor this binding,',
        ),
      ),
      parameters: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('Configuration options for the service binding.'),
      ),
      plan_id: v.pipe(
        v.string(),
        v.description(
          'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
        ),
      ),
      resourceName: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the binding, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id/bindings/binding_id.',
        ),
      ),
      service_id: v.pipe(
        v.string(),
        v.description(
          'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
        ),
      ),
    }),
  ),
  v.description('Describes the binding.'),
)

export type GoogleCloudServicebrokerV1beta1Binding = v.InferOutput<
  typeof GoogleCloudServicebrokerV1beta1BindingSchema
>

export const GoogleCloudServicebrokerV1beta1BrokerSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp for when the broker was created.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the broker in the format:\n<projects>/<project-id>/brokers/<broker>.\nThis allows for multiple brokers per project which can be used to\nenable having custom brokers per GKE cluster, for example.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'User friendly title of the broker.\nLimited to 1024 characters. Requests with longer titles will be rejected.',
        ),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'Output only. URL of the broker OSB-compliant endpoint, for example:\nhttps://servicebroker.googleapis.com/projects/<project>/brokers/<broker>',
        ),
      ),
    }),
  ),
  v.description(
    'Broker represents a consumable collection of Service Registry catalogs\nexposed as an OSB Broker.',
  ),
)

export type GoogleCloudServicebrokerV1beta1Broker = v.InferOutput<
  typeof GoogleCloudServicebrokerV1beta1BrokerSchema
>

export const GoogleCloudServicebrokerV1beta1CreateBindingResponseSchema = v.pipe(
  v.partial(
    v.object({
      credentials: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('Credentials to use the binding.'),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
        ),
      ),
      operation: v.pipe(
        v.string(),
        v.description(
          'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.\nThis broker always executes all create/delete operations asynchronously.',
        ),
      ),
      route_service_url: v.pipe(
        v.string(),
        v.description(
          'A URL to which the platform may proxy requests for the address sent with\nbind_resource.route',
        ),
      ),
      syslog_drain_url: v.pipe(v.string(), v.description('From where to read system logs.')),
      volume_mounts: v.pipe(
        v.array(v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.')))),
        v.description('An array of configuration for mounting volumes.'),
      ),
    }),
  ),
  v.description('Response for the `CreateBinding()` method.'),
)

export type GoogleCloudServicebrokerV1beta1CreateBindingResponse = v.InferOutput<
  typeof GoogleCloudServicebrokerV1beta1CreateBindingResponseSchema
>

export const GoogleCloudServicebrokerV1beta1CreateServiceInstanceResponseSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
        ),
      ),
      operation: v.pipe(
        v.string(),
        v.description(
          'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.\nThis broker always will return a non-empty operation on success.',
        ),
      ),
    }),
  ),
  v.description('Response for the `CreateServiceInstance()` method.'),
)

export type GoogleCloudServicebrokerV1beta1CreateServiceInstanceResponse = v.InferOutput<
  typeof GoogleCloudServicebrokerV1beta1CreateServiceInstanceResponseSchema
>

export const GoogleCloudServicebrokerV1beta1DashboardClientSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The id of the Oauth client that the dashboard will use.'),
      ),
      redirect_uri: v.pipe(
        v.string(),
        v.description(
          'A URI for the service dashboard.\nValidated by the OAuth token server when the dashboard requests a token.',
        ),
      ),
      secret: v.pipe(v.string(), v.description('A secret for the dashboard client.')),
    }),
  ),
  v.description('Message containing information required to activate Dashboard SSO feature.'),
)

export type GoogleCloudServicebrokerV1beta1DashboardClient = v.InferOutput<
  typeof GoogleCloudServicebrokerV1beta1DashboardClientSchema
>

export const GoogleCloudServicebrokerV1beta1DeleteBindingResponseSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
        ),
      ),
      operation: v.pipe(
        v.string(),
        v.description(
          'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.',
        ),
      ),
    }),
  ),
  v.description('Response for the `DeleteBinding()` method.'),
)

export type GoogleCloudServicebrokerV1beta1DeleteBindingResponse = v.InferOutput<
  typeof GoogleCloudServicebrokerV1beta1DeleteBindingResponseSchema
>

export const GoogleCloudServicebrokerV1beta1DeleteServiceInstanceResponseSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
        ),
      ),
      operation: v.pipe(
        v.string(),
        v.description(
          'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.',
        ),
      ),
    }),
  ),
  v.description('Response for the `DeleteServiceInstance()` method.'),
)

export type GoogleCloudServicebrokerV1beta1DeleteServiceInstanceResponse = v.InferOutput<
  typeof GoogleCloudServicebrokerV1beta1DeleteServiceInstanceResponseSchema
>

export const GoogleCloudServicebrokerV1beta1GetBindingResponseSchema = v.pipe(
  v.partial(
    v.object({
      credentials: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('Credentials to use the binding.'),
      ),
      deploymentName: v.pipe(
        v.string(),
        v.description(
          'String containing the Deployment Manager deployment name that was created\nfor this binding,',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
        ),
      ),
      resourceName: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the binding, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id/bindings/binding_id.',
        ),
      ),
      route_service_url: v.pipe(
        v.string(),
        v.description(
          'A URL to which the platform may proxy requests for the address sent with\nbind_resource.route',
        ),
      ),
      syslog_drain_url: v.pipe(v.string(), v.description('From where to read system logs.')),
      volume_mounts: v.pipe(
        v.array(v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.')))),
        v.description('An array of configurations for mounting volumes.'),
      ),
    }),
  ),
  v.description('Response for the `GetBinding()` method.'),
)

export type GoogleCloudServicebrokerV1beta1GetBindingResponse = v.InferOutput<
  typeof GoogleCloudServicebrokerV1beta1GetBindingResponseSchema
>

export const GoogleCloudServicebrokerV1beta1ListBindingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      bindings: v.pipe(
        v.array(GoogleCloudServicebrokerV1beta1BindingSchema),
        v.description('The list of bindings in the instance.'),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
        ),
      ),
    }),
  ),
  v.description('The response for the `ListBindings()` method.'),
)

export type GoogleCloudServicebrokerV1beta1ListBindingsResponse = v.InferOutput<
  typeof GoogleCloudServicebrokerV1beta1ListBindingsResponseSchema
>

export const GoogleCloudServicebrokerV1beta1ListBrokersResponseSchema = v.pipe(
  v.partial(
    v.object({
      brokers: v.pipe(
        v.array(GoogleCloudServicebrokerV1beta1BrokerSchema),
        v.description('The list of brokers in the container.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
        ),
      ),
    }),
  ),
  v.description('The response for the `ListBrokers()` method.'),
)

export type GoogleCloudServicebrokerV1beta1ListBrokersResponse = v.InferOutput<
  typeof GoogleCloudServicebrokerV1beta1ListBrokersResponseSchema
>

export const GoogleCloudServicebrokerV1beta1PlanSchema = v.pipe(
  v.partial(
    v.object({
      bindable: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether instances of the service can be bound to applications.\nIf not specified, `Service.bindable` will be presumed.',
        ),
      ),
      description: v.pipe(v.string(), v.description('Textual description of the plan. Optional.')),
      free: v.pipe(v.boolean(), v.description('Whether the service is free.')),
      id: v.pipe(
        v.string(),
        v.description(
          'ID is a globally unique identifier used to uniquely identify the plan.\nUser must make no presumption about the format of this field.',
        ),
      ),
      metadata: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'A list of metadata for a service offering.\nMetadata is an arbitrary JSON object.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'User friendly name of the plan.\nThe name must be globally unique within GCP project.\nNote, which is different from ("This must be globally unique within a\nplatform marketplace").',
        ),
      ),
      schemas: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('Schema definitions for service instances and bindings for the plan.'),
      ),
    }),
  ),
  v.description('Plan message describes a Service Plan.'),
)

export type GoogleCloudServicebrokerV1beta1Plan = v.InferOutput<
  typeof GoogleCloudServicebrokerV1beta1PlanSchema
>

export const GoogleCloudServicebrokerV1beta1ServiceSchema = v.pipe(
  v.partial(
    v.object({
      bindable: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether instances of the service can be bound to applications.\nRequired.',
        ),
      ),
      binding_retrievable: v.pipe(
        v.boolean(),
        v.description('Whether the service provides an endpoint to get service bindings.'),
      ),
      bindings_retrievable: v.pipe(
        v.boolean(),
        v.description('Whether the service provides an endpoint to get service bindings.'),
      ),
      dashboard_client: v.pipe(
        GoogleCloudServicebrokerV1beta1DashboardClientSchema,
        v.description('Information to activate Dashboard SSO feature.'),
      ),
      description: v.pipe(
        v.string(),
        v.description('Textual description of the service. Required.'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'ID is a globally unique identifier used to uniquely identify the service.\nID is an opaque string.',
        ),
      ),
      instances_retrievable: v.pipe(
        v.boolean(),
        v.description('Whether the service provides an endpoint to get service instances.'),
      ),
      metadata: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'A list of metadata for a service offering.\nMetadata is an arbitrary JSON object.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'User friendly service name.\nName must match [a-z0-9]+ regexp.\nThe name must be globally unique within GCP project.\nNote, which is different from ("This must be globally unique within a\nplatform marketplace").\nRequired.',
        ),
      ),
      plan_updateable: v.pipe(
        v.boolean(),
        v.description('Whether the service supports upgrade/downgrade for some plans.'),
      ),
      plans: v.pipe(
        v.array(GoogleCloudServicebrokerV1beta1PlanSchema),
        v.description('A list of plans for this service.\nAt least one plan is required.'),
      ),
      tags: v.pipe(
        v.array(v.string()),
        v.description(
          'Tags provide a flexible mechanism to expose a classification, attribute, or\nbase technology of a service.',
        ),
      ),
    }),
  ),
  v.description(
    'The resource model mostly follows the Open Service Broker API, as\ndescribed here:\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/_spec.md\nThough due to Google Specifics it has additional optional fields.',
  ),
)

export type GoogleCloudServicebrokerV1beta1Service = v.InferOutput<
  typeof GoogleCloudServicebrokerV1beta1ServiceSchema
>

export const GoogleCloudServicebrokerV1beta1ListCatalogResponseSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
        ),
      ),
      services: v.pipe(
        v.array(GoogleCloudServicebrokerV1beta1ServiceSchema),
        v.description('The services available for the requested GCP project.'),
      ),
    }),
  ),
  v.description('Response message for the `ListCatalog()` method.'),
)

export type GoogleCloudServicebrokerV1beta1ListCatalogResponse = v.InferOutput<
  typeof GoogleCloudServicebrokerV1beta1ListCatalogResponseSchema
>

export const GoogleCloudServicebrokerV1beta1ServiceInstanceSchema = v.pipe(
  v.partial(
    v.object({
      context: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Platform specific contextual information under which the service instance\nis to be provisioned. This replaces organization_guid and space_guid.\nBut can also contain anything.\nCurrently only used for logging context information.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp for when the instance was created.'),
      ),
      deploymentName: v.pipe(
        v.string(),
        v.description(
          'Output only. String containing the Deployment Manager deployment name that was created\nfor this instance,',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'To return errors when GetInstance call is done via HTTP to be unified with\nother methods.',
        ),
      ),
      instance_id: v.pipe(
        v.string(),
        v.description(
          'The id of the service instance. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.',
        ),
      ),
      organization_guid: v.pipe(
        v.string(),
        v.description(
          'The platform GUID for the organization under which the service is to be\nprovisioned.\nRequired.',
        ),
      ),
      parameters: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Configuration options for the service instance.\nParameters is JSON object serialized to string.',
        ),
      ),
      plan_id: v.pipe(
        v.string(),
        v.description(
          'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
        ),
      ),
      previous_values: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Used only in UpdateServiceInstance request to optionally specify previous\nfields.',
        ),
      ),
      resourceName: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the instance, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id',
        ),
      ),
      service_id: v.pipe(
        v.string(),
        v.description(
          'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
        ),
      ),
      space_guid: v.pipe(
        v.string(),
        v.description(
          'The identifier for the project space within the platform organization.\nRequired.',
        ),
      ),
    }),
  ),
  v.description('Message describing inputs to Provision and Update Service instance requests.'),
)

export type GoogleCloudServicebrokerV1beta1ServiceInstance = v.InferOutput<
  typeof GoogleCloudServicebrokerV1beta1ServiceInstanceSchema
>

export const GoogleCloudServicebrokerV1beta1ListServiceInstancesResponseSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
        ),
      ),
      instances: v.pipe(
        v.array(GoogleCloudServicebrokerV1beta1ServiceInstanceSchema),
        v.description('The list of instances in the broker.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
        ),
      ),
    }),
  ),
  v.description('The response for the `ListServiceInstances()` method.'),
)

export type GoogleCloudServicebrokerV1beta1ListServiceInstancesResponse = v.InferOutput<
  typeof GoogleCloudServicebrokerV1beta1ListServiceInstancesResponseSchema
>

export const GoogleCloudServicebrokerV1beta1OperationSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('Optional description of the Operation state.'),
      ),
      state: v.pipe(
        v.string(),
        v.description(
          'The state of the operation.\nValid values are: "in progress", "succeeded", and "failed".',
        ),
      ),
    }),
  ),
  v.description('Describes a long running operation, which conforms to OpenService API.'),
)

export type GoogleCloudServicebrokerV1beta1Operation = v.InferOutput<
  typeof GoogleCloudServicebrokerV1beta1OperationSchema
>

export const GoogleCloudServicebrokerV1beta1UpdateServiceInstanceResponseSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
        ),
      ),
      operation: v.pipe(
        v.string(),
        v.description(
          'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.',
        ),
      ),
    }),
  ),
  v.description('Response for the `UpdateServiceInstance()` method.'),
)

export type GoogleCloudServicebrokerV1beta1UpdateServiceInstanceResponse = v.InferOutput<
  typeof GoogleCloudServicebrokerV1beta1UpdateServiceInstanceResponseSchema
>

export const GoogleTypeExprSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'An optional description of the expression. This is a longer text which\ndescribes the expression, e.g. when hovered over it in a UI.',
        ),
      ),
      expression: v.pipe(
        v.string(),
        v.description(
          'Textual representation of an expression in\nCommon Expression Language syntax.\n\nThe application context of the containing message determines which\nwell-known feature set of CEL is supported.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'An optional string indicating the location of the expression for error\nreporting, e.g. a file name and a position in the file.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'An optional title for the expression, i.e. a short string describing\nits purpose. This can be used e.g. in UIs which allow to enter the\nexpression.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents an expression text. Example:\n\n    title: "User account presence"\n    description: "Determines whether the request has a user account"\n    expression: "size(request.user) > 0"',
  ),
)

export type GoogleTypeExpr = v.InferOutput<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = v.pipe(
  v.partial(
    v.object({
      condition: v.pipe(
        GoogleTypeExprSchema,
        v.description(
          'The condition that is associated with this binding.\nNOTE: An unsatisfied condition will not allow user access via current\nbinding. Different bindings, including their conditions, are examined\nindependently.',
        ),
      ),
      members: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the identities requesting access for a Cloud Platform resource.\n`members` can have the following values:\n\n* `allUsers`: A special identifier that represents anyone who is\n   on the internet; with or without a Google account.\n\n* `allAuthenticatedUsers`: A special identifier that represents anyone\n   who is authenticated with a Google account or a service account.\n\n* `user:{emailid}`: An email address that represents a specific Google\n   account. For example, `alice@example.com` .\n\n\n* `serviceAccount:{emailid}`: An email address that represents a service\n   account. For example, `my-other-app@appspot.gserviceaccount.com`.\n\n* `group:{emailid}`: An email address that represents a Google group.\n   For example, `admins@example.com`.\n\n* `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique\n   identifier) representing a user that has been recently deleted. For\n   example, `alice@example.com?uid=123456789012345678901`. If the user is\n   recovered, this value reverts to `user:{emailid}` and the recovered user\n   retains the role in the binding.\n\n* `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus\n   unique identifier) representing a service account that has been recently\n   deleted. For example,\n   `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`.\n   If the service account is undeleted, this value reverts to\n   `serviceAccount:{emailid}` and the undeleted service account retains the\n   role in the binding.\n\n* `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique\n   identifier) representing a Google group that has been recently\n   deleted. For example, `admins@example.com?uid=123456789012345678901`. If\n   the group is recovered, this value reverts to `group:{emailid}` and the\n   recovered group retains the role in the binding.\n\n\n* `domain:{domain}`: The G Suite domain (primary) that represents all the    users of that domain. For example, `google.com` or `example.com`.\n\n',
        ),
      ),
      role: v.pipe(
        v.string(),
        v.description(
          'Role that is assigned to `members`.\nFor example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
        ),
      ),
    }),
  ),
  v.description('Associates `members` with a `role`.'),
)

export type GoogleIamV1Binding = v.InferOutput<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1PolicySchema = v.pipe(
  v.partial(
    v.object({
      bindings: v.pipe(
        v.array(GoogleIamV1BindingSchema),
        v.description(
          'Associates a list of `members` to a `role`. Optionally, may specify a\n`condition` that determines how and when the `bindings` are applied. Each\nof the `bindings` must contain at least one member.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          '`etag` is used for optimistic concurrency control as a way to help\nprevent simultaneous updates of a policy from overwriting each other.\nIt is strongly suggested that systems make use of the `etag` in the\nread-modify-write cycle to perform policy updates in order to avoid race\nconditions: An `etag` is returned in the response to `getIamPolicy`, and\nsystems are expected to put that etag in the request to `setIamPolicy` to\nensure that their change will be applied to the same version of the policy.\n\n**Important:** If you use IAM Conditions, you must include the `etag` field\nwhenever you call `setIamPolicy`. If you omit this field, then IAM allows\nyou to overwrite a version `3` policy with a version `1` policy, and all of\nthe conditions in the version `3` policy are lost.',
        ),
      ),
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the format of the policy.\n\nValid values are `0`, `1`, and `3`. Requests that specify an invalid value\nare rejected.\n\nAny operation that affects conditional role bindings must specify version\n`3`. This requirement applies to the following operations:\n\n* Getting a policy that includes a conditional role binding\n* Adding a conditional role binding to a policy\n* Changing a conditional role binding in a policy\n* Removing any role binding, with or without a condition, from a policy\n  that includes conditions\n\n**Important:** If you use IAM Conditions, you must include the `etag` field\nwhenever you call `setIamPolicy`. If you omit this field, then IAM allows\nyou to overwrite a version `3` policy with a version `1` policy, and all of\nthe conditions in the version `3` policy are lost.\n\nIf a policy does not include any conditions, operations on that policy may\nspecify any valid version or leave the field unset.',
        ),
      ),
    }),
  ),
  v.description(
    'An Identity and Access Management (IAM) policy, which specifies access\ncontrols for Google Cloud resources.\n\n\nA `Policy` is a collection of `bindings`. A `binding` binds one or more\n`members` to a single `role`. Members can be user accounts, service accounts,\nGoogle groups, and domains (such as G Suite). A `role` is a named list of\npermissions; each `role` can be an IAM predefined role or a user-created\ncustom role.\n\nOptionally, a `binding` can specify a `condition`, which is a logical\nexpression that allows access to a resource only if the expression evaluates\nto `true`. A condition can add constraints based on attributes of the\nrequest, the resource, or both.\n\n**JSON example:**\n\n    {\n      "bindings": [\n        {\n          "role": "roles/resourcemanager.organizationAdmin",\n          "members": [\n            "user:mike@example.com",\n            "group:admins@example.com",\n            "domain:google.com",\n            "serviceAccount:my-project-id@appspot.gserviceaccount.com"\n          ]\n        },\n        {\n          "role": "roles/resourcemanager.organizationViewer",\n          "members": ["user:eve@example.com"],\n          "condition": {\n            "title": "expirable access",\n            "description": "Does not grant access after Sep 2020",\n            "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')",\n          }\n        }\n      ],\n      "etag": "BwWWja0YfJA=",\n      "version": 3\n    }\n\n**YAML example:**\n\n    bindings:\n    - members:\n      - user:mike@example.com\n      - group:admins@example.com\n      - domain:google.com\n      - serviceAccount:my-project-id@appspot.gserviceaccount.com\n      role: roles/resourcemanager.organizationAdmin\n    - members:\n      - user:eve@example.com\n      role: roles/resourcemanager.organizationViewer\n      condition:\n        title: expirable access\n        description: Does not grant access after Sep 2020\n        expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\')\n    - etag: BwWWja0YfJA=\n    - version: 3\n\nFor a description of IAM and its features, see the\n[IAM documentation](https://cloud.google.com/iam/docs/).',
  ),
)

export type GoogleIamV1Policy = v.InferOutput<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policy: v.pipe(
        GoogleIamV1PolicySchema,
        v.description(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of\nthe policy is limited to a few 10s of KB. An empty policy is a\nvalid policy but certain Cloud Platform services (such as Projects)\nmight reject them.',
        ),
      ),
    }),
  ),
  v.description('Request message for `SetIamPolicy` method.'),
)

export type GoogleIamV1SetIamPolicyRequest = v.InferOutput<
  typeof GoogleIamV1SetIamPolicyRequestSchema
>

export const GoogleIamV1TestIamPermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          "The set of permissions to check for the `resource`. Permissions with\nwildcards (such as '*' or 'storage.*') are not allowed. For more\ninformation see\n[IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).",
        ),
      ),
    }),
  ),
  v.description('Request message for `TestIamPermissions` method.'),
)

export type GoogleIamV1TestIamPermissionsRequest = v.InferOutput<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'A subset of `TestPermissionsRequest.permissions` that the caller is\nallowed.',
        ),
      ),
    }),
  ),
  v.description('Response message for `TestIamPermissions` method.'),
)

export type GoogleIamV1TestIamPermissionsResponse = v.InferOutput<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated\nempty messages in your APIs. A typical example is to use it as the request\nor the response type of an API method. For instance:\n\n    service Foo {\n      rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty);\n    }\n\nThe JSON representation for `Empty` is empty JSON object `{}`.',
  ),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.optional(v.picklist(['json', 'media', 'proto']), 'json')
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'true',
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ name: v.string() }),
  query: v.object({
    fields: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    callback: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
    access_token: v.optional(v.string()),
    key: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    quotaUser: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    planId: v.optional(v.string()),
    serviceId: v.optional(v.string()),
  }),
})

export const deleteV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    fields: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    callback: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
    access_token: v.optional(v.string()),
    key: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    quotaUser: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    acceptsIncomplete: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    planId: v.optional(v.string()),
    serviceId: v.optional(v.string()),
  }),
})

export const patchV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    fields: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    callback: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
    access_token: v.optional(v.string()),
    key: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    quotaUser: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    acceptsIncomplete: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  json: GoogleCloudServicebrokerV1beta1ServiceInstanceSchema,
})

export const getV1beta1NameLastOperationHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    fields: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    callback: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
    access_token: v.optional(v.string()),
    key: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    quotaUser: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    operation: v.optional(v.string()),
    planId: v.optional(v.string()),
    serviceId: v.optional(v.string()),
  }),
})

export const getV1beta1ParentBindingsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.object({
    fields: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    callback: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
    access_token: v.optional(v.string()),
    key: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    quotaUser: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    pageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pageToken: v.optional(v.string()),
  }),
})

export const getV1beta1ParentBrokersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.object({
    fields: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    callback: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
    access_token: v.optional(v.string()),
    key: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    quotaUser: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    pageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pageToken: v.optional(v.string()),
  }),
})

export const postV1beta1ParentBrokersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.object({
    fields: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    callback: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
    access_token: v.optional(v.string()),
    key: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    quotaUser: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: GoogleCloudServicebrokerV1beta1BrokerSchema,
})

export const getV1beta1ParentInstancesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.object({
    fields: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    callback: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
    access_token: v.optional(v.string()),
    key: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    quotaUser: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    pageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pageToken: v.optional(v.string()),
  }),
})

export const putV1beta1ParentServiceBindingsBindingIdHandler = defineHandler({
  param: v.object({ parent: v.string(), binding_id: v.string() }),
  query: v.object({
    fields: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    callback: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
    access_token: v.optional(v.string()),
    key: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    quotaUser: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    acceptsIncomplete: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  json: GoogleCloudServicebrokerV1beta1BindingSchema,
})

export const getV1beta1ParentV2CatalogHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.object({
    fields: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    callback: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
    access_token: v.optional(v.string()),
    key: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    quotaUser: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    pageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pageToken: v.optional(v.string()),
  }),
})

export const putV1beta1ParentV2ServiceInstancesInstanceIdHandler = defineHandler({
  param: v.object({ parent: v.string(), instance_id: v.string() }),
  query: v.object({
    fields: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    callback: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
    access_token: v.optional(v.string()),
    key: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    quotaUser: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    acceptsIncomplete: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  json: GoogleCloudServicebrokerV1beta1ServiceInstanceSchema,
})

export const getV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.object({
    fields: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    callback: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
    access_token: v.optional(v.string()),
    key: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    quotaUser: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    'options.requestedPolicyVersion': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.object({
    fields: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    callback: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
    access_token: v.optional(v.string()),
    key: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    quotaUser: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: GoogleIamV1SetIamPolicyRequestSchema,
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.object({
    fields: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    callback: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
    access_token: v.optional(v.string()),
    key: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    quotaUser: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: GoogleIamV1TestIamPermissionsRequestSchema,
})
