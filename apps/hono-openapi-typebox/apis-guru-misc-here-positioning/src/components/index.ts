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

export const ApiHealthStatusSchema = Type.Object(
  { status: Type.Optional(Type.String({ description: 'Health status of API', examples: ['OK'] })) },
  { ref: 'ApiHealthStatus' },
)

export type ApiHealthStatus = Static<typeof ApiHealthStatusSchema>

export const ApiVersionSchema = Type.Object(
  {
    apiVersion: Type.Optional(Type.String({ description: 'Version of API', examples: ['2.0.3'] })),
    serviceVersion: Type.Optional(
      Type.String({ description: 'Version of the Service', examples: ['2.0.20'] }),
    ),
  },
  { ref: 'ApiVersion' },
)

export type ApiVersion = Static<typeof ApiVersionSchema>

export const AuthErrorSchema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'Error message' })),
    error_description: Type.Optional(
      Type.String({ description: 'Detailed information about the error' }),
    ),
  },
  {
    ref: 'AuthError',
    description: 'Error object reported in case of authentication or authorization errors.',
    examples: [{ error: 'Unauthorized', error_description: 'ApiKey invalid. ApiKey not found.' }],
  },
)

export type AuthError = Static<typeof AuthErrorSchema>

export const BaseLatSchema = Type.Number({
  ref: 'BaseLat',
  minimum: -90,
  maximum: 90,
  description: 'Base station latitude',
  examples: [40.689249],
})

export type BaseLat = Static<typeof BaseLatSchema>

export const BaseLngSchema = Type.Number({
  ref: 'BaseLng',
  minimum: -180,
  maximum: 180,
  description: 'Base station longitude',
  examples: [-74.0445],
})

export type BaseLng = Static<typeof BaseLngSchema>

export const BcchSchema = Type.Integer({
  ref: 'Bcch',
  minimum: 0,
  maximum: 1023,
  description:
    'Broadcast Control Channel (BCCH, synonymous to ARFCN = Absolute Radio Frequency Channel)',
  examples: [82],
})

export type Bcch = Static<typeof BcchSchema>

export const BsicSchema = Type.Integer({
  ref: 'Bsic',
  minimum: 0,
  maximum: 63,
  description: 'Base Station Identity Code (BSIC, for instance, color code)',
  examples: [6],
})

export type Bsic = Static<typeof BsicSchema>

export const BsidSchema = Type.Integer({
  ref: 'Bsid',
  minimum: 0,
  maximum: 65535,
  description: 'Base Station ID (CDMA BSID, BID)',
  examples: [8584],
})

export type Bsid = Static<typeof BsidSchema>

export const ChannelSchema = Type.Integer({
  ref: 'Channel',
  minimum: 0,
  maximum: 2047,
  description: 'CDMA channel frequency',
  examples: [1],
})

export type Channel = Static<typeof ChannelSchema>

export const PnOffsetSchema = Type.Integer({
  ref: 'PnOffset',
  minimum: 0,
  maximum: 511,
  description:
    'Pseudonoise offset. This field and CDMA channel frequency together allow for the locally unique identification of the cell.\n',
  examples: [357],
})

export type PnOffset = Static<typeof PnOffsetSchema>

export const CdmaLocalIdSchema = Type.Object(
  { channel: ChannelSchema, pnOffset: PnOffsetSchema },
  {
    ref: 'CdmaLocalId',
    additionalProperties: false,
    description: 'Local identification parameters of CDMA serving cell',
    examples: [{ channel: 0, pnOffset: 247 }],
  },
)

export type CdmaLocalId = Static<typeof CdmaLocalIdSchema>

export const NidSchema = Type.Integer({
  ref: 'Nid',
  minimum: 0,
  maximum: 65535,
  description: 'Network ID (NID)',
  examples: [10],
})

export type Nid = Static<typeof NidSchema>

export const PilotPowerSchema = Type.Integer({
  ref: 'PilotPower',
  minimum: -142,
  maximum: -49,
  description:
    'Pilot Power (dBm). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.\n',
  examples: [-99],
})

export type PilotPower = Static<typeof PilotPowerSchema>

export const CdmaNmrSchema = Type.Object(
  {
    bsid: Type.Optional(BsidSchema),
    channel: ChannelSchema,
    pilotPower: Type.Optional(PilotPowerSchema),
    pnOffset: PnOffsetSchema,
  },
  {
    ref: 'CdmaNmr',
    additionalProperties: false,
    description: 'CDMA Network measurement',
    examples: [{ channel: 0, pnOffset: 357 }],
  },
)

export type CdmaNmr = Static<typeof CdmaNmrSchema>

export const CdmaNmrArraySchema = Type.Array(CdmaNmrSchema, {
  ref: 'CdmaNmrArray',
  minItems: 1,
  maxItems: 32,
  description: 'CDMA Network measurements',
  examples: [
    [
      { channel: 0, pnOffset: 357 },
      { channel: 0, pnOffset: 366 },
    ],
  ],
})

export type CdmaNmrArray = Static<typeof CdmaNmrArraySchema>

export const RegistrationZoneSchema = Type.Integer({
  ref: 'RegistrationZone',
  minimum: 0,
  maximum: 4095,
  description: 'CDMA Registration Zone (RZ)',
  examples: [1234],
})

export type RegistrationZone = Static<typeof RegistrationZoneSchema>

export const SidSchema = Type.Integer({
  ref: 'Sid',
  minimum: 1,
  maximum: 32767,
  description: 'System ID (SID)',
  examples: [4162],
})

export type Sid = Static<typeof SidSchema>

export const CdmaSchema = Type.Object(
  {
    baseLat: Type.Optional(BaseLatSchema),
    baseLng: Type.Optional(BaseLngSchema),
    bsid: BsidSchema,
    localId: Type.Optional(CdmaLocalIdSchema),
    nid: NidSchema,
    nmr: Type.Optional(CdmaNmrArraySchema),
    pilotPower: Type.Optional(PilotPowerSchema),
    rz: Type.Optional(RegistrationZoneSchema),
    sid: SidSchema,
  },
  {
    ref: 'Cdma',
    additionalProperties: false,
    description: 'CDMA measurement',
    examples: [
      {
        bsid: 8583,
        localId: { channel: 0, pnOffset: 247 },
        nid: 10,
        nmr: [
          { channel: 0, pnOffset: 357 },
          { channel: 0, pnOffset: 366 },
        ],
        sid: 4162,
      },
    ],
  },
)

export type Cdma = Static<typeof CdmaSchema>

export const CellParamsSchema = Type.Integer({
  ref: 'CellParams',
  minimum: 0,
  maximum: 127,
  description: 'Cell Parameters ID (CDMA Spreading Code ID)',
  examples: [86],
})

export type CellParams = Static<typeof CellParamsSchema>

export const ClientInfoSchema = Type.Object(
  {
    firmware: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 150,
        description: 'Device firmware version information',
        examples: ['G506FXX453J1'],
      }),
    ),
    manufacturer: Type.String({
      minLength: 2,
      maxLength: 50,
      description: 'Manufacturer of the device (hardware)',
      examples: ['Lemon'],
    }),
    model: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'Model of the device (hardware)',
      examples: ['Flagship X1'],
    }),
    name: Type.String({
      minLength: 3,
      maxLength: 50,
      description: 'Name of the client software accessing the HERE API',
      examples: ['FinderApp'],
    }),
    platform: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 50,
        description:
          'Software platform information of the device, for example operating system name and version.',
        examples: ['Android 7.0'],
      }),
    ),
    version: Type.String({
      minLength: 3,
      maxLength: 13,
      description:
        'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
      examples: ['2.0.31'],
    }),
  },
  {
    ref: 'ClientInfo',
    additionalProperties: false,
    description: 'Information about the client',
    examples: [
      { manufacturer: 'Lemon', model: 'Flagship X1', name: 'FinderApp', version: '2.0.31' },
    ],
  },
)

export type ClientInfo = Static<typeof ClientInfoSchema>

export const EarfcnSchema = Type.Integer({
  ref: 'Earfcn',
  minimum: 0,
  maximum: 262143,
  description: 'Evolved Absolute Radio Frequency Channel (E-ARFCN)',
  examples: [6300],
})

export type Earfcn = Static<typeof EarfcnSchema>

export const ErrorDetailSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'Localize message', examples: ['Size must be between 3 and 64'] }),
    ),
    messagePlaceholders: Type.Optional(Type.Any()),
    messageTemplate: Type.Optional(Type.String({ examples: ['validation.constraint.between'] })),
    source: Type.Optional(
      Type.String({
        description: 'Source of the error, using JSONPath',
        examples: ['$.data.attributes[0].size'],
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'Title for the detail', examples: ['Invalid size value'] }),
    ),
  },
  { ref: 'ErrorDetail', description: 'Detail about an error' },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorSchema = Type.Object(
  {
    action: Type.String({ description: 'Actionable instructions for the user' }),
    cause: Type.String({
      description: 'Reason for the error',
      examples: ['The input data in question does not meet validation rules'],
    }),
    code: Type.String({ description: 'Error code', examples: ['E606101'] }),
    correlationId: Type.String({
      format: 'uuid',
      description: 'Copy from X-Correlation-ID header for logging',
      examples: ['4199533b-6290-41db-8d79-edf4f4019a74'],
    }),
    details: Type.Optional(Type.Array(ErrorDetailSchema)),
    status: Type.Number({ description: 'Equals HTTP status code', examples: [400] }),
    title: Type.String({
      description: 'Localized error string',
      examples: ['Input data failed validation'],
    }),
  },
  {
    ref: 'Error',
    description: 'Object wrapper for the error response to a request.',
    examples: [
      {
        action: 'Actionable instructions for the user',
        cause: 'The input data in question does not meet validation rules',
        code: 'E606101',
        correlationId: '4199533b-6290-41db-8d79-edf4f4019a74',
        details: [
          {
            message: 'Size must be between 3 and 64',
            messagePlaceholders: { field: 'size', max: 64, min: 3 },
            messageTemplate: 'validation.constraint.between',
            source: '$.data.attributes[0].size',
            title: 'Invalid size value',
          },
        ],
        status: 400,
        title: 'Input data failed validation',
      },
    ],
  },
)

export type Error = Static<typeof ErrorSchema>

export const EutranCidSchema = Type.Integer({
  ref: 'EutranCid',
  minimum: 0,
  maximum: 268435455,
  description:
    'E-UTRA Cell Identifier (UC-Id), 28 bits (20 bits eNodeB and 8 bits Cell ID). MCC + MNC + CID uniquely identifies the LTE cell, TAC is optional.\n',
  examples: [2898945],
})

export type EutranCid = Static<typeof EutranCidSchema>

export const EutranCidNmrSchema = Type.Integer({
  ref: 'EutranCidNmr',
  minimum: 0,
  maximum: 268435455,
  description: 'E-UTRA Cell Identifier (UC-Id), 28 bits (20 bits eNodeB and 8 bits Cell ID).',
  examples: [2898945],
})

export type EutranCidNmr = Static<typeof EutranCidNmrSchema>

export const GeranCidSchema = Type.Integer({
  ref: 'GeranCid',
  minimum: 0,
  maximum: 65535,
  description: 'Cell identifier (GERAN CID)',
  examples: [16503],
})

export type GeranCid = Static<typeof GeranCidSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const LacSchema = Type.Integer({
  ref: 'Lac',
  minimum: 1,
  maximum: 65535,
  description: 'Location Area Code (LAC). Note, value 65534 is invalid.',
  examples: [5126],
})

export type Lac = Static<typeof LacSchema>

export const GsmLocalIdSchema = Type.Object(
  { bcch: BcchSchema, bsic: BsicSchema },
  {
    ref: 'GsmLocalId',
    additionalProperties: false,
    description: 'Local identification parameters of GSM serving cell',
    examples: [{ bcch: 80, bsic: 5 }],
  },
)

export type GsmLocalId = Static<typeof GsmLocalIdSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const MccSchema = Type.Integer({
  ref: 'Mcc',
  minimum: 200,
  maximum: 999,
  description:
    'Mobile Country Code (MCC). Note: 0xx is for test networks, 1xx and 8xx are not used\n',
  examples: [262],
})

export type Mcc = Static<typeof MccSchema>

export const MncSchema = Type.Integer({
  ref: 'Mnc',
  minimum: 0,
  maximum: 999,
  description: 'Mobile Network Code (MNC).',
  examples: [2],
})

export type Mnc = Static<typeof MncSchema>

export const GsmNmrGlobalIdSchema = Type.Object(
  { cid: GeranCidSchema, lac: LacSchema },
  {
    ref: 'GsmNmrGlobalId',
    additionalProperties: false,
    description:
      'The `lac` and `cid` parameters of global ID for GSM neighbor measurement. They should be from the same PLMN (MCC+MNC) as the serving cell.\n',
  },
)

export type GsmNmrGlobalId = Static<typeof GsmNmrGlobalIdSchema>

export const RxLevelSchema = Type.Integer({
  ref: 'RxLevel',
  minimum: -110,
  maximum: -25,
  description:
    'Received Signal power (dBm). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.\n',
  examples: [-77],
})

export type RxLevel = Static<typeof RxLevelSchema>

export const GsmNmrSchema = Type.Object(
  {
    bcch: BcchSchema,
    bsic: BsicSchema,
    globalIdentity: Type.Optional(GsmNmrGlobalIdSchema),
    rxLevel: Type.Optional(RxLevelSchema),
  },
  {
    ref: 'GsmNmr',
    additionalProperties: false,
    description: 'GSM Network measurements.\n',
    examples: [{ bcch: 82, bsic: 6 }],
  },
)

export type GsmNmr = Static<typeof GsmNmrSchema>

export const GsmNmrArraySchema = Type.Array(GsmNmrSchema, {
  ref: 'GsmNmrArray',
  minItems: 1,
  maxItems: 32,
  description: 'GSM Network measurements',
  examples: [[{ bcch: 82, bsic: 6 }]],
})

export type GsmNmrArray = Static<typeof GsmNmrArraySchema>

export const GsmTimingAdvanceSchema = Type.Integer({
  ref: 'GsmTimingAdvance',
  minimum: 0,
  maximum: 63,
  description:
    'Timing advance (TA). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
  examples: [3],
})

export type GsmTimingAdvance = Static<typeof GsmTimingAdvanceSchema>

export const GsmSchema = Type.Object(
  {
    cid: GeranCidSchema,
    lac: LacSchema,
    localId: Type.Optional(GsmLocalIdSchema),
    mcc: MccSchema,
    mnc: MncSchema,
    nmr: Type.Optional(GsmNmrArraySchema),
    rxLevel: Type.Optional(RxLevelSchema),
    ta: Type.Optional(GsmTimingAdvanceSchema),
  },
  {
    ref: 'Gsm',
    additionalProperties: false,
    description: 'GSM measurement',
    examples: [
      {
        cid: 16504,
        lac: 5126,
        localId: { bcch: 80, bsic: 5 },
        mcc: 262,
        mnc: 1,
        nmr: [
          { bcch: 82, bsic: 6 },
          { bcch: 85, bsic: 7 },
          { bcch: 93, bsic: 12 },
          { bcch: 88, bsic: 13 },
          { bcch: 88, bsic: 19 },
        ],
      },
    ],
  },
)

export type Gsm = Static<typeof GsmSchema>

export const LatitudeSchema = Type.Number({
  ref: 'Latitude',
  minimum: -90,
  maximum: 90,
  description: 'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
  examples: [61.4706194],
})

export type Latitude = Static<typeof LatitudeSchema>

export const PciSchema = Type.Integer({
  ref: 'Pci',
  minimum: 0,
  maximum: 503,
  description: 'Physical Cell Identity (PCI)',
  examples: [237],
})

export type Pci = Static<typeof PciSchema>

export const LteLocalIdSchema = Type.Object(
  { earfcn: EarfcnSchema, pci: PciSchema },
  {
    ref: 'LteLocalId',
    additionalProperties: false,
    description: 'Local identification parameters of LTE serving cell',
    examples: [{ earfcn: 6300, pci: 123 }],
  },
)

export type LteLocalId = Static<typeof LteLocalIdSchema>

export const RsrpSchema = Type.Integer({
  ref: 'Rsrp',
  minimum: -140,
  maximum: -44,
  description:
    'Reference Signal Received Power (RSRP) in dBm. Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.\n',
  examples: [-95],
})

export type Rsrp = Static<typeof RsrpSchema>

export const RsrqSchema = Type.Number({
  ref: 'Rsrq',
  minimum: -19.5,
  maximum: -3,
  description:
    'Reference Signal Received Quality (RSRQ) in dBm. Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.\n',
  examples: [-12],
})

export type Rsrq = Static<typeof RsrqSchema>

export const LteNmrSchema = Type.Object(
  {
    cid: Type.Optional(EutranCidSchema),
    earfcn: EarfcnSchema,
    pci: PciSchema,
    rsrp: Type.Optional(RsrpSchema),
    rsrq: Type.Optional(RsrqSchema),
  },
  {
    ref: 'LteNmr',
    additionalProperties: false,
    description: 'LTE Network measurement',
    examples: [{ earfcn: 6300, pci: 237, rsrp: -95, rsrq: -12 }],
  },
)

export type LteNmr = Static<typeof LteNmrSchema>

export const LteNmrArraySchema = Type.Array(LteNmrSchema, {
  ref: 'LteNmrArray',
  minItems: 1,
  maxItems: 32,
  description: 'LTE Network measurements',
  examples: [
    [
      { earfcn: 6300, pci: 237 },
      { earfcn: 6300, pci: 442 },
    ],
  ],
})

export type LteNmrArray = Static<typeof LteNmrArraySchema>

export const LteTimingAdvanceSchema = Type.Integer({
  ref: 'LteTimingAdvance',
  minimum: 0,
  maximum: 1282,
  description:
    'Timing Advance. Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see 3GPP TS 36.213 and 36.211.\n',
  examples: [40],
})

export type LteTimingAdvance = Static<typeof LteTimingAdvanceSchema>

export const TacSchema = Type.Integer({
  ref: 'Tac',
  minimum: 0,
  maximum: 65535,
  description: 'Tracking Area Code (TAC)',
  examples: [1],
})

export type Tac = Static<typeof TacSchema>

export const LteSchema = Type.Object(
  {
    cid: EutranCidSchema,
    localId: Type.Optional(LteLocalIdSchema),
    mcc: MccSchema,
    mnc: MncSchema,
    nmr: Type.Optional(LteNmrArraySchema),
    rsrp: Type.Optional(RsrpSchema),
    rsrq: Type.Optional(RsrqSchema),
    ta: Type.Optional(LteTimingAdvanceSchema),
    tac: Type.Optional(TacSchema),
  },
  {
    ref: 'Lte',
    additionalProperties: false,
    description: 'LTE measurement',
    examples: [
      {
        cid: 2898945,
        localId: { earfcn: 6300, pci: 123 },
        mcc: 262,
        mnc: 2,
        nmr: [
          { earfcn: 6300, pci: 237 },
          { earfcn: 6300, pci: 442 },
        ],
      },
    ],
  },
)

export type Lte = Static<typeof LteSchema>

export const UtranCidSchema = Type.Integer({
  ref: 'UtranCid',
  minimum: 0,
  maximum: 268435455,
  description:
    'UTRAN Cell Identifier (UC-Id), 28 bits (12 bits RNC and 16 bits Cell ID). MCC + MNC + CID uniquely identifies the WCDMA cell, LAC is optional.\n',
  examples: [14674663],
})

export type UtranCid = Static<typeof UtranCidSchema>

export const UarfcnSchema = Type.Integer({
  ref: 'Uarfcn',
  minimum: 0,
  maximum: 16383,
  description: 'UTRAN Absolute Radio Frequency (U-ARFCN)',
  examples: [10100],
})

export type Uarfcn = Static<typeof UarfcnSchema>

export const TdscdmaLocalIdSchema = Type.Object(
  { cellParams: CellParamsSchema, uarfcn: UarfcnSchema },
  {
    ref: 'TdscdmaLocalId',
    additionalProperties: false,
    description: 'Local identification parameters of TD-SCDMA serving cell',
    examples: [{ cellParams: 56, uarfcn: 10101 }],
  },
)

export type TdscdmaLocalId = Static<typeof TdscdmaLocalIdSchema>

export const PathlossSchema = Type.Integer({
  ref: 'Pathloss',
  minimum: 46,
  maximum: 158,
  description: 'UTRAN pathloss (dBm)',
  examples: [80],
})

export type Pathloss = Static<typeof PathlossSchema>

export const RscpSchema = Type.Integer({
  ref: 'Rscp',
  minimum: -120,
  maximum: -25,
  description:
    'Received Signal Code Power (RSCP) in dBm. Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.\n',
  examples: [-50],
})

export type Rscp = Static<typeof RscpSchema>

export const TdscdmaNmrSchema = Type.Object(
  {
    cellParams: CellParamsSchema,
    cid: Type.Optional(UtranCidSchema),
    pathloss: Type.Optional(PathlossSchema),
    rscp: Type.Optional(RscpSchema),
    uarfcn: UarfcnSchema,
  },
  {
    ref: 'TdscdmaNmr',
    additionalProperties: false,
    description: 'TD-SCDMA Network measurement',
    examples: [{ cellParams: 86, pathloss: 80, rcsp: -50, uarfcn: 10100 }],
  },
)

export type TdscdmaNmr = Static<typeof TdscdmaNmrSchema>

export const TdscdmaNmrArraySchema = Type.Array(TdscdmaNmrSchema, {
  ref: 'TdscdmaNmrArray',
  minItems: 1,
  maxItems: 32,
  description: 'TD-SCDMA Network measurements. Maximum of 8 distinct uarfcn frequencies.',
  examples: [
    [
      { cellParams: 86, uarfcn: 10100 },
      { cellParams: 14, uarfcn: 10121 },
    ],
  ],
})

export type TdscdmaNmrArray = Static<typeof TdscdmaNmrArraySchema>

export const TdscdmaTimingAdvanceSchema = Type.Integer({
  ref: 'TdscdmaTimingAdvance',
  minimum: 0,
  maximum: 1530,
  description:
    'Timing advance (TA). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.\n',
  examples: [20],
})

export type TdscdmaTimingAdvance = Static<typeof TdscdmaTimingAdvanceSchema>

export const TdscdmaSchema = Type.Object(
  {
    cid: UtranCidSchema,
    lac: Type.Optional(LacSchema),
    localId: Type.Optional(TdscdmaLocalIdSchema),
    mcc: MccSchema,
    mnc: MncSchema,
    nmr: Type.Optional(TdscdmaNmrArraySchema),
    pathloss: Type.Optional(PathlossSchema),
    rscp: Type.Optional(RscpSchema),
    ta: Type.Optional(TdscdmaTimingAdvanceSchema),
  },
  {
    ref: 'Tdscdma',
    additionalProperties: false,
    description: 'TD-SCDMA measurement.',
    examples: [
      {
        cid: 18563770,
        localId: { cellParams: 56, uarfcn: 10101 },
        mcc: 460,
        mnc: 0,
        nmr: [
          { cellParams: 86, uarfcn: 10100 },
          { cellParams: 14, uarfcn: 10121 },
        ],
      },
    ],
  },
)

export type Tdscdma = Static<typeof TdscdmaSchema>

export const PscSchema = Type.Integer({
  ref: 'Psc',
  minimum: 0,
  maximum: 511,
  description: 'Primary Scrambling Code (PSC, Primary CPICH, Primary Control Pilot Channel).',
  examples: [149],
})

export type Psc = Static<typeof PscSchema>

export const UarfcndlSchema = Type.Integer({
  ref: 'Uarfcndl',
  minimum: 0,
  maximum: 16383,
  description: 'UTRAN Absolute Radio Frequency Downlink (UARFCN-DL)',
  examples: [10786],
})

export type Uarfcndl = Static<typeof UarfcndlSchema>

export const WcdmaLocalIdSchema = Type.Object(
  { psc: PscSchema, uarfcndl: UarfcndlSchema },
  {
    ref: 'WcdmaLocalId',
    additionalProperties: false,
    description: 'Local identification parameters of WCDMA serving cell',
    examples: [{ psc: 140, uarfcndl: 10780 }],
  },
)

export type WcdmaLocalId = Static<typeof WcdmaLocalIdSchema>

export const WcdmaNmrSchema = Type.Object(
  {
    cid: Type.Optional(UtranCidSchema),
    pathloss: Type.Optional(PathlossSchema),
    psc: PscSchema,
    rscp: Type.Optional(RscpSchema),
    uarfcndl: UarfcndlSchema,
  },
  {
    ref: 'WcdmaNmr',
    additionalProperties: false,
    description: 'WCDMA Network measurement',
    examples: [{ pathloss: 80, psc: 149, rcsp: -50, uarfcndl: 10786 }],
  },
)

export type WcdmaNmr = Static<typeof WcdmaNmrSchema>

export const WcdmaNmrArraySchema = Type.Array(WcdmaNmrSchema, {
  ref: 'WcdmaNmrArray',
  minItems: 1,
  maxItems: 32,
  description: 'WCDMA Network measurements. Maximum of 8 distinct uarfcndl frequencies.',
  examples: [
    [
      { psc: 149, uarfcndl: 10786 },
      { psc: 211, uarfcndl: 10762 },
    ],
  ],
})

export type WcdmaNmrArray = Static<typeof WcdmaNmrArraySchema>

export const WcdmaSchema = Type.Object(
  {
    cid: UtranCidSchema,
    lac: Type.Optional(LacSchema),
    localId: Type.Optional(WcdmaLocalIdSchema),
    mcc: MccSchema,
    mnc: MncSchema,
    nmr: Type.Optional(WcdmaNmrArraySchema),
    pathloss: Type.Optional(PathlossSchema),
    rscp: Type.Optional(RscpSchema),
  },
  {
    ref: 'Wcdma',
    additionalProperties: false,
    description: 'WCDMA measurement',
    examples: [
      {
        cid: 14674663,
        localId: { psc: 140, uarfcndl: 10780 },
        mcc: 262,
        mnc: 7,
        nmr: [
          { psc: 149, uarfcndl: 10786 },
          { psc: 211, uarfcndl: 10762 },
        ],
      },
    ],
  },
)

export type Wcdma = Static<typeof WcdmaSchema>

export const RssSchema = Type.Integer({
  ref: 'Rss',
  minimum: -128,
  maximum: 0,
  description: 'Received signal level (dBm) at the terminal',
  examples: [-76],
})

export type Rss = Static<typeof RssSchema>

export const WlanLocateSchema = Type.Object(
  {
    mac: Type.String({
      pattern: '^((([0-9a-fA-F]{2}:){5})|(([0-9a-fA-F]{2}-){5}))[0-9a-fA-F]{2}$',
      description:
        'The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix "_nomap", the AP should not be used for positioning.\n',
      examples: ['A0-E4-53-20-66-AD'],
    }),
    rss: Type.Optional(RssSchema),
  },
  {
    ref: 'WlanLocate',
    additionalProperties: false,
    description: 'WLAN measurement',
    examples: [{ mac: '8C-1A-BF-20-66-AD' }],
  },
)

export type WlanLocate = Static<typeof WlanLocateSchema>

export const LocateSchema = Type.Object(
  {
    cdma: Type.Optional(
      Type.Array(CdmaSchema, { minItems: 1, maxItems: 16, description: 'CDMA cells (CDMA2000)' }),
    ),
    client: Type.Optional(ClientInfoSchema),
    gsm: Type.Optional(
      Type.Array(GsmSchema, { minItems: 1, maxItems: 16, description: 'GSM cells (GERAN)' }),
    ),
    lte: Type.Optional(
      Type.Array(LteSchema, { minItems: 1, maxItems: 16, description: 'LTE cells (E-UTRA, 4G)' }),
    ),
    tdscdma: Type.Optional(
      Type.Array(TdscdmaSchema, {
        minItems: 1,
        maxItems: 16,
        description: 'TD-SCDMA cells (UTRA-TDD, 3G UMTS TDD)',
      }),
    ),
    wcdma: Type.Optional(
      Type.Array(WcdmaSchema, {
        minItems: 1,
        maxItems: 16,
        description: 'WCDMA cells (UTRA-FDD, 3G UMTS)',
      }),
    ),
    wlan: Type.Optional(
      Type.Array(WlanLocateSchema, {
        minItems: 1,
        maxItems: 256,
        description:
          'WLAN access positions. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell. Alternatively, you can allow fallbacks to less accurate single WLAN AP location estimates by using the setting `fallback=singleWifi`.\n',
      }),
    ),
  },
  {
    ref: 'Locate',
    additionalProperties: false,
    description:
      'Object wrapping the location data submitted in a request for a position. At least one of `gsm`, `wcdma`, `tdscdma`, `lte`, `cdma`, or `wlan` elements is required. Array elements should be unique within the request.\n',
    examples: [
      {
        client: {
          manufacturer: 'Lemon',
          model: 'Flagship X1',
          name: 'FinderApp',
          version: '2.0.31',
        },
        lte: [{ cid: 2898945, mcc: 262, mnc: 2 }],
        wlan: [{ mac: 'F4-55-95-11-2C-C1' }],
      },
    ],
  },
)

export type Locate = Static<typeof LocateSchema>

export const LongitudeSchema = Type.Number({
  ref: 'Longitude',
  minimum: -180,
  maximum: 180,
  description: 'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
  examples: [23.72265816],
})

export type Longitude = Static<typeof LongitudeSchema>

export const PositionLocateSchema = Type.Object(
  {
    accuracy: Type.Number({
      minimum: 1,
      description:
        'Uncertainty circle radius in meters (degree of confidence according to the `confidence` parameter).',
      examples: [829],
    }),
    alt: Type.Optional(
      Type.Number({
        description:
          'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
        examples: [142],
      }),
    ),
    altAccuracy: Type.Optional(
      Type.Number({
        minimum: 1,
        description:
          'Uncertainty of the altitude estimate in meters (degree of confidence according to the `confidence` parameter). This field superceeds old `altaccuracy`.\n',
        examples: [20],
      }),
    ),
    lat: LatitudeSchema,
    lng: LongitudeSchema,
  },
  {
    ref: 'PositionLocate',
    description: 'Object containing information on a location where a measurement was taken.',
    examples: [{ accuracy: 829, alt: 142, altAccuracy: 20, lat: 61.4706194, lng: 23.72265816 }],
  },
)

export type PositionLocate = Static<typeof PositionLocateSchema>

export const UtranCidNmrSchema = Type.Integer({
  ref: 'UtranCidNmr',
  minimum: 0,
  maximum: 268435455,
  description: 'UTRAN Cell Identifier (UC-Id), 28 bits (12 bits RNC and 16 bits Cell ID).',
  examples: [14674662],
})

export type UtranCidNmr = Static<typeof UtranCidNmrSchema>

export const ConfidenceParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '68' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 50,
            () => 'must be >= 50',
          ),
          (value) => Number(value) <= 99,
          () => 'must be <= 99',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const ContentEncodingParamsSchema = resolver(toStandardSchemaV1(Type.Literal('gzip')))
export const CorrelationIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const DesiredParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.Literal('altitude'))),
)
export const FallbackParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.Union([Type.Literal('any'), Type.Literal('area'), Type.Literal('singleWifi')])),
  ),
)
export const RequestIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RequiredParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.Literal('altitude'))),
)

export const CorrelationIDHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const RequestIDHeaderSchema = resolver(toStandardSchemaV1(Type.String()))

export const APIKeySecurityScheme = {
  description:
    'A 43-byte Base64 URL-safe encoded string used for the authentication of the client application. As a logged in user, you can generate it at your [Projects](https://developer.here.com/projects). API Keys never expire but you can invalidate your API Keys at any time. You cannot have more than two API Keys for one app at the same time. You must include API key with every request, unless bearer token is provided.\n\nSee the [Identity & Access Management Developer Guide](https://developer.here.com/documentation/identity-access-management/dev_guide/index.html) for more details.\n',
  in: 'query',
  name: 'apiKey',
  type: 'apiKey',
}
export const AccessTokenSecurityScheme = {
  bearerFormat: 'JWT',
  description:
    'HERE Account bearer token. Required unless API Key provided in the query string parameters.\nSee the [Identity & Access Management Developer Guide](https://developer.here.com/documentation/identity-access-management/dev_guide/index.html) for more details.\n',
  scheme: 'bearer',
  type: 'http',
}

export const Error400Response = {
  content: {
    'application/json': {
      example: {
        action: 'Please correct the request and retry',
        cause: 'Validation error in body',
        code: 'E606400',
        correlationId: '4199533b-6290-41db-8d79-edf4f4019a74',
        status: 400,
        title: 'Bad Request',
      },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description:
    'The request is malformed. The URL query parameters or the JSON POST body in the request is invalid. Check the message in the response for additional troubleshooting information.\n',
  headers: {
    'X-Correlation-ID': { $ref: '#/components/headers/CorrelationID' },
    'X-Request-ID': { $ref: '#/components/headers/RequestID' },
  },
}
export const Error401Response = {
  content: {
    'application/json': {
      example: {
        error: 'Unauthorized',
        error_description: 'Token Validation Failure - invalid time in token',
      },
      schema: resolver(toStandardSchemaV1(AuthErrorSchema)),
    },
  },
  description: 'Authentication failed.',
}
export const Error403Response = {
  content: {
    'application/json': {
      example: {
        error: 'Forbidden',
        error_description:
          'These credentials do not authorize access. Please contact your customer representative or submit a request here https://developer.here.com/contact-us to upgrade your account. You can also get valid credentials by registering for a free trial license on https://developer.here.com.\n',
      },
      schema: resolver(toStandardSchemaV1(AuthErrorSchema)),
    },
  },
  description: 'Access denied.',
}
export const Error405Response = {
  content: {
    'application/json': {
      example: {
        action: 'Send request using HTTP POST method',
        cause: 'Only HTTP POST method supported',
        code: 'E606405',
        correlationId: '4199533b-6290-41db-8d79-edf4f4019a74',
        status: 405,
        title: 'Not supported',
      },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Method not allowed. Only POST is supported.',
  headers: {
    'X-Correlation-ID': { $ref: '#/components/headers/CorrelationID' },
    'X-Request-ID': { $ref: '#/components/headers/RequestID' },
  },
}
export const Error413Response = {
  content: {
    'application/json': {
      example: {
        action:
          'Check the request correctness and/or remove some measurements to reduce request size',
        cause: 'The request body exceeds the maximum size limit',
        code: 'E606413',
        correlationId: '4199533b-6290-41db-8d79-edf4f4019a74',
        status: 413,
        title: 'Payload Too Large',
      },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Too large request.',
  headers: {
    'X-Correlation-ID': { $ref: '#/components/headers/CorrelationID' },
    'X-Request-ID': { $ref: '#/components/headers/RequestID' },
  },
}
export const Error414Response = {
  content: {
    'application/json': {
      example: {
        action: 'Fix the URI (remove extra parameters?)',
        cause: 'URI Too Long',
        code: 'E606414',
        correlationId: '4199533b-6290-41db-8d79-edf4f4019a74',
        status: 414,
        title: 'URI Too Long',
      },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Too long URI.',
  headers: {
    'X-Correlation-ID': { $ref: '#/components/headers/CorrelationID' },
    'X-Request-ID': { $ref: '#/components/headers/RequestID' },
  },
}
export const Error415Response = {
  content: {
    'application/json': {
      example: {
        action:
          'Provide request body in application/json content type and/or correct Content-Type header',
        cause: 'Content-Type should be application/json.',
        code: 'E606415',
        correlationId: '4199533b-6290-41db-8d79-edf4f4019a74',
        status: 415,
        title: 'Unsupported Media Type',
      },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Invalid request content type.',
  headers: {
    'X-Correlation-ID': { $ref: '#/components/headers/CorrelationID' },
    'X-Request-ID': { $ref: '#/components/headers/RequestID' },
  },
}
export const Error500Response = {
  content: {
    'application/json': {
      example: {
        action:
          'System administrators have been notified about the problem. Please try again later.',
        cause: 'Something unexpected happened.',
        code: 'E606500',
        correlationId: '4199533b-6290-41db-8d79-edf4f4019a74',
        status: 500,
        title: 'Internal Server Error',
      },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'An unexpected server error has occurred, try again later.',
  headers: {
    'X-Correlation-ID': { $ref: '#/components/headers/CorrelationID' },
    'X-Request-ID': { $ref: '#/components/headers/RequestID' },
  },
}
export const Error503Response = {
  content: {
    'application/json': {
      example: {
        action: 'Please try again later',
        cause: 'The service is currently unavailable',
        code: 'E606503',
        correlationId: '4199533b-6290-41db-8d79-edf4f4019a74',
        status: 503,
        title: 'Service Unavailable',
      },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Service is unavailable, try again later.',
  headers: {
    'X-Correlation-ID': { $ref: '#/components/headers/CorrelationID' },
    'X-Request-ID': { $ref: '#/components/headers/RequestID' },
  },
}
export const SuccessLocateResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { location: PositionLocateSchema },
            { description: 'Object wrapper for the response to a location request.' },
          ),
        ),
      ),
    },
  },
  description:
    'Request processed successfully and a WGS-84 compliant geocoordinate location estimate was included in the response.',
  headers: {
    'X-Correlation-ID': { $ref: '#/components/headers/CorrelationID' },
    'X-Request-ID': { $ref: '#/components/headers/RequestID' },
  },
}
