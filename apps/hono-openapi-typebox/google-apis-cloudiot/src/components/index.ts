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

export const BindDeviceToGatewayRequestSchema = Type.Object(
  {
    deviceId: Type.Optional(
      Type.String({
        description:
          'Required. The device to associate with the specified gateway. The value of `device_id` can be either the device numeric ID or the user-defined device identifier.',
      }),
    ),
    gatewayId: Type.Optional(
      Type.String({
        description:
          'Required. The value of `gateway_id` can be either the device numeric ID or the user-defined device identifier.',
      }),
    ),
  },
  { ref: 'BindDeviceToGatewayRequest', description: 'Request for `BindDeviceToGateway`.' },
)

export type BindDeviceToGatewayRequest = Static<typeof BindDeviceToGatewayRequestSchema>

export const BindDeviceToGatewayResponseSchema = Type.Object(
  {},
  { ref: 'BindDeviceToGatewayResponse', description: 'Response for `BindDeviceToGateway`.' },
)

export type BindDeviceToGatewayResponse = Static<typeof BindDeviceToGatewayResponseSchema>

export const ExprSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    ref: 'Expr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type Expr = Static<typeof ExprSchema>

export const BindingSchema = Type.Object(
  {
    condition: Type.Optional(ExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { ref: 'Binding', description: 'Associates `members`, or principals, with a `role`.' },
)

export type Binding = Static<typeof BindingSchema>

export const DeviceConfigSchema = Type.Object(
  {
    binaryData: Type.Optional(Type.String({ description: 'The device configuration data.' })),
    cloudUpdateTime: Type.Optional(
      Type.String({
        description:
          '[Output only] The time at which this configuration version was updated in Cloud IoT Core. This timestamp is set by the server.',
      }),
    ),
    deviceAckTime: Type.Optional(
      Type.String({
        description:
          '[Output only] The time at which Cloud IoT Core received the acknowledgment from the device, indicating that the device has received this configuration version. If this field is not present, the device has not yet acknowledged that it received this version. Note that when the config was sent to the device, many config versions may have been available in Cloud IoT Core while the device was disconnected, and on connection, only the latest version is sent to the device. Some versions may never be sent to the device, and therefore are never acknowledged. This timestamp is set by Cloud IoT Core.',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          '[Output only] The version of this update. The version number is assigned by the server, and is always greater than 0 after device creation. The version must be 0 on the `CreateDevice` request if a `config` is specified; the response of `CreateDevice` will always have a value of 1.',
      }),
    ),
  },
  {
    ref: 'DeviceConfig',
    description: 'The device configuration. Eventually delivered to devices.',
  },
)

export type DeviceConfig = Static<typeof DeviceConfigSchema>

export const PublicKeyCredentialSchema = Type.Object(
  {
    format: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED_PUBLIC_KEY_FORMAT'),
          Type.Literal('RSA_PEM'),
          Type.Literal('RSA_X509_PEM'),
          Type.Literal('ES256_PEM'),
          Type.Literal('ES256_X509_PEM'),
        ],
        { description: 'The format of the key.' },
      ),
    ),
    key: Type.Optional(Type.String({ description: 'The key data.' })),
  },
  { ref: 'PublicKeyCredential', description: 'A public key format and data.' },
)

export type PublicKeyCredential = Static<typeof PublicKeyCredentialSchema>

export const DeviceCredentialSchema = Type.Object(
  {
    expirationTime: Type.Optional(
      Type.String({
        description:
          '[Optional] The time at which this credential becomes invalid. This credential will be ignored for new client authentication requests after this timestamp; however, it will not be automatically deleted.',
      }),
    ),
    publicKey: Type.Optional(PublicKeyCredentialSchema),
  },
  {
    ref: 'DeviceCredential',
    description: 'A server-stored device credential used for authentication.',
  },
)

export type DeviceCredential = Static<typeof DeviceCredentialSchema>

export const GatewayConfigSchema = Type.Object(
  {
    gatewayAuthMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('GATEWAY_AUTH_METHOD_UNSPECIFIED'),
          Type.Literal('ASSOCIATION_ONLY'),
          Type.Literal('DEVICE_AUTH_TOKEN_ONLY'),
          Type.Literal('ASSOCIATION_AND_DEVICE_AUTH_TOKEN'),
        ],
        {
          description:
            'Indicates how to authorize and/or authenticate devices to access the gateway.',
        },
      ),
    ),
    gatewayType: Type.Optional(
      Type.Union(
        [
          Type.Literal('GATEWAY_TYPE_UNSPECIFIED'),
          Type.Literal('GATEWAY'),
          Type.Literal('NON_GATEWAY'),
        ],
        { description: 'Indicates whether the device is a gateway.' },
      ),
    ),
    lastAccessedGatewayId: Type.Optional(
      Type.String({
        description: '[Output only] The ID of the gateway the device accessed most recently.',
      }),
    ),
    lastAccessedGatewayTime: Type.Optional(
      Type.String({
        description:
          '[Output only] The most recent time at which the device accessed the gateway specified in `last_accessed_gateway`.',
      }),
    ),
  },
  { ref: 'GatewayConfig', description: 'Gateway-related configuration and state.' },
)

export type GatewayConfig = Static<typeof GatewayConfigSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const DeviceStateSchema = Type.Object(
  {
    binaryData: Type.Optional(Type.String({ description: 'The device state data.' })),
    updateTime: Type.Optional(
      Type.String({
        description:
          '[Output only] The time at which this state version was updated in Cloud IoT Core.',
      }),
    ),
  },
  { ref: 'DeviceState', description: 'The device state, as reported by the device.' },
)

export type DeviceState = Static<typeof DeviceStateSchema>

export const DeviceSchema = Type.Object(
  {
    blocked: Type.Optional(
      Type.Boolean({
        description:
          'If a device is blocked, connections or requests from this device will fail. Can be used to temporarily prevent the device from connecting if, for example, the sensor is generating bad data and needs maintenance.',
      }),
    ),
    config: Type.Optional(DeviceConfigSchema),
    credentials: Type.Optional(
      Type.Array(DeviceCredentialSchema, {
        description:
          'The credentials used to authenticate this device. To allow credential rotation without interruption, multiple device credentials can be bound to this device. No more than 3 credentials can be bound to a single device at a time. When new credentials are added to a device, they are verified against the registry credentials. For details, see the description of the `DeviceRegistry.credentials` field.',
      }),
    ),
    gatewayConfig: Type.Optional(GatewayConfigSchema),
    id: Type.Optional(
      Type.String({
        description:
          'The user-defined device identifier. The device ID must be unique within a device registry.',
      }),
    ),
    lastConfigAckTime: Type.Optional(
      Type.String({
        description:
          '[Output only] The last time a cloud-to-device config version acknowledgment was received from the device. This field is only for configurations sent through MQTT.',
      }),
    ),
    lastConfigSendTime: Type.Optional(
      Type.String({
        description:
          '[Output only] The last time a cloud-to-device config version was sent to the device.',
      }),
    ),
    lastErrorStatus: Type.Optional(StatusSchema),
    lastErrorTime: Type.Optional(
      Type.String({
        description:
          "[Output only] The time the most recent error occurred, such as a failure to publish to Cloud Pub/Sub. This field is the timestamp of 'last_error_status'.",
      }),
    ),
    lastEventTime: Type.Optional(
      Type.String({
        description:
          '[Output only] The last time a telemetry event was received. Timestamps are periodically collected and written to storage; they may be stale by a few minutes.',
      }),
    ),
    lastHeartbeatTime: Type.Optional(
      Type.String({
        description:
          '[Output only] The last time an MQTT `PINGREQ` was received. This field applies only to devices connecting through MQTT. MQTT clients usually only send `PINGREQ` messages if the connection is idle, and no other messages have been sent. Timestamps are periodically collected and written to storage; they may be stale by a few minutes.',
      }),
    ),
    lastStateTime: Type.Optional(
      Type.String({
        description:
          '[Output only] The last time a state event was received. Timestamps are periodically collected and written to storage; they may be stale by a few minutes.',
      }),
    ),
    logLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOG_LEVEL_UNSPECIFIED'),
          Type.Literal('NONE'),
          Type.Literal('ERROR'),
          Type.Literal('INFO'),
          Type.Literal('DEBUG'),
        ],
        {
          description:
            '**Beta Feature** The logging verbosity for device activity. If unspecified, DeviceRegistry.log_level will be used.',
        },
      ),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The metadata key-value pairs assigned to the device. This metadata is not interpreted or indexed by Cloud IoT Core. It can be used to add contextual information for the device. Keys must conform to the regular expression a-zA-Z+ and be less than 128 bytes in length. Values are free-form strings. Each value must be less than or equal to 32 KB in size. The total size of all keys and values must be less than 256 KB, and the maximum number of key-value pairs is 500.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource path name. For example, `projects/p1/locations/us-central1/registries/registry0/devices/dev0` or `projects/p1/locations/us-central1/registries/registry0/devices/{num_id}`. When `name` is populated as a response from the service, it always ends in the device numeric ID.',
      }),
    ),
    numId: Type.Optional(
      Type.String({
        description:
          '[Output only] A server-defined unique numeric ID for the device. This is a more compact way to identify devices, and it is globally unique.',
      }),
    ),
    state: Type.Optional(DeviceStateSchema),
  },
  { ref: 'Device', description: 'The device resource.' },
)

export type Device = Static<typeof DeviceSchema>

export const X509CertificateDetailsSchema = Type.Object(
  {
    expiryTime: Type.Optional(
      Type.String({ description: 'The time the certificate becomes invalid.' }),
    ),
    issuer: Type.Optional(Type.String({ description: 'The entity that signed the certificate.' })),
    publicKeyType: Type.Optional(
      Type.String({ description: 'The type of public key in the certificate.' }),
    ),
    signatureAlgorithm: Type.Optional(
      Type.String({ description: 'The algorithm used to sign the certificate.' }),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'The time the certificate becomes valid.' }),
    ),
    subject: Type.Optional(
      Type.String({ description: 'The entity the certificate and public key belong to.' }),
    ),
  },
  {
    ref: 'X509CertificateDetails',
    description: 'Details of an X.509 certificate. For informational purposes only.',
  },
)

export type X509CertificateDetails = Static<typeof X509CertificateDetailsSchema>

export const PublicKeyCertificateSchema = Type.Object(
  {
    certificate: Type.Optional(Type.String({ description: 'The certificate data.' })),
    format: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED_PUBLIC_KEY_CERTIFICATE_FORMAT'),
          Type.Literal('X509_CERTIFICATE_PEM'),
        ],
        { description: 'The certificate format.' },
      ),
    ),
    x509Details: Type.Optional(X509CertificateDetailsSchema),
  },
  { ref: 'PublicKeyCertificate', description: 'A public key certificate format and data.' },
)

export type PublicKeyCertificate = Static<typeof PublicKeyCertificateSchema>

export const RegistryCredentialSchema = Type.Object(
  { publicKeyCertificate: Type.Optional(PublicKeyCertificateSchema) },
  {
    ref: 'RegistryCredential',
    description: 'A server-stored registry credential used to validate device credentials.',
  },
)

export type RegistryCredential = Static<typeof RegistryCredentialSchema>

export const EventNotificationConfigSchema = Type.Object(
  {
    pubsubTopicName: Type.Optional(
      Type.String({
        description:
          'A Cloud Pub/Sub topic name. For example, `projects/myProject/topics/deviceEvents`.',
      }),
    ),
    subfolderMatches: Type.Optional(
      Type.String({
        description:
          "If the subfolder name matches this string exactly, this configuration will be used. The string must not include the leading '/' character. If empty, all strings are matched. This field is used only for telemetry events; subfolders are not supported for state changes.",
      }),
    ),
  },
  {
    ref: 'EventNotificationConfig',
    description: 'The configuration for forwarding telemetry events.',
  },
)

export type EventNotificationConfig = Static<typeof EventNotificationConfigSchema>

export const HttpConfigSchema = Type.Object(
  {
    httpEnabledState: Type.Optional(
      Type.Union(
        [
          Type.Literal('HTTP_STATE_UNSPECIFIED'),
          Type.Literal('HTTP_ENABLED'),
          Type.Literal('HTTP_DISABLED'),
        ],
        {
          description:
            'If enabled, allows devices to use DeviceService via the HTTP protocol. Otherwise, any requests to DeviceService will fail for this registry.',
        },
      ),
    ),
  },
  { ref: 'HttpConfig', description: 'The configuration of the HTTP bridge for a device registry.' },
)

export type HttpConfig = Static<typeof HttpConfigSchema>

export const MqttConfigSchema = Type.Object(
  {
    mqttEnabledState: Type.Optional(
      Type.Union(
        [
          Type.Literal('MQTT_STATE_UNSPECIFIED'),
          Type.Literal('MQTT_ENABLED'),
          Type.Literal('MQTT_DISABLED'),
        ],
        {
          description:
            'If enabled, allows connections using the MQTT protocol. Otherwise, MQTT connections to this registry will fail.',
        },
      ),
    ),
  },
  { ref: 'MqttConfig', description: 'The configuration of MQTT for a device registry.' },
)

export type MqttConfig = Static<typeof MqttConfigSchema>

export const StateNotificationConfigSchema = Type.Object(
  {
    pubsubTopicName: Type.Optional(
      Type.String({
        description:
          'A Cloud Pub/Sub topic name. For example, `projects/myProject/topics/deviceEvents`.',
      }),
    ),
  },
  {
    ref: 'StateNotificationConfig',
    description: 'The configuration for notification of new states received from the device.',
  },
)

export type StateNotificationConfig = Static<typeof StateNotificationConfigSchema>

export const DeviceRegistrySchema = Type.Object(
  {
    credentials: Type.Optional(
      Type.Array(RegistryCredentialSchema, {
        description:
          'The credentials used to verify the device credentials. No more than 10 credentials can be bound to a single registry at a time. The verification process occurs at the time of device creation or update. If this field is empty, no verification is performed. Otherwise, the credentials of a newly created device or added credentials of an updated device should be signed with one of these registry credentials. Note, however, that existing devices will never be affected by modifications to this list of credentials: after a device has been successfully created in a registry, it should be able to connect even if its registry credentials are revoked, deleted, or modified.',
      }),
    ),
    eventNotificationConfigs: Type.Optional(
      Type.Array(EventNotificationConfigSchema, {
        description:
          "The configuration for notification of telemetry events received from the device. All telemetry events that were successfully published by the device and acknowledged by Cloud IoT Core are guaranteed to be delivered to Cloud Pub/Sub. If multiple configurations match a message, only the first matching configuration is used. If you try to publish a device telemetry event using MQTT without specifying a Cloud Pub/Sub topic for the device's registry, the connection closes automatically. If you try to do so using an HTTP connection, an error is returned. Up to 10 configurations may be provided.",
      }),
    ),
    httpConfig: Type.Optional(HttpConfigSchema),
    id: Type.Optional(
      Type.String({
        description: 'The identifier of this device registry. For example, `myRegistry`.',
      }),
    ),
    logLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOG_LEVEL_UNSPECIFIED'),
          Type.Literal('NONE'),
          Type.Literal('ERROR'),
          Type.Literal('INFO'),
          Type.Literal('DEBUG'),
        ],
        {
          description:
            '**Beta Feature** The default logging verbosity for activity from devices in this registry. The verbosity level can be overridden by Device.log_level.',
        },
      ),
    ),
    mqttConfig: Type.Optional(MqttConfigSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The resource path name. For example, `projects/example-project/locations/us-central1/registries/my-registry`.',
      }),
    ),
    stateNotificationConfig: Type.Optional(StateNotificationConfigSchema),
  },
  { ref: 'DeviceRegistry', description: 'A container for a group of devices.' },
)

export type DeviceRegistry = Static<typeof DeviceRegistrySchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GetPolicyOptionsSchema = Type.Object(
  {
    requestedPolicyVersion: Type.Optional(
      Type.Integer({
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  { ref: 'GetPolicyOptions', description: 'Encapsulates settings provided to GetIamPolicy.' },
)

export type GetPolicyOptions = Static<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = Type.Object(
  { options: Type.Optional(GetPolicyOptionsSchema) },
  { ref: 'GetIamPolicyRequest', description: 'Request message for `GetIamPolicy` method.' },
)

export type GetIamPolicyRequest = Static<typeof GetIamPolicyRequestSchema>

export const ListDeviceConfigVersionsResponseSchema = Type.Object(
  {
    deviceConfigs: Type.Optional(
      Type.Array(DeviceConfigSchema, {
        description:
          'The device configuration for the last few versions. Versions are listed in decreasing order, starting from the most recent one.',
      }),
    ),
  },
  {
    ref: 'ListDeviceConfigVersionsResponse',
    description: 'Response for `ListDeviceConfigVersions`.',
  },
)

export type ListDeviceConfigVersionsResponse = Static<typeof ListDeviceConfigVersionsResponseSchema>

export const ListDeviceRegistriesResponseSchema = Type.Object(
  {
    deviceRegistries: Type.Optional(
      Type.Array(DeviceRegistrySchema, { description: 'The registries that matched the query.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If not empty, indicates that there may be more registries that match the request; this value should be passed in a new `ListDeviceRegistriesRequest`.',
      }),
    ),
  },
  { ref: 'ListDeviceRegistriesResponse', description: 'Response for `ListDeviceRegistries`.' },
)

export type ListDeviceRegistriesResponse = Static<typeof ListDeviceRegistriesResponseSchema>

export const ListDeviceStatesResponseSchema = Type.Object(
  {
    deviceStates: Type.Optional(
      Type.Array(DeviceStateSchema, {
        description:
          'The last few device states. States are listed in descending order of server update time, starting from the most recent one.',
      }),
    ),
  },
  { ref: 'ListDeviceStatesResponse', description: 'Response for `ListDeviceStates`.' },
)

export type ListDeviceStatesResponse = Static<typeof ListDeviceStatesResponseSchema>

export const ListDevicesResponseSchema = Type.Object(
  {
    devices: Type.Optional(
      Type.Array(DeviceSchema, { description: 'The devices that match the request.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If not empty, indicates that there may be more devices that match the request; this value should be passed in a new `ListDevicesRequest`.',
      }),
    ),
  },
  { ref: 'ListDevicesResponse', description: 'Response for `ListDevices`.' },
)

export type ListDevicesResponse = Static<typeof ListDevicesResponseSchema>

export const ModifyCloudToDeviceConfigRequestSchema = Type.Object(
  {
    binaryData: Type.Optional(
      Type.String({ description: 'Required. The configuration data for the device.' }),
    ),
    versionToUpdate: Type.Optional(
      Type.String({
        description:
          'The version number to update. If this value is zero, it will not check the version number of the server and will always update the current version; otherwise, this update will fail if the version number found on the server does not match this version number. This is used to support multiple simultaneous updates without losing data.',
      }),
    ),
  },
  {
    ref: 'ModifyCloudToDeviceConfigRequest',
    description: 'Request for `ModifyCloudToDeviceConfig`.',
  },
)

export type ModifyCloudToDeviceConfigRequest = Static<typeof ModifyCloudToDeviceConfigRequestSchema>

export const PolicySchema = Type.Object(
  {
    bindings: Type.Optional(
      Type.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type Policy = Static<typeof PolicySchema>

export const SendCommandToDeviceRequestSchema = Type.Object(
  {
    binaryData: Type.Optional(
      Type.String({ description: 'Required. The command data to send to the device.' }),
    ),
    subfolder: Type.Optional(
      Type.String({
        description:
          'Optional subfolder for the command. If empty, the command will be delivered to the /devices/{device-id}/commands topic, otherwise it will be delivered to the /devices/{device-id}/commands/{subfolder} topic. Multi-level subfolders are allowed. This field must not have more than 256 characters, and must not contain any MQTT wildcards ("+" or "#") or null characters.',
      }),
    ),
  },
  { ref: 'SendCommandToDeviceRequest', description: 'Request for `SendCommandToDevice`.' },
)

export type SendCommandToDeviceRequest = Static<typeof SendCommandToDeviceRequestSchema>

export const SendCommandToDeviceResponseSchema = Type.Object(
  {},
  { ref: 'SendCommandToDeviceResponse', description: 'Response for `SendCommandToDevice`.' },
)

export type SendCommandToDeviceResponse = Static<typeof SendCommandToDeviceResponseSchema>

export const SetIamPolicyRequestSchema = Type.Object(
  { policy: Type.Optional(PolicySchema) },
  { ref: 'SetIamPolicyRequest', description: 'Request message for `SetIamPolicy` method.' },
)

export type SetIamPolicyRequest = Static<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsRequest',
    description: 'Request message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsRequest = Static<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsResponse',
    description: 'Response message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsResponse = Static<typeof TestIamPermissionsResponseSchema>

export const UnbindDeviceFromGatewayRequestSchema = Type.Object(
  {
    deviceId: Type.Optional(
      Type.String({
        description:
          'Required. The device to disassociate from the specified gateway. The value of `device_id` can be either the device numeric ID or the user-defined device identifier.',
      }),
    ),
    gatewayId: Type.Optional(
      Type.String({
        description:
          'Required. The value of `gateway_id` can be either the device numeric ID or the user-defined device identifier.',
      }),
    ),
  },
  { ref: 'UnbindDeviceFromGatewayRequest', description: 'Request for `UnbindDeviceFromGateway`.' },
)

export type UnbindDeviceFromGatewayRequest = Static<typeof UnbindDeviceFromGatewayRequestSchema>

export const UnbindDeviceFromGatewayResponseSchema = Type.Object(
  {},
  {
    ref: 'UnbindDeviceFromGatewayResponse',
    description: 'Response for `UnbindDeviceFromGateway`.',
  },
)

export type UnbindDeviceFromGatewayResponse = Static<typeof UnbindDeviceFromGatewayResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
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
