import { t } from 'elysia'

export const ApiHealthStatusSchema = t.Object({
  status: t.Optional(t.String({ example: 'OK', description: 'Health status of API' })),
})

export const ApiVersionSchema = t.Object({
  apiVersion: t.Optional(t.String({ example: '2.0.3', description: 'Version of API' })),
  serviceVersion: t.Optional(
    t.String({ example: '2.0.20', description: 'Version of the Service' }),
  ),
})

export const AuthErrorSchema = t.Object(
  {
    error: t.Optional(t.String({ description: 'Error message' })),
    error_description: t.Optional(
      t.String({ description: 'Detailed information about the error' }),
    ),
  },
  {
    example: { error: 'Unauthorized', error_description: 'ApiKey invalid. ApiKey not found.' },
    description: 'Error object reported in case of authentication or authorization errors.',
  },
)

export const BaseLatSchema = t.Number({
  minimum: -90,
  maximum: 90,
  example: 40.689249,
  description: 'Base station latitude',
})

export const BaseLngSchema = t.Number({
  minimum: -180,
  maximum: 180,
  example: -74.0445,
  description: 'Base station longitude',
})

export const BcchSchema = t.Integer({
  minimum: 0,
  maximum: 1023,
  example: 82,
  description:
    'Broadcast Control Channel (BCCH, synonymous to ARFCN = Absolute Radio Frequency Channel)',
})

export const BsicSchema = t.Integer({
  minimum: 0,
  maximum: 63,
  example: 6,
  description: 'Base Station Identity Code (BSIC, for instance, color code)',
})

export const BsidSchema = t.Integer({
  minimum: 0,
  maximum: 65535,
  example: 8584,
  description: 'Base Station ID (CDMA BSID, BID)',
})

export const ChannelSchema = t.Integer({
  minimum: 0,
  maximum: 2047,
  example: 1,
  description: 'CDMA channel frequency',
})

export const PnOffsetSchema = t.Integer({
  minimum: 0,
  maximum: 511,
  example: 357,
  description:
    'Pseudonoise offset. This field and CDMA channel frequency together allow for the locally unique identification of the cell.\n',
})

export const CdmaLocalIdSchema = t.Object(
  { channel: ChannelSchema, pnOffset: PnOffsetSchema },
  {
    additionalProperties: false,
    example: { channel: 0, pnOffset: 247 },
    description: 'Local identification parameters of CDMA serving cell',
  },
)

export const NidSchema = t.Integer({
  minimum: 0,
  maximum: 65535,
  example: 10,
  description: 'Network ID (NID)',
})

export const PilotPowerSchema = t.Integer({
  minimum: -142,
  maximum: -49,
  example: -99,
  description:
    'Pilot Power (dBm). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.\n',
})

export const CdmaNmrSchema = t.Object(
  {
    bsid: t.Optional(BsidSchema),
    channel: ChannelSchema,
    pilotPower: t.Optional(PilotPowerSchema),
    pnOffset: PnOffsetSchema,
  },
  {
    additionalProperties: false,
    example: { channel: 0, pnOffset: 357 },
    description: 'CDMA Network measurement',
  },
)

export const CdmaNmrArraySchema = t.Array(CdmaNmrSchema, {
  minItems: 1,
  maxItems: 32,
  example: [
    { channel: 0, pnOffset: 357 },
    { channel: 0, pnOffset: 366 },
  ],
  description: 'CDMA Network measurements',
})

export const RegistrationZoneSchema = t.Integer({
  minimum: 0,
  maximum: 4095,
  example: 1234,
  description: 'CDMA Registration Zone (RZ)',
})

export const SidSchema = t.Integer({
  minimum: 1,
  maximum: 32767,
  example: 4162,
  description: 'System ID (SID)',
})

export const CdmaSchema = t.Object(
  {
    baseLat: t.Optional(BaseLatSchema),
    baseLng: t.Optional(BaseLngSchema),
    bsid: BsidSchema,
    localId: t.Optional(CdmaLocalIdSchema),
    nid: NidSchema,
    nmr: t.Optional(CdmaNmrArraySchema),
    pilotPower: t.Optional(PilotPowerSchema),
    rz: t.Optional(RegistrationZoneSchema),
    sid: SidSchema,
  },
  {
    additionalProperties: false,
    example: {
      bsid: 8583,
      localId: { channel: 0, pnOffset: 247 },
      nid: 10,
      nmr: [
        { channel: 0, pnOffset: 357 },
        { channel: 0, pnOffset: 366 },
      ],
      sid: 4162,
    },
    description: 'CDMA measurement',
  },
)

export const CellParamsSchema = t.Integer({
  minimum: 0,
  maximum: 127,
  example: 86,
  description: 'Cell Parameters ID (CDMA Spreading Code ID)',
})

export const ClientInfoSchema = t.Object(
  {
    firmware: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 150,
        example: 'G506FXX453J1',
        description: 'Device firmware version information',
      }),
    ),
    manufacturer: t.String({
      minLength: 2,
      maxLength: 50,
      example: 'Lemon',
      description: 'Manufacturer of the device (hardware)',
    }),
    model: t.String({
      minLength: 1,
      maxLength: 50,
      example: 'Flagship X1',
      description: 'Model of the device (hardware)',
    }),
    name: t.String({
      minLength: 3,
      maxLength: 50,
      example: 'FinderApp',
      description: 'Name of the client software accessing the HERE API',
    }),
    platform: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 50,
        example: 'Android 7.0',
        description:
          'Software platform information of the device, for example operating system name and version.',
      }),
    ),
    version: t.String({
      minLength: 3,
      maxLength: 13,
      example: '2.0.31',
      description:
        'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
    }),
  },
  {
    additionalProperties: false,
    example: { manufacturer: 'Lemon', model: 'Flagship X1', name: 'FinderApp', version: '2.0.31' },
    description: 'Information about the client',
  },
)

export const EarfcnSchema = t.Integer({
  minimum: 0,
  maximum: 262143,
  example: 6300,
  description: 'Evolved Absolute Radio Frequency Channel (E-ARFCN)',
})

export const ErrorDetailSchema = t.Object(
  {
    message: t.Optional(
      t.String({ example: 'Size must be between 3 and 64', description: 'Localize message' }),
    ),
    messagePlaceholders: t.Optional(t.Unknown()),
    messageTemplate: t.Optional(t.String({ example: 'validation.constraint.between' })),
    source: t.Optional(
      t.String({
        example: '$.data.attributes[0].size',
        description: 'Source of the error, using JSONPath',
      }),
    ),
    title: t.Optional(
      t.String({ example: 'Invalid size value', description: 'Title for the detail' }),
    ),
  },
  { description: 'Detail about an error' },
)

export const ErrorSchema = t.Object(
  {
    action: t.String({ description: 'Actionable instructions for the user' }),
    cause: t.String({
      example: 'The input data in question does not meet validation rules',
      description: 'Reason for the error',
    }),
    code: t.String({ example: 'E606101', description: 'Error code' }),
    correlationId: t.String({
      format: 'uuid',
      example: '4199533b-6290-41db-8d79-edf4f4019a74',
      description: 'Copy from X-Correlation-ID header for logging',
    }),
    details: t.Optional(t.Array(ErrorDetailSchema)),
    status: t.Number({ example: 400, description: 'Equals HTTP status code' }),
    title: t.String({
      example: 'Input data failed validation',
      description: 'Localized error string',
    }),
  },
  {
    example: {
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
    description: 'Object wrapper for the error response to a request.',
  },
)

export const EutranCidSchema = t.Integer({
  minimum: 0,
  maximum: 268435455,
  example: 2898945,
  description:
    'E-UTRA Cell Identifier (UC-Id), 28 bits (20 bits eNodeB and 8 bits Cell ID). MCC + MNC + CID uniquely identifies the LTE cell, TAC is optional.\n',
})

export const EutranCidNmrSchema = t.Integer({
  minimum: 0,
  maximum: 268435455,
  example: 2898945,
  description: 'E-UTRA Cell Identifier (UC-Id), 28 bits (20 bits eNodeB and 8 bits Cell ID).',
})

export const GeranCidSchema = t.Integer({
  minimum: 0,
  maximum: 65535,
  example: 16503,
  description: 'Cell identifier (GERAN CID)',
})

export const LacSchema = t.Not(t.Unknown(), {
  example: 5126,
  description: 'Location Area Code (LAC). Note, value 65534 is invalid.',
})

export const GsmLocalIdSchema = t.Object(
  { bcch: BcchSchema, bsic: BsicSchema },
  {
    additionalProperties: false,
    example: { bcch: 80, bsic: 5 },
    description: 'Local identification parameters of GSM serving cell',
  },
)

export const MccSchema = t.Not(t.Unknown(), {
  example: 262,
  description:
    'Mobile Country Code (MCC). Note: 0xx is for test networks, 1xx and 8xx are not used\n',
})

export const MncSchema = t.Integer({
  minimum: 0,
  maximum: 999,
  example: 2,
  description: 'Mobile Network Code (MNC).',
})

export const GsmNmrGlobalIdSchema = t.Object(
  { cid: GeranCidSchema, lac: LacSchema },
  {
    additionalProperties: false,
    description:
      'The `lac` and `cid` parameters of global ID for GSM neighbor measurement. They should be from the same PLMN (MCC+MNC) as the serving cell.\n',
  },
)

export const RxLevelSchema = t.Integer({
  minimum: -110,
  maximum: -25,
  example: -77,
  description:
    'Received Signal power (dBm). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.\n',
})

export const GsmNmrSchema = t.Object(
  {
    bcch: BcchSchema,
    bsic: BsicSchema,
    globalIdentity: t.Optional(GsmNmrGlobalIdSchema),
    rxLevel: t.Optional(RxLevelSchema),
  },
  {
    additionalProperties: false,
    example: { bcch: 82, bsic: 6 },
    description: 'GSM Network measurements.\n',
  },
)

export const GsmNmrArraySchema = t.Array(GsmNmrSchema, {
  minItems: 1,
  maxItems: 32,
  example: [{ bcch: 82, bsic: 6 }],
  description: 'GSM Network measurements',
})

export const GsmTimingAdvanceSchema = t.Integer({
  minimum: 0,
  maximum: 63,
  example: 3,
  description:
    'Timing advance (TA). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
})

export const GsmSchema = t.Object(
  {
    cid: GeranCidSchema,
    lac: LacSchema,
    localId: t.Optional(GsmLocalIdSchema),
    mcc: MccSchema,
    mnc: MncSchema,
    nmr: t.Optional(GsmNmrArraySchema),
    rxLevel: t.Optional(RxLevelSchema),
    ta: t.Optional(GsmTimingAdvanceSchema),
  },
  {
    additionalProperties: false,
    example: {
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
    description: 'GSM measurement',
  },
)

export const LatitudeSchema = t.Number({
  minimum: -90,
  maximum: 90,
  example: 61.4706194,
  description: 'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
})

export const PciSchema = t.Integer({
  minimum: 0,
  maximum: 503,
  example: 237,
  description: 'Physical Cell Identity (PCI)',
})

export const LteLocalIdSchema = t.Object(
  { earfcn: EarfcnSchema, pci: PciSchema },
  {
    additionalProperties: false,
    example: { earfcn: 6300, pci: 123 },
    description: 'Local identification parameters of LTE serving cell',
  },
)

export const RsrpSchema = t.Integer({
  minimum: -140,
  maximum: -44,
  example: -95,
  description:
    'Reference Signal Received Power (RSRP) in dBm. Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.\n',
})

export const RsrqSchema = t.Number({
  minimum: -19.5,
  maximum: -3,
  example: -12,
  description:
    'Reference Signal Received Quality (RSRQ) in dBm. Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.\n',
})

export const LteNmrSchema = t.Object(
  {
    cid: t.Optional(EutranCidSchema),
    earfcn: EarfcnSchema,
    pci: PciSchema,
    rsrp: t.Optional(RsrpSchema),
    rsrq: t.Optional(RsrqSchema),
  },
  {
    additionalProperties: false,
    example: { earfcn: 6300, pci: 237, rsrp: -95, rsrq: -12 },
    description: 'LTE Network measurement',
  },
)

export const LteNmrArraySchema = t.Array(LteNmrSchema, {
  minItems: 1,
  maxItems: 32,
  example: [
    { earfcn: 6300, pci: 237 },
    { earfcn: 6300, pci: 442 },
  ],
  description: 'LTE Network measurements',
})

export const LteTimingAdvanceSchema = t.Integer({
  minimum: 0,
  maximum: 1282,
  example: 40,
  description:
    'Timing Advance. Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see 3GPP TS 36.213 and 36.211.\n',
})

export const TacSchema = t.Integer({
  minimum: 0,
  maximum: 65535,
  example: 1,
  description: 'Tracking Area Code (TAC)',
})

export const LteSchema = t.Object(
  {
    cid: EutranCidSchema,
    localId: t.Optional(LteLocalIdSchema),
    mcc: MccSchema,
    mnc: MncSchema,
    nmr: t.Optional(LteNmrArraySchema),
    rsrp: t.Optional(RsrpSchema),
    rsrq: t.Optional(RsrqSchema),
    ta: t.Optional(LteTimingAdvanceSchema),
    tac: t.Optional(TacSchema),
  },
  {
    additionalProperties: false,
    example: {
      cid: 2898945,
      localId: { earfcn: 6300, pci: 123 },
      mcc: 262,
      mnc: 2,
      nmr: [
        { earfcn: 6300, pci: 237 },
        { earfcn: 6300, pci: 442 },
      ],
    },
    description: 'LTE measurement',
  },
)

export const UtranCidSchema = t.Integer({
  minimum: 0,
  maximum: 268435455,
  example: 14674663,
  description:
    'UTRAN Cell Identifier (UC-Id), 28 bits (12 bits RNC and 16 bits Cell ID). MCC + MNC + CID uniquely identifies the WCDMA cell, LAC is optional.\n',
})

export const UarfcnSchema = t.Integer({
  minimum: 0,
  maximum: 16383,
  example: 10100,
  description: 'UTRAN Absolute Radio Frequency (U-ARFCN)',
})

export const TdscdmaLocalIdSchema = t.Object(
  { cellParams: CellParamsSchema, uarfcn: UarfcnSchema },
  {
    additionalProperties: false,
    example: { cellParams: 56, uarfcn: 10101 },
    description: 'Local identification parameters of TD-SCDMA serving cell',
  },
)

export const PathlossSchema = t.Integer({
  minimum: 46,
  maximum: 158,
  example: 80,
  description: 'UTRAN pathloss (dBm)',
})

export const RscpSchema = t.Integer({
  minimum: -120,
  maximum: -25,
  example: -50,
  description:
    'Received Signal Code Power (RSCP) in dBm. Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.\n',
})

export const TdscdmaNmrSchema = t.Object(
  {
    cellParams: CellParamsSchema,
    cid: t.Optional(UtranCidSchema),
    pathloss: t.Optional(PathlossSchema),
    rscp: t.Optional(RscpSchema),
    uarfcn: UarfcnSchema,
  },
  {
    additionalProperties: false,
    example: { cellParams: 86, pathloss: 80, rcsp: -50, uarfcn: 10100 },
    description: 'TD-SCDMA Network measurement',
  },
)

export const TdscdmaNmrArraySchema = t.Array(TdscdmaNmrSchema, {
  minItems: 1,
  maxItems: 32,
  example: [
    { cellParams: 86, uarfcn: 10100 },
    { cellParams: 14, uarfcn: 10121 },
  ],
  description: 'TD-SCDMA Network measurements. Maximum of 8 distinct uarfcn frequencies.',
})

export const TdscdmaTimingAdvanceSchema = t.Integer({
  minimum: 0,
  maximum: 1530,
  example: 20,
  description:
    'Timing advance (TA). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.\n',
})

export const TdscdmaSchema = t.Object(
  {
    cid: UtranCidSchema,
    lac: t.Optional(LacSchema),
    localId: t.Optional(TdscdmaLocalIdSchema),
    mcc: MccSchema,
    mnc: MncSchema,
    nmr: t.Optional(TdscdmaNmrArraySchema),
    pathloss: t.Optional(PathlossSchema),
    rscp: t.Optional(RscpSchema),
    ta: t.Optional(TdscdmaTimingAdvanceSchema),
  },
  {
    additionalProperties: false,
    example: {
      cid: 18563770,
      localId: { cellParams: 56, uarfcn: 10101 },
      mcc: 460,
      mnc: 0,
      nmr: [
        { cellParams: 86, uarfcn: 10100 },
        { cellParams: 14, uarfcn: 10121 },
      ],
    },
    description: 'TD-SCDMA measurement.',
  },
)

export const PscSchema = t.Integer({
  minimum: 0,
  maximum: 511,
  example: 149,
  description: 'Primary Scrambling Code (PSC, Primary CPICH, Primary Control Pilot Channel).',
})

export const UarfcndlSchema = t.Integer({
  minimum: 0,
  maximum: 16383,
  example: 10786,
  description: 'UTRAN Absolute Radio Frequency Downlink (UARFCN-DL)',
})

export const WcdmaLocalIdSchema = t.Object(
  { psc: PscSchema, uarfcndl: UarfcndlSchema },
  {
    additionalProperties: false,
    example: { psc: 140, uarfcndl: 10780 },
    description: 'Local identification parameters of WCDMA serving cell',
  },
)

export const WcdmaNmrSchema = t.Object(
  {
    cid: t.Optional(UtranCidSchema),
    pathloss: t.Optional(PathlossSchema),
    psc: PscSchema,
    rscp: t.Optional(RscpSchema),
    uarfcndl: UarfcndlSchema,
  },
  {
    additionalProperties: false,
    example: { pathloss: 80, psc: 149, rcsp: -50, uarfcndl: 10786 },
    description: 'WCDMA Network measurement',
  },
)

export const WcdmaNmrArraySchema = t.Array(WcdmaNmrSchema, {
  minItems: 1,
  maxItems: 32,
  example: [
    { psc: 149, uarfcndl: 10786 },
    { psc: 211, uarfcndl: 10762 },
  ],
  description: 'WCDMA Network measurements. Maximum of 8 distinct uarfcndl frequencies.',
})

export const WcdmaSchema = t.Object(
  {
    cid: UtranCidSchema,
    lac: t.Optional(LacSchema),
    localId: t.Optional(WcdmaLocalIdSchema),
    mcc: MccSchema,
    mnc: MncSchema,
    nmr: t.Optional(WcdmaNmrArraySchema),
    pathloss: t.Optional(PathlossSchema),
    rscp: t.Optional(RscpSchema),
  },
  {
    additionalProperties: false,
    example: {
      cid: 14674663,
      localId: { psc: 140, uarfcndl: 10780 },
      mcc: 262,
      mnc: 7,
      nmr: [
        { psc: 149, uarfcndl: 10786 },
        { psc: 211, uarfcndl: 10762 },
      ],
    },
    description: 'WCDMA measurement',
  },
)

export const RssSchema = t.Integer({
  minimum: -128,
  maximum: 0,
  example: -76,
  description: 'Received signal level (dBm) at the terminal',
})

export const WlanLocateSchema = t.Object(
  {
    mac: t.String({
      format: 'regex',
      pattern: '^((([0-9a-fA-F]{2}:){5})|(([0-9a-fA-F]{2}-){5}))[0-9a-fA-F]{2}$',
      example: 'A0-E4-53-20-66-AD',
      description:
        'The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix "_nomap", the AP should not be used for positioning.\n',
    }),
    rss: t.Optional(RssSchema),
  },
  {
    additionalProperties: false,
    example: { mac: '8C-1A-BF-20-66-AD' },
    description: 'WLAN measurement',
  },
)

export const LocateSchema = t.Object(
  {
    cdma: t.Optional(
      t.Array(CdmaSchema, { minItems: 1, maxItems: 16, description: 'CDMA cells (CDMA2000)' }),
    ),
    client: t.Optional(ClientInfoSchema),
    gsm: t.Optional(
      t.Array(GsmSchema, { minItems: 1, maxItems: 16, description: 'GSM cells (GERAN)' }),
    ),
    lte: t.Optional(
      t.Array(LteSchema, { minItems: 1, maxItems: 16, description: 'LTE cells (E-UTRA, 4G)' }),
    ),
    tdscdma: t.Optional(
      t.Array(TdscdmaSchema, {
        minItems: 1,
        maxItems: 16,
        description: 'TD-SCDMA cells (UTRA-TDD, 3G UMTS TDD)',
      }),
    ),
    wcdma: t.Optional(
      t.Array(WcdmaSchema, {
        minItems: 1,
        maxItems: 16,
        description: 'WCDMA cells (UTRA-FDD, 3G UMTS)',
      }),
    ),
    wlan: t.Optional(
      t.Array(WlanLocateSchema, {
        minItems: 1,
        maxItems: 256,
        description:
          'WLAN access positions. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell. Alternatively, you can allow fallbacks to less accurate single WLAN AP location estimates by using the setting `fallback=singleWifi`.\n',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      client: { manufacturer: 'Lemon', model: 'Flagship X1', name: 'FinderApp', version: '2.0.31' },
      lte: [{ cid: 2898945, mcc: 262, mnc: 2 }],
      wlan: [{ mac: 'F4-55-95-11-2C-C1' }],
    },
    description:
      'Object wrapping the location data submitted in a request for a position. At least one of `gsm`, `wcdma`, `tdscdma`, `lte`, `cdma`, or `wlan` elements is required. Array elements should be unique within the request.\n',
  },
)

export const LongitudeSchema = t.Number({
  minimum: -180,
  maximum: 180,
  example: 23.72265816,
  description: 'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
})

export const PositionLocateSchema = t.Object(
  {
    accuracy: t.Number({
      minimum: 1,
      example: 829,
      description:
        'Uncertainty circle radius in meters (degree of confidence according to the `confidence` parameter).',
    }),
    alt: t.Optional(
      t.Number({
        example: 142,
        description:
          'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
      }),
    ),
    altAccuracy: t.Optional(
      t.Number({
        minimum: 1,
        example: 20,
        description:
          'Uncertainty of the altitude estimate in meters (degree of confidence according to the `confidence` parameter). This field superceeds old `altaccuracy`.\n',
      }),
    ),
    lat: LatitudeSchema,
    lng: LongitudeSchema,
  },
  {
    example: { accuracy: 829, alt: 142, altAccuracy: 20, lat: 61.4706194, lng: 23.72265816 },
    description: 'Object containing information on a location where a measurement was taken.',
  },
)

export const UtranCidNmrSchema = t.Integer({
  minimum: 0,
  maximum: 268435455,
  example: 14674662,
  description: 'UTRAN Cell Identifier (UC-Id), 28 bits (12 bits RNC and 16 bits Cell ID).',
})
