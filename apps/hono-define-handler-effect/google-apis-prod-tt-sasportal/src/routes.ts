import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const SasPortalAssignmentSchema = Schema.Struct({
  members: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The identities the role is assigned to. It can have the following values: * `{user_email}`: An email address that represents a specific Google account. For example: `alice@gmail.com`. * `{group_email}`: An email address that represents a Google group. For example, `viewers@gmail.com`.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Role that is assigned to `members`.' }),
  ),
}).annotate({ description: 'Associates `members` with a `role`.' })

export type SasPortalAssignment = Schema.Schema.Type<typeof SasPortalAssignmentSchema>

export const SasPortalFrequencyRangeSchema = Schema.Struct({
  highFrequencyMhz: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The highest frequency of the frequency range in MHz.' }),
  ),
  lowFrequencyMhz: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The lowest frequency of the frequency range in MHz.' }),
  ),
}).annotate({ description: 'Frequency range from `low_frequency` to `high_frequency`.' })

export type SasPortalFrequencyRange = Schema.Schema.Type<typeof SasPortalFrequencyRangeSchema>

export const SasPortalChannelWithScoreSchema = Schema.Struct({
  frequencyRange: Schema.optionalKey(
    SasPortalFrequencyRangeSchema.annotate({ description: 'The frequency range of the channel.' }),
  ),
  score: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The channel score, normalized to be in the range [0,100].',
    }),
  ),
}).annotate({ description: 'The channel with score.' })

export type SasPortalChannelWithScore = Schema.Schema.Type<typeof SasPortalChannelWithScoreSchema>

export const SasPortalCreateSignedDeviceRequestSchema = Schema.Struct({
  encodedDevice: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. JSON Web Token signed using a CPI private key. Payload must be the JSON encoding of the device. The user_id field must be set.',
    }),
  ),
  installerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Unique installer id (CPI ID) from the Certified Professional Installers database.',
    }),
  ),
}).annotate({ description: 'Request for CreateSignedDevice.' })

export type SasPortalCreateSignedDeviceRequest = Schema.Schema.Type<
  typeof SasPortalCreateSignedDeviceRequestSchema
>

export const SasPortalCustomerSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Name of the organization that the customer entity represents.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Resource name of the customer.' }),
  ),
  sasUserIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'User IDs used by the devices belonging to this customer.',
    }),
  ),
}).annotate({ description: 'Entity representing a SAS customer.' })

export type SasPortalCustomer = Schema.Schema.Type<typeof SasPortalCustomerSchema>

export const SasPortalDeploymentSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: "The deployment's display name." }),
  ),
  frns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. The FCC Registration Numbers (FRNs) copied from its direct parent.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Resource name.', readOnly: true }),
  ),
  sasUserIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'User ID used by the devices belonging to this deployment. Each deployment should be associated with one unique user ID.',
    }),
  ),
}).annotate({ description: 'The Deployment.' })

export type SasPortalDeployment = Schema.Schema.Type<typeof SasPortalDeploymentSchema>

export const SasPortalDeviceAirInterfaceSchema = Schema.Struct({
  radioTechnology: Schema.optionalKey(
    Schema.Literals([
      'RADIO_TECHNOLOGY_UNSPECIFIED',
      'E_UTRA',
      'CAMBIUM_NETWORKS',
      'FOUR_G_BBW_SAA_1',
      'NR',
      'DOODLE_CBRS',
      'CW',
      'REDLINE',
      'TARANA_WIRELESS',
    ]).annotate({
      description:
        'Conditional. This field specifies the radio access technology that is used for the CBSD.',
    }),
  ),
  supportedSpec: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. This field is related to the `radioTechnology` and provides the air interface specification that the CBSD is compliant with at the time of registration.',
    }),
  ),
}).annotate({ description: "Information about the device's air interface." })

export type SasPortalDeviceAirInterface = Schema.Schema.Type<
  typeof SasPortalDeviceAirInterfaceSchema
>

export const SasPortalInstallationParamsSchema = Schema.Struct({
  antennaAzimuth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Boresight direction of the horizontal plane of the antenna in degrees with respect to true north. The value of this parameter is an integer with a value between 0 and 359 inclusive. A value of 0 degrees means true north; a value of 90 degrees means east. This parameter is optional for Category A devices and conditional for Category B devices.',
    }),
  ),
  antennaBeamwidth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '3-dB antenna beamwidth of the antenna in the horizontal-plane in degrees. This parameter is an unsigned integer having a value between 0 and 360 (degrees) inclusive; it is optional for Category A devices and conditional for Category B devices.',
    }),
  ),
  antennaDowntilt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Antenna downtilt in degrees and is an integer with a value between -90 and +90 inclusive; a negative value means the antenna is tilted up (above horizontal). This parameter is optional for Category A devices and conditional for Category B devices.',
    }),
  ),
  antennaGain: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Peak antenna gain in dBi. This parameter is an integer with a value between -127 and +128 (dBi) inclusive.',
    }),
  ),
  antennaGainNewField: Schema.optionalKey(
    Schema.Number.annotate({ description: 'As above, but as a DoubleValue.' }),
  ),
  antennaModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If an external antenna is used, the antenna model is optionally provided in this field. The string has a maximum length of 128 octets.',
    }),
  ),
  cpeCbsdIndication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If present, this parameter specifies whether the CBSD is a CPE-CBSD or not.',
    }),
  ),
  eirpCapability: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'This parameter is the maximum device EIRP in units of dBm/10MHz and is an integer with a value between -127 and +47 (dBm/10 MHz) inclusive. If not included, SAS interprets it as maximum allowable EIRP in units of dBm/10MHz for device category.',
    }),
  ),
  eirpCapabilityNewField: Schema.optionalKey(
    Schema.Number.annotate({ description: 'As above, but as a DoubleValue.' }),
  ),
  height: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Device antenna height in meters. When the `heightType` parameter value is "AGL", the antenna height should be given relative to ground level. When the `heightType` parameter value is "AMSL", it is given with respect to WGS84 datum.',
    }),
  ),
  heightType: Schema.optionalKey(
    Schema.Literals(['HEIGHT_TYPE_UNSPECIFIED', 'HEIGHT_TYPE_AGL', 'HEIGHT_TYPE_AMSL']).annotate({
      description: 'Specifies how the height is measured.',
    }),
  ),
  horizontalAccuracy: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'A positive number in meters to indicate accuracy of the device antenna horizontal location. This optional parameter should only be present if its value is less than the FCC requirement of 50 meters.',
    }),
  ),
  indoorDeployment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the device antenna is indoor or not. `true`: indoor. `false`: outdoor.',
    }),
  ),
  latitude: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Latitude of the device antenna location in degrees relative to the WGS 84 datum. The allowed range is from -90.000000 to +90.000000. Positive values represent latitudes north of the equator; negative values south of the equator.',
    }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Longitude of the device antenna location in degrees relative to the WGS 84 datum. The allowed range is from -180.000000 to +180.000000. Positive values represent longitudes east of the prime meridian; negative values west of the prime meridian.',
    }),
  ),
  verticalAccuracy: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'A positive number in meters to indicate accuracy of the device antenna vertical location. This optional parameter should only be present if its value is less than the FCC requirement of 3 meters.',
    }),
  ),
}).annotate({ description: 'Information about the device installation parameters.' })

export type SasPortalInstallationParams = Schema.Schema.Type<
  typeof SasPortalInstallationParamsSchema
>

export const SasPortalDeviceModelSchema = Schema.Struct({
  firmwareVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The firmware version of the device.' }),
  ),
  hardwareVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The hardware version of the device.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the device model.' }),
  ),
  softwareVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The software version of the device.' }),
  ),
  vendor: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the device vendor.' }),
  ),
}).annotate({ description: 'Information about the model of the device.' })

export type SasPortalDeviceModel = Schema.Schema.Type<typeof SasPortalDeviceModelSchema>

export const SasPortalDeviceConfigSchema = Schema.Struct({
  airInterface: Schema.optionalKey(
    SasPortalDeviceAirInterfaceSchema.annotate({
      description: "Information about this device's air interface.",
    }),
  ),
  callSign: Schema.optionalKey(
    Schema.String.annotate({ description: 'The call sign of the device operator.' }),
  ),
  category: Schema.optionalKey(
    Schema.Literals([
      'DEVICE_CATEGORY_UNSPECIFIED',
      'DEVICE_CATEGORY_A',
      'DEVICE_CATEGORY_B',
    ]).annotate({ description: 'FCC category of the device.' }),
  ),
  installationParams: Schema.optionalKey(
    SasPortalInstallationParamsSchema.annotate({
      description: 'Installation parameters for the device.',
    }),
  ),
  isSigned: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether the configuration has been signed by a CPI.',
    }),
  ),
  measurementCapabilities: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'MEASUREMENT_CAPABILITY_UNSPECIFIED',
        'MEASUREMENT_CAPABILITY_RECEIVED_POWER_WITH_GRANT',
        'MEASUREMENT_CAPABILITY_RECEIVED_POWER_WITHOUT_GRANT',
      ]),
    ).annotate({ description: 'Measurement reporting capabilities of the device.' }),
  ),
  model: Schema.optionalKey(
    SasPortalDeviceModelSchema.annotate({ description: 'Information about this device model.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['DEVICE_CONFIG_STATE_UNSPECIFIED', 'DRAFT', 'FINAL']).annotate({
      description: 'State of the configuration.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The last time the device configuration was edited.',
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identifier of a device user.' }),
  ),
}).annotate({ description: 'Information about the device configuration.' })

export type SasPortalDeviceConfig = Schema.Schema.Type<typeof SasPortalDeviceConfigSchema>

export const SasPortalNrqzValidationSchema = Schema.Struct({
  caseId: Schema.optionalKey(Schema.String.annotate({ description: 'Validation case ID.' })),
  cpiId: Schema.optionalKey(
    Schema.String.annotate({ description: 'CPI who signed the validation.' }),
  ),
  latitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Device latitude that's associated with the validation.",
    }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Device longitude that's associated with the validation.",
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'DRAFT', 'FINAL']).annotate({
      description: 'State of the NRQZ validation info.',
    }),
  ),
}).annotate({ description: 'Information about National Radio Quiet Zone validation.' })

export type SasPortalNrqzValidation = Schema.Schema.Type<typeof SasPortalNrqzValidationSchema>

export const SasPortalDeviceMetadataSchema = Schema.Struct({
  antennaModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If populated, the Antenna Model Pattern to use. Format is: `RecordCreatorId:PatternId`',
    }),
  ),
  commonChannelGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Common Channel Group (CCG). A group of CBSDs in the same ICG requesting a common primary channel assignment. For more details, see [CBRSA-TS-2001 V3.0.0](https://ongoalliance.org/wp-content/uploads/2020/02/CBRSA-TS-2001-V3.0.0_Approved-for-publication.pdf).',
    }),
  ),
  interferenceCoordinationGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Interference Coordination Group (ICG). A group of CBSDs that manage their own interference with the group. For more details, see [CBRSA-TS-2001 V3.0.0](https://ongoalliance.org/wp-content/uploads/2020/02/CBRSA-TS-2001-V3.0.0_Approved-for-publication.pdf).',
    }),
  ),
  nrqzValidated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Set to `true` if a CPI has validated that they have coordinated with the National Quiet Zone office.',
      readOnly: true,
    }),
  ),
  nrqzValidation: Schema.optionalKey(
    SasPortalNrqzValidationSchema.annotate({
      description: 'Output only. National Radio Quiet Zone validation info.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'Device data overridable by both SAS Portal and registration requests.',
})

export type SasPortalDeviceMetadata = Schema.Schema.Type<typeof SasPortalDeviceMetadataSchema>

export const SasPortalDpaMoveListSchema = Schema.Struct({
  dpaId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the DPA.' })),
  frequencyRange: Schema.optionalKey(
    SasPortalFrequencyRangeSchema.annotate({
      description: 'The frequency range that the move list affects.',
    }),
  ),
}).annotate({ description: "An entry in a DPA's move list." })

export type SasPortalDpaMoveList = Schema.Schema.Type<typeof SasPortalDpaMoveListSchema>

export const SasPortalDeviceGrantSchema = Schema.Struct({
  channelType: Schema.optionalKey(
    Schema.Literals(['CHANNEL_TYPE_UNSPECIFIED', 'CHANNEL_TYPE_GAA', 'CHANNEL_TYPE_PAL']).annotate({
      description: 'Type of channel used.',
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The expiration time of the grant.' }),
  ),
  frequencyRange: Schema.optionalKey(
    SasPortalFrequencyRangeSchema.annotate({ description: 'The transmission frequency range.' }),
  ),
  grantId: Schema.optionalKey(Schema.String.annotate({ description: 'Grant Id.' })),
  lastHeartbeatTransmitExpireTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The transmit expiration time of the last heartbeat.' }),
  ),
  maxEirp: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Maximum Equivalent Isotropically Radiated Power (EIRP) permitted by the grant. The maximum EIRP is in units of dBm/MHz. The value of `maxEirp` represents the average (RMS) EIRP that would be measured by the procedure defined in FCC part 96.41(e)(3).',
    }),
  ),
  moveList: Schema.optionalKey(
    Schema.Array(SasPortalDpaMoveListSchema).annotate({
      description: 'The DPA move lists on which this grant appears.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'GRANT_STATE_UNSPECIFIED',
      'GRANT_STATE_GRANTED',
      'GRANT_STATE_TERMINATED',
      'GRANT_STATE_SUSPENDED',
      'GRANT_STATE_AUTHORIZED',
      'GRANT_STATE_EXPIRED',
    ]).annotate({ description: 'State of the grant.' }),
  ),
  suspensionReason: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'If the grant is suspended, the reason(s) for suspension.',
    }),
  ),
}).annotate({
  description:
    'Device grant. It is an authorization provided by the Spectrum Access System to a device to transmit using specified operating parameters after a successful heartbeat by the device.',
})

export type SasPortalDeviceGrant = Schema.Schema.Type<typeof SasPortalDeviceGrantSchema>

export const SasPortalDeviceSchema = Schema.Struct({
  activeConfig: Schema.optionalKey(
    SasPortalDeviceConfigSchema.annotate({
      description: 'Output only. Current configuration of the device as registered to the SAS.',
    }),
  ),
  currentChannels: Schema.optionalKey(
    Schema.Array(SasPortalChannelWithScoreSchema).annotate({
      description: 'Output only. Current channels with scores.',
      readOnly: true,
    }),
  ),
  deviceMetadata: Schema.optionalKey(
    SasPortalDeviceMetadataSchema.annotate({
      description:
        'Device parameters that can be overridden by both SAS Portal and SAS registration requests.',
    }),
  ),
  displayName: Schema.optionalKey(Schema.String.annotate({ description: 'Device display name.' })),
  fccId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The FCC identifier of the device.' }),
  ),
  grantRangeAllowlists: Schema.optionalKey(
    Schema.Array(SasPortalFrequencyRangeSchema).annotate({
      description: 'Only ranges that are within the allowlists are available for new grants.',
    }),
  ),
  grants: Schema.optionalKey(
    Schema.Array(SasPortalDeviceGrantSchema).annotate({
      description: 'Output only. Grants held by the device.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The resource path name.' }),
  ),
  preloadedConfig: Schema.optionalKey(
    SasPortalDeviceConfigSchema.annotate({
      description: 'Configuration of the device, as specified via SAS Portal API.',
    }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A serial number assigned to the device by the device manufacturer.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'DEVICE_STATE_UNSPECIFIED',
      'RESERVED',
      'REGISTERED',
      'DEREGISTERED',
    ]).annotate({ description: 'Output only. Device state.' }),
  ),
})

export type SasPortalDevice = Schema.Schema.Type<typeof SasPortalDeviceSchema>

export const SasPortalEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type SasPortalEmpty = Schema.Schema.Type<typeof SasPortalEmptySchema>

export const SasPortalGenerateSecretRequestSchema = Schema.Struct({}).annotate({
  description: 'Request for GenerateSecret.',
})

export type SasPortalGenerateSecretRequest = Schema.Schema.Type<
  typeof SasPortalGenerateSecretRequestSchema
>

export const SasPortalGenerateSecretResponseSchema = Schema.Struct({
  secret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The secret generated by the string and used by ValidateInstaller.',
    }),
  ),
}).annotate({ description: 'Response for GenerateSecret.' })

export type SasPortalGenerateSecretResponse = Schema.Schema.Type<
  typeof SasPortalGenerateSecretResponseSchema
>

export const SasPortalGetPolicyRequestSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The resource for which the policy is being requested.',
    }),
  ),
}).annotate({ description: 'Request message for `GetPolicy` method.' })

export type SasPortalGetPolicyRequest = Schema.Schema.Type<typeof SasPortalGetPolicyRequestSchema>

export const SasPortalListCustomersResponseSchema = Schema.Struct({
  customers: Schema.optionalKey(
    Schema.Array(SasPortalCustomerSchema).annotate({
      description: 'The list of customers that match the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A pagination token returned from a previous call to ListCustomers that indicates from where listing should continue. If the field is missing or empty, it means there are no more customers.',
    }),
  ),
}).annotate({ description: 'Response for `ListCustomers`.' })

export type SasPortalListCustomersResponse = Schema.Schema.Type<
  typeof SasPortalListCustomersResponseSchema
>

export const SasPortalListDeploymentsResponseSchema = Schema.Struct({
  deployments: Schema.optionalKey(
    Schema.Array(SasPortalDeploymentSchema).annotate({
      description: 'The deployments that match the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A pagination token returned from a previous call to ListDeployments that indicates from where listing should continue. If the field is missing or empty, it means there are no more deployments.',
    }),
  ),
}).annotate({ description: 'Response for ListDeployments.' })

export type SasPortalListDeploymentsResponse = Schema.Schema.Type<
  typeof SasPortalListDeploymentsResponseSchema
>

export const SasPortalListDevicesResponseSchema = Schema.Struct({
  devices: Schema.optionalKey(
    Schema.Array(SasPortalDeviceSchema).annotate({
      description: 'The devices that match the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A pagination token returned from a previous call to ListDevices that indicates from where listing should continue. If the field is missing or empty, it means there is no more devices.',
    }),
  ),
}).annotate({ description: 'Response for ListDevices.' })

export type SasPortalListDevicesResponse = Schema.Schema.Type<
  typeof SasPortalListDevicesResponseSchema
>

export const SasPortalNodeSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: "The node's display name." }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Output only. Resource name.' })),
  sasUserIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'User ids used by the devices belonging to this node.',
    }),
  ),
}).annotate({ description: 'The Node.' })

export type SasPortalNode = Schema.Schema.Type<typeof SasPortalNodeSchema>

export const SasPortalListNodesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A pagination token returned from a previous call to ListNodes that indicates from where listing should continue. If the field is missing or empty, it means there is no more nodes.',
    }),
  ),
  nodes: Schema.optionalKey(
    Schema.Array(SasPortalNodeSchema).annotate({
      description: 'The nodes that match the request.',
    }),
  ),
}).annotate({ description: 'Response for ListNodes.' })

export type SasPortalListNodesResponse = Schema.Schema.Type<typeof SasPortalListNodesResponseSchema>

export const SasPortalMoveDeploymentRequestSchema = Schema.Struct({
  destination: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name of the new parent resource node or customer to reparent the deployment under.',
    }),
  ),
}).annotate({ description: 'Request for MoveDeployment.' })

export type SasPortalMoveDeploymentRequest = Schema.Schema.Type<
  typeof SasPortalMoveDeploymentRequestSchema
>

export const SasPortalMoveDeviceRequestSchema = Schema.Struct({
  destination: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name of the new parent resource node or customer to reparent the device under.',
    }),
  ),
}).annotate({ description: 'Request for MoveDevice.' })

export type SasPortalMoveDeviceRequest = Schema.Schema.Type<typeof SasPortalMoveDeviceRequestSchema>

export const SasPortalMoveNodeRequestSchema = Schema.Struct({
  destination: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name of the new parent resource node or customer to reparent the node under.',
    }),
  ),
}).annotate({ description: 'Request for MoveNode.' })

export type SasPortalMoveNodeRequest = Schema.Schema.Type<typeof SasPortalMoveNodeRequestSchema>

export const SasPortalStatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type SasPortalStatus = Schema.Schema.Type<typeof SasPortalStatusSchema>

export const SasPortalOperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    SasPortalStatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type SasPortalOperation = Schema.Schema.Type<typeof SasPortalOperationSchema>

export const SasPortalPolicySchema = Schema.Struct({
  assignments: Schema.optionalKey(
    Schema.Array(SasPortalAssignmentSchema).annotate({ description: 'List of assignments' }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An etag is returned in the response to GetPolicy, and systems are expected to put that etag in the request to SetPolicy to ensure that their change will be applied to the same version of the policy. If no etag is provided in the call to GetPolicy, then the existing policy is overwritten blindly.',
    }),
  ),
}).annotate({ description: 'Defines an access control policy to the resources.' })

export type SasPortalPolicy = Schema.Schema.Type<typeof SasPortalPolicySchema>

export const SasPortalProvisionDeploymentRequestSchema = Schema.Struct({
  newDeploymentDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. If this field is set, and a new SAS Portal Deployment needs to be created, its display name will be set to the value of this field.',
    }),
  ),
  newOrganizationDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. If this field is set, and a new SAS Portal Organization needs to be created, its display name will be set to the value of this field.',
    }),
  ),
}).annotate({
  description:
    'Request for [ProvisionDeployment]. [spectrum.sas.portal.v1alpha1.Provisioning.ProvisionDeployment]. GCP Project, Organization Info, and caller’s GAIA ID should be retrieved from the RPC handler, and used as inputs to create a new SAS organization (if not exists) and a new SAS deployment.',
})

export type SasPortalProvisionDeploymentRequest = Schema.Schema.Type<
  typeof SasPortalProvisionDeploymentRequestSchema
>

export const SasPortalProvisionDeploymentResponseSchema = Schema.Struct({
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Optional error message if the provisioning request is not successful.',
    }),
  ),
}).annotate({
  description:
    'Response for [ProvisionDeployment]. [spectrum.sas.portal.v1alpha1.Provisioning.ProvisionDeployment].',
})

export type SasPortalProvisionDeploymentResponse = Schema.Schema.Type<
  typeof SasPortalProvisionDeploymentResponseSchema
>

export const SasPortalSetPolicyRequestSchema = Schema.Struct({
  disableNotification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Set the field as `true` to disable the onboarding notification.',
    }),
  ),
  policy: Schema.optionalKey(
    SasPortalPolicySchema.annotate({
      description: 'Required. The policy to be applied to the `resource`.',
    }),
  ),
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource for which the policy is being specified. This policy replaces any existing policy.',
    }),
  ),
}).annotate({ description: 'Request message for `SetPolicy` method.' })

export type SasPortalSetPolicyRequest = Schema.Schema.Type<typeof SasPortalSetPolicyRequestSchema>

export const SasPortalSignDeviceRequestSchema = Schema.Struct({
  device: Schema.optionalKey(
    SasPortalDeviceSchema.annotate({
      description:
        'Required. The device to sign. The device fields name, fcc_id and serial_number must be set. The user_id field must be set.',
    }),
  ),
}).annotate({ description: 'Request for SignDevice.' })

export type SasPortalSignDeviceRequest = Schema.Schema.Type<typeof SasPortalSignDeviceRequestSchema>

export const SasPortalTestPermissionsRequestSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The set of permissions to check for the `resource`.',
    }),
  ),
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The resource for which the permissions are being requested.',
    }),
  ),
}).annotate({ description: 'Request message for `TestPermissions` method.' })

export type SasPortalTestPermissionsRequest = Schema.Schema.Type<
  typeof SasPortalTestPermissionsRequestSchema
>

export const SasPortalTestPermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A set of permissions that the caller is allowed.',
    }),
  ),
}).annotate({ description: 'Response message for `TestPermissions` method.' })

export type SasPortalTestPermissionsResponse = Schema.Schema.Type<
  typeof SasPortalTestPermissionsResponseSchema
>

export const SasPortalUpdateSignedDeviceRequestSchema = Schema.Struct({
  encodedDevice: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The JSON Web Token signed using a CPI private key. Payload must be the JSON encoding of the device. The user_id field must be set.',
    }),
  ),
  installerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Unique installer ID (CPI ID) from the Certified Professional Installers database.',
    }),
  ),
}).annotate({ description: 'Request for UpdateSignedDevice.' })

export type SasPortalUpdateSignedDeviceRequest = Schema.Schema.Type<
  typeof SasPortalUpdateSignedDeviceRequestSchema
>

export const SasPortalValidateInstallerRequestSchema = Schema.Struct({
  encodedSecret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. JSON Web Token signed using a CPI private key. Payload must include a "secret" claim whose value is the secret.',
    }),
  ),
  installerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Unique installer id (CPI ID) from the Certified Professional Installers database.',
    }),
  ),
  secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Secret returned by the GenerateSecret.' }),
  ),
}).annotate({ description: 'Request for ValidateInstaller.' })

export type SasPortalValidateInstallerRequest = Schema.Schema.Type<
  typeof SasPortalValidateInstallerRequestSchema
>

export const SasPortalValidateInstallerResponseSchema = Schema.Struct({}).annotate({
  description: 'Response for ValidateInstaller.',
})

export type SasPortalValidateInstallerResponse = Schema.Schema.Type<
  typeof SasPortalValidateInstallerResponseSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/sasportal':
          'Read, create, update, and delete your SAS Portal data.',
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
        'https://www.googleapis.com/auth/sasportal':
          'Read, create, update, and delete your SAS Portal data.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1alpha1CustomersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SasPortalListCustomersResponseSchema),
})

export const postV1alpha1CustomersProvisionDeploymentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SasPortalProvisionDeploymentRequestSchema),
  response: Schema.toStandardSchemaV1(SasPortalProvisionDeploymentResponseSchema),
})

export const postV1alpha1InstallerGenerateSecretHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SasPortalGenerateSecretRequestSchema),
  response: Schema.toStandardSchemaV1(SasPortalGenerateSecretResponseSchema),
})

export const postV1alpha1InstallerValidateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SasPortalValidateInstallerRequestSchema),
  response: Schema.toStandardSchemaV1(SasPortalValidateInstallerResponseSchema),
})

export const postV1alpha1PoliciesGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SasPortalGetPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(SasPortalPolicySchema),
})

export const postV1alpha1PoliciesSetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SasPortalSetPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(SasPortalPolicySchema),
})

export const postV1alpha1PoliciesTestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SasPortalTestPermissionsRequestSchema),
  response: Schema.toStandardSchemaV1(SasPortalTestPermissionsResponseSchema),
})

export const getV1alpha1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SasPortalNodeSchema),
})

export const deleteV1alpha1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SasPortalEmptySchema),
})

export const patchV1alpha1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SasPortalNodeSchema),
  response: Schema.toStandardSchemaV1(SasPortalNodeSchema),
})

export const postV1alpha1NameMoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SasPortalMoveNodeRequestSchema),
  response: Schema.toStandardSchemaV1(SasPortalOperationSchema),
})

export const postV1alpha1NameSignDeviceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SasPortalSignDeviceRequestSchema),
  response: Schema.toStandardSchemaV1(SasPortalEmptySchema),
})

export const patchV1alpha1NameUpdateSignedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SasPortalUpdateSignedDeviceRequestSchema),
  response: Schema.toStandardSchemaV1(SasPortalDeviceSchema),
})

export const getV1alpha1ParentDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SasPortalListDeploymentsResponseSchema),
})

export const postV1alpha1ParentDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SasPortalDeploymentSchema),
  response: Schema.toStandardSchemaV1(SasPortalDeploymentSchema),
})

export const getV1alpha1ParentDevicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SasPortalListDevicesResponseSchema),
})

export const postV1alpha1ParentDevicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SasPortalDeviceSchema),
  response: Schema.toStandardSchemaV1(SasPortalDeviceSchema),
})

export const postV1alpha1ParentDevicesCreateSignedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SasPortalCreateSignedDeviceRequestSchema),
  response: Schema.toStandardSchemaV1(SasPortalDeviceSchema),
})

export const getV1alpha1ParentNodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SasPortalListNodesResponseSchema),
})

export const postV1alpha1ParentNodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SasPortalNodeSchema),
  response: Schema.toStandardSchemaV1(SasPortalNodeSchema),
})
