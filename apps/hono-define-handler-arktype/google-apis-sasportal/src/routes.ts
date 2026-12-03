import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const SasPortalAssignmentSchema = type({
  'members?': type('string[]').describe(
    'The identities the role is assigned to. It can have the following values: * `{user_email}`: An email address that represents a specific Google account. For example: `alice@gmail.com`. * `{group_email}`: An email address that represents a Google group. For example, `viewers@gmail.com`.',
  ),
  'role?': type('string').describe('Required. Role that is assigned to `members`.'),
}).describe('Associates `members` with a `role`.')

export type SasPortalAssignment = typeof SasPortalAssignmentSchema.infer

export const SasPortalFrequencyRangeSchema = type({
  'highFrequencyMhz?': type('number').describe(
    'The highest frequency of the frequency range in MHz.',
  ),
  'lowFrequencyMhz?': type('number').describe(
    'The lowest frequency of the frequency range in MHz.',
  ),
}).describe('Frequency range from `low_frequency` to `high_frequency`.')

export type SasPortalFrequencyRange = typeof SasPortalFrequencyRangeSchema.infer

export const SasPortalChannelWithScoreSchema = type({
  'frequencyRange?': SasPortalFrequencyRangeSchema.describe('The frequency range of the channel.'),
  'score?': type('number').describe('The channel score, normalized to be in the range [0,100].'),
}).describe('The channel with score.')

export type SasPortalChannelWithScore = typeof SasPortalChannelWithScoreSchema.infer

export const SasPortalCreateSignedDeviceRequestSchema = type({
  'encodedDevice?': type('string').describe(
    'Required. JSON Web Token signed using a CPI private key. Payload must be the JSON encoding of the device. The user_id field must be set.',
  ),
  'installerId?': type('string').describe(
    'Required. Unique installer id (CPI ID) from the Certified Professional Installers database.',
  ),
}).describe('Request for CreateSignedDevice.')

export type SasPortalCreateSignedDeviceRequest =
  typeof SasPortalCreateSignedDeviceRequestSchema.infer

export const SasPortalCustomerSchema = type({
  'displayName?': type('string').describe(
    'Required. Name of the organization that the customer entity represents.',
  ),
  'name?': type('string').describe('Output only. Resource name of the customer.'),
  'sasUserIds?': type('string[]').describe(
    'User IDs used by the devices belonging to this customer.',
  ),
}).describe('Entity representing a SAS customer.')

export type SasPortalCustomer = typeof SasPortalCustomerSchema.infer

export const SasPortalDeploymentSchema = type({
  'displayName?': type('string').describe("The deployment's display name."),
  'frns?': type('string[]').describe(
    'Output only. The FCC Registration Numbers (FRNs) copied from its direct parent.',
  ),
  'name?': type('string').describe('Output only. Resource name.'),
  'sasUserIds?': type('string[]').describe(
    'User ID used by the devices belonging to this deployment. Each deployment should be associated with one unique user ID.',
  ),
}).describe('The Deployment.')

export type SasPortalDeployment = typeof SasPortalDeploymentSchema.infer

export const SasPortalDeviceAirInterfaceSchema = type({
  'radioTechnology?': type(
    "'RADIO_TECHNOLOGY_UNSPECIFIED' | 'E_UTRA' | 'CAMBIUM_NETWORKS' | 'FOUR_G_BBW_SAA_1' | 'NR' | 'DOODLE_CBRS' | 'CW' | 'REDLINE' | 'TARANA_WIRELESS'",
  ).describe(
    'Conditional. This field specifies the radio access technology that is used for the CBSD.',
  ),
  'supportedSpec?': type('string').describe(
    'Optional. This field is related to the `radioTechnology` and provides the air interface specification that the CBSD is compliant with at the time of registration.',
  ),
}).describe("Information about the device's air interface.")

export type SasPortalDeviceAirInterface = typeof SasPortalDeviceAirInterfaceSchema.infer

export const SasPortalInstallationParamsSchema = type({
  'antennaAzimuth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Boresight direction of the horizontal plane of the antenna in degrees with respect to true north. The value of this parameter is an integer with a value between 0 and 359 inclusive. A value of 0 degrees means true north; a value of 90 degrees means east. This parameter is optional for Category A devices and conditional for Category B devices.',
  ),
  'antennaBeamwidth?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '3-dB antenna beamwidth of the antenna in the horizontal-plane in degrees. This parameter is an unsigned integer having a value between 0 and 360 (degrees) inclusive; it is optional for Category A devices and conditional for Category B devices.',
  ),
  'antennaDowntilt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Antenna downtilt in degrees and is an integer with a value between -90 and +90 inclusive; a negative value means the antenna is tilted up (above horizontal). This parameter is optional for Category A devices and conditional for Category B devices.',
  ),
  'antennaGain?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Peak antenna gain in dBi. This parameter is an integer with a value between -127 and +128 (dBi) inclusive.',
  ),
  'antennaGainNewField?': type('number').describe('As above, but as a DoubleValue.'),
  'antennaModel?': type('string').describe(
    'If an external antenna is used, the antenna model is optionally provided in this field. The string has a maximum length of 128 octets.',
  ),
  'cpeCbsdIndication?': type('boolean').describe(
    'If present, this parameter specifies whether the CBSD is a CPE-CBSD or not.',
  ),
  'eirpCapability?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'This parameter is the maximum device EIRP in units of dBm/10MHz and is an integer with a value between -127 and +47 (dBm/10 MHz) inclusive. If not included, SAS interprets it as maximum allowable EIRP in units of dBm/10MHz for device category.',
  ),
  'eirpCapabilityNewField?': type('number').describe('As above, but as a DoubleValue.'),
  'height?': type('number').describe(
    'Device antenna height in meters. When the `heightType` parameter value is "AGL", the antenna height should be given relative to ground level. When the `heightType` parameter value is "AMSL", it is given with respect to WGS84 datum.',
  ),
  'heightType?': type(
    "'HEIGHT_TYPE_UNSPECIFIED' | 'HEIGHT_TYPE_AGL' | 'HEIGHT_TYPE_AMSL'",
  ).describe('Specifies how the height is measured.'),
  'horizontalAccuracy?': type('number').describe(
    'A positive number in meters to indicate accuracy of the device antenna horizontal location. This optional parameter should only be present if its value is less than the FCC requirement of 50 meters.',
  ),
  'indoorDeployment?': type('boolean').describe(
    'Whether the device antenna is indoor or not. `true`: indoor. `false`: outdoor.',
  ),
  'latitude?': type('number').describe(
    'Latitude of the device antenna location in degrees relative to the WGS 84 datum. The allowed range is from -90.000000 to +90.000000. Positive values represent latitudes north of the equator; negative values south of the equator.',
  ),
  'longitude?': type('number').describe(
    'Longitude of the device antenna location in degrees relative to the WGS 84 datum. The allowed range is from -180.000000 to +180.000000. Positive values represent longitudes east of the prime meridian; negative values west of the prime meridian.',
  ),
  'verticalAccuracy?': type('number').describe(
    'A positive number in meters to indicate accuracy of the device antenna vertical location. This optional parameter should only be present if its value is less than the FCC requirement of 3 meters.',
  ),
}).describe('Information about the device installation parameters.')

export type SasPortalInstallationParams = typeof SasPortalInstallationParamsSchema.infer

export const SasPortalDeviceModelSchema = type({
  'firmwareVersion?': type('string').describe('The firmware version of the device.'),
  'hardwareVersion?': type('string').describe('The hardware version of the device.'),
  'name?': type('string').describe('The name of the device model.'),
  'softwareVersion?': type('string').describe('The software version of the device.'),
  'vendor?': type('string').describe('The name of the device vendor.'),
}).describe('Information about the model of the device.')

export type SasPortalDeviceModel = typeof SasPortalDeviceModelSchema.infer

export const SasPortalDeviceConfigSchema = type({
  'airInterface?': SasPortalDeviceAirInterfaceSchema.describe(
    "Information about this device's air interface.",
  ),
  'callSign?': type('string').describe('The call sign of the device operator.'),
  'category?': type(
    "'DEVICE_CATEGORY_UNSPECIFIED' | 'DEVICE_CATEGORY_A' | 'DEVICE_CATEGORY_B'",
  ).describe('FCC category of the device.'),
  'installationParams?': SasPortalInstallationParamsSchema.describe(
    'Installation parameters for the device.',
  ),
  'isSigned?': type('boolean').describe(
    'Output only. Whether the configuration has been signed by a CPI.',
  ),
  'measurementCapabilities?': type(
    "'MEASUREMENT_CAPABILITY_UNSPECIFIED' | 'MEASUREMENT_CAPABILITY_RECEIVED_POWER_WITH_GRANT' | 'MEASUREMENT_CAPABILITY_RECEIVED_POWER_WITHOUT_GRANT'",
  )
    .array()
    .describe('Measurement reporting capabilities of the device.'),
  'model?': SasPortalDeviceModelSchema.describe('Information about this device model.'),
  'state?': type("'DEVICE_CONFIG_STATE_UNSPECIFIED' | 'DRAFT' | 'FINAL'").describe(
    'State of the configuration.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The last time the device configuration was edited.',
  ),
  'userId?': type('string').describe('The identifier of a device user.'),
}).describe('Information about the device configuration.')

export type SasPortalDeviceConfig = typeof SasPortalDeviceConfigSchema.infer

export const SasPortalNrqzValidationSchema = type({
  'caseId?': type('string').describe('Validation case ID.'),
  'cpiId?': type('string').describe('CPI who signed the validation.'),
  'latitude?': type('number').describe("Device latitude that's associated with the validation."),
  'longitude?': type('number').describe("Device longitude that's associated with the validation."),
  'state?': type("'STATE_UNSPECIFIED' | 'DRAFT' | 'FINAL'").describe(
    'State of the NRQZ validation info.',
  ),
}).describe('Information about National Radio Quiet Zone validation.')

export type SasPortalNrqzValidation = typeof SasPortalNrqzValidationSchema.infer

export const SasPortalDeviceMetadataSchema = type({
  'antennaModel?': type('string').describe(
    'If populated, the Antenna Model Pattern to use. Format is: `RecordCreatorId:PatternId`',
  ),
  'commonChannelGroup?': type('string').describe(
    'Common Channel Group (CCG). A group of CBSDs in the same ICG requesting a common primary channel assignment. For more details, see [CBRSA-TS-2001 V3.0.0](https://ongoalliance.org/wp-content/uploads/2020/02/CBRSA-TS-2001-V3.0.0_Approved-for-publication.pdf).',
  ),
  'interferenceCoordinationGroup?': type('string').describe(
    'Interference Coordination Group (ICG). A group of CBSDs that manage their own interference with the group. For more details, see [CBRSA-TS-2001 V3.0.0](https://ongoalliance.org/wp-content/uploads/2020/02/CBRSA-TS-2001-V3.0.0_Approved-for-publication.pdf).',
  ),
  'nrqzValidated?': type('boolean').describe(
    'Output only. Set to `true` if a CPI has validated that they have coordinated with the National Quiet Zone office.',
  ),
  'nrqzValidation?': SasPortalNrqzValidationSchema.describe(
    'Output only. National Radio Quiet Zone validation info.',
  ),
}).describe('Device data overridable by both SAS Portal and registration requests.')

export type SasPortalDeviceMetadata = typeof SasPortalDeviceMetadataSchema.infer

export const SasPortalDpaMoveListSchema = type({
  'dpaId?': type('string').describe('The ID of the DPA.'),
  'frequencyRange?': SasPortalFrequencyRangeSchema.describe(
    'The frequency range that the move list affects.',
  ),
}).describe("An entry in a DPA's move list.")

export type SasPortalDpaMoveList = typeof SasPortalDpaMoveListSchema.infer

export const SasPortalDeviceGrantSchema = type({
  'channelType?': type(
    "'CHANNEL_TYPE_UNSPECIFIED' | 'CHANNEL_TYPE_GAA' | 'CHANNEL_TYPE_PAL'",
  ).describe('Type of channel used.'),
  'expireTime?': type('string').describe('The expiration time of the grant.'),
  'frequencyRange?': SasPortalFrequencyRangeSchema.describe('The transmission frequency range.'),
  'grantId?': type('string').describe('Grant Id.'),
  'lastHeartbeatTransmitExpireTime?': type('string').describe(
    'The transmit expiration time of the last heartbeat.',
  ),
  'maxEirp?': type('number').describe(
    'Maximum Equivalent Isotropically Radiated Power (EIRP) permitted by the grant. The maximum EIRP is in units of dBm/MHz. The value of `maxEirp` represents the average (RMS) EIRP that would be measured by the procedure defined in FCC part 96.41(e)(3).',
  ),
  'moveList?': type(SasPortalDpaMoveListSchema)
    .array()
    .describe('The DPA move lists on which this grant appears.'),
  'state?': type(
    "'GRANT_STATE_UNSPECIFIED' | 'GRANT_STATE_GRANTED' | 'GRANT_STATE_TERMINATED' | 'GRANT_STATE_SUSPENDED' | 'GRANT_STATE_AUTHORIZED' | 'GRANT_STATE_EXPIRED'",
  ).describe('State of the grant.'),
  'suspensionReason?': type('string[]').describe(
    'If the grant is suspended, the reason(s) for suspension.',
  ),
}).describe(
  'Device grant. It is an authorization provided by the Spectrum Access System to a device to transmit using specified operating parameters after a successful heartbeat by the device.',
)

export type SasPortalDeviceGrant = typeof SasPortalDeviceGrantSchema.infer

export const SasPortalDeviceSchema = type({
  'activeConfig?': SasPortalDeviceConfigSchema.describe(
    'Output only. Current configuration of the device as registered to the SAS.',
  ),
  'currentChannels?': type(SasPortalChannelWithScoreSchema)
    .array()
    .describe('Output only. Current channels with scores.'),
  'deviceMetadata?': SasPortalDeviceMetadataSchema.describe(
    'Device parameters that can be overridden by both SAS Portal and SAS registration requests.',
  ),
  'displayName?': type('string').describe('Device display name.'),
  'fccId?': type('string').describe('The FCC identifier of the device.'),
  'grantRangeAllowlists?': type(SasPortalFrequencyRangeSchema)
    .array()
    .describe('Only ranges that are within the allowlists are available for new grants.'),
  'grants?': type(SasPortalDeviceGrantSchema)
    .array()
    .describe('Output only. Grants held by the device.'),
  'name?': type('string').describe('Output only. The resource path name.'),
  'preloadedConfig?': SasPortalDeviceConfigSchema.describe(
    'Configuration of the device, as specified via SAS Portal API.',
  ),
  'serialNumber?': type('string').describe(
    'A serial number assigned to the device by the device manufacturer.',
  ),
  'state?': type(
    "'DEVICE_STATE_UNSPECIFIED' | 'RESERVED' | 'REGISTERED' | 'DEREGISTERED'",
  ).describe('Output only. Device state.'),
})

export type SasPortalDevice = typeof SasPortalDeviceSchema.infer

export const SasPortalEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type SasPortalEmpty = typeof SasPortalEmptySchema.infer

export const SasPortalGenerateSecretRequestSchema = type({}).describe('Request for GenerateSecret.')

export type SasPortalGenerateSecretRequest = typeof SasPortalGenerateSecretRequestSchema.infer

export const SasPortalGenerateSecretResponseSchema = type({
  'secret?': type('string').describe(
    'The secret generated by the string and used by ValidateInstaller.',
  ),
}).describe('Response for GenerateSecret.')

export type SasPortalGenerateSecretResponse = typeof SasPortalGenerateSecretResponseSchema.infer

export const SasPortalGetPolicyRequestSchema = type({
  'resource?': type('string').describe(
    'Required. The resource for which the policy is being requested.',
  ),
}).describe('Request message for `GetPolicy` method.')

export type SasPortalGetPolicyRequest = typeof SasPortalGetPolicyRequestSchema.infer

export const SasPortalListCustomersResponseSchema = type({
  'customers?': type(SasPortalCustomerSchema)
    .array()
    .describe('The list of customers that match the request.'),
  'nextPageToken?': type('string').describe(
    'A pagination token returned from a previous call to ListCustomers that indicates from where listing should continue. If the field is missing or empty, it means there are no more customers.',
  ),
}).describe('Response for `ListCustomers`.')

export type SasPortalListCustomersResponse = typeof SasPortalListCustomersResponseSchema.infer

export const SasPortalListDeploymentsResponseSchema = type({
  'deployments?': type(SasPortalDeploymentSchema)
    .array()
    .describe('The deployments that match the request.'),
  'nextPageToken?': type('string').describe(
    'A pagination token returned from a previous call to ListDeployments that indicates from where listing should continue. If the field is missing or empty, it means there are no more deployments.',
  ),
}).describe('Response for ListDeployments.')

export type SasPortalListDeploymentsResponse = typeof SasPortalListDeploymentsResponseSchema.infer

export const SasPortalListDevicesResponseSchema = type({
  'devices?': type(SasPortalDeviceSchema).array().describe('The devices that match the request.'),
  'nextPageToken?': type('string').describe(
    'A pagination token returned from a previous call to ListDevices that indicates from where listing should continue. If the field is missing or empty, it means there is no more devices.',
  ),
}).describe('Response for ListDevices.')

export type SasPortalListDevicesResponse = typeof SasPortalListDevicesResponseSchema.infer

export const SasPortalNodeSchema = type({
  'displayName?': type('string').describe("The node's display name."),
  'name?': type('string').describe('Output only. Resource name.'),
  'sasUserIds?': type('string[]').describe('User ids used by the devices belonging to this node.'),
}).describe('The Node.')

export type SasPortalNode = typeof SasPortalNodeSchema.infer

export const SasPortalListNodesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A pagination token returned from a previous call to ListNodes that indicates from where listing should continue. If the field is missing or empty, it means there is no more nodes.',
  ),
  'nodes?': type(SasPortalNodeSchema).array().describe('The nodes that match the request.'),
}).describe('Response for ListNodes.')

export type SasPortalListNodesResponse = typeof SasPortalListNodesResponseSchema.infer

export const SasPortalMoveDeploymentRequestSchema = type({
  'destination?': type('string').describe(
    'Required. The name of the new parent resource node or customer to reparent the deployment under.',
  ),
}).describe('Request for MoveDeployment.')

export type SasPortalMoveDeploymentRequest = typeof SasPortalMoveDeploymentRequestSchema.infer

export const SasPortalMoveDeviceRequestSchema = type({
  'destination?': type('string').describe(
    'Required. The name of the new parent resource node or customer to reparent the device under.',
  ),
}).describe('Request for MoveDevice.')

export type SasPortalMoveDeviceRequest = typeof SasPortalMoveDeviceRequestSchema.infer

export const SasPortalMoveNodeRequestSchema = type({
  'destination?': type('string').describe(
    'Required. The name of the new parent resource node or customer to reparent the node under.',
  ),
}).describe('Request for MoveNode.')

export type SasPortalMoveNodeRequest = typeof SasPortalMoveNodeRequestSchema.infer

export const SasPortalStatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type SasPortalStatus = typeof SasPortalStatusSchema.infer

export const SasPortalOperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': SasPortalStatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type SasPortalOperation = typeof SasPortalOperationSchema.infer

export const SasPortalPolicySchema = type({
  'assignments?': type(SasPortalAssignmentSchema).array().describe('List of assignments'),
  'etag?': type('string').describe(
    'The etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An etag is returned in the response to GetPolicy, and systems are expected to put that etag in the request to SetPolicy to ensure that their change will be applied to the same version of the policy. If no etag is provided in the call to GetPolicy, then the existing policy is overwritten blindly.',
  ),
}).describe('Defines an access control policy to the resources.')

export type SasPortalPolicy = typeof SasPortalPolicySchema.infer

export const SasPortalProvisionDeploymentRequestSchema = type({
  'newDeploymentDisplayName?': type('string').describe(
    'Optional. If this field is set, and a new SAS Portal Deployment needs to be created, its display name will be set to the value of this field.',
  ),
  'newOrganizationDisplayName?': type('string').describe(
    'Optional. If this field is set, and a new SAS Portal Organization needs to be created, its display name will be set to the value of this field.',
  ),
}).describe(
  'Request for [ProvisionDeployment]. [spectrum.sas.portal.v1alpha1.Provisioning.ProvisionDeployment]. GCP Project, Organization Info, and caller’s GAIA ID should be retrieved from the RPC handler, and used as inputs to create a new SAS organization (if not exists) and a new SAS deployment.',
)

export type SasPortalProvisionDeploymentRequest =
  typeof SasPortalProvisionDeploymentRequestSchema.infer

export const SasPortalProvisionDeploymentResponseSchema = type({
  'errorMessage?': type('string').describe(
    'Optional. Optional error message if the provisioning request is not successful.',
  ),
}).describe(
  'Response for [ProvisionDeployment]. [spectrum.sas.portal.v1alpha1.Provisioning.ProvisionDeployment].',
)

export type SasPortalProvisionDeploymentResponse =
  typeof SasPortalProvisionDeploymentResponseSchema.infer

export const SasPortalSetPolicyRequestSchema = type({
  'disableNotification?': type('boolean').describe(
    'Optional. Set the field as `true` to disable the onboarding notification.',
  ),
  'policy?': SasPortalPolicySchema.describe(
    'Required. The policy to be applied to the `resource`.',
  ),
  'resource?': type('string').describe(
    'Required. The resource for which the policy is being specified. This policy replaces any existing policy.',
  ),
}).describe('Request message for `SetPolicy` method.')

export type SasPortalSetPolicyRequest = typeof SasPortalSetPolicyRequestSchema.infer

export const SasPortalSignDeviceRequestSchema = type({
  'device?': SasPortalDeviceSchema.describe(
    'Required. The device to sign. The device fields name, fcc_id and serial_number must be set. The user_id field must be set.',
  ),
}).describe('Request for SignDevice.')

export type SasPortalSignDeviceRequest = typeof SasPortalSignDeviceRequestSchema.infer

export const SasPortalTestPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe('The set of permissions to check for the `resource`.'),
  'resource?': type('string').describe(
    'Required. The resource for which the permissions are being requested.',
  ),
}).describe('Request message for `TestPermissions` method.')

export type SasPortalTestPermissionsRequest = typeof SasPortalTestPermissionsRequestSchema.infer

export const SasPortalTestPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe('A set of permissions that the caller is allowed.'),
}).describe('Response message for `TestPermissions` method.')

export type SasPortalTestPermissionsResponse = typeof SasPortalTestPermissionsResponseSchema.infer

export const SasPortalUpdateSignedDeviceRequestSchema = type({
  'encodedDevice?': type('string').describe(
    'Required. The JSON Web Token signed using a CPI private key. Payload must be the JSON encoding of the device. The user_id field must be set.',
  ),
  'installerId?': type('string').describe(
    'Required. Unique installer ID (CPI ID) from the Certified Professional Installers database.',
  ),
}).describe('Request for UpdateSignedDevice.')

export type SasPortalUpdateSignedDeviceRequest =
  typeof SasPortalUpdateSignedDeviceRequestSchema.infer

export const SasPortalValidateInstallerRequestSchema = type({
  'encodedSecret?': type('string').describe(
    'Required. JSON Web Token signed using a CPI private key. Payload must include a "secret" claim whose value is the secret.',
  ),
  'installerId?': type('string').describe(
    'Required. Unique installer id (CPI ID) from the Certified Professional Installers database.',
  ),
  'secret?': type('string').describe('Required. Secret returned by the GenerateSecret.'),
}).describe('Request for ValidateInstaller.')

export type SasPortalValidateInstallerRequest = typeof SasPortalValidateInstallerRequestSchema.infer

export const SasPortalValidateInstallerResponseSchema = type({}).describe(
  'Response for ValidateInstaller.',
)

export type SasPortalValidateInstallerResponse =
  typeof SasPortalValidateInstallerResponseSchema.infer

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': SasPortalListCustomersResponseSchema['~standard'] },
})

export const postV1alpha1CustomersProvisionDeploymentHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SasPortalProvisionDeploymentRequestSchema['~standard'] },
  response: { '~standard': SasPortalProvisionDeploymentResponseSchema['~standard'] },
})

export const postV1alpha1InstallerGenerateSecretHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SasPortalGenerateSecretRequestSchema['~standard'] },
  response: { '~standard': SasPortalGenerateSecretResponseSchema['~standard'] },
})

export const postV1alpha1InstallerValidateHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SasPortalValidateInstallerRequestSchema['~standard'] },
  response: { '~standard': SasPortalValidateInstallerResponseSchema['~standard'] },
})

export const postV1alpha1PoliciesGetHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SasPortalGetPolicyRequestSchema['~standard'] },
  response: { '~standard': SasPortalPolicySchema['~standard'] },
})

export const postV1alpha1PoliciesSetHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SasPortalSetPolicyRequestSchema['~standard'] },
  response: { '~standard': SasPortalPolicySchema['~standard'] },
})

export const postV1alpha1PoliciesTestHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SasPortalTestPermissionsRequestSchema['~standard'] },
  response: { '~standard': SasPortalTestPermissionsResponseSchema['~standard'] },
})

export const getV1alpha1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': SasPortalNodeSchema['~standard'] },
})

export const deleteV1alpha1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': SasPortalEmptySchema['~standard'] },
})

export const patchV1alpha1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': SasPortalNodeSchema['~standard'] },
  response: { '~standard': SasPortalNodeSchema['~standard'] },
})

export const postV1alpha1NameMoveHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SasPortalMoveNodeRequestSchema['~standard'] },
  response: { '~standard': SasPortalOperationSchema['~standard'] },
})

export const postV1alpha1NameSignDeviceHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SasPortalSignDeviceRequestSchema['~standard'] },
  response: { '~standard': SasPortalEmptySchema['~standard'] },
})

export const patchV1alpha1NameUpdateSignedHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SasPortalUpdateSignedDeviceRequestSchema['~standard'] },
  response: { '~standard': SasPortalDeviceSchema['~standard'] },
})

export const getV1alpha1ParentDeploymentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': SasPortalListDeploymentsResponseSchema['~standard'] },
})

export const postV1alpha1ParentDeploymentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SasPortalDeploymentSchema['~standard'] },
  response: { '~standard': SasPortalDeploymentSchema['~standard'] },
})

export const getV1alpha1ParentDevicesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': SasPortalListDevicesResponseSchema['~standard'] },
})

export const postV1alpha1ParentDevicesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SasPortalDeviceSchema['~standard'] },
  response: { '~standard': SasPortalDeviceSchema['~standard'] },
})

export const postV1alpha1ParentDevicesCreateSignedHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SasPortalCreateSignedDeviceRequestSchema['~standard'] },
  response: { '~standard': SasPortalDeviceSchema['~standard'] },
})

export const getV1alpha1ParentNodesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': SasPortalListNodesResponseSchema['~standard'] },
})

export const postV1alpha1ParentNodesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SasPortalNodeSchema['~standard'] },
  response: { '~standard': SasPortalNodeSchema['~standard'] },
})
