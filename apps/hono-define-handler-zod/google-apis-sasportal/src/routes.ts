import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SasPortalAssignmentSchema = z
  .object({
    members: z
      .array(z.string())
      .meta({
        description:
          'The identities the role is assigned to. It can have the following values: * `{user_email}`: An email address that represents a specific Google account. For example: `alice@gmail.com`. * `{group_email}`: An email address that represents a Google group. For example, `viewers@gmail.com`.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({ description: 'Required. Role that is assigned to `members`.' })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members` with a `role`.' })

export type SasPortalAssignment = z.infer<typeof SasPortalAssignmentSchema>

export const SasPortalFrequencyRangeSchema = z
  .object({
    highFrequencyMhz: z
      .number()
      .meta({ description: 'The highest frequency of the frequency range in MHz.' })
      .exactOptional(),
    lowFrequencyMhz: z
      .number()
      .meta({ description: 'The lowest frequency of the frequency range in MHz.' })
      .exactOptional(),
  })
  .meta({ description: 'Frequency range from `low_frequency` to `high_frequency`.' })

export type SasPortalFrequencyRange = z.infer<typeof SasPortalFrequencyRangeSchema>

export const SasPortalChannelWithScoreSchema = z
  .object({
    frequencyRange: SasPortalFrequencyRangeSchema.meta({
      description: 'The frequency range of the channel.',
    }).exactOptional(),
    score: z
      .number()
      .meta({ description: 'The channel score, normalized to be in the range [0,100].' })
      .exactOptional(),
  })
  .meta({ description: 'The channel with score.' })

export type SasPortalChannelWithScore = z.infer<typeof SasPortalChannelWithScoreSchema>

export const SasPortalCreateSignedDeviceRequestSchema = z
  .object({
    encodedDevice: z
      .string()
      .meta({
        description:
          'Required. JSON Web Token signed using a CPI private key. Payload must be the JSON encoding of the device. The user_id field must be set.',
      })
      .exactOptional(),
    installerId: z
      .string()
      .meta({
        description:
          'Required. Unique installer id (CPI ID) from the Certified Professional Installers database.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for CreateSignedDevice.' })

export type SasPortalCreateSignedDeviceRequest = z.infer<
  typeof SasPortalCreateSignedDeviceRequestSchema
>

export const SasPortalCustomerSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description: 'Required. Name of the organization that the customer entity represents.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. Resource name of the customer.' })
      .exactOptional(),
    sasUserIds: z
      .array(z.string())
      .meta({ description: 'User IDs used by the devices belonging to this customer.' })
      .exactOptional(),
  })
  .meta({ description: 'Entity representing a SAS customer.' })

export type SasPortalCustomer = z.infer<typeof SasPortalCustomerSchema>

export const SasPortalDeploymentSchema = z
  .object({
    displayName: z.string().meta({ description: "The deployment's display name." }).exactOptional(),
    frns: z
      .array(z.string())
      .meta({
        description:
          'Output only. The FCC Registration Numbers (FRNs) copied from its direct parent.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. Resource name.', readOnly: true })
      .exactOptional(),
    sasUserIds: z
      .array(z.string())
      .meta({
        description:
          'User ID used by the devices belonging to this deployment. Each deployment should be associated with one unique user ID.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Deployment.' })

export type SasPortalDeployment = z.infer<typeof SasPortalDeploymentSchema>

export const SasPortalDeviceAirInterfaceSchema = z
  .object({
    radioTechnology: z
      .enum([
        'RADIO_TECHNOLOGY_UNSPECIFIED',
        'E_UTRA',
        'CAMBIUM_NETWORKS',
        'FOUR_G_BBW_SAA_1',
        'NR',
        'DOODLE_CBRS',
        'CW',
        'REDLINE',
        'TARANA_WIRELESS',
      ])
      .meta({
        description:
          'Conditional. This field specifies the radio access technology that is used for the CBSD.',
      })
      .exactOptional(),
    supportedSpec: z
      .string()
      .meta({
        description:
          'Optional. This field is related to the `radioTechnology` and provides the air interface specification that the CBSD is compliant with at the time of registration.',
      })
      .exactOptional(),
  })
  .meta({ description: "Information about the device's air interface." })

export type SasPortalDeviceAirInterface = z.infer<typeof SasPortalDeviceAirInterfaceSchema>

export const SasPortalInstallationParamsSchema = z
  .object({
    antennaAzimuth: z
      .int32()
      .meta({
        description:
          'Boresight direction of the horizontal plane of the antenna in degrees with respect to true north. The value of this parameter is an integer with a value between 0 and 359 inclusive. A value of 0 degrees means true north; a value of 90 degrees means east. This parameter is optional for Category A devices and conditional for Category B devices.',
      })
      .exactOptional(),
    antennaBeamwidth: z
      .int32()
      .meta({
        description:
          '3-dB antenna beamwidth of the antenna in the horizontal-plane in degrees. This parameter is an unsigned integer having a value between 0 and 360 (degrees) inclusive; it is optional for Category A devices and conditional for Category B devices.',
      })
      .exactOptional(),
    antennaDowntilt: z
      .int32()
      .meta({
        description:
          'Antenna downtilt in degrees and is an integer with a value between -90 and +90 inclusive; a negative value means the antenna is tilted up (above horizontal). This parameter is optional for Category A devices and conditional for Category B devices.',
      })
      .exactOptional(),
    antennaGain: z
      .int32()
      .meta({
        description:
          'Peak antenna gain in dBi. This parameter is an integer with a value between -127 and +128 (dBi) inclusive.',
      })
      .exactOptional(),
    antennaGainNewField: z
      .number()
      .meta({ description: 'As above, but as a DoubleValue.' })
      .exactOptional(),
    antennaModel: z
      .string()
      .meta({
        description:
          'If an external antenna is used, the antenna model is optionally provided in this field. The string has a maximum length of 128 octets.',
      })
      .exactOptional(),
    cpeCbsdIndication: z
      .boolean()
      .meta({
        description: 'If present, this parameter specifies whether the CBSD is a CPE-CBSD or not.',
      })
      .exactOptional(),
    eirpCapability: z
      .int32()
      .meta({
        description:
          'This parameter is the maximum device EIRP in units of dBm/10MHz and is an integer with a value between -127 and +47 (dBm/10 MHz) inclusive. If not included, SAS interprets it as maximum allowable EIRP in units of dBm/10MHz for device category.',
      })
      .exactOptional(),
    eirpCapabilityNewField: z
      .number()
      .meta({ description: 'As above, but as a DoubleValue.' })
      .exactOptional(),
    height: z
      .number()
      .meta({
        description:
          'Device antenna height in meters. When the `heightType` parameter value is "AGL", the antenna height should be given relative to ground level. When the `heightType` parameter value is "AMSL", it is given with respect to WGS84 datum.',
      })
      .exactOptional(),
    heightType: z
      .enum(['HEIGHT_TYPE_UNSPECIFIED', 'HEIGHT_TYPE_AGL', 'HEIGHT_TYPE_AMSL'])
      .meta({ description: 'Specifies how the height is measured.' })
      .exactOptional(),
    horizontalAccuracy: z
      .number()
      .meta({
        description:
          'A positive number in meters to indicate accuracy of the device antenna horizontal location. This optional parameter should only be present if its value is less than the FCC requirement of 50 meters.',
      })
      .exactOptional(),
    indoorDeployment: z
      .boolean()
      .meta({
        description:
          'Whether the device antenna is indoor or not. `true`: indoor. `false`: outdoor.',
      })
      .exactOptional(),
    latitude: z
      .number()
      .meta({
        description:
          'Latitude of the device antenna location in degrees relative to the WGS 84 datum. The allowed range is from -90.000000 to +90.000000. Positive values represent latitudes north of the equator; negative values south of the equator.',
      })
      .exactOptional(),
    longitude: z
      .number()
      .meta({
        description:
          'Longitude of the device antenna location in degrees relative to the WGS 84 datum. The allowed range is from -180.000000 to +180.000000. Positive values represent longitudes east of the prime meridian; negative values west of the prime meridian.',
      })
      .exactOptional(),
    verticalAccuracy: z
      .number()
      .meta({
        description:
          'A positive number in meters to indicate accuracy of the device antenna vertical location. This optional parameter should only be present if its value is less than the FCC requirement of 3 meters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about the device installation parameters.' })

export type SasPortalInstallationParams = z.infer<typeof SasPortalInstallationParamsSchema>

export const SasPortalDeviceModelSchema = z
  .object({
    firmwareVersion: z
      .string()
      .meta({ description: 'The firmware version of the device.' })
      .exactOptional(),
    hardwareVersion: z
      .string()
      .meta({ description: 'The hardware version of the device.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the device model.' }).exactOptional(),
    softwareVersion: z
      .string()
      .meta({ description: 'The software version of the device.' })
      .exactOptional(),
    vendor: z.string().meta({ description: 'The name of the device vendor.' }).exactOptional(),
  })
  .meta({ description: 'Information about the model of the device.' })

export type SasPortalDeviceModel = z.infer<typeof SasPortalDeviceModelSchema>

export const SasPortalDeviceConfigSchema = z
  .object({
    airInterface: SasPortalDeviceAirInterfaceSchema.meta({
      description: "Information about this device's air interface.",
    }).exactOptional(),
    callSign: z
      .string()
      .meta({ description: 'The call sign of the device operator.' })
      .exactOptional(),
    category: z
      .enum(['DEVICE_CATEGORY_UNSPECIFIED', 'DEVICE_CATEGORY_A', 'DEVICE_CATEGORY_B'])
      .meta({ description: 'FCC category of the device.' })
      .exactOptional(),
    installationParams: SasPortalInstallationParamsSchema.meta({
      description: 'Installation parameters for the device.',
    }).exactOptional(),
    isSigned: z
      .boolean()
      .meta({ description: 'Output only. Whether the configuration has been signed by a CPI.' })
      .exactOptional(),
    measurementCapabilities: z
      .array(
        z.enum([
          'MEASUREMENT_CAPABILITY_UNSPECIFIED',
          'MEASUREMENT_CAPABILITY_RECEIVED_POWER_WITH_GRANT',
          'MEASUREMENT_CAPABILITY_RECEIVED_POWER_WITHOUT_GRANT',
        ]),
      )
      .meta({ description: 'Measurement reporting capabilities of the device.' })
      .exactOptional(),
    model: SasPortalDeviceModelSchema.meta({
      description: 'Information about this device model.',
    }).exactOptional(),
    state: z
      .enum(['DEVICE_CONFIG_STATE_UNSPECIFIED', 'DRAFT', 'FINAL'])
      .meta({ description: 'State of the configuration.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The last time the device configuration was edited.' })
      .exactOptional(),
    userId: z.string().meta({ description: 'The identifier of a device user.' }).exactOptional(),
  })
  .meta({ description: 'Information about the device configuration.' })

export type SasPortalDeviceConfig = z.infer<typeof SasPortalDeviceConfigSchema>

export const SasPortalNrqzValidationSchema = z
  .object({
    caseId: z.string().meta({ description: 'Validation case ID.' }).exactOptional(),
    cpiId: z.string().meta({ description: 'CPI who signed the validation.' }).exactOptional(),
    latitude: z
      .number()
      .meta({ description: "Device latitude that's associated with the validation." })
      .exactOptional(),
    longitude: z
      .number()
      .meta({ description: "Device longitude that's associated with the validation." })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'DRAFT', 'FINAL'])
      .meta({ description: 'State of the NRQZ validation info.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about National Radio Quiet Zone validation.' })

export type SasPortalNrqzValidation = z.infer<typeof SasPortalNrqzValidationSchema>

export const SasPortalDeviceMetadataSchema = z
  .object({
    antennaModel: z
      .string()
      .meta({
        description:
          'If populated, the Antenna Model Pattern to use. Format is: `RecordCreatorId:PatternId`',
      })
      .exactOptional(),
    commonChannelGroup: z
      .string()
      .meta({
        description:
          'Common Channel Group (CCG). A group of CBSDs in the same ICG requesting a common primary channel assignment. For more details, see [CBRSA-TS-2001 V3.0.0](https://ongoalliance.org/wp-content/uploads/2020/02/CBRSA-TS-2001-V3.0.0_Approved-for-publication.pdf).',
      })
      .exactOptional(),
    interferenceCoordinationGroup: z
      .string()
      .meta({
        description:
          'Interference Coordination Group (ICG). A group of CBSDs that manage their own interference with the group. For more details, see [CBRSA-TS-2001 V3.0.0](https://ongoalliance.org/wp-content/uploads/2020/02/CBRSA-TS-2001-V3.0.0_Approved-for-publication.pdf).',
      })
      .exactOptional(),
    nrqzValidated: z
      .boolean()
      .meta({
        description:
          'Output only. Set to `true` if a CPI has validated that they have coordinated with the National Quiet Zone office.',
        readOnly: true,
      })
      .exactOptional(),
    nrqzValidation: SasPortalNrqzValidationSchema.meta({
      description: 'Output only. National Radio Quiet Zone validation info.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Device data overridable by both SAS Portal and registration requests.' })

export type SasPortalDeviceMetadata = z.infer<typeof SasPortalDeviceMetadataSchema>

export const SasPortalDpaMoveListSchema = z
  .object({
    dpaId: z.string().meta({ description: 'The ID of the DPA.' }).exactOptional(),
    frequencyRange: SasPortalFrequencyRangeSchema.meta({
      description: 'The frequency range that the move list affects.',
    }).exactOptional(),
  })
  .meta({ description: "An entry in a DPA's move list." })

export type SasPortalDpaMoveList = z.infer<typeof SasPortalDpaMoveListSchema>

export const SasPortalDeviceGrantSchema = z
  .object({
    channelType: z
      .enum(['CHANNEL_TYPE_UNSPECIFIED', 'CHANNEL_TYPE_GAA', 'CHANNEL_TYPE_PAL'])
      .meta({ description: 'Type of channel used.' })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({ description: 'The expiration time of the grant.' })
      .exactOptional(),
    frequencyRange: SasPortalFrequencyRangeSchema.meta({
      description: 'The transmission frequency range.',
    }).exactOptional(),
    grantId: z.string().meta({ description: 'Grant Id.' }).exactOptional(),
    lastHeartbeatTransmitExpireTime: z
      .string()
      .meta({ description: 'The transmit expiration time of the last heartbeat.' })
      .exactOptional(),
    maxEirp: z
      .number()
      .meta({
        description:
          'Maximum Equivalent Isotropically Radiated Power (EIRP) permitted by the grant. The maximum EIRP is in units of dBm/MHz. The value of `maxEirp` represents the average (RMS) EIRP that would be measured by the procedure defined in FCC part 96.41(e)(3).',
      })
      .exactOptional(),
    moveList: z
      .array(SasPortalDpaMoveListSchema)
      .meta({ description: 'The DPA move lists on which this grant appears.' })
      .exactOptional(),
    state: z
      .enum([
        'GRANT_STATE_UNSPECIFIED',
        'GRANT_STATE_GRANTED',
        'GRANT_STATE_TERMINATED',
        'GRANT_STATE_SUSPENDED',
        'GRANT_STATE_AUTHORIZED',
        'GRANT_STATE_EXPIRED',
      ])
      .meta({ description: 'State of the grant.' })
      .exactOptional(),
    suspensionReason: z
      .array(z.string())
      .meta({ description: 'If the grant is suspended, the reason(s) for suspension.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Device grant. It is an authorization provided by the Spectrum Access System to a device to transmit using specified operating parameters after a successful heartbeat by the device.',
  })

export type SasPortalDeviceGrant = z.infer<typeof SasPortalDeviceGrantSchema>

export const SasPortalDeviceSchema = z.object({
  activeConfig: SasPortalDeviceConfigSchema.meta({
    description: 'Output only. Current configuration of the device as registered to the SAS.',
  }).exactOptional(),
  currentChannels: z
    .array(SasPortalChannelWithScoreSchema)
    .meta({ description: 'Output only. Current channels with scores.', readOnly: true })
    .exactOptional(),
  deviceMetadata: SasPortalDeviceMetadataSchema.meta({
    description:
      'Device parameters that can be overridden by both SAS Portal and SAS registration requests.',
  }).exactOptional(),
  displayName: z.string().meta({ description: 'Device display name.' }).exactOptional(),
  fccId: z.string().meta({ description: 'The FCC identifier of the device.' }).exactOptional(),
  grantRangeAllowlists: z
    .array(SasPortalFrequencyRangeSchema)
    .meta({
      description: 'Only ranges that are within the allowlists are available for new grants.',
    })
    .exactOptional(),
  grants: z
    .array(SasPortalDeviceGrantSchema)
    .meta({ description: 'Output only. Grants held by the device.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Output only. The resource path name.' }).exactOptional(),
  preloadedConfig: SasPortalDeviceConfigSchema.meta({
    description: 'Configuration of the device, as specified via SAS Portal API.',
  }).exactOptional(),
  serialNumber: z
    .string()
    .meta({ description: 'A serial number assigned to the device by the device manufacturer.' })
    .exactOptional(),
  state: z
    .enum(['DEVICE_STATE_UNSPECIFIED', 'RESERVED', 'REGISTERED', 'DEREGISTERED'])
    .meta({ description: 'Output only. Device state.' })
    .exactOptional(),
})

export type SasPortalDevice = z.infer<typeof SasPortalDeviceSchema>

export const SasPortalEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type SasPortalEmpty = z.infer<typeof SasPortalEmptySchema>

export const SasPortalGenerateSecretRequestSchema = z
  .object({})
  .meta({ description: 'Request for GenerateSecret.' })

export type SasPortalGenerateSecretRequest = z.infer<typeof SasPortalGenerateSecretRequestSchema>

export const SasPortalGenerateSecretResponseSchema = z
  .object({
    secret: z
      .string()
      .meta({ description: 'The secret generated by the string and used by ValidateInstaller.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for GenerateSecret.' })

export type SasPortalGenerateSecretResponse = z.infer<typeof SasPortalGenerateSecretResponseSchema>

export const SasPortalGetPolicyRequestSchema = z
  .object({
    resource: z
      .string()
      .meta({ description: 'Required. The resource for which the policy is being requested.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `GetPolicy` method.' })

export type SasPortalGetPolicyRequest = z.infer<typeof SasPortalGetPolicyRequestSchema>

export const SasPortalListCustomersResponseSchema = z
  .object({
    customers: z
      .array(SasPortalCustomerSchema)
      .meta({ description: 'The list of customers that match the request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A pagination token returned from a previous call to ListCustomers that indicates from where listing should continue. If the field is missing or empty, it means there are no more customers.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for `ListCustomers`.' })

export type SasPortalListCustomersResponse = z.infer<typeof SasPortalListCustomersResponseSchema>

export const SasPortalListDeploymentsResponseSchema = z
  .object({
    deployments: z
      .array(SasPortalDeploymentSchema)
      .meta({ description: 'The deployments that match the request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A pagination token returned from a previous call to ListDeployments that indicates from where listing should continue. If the field is missing or empty, it means there are no more deployments.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListDeployments.' })

export type SasPortalListDeploymentsResponse = z.infer<
  typeof SasPortalListDeploymentsResponseSchema
>

export const SasPortalListDevicesResponseSchema = z
  .object({
    devices: z
      .array(SasPortalDeviceSchema)
      .meta({ description: 'The devices that match the request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A pagination token returned from a previous call to ListDevices that indicates from where listing should continue. If the field is missing or empty, it means there is no more devices.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListDevices.' })

export type SasPortalListDevicesResponse = z.infer<typeof SasPortalListDevicesResponseSchema>

export const SasPortalNodeSchema = z
  .object({
    displayName: z.string().meta({ description: "The node's display name." }).exactOptional(),
    name: z.string().meta({ description: 'Output only. Resource name.' }).exactOptional(),
    sasUserIds: z
      .array(z.string())
      .meta({ description: 'User ids used by the devices belonging to this node.' })
      .exactOptional(),
  })
  .meta({ description: 'The Node.' })

export type SasPortalNode = z.infer<typeof SasPortalNodeSchema>

export const SasPortalListNodesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A pagination token returned from a previous call to ListNodes that indicates from where listing should continue. If the field is missing or empty, it means there is no more nodes.',
      })
      .exactOptional(),
    nodes: z
      .array(SasPortalNodeSchema)
      .meta({ description: 'The nodes that match the request.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListNodes.' })

export type SasPortalListNodesResponse = z.infer<typeof SasPortalListNodesResponseSchema>

export const SasPortalMoveDeploymentRequestSchema = z
  .object({
    destination: z
      .string()
      .meta({
        description:
          'Required. The name of the new parent resource node or customer to reparent the deployment under.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for MoveDeployment.' })

export type SasPortalMoveDeploymentRequest = z.infer<typeof SasPortalMoveDeploymentRequestSchema>

export const SasPortalMoveDeviceRequestSchema = z
  .object({
    destination: z
      .string()
      .meta({
        description:
          'Required. The name of the new parent resource node or customer to reparent the device under.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for MoveDevice.' })

export type SasPortalMoveDeviceRequest = z.infer<typeof SasPortalMoveDeviceRequestSchema>

export const SasPortalMoveNodeRequestSchema = z
  .object({
    destination: z
      .string()
      .meta({
        description:
          'Required. The name of the new parent resource node or customer to reparent the node under.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for MoveNode.' })

export type SasPortalMoveNodeRequest = z.infer<typeof SasPortalMoveNodeRequestSchema>

export const SasPortalStatusSchema = z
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

export type SasPortalStatus = z.infer<typeof SasPortalStatusSchema>

export const SasPortalOperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: SasPortalStatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type SasPortalOperation = z.infer<typeof SasPortalOperationSchema>

export const SasPortalPolicySchema = z
  .object({
    assignments: z
      .array(SasPortalAssignmentSchema)
      .meta({ description: 'List of assignments' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'The etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An etag is returned in the response to GetPolicy, and systems are expected to put that etag in the request to SetPolicy to ensure that their change will be applied to the same version of the policy. If no etag is provided in the call to GetPolicy, then the existing policy is overwritten blindly.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines an access control policy to the resources.' })

export type SasPortalPolicy = z.infer<typeof SasPortalPolicySchema>

export const SasPortalProvisionDeploymentRequestSchema = z
  .object({
    newDeploymentDisplayName: z
      .string()
      .meta({
        description:
          'Optional. If this field is set, and a new SAS Portal Deployment needs to be created, its display name will be set to the value of this field.',
      })
      .exactOptional(),
    newOrganizationDisplayName: z
      .string()
      .meta({
        description:
          'Optional. If this field is set, and a new SAS Portal Organization needs to be created, its display name will be set to the value of this field.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request for [ProvisionDeployment]. [spectrum.sas.portal.v1alpha1.Provisioning.ProvisionDeployment]. GCP Project, Organization Info, and caller’s GAIA ID should be retrieved from the RPC handler, and used as inputs to create a new SAS organization (if not exists) and a new SAS deployment.',
  })

export type SasPortalProvisionDeploymentRequest = z.infer<
  typeof SasPortalProvisionDeploymentRequestSchema
>

export const SasPortalProvisionDeploymentResponseSchema = z
  .object({
    errorMessage: z
      .string()
      .meta({
        description:
          'Optional. Optional error message if the provisioning request is not successful.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response for [ProvisionDeployment]. [spectrum.sas.portal.v1alpha1.Provisioning.ProvisionDeployment].',
  })

export type SasPortalProvisionDeploymentResponse = z.infer<
  typeof SasPortalProvisionDeploymentResponseSchema
>

export const SasPortalSetPolicyRequestSchema = z
  .object({
    disableNotification: z
      .boolean()
      .meta({
        description: 'Optional. Set the field as `true` to disable the onboarding notification.',
      })
      .exactOptional(),
    policy: SasPortalPolicySchema.meta({
      description: 'Required. The policy to be applied to the `resource`.',
    }).exactOptional(),
    resource: z
      .string()
      .meta({
        description:
          'Required. The resource for which the policy is being specified. This policy replaces any existing policy.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `SetPolicy` method.' })

export type SasPortalSetPolicyRequest = z.infer<typeof SasPortalSetPolicyRequestSchema>

export const SasPortalSignDeviceRequestSchema = z
  .object({
    device: SasPortalDeviceSchema.meta({
      description:
        'Required. The device to sign. The device fields name, fcc_id and serial_number must be set. The user_id field must be set.',
    }).exactOptional(),
  })
  .meta({ description: 'Request for SignDevice.' })

export type SasPortalSignDeviceRequest = z.infer<typeof SasPortalSignDeviceRequestSchema>

export const SasPortalTestPermissionsRequestSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({ description: 'The set of permissions to check for the `resource`.' })
      .exactOptional(),
    resource: z
      .string()
      .meta({
        description: 'Required. The resource for which the permissions are being requested.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `TestPermissions` method.' })

export type SasPortalTestPermissionsRequest = z.infer<typeof SasPortalTestPermissionsRequestSchema>

export const SasPortalTestPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({ description: 'A set of permissions that the caller is allowed.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TestPermissions` method.' })

export type SasPortalTestPermissionsResponse = z.infer<
  typeof SasPortalTestPermissionsResponseSchema
>

export const SasPortalUpdateSignedDeviceRequestSchema = z
  .object({
    encodedDevice: z
      .string()
      .meta({
        description:
          'Required. The JSON Web Token signed using a CPI private key. Payload must be the JSON encoding of the device. The user_id field must be set.',
      })
      .exactOptional(),
    installerId: z
      .string()
      .meta({
        description:
          'Required. Unique installer ID (CPI ID) from the Certified Professional Installers database.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for UpdateSignedDevice.' })

export type SasPortalUpdateSignedDeviceRequest = z.infer<
  typeof SasPortalUpdateSignedDeviceRequestSchema
>

export const SasPortalValidateInstallerRequestSchema = z
  .object({
    encodedSecret: z
      .string()
      .meta({
        description:
          'Required. JSON Web Token signed using a CPI private key. Payload must include a "secret" claim whose value is the secret.',
      })
      .exactOptional(),
    installerId: z
      .string()
      .meta({
        description:
          'Required. Unique installer id (CPI ID) from the Certified Professional Installers database.',
      })
      .exactOptional(),
    secret: z
      .string()
      .meta({ description: 'Required. Secret returned by the GenerateSecret.' })
      .exactOptional(),
  })
  .meta({ description: 'Request for ValidateInstaller.' })

export type SasPortalValidateInstallerRequest = z.infer<
  typeof SasPortalValidateInstallerRequestSchema
>

export const SasPortalValidateInstallerResponseSchema = z
  .object({})
  .meta({ description: 'Response for ValidateInstaller.' })

export type SasPortalValidateInstallerResponse = z.infer<
  typeof SasPortalValidateInstallerResponseSchema
>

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
  response: SasPortalListCustomersResponseSchema,
})

export const postV1alpha1CustomersProvisionDeploymentHandler = defineHandler({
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
  json: SasPortalProvisionDeploymentRequestSchema,
  response: SasPortalProvisionDeploymentResponseSchema,
})

export const postV1alpha1InstallerGenerateSecretHandler = defineHandler({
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
  json: SasPortalGenerateSecretRequestSchema,
  response: SasPortalGenerateSecretResponseSchema,
})

export const postV1alpha1InstallerValidateHandler = defineHandler({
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
  json: SasPortalValidateInstallerRequestSchema,
  response: SasPortalValidateInstallerResponseSchema,
})

export const postV1alpha1PoliciesGetHandler = defineHandler({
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
  json: SasPortalGetPolicyRequestSchema,
  response: SasPortalPolicySchema,
})

export const postV1alpha1PoliciesSetHandler = defineHandler({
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
  json: SasPortalSetPolicyRequestSchema,
  response: SasPortalPolicySchema,
})

export const postV1alpha1PoliciesTestHandler = defineHandler({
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
  json: SasPortalTestPermissionsRequestSchema,
  response: SasPortalTestPermissionsResponseSchema,
})

export const getV1alpha1NameHandler = defineHandler({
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
  response: SasPortalNodeSchema,
})

export const deleteV1alpha1NameHandler = defineHandler({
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
  response: SasPortalEmptySchema,
})

export const patchV1alpha1NameHandler = defineHandler({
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
  json: SasPortalNodeSchema,
  response: SasPortalNodeSchema,
})

export const postV1alpha1NameMoveHandler = defineHandler({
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
  json: SasPortalMoveNodeRequestSchema,
  response: SasPortalOperationSchema,
})

export const postV1alpha1NameSignDeviceHandler = defineHandler({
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
  json: SasPortalSignDeviceRequestSchema,
  response: SasPortalEmptySchema,
})

export const patchV1alpha1NameUpdateSignedHandler = defineHandler({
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
  json: SasPortalUpdateSignedDeviceRequestSchema,
  response: SasPortalDeviceSchema,
})

export const getV1alpha1ParentDeploymentsHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: SasPortalListDeploymentsResponseSchema,
})

export const postV1alpha1ParentDeploymentsHandler = defineHandler({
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
  json: SasPortalDeploymentSchema,
  response: SasPortalDeploymentSchema,
})

export const getV1alpha1ParentDevicesHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: SasPortalListDevicesResponseSchema,
})

export const postV1alpha1ParentDevicesHandler = defineHandler({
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
  json: SasPortalDeviceSchema,
  response: SasPortalDeviceSchema,
})

export const postV1alpha1ParentDevicesCreateSignedHandler = defineHandler({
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
  json: SasPortalCreateSignedDeviceRequestSchema,
  response: SasPortalDeviceSchema,
})

export const getV1alpha1ParentNodesHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: SasPortalListNodesResponseSchema,
})

export const postV1alpha1ParentNodesHandler = defineHandler({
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
  json: SasPortalNodeSchema,
  response: SasPortalNodeSchema,
})
