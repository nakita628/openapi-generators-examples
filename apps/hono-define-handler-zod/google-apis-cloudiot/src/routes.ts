import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BindDeviceToGatewayRequestSchema = z
  .object({
    deviceId: z
      .string()
      .meta({
        description:
          'Required. The device to associate with the specified gateway. The value of `device_id` can be either the device numeric ID or the user-defined device identifier.',
      })
      .exactOptional(),
    gatewayId: z
      .string()
      .meta({
        description:
          'Required. The value of `gateway_id` can be either the device numeric ID or the user-defined device identifier.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for `BindDeviceToGateway`.' })

export type BindDeviceToGatewayRequest = z.infer<typeof BindDeviceToGatewayRequestSchema>

export const BindDeviceToGatewayResponseSchema = z
  .object({})
  .meta({ description: 'Response for `BindDeviceToGateway`.' })

export type BindDeviceToGatewayResponse = z.infer<typeof BindDeviceToGatewayResponseSchema>

export const ExprSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })

export type Expr = z.infer<typeof ExprSchema>

export const BindingSchema = z
  .object({
    condition: ExprSchema.meta({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = z.infer<typeof BindingSchema>

export const DeviceConfigSchema = z
  .object({
    binaryData: z.string().meta({ description: 'The device configuration data.' }).exactOptional(),
    cloudUpdateTime: z
      .string()
      .meta({
        description:
          '[Output only] The time at which this configuration version was updated in Cloud IoT Core. This timestamp is set by the server.',
      })
      .exactOptional(),
    deviceAckTime: z
      .string()
      .meta({
        description:
          '[Output only] The time at which Cloud IoT Core received the acknowledgment from the device, indicating that the device has received this configuration version. If this field is not present, the device has not yet acknowledged that it received this version. Note that when the config was sent to the device, many config versions may have been available in Cloud IoT Core while the device was disconnected, and on connection, only the latest version is sent to the device. Some versions may never be sent to the device, and therefore are never acknowledged. This timestamp is set by Cloud IoT Core.',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          '[Output only] The version of this update. The version number is assigned by the server, and is always greater than 0 after device creation. The version must be 0 on the `CreateDevice` request if a `config` is specified; the response of `CreateDevice` will always have a value of 1.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The device configuration. Eventually delivered to devices.' })

export type DeviceConfig = z.infer<typeof DeviceConfigSchema>

export const PublicKeyCredentialSchema = z
  .object({
    format: z
      .enum([
        'UNSPECIFIED_PUBLIC_KEY_FORMAT',
        'RSA_PEM',
        'RSA_X509_PEM',
        'ES256_PEM',
        'ES256_X509_PEM',
      ])
      .meta({ description: 'The format of the key.' })
      .exactOptional(),
    key: z.string().meta({ description: 'The key data.' }).exactOptional(),
  })
  .meta({ description: 'A public key format and data.' })

export type PublicKeyCredential = z.infer<typeof PublicKeyCredentialSchema>

export const DeviceCredentialSchema = z
  .object({
    expirationTime: z
      .string()
      .meta({
        description:
          '[Optional] The time at which this credential becomes invalid. This credential will be ignored for new client authentication requests after this timestamp; however, it will not be automatically deleted.',
      })
      .exactOptional(),
    publicKey: PublicKeyCredentialSchema.meta({
      description:
        'A public key used to verify the signature of JSON Web Tokens (JWTs). When adding a new device credential, either via device creation or via modifications, this public key credential may be required to be signed by one of the registry level certificates. More specifically, if the registry contains at least one certificate, any new device credential must be signed by one of the registry certificates. As a result, when the registry contains certificates, only X.509 certificates are accepted as device credentials. However, if the registry does not contain a certificate, self-signed certificates and public keys will be accepted. New device credentials must be different from every registry-level certificate.',
    }).exactOptional(),
  })
  .meta({ description: 'A server-stored device credential used for authentication.' })

export type DeviceCredential = z.infer<typeof DeviceCredentialSchema>

export const GatewayConfigSchema = z
  .object({
    gatewayAuthMethod: z
      .enum([
        'GATEWAY_AUTH_METHOD_UNSPECIFIED',
        'ASSOCIATION_ONLY',
        'DEVICE_AUTH_TOKEN_ONLY',
        'ASSOCIATION_AND_DEVICE_AUTH_TOKEN',
      ])
      .meta({
        description:
          'Indicates how to authorize and/or authenticate devices to access the gateway.',
      })
      .exactOptional(),
    gatewayType: z
      .enum(['GATEWAY_TYPE_UNSPECIFIED', 'GATEWAY', 'NON_GATEWAY'])
      .meta({ description: 'Indicates whether the device is a gateway.' })
      .exactOptional(),
    lastAccessedGatewayId: z
      .string()
      .meta({
        description: '[Output only] The ID of the gateway the device accessed most recently.',
      })
      .exactOptional(),
    lastAccessedGatewayTime: z
      .string()
      .meta({
        description:
          '[Output only] The most recent time at which the device accessed the gateway specified in `last_accessed_gateway`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Gateway-related configuration and state.' })

export type GatewayConfig = z.infer<typeof GatewayConfigSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const DeviceStateSchema = z
  .object({
    binaryData: z.string().meta({ description: 'The device state data.' }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          '[Output only] The time at which this state version was updated in Cloud IoT Core.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The device state, as reported by the device.' })

export type DeviceState = z.infer<typeof DeviceStateSchema>

export const DeviceSchema = z
  .object({
    blocked: z
      .boolean()
      .meta({
        description:
          'If a device is blocked, connections or requests from this device will fail. Can be used to temporarily prevent the device from connecting if, for example, the sensor is generating bad data and needs maintenance.',
      })
      .exactOptional(),
    config: DeviceConfigSchema.meta({
      description:
        'The most recent device configuration, which is eventually sent from Cloud IoT Core to the device. If not present on creation, the configuration will be initialized with an empty payload and version value of `1`. To update this field after creation, use the `DeviceManager.ModifyCloudToDeviceConfig` method.',
    }).exactOptional(),
    credentials: z
      .array(DeviceCredentialSchema)
      .meta({
        description:
          'The credentials used to authenticate this device. To allow credential rotation without interruption, multiple device credentials can be bound to this device. No more than 3 credentials can be bound to a single device at a time. When new credentials are added to a device, they are verified against the registry credentials. For details, see the description of the `DeviceRegistry.credentials` field.',
      })
      .exactOptional(),
    gatewayConfig: GatewayConfigSchema.meta({
      description: 'Gateway-related configuration and state.',
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The user-defined device identifier. The device ID must be unique within a device registry.',
      })
      .exactOptional(),
    lastConfigAckTime: z
      .string()
      .meta({
        description:
          '[Output only] The last time a cloud-to-device config version acknowledgment was received from the device. This field is only for configurations sent through MQTT.',
      })
      .exactOptional(),
    lastConfigSendTime: z
      .string()
      .meta({
        description:
          '[Output only] The last time a cloud-to-device config version was sent to the device.',
      })
      .exactOptional(),
    lastErrorStatus: StatusSchema.meta({
      description:
        "[Output only] The error message of the most recent error, such as a failure to publish to Cloud Pub/Sub. 'last_error_time' is the timestamp of this field. If no errors have occurred, this field has an empty message and the status code 0 == OK. Otherwise, this field is expected to have a status code other than OK.",
    }).exactOptional(),
    lastErrorTime: z
      .string()
      .meta({
        description:
          "[Output only] The time the most recent error occurred, such as a failure to publish to Cloud Pub/Sub. This field is the timestamp of 'last_error_status'.",
      })
      .exactOptional(),
    lastEventTime: z
      .string()
      .meta({
        description:
          '[Output only] The last time a telemetry event was received. Timestamps are periodically collected and written to storage; they may be stale by a few minutes.',
      })
      .exactOptional(),
    lastHeartbeatTime: z
      .string()
      .meta({
        description:
          '[Output only] The last time an MQTT `PINGREQ` was received. This field applies only to devices connecting through MQTT. MQTT clients usually only send `PINGREQ` messages if the connection is idle, and no other messages have been sent. Timestamps are periodically collected and written to storage; they may be stale by a few minutes.',
      })
      .exactOptional(),
    lastStateTime: z
      .string()
      .meta({
        description:
          '[Output only] The last time a state event was received. Timestamps are periodically collected and written to storage; they may be stale by a few minutes.',
      })
      .exactOptional(),
    logLevel: z
      .enum(['LOG_LEVEL_UNSPECIFIED', 'NONE', 'ERROR', 'INFO', 'DEBUG'])
      .meta({
        description:
          '**Beta Feature** The logging verbosity for device activity. If unspecified, DeviceRegistry.log_level will be used.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The metadata key-value pairs assigned to the device. This metadata is not interpreted or indexed by Cloud IoT Core. It can be used to add contextual information for the device. Keys must conform to the regular expression a-zA-Z+ and be less than 128 bytes in length. Values are free-form strings. Each value must be less than or equal to 32 KB in size. The total size of all keys and values must be less than 256 KB, and the maximum number of key-value pairs is 500.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource path name. For example, `projects/p1/locations/us-central1/registries/registry0/devices/dev0` or `projects/p1/locations/us-central1/registries/registry0/devices/{num_id}`. When `name` is populated as a response from the service, it always ends in the device numeric ID.',
      })
      .exactOptional(),
    numId: z
      .string()
      .meta({
        description:
          '[Output only] A server-defined unique numeric ID for the device. This is a more compact way to identify devices, and it is globally unique.',
      })
      .exactOptional(),
    state: DeviceStateSchema.meta({
      description:
        '[Output only] The state most recently received from the device. If no state has been reported, this field is not present.',
    }).exactOptional(),
  })
  .meta({ description: 'The device resource.' })

export type Device = z.infer<typeof DeviceSchema>

export const X509CertificateDetailsSchema = z
  .object({
    expiryTime: z
      .string()
      .meta({ description: 'The time the certificate becomes invalid.' })
      .exactOptional(),
    issuer: z
      .string()
      .meta({ description: 'The entity that signed the certificate.' })
      .exactOptional(),
    publicKeyType: z
      .string()
      .meta({ description: 'The type of public key in the certificate.' })
      .exactOptional(),
    signatureAlgorithm: z
      .string()
      .meta({ description: 'The algorithm used to sign the certificate.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time the certificate becomes valid.' })
      .exactOptional(),
    subject: z
      .string()
      .meta({ description: 'The entity the certificate and public key belong to.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of an X.509 certificate. For informational purposes only.' })

export type X509CertificateDetails = z.infer<typeof X509CertificateDetailsSchema>

export const PublicKeyCertificateSchema = z
  .object({
    certificate: z.string().meta({ description: 'The certificate data.' }).exactOptional(),
    format: z
      .enum(['UNSPECIFIED_PUBLIC_KEY_CERTIFICATE_FORMAT', 'X509_CERTIFICATE_PEM'])
      .meta({ description: 'The certificate format.' })
      .exactOptional(),
    x509Details: X509CertificateDetailsSchema.meta({
      description: '[Output only] The certificate details. Used only for X.509 certificates.',
    }).exactOptional(),
  })
  .meta({ description: 'A public key certificate format and data.' })

export type PublicKeyCertificate = z.infer<typeof PublicKeyCertificateSchema>

export const RegistryCredentialSchema = z
  .object({
    publicKeyCertificate: PublicKeyCertificateSchema.meta({
      description: 'A public key certificate used to verify the device credentials.',
    }).exactOptional(),
  })
  .meta({ description: 'A server-stored registry credential used to validate device credentials.' })

export type RegistryCredential = z.infer<typeof RegistryCredentialSchema>

export const EventNotificationConfigSchema = z
  .object({
    pubsubTopicName: z
      .string()
      .meta({
        description:
          'A Cloud Pub/Sub topic name. For example, `projects/myProject/topics/deviceEvents`.',
      })
      .exactOptional(),
    subfolderMatches: z
      .string()
      .meta({
        description:
          "If the subfolder name matches this string exactly, this configuration will be used. The string must not include the leading '/' character. If empty, all strings are matched. This field is used only for telemetry events; subfolders are not supported for state changes.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The configuration for forwarding telemetry events.' })

export type EventNotificationConfig = z.infer<typeof EventNotificationConfigSchema>

export const HttpConfigSchema = z
  .object({
    httpEnabledState: z
      .enum(['HTTP_STATE_UNSPECIFIED', 'HTTP_ENABLED', 'HTTP_DISABLED'])
      .meta({
        description:
          'If enabled, allows devices to use DeviceService via the HTTP protocol. Otherwise, any requests to DeviceService will fail for this registry.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The configuration of the HTTP bridge for a device registry.' })

export type HttpConfig = z.infer<typeof HttpConfigSchema>

export const MqttConfigSchema = z
  .object({
    mqttEnabledState: z
      .enum(['MQTT_STATE_UNSPECIFIED', 'MQTT_ENABLED', 'MQTT_DISABLED'])
      .meta({
        description:
          'If enabled, allows connections using the MQTT protocol. Otherwise, MQTT connections to this registry will fail.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The configuration of MQTT for a device registry.' })

export type MqttConfig = z.infer<typeof MqttConfigSchema>

export const StateNotificationConfigSchema = z
  .object({
    pubsubTopicName: z
      .string()
      .meta({
        description:
          'A Cloud Pub/Sub topic name. For example, `projects/myProject/topics/deviceEvents`.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The configuration for notification of new states received from the device.',
  })

export type StateNotificationConfig = z.infer<typeof StateNotificationConfigSchema>

export const DeviceRegistrySchema = z
  .object({
    credentials: z
      .array(RegistryCredentialSchema)
      .meta({
        description:
          'The credentials used to verify the device credentials. No more than 10 credentials can be bound to a single registry at a time. The verification process occurs at the time of device creation or update. If this field is empty, no verification is performed. Otherwise, the credentials of a newly created device or added credentials of an updated device should be signed with one of these registry credentials. Note, however, that existing devices will never be affected by modifications to this list of credentials: after a device has been successfully created in a registry, it should be able to connect even if its registry credentials are revoked, deleted, or modified.',
      })
      .exactOptional(),
    eventNotificationConfigs: z
      .array(EventNotificationConfigSchema)
      .meta({
        description:
          "The configuration for notification of telemetry events received from the device. All telemetry events that were successfully published by the device and acknowledged by Cloud IoT Core are guaranteed to be delivered to Cloud Pub/Sub. If multiple configurations match a message, only the first matching configuration is used. If you try to publish a device telemetry event using MQTT without specifying a Cloud Pub/Sub topic for the device's registry, the connection closes automatically. If you try to do so using an HTTP connection, an error is returned. Up to 10 configurations may be provided.",
      })
      .exactOptional(),
    httpConfig: HttpConfigSchema.meta({
      description: 'The DeviceService (HTTP) configuration for this device registry.',
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The identifier of this device registry. For example, `myRegistry`.' })
      .exactOptional(),
    logLevel: z
      .enum(['LOG_LEVEL_UNSPECIFIED', 'NONE', 'ERROR', 'INFO', 'DEBUG'])
      .meta({
        description:
          '**Beta Feature** The default logging verbosity for activity from devices in this registry. The verbosity level can be overridden by Device.log_level.',
      })
      .exactOptional(),
    mqttConfig: MqttConfigSchema.meta({
      description: 'The MQTT configuration for this device registry.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource path name. For example, `projects/example-project/locations/us-central1/registries/my-registry`.',
      })
      .exactOptional(),
    stateNotificationConfig: StateNotificationConfigSchema.meta({
      description:
        "The configuration for notification of new states received from the device. State updates are guaranteed to be stored in the state history, but notifications to Cloud Pub/Sub are not guaranteed. For example, if permissions are misconfigured or the specified topic doesn't exist, no notification will be published but the state will still be stored in Cloud IoT Core.",
    }).exactOptional(),
  })
  .meta({ description: 'A container for a group of devices.' })

export type DeviceRegistry = z.infer<typeof DeviceRegistrySchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const GetPolicyOptionsSchema = z
  .object({
    requestedPolicyVersion: z
      .int32()
      .meta({
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Encapsulates settings provided to GetIamPolicy.' })

export type GetPolicyOptions = z.infer<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = z
  .object({
    options: GetPolicyOptionsSchema.meta({
      description:
        'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for `GetIamPolicy` method.' })

export type GetIamPolicyRequest = z.infer<typeof GetIamPolicyRequestSchema>

export const ListDeviceConfigVersionsResponseSchema = z
  .object({
    deviceConfigs: z
      .array(DeviceConfigSchema)
      .meta({
        description:
          'The device configuration for the last few versions. Versions are listed in decreasing order, starting from the most recent one.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for `ListDeviceConfigVersions`.' })

export type ListDeviceConfigVersionsResponse = z.infer<
  typeof ListDeviceConfigVersionsResponseSchema
>

export const ListDeviceRegistriesResponseSchema = z
  .object({
    deviceRegistries: z
      .array(DeviceRegistrySchema)
      .meta({ description: 'The registries that matched the query.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If not empty, indicates that there may be more registries that match the request; this value should be passed in a new `ListDeviceRegistriesRequest`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for `ListDeviceRegistries`.' })

export type ListDeviceRegistriesResponse = z.infer<typeof ListDeviceRegistriesResponseSchema>

export const ListDeviceStatesResponseSchema = z
  .object({
    deviceStates: z
      .array(DeviceStateSchema)
      .meta({
        description:
          'The last few device states. States are listed in descending order of server update time, starting from the most recent one.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for `ListDeviceStates`.' })

export type ListDeviceStatesResponse = z.infer<typeof ListDeviceStatesResponseSchema>

export const ListDevicesResponseSchema = z
  .object({
    devices: z
      .array(DeviceSchema)
      .meta({ description: 'The devices that match the request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If not empty, indicates that there may be more devices that match the request; this value should be passed in a new `ListDevicesRequest`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for `ListDevices`.' })

export type ListDevicesResponse = z.infer<typeof ListDevicesResponseSchema>

export const ModifyCloudToDeviceConfigRequestSchema = z
  .object({
    binaryData: z
      .string()
      .meta({ description: 'Required. The configuration data for the device.' })
      .exactOptional(),
    versionToUpdate: z
      .string()
      .meta({
        description:
          'The version number to update. If this value is zero, it will not check the version number of the server and will always update the current version; otherwise, this update will fail if the version number found on the server does not match this version number. This is used to support multiple simultaneous updates without losing data.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for `ModifyCloudToDeviceConfig`.' })

export type ModifyCloudToDeviceConfigRequest = z.infer<
  typeof ModifyCloudToDeviceConfigRequestSchema
>

export const PolicySchema = z
  .object({
    bindings: z
      .array(BindingSchema)
      .meta({
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  })

export type Policy = z.infer<typeof PolicySchema>

export const SendCommandToDeviceRequestSchema = z
  .object({
    binaryData: z
      .string()
      .meta({ description: 'Required. The command data to send to the device.' })
      .exactOptional(),
    subfolder: z
      .string()
      .meta({
        description:
          'Optional subfolder for the command. If empty, the command will be delivered to the /devices/{device-id}/commands topic, otherwise it will be delivered to the /devices/{device-id}/commands/{subfolder} topic. Multi-level subfolders are allowed. This field must not have more than 256 characters, and must not contain any MQTT wildcards ("+" or "#") or null characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for `SendCommandToDevice`.' })

export type SendCommandToDeviceRequest = z.infer<typeof SendCommandToDeviceRequestSchema>

export const SendCommandToDeviceResponseSchema = z
  .object({})
  .meta({ description: 'Response for `SendCommandToDevice`.' })

export type SendCommandToDeviceResponse = z.infer<typeof SendCommandToDeviceResponseSchema>

export const SetIamPolicyRequestSchema = z
  .object({
    policy: PolicySchema.meta({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for `SetIamPolicy` method.' })

export type SetIamPolicyRequest = z.infer<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `TestIamPermissions` method.' })

export type TestIamPermissionsRequest = z.infer<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TestIamPermissions` method.' })

export type TestIamPermissionsResponse = z.infer<typeof TestIamPermissionsResponseSchema>

export const UnbindDeviceFromGatewayRequestSchema = z
  .object({
    deviceId: z
      .string()
      .meta({
        description:
          'Required. The device to disassociate from the specified gateway. The value of `device_id` can be either the device numeric ID or the user-defined device identifier.',
      })
      .exactOptional(),
    gatewayId: z
      .string()
      .meta({
        description:
          'Required. The value of `gateway_id` can be either the device numeric ID or the user-defined device identifier.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for `UnbindDeviceFromGateway`.' })

export type UnbindDeviceFromGatewayRequest = z.infer<typeof UnbindDeviceFromGatewayRequestSchema>

export const UnbindDeviceFromGatewayResponseSchema = z
  .object({})
  .meta({ description: 'Response for `UnbindDeviceFromGateway`.' })

export type UnbindDeviceFromGatewayResponse = z.infer<typeof UnbindDeviceFromGatewayResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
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
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloudiot':
          'Register and manage devices in the Google Cloud IoT service',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloudiot':
          'Register and manage devices in the Google Cloud IoT service',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    fieldMask: z.string().exactOptional(),
  }),
  response: DeviceSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: DeviceSchema,
  response: DeviceSchema,
})

export const getV1NameConfigVersionsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    numVersions: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ListDeviceConfigVersionsResponseSchema,
})

export const getV1NameStatesHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    numStates: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ListDeviceStatesResponseSchema,
})

export const postV1NameModifyCloudToDeviceConfigHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ModifyCloudToDeviceConfigRequestSchema,
  response: DeviceConfigSchema,
})

export const postV1NameSendCommandToDeviceHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SendCommandToDeviceRequestSchema,
  response: SendCommandToDeviceResponseSchema,
})

export const getV1ParentDevicesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    deviceIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    deviceNumIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    fieldMask: z.string().exactOptional(),
    'gatewayListOptions.associationsDeviceId': z.string().exactOptional(),
    'gatewayListOptions.associationsGatewayId': z.string().exactOptional(),
    'gatewayListOptions.gatewayType': z
      .enum(['GATEWAY_TYPE_UNSPECIFIED', 'GATEWAY', 'NON_GATEWAY'])
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListDevicesResponseSchema,
})

export const postV1ParentDevicesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DeviceSchema,
  response: DeviceSchema,
})

export const getV1ParentRegistriesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListDeviceRegistriesResponseSchema,
})

export const postV1ParentRegistriesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DeviceRegistrySchema,
  response: DeviceRegistrySchema,
})

export const postV1ParentBindDeviceToGatewayHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BindDeviceToGatewayRequestSchema,
  response: BindDeviceToGatewayResponseSchema,
})

export const postV1ParentUnbindDeviceFromGatewayHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UnbindDeviceFromGatewayRequestSchema,
  response: UnbindDeviceFromGatewayResponseSchema,
})

export const postV1ResourceGetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})
