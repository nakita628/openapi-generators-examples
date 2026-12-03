import { t } from 'elysia'

export const SasPortalAssignmentSchema = t.Object(
  {
    members: t.Optional(
      t.Array(t.String(), {
        description:
          'The identities the role is assigned to. It can have the following values: * `{user_email}`: An email address that represents a specific Google account. For example: `alice@gmail.com`. * `{group_email}`: An email address that represents a Google group. For example, `viewers@gmail.com`.',
      }),
    ),
    role: t.Optional(t.String({ description: 'Required. Role that is assigned to `members`.' })),
  },
  { description: 'Associates `members` with a `role`.' },
)

export const SasPortalFrequencyRangeSchema = t.Object(
  {
    highFrequencyMhz: t.Optional(
      t.Number({
        format: 'double',
        description: 'The highest frequency of the frequency range in MHz.',
      }),
    ),
    lowFrequencyMhz: t.Optional(
      t.Number({
        format: 'double',
        description: 'The lowest frequency of the frequency range in MHz.',
      }),
    ),
  },
  { description: 'Frequency range from `low_frequency` to `high_frequency`.' },
)

export const SasPortalChannelWithScoreSchema = t.Object(
  {
    frequencyRange: t.Optional(SasPortalFrequencyRangeSchema),
    score: t.Optional(
      t.Number({
        format: 'double',
        description: 'The channel score, normalized to be in the range [0,100].',
      }),
    ),
  },
  { description: 'The channel with score.' },
)

export const SasPortalCreateSignedDeviceRequestSchema = t.Object(
  {
    encodedDevice: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Required. JSON Web Token signed using a CPI private key. Payload must be the JSON encoding of the device. The user_id field must be set.',
      }),
    ),
    installerId: t.Optional(
      t.String({
        description:
          'Required. Unique installer id (CPI ID) from the Certified Professional Installers database.',
      }),
    ),
  },
  { description: 'Request for CreateSignedDevice.' },
)

export const SasPortalCustomerSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description: 'Required. Name of the organization that the customer entity represents.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Output only. Resource name of the customer.' })),
    sasUserIds: t.Optional(
      t.Array(t.String(), {
        description: 'User IDs used by the devices belonging to this customer.',
      }),
    ),
  },
  { description: 'Entity representing a SAS customer.' },
)

export const SasPortalDeploymentSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: "The deployment's display name." })),
    frns: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. The FCC Registration Numbers (FRNs) copied from its direct parent.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. Resource name.', readOnly: true }),
    ),
    sasUserIds: t.Optional(
      t.Array(t.String(), {
        description:
          'User ID used by the devices belonging to this deployment. Each deployment should be associated with one unique user ID.',
      }),
    ),
  },
  { description: 'The Deployment.' },
)

export const SasPortalDeviceAirInterfaceSchema = t.Object(
  {
    radioTechnology: t.Optional(
      t.UnionEnum(
        [
          'RADIO_TECHNOLOGY_UNSPECIFIED',
          'E_UTRA',
          'CAMBIUM_NETWORKS',
          'FOUR_G_BBW_SAA_1',
          'NR',
          'DOODLE_CBRS',
          'CW',
          'REDLINE',
          'TARANA_WIRELESS',
        ],
        {
          description:
            'Conditional. This field specifies the radio access technology that is used for the CBSD.',
          default: undefined,
        },
      ),
    ),
    supportedSpec: t.Optional(
      t.String({
        description:
          'Optional. This field is related to the `radioTechnology` and provides the air interface specification that the CBSD is compliant with at the time of registration.',
      }),
    ),
  },
  { description: "Information about the device's air interface." },
)

export const SasPortalInstallationParamsSchema = t.Object(
  {
    antennaAzimuth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Boresight direction of the horizontal plane of the antenna in degrees with respect to true north. The value of this parameter is an integer with a value between 0 and 359 inclusive. A value of 0 degrees means true north; a value of 90 degrees means east. This parameter is optional for Category A devices and conditional for Category B devices.',
      }),
    ),
    antennaBeamwidth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '3-dB antenna beamwidth of the antenna in the horizontal-plane in degrees. This parameter is an unsigned integer having a value between 0 and 360 (degrees) inclusive; it is optional for Category A devices and conditional for Category B devices.',
      }),
    ),
    antennaDowntilt: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Antenna downtilt in degrees and is an integer with a value between -90 and +90 inclusive; a negative value means the antenna is tilted up (above horizontal). This parameter is optional for Category A devices and conditional for Category B devices.',
      }),
    ),
    antennaGain: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Peak antenna gain in dBi. This parameter is an integer with a value between -127 and +128 (dBi) inclusive.',
      }),
    ),
    antennaGainNewField: t.Optional(
      t.Number({ format: 'double', description: 'As above, but as a DoubleValue.' }),
    ),
    antennaModel: t.Optional(
      t.String({
        description:
          'If an external antenna is used, the antenna model is optionally provided in this field. The string has a maximum length of 128 octets.',
      }),
    ),
    cpeCbsdIndication: t.Optional(
      t.Boolean({
        description: 'If present, this parameter specifies whether the CBSD is a CPE-CBSD or not.',
      }),
    ),
    eirpCapability: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'This parameter is the maximum device EIRP in units of dBm/10MHz and is an integer with a value between -127 and +47 (dBm/10 MHz) inclusive. If not included, SAS interprets it as maximum allowable EIRP in units of dBm/10MHz for device category.',
      }),
    ),
    eirpCapabilityNewField: t.Optional(
      t.Number({ format: 'double', description: 'As above, but as a DoubleValue.' }),
    ),
    height: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Device antenna height in meters. When the `heightType` parameter value is "AGL", the antenna height should be given relative to ground level. When the `heightType` parameter value is "AMSL", it is given with respect to WGS84 datum.',
      }),
    ),
    heightType: t.Optional(
      t.UnionEnum(['HEIGHT_TYPE_UNSPECIFIED', 'HEIGHT_TYPE_AGL', 'HEIGHT_TYPE_AMSL'], {
        description: 'Specifies how the height is measured.',
        default: undefined,
      }),
    ),
    horizontalAccuracy: t.Optional(
      t.Number({
        format: 'double',
        description:
          'A positive number in meters to indicate accuracy of the device antenna horizontal location. This optional parameter should only be present if its value is less than the FCC requirement of 50 meters.',
      }),
    ),
    indoorDeployment: t.Optional(
      t.Boolean({
        description:
          'Whether the device antenna is indoor or not. `true`: indoor. `false`: outdoor.',
      }),
    ),
    latitude: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Latitude of the device antenna location in degrees relative to the WGS 84 datum. The allowed range is from -90.000000 to +90.000000. Positive values represent latitudes north of the equator; negative values south of the equator.',
      }),
    ),
    longitude: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Longitude of the device antenna location in degrees relative to the WGS 84 datum. The allowed range is from -180.000000 to +180.000000. Positive values represent longitudes east of the prime meridian; negative values west of the prime meridian.',
      }),
    ),
    verticalAccuracy: t.Optional(
      t.Number({
        format: 'double',
        description:
          'A positive number in meters to indicate accuracy of the device antenna vertical location. This optional parameter should only be present if its value is less than the FCC requirement of 3 meters.',
      }),
    ),
  },
  { description: 'Information about the device installation parameters.' },
)

export const SasPortalDeviceModelSchema = t.Object(
  {
    firmwareVersion: t.Optional(t.String({ description: 'The firmware version of the device.' })),
    hardwareVersion: t.Optional(t.String({ description: 'The hardware version of the device.' })),
    name: t.Optional(t.String({ description: 'The name of the device model.' })),
    softwareVersion: t.Optional(t.String({ description: 'The software version of the device.' })),
    vendor: t.Optional(t.String({ description: 'The name of the device vendor.' })),
  },
  { description: 'Information about the model of the device.' },
)

export const SasPortalDeviceConfigSchema = t.Object(
  {
    airInterface: t.Optional(SasPortalDeviceAirInterfaceSchema),
    callSign: t.Optional(t.String({ description: 'The call sign of the device operator.' })),
    category: t.Optional(
      t.UnionEnum(['DEVICE_CATEGORY_UNSPECIFIED', 'DEVICE_CATEGORY_A', 'DEVICE_CATEGORY_B'], {
        description: 'FCC category of the device.',
        default: undefined,
      }),
    ),
    installationParams: t.Optional(SasPortalInstallationParamsSchema),
    isSigned: t.Optional(
      t.Boolean({
        description: 'Output only. Whether the configuration has been signed by a CPI.',
      }),
    ),
    measurementCapabilities: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'MEASUREMENT_CAPABILITY_UNSPECIFIED',
            'MEASUREMENT_CAPABILITY_RECEIVED_POWER_WITH_GRANT',
            'MEASUREMENT_CAPABILITY_RECEIVED_POWER_WITHOUT_GRANT',
          ],
          { default: undefined },
        ),
        { description: 'Measurement reporting capabilities of the device.' },
      ),
    ),
    model: t.Optional(SasPortalDeviceModelSchema),
    state: t.Optional(
      t.UnionEnum(['DEVICE_CONFIG_STATE_UNSPECIFIED', 'DRAFT', 'FINAL'], {
        description: 'State of the configuration.',
        default: undefined,
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'Output only. The last time the device configuration was edited.' }),
    ),
    userId: t.Optional(t.String({ description: 'The identifier of a device user.' })),
  },
  { description: 'Information about the device configuration.' },
)

export const SasPortalNrqzValidationSchema = t.Object(
  {
    caseId: t.Optional(t.String({ description: 'Validation case ID.' })),
    cpiId: t.Optional(t.String({ description: 'CPI who signed the validation.' })),
    latitude: t.Optional(
      t.Number({
        format: 'double',
        description: "Device latitude that's associated with the validation.",
      }),
    ),
    longitude: t.Optional(
      t.Number({
        format: 'double',
        description: "Device longitude that's associated with the validation.",
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'DRAFT', 'FINAL'], {
        description: 'State of the NRQZ validation info.',
        default: undefined,
      }),
    ),
  },
  { description: 'Information about National Radio Quiet Zone validation.' },
)

export const SasPortalDeviceMetadataSchema = t.Object(
  {
    antennaModel: t.Optional(
      t.String({
        description:
          'If populated, the Antenna Model Pattern to use. Format is: `RecordCreatorId:PatternId`',
      }),
    ),
    commonChannelGroup: t.Optional(
      t.String({
        description:
          'Common Channel Group (CCG). A group of CBSDs in the same ICG requesting a common primary channel assignment. For more details, see [CBRSA-TS-2001 V3.0.0](https://ongoalliance.org/wp-content/uploads/2020/02/CBRSA-TS-2001-V3.0.0_Approved-for-publication.pdf).',
      }),
    ),
    interferenceCoordinationGroup: t.Optional(
      t.String({
        description:
          'Interference Coordination Group (ICG). A group of CBSDs that manage their own interference with the group. For more details, see [CBRSA-TS-2001 V3.0.0](https://ongoalliance.org/wp-content/uploads/2020/02/CBRSA-TS-2001-V3.0.0_Approved-for-publication.pdf).',
      }),
    ),
    nrqzValidated: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Set to `true` if a CPI has validated that they have coordinated with the National Quiet Zone office.',
        readOnly: true,
      }),
    ),
    nrqzValidation: t.ReadonlyOptional(SasPortalNrqzValidationSchema),
  },
  { description: 'Device data overridable by both SAS Portal and registration requests.' },
)

export const SasPortalDpaMoveListSchema = t.Object(
  {
    dpaId: t.Optional(t.String({ description: 'The ID of the DPA.' })),
    frequencyRange: t.Optional(SasPortalFrequencyRangeSchema),
  },
  { description: "An entry in a DPA's move list." },
)

export const SasPortalDeviceGrantSchema = t.Object(
  {
    channelType: t.Optional(
      t.UnionEnum(['CHANNEL_TYPE_UNSPECIFIED', 'CHANNEL_TYPE_GAA', 'CHANNEL_TYPE_PAL'], {
        description: 'Type of channel used.',
        default: undefined,
      }),
    ),
    expireTime: t.Optional(t.String({ description: 'The expiration time of the grant.' })),
    frequencyRange: t.Optional(SasPortalFrequencyRangeSchema),
    grantId: t.Optional(t.String({ description: 'Grant Id.' })),
    lastHeartbeatTransmitExpireTime: t.Optional(
      t.String({ description: 'The transmit expiration time of the last heartbeat.' }),
    ),
    maxEirp: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Maximum Equivalent Isotropically Radiated Power (EIRP) permitted by the grant. The maximum EIRP is in units of dBm/MHz. The value of `maxEirp` represents the average (RMS) EIRP that would be measured by the procedure defined in FCC part 96.41(e)(3).',
      }),
    ),
    moveList: t.Optional(
      t.Array(SasPortalDpaMoveListSchema, {
        description: 'The DPA move lists on which this grant appears.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'GRANT_STATE_UNSPECIFIED',
          'GRANT_STATE_GRANTED',
          'GRANT_STATE_TERMINATED',
          'GRANT_STATE_SUSPENDED',
          'GRANT_STATE_AUTHORIZED',
          'GRANT_STATE_EXPIRED',
        ],
        { description: 'State of the grant.', default: undefined },
      ),
    ),
    suspensionReason: t.Optional(
      t.Array(t.String(), {
        description: 'If the grant is suspended, the reason(s) for suspension.',
      }),
    ),
  },
  {
    description:
      'Device grant. It is an authorization provided by the Spectrum Access System to a device to transmit using specified operating parameters after a successful heartbeat by the device.',
  },
)

export const SasPortalDeviceSchema = t.Object({
  activeConfig: t.Optional(SasPortalDeviceConfigSchema),
  currentChannels: t.ReadonlyOptional(
    t.Array(SasPortalChannelWithScoreSchema, {
      description: 'Output only. Current channels with scores.',
      readOnly: true,
    }),
  ),
  deviceMetadata: t.Optional(SasPortalDeviceMetadataSchema),
  displayName: t.Optional(t.String({ description: 'Device display name.' })),
  fccId: t.Optional(t.String({ description: 'The FCC identifier of the device.' })),
  grantRangeAllowlists: t.Optional(
    t.Array(SasPortalFrequencyRangeSchema, {
      description: 'Only ranges that are within the allowlists are available for new grants.',
    }),
  ),
  grants: t.Optional(
    t.Array(SasPortalDeviceGrantSchema, { description: 'Output only. Grants held by the device.' }),
  ),
  name: t.Optional(t.String({ description: 'Output only. The resource path name.' })),
  preloadedConfig: t.Optional(SasPortalDeviceConfigSchema),
  serialNumber: t.Optional(
    t.String({ description: 'A serial number assigned to the device by the device manufacturer.' }),
  ),
  state: t.Optional(
    t.UnionEnum(['DEVICE_STATE_UNSPECIFIED', 'RESERVED', 'REGISTERED', 'DEREGISTERED'], {
      description: 'Output only. Device state.',
      default: undefined,
    }),
  ),
})

export const SasPortalEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const SasPortalGenerateSecretRequestSchema = t.Object(
  {},
  { description: 'Request for GenerateSecret.' },
)

export const SasPortalGenerateSecretResponseSchema = t.Object(
  {
    secret: t.Optional(
      t.String({
        description: 'The secret generated by the string and used by ValidateInstaller.',
      }),
    ),
  },
  { description: 'Response for GenerateSecret.' },
)

export const SasPortalGetPolicyRequestSchema = t.Object(
  {
    resource: t.Optional(
      t.String({ description: 'Required. The resource for which the policy is being requested.' }),
    ),
  },
  { description: 'Request message for `GetPolicy` method.' },
)

export const SasPortalListCustomersResponseSchema = t.Object(
  {
    customers: t.Optional(
      t.Array(SasPortalCustomerSchema, {
        description: 'The list of customers that match the request.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A pagination token returned from a previous call to ListCustomers that indicates from where listing should continue. If the field is missing or empty, it means there are no more customers.',
      }),
    ),
  },
  { description: 'Response for `ListCustomers`.' },
)

export const SasPortalListDeploymentsResponseSchema = t.Object(
  {
    deployments: t.Optional(
      t.Array(SasPortalDeploymentSchema, {
        description: 'The deployments that match the request.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A pagination token returned from a previous call to ListDeployments that indicates from where listing should continue. If the field is missing or empty, it means there are no more deployments.',
      }),
    ),
  },
  { description: 'Response for ListDeployments.' },
)

export const SasPortalListDevicesResponseSchema = t.Object(
  {
    devices: t.Optional(
      t.Array(SasPortalDeviceSchema, { description: 'The devices that match the request.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A pagination token returned from a previous call to ListDevices that indicates from where listing should continue. If the field is missing or empty, it means there is no more devices.',
      }),
    ),
  },
  { description: 'Response for ListDevices.' },
)

export const SasPortalNodeSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: "The node's display name." })),
    name: t.Optional(t.String({ description: 'Output only. Resource name.' })),
    sasUserIds: t.Optional(
      t.Array(t.String(), { description: 'User ids used by the devices belonging to this node.' }),
    ),
  },
  { description: 'The Node.' },
)

export const SasPortalListNodesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A pagination token returned from a previous call to ListNodes that indicates from where listing should continue. If the field is missing or empty, it means there is no more nodes.',
      }),
    ),
    nodes: t.Optional(
      t.Array(SasPortalNodeSchema, { description: 'The nodes that match the request.' }),
    ),
  },
  { description: 'Response for ListNodes.' },
)

export const SasPortalMoveDeploymentRequestSchema = t.Object(
  {
    destination: t.Optional(
      t.String({
        description:
          'Required. The name of the new parent resource node or customer to reparent the deployment under.',
      }),
    ),
  },
  { description: 'Request for MoveDeployment.' },
)

export const SasPortalMoveDeviceRequestSchema = t.Object(
  {
    destination: t.Optional(
      t.String({
        description:
          'Required. The name of the new parent resource node or customer to reparent the device under.',
      }),
    ),
  },
  { description: 'Request for MoveDevice.' },
)

export const SasPortalMoveNodeRequestSchema = t.Object(
  {
    destination: t.Optional(
      t.String({
        description:
          'Required. The name of the new parent resource node or customer to reparent the node under.',
      }),
    ),
  },
  { description: 'Request for MoveNode.' },
)

export const SasPortalStatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const SasPortalOperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(SasPortalStatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const SasPortalPolicySchema = t.Object(
  {
    assignments: t.Optional(
      t.Array(SasPortalAssignmentSchema, { description: 'List of assignments' }),
    ),
    etag: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An etag is returned in the response to GetPolicy, and systems are expected to put that etag in the request to SetPolicy to ensure that their change will be applied to the same version of the policy. If no etag is provided in the call to GetPolicy, then the existing policy is overwritten blindly.',
      }),
    ),
  },
  { description: 'Defines an access control policy to the resources.' },
)

export const SasPortalProvisionDeploymentRequestSchema = t.Object(
  {
    newDeploymentDisplayName: t.Optional(
      t.String({
        description:
          'Optional. If this field is set, and a new SAS Portal Deployment needs to be created, its display name will be set to the value of this field.',
      }),
    ),
    newOrganizationDisplayName: t.Optional(
      t.String({
        description:
          'Optional. If this field is set, and a new SAS Portal Organization needs to be created, its display name will be set to the value of this field.',
      }),
    ),
  },
  {
    description:
      'Request for [ProvisionDeployment]. [spectrum.sas.portal.v1alpha1.Provisioning.ProvisionDeployment]. GCP Project, Organization Info, and caller’s GAIA ID should be retrieved from the RPC handler, and used as inputs to create a new SAS organization (if not exists) and a new SAS deployment.',
  },
)

export const SasPortalProvisionDeploymentResponseSchema = t.Object(
  {
    errorMessage: t.Optional(
      t.String({
        description:
          'Optional. Optional error message if the provisioning request is not successful.',
      }),
    ),
  },
  {
    description:
      'Response for [ProvisionDeployment]. [spectrum.sas.portal.v1alpha1.Provisioning.ProvisionDeployment].',
  },
)

export const SasPortalSetPolicyRequestSchema = t.Object(
  {
    disableNotification: t.Optional(
      t.Boolean({
        description: 'Optional. Set the field as `true` to disable the onboarding notification.',
      }),
    ),
    policy: t.Optional(SasPortalPolicySchema),
    resource: t.Optional(
      t.String({
        description:
          'Required. The resource for which the policy is being specified. This policy replaces any existing policy.',
      }),
    ),
  },
  { description: 'Request message for `SetPolicy` method.' },
)

export const SasPortalSignDeviceRequestSchema = t.Object(
  { device: t.Optional(SasPortalDeviceSchema) },
  { description: 'Request for SignDevice.' },
)

export const SasPortalTestPermissionsRequestSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The set of permissions to check for the `resource`.' }),
    ),
    resource: t.Optional(
      t.String({
        description: 'Required. The resource for which the permissions are being requested.',
      }),
    ),
  },
  { description: 'Request message for `TestPermissions` method.' },
)

export const SasPortalTestPermissionsResponseSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), { description: 'A set of permissions that the caller is allowed.' }),
    ),
  },
  { description: 'Response message for `TestPermissions` method.' },
)

export const SasPortalUpdateSignedDeviceRequestSchema = t.Object(
  {
    encodedDevice: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Required. The JSON Web Token signed using a CPI private key. Payload must be the JSON encoding of the device. The user_id field must be set.',
      }),
    ),
    installerId: t.Optional(
      t.String({
        description:
          'Required. Unique installer ID (CPI ID) from the Certified Professional Installers database.',
      }),
    ),
  },
  { description: 'Request for UpdateSignedDevice.' },
)

export const SasPortalValidateInstallerRequestSchema = t.Object(
  {
    encodedSecret: t.Optional(
      t.String({
        description:
          'Required. JSON Web Token signed using a CPI private key. Payload must include a "secret" claim whose value is the secret.',
      }),
    ),
    installerId: t.Optional(
      t.String({
        description:
          'Required. Unique installer id (CPI ID) from the Certified Professional Installers database.',
      }),
    ),
    secret: t.Optional(
      t.String({ description: 'Required. Secret returned by the GenerateSecret.' }),
    ),
  },
  { description: 'Request for ValidateInstaller.' },
)

export const SasPortalValidateInstallerResponseSchema = t.Object(
  {},
  { description: 'Response for ValidateInstaller.' },
)
