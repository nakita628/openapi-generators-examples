import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleCloudServicebrokerV1beta1BindingSchema = z
  .object({
    bind_resource: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'A JSON object that contains data for platform resources associated with\nthe binding to be created.',
      })
      .exactOptional(),
    binding_id: z
      .string()
      .meta({
        description:
          'The id of the binding. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Timestamp for when the binding was created.' })
      .exactOptional(),
    deploymentName: z
      .string()
      .meta({
        description:
          'Output only. String containing the Deployment Manager deployment name that was created\nfor this binding,',
      })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Configuration options for the service binding.' })
      .exactOptional(),
    plan_id: z
      .string()
      .meta({
        description:
          'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
      })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the binding, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id/bindings/binding_id.',
      })
      .exactOptional(),
    service_id: z
      .string()
      .meta({
        description:
          'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes the binding.' })

export type GoogleCloudServicebrokerV1beta1Binding = z.infer<
  typeof GoogleCloudServicebrokerV1beta1BindingSchema
>

export const GoogleCloudServicebrokerV1beta1BrokerSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Timestamp for when the broker was created.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the broker in the format:\n<projects>/<project-id>/brokers/<broker>.\nThis allows for multiple brokers per project which can be used to\nenable having custom brokers per GKE cluster, for example.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'User friendly title of the broker.\nLimited to 1024 characters. Requests with longer titles will be rejected.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'Output only. URL of the broker OSB-compliant endpoint, for example:\nhttps://servicebroker.googleapis.com/projects/<project>/brokers/<broker>',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Broker represents a consumable collection of Service Registry catalogs\nexposed as an OSB Broker.',
  })

export type GoogleCloudServicebrokerV1beta1Broker = z.infer<
  typeof GoogleCloudServicebrokerV1beta1BrokerSchema
>

export const GoogleCloudServicebrokerV1beta1CreateBindingResponseSchema = z
  .object({
    credentials: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Credentials to use the binding.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      })
      .exactOptional(),
    operation: z
      .string()
      .meta({
        description:
          'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.\nThis broker always executes all create/delete operations asynchronously.',
      })
      .exactOptional(),
    route_service_url: z
      .string()
      .meta({
        description:
          'A URL to which the platform may proxy requests for the address sent with\nbind_resource.route',
      })
      .exactOptional(),
    syslog_drain_url: z
      .string()
      .meta({ description: 'From where to read system logs.' })
      .exactOptional(),
    volume_mounts: z
      .array(z.record(z.string(), z.any().meta({ description: 'Properties of the object.' })))
      .meta({ description: 'An array of configuration for mounting volumes.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `CreateBinding()` method.' })

export type GoogleCloudServicebrokerV1beta1CreateBindingResponse = z.infer<
  typeof GoogleCloudServicebrokerV1beta1CreateBindingResponseSchema
>

export const GoogleCloudServicebrokerV1beta1CreateServiceInstanceResponseSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      })
      .exactOptional(),
    operation: z
      .string()
      .meta({
        description:
          'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.\nThis broker always will return a non-empty operation on success.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `CreateServiceInstance()` method.' })

export type GoogleCloudServicebrokerV1beta1CreateServiceInstanceResponse = z.infer<
  typeof GoogleCloudServicebrokerV1beta1CreateServiceInstanceResponseSchema
>

export const GoogleCloudServicebrokerV1beta1DashboardClientSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The id of the Oauth client that the dashboard will use.' })
      .exactOptional(),
    redirect_uri: z
      .string()
      .meta({
        description:
          'A URI for the service dashboard.\nValidated by the OAuth token server when the dashboard requests a token.',
      })
      .exactOptional(),
    secret: z.string().meta({ description: 'A secret for the dashboard client.' }).exactOptional(),
  })
  .meta({
    description: 'Message containing information required to activate Dashboard SSO feature.',
  })

export type GoogleCloudServicebrokerV1beta1DashboardClient = z.infer<
  typeof GoogleCloudServicebrokerV1beta1DashboardClientSchema
>

export const GoogleCloudServicebrokerV1beta1DeleteBindingResponseSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      })
      .exactOptional(),
    operation: z
      .string()
      .meta({
        description:
          'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `DeleteBinding()` method.' })

export type GoogleCloudServicebrokerV1beta1DeleteBindingResponse = z.infer<
  typeof GoogleCloudServicebrokerV1beta1DeleteBindingResponseSchema
>

export const GoogleCloudServicebrokerV1beta1DeleteServiceInstanceResponseSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      })
      .exactOptional(),
    operation: z
      .string()
      .meta({
        description:
          'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `DeleteServiceInstance()` method.' })

export type GoogleCloudServicebrokerV1beta1DeleteServiceInstanceResponse = z.infer<
  typeof GoogleCloudServicebrokerV1beta1DeleteServiceInstanceResponseSchema
>

export const GoogleCloudServicebrokerV1beta1GetBindingResponseSchema = z
  .object({
    credentials: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Credentials to use the binding.' })
      .exactOptional(),
    deploymentName: z
      .string()
      .meta({
        description:
          'String containing the Deployment Manager deployment name that was created\nfor this binding,',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the binding, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id/bindings/binding_id.',
      })
      .exactOptional(),
    route_service_url: z
      .string()
      .meta({
        description:
          'A URL to which the platform may proxy requests for the address sent with\nbind_resource.route',
      })
      .exactOptional(),
    syslog_drain_url: z
      .string()
      .meta({ description: 'From where to read system logs.' })
      .exactOptional(),
    volume_mounts: z
      .array(z.record(z.string(), z.any().meta({ description: 'Properties of the object.' })))
      .meta({ description: 'An array of configurations for mounting volumes.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `GetBinding()` method.' })

export type GoogleCloudServicebrokerV1beta1GetBindingResponse = z.infer<
  typeof GoogleCloudServicebrokerV1beta1GetBindingResponseSchema
>

export const GoogleCloudServicebrokerV1beta1ListBindingsResponseSchema = z
  .object({
    bindings: z
      .array(GoogleCloudServicebrokerV1beta1BindingSchema)
      .meta({ description: 'The list of bindings in the instance.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for the `ListBindings()` method.' })

export type GoogleCloudServicebrokerV1beta1ListBindingsResponse = z.infer<
  typeof GoogleCloudServicebrokerV1beta1ListBindingsResponseSchema
>

export const GoogleCloudServicebrokerV1beta1ListBrokersResponseSchema = z
  .object({
    brokers: z
      .array(GoogleCloudServicebrokerV1beta1BrokerSchema)
      .meta({ description: 'The list of brokers in the container.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for the `ListBrokers()` method.' })

export type GoogleCloudServicebrokerV1beta1ListBrokersResponse = z.infer<
  typeof GoogleCloudServicebrokerV1beta1ListBrokersResponseSchema
>

export const GoogleCloudServicebrokerV1beta1PlanSchema = z
  .object({
    bindable: z
      .boolean()
      .meta({
        description:
          'Specifies whether instances of the service can be bound to applications.\nIf not specified, `Service.bindable` will be presumed.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Textual description of the plan. Optional.' })
      .exactOptional(),
    free: z.boolean().meta({ description: 'Whether the service is free.' }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'ID is a globally unique identifier used to uniquely identify the plan.\nUser must make no presumption about the format of this field.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'A list of metadata for a service offering.\nMetadata is an arbitrary JSON object.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'User friendly name of the plan.\nThe name must be globally unique within GCP project.\nNote, which is different from ("This must be globally unique within a\nplatform marketplace").',
      })
      .exactOptional(),
    schemas: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Schema definitions for service instances and bindings for the plan.' })
      .exactOptional(),
  })
  .meta({ description: 'Plan message describes a Service Plan.' })

export type GoogleCloudServicebrokerV1beta1Plan = z.infer<
  typeof GoogleCloudServicebrokerV1beta1PlanSchema
>

export const GoogleCloudServicebrokerV1beta1ServiceSchema = z
  .object({
    bindable: z
      .boolean()
      .meta({
        description:
          'Specifies whether instances of the service can be bound to applications.\nRequired.',
      })
      .exactOptional(),
    binding_retrievable: z
      .boolean()
      .meta({ description: 'Whether the service provides an endpoint to get service bindings.' })
      .exactOptional(),
    bindings_retrievable: z
      .boolean()
      .meta({ description: 'Whether the service provides an endpoint to get service bindings.' })
      .exactOptional(),
    dashboard_client: GoogleCloudServicebrokerV1beta1DashboardClientSchema.meta({
      description: 'Information to activate Dashboard SSO feature.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'Textual description of the service. Required.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'ID is a globally unique identifier used to uniquely identify the service.\nID is an opaque string.',
      })
      .exactOptional(),
    instances_retrievable: z
      .boolean()
      .meta({ description: 'Whether the service provides an endpoint to get service instances.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'A list of metadata for a service offering.\nMetadata is an arbitrary JSON object.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'User friendly service name.\nName must match [a-z0-9]+ regexp.\nThe name must be globally unique within GCP project.\nNote, which is different from ("This must be globally unique within a\nplatform marketplace").\nRequired.',
      })
      .exactOptional(),
    plan_updateable: z
      .boolean()
      .meta({ description: 'Whether the service supports upgrade/downgrade for some plans.' })
      .exactOptional(),
    plans: z
      .array(GoogleCloudServicebrokerV1beta1PlanSchema)
      .meta({ description: 'A list of plans for this service.\nAt least one plan is required.' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description:
          'Tags provide a flexible mechanism to expose a classification, attribute, or\nbase technology of a service.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The resource model mostly follows the Open Service Broker API, as\ndescribed here:\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/_spec.md\nThough due to Google Specifics it has additional optional fields.',
  })

export type GoogleCloudServicebrokerV1beta1Service = z.infer<
  typeof GoogleCloudServicebrokerV1beta1ServiceSchema
>

export const GoogleCloudServicebrokerV1beta1ListCatalogResponseSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
      })
      .exactOptional(),
    services: z
      .array(GoogleCloudServicebrokerV1beta1ServiceSchema)
      .meta({ description: 'The services available for the requested GCP project.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the `ListCatalog()` method.' })

export type GoogleCloudServicebrokerV1beta1ListCatalogResponse = z.infer<
  typeof GoogleCloudServicebrokerV1beta1ListCatalogResponseSchema
>

export const GoogleCloudServicebrokerV1beta1ServiceInstanceSchema = z
  .object({
    context: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Platform specific contextual information under which the service instance\nis to be provisioned. This replaces organization_guid and space_guid.\nBut can also contain anything.\nCurrently only used for logging context information.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Timestamp for when the instance was created.' })
      .exactOptional(),
    deploymentName: z
      .string()
      .meta({
        description:
          'Output only. String containing the Deployment Manager deployment name that was created\nfor this instance,',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'To return errors when GetInstance call is done via HTTP to be unified with\nother methods.',
      })
      .exactOptional(),
    instance_id: z
      .string()
      .meta({
        description:
          'The id of the service instance. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.',
      })
      .exactOptional(),
    organization_guid: z
      .string()
      .meta({
        description:
          'The platform GUID for the organization under which the service is to be\nprovisioned.\nRequired.',
      })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Configuration options for the service instance.\nParameters is JSON object serialized to string.',
      })
      .exactOptional(),
    plan_id: z
      .string()
      .meta({
        description:
          'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
      })
      .exactOptional(),
    previous_values: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Used only in UpdateServiceInstance request to optionally specify previous\nfields.',
      })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the instance, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id',
      })
      .exactOptional(),
    service_id: z
      .string()
      .meta({
        description:
          'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
      })
      .exactOptional(),
    space_guid: z
      .string()
      .meta({
        description:
          'The identifier for the project space within the platform organization.\nRequired.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Message describing inputs to Provision and Update Service instance requests.',
  })

export type GoogleCloudServicebrokerV1beta1ServiceInstance = z.infer<
  typeof GoogleCloudServicebrokerV1beta1ServiceInstanceSchema
>

export const GoogleCloudServicebrokerV1beta1ListServiceInstancesResponseSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      })
      .exactOptional(),
    instances: z
      .array(GoogleCloudServicebrokerV1beta1ServiceInstanceSchema)
      .meta({ description: 'The list of instances in the broker.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for the `ListServiceInstances()` method.' })

export type GoogleCloudServicebrokerV1beta1ListServiceInstancesResponse = z.infer<
  typeof GoogleCloudServicebrokerV1beta1ListServiceInstancesResponseSchema
>

export const GoogleCloudServicebrokerV1beta1OperationSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Optional description of the Operation state.' })
      .exactOptional(),
    state: z
      .string()
      .meta({
        description:
          'The state of the operation.\nValid values are: "in progress", "succeeded", and "failed".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes a long running operation, which conforms to OpenService API.' })

export type GoogleCloudServicebrokerV1beta1Operation = z.infer<
  typeof GoogleCloudServicebrokerV1beta1OperationSchema
>

export const GoogleCloudServicebrokerV1beta1UpdateServiceInstanceResponseSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
      })
      .exactOptional(),
    operation: z
      .string()
      .meta({
        description:
          'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `UpdateServiceInstance()` method.' })

export type GoogleCloudServicebrokerV1beta1UpdateServiceInstanceResponse = z.infer<
  typeof GoogleCloudServicebrokerV1beta1UpdateServiceInstanceResponseSchema
>

export const GoogleTypeExprSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'An optional description of the expression. This is a longer text which\ndescribes the expression, e.g. when hovered over it in a UI.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Textual representation of an expression in\nCommon Expression Language syntax.\n\nThe application context of the containing message determines which\nwell-known feature set of CEL is supported.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'An optional string indicating the location of the expression for error\nreporting, e.g. a file name and a position in the file.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'An optional title for the expression, i.e. a short string describing\nits purpose. This can be used e.g. in UIs which allow to enter the\nexpression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an expression text. Example:\n\n    title: "User account presence"\n    description: "Determines whether the request has a user account"\n    expression: "size(request.user) > 0"',
  })

export type GoogleTypeExpr = z.infer<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = z
  .object({
    condition: GoogleTypeExprSchema.meta({
      description:
        'The condition that is associated with this binding.\nNOTE: An unsatisfied condition will not allow user access via current\nbinding. Different bindings, including their conditions, are examined\nindependently.',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the identities requesting access for a Cloud Platform resource.\n`members` can have the following values:\n\n* `allUsers`: A special identifier that represents anyone who is\n   on the internet; with or without a Google account.\n\n* `allAuthenticatedUsers`: A special identifier that represents anyone\n   who is authenticated with a Google account or a service account.\n\n* `user:{emailid}`: An email address that represents a specific Google\n   account. For example, `alice@example.com` .\n\n\n* `serviceAccount:{emailid}`: An email address that represents a service\n   account. For example, `my-other-app@appspot.gserviceaccount.com`.\n\n* `group:{emailid}`: An email address that represents a Google group.\n   For example, `admins@example.com`.\n\n* `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique\n   identifier) representing a user that has been recently deleted. For\n   example, `alice@example.com?uid=123456789012345678901`. If the user is\n   recovered, this value reverts to `user:{emailid}` and the recovered user\n   retains the role in the binding.\n\n* `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus\n   unique identifier) representing a service account that has been recently\n   deleted. For example,\n   `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`.\n   If the service account is undeleted, this value reverts to\n   `serviceAccount:{emailid}` and the undeleted service account retains the\n   role in the binding.\n\n* `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique\n   identifier) representing a Google group that has been recently\n   deleted. For example, `admins@example.com?uid=123456789012345678901`. If\n   the group is recovered, this value reverts to `group:{emailid}` and the\n   recovered group retains the role in the binding.\n\n\n* `domain:{domain}`: The G Suite domain (primary) that represents all the    users of that domain. For example, `google.com` or `example.com`.\n\n',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to `members`.\nFor example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members` with a `role`.' })

export type GoogleIamV1Binding = z.infer<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1PolicySchema = z
  .object({
    bindings: z
      .array(GoogleIamV1BindingSchema)
      .meta({
        description:
          'Associates a list of `members` to a `role`. Optionally, may specify a\n`condition` that determines how and when the `bindings` are applied. Each\nof the `bindings` must contain at least one member.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help\nprevent simultaneous updates of a policy from overwriting each other.\nIt is strongly suggested that systems make use of the `etag` in the\nread-modify-write cycle to perform policy updates in order to avoid race\nconditions: An `etag` is returned in the response to `getIamPolicy`, and\nsystems are expected to put that etag in the request to `setIamPolicy` to\nensure that their change will be applied to the same version of the policy.\n\n**Important:** If you use IAM Conditions, you must include the `etag` field\nwhenever you call `setIamPolicy`. If you omit this field, then IAM allows\nyou to overwrite a version `3` policy with a version `1` policy, and all of\nthe conditions in the version `3` policy are lost.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Specifies the format of the policy.\n\nValid values are `0`, `1`, and `3`. Requests that specify an invalid value\nare rejected.\n\nAny operation that affects conditional role bindings must specify version\n`3`. This requirement applies to the following operations:\n\n* Getting a policy that includes a conditional role binding\n* Adding a conditional role binding to a policy\n* Changing a conditional role binding in a policy\n* Removing any role binding, with or without a condition, from a policy\n  that includes conditions\n\n**Important:** If you use IAM Conditions, you must include the `etag` field\nwhenever you call `setIamPolicy`. If you omit this field, then IAM allows\nyou to overwrite a version `3` policy with a version `1` policy, and all of\nthe conditions in the version `3` policy are lost.\n\nIf a policy does not include any conditions, operations on that policy may\nspecify any valid version or leave the field unset.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access\ncontrols for Google Cloud resources.\n\n\nA `Policy` is a collection of `bindings`. A `binding` binds one or more\n`members` to a single `role`. Members can be user accounts, service accounts,\nGoogle groups, and domains (such as G Suite). A `role` is a named list of\npermissions; each `role` can be an IAM predefined role or a user-created\ncustom role.\n\nOptionally, a `binding` can specify a `condition`, which is a logical\nexpression that allows access to a resource only if the expression evaluates\nto `true`. A condition can add constraints based on attributes of the\nrequest, the resource, or both.\n\n**JSON example:**\n\n    {\n      "bindings": [\n        {\n          "role": "roles/resourcemanager.organizationAdmin",\n          "members": [\n            "user:mike@example.com",\n            "group:admins@example.com",\n            "domain:google.com",\n            "serviceAccount:my-project-id@appspot.gserviceaccount.com"\n          ]\n        },\n        {\n          "role": "roles/resourcemanager.organizationViewer",\n          "members": ["user:eve@example.com"],\n          "condition": {\n            "title": "expirable access",\n            "description": "Does not grant access after Sep 2020",\n            "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')",\n          }\n        }\n      ],\n      "etag": "BwWWja0YfJA=",\n      "version": 3\n    }\n\n**YAML example:**\n\n    bindings:\n    - members:\n      - user:mike@example.com\n      - group:admins@example.com\n      - domain:google.com\n      - serviceAccount:my-project-id@appspot.gserviceaccount.com\n      role: roles/resourcemanager.organizationAdmin\n    - members:\n      - user:eve@example.com\n      role: roles/resourcemanager.organizationViewer\n      condition:\n        title: expirable access\n        description: Does not grant access after Sep 2020\n        expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\')\n    - etag: BwWWja0YfJA=\n    - version: 3\n\nFor a description of IAM and its features, see the\n[IAM documentation](https://cloud.google.com/iam/docs/).',
  })

export type GoogleIamV1Policy = z.infer<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = z
  .object({
    policy: GoogleIamV1PolicySchema.meta({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of\nthe policy is limited to a few 10s of KB. An empty policy is a\nvalid policy but certain Cloud Platform services (such as Projects)\nmight reject them.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for `SetIamPolicy` method.' })

export type GoogleIamV1SetIamPolicyRequest = z.infer<typeof GoogleIamV1SetIamPolicyRequestSchema>

export const GoogleIamV1TestIamPermissionsRequestSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description:
          "The set of permissions to check for the `resource`. Permissions with\nwildcards (such as '*' or 'storage.*') are not allowed. For more\ninformation see\n[IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsRequest = z.infer<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description:
          'A subset of `TestPermissionsRequest.permissions` that the caller is\nallowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsResponse = z.infer<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated\nempty messages in your APIs. A typical example is to use it as the request\nor the response type of an API method. For instance:\n\n    service Foo {\n      rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty);\n    }\n\nThe JSON representation for `Empty` is empty JSON object `{}`.',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto']).default('json')
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool().default(true)
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ name: z.string() }),
  query: z.object({
    fields: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
    access_token: z.string().exactOptional(),
    key: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    quotaUser: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    planId: z.string().exactOptional(),
    serviceId: z.string().exactOptional(),
  }),
})

export const deleteV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    fields: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
    access_token: z.string().exactOptional(),
    key: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    quotaUser: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    acceptsIncomplete: z.stringbool().exactOptional(),
    planId: z.string().exactOptional(),
    serviceId: z.string().exactOptional(),
  }),
})

export const patchV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    fields: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
    access_token: z.string().exactOptional(),
    key: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    quotaUser: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    acceptsIncomplete: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudServicebrokerV1beta1ServiceInstanceSchema,
})

export const getV1beta1NameLastOperationHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    fields: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
    access_token: z.string().exactOptional(),
    key: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    quotaUser: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    operation: z.string().exactOptional(),
    planId: z.string().exactOptional(),
    serviceId: z.string().exactOptional(),
  }),
})

export const getV1beta1ParentBindingsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    fields: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
    access_token: z.string().exactOptional(),
    key: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    quotaUser: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
})

export const getV1beta1ParentBrokersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    fields: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
    access_token: z.string().exactOptional(),
    key: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    quotaUser: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
})

export const postV1beta1ParentBrokersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    fields: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
    access_token: z.string().exactOptional(),
    key: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    quotaUser: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
  }),
  json: GoogleCloudServicebrokerV1beta1BrokerSchema,
})

export const getV1beta1ParentInstancesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    fields: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
    access_token: z.string().exactOptional(),
    key: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    quotaUser: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
})

export const putV1beta1ParentServiceBindingsBindingIdHandler = defineHandler({
  param: z.object({ parent: z.string(), binding_id: z.string() }),
  query: z.object({
    fields: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
    access_token: z.string().exactOptional(),
    key: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    quotaUser: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    acceptsIncomplete: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudServicebrokerV1beta1BindingSchema,
})

export const getV1beta1ParentV2CatalogHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    fields: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
    access_token: z.string().exactOptional(),
    key: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    quotaUser: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
})

export const putV1beta1ParentV2ServiceInstancesInstanceIdHandler = defineHandler({
  param: z.object({ parent: z.string(), instance_id: z.string() }),
  query: z.object({
    fields: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
    access_token: z.string().exactOptional(),
    key: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    quotaUser: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    acceptsIncomplete: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudServicebrokerV1beta1ServiceInstanceSchema,
})

export const getV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    fields: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
    access_token: z.string().exactOptional(),
    key: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    quotaUser: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    'options.requestedPolicyVersion': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    fields: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
    access_token: z.string().exactOptional(),
    key: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    quotaUser: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
  }),
  json: GoogleIamV1SetIamPolicyRequestSchema,
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    fields: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
    access_token: z.string().exactOptional(),
    key: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    quotaUser: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
  }),
  json: GoogleIamV1TestIamPermissionsRequestSchema,
})
