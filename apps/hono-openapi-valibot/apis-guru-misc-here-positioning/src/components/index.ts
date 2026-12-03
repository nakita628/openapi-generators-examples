import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ApiHealthStatusSchema = v.pipe(
  v.partial(
    v.object({
      status: v.pipe(
        v.string(),
        v.description('Health status of API'),
        v.metadata({ examples: ['OK'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ApiHealthStatus' }),
)

export type ApiHealthStatus = v.InferOutput<typeof ApiHealthStatusSchema>

export const ApiVersionSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(
        v.string(),
        v.description('Version of API'),
        v.metadata({ examples: ['2.0.3'] }),
      ),
      serviceVersion: v.pipe(
        v.string(),
        v.description('Version of the Service'),
        v.metadata({ examples: ['2.0.20'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ApiVersion' }),
)

export type ApiVersion = v.InferOutput<typeof ApiVersionSchema>

export const AuthErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(v.string(), v.description('Error message')),
        error_description: v.pipe(
          v.string(),
          v.description('Detailed information about the error'),
        ),
      }),
    ),
    v.description('Error object reported in case of authentication or authorization errors.'),
    v.metadata({
      examples: [{ error: 'Unauthorized', error_description: 'ApiKey invalid. ApiKey not found.' }],
    }),
  ),
  v.metadata({ ref: 'AuthError' }),
)

export type AuthError = v.InferOutput<typeof AuthErrorSchema>

export const BaseLatSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
    v.description('Base station latitude'),
    v.metadata({ examples: [40.689249] }),
  ),
  v.metadata({ ref: 'BaseLat' }),
)

export type BaseLat = v.InferOutput<typeof BaseLatSchema>

export const BaseLngSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
    v.description('Base station longitude'),
    v.metadata({ examples: [-74.0445] }),
  ),
  v.metadata({ ref: 'BaseLng' }),
)

export type BaseLng = v.InferOutput<typeof BaseLngSchema>

export const BcchSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1023)),
    v.description(
      'Broadcast Control Channel (BCCH, synonymous to ARFCN = Absolute Radio Frequency Channel)',
    ),
    v.metadata({ examples: [82] }),
  ),
  v.metadata({ ref: 'Bcch' }),
)

export type Bcch = v.InferOutput<typeof BcchSchema>

export const BsicSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(63)),
    v.description('Base Station Identity Code (BSIC, for instance, color code)'),
    v.metadata({ examples: [6] }),
  ),
  v.metadata({ ref: 'Bsic' }),
)

export type Bsic = v.InferOutput<typeof BsicSchema>

export const BsidSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
    v.description('Base Station ID (CDMA BSID, BID)'),
    v.metadata({ examples: [8584] }),
  ),
  v.metadata({ ref: 'Bsid' }),
)

export type Bsid = v.InferOutput<typeof BsidSchema>

export const ChannelSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2047)),
    v.description('CDMA channel frequency'),
    v.metadata({ examples: [1] }),
  ),
  v.metadata({ ref: 'Channel' }),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const PnOffsetSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(511)),
    v.description(
      'Pseudonoise offset. This field and CDMA channel frequency together allow for the locally unique identification of the cell.\n',
    ),
    v.metadata({ examples: [357] }),
  ),
  v.metadata({ ref: 'PnOffset' }),
)

export type PnOffset = v.InferOutput<typeof PnOffsetSchema>

export const CdmaLocalIdSchema = v.pipe(
  v.pipe(
    v.strictObject({ channel: ChannelSchema, pnOffset: PnOffsetSchema }),
    v.description('Local identification parameters of CDMA serving cell'),
    v.metadata({ examples: [{ channel: 0, pnOffset: 247 }] }),
  ),
  v.metadata({ ref: 'CdmaLocalId' }),
)

export type CdmaLocalId = v.InferOutput<typeof CdmaLocalIdSchema>

export const NidSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
    v.description('Network ID (NID)'),
    v.metadata({ examples: [10] }),
  ),
  v.metadata({ ref: 'Nid' }),
)

export type Nid = v.InferOutput<typeof NidSchema>

export const PilotPowerSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-142), v.maxValue(-49)),
    v.description(
      'Pilot Power (dBm). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.\n',
    ),
    v.metadata({ examples: [-99] }),
  ),
  v.metadata({ ref: 'PilotPower' }),
)

export type PilotPower = v.InferOutput<typeof PilotPowerSchema>

export const CdmaNmrSchema = v.pipe(
  v.pipe(
    v.strictObject({
      bsid: v.optional(BsidSchema),
      channel: ChannelSchema,
      pilotPower: v.optional(PilotPowerSchema),
      pnOffset: PnOffsetSchema,
    }),
    v.description('CDMA Network measurement'),
    v.metadata({ examples: [{ channel: 0, pnOffset: 357 }] }),
  ),
  v.metadata({ ref: 'CdmaNmr' }),
)

export type CdmaNmr = v.InferOutput<typeof CdmaNmrSchema>

export const CdmaNmrArraySchema = v.pipe(
  v.pipe(
    v.pipe(v.array(CdmaNmrSchema), v.minLength(1), v.maxLength(32)),
    v.description('CDMA Network measurements'),
    v.metadata({
      examples: [
        [
          { channel: 0, pnOffset: 357 },
          { channel: 0, pnOffset: 366 },
        ],
      ],
    }),
  ),
  v.metadata({ ref: 'CdmaNmrArray' }),
)

export type CdmaNmrArray = v.InferOutput<typeof CdmaNmrArraySchema>

export const RegistrationZoneSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4095)),
    v.description('CDMA Registration Zone (RZ)'),
    v.metadata({ examples: [1234] }),
  ),
  v.metadata({ ref: 'RegistrationZone' }),
)

export type RegistrationZone = v.InferOutput<typeof RegistrationZoneSchema>

export const SidSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767)),
    v.description('System ID (SID)'),
    v.metadata({ examples: [4162] }),
  ),
  v.metadata({ ref: 'Sid' }),
)

export type Sid = v.InferOutput<typeof SidSchema>

export const CdmaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      baseLat: v.optional(BaseLatSchema),
      baseLng: v.optional(BaseLngSchema),
      bsid: BsidSchema,
      localId: v.optional(CdmaLocalIdSchema),
      nid: NidSchema,
      nmr: v.optional(CdmaNmrArraySchema),
      pilotPower: v.optional(PilotPowerSchema),
      rz: v.optional(RegistrationZoneSchema),
      sid: SidSchema,
    }),
    v.description('CDMA measurement'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Cdma' }),
)

export type Cdma = v.InferOutput<typeof CdmaSchema>

export const CellParamsSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(127)),
    v.description('Cell Parameters ID (CDMA Spreading Code ID)'),
    v.metadata({ examples: [86] }),
  ),
  v.metadata({ ref: 'CellParams' }),
)

export type CellParams = v.InferOutput<typeof CellParamsSchema>

export const ClientInfoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      firmware: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
          v.description('Device firmware version information'),
          v.metadata({ examples: ['G506FXX453J1'] }),
        ),
      ),
      manufacturer: v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
        v.description('Manufacturer of the device (hardware)'),
        v.metadata({ examples: ['Lemon'] }),
      ),
      model: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('Model of the device (hardware)'),
        v.metadata({ examples: ['Flagship X1'] }),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
        v.description('Name of the client software accessing the HERE API'),
        v.metadata({ examples: ['FinderApp'] }),
      ),
      platform: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
          v.description(
            'Software platform information of the device, for example operating system name and version.',
          ),
          v.metadata({ examples: ['Android 7.0'] }),
        ),
      ),
      version: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(13)),
        v.description(
          'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
        ),
        v.metadata({ examples: ['2.0.31'] }),
      ),
    }),
    v.description('Information about the client'),
    v.metadata({
      examples: [
        { manufacturer: 'Lemon', model: 'Flagship X1', name: 'FinderApp', version: '2.0.31' },
      ],
    }),
  ),
  v.metadata({ ref: 'ClientInfo' }),
)

export type ClientInfo = v.InferOutput<typeof ClientInfoSchema>

export const EarfcnSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(262143)),
    v.description('Evolved Absolute Radio Frequency Channel (E-ARFCN)'),
    v.metadata({ examples: [6300] }),
  ),
  v.metadata({ ref: 'Earfcn' }),
)

export type Earfcn = v.InferOutput<typeof EarfcnSchema>

export const ErrorDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        message: v.pipe(
          v.string(),
          v.description('Localize message'),
          v.metadata({ examples: ['Size must be between 3 and 64'] }),
        ),
        messagePlaceholders: v.any(),
        messageTemplate: v.pipe(
          v.string(),
          v.metadata({ examples: ['validation.constraint.between'] }),
        ),
        source: v.pipe(
          v.string(),
          v.description('Source of the error, using JSONPath'),
          v.metadata({ examples: ['$.data.attributes[0].size'] }),
        ),
        title: v.pipe(
          v.string(),
          v.description('Title for the detail'),
          v.metadata({ examples: ['Invalid size value'] }),
        ),
      }),
    ),
    v.description('Detail about an error'),
  ),
  v.metadata({ ref: 'ErrorDetail' }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(v.string(), v.description('Actionable instructions for the user')),
      cause: v.pipe(
        v.string(),
        v.description('Reason for the error'),
        v.metadata({ examples: ['The input data in question does not meet validation rules'] }),
      ),
      code: v.pipe(v.string(), v.description('Error code'), v.metadata({ examples: ['E606101'] })),
      correlationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Copy from X-Correlation-ID header for logging'),
        v.metadata({ examples: ['4199533b-6290-41db-8d79-edf4f4019a74'] }),
      ),
      details: v.optional(v.array(ErrorDetailSchema)),
      status: v.pipe(
        v.number(),
        v.description('Equals HTTP status code'),
        v.metadata({ examples: [400] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('Localized error string'),
        v.metadata({ examples: ['Input data failed validation'] }),
      ),
    }),
    v.description('Object wrapper for the error response to a request.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const EutranCidSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(268435455)),
    v.description(
      'E-UTRA Cell Identifier (UC-Id), 28 bits (20 bits eNodeB and 8 bits Cell ID). MCC + MNC + CID uniquely identifies the LTE cell, TAC is optional.\n',
    ),
    v.metadata({ examples: [2898945] }),
  ),
  v.metadata({ ref: 'EutranCid' }),
)

export type EutranCid = v.InferOutput<typeof EutranCidSchema>

export const EutranCidNmrSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(268435455)),
    v.description('E-UTRA Cell Identifier (UC-Id), 28 bits (20 bits eNodeB and 8 bits Cell ID).'),
    v.metadata({ examples: [2898945] }),
  ),
  v.metadata({ ref: 'EutranCidNmr' }),
)

export type EutranCidNmr = v.InferOutput<typeof EutranCidNmrSchema>

export const GeranCidSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
    v.description('Cell identifier (GERAN CID)'),
    v.metadata({ examples: [16503] }),
  ),
  v.metadata({ ref: 'GeranCid' }),
)

export type GeranCid = v.InferOutput<typeof GeranCidSchema>

export const LacSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
    v.description('Location Area Code (LAC). Note, value 65534 is invalid.'),
    v.metadata({ examples: [5126] }),
    v.check((input) => !v.safeParse(v.any(), input).success),
  ),
  v.metadata({ ref: 'Lac' }),
)

export type Lac = v.InferOutput<typeof LacSchema>

export const GsmLocalIdSchema = v.pipe(
  v.pipe(
    v.strictObject({ bcch: BcchSchema, bsic: BsicSchema }),
    v.description('Local identification parameters of GSM serving cell'),
    v.metadata({ examples: [{ bcch: 80, bsic: 5 }] }),
  ),
  v.metadata({ ref: 'GsmLocalId' }),
)

export type GsmLocalId = v.InferOutput<typeof GsmLocalIdSchema>

export const MccSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(999)),
    v.description(
      'Mobile Country Code (MCC). Note: 0xx is for test networks, 1xx and 8xx are not used\n',
    ),
    v.metadata({ examples: [262] }),
    v.check((input) => !v.safeParse(v.any(), input).success),
  ),
  v.metadata({ ref: 'Mcc' }),
)

export type Mcc = v.InferOutput<typeof MccSchema>

export const MncSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
    v.description('Mobile Network Code (MNC).'),
    v.metadata({ examples: [2] }),
  ),
  v.metadata({ ref: 'Mnc' }),
)

export type Mnc = v.InferOutput<typeof MncSchema>

export const GsmNmrGlobalIdSchema = v.pipe(
  v.pipe(
    v.strictObject({ cid: GeranCidSchema, lac: LacSchema }),
    v.description(
      'The `lac` and `cid` parameters of global ID for GSM neighbor measurement. They should be from the same PLMN (MCC+MNC) as the serving cell.\n',
    ),
  ),
  v.metadata({ ref: 'GsmNmrGlobalId' }),
)

export type GsmNmrGlobalId = v.InferOutput<typeof GsmNmrGlobalIdSchema>

export const RxLevelSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-110), v.maxValue(-25)),
    v.description(
      'Received Signal power (dBm). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.\n',
    ),
    v.metadata({ examples: [-77] }),
  ),
  v.metadata({ ref: 'RxLevel' }),
)

export type RxLevel = v.InferOutput<typeof RxLevelSchema>

export const GsmNmrSchema = v.pipe(
  v.pipe(
    v.strictObject({
      bcch: BcchSchema,
      bsic: BsicSchema,
      globalIdentity: v.optional(GsmNmrGlobalIdSchema),
      rxLevel: v.optional(RxLevelSchema),
    }),
    v.description('GSM Network measurements.\n'),
    v.metadata({ examples: [{ bcch: 82, bsic: 6 }] }),
  ),
  v.metadata({ ref: 'GsmNmr' }),
)

export type GsmNmr = v.InferOutput<typeof GsmNmrSchema>

export const GsmNmrArraySchema = v.pipe(
  v.pipe(
    v.pipe(v.array(GsmNmrSchema), v.minLength(1), v.maxLength(32)),
    v.description('GSM Network measurements'),
    v.metadata({ examples: [[{ bcch: 82, bsic: 6 }]] }),
  ),
  v.metadata({ ref: 'GsmNmrArray' }),
)

export type GsmNmrArray = v.InferOutput<typeof GsmNmrArraySchema>

export const GsmTimingAdvanceSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(63)),
    v.description(
      'Timing advance (TA). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
    ),
    v.metadata({ examples: [3] }),
  ),
  v.metadata({ ref: 'GsmTimingAdvance' }),
)

export type GsmTimingAdvance = v.InferOutput<typeof GsmTimingAdvanceSchema>

export const GsmSchema = v.pipe(
  v.pipe(
    v.strictObject({
      cid: GeranCidSchema,
      lac: LacSchema,
      localId: v.optional(GsmLocalIdSchema),
      mcc: MccSchema,
      mnc: MncSchema,
      nmr: v.optional(GsmNmrArraySchema),
      rxLevel: v.optional(RxLevelSchema),
      ta: v.optional(GsmTimingAdvanceSchema),
    }),
    v.description('GSM measurement'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Gsm' }),
)

export type Gsm = v.InferOutput<typeof GsmSchema>

export const LatitudeSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
    v.description('Latitude in WGS-84 format, decimal representation ranging from -90 to 90.'),
    v.metadata({ examples: [61.4706194] }),
  ),
  v.metadata({ ref: 'Latitude' }),
)

export type Latitude = v.InferOutput<typeof LatitudeSchema>

export const PciSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(503)),
    v.description('Physical Cell Identity (PCI)'),
    v.metadata({ examples: [237] }),
  ),
  v.metadata({ ref: 'Pci' }),
)

export type Pci = v.InferOutput<typeof PciSchema>

export const LteLocalIdSchema = v.pipe(
  v.pipe(
    v.strictObject({ earfcn: EarfcnSchema, pci: PciSchema }),
    v.description('Local identification parameters of LTE serving cell'),
    v.metadata({ examples: [{ earfcn: 6300, pci: 123 }] }),
  ),
  v.metadata({ ref: 'LteLocalId' }),
)

export type LteLocalId = v.InferOutput<typeof LteLocalIdSchema>

export const RsrpSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-140), v.maxValue(-44)),
    v.description(
      'Reference Signal Received Power (RSRP) in dBm. Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.\n',
    ),
    v.metadata({ examples: [-95] }),
  ),
  v.metadata({ ref: 'Rsrp' }),
)

export type Rsrp = v.InferOutput<typeof RsrpSchema>

export const RsrqSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.minValue(-19.5), v.maxValue(-3)),
    v.description(
      'Reference Signal Received Quality (RSRQ) in dBm. Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.\n',
    ),
    v.metadata({ examples: [-12] }),
  ),
  v.metadata({ ref: 'Rsrq' }),
)

export type Rsrq = v.InferOutput<typeof RsrqSchema>

export const LteNmrSchema = v.pipe(
  v.pipe(
    v.strictObject({
      cid: v.optional(EutranCidSchema),
      earfcn: EarfcnSchema,
      pci: PciSchema,
      rsrp: v.optional(RsrpSchema),
      rsrq: v.optional(RsrqSchema),
    }),
    v.description('LTE Network measurement'),
    v.metadata({ examples: [{ earfcn: 6300, pci: 237, rsrp: -95, rsrq: -12 }] }),
  ),
  v.metadata({ ref: 'LteNmr' }),
)

export type LteNmr = v.InferOutput<typeof LteNmrSchema>

export const LteNmrArraySchema = v.pipe(
  v.pipe(
    v.pipe(v.array(LteNmrSchema), v.minLength(1), v.maxLength(32)),
    v.description('LTE Network measurements'),
    v.metadata({
      examples: [
        [
          { earfcn: 6300, pci: 237 },
          { earfcn: 6300, pci: 442 },
        ],
      ],
    }),
  ),
  v.metadata({ ref: 'LteNmrArray' }),
)

export type LteNmrArray = v.InferOutput<typeof LteNmrArraySchema>

export const LteTimingAdvanceSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1282)),
    v.description(
      'Timing Advance. Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see 3GPP TS 36.213 and 36.211.\n',
    ),
    v.metadata({ examples: [40] }),
  ),
  v.metadata({ ref: 'LteTimingAdvance' }),
)

export type LteTimingAdvance = v.InferOutput<typeof LteTimingAdvanceSchema>

export const TacSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
    v.description('Tracking Area Code (TAC)'),
    v.metadata({ examples: [1] }),
  ),
  v.metadata({ ref: 'Tac' }),
)

export type Tac = v.InferOutput<typeof TacSchema>

export const LteSchema = v.pipe(
  v.pipe(
    v.strictObject({
      cid: EutranCidSchema,
      localId: v.optional(LteLocalIdSchema),
      mcc: MccSchema,
      mnc: MncSchema,
      nmr: v.optional(LteNmrArraySchema),
      rsrp: v.optional(RsrpSchema),
      rsrq: v.optional(RsrqSchema),
      ta: v.optional(LteTimingAdvanceSchema),
      tac: v.optional(TacSchema),
    }),
    v.description('LTE measurement'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Lte' }),
)

export type Lte = v.InferOutput<typeof LteSchema>

export const UtranCidSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(268435455)),
    v.description(
      'UTRAN Cell Identifier (UC-Id), 28 bits (12 bits RNC and 16 bits Cell ID). MCC + MNC + CID uniquely identifies the WCDMA cell, LAC is optional.\n',
    ),
    v.metadata({ examples: [14674663] }),
  ),
  v.metadata({ ref: 'UtranCid' }),
)

export type UtranCid = v.InferOutput<typeof UtranCidSchema>

export const UarfcnSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(16383)),
    v.description('UTRAN Absolute Radio Frequency (U-ARFCN)'),
    v.metadata({ examples: [10100] }),
  ),
  v.metadata({ ref: 'Uarfcn' }),
)

export type Uarfcn = v.InferOutput<typeof UarfcnSchema>

export const TdscdmaLocalIdSchema = v.pipe(
  v.pipe(
    v.strictObject({ cellParams: CellParamsSchema, uarfcn: UarfcnSchema }),
    v.description('Local identification parameters of TD-SCDMA serving cell'),
    v.metadata({ examples: [{ cellParams: 56, uarfcn: 10101 }] }),
  ),
  v.metadata({ ref: 'TdscdmaLocalId' }),
)

export type TdscdmaLocalId = v.InferOutput<typeof TdscdmaLocalIdSchema>

export const PathlossSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(46), v.maxValue(158)),
    v.description('UTRAN pathloss (dBm)'),
    v.metadata({ examples: [80] }),
  ),
  v.metadata({ ref: 'Pathloss' }),
)

export type Pathloss = v.InferOutput<typeof PathlossSchema>

export const RscpSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-120), v.maxValue(-25)),
    v.description(
      'Received Signal Code Power (RSCP) in dBm. Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.\n',
    ),
    v.metadata({ examples: [-50] }),
  ),
  v.metadata({ ref: 'Rscp' }),
)

export type Rscp = v.InferOutput<typeof RscpSchema>

export const TdscdmaNmrSchema = v.pipe(
  v.pipe(
    v.strictObject({
      cellParams: CellParamsSchema,
      cid: v.optional(UtranCidSchema),
      pathloss: v.optional(PathlossSchema),
      rscp: v.optional(RscpSchema),
      uarfcn: UarfcnSchema,
    }),
    v.description('TD-SCDMA Network measurement'),
    v.metadata({ examples: [{ cellParams: 86, pathloss: 80, rcsp: -50, uarfcn: 10100 }] }),
  ),
  v.metadata({ ref: 'TdscdmaNmr' }),
)

export type TdscdmaNmr = v.InferOutput<typeof TdscdmaNmrSchema>

export const TdscdmaNmrArraySchema = v.pipe(
  v.pipe(
    v.pipe(v.array(TdscdmaNmrSchema), v.minLength(1), v.maxLength(32)),
    v.description('TD-SCDMA Network measurements. Maximum of 8 distinct uarfcn frequencies.'),
    v.metadata({
      examples: [
        [
          { cellParams: 86, uarfcn: 10100 },
          { cellParams: 14, uarfcn: 10121 },
        ],
      ],
    }),
  ),
  v.metadata({ ref: 'TdscdmaNmrArray' }),
)

export type TdscdmaNmrArray = v.InferOutput<typeof TdscdmaNmrArraySchema>

export const TdscdmaTimingAdvanceSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1530)),
    v.description(
      'Timing advance (TA). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.\n',
    ),
    v.metadata({ examples: [20] }),
  ),
  v.metadata({ ref: 'TdscdmaTimingAdvance' }),
)

export type TdscdmaTimingAdvance = v.InferOutput<typeof TdscdmaTimingAdvanceSchema>

export const TdscdmaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      cid: UtranCidSchema,
      lac: v.optional(LacSchema),
      localId: v.optional(TdscdmaLocalIdSchema),
      mcc: MccSchema,
      mnc: MncSchema,
      nmr: v.optional(TdscdmaNmrArraySchema),
      pathloss: v.optional(PathlossSchema),
      rscp: v.optional(RscpSchema),
      ta: v.optional(TdscdmaTimingAdvanceSchema),
    }),
    v.description('TD-SCDMA measurement.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Tdscdma' }),
)

export type Tdscdma = v.InferOutput<typeof TdscdmaSchema>

export const PscSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(511)),
    v.description('Primary Scrambling Code (PSC, Primary CPICH, Primary Control Pilot Channel).'),
    v.metadata({ examples: [149] }),
  ),
  v.metadata({ ref: 'Psc' }),
)

export type Psc = v.InferOutput<typeof PscSchema>

export const UarfcndlSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(16383)),
    v.description('UTRAN Absolute Radio Frequency Downlink (UARFCN-DL)'),
    v.metadata({ examples: [10786] }),
  ),
  v.metadata({ ref: 'Uarfcndl' }),
)

export type Uarfcndl = v.InferOutput<typeof UarfcndlSchema>

export const WcdmaLocalIdSchema = v.pipe(
  v.pipe(
    v.strictObject({ psc: PscSchema, uarfcndl: UarfcndlSchema }),
    v.description('Local identification parameters of WCDMA serving cell'),
    v.metadata({ examples: [{ psc: 140, uarfcndl: 10780 }] }),
  ),
  v.metadata({ ref: 'WcdmaLocalId' }),
)

export type WcdmaLocalId = v.InferOutput<typeof WcdmaLocalIdSchema>

export const WcdmaNmrSchema = v.pipe(
  v.pipe(
    v.strictObject({
      cid: v.optional(UtranCidSchema),
      pathloss: v.optional(PathlossSchema),
      psc: PscSchema,
      rscp: v.optional(RscpSchema),
      uarfcndl: UarfcndlSchema,
    }),
    v.description('WCDMA Network measurement'),
    v.metadata({ examples: [{ pathloss: 80, psc: 149, rcsp: -50, uarfcndl: 10786 }] }),
  ),
  v.metadata({ ref: 'WcdmaNmr' }),
)

export type WcdmaNmr = v.InferOutput<typeof WcdmaNmrSchema>

export const WcdmaNmrArraySchema = v.pipe(
  v.pipe(
    v.pipe(v.array(WcdmaNmrSchema), v.minLength(1), v.maxLength(32)),
    v.description('WCDMA Network measurements. Maximum of 8 distinct uarfcndl frequencies.'),
    v.metadata({
      examples: [
        [
          { psc: 149, uarfcndl: 10786 },
          { psc: 211, uarfcndl: 10762 },
        ],
      ],
    }),
  ),
  v.metadata({ ref: 'WcdmaNmrArray' }),
)

export type WcdmaNmrArray = v.InferOutput<typeof WcdmaNmrArraySchema>

export const WcdmaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      cid: UtranCidSchema,
      lac: v.optional(LacSchema),
      localId: v.optional(WcdmaLocalIdSchema),
      mcc: MccSchema,
      mnc: MncSchema,
      nmr: v.optional(WcdmaNmrArraySchema),
      pathloss: v.optional(PathlossSchema),
      rscp: v.optional(RscpSchema),
    }),
    v.description('WCDMA measurement'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Wcdma' }),
)

export type Wcdma = v.InferOutput<typeof WcdmaSchema>

export const RssSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(0)),
    v.description('Received signal level (dBm) at the terminal'),
    v.metadata({ examples: [-76] }),
  ),
  v.metadata({ ref: 'Rss' }),
)

export type Rss = v.InferOutput<typeof RssSchema>

export const WlanLocateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      mac: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^((([0-9a-fA-F]{2}:){5})|(([0-9a-fA-F]{2}-){5}))[0-9a-fA-F]{2}$/),
        ),
        v.description(
          'The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix "_nomap", the AP should not be used for positioning.\n',
        ),
        v.metadata({ examples: ['A0-E4-53-20-66-AD'] }),
      ),
      rss: v.optional(RssSchema),
    }),
    v.description('WLAN measurement'),
    v.metadata({ examples: [{ mac: '8C-1A-BF-20-66-AD' }] }),
  ),
  v.metadata({ ref: 'WlanLocate' }),
)

export type WlanLocate = v.InferOutput<typeof WlanLocateSchema>

export const LocateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        cdma: v.pipe(
          v.pipe(v.array(CdmaSchema), v.minLength(1), v.maxLength(16)),
          v.description('CDMA cells (CDMA2000)'),
        ),
        client: ClientInfoSchema,
        gsm: v.pipe(
          v.pipe(v.array(GsmSchema), v.minLength(1), v.maxLength(16)),
          v.description('GSM cells (GERAN)'),
        ),
        lte: v.pipe(
          v.pipe(v.array(LteSchema), v.minLength(1), v.maxLength(16)),
          v.description('LTE cells (E-UTRA, 4G)'),
        ),
        tdscdma: v.pipe(
          v.pipe(v.array(TdscdmaSchema), v.minLength(1), v.maxLength(16)),
          v.description('TD-SCDMA cells (UTRA-TDD, 3G UMTS TDD)'),
        ),
        wcdma: v.pipe(
          v.pipe(v.array(WcdmaSchema), v.minLength(1), v.maxLength(16)),
          v.description('WCDMA cells (UTRA-FDD, 3G UMTS)'),
        ),
        wlan: v.pipe(
          v.pipe(v.array(WlanLocateSchema), v.minLength(1), v.maxLength(256)),
          v.description(
            'WLAN access positions. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell. Alternatively, you can allow fallbacks to less accurate single WLAN AP location estimates by using the setting `fallback=singleWifi`.\n',
          ),
        ),
      }),
    ),
    v.description(
      'Object wrapping the location data submitted in a request for a position. At least one of `gsm`, `wcdma`, `tdscdma`, `lte`, `cdma`, or `wlan` elements is required. Array elements should be unique within the request.\n',
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Locate' }),
)

export type Locate = v.InferOutput<typeof LocateSchema>

export const LongitudeSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
    v.description('Longitude in WGS-84 format, decimal representation ranging from -180 to 180.'),
    v.metadata({ examples: [23.72265816] }),
  ),
  v.metadata({ ref: 'Longitude' }),
)

export type Longitude = v.InferOutput<typeof LongitudeSchema>

export const PositionLocateSchema = v.pipe(
  v.pipe(
    v.object({
      accuracy: v.pipe(
        v.pipe(v.number(), v.minValue(1)),
        v.description(
          'Uncertainty circle radius in meters (degree of confidence according to the `confidence` parameter).',
        ),
        v.metadata({ examples: [829] }),
      ),
      alt: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
          ),
          v.metadata({ examples: [142] }),
        ),
      ),
      altAccuracy: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(1)),
          v.description(
            'Uncertainty of the altitude estimate in meters (degree of confidence according to the `confidence` parameter). This field superceeds old `altaccuracy`.\n',
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      lat: LatitudeSchema,
      lng: LongitudeSchema,
    }),
    v.description('Object containing information on a location where a measurement was taken.'),
    v.metadata({
      examples: [{ accuracy: 829, alt: 142, altAccuracy: 20, lat: 61.4706194, lng: 23.72265816 }],
    }),
  ),
  v.metadata({ ref: 'PositionLocate' }),
)

export type PositionLocate = v.InferOutput<typeof PositionLocateSchema>

export const UtranCidNmrSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(268435455)),
    v.description('UTRAN Cell Identifier (UC-Id), 28 bits (12 bits RNC and 16 bits Cell ID).'),
    v.metadata({ examples: [14674662] }),
  ),
  v.metadata({ ref: 'UtranCidNmr' }),
)

export type UtranCidNmr = v.InferOutput<typeof UtranCidNmrSchema>

export const ConfidenceParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 50, maximum: 99 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(50),
        v.maxValue(99),
      ),
      '68',
    ),
    v.metadata({ default: 68 }),
  ),
)
export const ContentEncodingParamsSchema = resolver(v.literal('gzip'))
export const CorrelationIDParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const DesiredParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.literal('altitude')),
  ),
)
export const FallbackParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.picklist(['any', 'area', 'singleWifi'])),
  ),
)
export const RequestIDParamsSchema = resolver(v.string())
export const RequiredParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.literal('altitude')),
  ),
)

export const CorrelationIDHeaderSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const RequestIDHeaderSchema = resolver(v.string())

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
        v.pipe(
          v.object({ location: PositionLocateSchema }),
          v.description('Object wrapper for the response to a location request.'),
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
