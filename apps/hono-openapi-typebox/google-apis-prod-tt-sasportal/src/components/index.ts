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

export const SasPortalAssignmentSchema = Type.Object(
  {
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The identities the role is assigned to. It can have the following values: * `{user_email}`: An email address that represents a specific Google account. For example: `alice@gmail.com`. * `{group_email}`: An email address that represents a Google group. For example, `viewers@gmail.com`.',
      }),
    ),
    role: Type.Optional(
      Type.String({ description: 'Required. Role that is assigned to `members`.' }),
    ),
  },
  { ref: 'SasPortalAssignment', description: 'Associates `members` with a `role`.' },
)

export type SasPortalAssignment = Static<typeof SasPortalAssignmentSchema>

export const SasPortalFrequencyRangeSchema = Type.Object(
  {
    highFrequencyMhz: Type.Optional(
      Type.Number({ description: 'The highest frequency of the frequency range in MHz.' }),
    ),
    lowFrequencyMhz: Type.Optional(
      Type.Number({ description: 'The lowest frequency of the frequency range in MHz.' }),
    ),
  },
  {
    ref: 'SasPortalFrequencyRange',
    description: 'Frequency range from `low_frequency` to `high_frequency`.',
  },
)

export type SasPortalFrequencyRange = Static<typeof SasPortalFrequencyRangeSchema>

export const SasPortalChannelWithScoreSchema = Type.Object(
  {
    frequencyRange: Type.Optional(SasPortalFrequencyRangeSchema),
    score: Type.Optional(
      Type.Number({ description: 'The channel score, normalized to be in the range [0,100].' }),
    ),
  },
  { ref: 'SasPortalChannelWithScore', description: 'The channel with score.' },
)

export type SasPortalChannelWithScore = Static<typeof SasPortalChannelWithScoreSchema>

export const SasPortalCreateSignedDeviceRequestSchema = Type.Object(
  {
    encodedDevice: Type.Optional(
      Type.String({
        description:
          'Required. JSON Web Token signed using a CPI private key. Payload must be the JSON encoding of the device. The user_id field must be set.',
      }),
    ),
    installerId: Type.Optional(
      Type.String({
        description:
          'Required. Unique installer id (CPI ID) from the Certified Professional Installers database.',
      }),
    ),
  },
  { ref: 'SasPortalCreateSignedDeviceRequest', description: 'Request for CreateSignedDevice.' },
)

export type SasPortalCreateSignedDeviceRequest = Static<
  typeof SasPortalCreateSignedDeviceRequestSchema
>

export const SasPortalCustomerSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Required. Name of the organization that the customer entity represents.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. Resource name of the customer.' }),
    ),
    sasUserIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'User IDs used by the devices belonging to this customer.',
      }),
    ),
  },
  { ref: 'SasPortalCustomer', description: 'Entity representing a SAS customer.' },
)

export type SasPortalCustomer = Static<typeof SasPortalCustomerSchema>

export const SasPortalDeploymentSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: "The deployment's display name." })),
    frns: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The FCC Registration Numbers (FRNs) copied from its direct parent.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. Resource name.', readOnly: true }),
    ),
    sasUserIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'User ID used by the devices belonging to this deployment. Each deployment should be associated with one unique user ID.',
      }),
    ),
  },
  { ref: 'SasPortalDeployment', description: 'The Deployment.' },
)

export type SasPortalDeployment = Static<typeof SasPortalDeploymentSchema>

export const SasPortalDeviceAirInterfaceSchema = Type.Object(
  {
    radioTechnology: Type.Optional(
      Type.Union(
        [
          Type.Literal('RADIO_TECHNOLOGY_UNSPECIFIED'),
          Type.Literal('E_UTRA'),
          Type.Literal('CAMBIUM_NETWORKS'),
          Type.Literal('FOUR_G_BBW_SAA_1'),
          Type.Literal('NR'),
          Type.Literal('DOODLE_CBRS'),
          Type.Literal('CW'),
          Type.Literal('REDLINE'),
          Type.Literal('TARANA_WIRELESS'),
        ],
        {
          description:
            'Conditional. This field specifies the radio access technology that is used for the CBSD.',
        },
      ),
    ),
    supportedSpec: Type.Optional(
      Type.String({
        description:
          'Optional. This field is related to the `radioTechnology` and provides the air interface specification that the CBSD is compliant with at the time of registration.',
      }),
    ),
  },
  {
    ref: 'SasPortalDeviceAirInterface',
    description: "Information about the device's air interface.",
  },
)

export type SasPortalDeviceAirInterface = Static<typeof SasPortalDeviceAirInterfaceSchema>

export const SasPortalInstallationParamsSchema = Type.Object(
  {
    antennaAzimuth: Type.Optional(
      Type.Integer({
        description:
          'Boresight direction of the horizontal plane of the antenna in degrees with respect to true north. The value of this parameter is an integer with a value between 0 and 359 inclusive. A value of 0 degrees means true north; a value of 90 degrees means east. This parameter is optional for Category A devices and conditional for Category B devices.',
      }),
    ),
    antennaBeamwidth: Type.Optional(
      Type.Integer({
        description:
          '3-dB antenna beamwidth of the antenna in the horizontal-plane in degrees. This parameter is an unsigned integer having a value between 0 and 360 (degrees) inclusive; it is optional for Category A devices and conditional for Category B devices.',
      }),
    ),
    antennaDowntilt: Type.Optional(
      Type.Integer({
        description:
          'Antenna downtilt in degrees and is an integer with a value between -90 and +90 inclusive; a negative value means the antenna is tilted up (above horizontal). This parameter is optional for Category A devices and conditional for Category B devices.',
      }),
    ),
    antennaGain: Type.Optional(
      Type.Integer({
        description:
          'Peak antenna gain in dBi. This parameter is an integer with a value between -127 and +128 (dBi) inclusive.',
      }),
    ),
    antennaGainNewField: Type.Optional(
      Type.Number({ description: 'As above, but as a DoubleValue.' }),
    ),
    antennaModel: Type.Optional(
      Type.String({
        description:
          'If an external antenna is used, the antenna model is optionally provided in this field. The string has a maximum length of 128 octets.',
      }),
    ),
    cpeCbsdIndication: Type.Optional(
      Type.Boolean({
        description: 'If present, this parameter specifies whether the CBSD is a CPE-CBSD or not.',
      }),
    ),
    eirpCapability: Type.Optional(
      Type.Integer({
        description:
          'This parameter is the maximum device EIRP in units of dBm/10MHz and is an integer with a value between -127 and +47 (dBm/10 MHz) inclusive. If not included, SAS interprets it as maximum allowable EIRP in units of dBm/10MHz for device category.',
      }),
    ),
    eirpCapabilityNewField: Type.Optional(
      Type.Number({ description: 'As above, but as a DoubleValue.' }),
    ),
    height: Type.Optional(
      Type.Number({
        description:
          'Device antenna height in meters. When the `heightType` parameter value is "AGL", the antenna height should be given relative to ground level. When the `heightType` parameter value is "AMSL", it is given with respect to WGS84 datum.',
      }),
    ),
    heightType: Type.Optional(
      Type.Union(
        [
          Type.Literal('HEIGHT_TYPE_UNSPECIFIED'),
          Type.Literal('HEIGHT_TYPE_AGL'),
          Type.Literal('HEIGHT_TYPE_AMSL'),
        ],
        { description: 'Specifies how the height is measured.' },
      ),
    ),
    horizontalAccuracy: Type.Optional(
      Type.Number({
        description:
          'A positive number in meters to indicate accuracy of the device antenna horizontal location. This optional parameter should only be present if its value is less than the FCC requirement of 50 meters.',
      }),
    ),
    indoorDeployment: Type.Optional(
      Type.Boolean({
        description:
          'Whether the device antenna is indoor or not. `true`: indoor. `false`: outdoor.',
      }),
    ),
    latitude: Type.Optional(
      Type.Number({
        description:
          'Latitude of the device antenna location in degrees relative to the WGS 84 datum. The allowed range is from -90.000000 to +90.000000. Positive values represent latitudes north of the equator; negative values south of the equator.',
      }),
    ),
    longitude: Type.Optional(
      Type.Number({
        description:
          'Longitude of the device antenna location in degrees relative to the WGS 84 datum. The allowed range is from -180.000000 to +180.000000. Positive values represent longitudes east of the prime meridian; negative values west of the prime meridian.',
      }),
    ),
    verticalAccuracy: Type.Optional(
      Type.Number({
        description:
          'A positive number in meters to indicate accuracy of the device antenna vertical location. This optional parameter should only be present if its value is less than the FCC requirement of 3 meters.',
      }),
    ),
  },
  {
    ref: 'SasPortalInstallationParams',
    description: 'Information about the device installation parameters.',
  },
)

export type SasPortalInstallationParams = Static<typeof SasPortalInstallationParamsSchema>

export const SasPortalDeviceModelSchema = Type.Object(
  {
    firmwareVersion: Type.Optional(
      Type.String({ description: 'The firmware version of the device.' }),
    ),
    hardwareVersion: Type.Optional(
      Type.String({ description: 'The hardware version of the device.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the device model.' })),
    softwareVersion: Type.Optional(
      Type.String({ description: 'The software version of the device.' }),
    ),
    vendor: Type.Optional(Type.String({ description: 'The name of the device vendor.' })),
  },
  { ref: 'SasPortalDeviceModel', description: 'Information about the model of the device.' },
)

export type SasPortalDeviceModel = Static<typeof SasPortalDeviceModelSchema>

export const SasPortalDeviceConfigSchema = Type.Object(
  {
    airInterface: Type.Optional(SasPortalDeviceAirInterfaceSchema),
    callSign: Type.Optional(Type.String({ description: 'The call sign of the device operator.' })),
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_CATEGORY_UNSPECIFIED'),
          Type.Literal('DEVICE_CATEGORY_A'),
          Type.Literal('DEVICE_CATEGORY_B'),
        ],
        { description: 'FCC category of the device.' },
      ),
    ),
    installationParams: Type.Optional(SasPortalInstallationParamsSchema),
    isSigned: Type.Optional(
      Type.Boolean({
        description: 'Output only. Whether the configuration has been signed by a CPI.',
      }),
    ),
    measurementCapabilities: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('MEASUREMENT_CAPABILITY_UNSPECIFIED'),
          Type.Literal('MEASUREMENT_CAPABILITY_RECEIVED_POWER_WITH_GRANT'),
          Type.Literal('MEASUREMENT_CAPABILITY_RECEIVED_POWER_WITHOUT_GRANT'),
        ]),
        { description: 'Measurement reporting capabilities of the device.' },
      ),
    ),
    model: Type.Optional(SasPortalDeviceModelSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_CONFIG_STATE_UNSPECIFIED'),
          Type.Literal('DRAFT'),
          Type.Literal('FINAL'),
        ],
        { description: 'State of the configuration.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The last time the device configuration was edited.',
      }),
    ),
    userId: Type.Optional(Type.String({ description: 'The identifier of a device user.' })),
  },
  { ref: 'SasPortalDeviceConfig', description: 'Information about the device configuration.' },
)

export type SasPortalDeviceConfig = Static<typeof SasPortalDeviceConfigSchema>

export const SasPortalNrqzValidationSchema = Type.Object(
  {
    caseId: Type.Optional(Type.String({ description: 'Validation case ID.' })),
    cpiId: Type.Optional(Type.String({ description: 'CPI who signed the validation.' })),
    latitude: Type.Optional(
      Type.Number({ description: "Device latitude that's associated with the validation." }),
    ),
    longitude: Type.Optional(
      Type.Number({ description: "Device longitude that's associated with the validation." }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('DRAFT'), Type.Literal('FINAL')],
        { description: 'State of the NRQZ validation info.' },
      ),
    ),
  },
  {
    ref: 'SasPortalNrqzValidation',
    description: 'Information about National Radio Quiet Zone validation.',
  },
)

export type SasPortalNrqzValidation = Static<typeof SasPortalNrqzValidationSchema>

export const SasPortalDeviceMetadataSchema = Type.Object(
  {
    antennaModel: Type.Optional(
      Type.String({
        description:
          'If populated, the Antenna Model Pattern to use. Format is: `RecordCreatorId:PatternId`',
      }),
    ),
    commonChannelGroup: Type.Optional(
      Type.String({
        description:
          'Common Channel Group (CCG). A group of CBSDs in the same ICG requesting a common primary channel assignment. For more details, see [CBRSA-TS-2001 V3.0.0](https://ongoalliance.org/wp-content/uploads/2020/02/CBRSA-TS-2001-V3.0.0_Approved-for-publication.pdf).',
      }),
    ),
    interferenceCoordinationGroup: Type.Optional(
      Type.String({
        description:
          'Interference Coordination Group (ICG). A group of CBSDs that manage their own interference with the group. For more details, see [CBRSA-TS-2001 V3.0.0](https://ongoalliance.org/wp-content/uploads/2020/02/CBRSA-TS-2001-V3.0.0_Approved-for-publication.pdf).',
      }),
    ),
    nrqzValidated: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Set to `true` if a CPI has validated that they have coordinated with the National Quiet Zone office.',
        readOnly: true,
      }),
    ),
    nrqzValidation: Type.Optional(SasPortalNrqzValidationSchema),
  },
  {
    ref: 'SasPortalDeviceMetadata',
    description: 'Device data overridable by both SAS Portal and registration requests.',
  },
)

export type SasPortalDeviceMetadata = Static<typeof SasPortalDeviceMetadataSchema>

export const SasPortalDpaMoveListSchema = Type.Object(
  {
    dpaId: Type.Optional(Type.String({ description: 'The ID of the DPA.' })),
    frequencyRange: Type.Optional(SasPortalFrequencyRangeSchema),
  },
  { ref: 'SasPortalDpaMoveList', description: "An entry in a DPA's move list." },
)

export type SasPortalDpaMoveList = Static<typeof SasPortalDpaMoveListSchema>

export const SasPortalDeviceGrantSchema = Type.Object(
  {
    channelType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CHANNEL_TYPE_UNSPECIFIED'),
          Type.Literal('CHANNEL_TYPE_GAA'),
          Type.Literal('CHANNEL_TYPE_PAL'),
        ],
        { description: 'Type of channel used.' },
      ),
    ),
    expireTime: Type.Optional(Type.String({ description: 'The expiration time of the grant.' })),
    frequencyRange: Type.Optional(SasPortalFrequencyRangeSchema),
    grantId: Type.Optional(Type.String({ description: 'Grant Id.' })),
    lastHeartbeatTransmitExpireTime: Type.Optional(
      Type.String({ description: 'The transmit expiration time of the last heartbeat.' }),
    ),
    maxEirp: Type.Optional(
      Type.Number({
        description:
          'Maximum Equivalent Isotropically Radiated Power (EIRP) permitted by the grant. The maximum EIRP is in units of dBm/MHz. The value of `maxEirp` represents the average (RMS) EIRP that would be measured by the procedure defined in FCC part 96.41(e)(3).',
      }),
    ),
    moveList: Type.Optional(
      Type.Array(SasPortalDpaMoveListSchema, {
        description: 'The DPA move lists on which this grant appears.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('GRANT_STATE_UNSPECIFIED'),
          Type.Literal('GRANT_STATE_GRANTED'),
          Type.Literal('GRANT_STATE_TERMINATED'),
          Type.Literal('GRANT_STATE_SUSPENDED'),
          Type.Literal('GRANT_STATE_AUTHORIZED'),
          Type.Literal('GRANT_STATE_EXPIRED'),
        ],
        { description: 'State of the grant.' },
      ),
    ),
    suspensionReason: Type.Optional(
      Type.Array(Type.String(), {
        description: 'If the grant is suspended, the reason(s) for suspension.',
      }),
    ),
  },
  {
    ref: 'SasPortalDeviceGrant',
    description:
      'Device grant. It is an authorization provided by the Spectrum Access System to a device to transmit using specified operating parameters after a successful heartbeat by the device.',
  },
)

export type SasPortalDeviceGrant = Static<typeof SasPortalDeviceGrantSchema>

export const SasPortalDeviceSchema = Type.Object(
  {
    activeConfig: Type.Optional(SasPortalDeviceConfigSchema),
    currentChannels: Type.Optional(
      Type.Array(SasPortalChannelWithScoreSchema, {
        description: 'Output only. Current channels with scores.',
        readOnly: true,
      }),
    ),
    deviceMetadata: Type.Optional(SasPortalDeviceMetadataSchema),
    displayName: Type.Optional(Type.String({ description: 'Device display name.' })),
    fccId: Type.Optional(Type.String({ description: 'The FCC identifier of the device.' })),
    grantRangeAllowlists: Type.Optional(
      Type.Array(SasPortalFrequencyRangeSchema, {
        description: 'Only ranges that are within the allowlists are available for new grants.',
      }),
    ),
    grants: Type.Optional(
      Type.Array(SasPortalDeviceGrantSchema, {
        description: 'Output only. Grants held by the device.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Output only. The resource path name.' })),
    preloadedConfig: Type.Optional(SasPortalDeviceConfigSchema),
    serialNumber: Type.Optional(
      Type.String({
        description: 'A serial number assigned to the device by the device manufacturer.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_STATE_UNSPECIFIED'),
          Type.Literal('RESERVED'),
          Type.Literal('REGISTERED'),
          Type.Literal('DEREGISTERED'),
        ],
        { description: 'Output only. Device state.' },
      ),
    ),
  },
  { ref: 'SasPortalDevice' },
)

export type SasPortalDevice = Static<typeof SasPortalDeviceSchema>

export const SasPortalEmptySchema = Type.Object(
  {},
  {
    ref: 'SasPortalEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type SasPortalEmpty = Static<typeof SasPortalEmptySchema>

export const SasPortalGenerateSecretRequestSchema = Type.Object(
  {},
  { ref: 'SasPortalGenerateSecretRequest', description: 'Request for GenerateSecret.' },
)

export type SasPortalGenerateSecretRequest = Static<typeof SasPortalGenerateSecretRequestSchema>

export const SasPortalGenerateSecretResponseSchema = Type.Object(
  {
    secret: Type.Optional(
      Type.String({
        description: 'The secret generated by the string and used by ValidateInstaller.',
      }),
    ),
  },
  { ref: 'SasPortalGenerateSecretResponse', description: 'Response for GenerateSecret.' },
)

export type SasPortalGenerateSecretResponse = Static<typeof SasPortalGenerateSecretResponseSchema>

export const SasPortalGetPolicyRequestSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description: 'Required. The resource for which the policy is being requested.',
      }),
    ),
  },
  { ref: 'SasPortalGetPolicyRequest', description: 'Request message for `GetPolicy` method.' },
)

export type SasPortalGetPolicyRequest = Static<typeof SasPortalGetPolicyRequestSchema>

export const SasPortalListCustomersResponseSchema = Type.Object(
  {
    customers: Type.Optional(
      Type.Array(SasPortalCustomerSchema, {
        description: 'The list of customers that match the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A pagination token returned from a previous call to ListCustomers that indicates from where listing should continue. If the field is missing or empty, it means there are no more customers.',
      }),
    ),
  },
  { ref: 'SasPortalListCustomersResponse', description: 'Response for `ListCustomers`.' },
)

export type SasPortalListCustomersResponse = Static<typeof SasPortalListCustomersResponseSchema>

export const SasPortalListDeploymentsResponseSchema = Type.Object(
  {
    deployments: Type.Optional(
      Type.Array(SasPortalDeploymentSchema, {
        description: 'The deployments that match the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A pagination token returned from a previous call to ListDeployments that indicates from where listing should continue. If the field is missing or empty, it means there are no more deployments.',
      }),
    ),
  },
  { ref: 'SasPortalListDeploymentsResponse', description: 'Response for ListDeployments.' },
)

export type SasPortalListDeploymentsResponse = Static<typeof SasPortalListDeploymentsResponseSchema>

export const SasPortalListDevicesResponseSchema = Type.Object(
  {
    devices: Type.Optional(
      Type.Array(SasPortalDeviceSchema, { description: 'The devices that match the request.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A pagination token returned from a previous call to ListDevices that indicates from where listing should continue. If the field is missing or empty, it means there is no more devices.',
      }),
    ),
  },
  { ref: 'SasPortalListDevicesResponse', description: 'Response for ListDevices.' },
)

export type SasPortalListDevicesResponse = Static<typeof SasPortalListDevicesResponseSchema>

export const SasPortalNodeSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: "The node's display name." })),
    name: Type.Optional(Type.String({ description: 'Output only. Resource name.' })),
    sasUserIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'User ids used by the devices belonging to this node.',
      }),
    ),
  },
  { ref: 'SasPortalNode', description: 'The Node.' },
)

export type SasPortalNode = Static<typeof SasPortalNodeSchema>

export const SasPortalListNodesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A pagination token returned from a previous call to ListNodes that indicates from where listing should continue. If the field is missing or empty, it means there is no more nodes.',
      }),
    ),
    nodes: Type.Optional(
      Type.Array(SasPortalNodeSchema, { description: 'The nodes that match the request.' }),
    ),
  },
  { ref: 'SasPortalListNodesResponse', description: 'Response for ListNodes.' },
)

export type SasPortalListNodesResponse = Static<typeof SasPortalListNodesResponseSchema>

export const SasPortalMoveDeploymentRequestSchema = Type.Object(
  {
    destination: Type.Optional(
      Type.String({
        description:
          'Required. The name of the new parent resource node or customer to reparent the deployment under.',
      }),
    ),
  },
  { ref: 'SasPortalMoveDeploymentRequest', description: 'Request for MoveDeployment.' },
)

export type SasPortalMoveDeploymentRequest = Static<typeof SasPortalMoveDeploymentRequestSchema>

export const SasPortalMoveDeviceRequestSchema = Type.Object(
  {
    destination: Type.Optional(
      Type.String({
        description:
          'Required. The name of the new parent resource node or customer to reparent the device under.',
      }),
    ),
  },
  { ref: 'SasPortalMoveDeviceRequest', description: 'Request for MoveDevice.' },
)

export type SasPortalMoveDeviceRequest = Static<typeof SasPortalMoveDeviceRequestSchema>

export const SasPortalMoveNodeRequestSchema = Type.Object(
  {
    destination: Type.Optional(
      Type.String({
        description:
          'Required. The name of the new parent resource node or customer to reparent the node under.',
      }),
    ),
  },
  { ref: 'SasPortalMoveNodeRequest', description: 'Request for MoveNode.' },
)

export type SasPortalMoveNodeRequest = Static<typeof SasPortalMoveNodeRequestSchema>

export const SasPortalStatusSchema = Type.Object(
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
    ref: 'SasPortalStatus',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type SasPortalStatus = Static<typeof SasPortalStatusSchema>

export const SasPortalOperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(SasPortalStatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'SasPortalOperation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type SasPortalOperation = Static<typeof SasPortalOperationSchema>

export const SasPortalPolicySchema = Type.Object(
  {
    assignments: Type.Optional(
      Type.Array(SasPortalAssignmentSchema, { description: 'List of assignments' }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'The etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An etag is returned in the response to GetPolicy, and systems are expected to put that etag in the request to SetPolicy to ensure that their change will be applied to the same version of the policy. If no etag is provided in the call to GetPolicy, then the existing policy is overwritten blindly.',
      }),
    ),
  },
  { ref: 'SasPortalPolicy', description: 'Defines an access control policy to the resources.' },
)

export type SasPortalPolicy = Static<typeof SasPortalPolicySchema>

export const SasPortalProvisionDeploymentRequestSchema = Type.Object(
  {
    newDeploymentDisplayName: Type.Optional(
      Type.String({
        description:
          'Optional. If this field is set, and a new SAS Portal Deployment needs to be created, its display name will be set to the value of this field.',
      }),
    ),
    newOrganizationDisplayName: Type.Optional(
      Type.String({
        description:
          'Optional. If this field is set, and a new SAS Portal Organization needs to be created, its display name will be set to the value of this field.',
      }),
    ),
  },
  {
    ref: 'SasPortalProvisionDeploymentRequest',
    description:
      'Request for [ProvisionDeployment]. [spectrum.sas.portal.v1alpha1.Provisioning.ProvisionDeployment]. GCP Project, Organization Info, and caller’s GAIA ID should be retrieved from the RPC handler, and used as inputs to create a new SAS organization (if not exists) and a new SAS deployment.',
  },
)

export type SasPortalProvisionDeploymentRequest = Static<
  typeof SasPortalProvisionDeploymentRequestSchema
>

export const SasPortalProvisionDeploymentResponseSchema = Type.Object(
  {
    errorMessage: Type.Optional(
      Type.String({
        description:
          'Optional. Optional error message if the provisioning request is not successful.',
      }),
    ),
  },
  {
    ref: 'SasPortalProvisionDeploymentResponse',
    description:
      'Response for [ProvisionDeployment]. [spectrum.sas.portal.v1alpha1.Provisioning.ProvisionDeployment].',
  },
)

export type SasPortalProvisionDeploymentResponse = Static<
  typeof SasPortalProvisionDeploymentResponseSchema
>

export const SasPortalSetPolicyRequestSchema = Type.Object(
  {
    disableNotification: Type.Optional(
      Type.Boolean({
        description: 'Optional. Set the field as `true` to disable the onboarding notification.',
      }),
    ),
    policy: Type.Optional(SasPortalPolicySchema),
    resource: Type.Optional(
      Type.String({
        description:
          'Required. The resource for which the policy is being specified. This policy replaces any existing policy.',
      }),
    ),
  },
  { ref: 'SasPortalSetPolicyRequest', description: 'Request message for `SetPolicy` method.' },
)

export type SasPortalSetPolicyRequest = Static<typeof SasPortalSetPolicyRequestSchema>

export const SasPortalSignDeviceRequestSchema = Type.Object(
  { device: Type.Optional(SasPortalDeviceSchema) },
  { ref: 'SasPortalSignDeviceRequest', description: 'Request for SignDevice.' },
)

export type SasPortalSignDeviceRequest = Static<typeof SasPortalSignDeviceRequestSchema>

export const SasPortalTestPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The set of permissions to check for the `resource`.',
      }),
    ),
    resource: Type.Optional(
      Type.String({
        description: 'Required. The resource for which the permissions are being requested.',
      }),
    ),
  },
  {
    ref: 'SasPortalTestPermissionsRequest',
    description: 'Request message for `TestPermissions` method.',
  },
)

export type SasPortalTestPermissionsRequest = Static<typeof SasPortalTestPermissionsRequestSchema>

export const SasPortalTestPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A set of permissions that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'SasPortalTestPermissionsResponse',
    description: 'Response message for `TestPermissions` method.',
  },
)

export type SasPortalTestPermissionsResponse = Static<typeof SasPortalTestPermissionsResponseSchema>

export const SasPortalUpdateSignedDeviceRequestSchema = Type.Object(
  {
    encodedDevice: Type.Optional(
      Type.String({
        description:
          'Required. The JSON Web Token signed using a CPI private key. Payload must be the JSON encoding of the device. The user_id field must be set.',
      }),
    ),
    installerId: Type.Optional(
      Type.String({
        description:
          'Required. Unique installer ID (CPI ID) from the Certified Professional Installers database.',
      }),
    ),
  },
  { ref: 'SasPortalUpdateSignedDeviceRequest', description: 'Request for UpdateSignedDevice.' },
)

export type SasPortalUpdateSignedDeviceRequest = Static<
  typeof SasPortalUpdateSignedDeviceRequestSchema
>

export const SasPortalValidateInstallerRequestSchema = Type.Object(
  {
    encodedSecret: Type.Optional(
      Type.String({
        description:
          'Required. JSON Web Token signed using a CPI private key. Payload must include a "secret" claim whose value is the secret.',
      }),
    ),
    installerId: Type.Optional(
      Type.String({
        description:
          'Required. Unique installer id (CPI ID) from the Certified Professional Installers database.',
      }),
    ),
    secret: Type.Optional(
      Type.String({ description: 'Required. Secret returned by the GenerateSecret.' }),
    ),
  },
  { ref: 'SasPortalValidateInstallerRequest', description: 'Request for ValidateInstaller.' },
)

export type SasPortalValidateInstallerRequest = Static<
  typeof SasPortalValidateInstallerRequestSchema
>

export const SasPortalValidateInstallerResponseSchema = Type.Object(
  {},
  { ref: 'SasPortalValidateInstallerResponse', description: 'Response for ValidateInstaller.' },
)

export type SasPortalValidateInstallerResponse = Static<
  typeof SasPortalValidateInstallerResponseSchema
>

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
