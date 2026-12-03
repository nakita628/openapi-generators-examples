import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const SasPortalAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      members: v.pipe(
        v.array(v.string()),
        v.description(
          'The identities the role is assigned to. It can have the following values: * `{user_email}`: An email address that represents a specific Google account. For example: `alice@gmail.com`. * `{group_email}`: An email address that represents a Google group. For example, `viewers@gmail.com`.',
        ),
      ),
      role: v.pipe(v.string(), v.description('Required. Role that is assigned to `members`.')),
    }),
  ),
  v.description('Associates `members` with a `role`.'),
)

export type SasPortalAssignment = v.InferOutput<typeof SasPortalAssignmentSchema>

export const SasPortalFrequencyRangeSchema = v.pipe(
  v.partial(
    v.object({
      highFrequencyMhz: v.pipe(
        v.number(),
        v.description('The highest frequency of the frequency range in MHz.'),
      ),
      lowFrequencyMhz: v.pipe(
        v.number(),
        v.description('The lowest frequency of the frequency range in MHz.'),
      ),
    }),
  ),
  v.description('Frequency range from `low_frequency` to `high_frequency`.'),
)

export type SasPortalFrequencyRange = v.InferOutput<typeof SasPortalFrequencyRangeSchema>

export const SasPortalChannelWithScoreSchema = v.pipe(
  v.partial(
    v.object({
      frequencyRange: v.pipe(
        SasPortalFrequencyRangeSchema,
        v.description('The frequency range of the channel.'),
      ),
      score: v.pipe(
        v.number(),
        v.description('The channel score, normalized to be in the range [0,100].'),
      ),
    }),
  ),
  v.description('The channel with score.'),
)

export type SasPortalChannelWithScore = v.InferOutput<typeof SasPortalChannelWithScoreSchema>

export const SasPortalCreateSignedDeviceRequestSchema = v.pipe(
  v.partial(
    v.object({
      encodedDevice: v.pipe(
        v.string(),
        v.description(
          'Required. JSON Web Token signed using a CPI private key. Payload must be the JSON encoding of the device. The user_id field must be set.',
        ),
      ),
      installerId: v.pipe(
        v.string(),
        v.description(
          'Required. Unique installer id (CPI ID) from the Certified Professional Installers database.',
        ),
      ),
    }),
  ),
  v.description('Request for CreateSignedDevice.'),
)

export type SasPortalCreateSignedDeviceRequest = v.InferOutput<
  typeof SasPortalCreateSignedDeviceRequestSchema
>

export const SasPortalCustomerSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Required. Name of the organization that the customer entity represents.'),
      ),
      name: v.pipe(v.string(), v.description('Output only. Resource name of the customer.')),
      sasUserIds: v.pipe(
        v.array(v.string()),
        v.description('User IDs used by the devices belonging to this customer.'),
      ),
    }),
  ),
  v.description('Entity representing a SAS customer.'),
)

export type SasPortalCustomer = v.InferOutput<typeof SasPortalCustomerSchema>

export const SasPortalDeploymentSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description("The deployment's display name.")),
      frns: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. The FCC Registration Numbers (FRNs) copied from its direct parent.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. Resource name.'),
        v.metadata({ readOnly: true }),
      ),
      sasUserIds: v.pipe(
        v.array(v.string()),
        v.description(
          'User ID used by the devices belonging to this deployment. Each deployment should be associated with one unique user ID.',
        ),
      ),
    }),
  ),
  v.description('The Deployment.'),
)

export type SasPortalDeployment = v.InferOutput<typeof SasPortalDeploymentSchema>

export const SasPortalDeviceAirInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      radioTechnology: v.pipe(
        v.picklist([
          'RADIO_TECHNOLOGY_UNSPECIFIED',
          'E_UTRA',
          'CAMBIUM_NETWORKS',
          'FOUR_G_BBW_SAA_1',
          'NR',
          'DOODLE_CBRS',
          'CW',
          'REDLINE',
          'TARANA_WIRELESS',
        ]),
        v.description(
          'Conditional. This field specifies the radio access technology that is used for the CBSD.',
        ),
      ),
      supportedSpec: v.pipe(
        v.string(),
        v.description(
          'Optional. This field is related to the `radioTechnology` and provides the air interface specification that the CBSD is compliant with at the time of registration.',
        ),
      ),
    }),
  ),
  v.description("Information about the device's air interface."),
)

export type SasPortalDeviceAirInterface = v.InferOutput<typeof SasPortalDeviceAirInterfaceSchema>

export const SasPortalInstallationParamsSchema = v.pipe(
  v.partial(
    v.object({
      antennaAzimuth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Boresight direction of the horizontal plane of the antenna in degrees with respect to true north. The value of this parameter is an integer with a value between 0 and 359 inclusive. A value of 0 degrees means true north; a value of 90 degrees means east. This parameter is optional for Category A devices and conditional for Category B devices.',
        ),
      ),
      antennaBeamwidth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          '3-dB antenna beamwidth of the antenna in the horizontal-plane in degrees. This parameter is an unsigned integer having a value between 0 and 360 (degrees) inclusive; it is optional for Category A devices and conditional for Category B devices.',
        ),
      ),
      antennaDowntilt: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Antenna downtilt in degrees and is an integer with a value between -90 and +90 inclusive; a negative value means the antenna is tilted up (above horizontal). This parameter is optional for Category A devices and conditional for Category B devices.',
        ),
      ),
      antennaGain: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Peak antenna gain in dBi. This parameter is an integer with a value between -127 and +128 (dBi) inclusive.',
        ),
      ),
      antennaGainNewField: v.pipe(v.number(), v.description('As above, but as a DoubleValue.')),
      antennaModel: v.pipe(
        v.string(),
        v.description(
          'If an external antenna is used, the antenna model is optionally provided in this field. The string has a maximum length of 128 octets.',
        ),
      ),
      cpeCbsdIndication: v.pipe(
        v.boolean(),
        v.description(
          'If present, this parameter specifies whether the CBSD is a CPE-CBSD or not.',
        ),
      ),
      eirpCapability: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'This parameter is the maximum device EIRP in units of dBm/10MHz and is an integer with a value between -127 and +47 (dBm/10 MHz) inclusive. If not included, SAS interprets it as maximum allowable EIRP in units of dBm/10MHz for device category.',
        ),
      ),
      eirpCapabilityNewField: v.pipe(v.number(), v.description('As above, but as a DoubleValue.')),
      height: v.pipe(
        v.number(),
        v.description(
          'Device antenna height in meters. When the `heightType` parameter value is "AGL", the antenna height should be given relative to ground level. When the `heightType` parameter value is "AMSL", it is given with respect to WGS84 datum.',
        ),
      ),
      heightType: v.pipe(
        v.picklist(['HEIGHT_TYPE_UNSPECIFIED', 'HEIGHT_TYPE_AGL', 'HEIGHT_TYPE_AMSL']),
        v.description('Specifies how the height is measured.'),
      ),
      horizontalAccuracy: v.pipe(
        v.number(),
        v.description(
          'A positive number in meters to indicate accuracy of the device antenna horizontal location. This optional parameter should only be present if its value is less than the FCC requirement of 50 meters.',
        ),
      ),
      indoorDeployment: v.pipe(
        v.boolean(),
        v.description(
          'Whether the device antenna is indoor or not. `true`: indoor. `false`: outdoor.',
        ),
      ),
      latitude: v.pipe(
        v.number(),
        v.description(
          'Latitude of the device antenna location in degrees relative to the WGS 84 datum. The allowed range is from -90.000000 to +90.000000. Positive values represent latitudes north of the equator; negative values south of the equator.',
        ),
      ),
      longitude: v.pipe(
        v.number(),
        v.description(
          'Longitude of the device antenna location in degrees relative to the WGS 84 datum. The allowed range is from -180.000000 to +180.000000. Positive values represent longitudes east of the prime meridian; negative values west of the prime meridian.',
        ),
      ),
      verticalAccuracy: v.pipe(
        v.number(),
        v.description(
          'A positive number in meters to indicate accuracy of the device antenna vertical location. This optional parameter should only be present if its value is less than the FCC requirement of 3 meters.',
        ),
      ),
    }),
  ),
  v.description('Information about the device installation parameters.'),
)

export type SasPortalInstallationParams = v.InferOutput<typeof SasPortalInstallationParamsSchema>

export const SasPortalDeviceModelSchema = v.pipe(
  v.partial(
    v.object({
      firmwareVersion: v.pipe(v.string(), v.description('The firmware version of the device.')),
      hardwareVersion: v.pipe(v.string(), v.description('The hardware version of the device.')),
      name: v.pipe(v.string(), v.description('The name of the device model.')),
      softwareVersion: v.pipe(v.string(), v.description('The software version of the device.')),
      vendor: v.pipe(v.string(), v.description('The name of the device vendor.')),
    }),
  ),
  v.description('Information about the model of the device.'),
)

export type SasPortalDeviceModel = v.InferOutput<typeof SasPortalDeviceModelSchema>

export const SasPortalDeviceConfigSchema = v.pipe(
  v.partial(
    v.object({
      airInterface: v.pipe(
        SasPortalDeviceAirInterfaceSchema,
        v.description("Information about this device's air interface."),
      ),
      callSign: v.pipe(v.string(), v.description('The call sign of the device operator.')),
      category: v.pipe(
        v.picklist(['DEVICE_CATEGORY_UNSPECIFIED', 'DEVICE_CATEGORY_A', 'DEVICE_CATEGORY_B']),
        v.description('FCC category of the device.'),
      ),
      installationParams: v.pipe(
        SasPortalInstallationParamsSchema,
        v.description('Installation parameters for the device.'),
      ),
      isSigned: v.pipe(
        v.boolean(),
        v.description('Output only. Whether the configuration has been signed by a CPI.'),
      ),
      measurementCapabilities: v.pipe(
        v.array(
          v.picklist([
            'MEASUREMENT_CAPABILITY_UNSPECIFIED',
            'MEASUREMENT_CAPABILITY_RECEIVED_POWER_WITH_GRANT',
            'MEASUREMENT_CAPABILITY_RECEIVED_POWER_WITHOUT_GRANT',
          ]),
        ),
        v.description('Measurement reporting capabilities of the device.'),
      ),
      model: v.pipe(
        SasPortalDeviceModelSchema,
        v.description('Information about this device model.'),
      ),
      state: v.pipe(
        v.picklist(['DEVICE_CONFIG_STATE_UNSPECIFIED', 'DRAFT', 'FINAL']),
        v.description('State of the configuration.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The last time the device configuration was edited.'),
      ),
      userId: v.pipe(v.string(), v.description('The identifier of a device user.')),
    }),
  ),
  v.description('Information about the device configuration.'),
)

export type SasPortalDeviceConfig = v.InferOutput<typeof SasPortalDeviceConfigSchema>

export const SasPortalNrqzValidationSchema = v.pipe(
  v.partial(
    v.object({
      caseId: v.pipe(v.string(), v.description('Validation case ID.')),
      cpiId: v.pipe(v.string(), v.description('CPI who signed the validation.')),
      latitude: v.pipe(
        v.number(),
        v.description("Device latitude that's associated with the validation."),
      ),
      longitude: v.pipe(
        v.number(),
        v.description("Device longitude that's associated with the validation."),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'DRAFT', 'FINAL']),
        v.description('State of the NRQZ validation info.'),
      ),
    }),
  ),
  v.description('Information about National Radio Quiet Zone validation.'),
)

export type SasPortalNrqzValidation = v.InferOutput<typeof SasPortalNrqzValidationSchema>

export const SasPortalDeviceMetadataSchema = v.pipe(
  v.partial(
    v.object({
      antennaModel: v.pipe(
        v.string(),
        v.description(
          'If populated, the Antenna Model Pattern to use. Format is: `RecordCreatorId:PatternId`',
        ),
      ),
      commonChannelGroup: v.pipe(
        v.string(),
        v.description(
          'Common Channel Group (CCG). A group of CBSDs in the same ICG requesting a common primary channel assignment. For more details, see [CBRSA-TS-2001 V3.0.0](https://ongoalliance.org/wp-content/uploads/2020/02/CBRSA-TS-2001-V3.0.0_Approved-for-publication.pdf).',
        ),
      ),
      interferenceCoordinationGroup: v.pipe(
        v.string(),
        v.description(
          'Interference Coordination Group (ICG). A group of CBSDs that manage their own interference with the group. For more details, see [CBRSA-TS-2001 V3.0.0](https://ongoalliance.org/wp-content/uploads/2020/02/CBRSA-TS-2001-V3.0.0_Approved-for-publication.pdf).',
        ),
      ),
      nrqzValidated: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Set to `true` if a CPI has validated that they have coordinated with the National Quiet Zone office.',
        ),
        v.metadata({ readOnly: true }),
      ),
      nrqzValidation: v.pipe(
        SasPortalNrqzValidationSchema,
        v.description('Output only. National Radio Quiet Zone validation info.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Device data overridable by both SAS Portal and registration requests.'),
)

export type SasPortalDeviceMetadata = v.InferOutput<typeof SasPortalDeviceMetadataSchema>

export const SasPortalDpaMoveListSchema = v.pipe(
  v.partial(
    v.object({
      dpaId: v.pipe(v.string(), v.description('The ID of the DPA.')),
      frequencyRange: v.pipe(
        SasPortalFrequencyRangeSchema,
        v.description('The frequency range that the move list affects.'),
      ),
    }),
  ),
  v.description("An entry in a DPA's move list."),
)

export type SasPortalDpaMoveList = v.InferOutput<typeof SasPortalDpaMoveListSchema>

export const SasPortalDeviceGrantSchema = v.pipe(
  v.partial(
    v.object({
      channelType: v.pipe(
        v.picklist(['CHANNEL_TYPE_UNSPECIFIED', 'CHANNEL_TYPE_GAA', 'CHANNEL_TYPE_PAL']),
        v.description('Type of channel used.'),
      ),
      expireTime: v.pipe(v.string(), v.description('The expiration time of the grant.')),
      frequencyRange: v.pipe(
        SasPortalFrequencyRangeSchema,
        v.description('The transmission frequency range.'),
      ),
      grantId: v.pipe(v.string(), v.description('Grant Id.')),
      lastHeartbeatTransmitExpireTime: v.pipe(
        v.string(),
        v.description('The transmit expiration time of the last heartbeat.'),
      ),
      maxEirp: v.pipe(
        v.number(),
        v.description(
          'Maximum Equivalent Isotropically Radiated Power (EIRP) permitted by the grant. The maximum EIRP is in units of dBm/MHz. The value of `maxEirp` represents the average (RMS) EIRP that would be measured by the procedure defined in FCC part 96.41(e)(3).',
        ),
      ),
      moveList: v.pipe(
        v.array(SasPortalDpaMoveListSchema),
        v.description('The DPA move lists on which this grant appears.'),
      ),
      state: v.pipe(
        v.picklist([
          'GRANT_STATE_UNSPECIFIED',
          'GRANT_STATE_GRANTED',
          'GRANT_STATE_TERMINATED',
          'GRANT_STATE_SUSPENDED',
          'GRANT_STATE_AUTHORIZED',
          'GRANT_STATE_EXPIRED',
        ]),
        v.description('State of the grant.'),
      ),
      suspensionReason: v.pipe(
        v.array(v.string()),
        v.description('If the grant is suspended, the reason(s) for suspension.'),
      ),
    }),
  ),
  v.description(
    'Device grant. It is an authorization provided by the Spectrum Access System to a device to transmit using specified operating parameters after a successful heartbeat by the device.',
  ),
)

export type SasPortalDeviceGrant = v.InferOutput<typeof SasPortalDeviceGrantSchema>

export const SasPortalDeviceSchema = v.partial(
  v.object({
    activeConfig: v.pipe(
      SasPortalDeviceConfigSchema,
      v.description('Output only. Current configuration of the device as registered to the SAS.'),
    ),
    currentChannels: v.pipe(
      v.array(SasPortalChannelWithScoreSchema),
      v.description('Output only. Current channels with scores.'),
      v.metadata({ readOnly: true }),
    ),
    deviceMetadata: v.pipe(
      SasPortalDeviceMetadataSchema,
      v.description(
        'Device parameters that can be overridden by both SAS Portal and SAS registration requests.',
      ),
    ),
    displayName: v.pipe(v.string(), v.description('Device display name.')),
    fccId: v.pipe(v.string(), v.description('The FCC identifier of the device.')),
    grantRangeAllowlists: v.pipe(
      v.array(SasPortalFrequencyRangeSchema),
      v.description('Only ranges that are within the allowlists are available for new grants.'),
    ),
    grants: v.pipe(
      v.array(SasPortalDeviceGrantSchema),
      v.description('Output only. Grants held by the device.'),
    ),
    name: v.pipe(v.string(), v.description('Output only. The resource path name.')),
    preloadedConfig: v.pipe(
      SasPortalDeviceConfigSchema,
      v.description('Configuration of the device, as specified via SAS Portal API.'),
    ),
    serialNumber: v.pipe(
      v.string(),
      v.description('A serial number assigned to the device by the device manufacturer.'),
    ),
    state: v.pipe(
      v.picklist(['DEVICE_STATE_UNSPECIFIED', 'RESERVED', 'REGISTERED', 'DEREGISTERED']),
      v.description('Output only. Device state.'),
    ),
  }),
)

export type SasPortalDevice = v.InferOutput<typeof SasPortalDeviceSchema>

export const SasPortalEmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type SasPortalEmpty = v.InferOutput<typeof SasPortalEmptySchema>

export const SasPortalGenerateSecretRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for GenerateSecret.'),
)

export type SasPortalGenerateSecretRequest = v.InferOutput<
  typeof SasPortalGenerateSecretRequestSchema
>

export const SasPortalGenerateSecretResponseSchema = v.pipe(
  v.partial(
    v.object({
      secret: v.pipe(
        v.string(),
        v.description('The secret generated by the string and used by ValidateInstaller.'),
      ),
    }),
  ),
  v.description('Response for GenerateSecret.'),
)

export type SasPortalGenerateSecretResponse = v.InferOutput<
  typeof SasPortalGenerateSecretResponseSchema
>

export const SasPortalGetPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      resource: v.pipe(
        v.string(),
        v.description('Required. The resource for which the policy is being requested.'),
      ),
    }),
  ),
  v.description('Request message for `GetPolicy` method.'),
)

export type SasPortalGetPolicyRequest = v.InferOutput<typeof SasPortalGetPolicyRequestSchema>

export const SasPortalListCustomersResponseSchema = v.pipe(
  v.partial(
    v.object({
      customers: v.pipe(
        v.array(SasPortalCustomerSchema),
        v.description('The list of customers that match the request.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A pagination token returned from a previous call to ListCustomers that indicates from where listing should continue. If the field is missing or empty, it means there are no more customers.',
        ),
      ),
    }),
  ),
  v.description('Response for `ListCustomers`.'),
)

export type SasPortalListCustomersResponse = v.InferOutput<
  typeof SasPortalListCustomersResponseSchema
>

export const SasPortalListDeploymentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      deployments: v.pipe(
        v.array(SasPortalDeploymentSchema),
        v.description('The deployments that match the request.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A pagination token returned from a previous call to ListDeployments that indicates from where listing should continue. If the field is missing or empty, it means there are no more deployments.',
        ),
      ),
    }),
  ),
  v.description('Response for ListDeployments.'),
)

export type SasPortalListDeploymentsResponse = v.InferOutput<
  typeof SasPortalListDeploymentsResponseSchema
>

export const SasPortalListDevicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      devices: v.pipe(
        v.array(SasPortalDeviceSchema),
        v.description('The devices that match the request.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A pagination token returned from a previous call to ListDevices that indicates from where listing should continue. If the field is missing or empty, it means there is no more devices.',
        ),
      ),
    }),
  ),
  v.description('Response for ListDevices.'),
)

export type SasPortalListDevicesResponse = v.InferOutput<typeof SasPortalListDevicesResponseSchema>

export const SasPortalNodeSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description("The node's display name.")),
      name: v.pipe(v.string(), v.description('Output only. Resource name.')),
      sasUserIds: v.pipe(
        v.array(v.string()),
        v.description('User ids used by the devices belonging to this node.'),
      ),
    }),
  ),
  v.description('The Node.'),
)

export type SasPortalNode = v.InferOutput<typeof SasPortalNodeSchema>

export const SasPortalListNodesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A pagination token returned from a previous call to ListNodes that indicates from where listing should continue. If the field is missing or empty, it means there is no more nodes.',
        ),
      ),
      nodes: v.pipe(
        v.array(SasPortalNodeSchema),
        v.description('The nodes that match the request.'),
      ),
    }),
  ),
  v.description('Response for ListNodes.'),
)

export type SasPortalListNodesResponse = v.InferOutput<typeof SasPortalListNodesResponseSchema>

export const SasPortalMoveDeploymentRequestSchema = v.pipe(
  v.partial(
    v.object({
      destination: v.pipe(
        v.string(),
        v.description(
          'Required. The name of the new parent resource node or customer to reparent the deployment under.',
        ),
      ),
    }),
  ),
  v.description('Request for MoveDeployment.'),
)

export type SasPortalMoveDeploymentRequest = v.InferOutput<
  typeof SasPortalMoveDeploymentRequestSchema
>

export const SasPortalMoveDeviceRequestSchema = v.pipe(
  v.partial(
    v.object({
      destination: v.pipe(
        v.string(),
        v.description(
          'Required. The name of the new parent resource node or customer to reparent the device under.',
        ),
      ),
    }),
  ),
  v.description('Request for MoveDevice.'),
)

export type SasPortalMoveDeviceRequest = v.InferOutput<typeof SasPortalMoveDeviceRequestSchema>

export const SasPortalMoveNodeRequestSchema = v.pipe(
  v.partial(
    v.object({
      destination: v.pipe(
        v.string(),
        v.description(
          'Required. The name of the new parent resource node or customer to reparent the node under.',
        ),
      ),
    }),
  ),
  v.description('Request for MoveNode.'),
)

export type SasPortalMoveNodeRequest = v.InferOutput<typeof SasPortalMoveNodeRequestSchema>

export const SasPortalStatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type SasPortalStatus = v.InferOutput<typeof SasPortalStatusSchema>

export const SasPortalOperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        SasPortalStatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type SasPortalOperation = v.InferOutput<typeof SasPortalOperationSchema>

export const SasPortalPolicySchema = v.pipe(
  v.partial(
    v.object({
      assignments: v.pipe(v.array(SasPortalAssignmentSchema), v.description('List of assignments')),
      etag: v.pipe(
        v.string(),
        v.description(
          'The etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An etag is returned in the response to GetPolicy, and systems are expected to put that etag in the request to SetPolicy to ensure that their change will be applied to the same version of the policy. If no etag is provided in the call to GetPolicy, then the existing policy is overwritten blindly.',
        ),
      ),
    }),
  ),
  v.description('Defines an access control policy to the resources.'),
)

export type SasPortalPolicy = v.InferOutput<typeof SasPortalPolicySchema>

export const SasPortalProvisionDeploymentRequestSchema = v.pipe(
  v.partial(
    v.object({
      newDeploymentDisplayName: v.pipe(
        v.string(),
        v.description(
          'Optional. If this field is set, and a new SAS Portal Deployment needs to be created, its display name will be set to the value of this field.',
        ),
      ),
      newOrganizationDisplayName: v.pipe(
        v.string(),
        v.description(
          'Optional. If this field is set, and a new SAS Portal Organization needs to be created, its display name will be set to the value of this field.',
        ),
      ),
    }),
  ),
  v.description(
    'Request for [ProvisionDeployment]. [spectrum.sas.portal.v1alpha1.Provisioning.ProvisionDeployment]. GCP Project, Organization Info, and caller’s GAIA ID should be retrieved from the RPC handler, and used as inputs to create a new SAS organization (if not exists) and a new SAS deployment.',
  ),
)

export type SasPortalProvisionDeploymentRequest = v.InferOutput<
  typeof SasPortalProvisionDeploymentRequestSchema
>

export const SasPortalProvisionDeploymentResponseSchema = v.pipe(
  v.partial(
    v.object({
      errorMessage: v.pipe(
        v.string(),
        v.description(
          'Optional. Optional error message if the provisioning request is not successful.',
        ),
      ),
    }),
  ),
  v.description(
    'Response for [ProvisionDeployment]. [spectrum.sas.portal.v1alpha1.Provisioning.ProvisionDeployment].',
  ),
)

export type SasPortalProvisionDeploymentResponse = v.InferOutput<
  typeof SasPortalProvisionDeploymentResponseSchema
>

export const SasPortalSetPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      disableNotification: v.pipe(
        v.boolean(),
        v.description('Optional. Set the field as `true` to disable the onboarding notification.'),
      ),
      policy: v.pipe(
        SasPortalPolicySchema,
        v.description('Required. The policy to be applied to the `resource`.'),
      ),
      resource: v.pipe(
        v.string(),
        v.description(
          'Required. The resource for which the policy is being specified. This policy replaces any existing policy.',
        ),
      ),
    }),
  ),
  v.description('Request message for `SetPolicy` method.'),
)

export type SasPortalSetPolicyRequest = v.InferOutput<typeof SasPortalSetPolicyRequestSchema>

export const SasPortalSignDeviceRequestSchema = v.pipe(
  v.partial(
    v.object({
      device: v.pipe(
        SasPortalDeviceSchema,
        v.description(
          'Required. The device to sign. The device fields name, fcc_id and serial_number must be set. The user_id field must be set.',
        ),
      ),
    }),
  ),
  v.description('Request for SignDevice.'),
)

export type SasPortalSignDeviceRequest = v.InferOutput<typeof SasPortalSignDeviceRequestSchema>

export const SasPortalTestPermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The set of permissions to check for the `resource`.'),
      ),
      resource: v.pipe(
        v.string(),
        v.description('Required. The resource for which the permissions are being requested.'),
      ),
    }),
  ),
  v.description('Request message for `TestPermissions` method.'),
)

export type SasPortalTestPermissionsRequest = v.InferOutput<
  typeof SasPortalTestPermissionsRequestSchema
>

export const SasPortalTestPermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description('A set of permissions that the caller is allowed.'),
      ),
    }),
  ),
  v.description('Response message for `TestPermissions` method.'),
)

export type SasPortalTestPermissionsResponse = v.InferOutput<
  typeof SasPortalTestPermissionsResponseSchema
>

export const SasPortalUpdateSignedDeviceRequestSchema = v.pipe(
  v.partial(
    v.object({
      encodedDevice: v.pipe(
        v.string(),
        v.description(
          'Required. The JSON Web Token signed using a CPI private key. Payload must be the JSON encoding of the device. The user_id field must be set.',
        ),
      ),
      installerId: v.pipe(
        v.string(),
        v.description(
          'Required. Unique installer ID (CPI ID) from the Certified Professional Installers database.',
        ),
      ),
    }),
  ),
  v.description('Request for UpdateSignedDevice.'),
)

export type SasPortalUpdateSignedDeviceRequest = v.InferOutput<
  typeof SasPortalUpdateSignedDeviceRequestSchema
>

export const SasPortalValidateInstallerRequestSchema = v.pipe(
  v.partial(
    v.object({
      encodedSecret: v.pipe(
        v.string(),
        v.description(
          'Required. JSON Web Token signed using a CPI private key. Payload must include a "secret" claim whose value is the secret.',
        ),
      ),
      installerId: v.pipe(
        v.string(),
        v.description(
          'Required. Unique installer id (CPI ID) from the Certified Professional Installers database.',
        ),
      ),
      secret: v.pipe(v.string(), v.description('Required. Secret returned by the GenerateSecret.')),
    }),
  ),
  v.description('Request for ValidateInstaller.'),
)

export type SasPortalValidateInstallerRequest = v.InferOutput<
  typeof SasPortalValidateInstallerRequestSchema
>

export const SasPortalValidateInstallerResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response for ValidateInstaller.'),
)

export type SasPortalValidateInstallerResponse = v.InferOutput<
  typeof SasPortalValidateInstallerResponseSchema
>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: SasPortalListCustomersResponseSchema,
})

export const postV1alpha1CustomersProvisionDeploymentHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SasPortalProvisionDeploymentRequestSchema,
  response: SasPortalProvisionDeploymentResponseSchema,
})

export const postV1alpha1InstallerGenerateSecretHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SasPortalGenerateSecretRequestSchema,
  response: SasPortalGenerateSecretResponseSchema,
})

export const postV1alpha1InstallerValidateHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SasPortalValidateInstallerRequestSchema,
  response: SasPortalValidateInstallerResponseSchema,
})

export const postV1alpha1PoliciesGetHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SasPortalGetPolicyRequestSchema,
  response: SasPortalPolicySchema,
})

export const postV1alpha1PoliciesSetHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SasPortalSetPolicyRequestSchema,
  response: SasPortalPolicySchema,
})

export const postV1alpha1PoliciesTestHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SasPortalTestPermissionsRequestSchema,
  response: SasPortalTestPermissionsResponseSchema,
})

export const getV1alpha1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: SasPortalNodeSchema,
})

export const deleteV1alpha1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: SasPortalEmptySchema,
})

export const patchV1alpha1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: SasPortalNodeSchema,
  response: SasPortalNodeSchema,
})

export const postV1alpha1NameMoveHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SasPortalMoveNodeRequestSchema,
  response: SasPortalOperationSchema,
})

export const postV1alpha1NameSignDeviceHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SasPortalSignDeviceRequestSchema,
  response: SasPortalEmptySchema,
})

export const patchV1alpha1NameUpdateSignedHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SasPortalUpdateSignedDeviceRequestSchema,
  response: SasPortalDeviceSchema,
})

export const getV1alpha1ParentDeploymentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: SasPortalListDeploymentsResponseSchema,
})

export const postV1alpha1ParentDeploymentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SasPortalDeploymentSchema,
  response: SasPortalDeploymentSchema,
})

export const getV1alpha1ParentDevicesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: SasPortalListDevicesResponseSchema,
})

export const postV1alpha1ParentDevicesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SasPortalDeviceSchema,
  response: SasPortalDeviceSchema,
})

export const postV1alpha1ParentDevicesCreateSignedHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SasPortalCreateSignedDeviceRequestSchema,
  response: SasPortalDeviceSchema,
})

export const getV1alpha1ParentNodesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: SasPortalListNodesResponseSchema,
})

export const postV1alpha1ParentNodesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SasPortalNodeSchema,
  response: SasPortalNodeSchema,
})
