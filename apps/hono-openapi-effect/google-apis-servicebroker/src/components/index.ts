import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const GoogleCloudServicebrokerV1beta1BindingSchema = Schema.Struct({
  bind_resource: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'A JSON object that contains data for platform resources associated with\nthe binding to be created.',
    }),
  ),
  binding_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the binding. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp for when the binding was created.',
    }),
  ),
  deploymentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. String containing the Deployment Manager deployment name that was created\nfor this binding,',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'Configuration options for the service binding.' }),
  ),
  plan_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the binding, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id/bindings/binding_id.',
    }),
  ),
  service_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
    }),
  ),
})
  .annotate({ description: 'Describes the binding.' })
  .annotate({ identifier: 'GoogleCloudServicebrokerV1beta1__Binding' })

export type GoogleCloudServicebrokerV1beta1Binding = Schema.Schema.Type<
  typeof GoogleCloudServicebrokerV1beta1BindingSchema
>

export const GoogleCloudServicebrokerV1beta1BrokerSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp for when the broker was created.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the broker in the format:\n<projects>/<project-id>/brokers/<broker>.\nThis allows for multiple brokers per project which can be used to\nenable having custom brokers per GKE cluster, for example.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User friendly title of the broker.\nLimited to 1024 characters. Requests with longer titles will be rejected.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. URL of the broker OSB-compliant endpoint, for example:\nhttps://servicebroker.googleapis.com/projects/<project>/brokers/<broker>',
    }),
  ),
})
  .annotate({
    description:
      'Broker represents a consumable collection of Service Registry catalogs\nexposed as an OSB Broker.',
  })
  .annotate({ identifier: 'GoogleCloudServicebrokerV1beta1__Broker' })

export type GoogleCloudServicebrokerV1beta1Broker = Schema.Schema.Type<
  typeof GoogleCloudServicebrokerV1beta1BrokerSchema
>

export const GoogleCloudServicebrokerV1beta1CreateBindingResponseSchema = Schema.Struct({
  credentials: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'Credentials to use the binding.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
    }),
  ),
  operation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.\nThis broker always executes all create/delete operations asynchronously.',
    }),
  ),
  route_service_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL to which the platform may proxy requests for the address sent with\nbind_resource.route',
    }),
  ),
  syslog_drain_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'From where to read system logs.' }),
  ),
  volume_mounts: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({ description: 'Properties of the object.' }),
      ),
    ).annotate({ description: 'An array of configuration for mounting volumes.' }),
  ),
})
  .annotate({ description: 'Response for the `CreateBinding()` method.' })
  .annotate({ identifier: 'GoogleCloudServicebrokerV1beta1__CreateBindingResponse' })

export type GoogleCloudServicebrokerV1beta1CreateBindingResponse = Schema.Schema.Type<
  typeof GoogleCloudServicebrokerV1beta1CreateBindingResponseSchema
>

export const GoogleCloudServicebrokerV1beta1CreateServiceInstanceResponseSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
    }),
  ),
  operation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.\nThis broker always will return a non-empty operation on success.',
    }),
  ),
})
  .annotate({ description: 'Response for the `CreateServiceInstance()` method.' })
  .annotate({ identifier: 'GoogleCloudServicebrokerV1beta1__CreateServiceInstanceResponse' })

export type GoogleCloudServicebrokerV1beta1CreateServiceInstanceResponse = Schema.Schema.Type<
  typeof GoogleCloudServicebrokerV1beta1CreateServiceInstanceResponseSchema
>

export const GoogleCloudServicebrokerV1beta1DashboardClientSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the Oauth client that the dashboard will use.',
    }),
  ),
  redirect_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URI for the service dashboard.\nValidated by the OAuth token server when the dashboard requests a token.',
    }),
  ),
  secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'A secret for the dashboard client.' }),
  ),
})
  .annotate({
    description: 'Message containing information required to activate Dashboard SSO feature.',
  })
  .annotate({ identifier: 'GoogleCloudServicebrokerV1beta1__DashboardClient' })

export type GoogleCloudServicebrokerV1beta1DashboardClient = Schema.Schema.Type<
  typeof GoogleCloudServicebrokerV1beta1DashboardClientSchema
>

export const GoogleCloudServicebrokerV1beta1DeleteBindingResponseSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
    }),
  ),
  operation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.',
    }),
  ),
})
  .annotate({ description: 'Response for the `DeleteBinding()` method.' })
  .annotate({ identifier: 'GoogleCloudServicebrokerV1beta1__DeleteBindingResponse' })

export type GoogleCloudServicebrokerV1beta1DeleteBindingResponse = Schema.Schema.Type<
  typeof GoogleCloudServicebrokerV1beta1DeleteBindingResponseSchema
>

export const GoogleCloudServicebrokerV1beta1DeleteServiceInstanceResponseSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
    }),
  ),
  operation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.',
    }),
  ),
})
  .annotate({ description: 'Response for the `DeleteServiceInstance()` method.' })
  .annotate({ identifier: 'GoogleCloudServicebrokerV1beta1__DeleteServiceInstanceResponse' })

export type GoogleCloudServicebrokerV1beta1DeleteServiceInstanceResponse = Schema.Schema.Type<
  typeof GoogleCloudServicebrokerV1beta1DeleteServiceInstanceResponseSchema
>

export const GoogleCloudServicebrokerV1beta1GetBindingResponseSchema = Schema.Struct({
  credentials: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'Credentials to use the binding.' }),
  ),
  deploymentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'String containing the Deployment Manager deployment name that was created\nfor this binding,',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the binding, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id/bindings/binding_id.',
    }),
  ),
  route_service_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL to which the platform may proxy requests for the address sent with\nbind_resource.route',
    }),
  ),
  syslog_drain_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'From where to read system logs.' }),
  ),
  volume_mounts: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({ description: 'Properties of the object.' }),
      ),
    ).annotate({ description: 'An array of configurations for mounting volumes.' }),
  ),
})
  .annotate({ description: 'Response for the `GetBinding()` method.' })
  .annotate({ identifier: 'GoogleCloudServicebrokerV1beta1__GetBindingResponse' })

export type GoogleCloudServicebrokerV1beta1GetBindingResponse = Schema.Schema.Type<
  typeof GoogleCloudServicebrokerV1beta1GetBindingResponseSchema
>

export const GoogleCloudServicebrokerV1beta1ListBindingsResponseSchema = Schema.Struct({
  bindings: Schema.optionalKey(
    Schema.Array(GoogleCloudServicebrokerV1beta1BindingSchema).annotate({
      description: 'The list of bindings in the instance.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
    }),
  ),
})
  .annotate({ description: 'The response for the `ListBindings()` method.' })
  .annotate({ identifier: 'GoogleCloudServicebrokerV1beta1__ListBindingsResponse' })

export type GoogleCloudServicebrokerV1beta1ListBindingsResponse = Schema.Schema.Type<
  typeof GoogleCloudServicebrokerV1beta1ListBindingsResponseSchema
>

export const GoogleCloudServicebrokerV1beta1ListBrokersResponseSchema = Schema.Struct({
  brokers: Schema.optionalKey(
    Schema.Array(GoogleCloudServicebrokerV1beta1BrokerSchema).annotate({
      description: 'The list of brokers in the container.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
    }),
  ),
})
  .annotate({ description: 'The response for the `ListBrokers()` method.' })
  .annotate({ identifier: 'GoogleCloudServicebrokerV1beta1__ListBrokersResponse' })

export type GoogleCloudServicebrokerV1beta1ListBrokersResponse = Schema.Schema.Type<
  typeof GoogleCloudServicebrokerV1beta1ListBrokersResponseSchema
>

export const GoogleCloudServicebrokerV1beta1PlanSchema = Schema.Struct({
  bindable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies whether instances of the service can be bound to applications.\nIf not specified, `Service.bindable` will be presumed.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Textual description of the plan. Optional.' }),
  ),
  free: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the service is free.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID is a globally unique identifier used to uniquely identify the plan.\nUser must make no presumption about the format of this field.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'A list of metadata for a service offering.\nMetadata is an arbitrary JSON object.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User friendly name of the plan.\nThe name must be globally unique within GCP project.\nNote, which is different from ("This must be globally unique within a\nplatform marketplace").',
    }),
  ),
  schemas: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description: 'Schema definitions for service instances and bindings for the plan.',
    }),
  ),
})
  .annotate({ description: 'Plan message describes a Service Plan.' })
  .annotate({ identifier: 'GoogleCloudServicebrokerV1beta1__Plan' })

export type GoogleCloudServicebrokerV1beta1Plan = Schema.Schema.Type<
  typeof GoogleCloudServicebrokerV1beta1PlanSchema
>

export const GoogleCloudServicebrokerV1beta1ServiceSchema = Schema.Struct({
  bindable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies whether instances of the service can be bound to applications.\nRequired.',
    }),
  ),
  binding_retrievable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the service provides an endpoint to get service bindings.',
    }),
  ),
  bindings_retrievable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the service provides an endpoint to get service bindings.',
    }),
  ),
  dashboard_client: Schema.optionalKey(
    GoogleCloudServicebrokerV1beta1DashboardClientSchema.annotate({
      description: 'Information to activate Dashboard SSO feature.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Textual description of the service. Required.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID is a globally unique identifier used to uniquely identify the service.\nID is an opaque string.',
    }),
  ),
  instances_retrievable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the service provides an endpoint to get service instances.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'A list of metadata for a service offering.\nMetadata is an arbitrary JSON object.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User friendly service name.\nName must match [a-z0-9]+ regexp.\nThe name must be globally unique within GCP project.\nNote, which is different from ("This must be globally unique within a\nplatform marketplace").\nRequired.',
    }),
  ),
  plan_updateable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the service supports upgrade/downgrade for some plans.',
    }),
  ),
  plans: Schema.optionalKey(
    Schema.Array(GoogleCloudServicebrokerV1beta1PlanSchema).annotate({
      description: 'A list of plans for this service.\nAt least one plan is required.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Tags provide a flexible mechanism to expose a classification, attribute, or\nbase technology of a service.',
    }),
  ),
})
  .annotate({
    description:
      'The resource model mostly follows the Open Service Broker API, as\ndescribed here:\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/_spec.md\nThough due to Google Specifics it has additional optional fields.',
  })
  .annotate({ identifier: 'GoogleCloudServicebrokerV1beta1__Service' })

export type GoogleCloudServicebrokerV1beta1Service = Schema.Schema.Type<
  typeof GoogleCloudServicebrokerV1beta1ServiceSchema
>

export const GoogleCloudServicebrokerV1beta1ListCatalogResponseSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
    }),
  ),
  services: Schema.optionalKey(
    Schema.Array(GoogleCloudServicebrokerV1beta1ServiceSchema).annotate({
      description: 'The services available for the requested GCP project.',
    }),
  ),
})
  .annotate({ description: 'Response message for the `ListCatalog()` method.' })
  .annotate({ identifier: 'GoogleCloudServicebrokerV1beta1__ListCatalogResponse' })

export type GoogleCloudServicebrokerV1beta1ListCatalogResponse = Schema.Schema.Type<
  typeof GoogleCloudServicebrokerV1beta1ListCatalogResponseSchema
>

export const GoogleCloudServicebrokerV1beta1ServiceInstanceSchema = Schema.Struct({
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Platform specific contextual information under which the service instance\nis to be provisioned. This replaces organization_guid and space_guid.\nBut can also contain anything.\nCurrently only used for logging context information.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp for when the instance was created.',
    }),
  ),
  deploymentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. String containing the Deployment Manager deployment name that was created\nfor this instance,',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'To return errors when GetInstance call is done via HTTP to be unified with\nother methods.',
    }),
  ),
  instance_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the service instance. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.',
    }),
  ),
  organization_guid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The platform GUID for the organization under which the service is to be\nprovisioned.\nRequired.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Configuration options for the service instance.\nParameters is JSON object serialized to string.',
    }),
  ),
  plan_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.',
    }),
  ),
  previous_values: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Used only in UpdateServiceInstance request to optionally specify previous\nfields.',
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the instance, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id',
    }),
  ),
  service_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.',
    }),
  ),
  space_guid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier for the project space within the platform organization.\nRequired.',
    }),
  ),
})
  .annotate({
    description: 'Message describing inputs to Provision and Update Service instance requests.',
  })
  .annotate({ identifier: 'GoogleCloudServicebrokerV1beta1__ServiceInstance' })

export type GoogleCloudServicebrokerV1beta1ServiceInstance = Schema.Schema.Type<
  typeof GoogleCloudServicebrokerV1beta1ServiceInstanceSchema
>

export const GoogleCloudServicebrokerV1beta1ListServiceInstancesResponseSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
    }),
  ),
  instances: Schema.optionalKey(
    Schema.Array(GoogleCloudServicebrokerV1beta1ServiceInstanceSchema).annotate({
      description: 'The list of instances in the broker.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This token allows you to get the next page of results for list requests.\nIf the number of results is larger than `pageSize`, use the `nextPageToken`\nas a value for the query parameter `pageToken` in the next list request.\nSubsequent list requests will have their own `nextPageToken` to continue\npaging through the results',
    }),
  ),
})
  .annotate({ description: 'The response for the `ListServiceInstances()` method.' })
  .annotate({ identifier: 'GoogleCloudServicebrokerV1beta1__ListServiceInstancesResponse' })

export type GoogleCloudServicebrokerV1beta1ListServiceInstancesResponse = Schema.Schema.Type<
  typeof GoogleCloudServicebrokerV1beta1ListServiceInstancesResponseSchema
>

export const GoogleCloudServicebrokerV1beta1OperationSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional description of the Operation state.' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The state of the operation.\nValid values are: "in progress", "succeeded", and "failed".',
    }),
  ),
})
  .annotate({
    description: 'Describes a long running operation, which conforms to OpenService API.',
  })
  .annotate({ identifier: 'GoogleCloudServicebrokerV1beta1__Operation' })

export type GoogleCloudServicebrokerV1beta1Operation = Schema.Schema.Type<
  typeof GoogleCloudServicebrokerV1beta1OperationSchema
>

export const GoogleCloudServicebrokerV1beta1UpdateServiceInstanceResponseSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used to communicate description of the response. Usually for non-standard\nerror codes.\nhttps://github.com/openservicebrokerapi/servicebroker/blob/master/spec.md#service-broker-errors',
    }),
  ),
  operation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If broker executes operation asynchronously, this is the operation ID that\ncan be polled to check the completion status of said operation.',
    }),
  ),
})
  .annotate({ description: 'Response for the `UpdateServiceInstance()` method.' })
  .annotate({ identifier: 'GoogleCloudServicebrokerV1beta1__UpdateServiceInstanceResponse' })

export type GoogleCloudServicebrokerV1beta1UpdateServiceInstanceResponse = Schema.Schema.Type<
  typeof GoogleCloudServicebrokerV1beta1UpdateServiceInstanceResponseSchema
>

export const GoogleTypeExprSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional description of the expression. This is a longer text which\ndescribes the expression, e.g. when hovered over it in a UI.',
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Textual representation of an expression in\nCommon Expression Language syntax.\n\nThe application context of the containing message determines which\nwell-known feature set of CEL is supported.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional string indicating the location of the expression for error\nreporting, e.g. a file name and a position in the file.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional title for the expression, i.e. a short string describing\nits purpose. This can be used e.g. in UIs which allow to enter the\nexpression.',
    }),
  ),
})
  .annotate({
    description:
      'Represents an expression text. Example:\n\n    title: "User account presence"\n    description: "Determines whether the request has a user account"\n    expression: "size(request.user) > 0"',
  })
  .annotate({ identifier: 'GoogleType__Expr' })

export type GoogleTypeExpr = Schema.Schema.Type<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = Schema.Struct({
  condition: Schema.optionalKey(
    GoogleTypeExprSchema.annotate({
      description:
        'The condition that is associated with this binding.\nNOTE: An unsatisfied condition will not allow user access via current\nbinding. Different bindings, including their conditions, are examined\nindependently.',
    }),
  ),
  members: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the identities requesting access for a Cloud Platform resource.\n`members` can have the following values:\n\n* `allUsers`: A special identifier that represents anyone who is\n   on the internet; with or without a Google account.\n\n* `allAuthenticatedUsers`: A special identifier that represents anyone\n   who is authenticated with a Google account or a service account.\n\n* `user:{emailid}`: An email address that represents a specific Google\n   account. For example, `alice@example.com` .\n\n\n* `serviceAccount:{emailid}`: An email address that represents a service\n   account. For example, `my-other-app@appspot.gserviceaccount.com`.\n\n* `group:{emailid}`: An email address that represents a Google group.\n   For example, `admins@example.com`.\n\n* `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique\n   identifier) representing a user that has been recently deleted. For\n   example, `alice@example.com?uid=123456789012345678901`. If the user is\n   recovered, this value reverts to `user:{emailid}` and the recovered user\n   retains the role in the binding.\n\n* `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus\n   unique identifier) representing a service account that has been recently\n   deleted. For example,\n   `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`.\n   If the service account is undeleted, this value reverts to\n   `serviceAccount:{emailid}` and the undeleted service account retains the\n   role in the binding.\n\n* `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique\n   identifier) representing a Google group that has been recently\n   deleted. For example, `admins@example.com?uid=123456789012345678901`. If\n   the group is recovered, this value reverts to `group:{emailid}` and the\n   recovered group retains the role in the binding.\n\n\n* `domain:{domain}`: The G Suite domain (primary) that represents all the    users of that domain. For example, `google.com` or `example.com`.\n\n',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role that is assigned to `members`.\nFor example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
    }),
  ),
})
  .annotate({ description: 'Associates `members` with a `role`.' })
  .annotate({ identifier: 'GoogleIamV1__Binding' })

export type GoogleIamV1Binding = Schema.Schema.Type<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1PolicySchema = Schema.Struct({
  bindings: Schema.optionalKey(
    Schema.Array(GoogleIamV1BindingSchema).annotate({
      description:
        'Associates a list of `members` to a `role`. Optionally, may specify a\n`condition` that determines how and when the `bindings` are applied. Each\nof the `bindings` must contain at least one member.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`etag` is used for optimistic concurrency control as a way to help\nprevent simultaneous updates of a policy from overwriting each other.\nIt is strongly suggested that systems make use of the `etag` in the\nread-modify-write cycle to perform policy updates in order to avoid race\nconditions: An `etag` is returned in the response to `getIamPolicy`, and\nsystems are expected to put that etag in the request to `setIamPolicy` to\nensure that their change will be applied to the same version of the policy.\n\n**Important:** If you use IAM Conditions, you must include the `etag` field\nwhenever you call `setIamPolicy`. If you omit this field, then IAM allows\nyou to overwrite a version `3` policy with a version `1` policy, and all of\nthe conditions in the version `3` policy are lost.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the format of the policy.\n\nValid values are `0`, `1`, and `3`. Requests that specify an invalid value\nare rejected.\n\nAny operation that affects conditional role bindings must specify version\n`3`. This requirement applies to the following operations:\n\n* Getting a policy that includes a conditional role binding\n* Adding a conditional role binding to a policy\n* Changing a conditional role binding in a policy\n* Removing any role binding, with or without a condition, from a policy\n  that includes conditions\n\n**Important:** If you use IAM Conditions, you must include the `etag` field\nwhenever you call `setIamPolicy`. If you omit this field, then IAM allows\nyou to overwrite a version `3` policy with a version `1` policy, and all of\nthe conditions in the version `3` policy are lost.\n\nIf a policy does not include any conditions, operations on that policy may\nspecify any valid version or leave the field unset.',
    }),
  ),
})
  .annotate({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access\ncontrols for Google Cloud resources.\n\n\nA `Policy` is a collection of `bindings`. A `binding` binds one or more\n`members` to a single `role`. Members can be user accounts, service accounts,\nGoogle groups, and domains (such as G Suite). A `role` is a named list of\npermissions; each `role` can be an IAM predefined role or a user-created\ncustom role.\n\nOptionally, a `binding` can specify a `condition`, which is a logical\nexpression that allows access to a resource only if the expression evaluates\nto `true`. A condition can add constraints based on attributes of the\nrequest, the resource, or both.\n\n**JSON example:**\n\n    {\n      "bindings": [\n        {\n          "role": "roles/resourcemanager.organizationAdmin",\n          "members": [\n            "user:mike@example.com",\n            "group:admins@example.com",\n            "domain:google.com",\n            "serviceAccount:my-project-id@appspot.gserviceaccount.com"\n          ]\n        },\n        {\n          "role": "roles/resourcemanager.organizationViewer",\n          "members": ["user:eve@example.com"],\n          "condition": {\n            "title": "expirable access",\n            "description": "Does not grant access after Sep 2020",\n            "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')",\n          }\n        }\n      ],\n      "etag": "BwWWja0YfJA=",\n      "version": 3\n    }\n\n**YAML example:**\n\n    bindings:\n    - members:\n      - user:mike@example.com\n      - group:admins@example.com\n      - domain:google.com\n      - serviceAccount:my-project-id@appspot.gserviceaccount.com\n      role: roles/resourcemanager.organizationAdmin\n    - members:\n      - user:eve@example.com\n      role: roles/resourcemanager.organizationViewer\n      condition:\n        title: expirable access\n        description: Does not grant access after Sep 2020\n        expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\')\n    - etag: BwWWja0YfJA=\n    - version: 3\n\nFor a description of IAM and its features, see the\n[IAM documentation](https://cloud.google.com/iam/docs/).',
  })
  .annotate({ identifier: 'GoogleIamV1__Policy' })

export type GoogleIamV1Policy = Schema.Schema.Type<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = Schema.Struct({
  policy: Schema.optionalKey(
    GoogleIamV1PolicySchema.annotate({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of\nthe policy is limited to a few 10s of KB. An empty policy is a\nvalid policy but certain Cloud Platform services (such as Projects)\nmight reject them.',
    }),
  ),
})
  .annotate({ description: 'Request message for `SetIamPolicy` method.' })
  .annotate({ identifier: 'GoogleIamV1__SetIamPolicyRequest' })

export type GoogleIamV1SetIamPolicyRequest = Schema.Schema.Type<
  typeof GoogleIamV1SetIamPolicyRequestSchema
>

export const GoogleIamV1TestIamPermissionsRequestSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The set of permissions to check for the `resource`. Permissions with\nwildcards (such as '*' or 'storage.*') are not allowed. For more\ninformation see\n[IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).",
    }),
  ),
})
  .annotate({ description: 'Request message for `TestIamPermissions` method.' })
  .annotate({ identifier: 'GoogleIamV1__TestIamPermissionsRequest' })

export type GoogleIamV1TestIamPermissionsRequest = Schema.Schema.Type<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A subset of `TestPermissionsRequest.permissions` that the caller is\nallowed.',
    }),
  ),
})
  .annotate({ description: 'Response message for `TestIamPermissions` method.' })
  .annotate({ identifier: 'GoogleIamV1__TestIamPermissionsResponse' })

export type GoogleIamV1TestIamPermissionsResponse = Schema.Schema.Type<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({})
  .annotate({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated\nempty messages in your APIs. A typical example is to use it as the request\nor the response type of an API method. For instance:\n\n    service Foo {\n      rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty);\n    }\n\nThe JSON representation for `Empty` is empty JSON object `{}`.',
  })
  .annotate({ identifier: 'GoogleProtobuf__Empty' })

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['json', 'media', 'proto']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('json')),
    ),
  ),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    )
      .pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      )
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
      schema: resolver(
        Schema.toStandardSchemaV1(GoogleCloudServicebrokerV1beta1ServiceInstanceSchema),
      ),
    },
  },
}
