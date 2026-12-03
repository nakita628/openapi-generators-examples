import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ApiHealthStatusSchema = z
  .object({
    status: z
      .string()
      .meta({ description: 'Health status of API', examples: ['OK'] })
      .exactOptional(),
  })
  .meta({ ref: 'ApiHealthStatus' })

export type ApiHealthStatus = z.infer<typeof ApiHealthStatusSchema>

export const ApiVersionSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({ description: 'Version of API', examples: ['2.0.3'] })
      .exactOptional(),
    serviceVersion: z
      .string()
      .meta({ description: 'Version of the Service', examples: ['2.0.20'] })
      .exactOptional(),
  })
  .meta({ ref: 'ApiVersion' })

export type ApiVersion = z.infer<typeof ApiVersionSchema>

export const AuthErrorSchema = z
  .object({
    error: z.string().meta({ description: 'Error message' }).exactOptional(),
    error_description: z
      .string()
      .meta({ description: 'Detailed information about the error' })
      .exactOptional(),
  })
  .meta({
    description: 'Error object reported in case of authentication or authorization errors.',
    examples: [{ error: 'Unauthorized', error_description: 'ApiKey invalid. ApiKey not found.' }],
  })
  .meta({ ref: 'AuthError' })

export type AuthError = z.infer<typeof AuthErrorSchema>

export const BaseLatSchema = z
  .number()
  .min(-90)
  .max(90)
  .meta({ description: 'Base station latitude', examples: [40.689249] })
  .meta({ ref: 'BaseLat' })

export type BaseLat = z.infer<typeof BaseLatSchema>

export const BaseLngSchema = z
  .number()
  .min(-180)
  .max(180)
  .meta({ description: 'Base station longitude', examples: [-74.0445] })
  .meta({ ref: 'BaseLng' })

export type BaseLng = z.infer<typeof BaseLngSchema>

export const BcchSchema = z
  .int()
  .min(0)
  .max(1023)
  .meta({
    description:
      'Broadcast Control Channel (BCCH, synonymous to ARFCN = Absolute Radio Frequency Channel)',
    examples: [82],
  })
  .meta({ ref: 'Bcch' })

export type Bcch = z.infer<typeof BcchSchema>

export const BsicSchema = z
  .int()
  .min(0)
  .max(63)
  .meta({
    description: 'Base Station Identity Code (BSIC, for instance, color code)',
    examples: [6],
  })
  .meta({ ref: 'Bsic' })

export type Bsic = z.infer<typeof BsicSchema>

export const BsidSchema = z
  .int()
  .min(0)
  .max(65535)
  .meta({ description: 'Base Station ID (CDMA BSID, BID)', examples: [8584] })
  .meta({ ref: 'Bsid' })

export type Bsid = z.infer<typeof BsidSchema>

export const ChannelSchema = z
  .int()
  .min(0)
  .max(2047)
  .meta({ description: 'CDMA channel frequency', examples: [1] })
  .meta({ ref: 'Channel' })

export type Channel = z.infer<typeof ChannelSchema>

export const PnOffsetSchema = z
  .int()
  .min(0)
  .max(511)
  .meta({
    description:
      'Pseudonoise offset. This field and CDMA channel frequency together allow for the locally unique identification of the cell.\n',
    examples: [357],
  })
  .meta({ ref: 'PnOffset' })

export type PnOffset = z.infer<typeof PnOffsetSchema>

export const CdmaLocalIdSchema = z
  .strictObject({ channel: ChannelSchema, pnOffset: PnOffsetSchema })
  .meta({
    description: 'Local identification parameters of CDMA serving cell',
    examples: [{ channel: 0, pnOffset: 247 }],
  })
  .meta({ ref: 'CdmaLocalId' })

export type CdmaLocalId = z.infer<typeof CdmaLocalIdSchema>

export const NidSchema = z
  .int()
  .min(0)
  .max(65535)
  .meta({ description: 'Network ID (NID)', examples: [10] })
  .meta({ ref: 'Nid' })

export type Nid = z.infer<typeof NidSchema>

export const PilotPowerSchema = z
  .int()
  .min(-142)
  .max(-49)
  .meta({
    description:
      'Pilot Power (dBm). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.\n',
    examples: [-99],
  })
  .meta({ ref: 'PilotPower' })

export type PilotPower = z.infer<typeof PilotPowerSchema>

export const CdmaNmrSchema = z
  .strictObject({
    bsid: BsidSchema.exactOptional(),
    channel: ChannelSchema,
    pilotPower: PilotPowerSchema.exactOptional(),
    pnOffset: PnOffsetSchema,
  })
  .meta({ description: 'CDMA Network measurement', examples: [{ channel: 0, pnOffset: 357 }] })
  .meta({ ref: 'CdmaNmr' })

export type CdmaNmr = z.infer<typeof CdmaNmrSchema>

export const CdmaNmrArraySchema = z
  .array(CdmaNmrSchema)
  .min(1)
  .max(32)
  .meta({
    description: 'CDMA Network measurements',
    examples: [
      [
        { channel: 0, pnOffset: 357 },
        { channel: 0, pnOffset: 366 },
      ],
    ],
  })
  .meta({ ref: 'CdmaNmrArray' })

export type CdmaNmrArray = z.infer<typeof CdmaNmrArraySchema>

export const RegistrationZoneSchema = z
  .int()
  .min(0)
  .max(4095)
  .meta({ description: 'CDMA Registration Zone (RZ)', examples: [1234] })
  .meta({ ref: 'RegistrationZone' })

export type RegistrationZone = z.infer<typeof RegistrationZoneSchema>

export const SidSchema = z
  .int()
  .min(1)
  .max(32767)
  .meta({ description: 'System ID (SID)', examples: [4162] })
  .meta({ ref: 'Sid' })

export type Sid = z.infer<typeof SidSchema>

export const CdmaSchema = z
  .strictObject({
    baseLat: BaseLatSchema.exactOptional(),
    baseLng: BaseLngSchema.exactOptional(),
    bsid: BsidSchema,
    localId: CdmaLocalIdSchema.exactOptional(),
    nid: NidSchema,
    nmr: CdmaNmrArraySchema.exactOptional(),
    pilotPower: PilotPowerSchema.exactOptional(),
    rz: RegistrationZoneSchema.exactOptional(),
    sid: SidSchema,
  })
  .meta({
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
  })
  .meta({ ref: 'Cdma' })

export type Cdma = z.infer<typeof CdmaSchema>

export const CellParamsSchema = z
  .int()
  .min(0)
  .max(127)
  .meta({ description: 'Cell Parameters ID (CDMA Spreading Code ID)', examples: [86] })
  .meta({ ref: 'CellParams' })

export type CellParams = z.infer<typeof CellParamsSchema>

export const ClientInfoSchema = z
  .strictObject({
    firmware: z
      .string()
      .min(1)
      .max(150)
      .meta({ description: 'Device firmware version information', examples: ['G506FXX453J1'] })
      .exactOptional(),
    manufacturer: z
      .string()
      .min(2)
      .max(50)
      .meta({ description: 'Manufacturer of the device (hardware)', examples: ['Lemon'] }),
    model: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'Model of the device (hardware)', examples: ['Flagship X1'] }),
    name: z
      .string()
      .min(3)
      .max(50)
      .meta({
        description: 'Name of the client software accessing the HERE API',
        examples: ['FinderApp'],
      }),
    platform: z
      .string()
      .min(3)
      .max(50)
      .meta({
        description:
          'Software platform information of the device, for example operating system name and version.',
        examples: ['Android 7.0'],
      })
      .exactOptional(),
    version: z
      .string()
      .min(3)
      .max(13)
      .meta({
        description:
          'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
        examples: ['2.0.31'],
      }),
  })
  .meta({
    description: 'Information about the client',
    examples: [
      { manufacturer: 'Lemon', model: 'Flagship X1', name: 'FinderApp', version: '2.0.31' },
    ],
  })
  .meta({ ref: 'ClientInfo' })

export type ClientInfo = z.infer<typeof ClientInfoSchema>

export const EarfcnSchema = z
  .int()
  .min(0)
  .max(262143)
  .meta({ description: 'Evolved Absolute Radio Frequency Channel (E-ARFCN)', examples: [6300] })
  .meta({ ref: 'Earfcn' })

export type Earfcn = z.infer<typeof EarfcnSchema>

export const ErrorDetailSchema = z
  .object({
    message: z
      .string()
      .meta({ description: 'Localize message', examples: ['Size must be between 3 and 64'] })
      .exactOptional(),
    messagePlaceholders: z.any().exactOptional(),
    messageTemplate: z
      .string()
      .meta({ examples: ['validation.constraint.between'] })
      .exactOptional(),
    source: z
      .string()
      .meta({
        description: 'Source of the error, using JSONPath',
        examples: ['$.data.attributes[0].size'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Title for the detail', examples: ['Invalid size value'] })
      .exactOptional(),
  })
  .meta({ description: 'Detail about an error' })
  .meta({ ref: 'ErrorDetail' })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    action: z.string().meta({ description: 'Actionable instructions for the user' }),
    cause: z
      .string()
      .meta({
        description: 'Reason for the error',
        examples: ['The input data in question does not meet validation rules'],
      }),
    code: z.string().meta({ description: 'Error code', examples: ['E606101'] }),
    correlationId: z
      .uuid()
      .meta({
        description: 'Copy from X-Correlation-ID header for logging',
        examples: ['4199533b-6290-41db-8d79-edf4f4019a74'],
      }),
    details: z.array(ErrorDetailSchema).exactOptional(),
    status: z.number().meta({ description: 'Equals HTTP status code', examples: [400] }),
    title: z
      .string()
      .meta({ description: 'Localized error string', examples: ['Input data failed validation'] }),
  })
  .meta({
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
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const EutranCidSchema = z
  .int()
  .min(0)
  .max(268435455)
  .meta({
    description:
      'E-UTRA Cell Identifier (UC-Id), 28 bits (20 bits eNodeB and 8 bits Cell ID). MCC + MNC + CID uniquely identifies the LTE cell, TAC is optional.\n',
    examples: [2898945],
  })
  .meta({ ref: 'EutranCid' })

export type EutranCid = z.infer<typeof EutranCidSchema>

export const EutranCidNmrSchema = z
  .int()
  .min(0)
  .max(268435455)
  .meta({
    description: 'E-UTRA Cell Identifier (UC-Id), 28 bits (20 bits eNodeB and 8 bits Cell ID).',
    examples: [2898945],
  })
  .meta({ ref: 'EutranCidNmr' })

export type EutranCidNmr = z.infer<typeof EutranCidNmrSchema>

export const GeranCidSchema = z
  .int()
  .min(0)
  .max(65535)
  .meta({ description: 'Cell identifier (GERAN CID)', examples: [16503] })
  .meta({ ref: 'GeranCid' })

export type GeranCid = z.infer<typeof GeranCidSchema>

export const LacSchema = z
  .int()
  .min(1)
  .max(65535)
  .meta({
    description: 'Location Area Code (LAC). Note, value 65534 is invalid.',
    examples: [5126],
  })
  .meta({ ref: 'Lac' })

export type Lac = z.infer<typeof LacSchema>

export const GsmLocalIdSchema = z
  .strictObject({ bcch: BcchSchema, bsic: BsicSchema })
  .meta({
    description: 'Local identification parameters of GSM serving cell',
    examples: [{ bcch: 80, bsic: 5 }],
  })
  .meta({ ref: 'GsmLocalId' })

export type GsmLocalId = z.infer<typeof GsmLocalIdSchema>

export const MccSchema = z
  .int()
  .min(200)
  .max(999)
  .meta({
    description:
      'Mobile Country Code (MCC). Note: 0xx is for test networks, 1xx and 8xx are not used\n',
    examples: [262],
  })
  .meta({ ref: 'Mcc' })

export type Mcc = z.infer<typeof MccSchema>

export const MncSchema = z
  .int()
  .min(0)
  .max(999)
  .meta({ description: 'Mobile Network Code (MNC).', examples: [2] })
  .meta({ ref: 'Mnc' })

export type Mnc = z.infer<typeof MncSchema>

export const GsmNmrGlobalIdSchema = z
  .strictObject({ cid: GeranCidSchema, lac: LacSchema })
  .meta({
    description:
      'The `lac` and `cid` parameters of global ID for GSM neighbor measurement. They should be from the same PLMN (MCC+MNC) as the serving cell.\n',
  })
  .meta({ ref: 'GsmNmrGlobalId' })

export type GsmNmrGlobalId = z.infer<typeof GsmNmrGlobalIdSchema>

export const RxLevelSchema = z
  .int()
  .min(-110)
  .max(-25)
  .meta({
    description:
      'Received Signal power (dBm). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.\n',
    examples: [-77],
  })
  .meta({ ref: 'RxLevel' })

export type RxLevel = z.infer<typeof RxLevelSchema>

export const GsmNmrSchema = z
  .strictObject({
    bcch: BcchSchema,
    bsic: BsicSchema,
    globalIdentity: GsmNmrGlobalIdSchema.exactOptional(),
    rxLevel: RxLevelSchema.exactOptional(),
  })
  .meta({ description: 'GSM Network measurements.\n', examples: [{ bcch: 82, bsic: 6 }] })
  .meta({ ref: 'GsmNmr' })

export type GsmNmr = z.infer<typeof GsmNmrSchema>

export const GsmNmrArraySchema = z
  .array(GsmNmrSchema)
  .min(1)
  .max(32)
  .meta({ description: 'GSM Network measurements', examples: [[{ bcch: 82, bsic: 6 }]] })
  .meta({ ref: 'GsmNmrArray' })

export type GsmNmrArray = z.infer<typeof GsmNmrArraySchema>

export const GsmTimingAdvanceSchema = z
  .int()
  .min(0)
  .max(63)
  .meta({
    description:
      'Timing advance (TA). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
    examples: [3],
  })
  .meta({ ref: 'GsmTimingAdvance' })

export type GsmTimingAdvance = z.infer<typeof GsmTimingAdvanceSchema>

export const GsmSchema = z
  .strictObject({
    cid: GeranCidSchema,
    lac: LacSchema,
    localId: GsmLocalIdSchema.exactOptional(),
    mcc: MccSchema,
    mnc: MncSchema,
    nmr: GsmNmrArraySchema.exactOptional(),
    rxLevel: RxLevelSchema.exactOptional(),
    ta: GsmTimingAdvanceSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Gsm' })

export type Gsm = z.infer<typeof GsmSchema>

export const LatitudeSchema = z
  .number()
  .min(-90)
  .max(90)
  .meta({
    description: 'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
    examples: [61.4706194],
  })
  .meta({ ref: 'Latitude' })

export type Latitude = z.infer<typeof LatitudeSchema>

export const PciSchema = z
  .int()
  .min(0)
  .max(503)
  .meta({ description: 'Physical Cell Identity (PCI)', examples: [237] })
  .meta({ ref: 'Pci' })

export type Pci = z.infer<typeof PciSchema>

export const LteLocalIdSchema = z
  .strictObject({ earfcn: EarfcnSchema, pci: PciSchema })
  .meta({
    description: 'Local identification parameters of LTE serving cell',
    examples: [{ earfcn: 6300, pci: 123 }],
  })
  .meta({ ref: 'LteLocalId' })

export type LteLocalId = z.infer<typeof LteLocalIdSchema>

export const RsrpSchema = z
  .int()
  .min(-140)
  .max(-44)
  .meta({
    description:
      'Reference Signal Received Power (RSRP) in dBm. Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.\n',
    examples: [-95],
  })
  .meta({ ref: 'Rsrp' })

export type Rsrp = z.infer<typeof RsrpSchema>

export const RsrqSchema = z
  .number()
  .min(-19.5)
  .max(-3)
  .meta({
    description:
      'Reference Signal Received Quality (RSRQ) in dBm. Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.\n',
    examples: [-12],
  })
  .meta({ ref: 'Rsrq' })

export type Rsrq = z.infer<typeof RsrqSchema>

export const LteNmrSchema = z
  .strictObject({
    cid: EutranCidSchema.exactOptional(),
    earfcn: EarfcnSchema,
    pci: PciSchema,
    rsrp: RsrpSchema.exactOptional(),
    rsrq: RsrqSchema.exactOptional(),
  })
  .meta({
    description: 'LTE Network measurement',
    examples: [{ earfcn: 6300, pci: 237, rsrp: -95, rsrq: -12 }],
  })
  .meta({ ref: 'LteNmr' })

export type LteNmr = z.infer<typeof LteNmrSchema>

export const LteNmrArraySchema = z
  .array(LteNmrSchema)
  .min(1)
  .max(32)
  .meta({
    description: 'LTE Network measurements',
    examples: [
      [
        { earfcn: 6300, pci: 237 },
        { earfcn: 6300, pci: 442 },
      ],
    ],
  })
  .meta({ ref: 'LteNmrArray' })

export type LteNmrArray = z.infer<typeof LteNmrArraySchema>

export const LteTimingAdvanceSchema = z
  .int()
  .min(0)
  .max(1282)
  .meta({
    description:
      'Timing Advance. Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see 3GPP TS 36.213 and 36.211.\n',
    examples: [40],
  })
  .meta({ ref: 'LteTimingAdvance' })

export type LteTimingAdvance = z.infer<typeof LteTimingAdvanceSchema>

export const TacSchema = z
  .int()
  .min(0)
  .max(65535)
  .meta({ description: 'Tracking Area Code (TAC)', examples: [1] })
  .meta({ ref: 'Tac' })

export type Tac = z.infer<typeof TacSchema>

export const LteSchema = z
  .strictObject({
    cid: EutranCidSchema,
    localId: LteLocalIdSchema.exactOptional(),
    mcc: MccSchema,
    mnc: MncSchema,
    nmr: LteNmrArraySchema.exactOptional(),
    rsrp: RsrpSchema.exactOptional(),
    rsrq: RsrqSchema.exactOptional(),
    ta: LteTimingAdvanceSchema.exactOptional(),
    tac: TacSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Lte' })

export type Lte = z.infer<typeof LteSchema>

export const UtranCidSchema = z
  .int()
  .min(0)
  .max(268435455)
  .meta({
    description:
      'UTRAN Cell Identifier (UC-Id), 28 bits (12 bits RNC and 16 bits Cell ID). MCC + MNC + CID uniquely identifies the WCDMA cell, LAC is optional.\n',
    examples: [14674663],
  })
  .meta({ ref: 'UtranCid' })

export type UtranCid = z.infer<typeof UtranCidSchema>

export const UarfcnSchema = z
  .int()
  .min(0)
  .max(16383)
  .meta({ description: 'UTRAN Absolute Radio Frequency (U-ARFCN)', examples: [10100] })
  .meta({ ref: 'Uarfcn' })

export type Uarfcn = z.infer<typeof UarfcnSchema>

export const TdscdmaLocalIdSchema = z
  .strictObject({ cellParams: CellParamsSchema, uarfcn: UarfcnSchema })
  .meta({
    description: 'Local identification parameters of TD-SCDMA serving cell',
    examples: [{ cellParams: 56, uarfcn: 10101 }],
  })
  .meta({ ref: 'TdscdmaLocalId' })

export type TdscdmaLocalId = z.infer<typeof TdscdmaLocalIdSchema>

export const PathlossSchema = z
  .int()
  .min(46)
  .max(158)
  .meta({ description: 'UTRAN pathloss (dBm)', examples: [80] })
  .meta({ ref: 'Pathloss' })

export type Pathloss = z.infer<typeof PathlossSchema>

export const RscpSchema = z
  .int()
  .min(-120)
  .max(-25)
  .meta({
    description:
      'Received Signal Code Power (RSCP) in dBm. Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.\n',
    examples: [-50],
  })
  .meta({ ref: 'Rscp' })

export type Rscp = z.infer<typeof RscpSchema>

export const TdscdmaNmrSchema = z
  .strictObject({
    cellParams: CellParamsSchema,
    cid: UtranCidSchema.exactOptional(),
    pathloss: PathlossSchema.exactOptional(),
    rscp: RscpSchema.exactOptional(),
    uarfcn: UarfcnSchema,
  })
  .meta({
    description: 'TD-SCDMA Network measurement',
    examples: [{ cellParams: 86, pathloss: 80, rcsp: -50, uarfcn: 10100 }],
  })
  .meta({ ref: 'TdscdmaNmr' })

export type TdscdmaNmr = z.infer<typeof TdscdmaNmrSchema>

export const TdscdmaNmrArraySchema = z
  .array(TdscdmaNmrSchema)
  .min(1)
  .max(32)
  .meta({
    description: 'TD-SCDMA Network measurements. Maximum of 8 distinct uarfcn frequencies.',
    examples: [
      [
        { cellParams: 86, uarfcn: 10100 },
        { cellParams: 14, uarfcn: 10121 },
      ],
    ],
  })
  .meta({ ref: 'TdscdmaNmrArray' })

export type TdscdmaNmrArray = z.infer<typeof TdscdmaNmrArraySchema>

export const TdscdmaTimingAdvanceSchema = z
  .int()
  .min(0)
  .max(1530)
  .meta({
    description:
      'Timing advance (TA). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.\n',
    examples: [20],
  })
  .meta({ ref: 'TdscdmaTimingAdvance' })

export type TdscdmaTimingAdvance = z.infer<typeof TdscdmaTimingAdvanceSchema>

export const TdscdmaSchema = z
  .strictObject({
    cid: UtranCidSchema,
    lac: LacSchema.exactOptional(),
    localId: TdscdmaLocalIdSchema.exactOptional(),
    mcc: MccSchema,
    mnc: MncSchema,
    nmr: TdscdmaNmrArraySchema.exactOptional(),
    pathloss: PathlossSchema.exactOptional(),
    rscp: RscpSchema.exactOptional(),
    ta: TdscdmaTimingAdvanceSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Tdscdma' })

export type Tdscdma = z.infer<typeof TdscdmaSchema>

export const PscSchema = z
  .int()
  .min(0)
  .max(511)
  .meta({
    description: 'Primary Scrambling Code (PSC, Primary CPICH, Primary Control Pilot Channel).',
    examples: [149],
  })
  .meta({ ref: 'Psc' })

export type Psc = z.infer<typeof PscSchema>

export const UarfcndlSchema = z
  .int()
  .min(0)
  .max(16383)
  .meta({ description: 'UTRAN Absolute Radio Frequency Downlink (UARFCN-DL)', examples: [10786] })
  .meta({ ref: 'Uarfcndl' })

export type Uarfcndl = z.infer<typeof UarfcndlSchema>

export const WcdmaLocalIdSchema = z
  .strictObject({ psc: PscSchema, uarfcndl: UarfcndlSchema })
  .meta({
    description: 'Local identification parameters of WCDMA serving cell',
    examples: [{ psc: 140, uarfcndl: 10780 }],
  })
  .meta({ ref: 'WcdmaLocalId' })

export type WcdmaLocalId = z.infer<typeof WcdmaLocalIdSchema>

export const WcdmaNmrSchema = z
  .strictObject({
    cid: UtranCidSchema.exactOptional(),
    pathloss: PathlossSchema.exactOptional(),
    psc: PscSchema,
    rscp: RscpSchema.exactOptional(),
    uarfcndl: UarfcndlSchema,
  })
  .meta({
    description: 'WCDMA Network measurement',
    examples: [{ pathloss: 80, psc: 149, rcsp: -50, uarfcndl: 10786 }],
  })
  .meta({ ref: 'WcdmaNmr' })

export type WcdmaNmr = z.infer<typeof WcdmaNmrSchema>

export const WcdmaNmrArraySchema = z
  .array(WcdmaNmrSchema)
  .min(1)
  .max(32)
  .meta({
    description: 'WCDMA Network measurements. Maximum of 8 distinct uarfcndl frequencies.',
    examples: [
      [
        { psc: 149, uarfcndl: 10786 },
        { psc: 211, uarfcndl: 10762 },
      ],
    ],
  })
  .meta({ ref: 'WcdmaNmrArray' })

export type WcdmaNmrArray = z.infer<typeof WcdmaNmrArraySchema>

export const WcdmaSchema = z
  .strictObject({
    cid: UtranCidSchema,
    lac: LacSchema.exactOptional(),
    localId: WcdmaLocalIdSchema.exactOptional(),
    mcc: MccSchema,
    mnc: MncSchema,
    nmr: WcdmaNmrArraySchema.exactOptional(),
    pathloss: PathlossSchema.exactOptional(),
    rscp: RscpSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Wcdma' })

export type Wcdma = z.infer<typeof WcdmaSchema>

export const RssSchema = z
  .int()
  .min(-128)
  .max(0)
  .meta({ description: 'Received signal level (dBm) at the terminal', examples: [-76] })
  .meta({ ref: 'Rss' })

export type Rss = z.infer<typeof RssSchema>

export const WlanLocateSchema = z
  .strictObject({
    mac: z
      .string()
      .regex(/^((([0-9a-fA-F]{2}:){5})|(([0-9a-fA-F]{2}-){5}))[0-9a-fA-F]{2}$/)
      .meta({
        description:
          'The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix "_nomap", the AP should not be used for positioning.\n',
        examples: ['A0-E4-53-20-66-AD'],
      }),
    rss: RssSchema.exactOptional(),
  })
  .meta({ description: 'WLAN measurement', examples: [{ mac: '8C-1A-BF-20-66-AD' }] })
  .meta({ ref: 'WlanLocate' })

export type WlanLocate = z.infer<typeof WlanLocateSchema>

export const LocateSchema = z
  .strictObject({
    cdma: z
      .array(CdmaSchema)
      .min(1)
      .max(16)
      .meta({ description: 'CDMA cells (CDMA2000)' })
      .exactOptional(),
    client: ClientInfoSchema.exactOptional(),
    gsm: z
      .array(GsmSchema)
      .min(1)
      .max(16)
      .meta({ description: 'GSM cells (GERAN)' })
      .exactOptional(),
    lte: z
      .array(LteSchema)
      .min(1)
      .max(16)
      .meta({ description: 'LTE cells (E-UTRA, 4G)' })
      .exactOptional(),
    tdscdma: z
      .array(TdscdmaSchema)
      .min(1)
      .max(16)
      .meta({ description: 'TD-SCDMA cells (UTRA-TDD, 3G UMTS TDD)' })
      .exactOptional(),
    wcdma: z
      .array(WcdmaSchema)
      .min(1)
      .max(16)
      .meta({ description: 'WCDMA cells (UTRA-FDD, 3G UMTS)' })
      .exactOptional(),
    wlan: z
      .array(WlanLocateSchema)
      .min(1)
      .max(256)
      .meta({
        description:
          'WLAN access positions. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell. Alternatively, you can allow fallbacks to less accurate single WLAN AP location estimates by using the setting `fallback=singleWifi`.\n',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Locate' })

export type Locate = z.infer<typeof LocateSchema>

export const LongitudeSchema = z
  .number()
  .min(-180)
  .max(180)
  .meta({
    description: 'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
    examples: [23.72265816],
  })
  .meta({ ref: 'Longitude' })

export type Longitude = z.infer<typeof LongitudeSchema>

export const PositionLocateSchema = z
  .object({
    accuracy: z
      .number()
      .min(1)
      .meta({
        description:
          'Uncertainty circle radius in meters (degree of confidence according to the `confidence` parameter).',
        examples: [829],
      }),
    alt: z
      .number()
      .meta({
        description:
          'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
        examples: [142],
      })
      .exactOptional(),
    altAccuracy: z
      .number()
      .min(1)
      .meta({
        description:
          'Uncertainty of the altitude estimate in meters (degree of confidence according to the `confidence` parameter). This field superceeds old `altaccuracy`.\n',
        examples: [20],
      })
      .exactOptional(),
    lat: LatitudeSchema,
    lng: LongitudeSchema,
  })
  .meta({
    description: 'Object containing information on a location where a measurement was taken.',
    examples: [{ accuracy: 829, alt: 142, altAccuracy: 20, lat: 61.4706194, lng: 23.72265816 }],
  })
  .meta({ ref: 'PositionLocate' })

export type PositionLocate = z.infer<typeof PositionLocateSchema>

export const UtranCidNmrSchema = z
  .int()
  .min(0)
  .max(268435455)
  .meta({
    description: 'UTRAN Cell Identifier (UC-Id), 28 bits (12 bits RNC and 16 bits Cell ID).',
    examples: [14674662],
  })
  .meta({ ref: 'UtranCidNmr' })

export type UtranCidNmr = z.infer<typeof UtranCidNmrSchema>

export const ConfidenceParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(50).max(99),
    )
    .default(68),
)
export const ContentEncodingParamsSchema = resolver(z.literal('gzip'))
export const CorrelationIDParamsSchema = resolver(z.uuid())
export const DesiredParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.literal('altitude')),
    ),
  ),
)
export const FallbackParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.enum(['any', 'area', 'singleWifi'])),
    ),
  ),
)
export const RequestIDParamsSchema = resolver(z.string())
export const RequiredParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.literal('altitude')),
    ),
  ),
)

export const CorrelationIDHeaderSchema = resolver(z.uuid())
export const RequestIDHeaderSchema = resolver(z.string())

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
      schema: resolver(ErrorSchema),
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
      schema: resolver(AuthErrorSchema),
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
      schema: resolver(AuthErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
        z
          .object({ location: PositionLocateSchema })
          .meta({ description: 'Object wrapper for the response to a location request.' }),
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
