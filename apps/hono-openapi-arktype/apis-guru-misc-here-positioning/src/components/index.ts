import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ApiHealthStatusSchema = type({
  'status?': type('string').describe('Health status of API'),
}).configure({ ref: 'ApiHealthStatus' })

export type ApiHealthStatus = typeof ApiHealthStatusSchema.infer

export const ApiVersionSchema = type({
  'apiVersion?': type('string').describe('Version of API'),
  'serviceVersion?': type('string').describe('Version of the Service'),
}).configure({ ref: 'ApiVersion' })

export type ApiVersion = typeof ApiVersionSchema.infer

export const AuthErrorSchema = type({
  'error?': type('string').describe('Error message'),
  'error_description?': type('string').describe('Detailed information about the error'),
})
  .describe('Error object reported in case of authentication or authorization errors.')
  .configure({ ref: 'AuthError' })

export type AuthError = typeof AuthErrorSchema.infer

export const BaseLatSchema = type('number >= -90 & number <= 90')
  .describe('Base station latitude')
  .configure({ ref: 'BaseLat' })

export type BaseLat = typeof BaseLatSchema.infer

export const BaseLngSchema = type('number >= -180 & number <= 180')
  .describe('Base station longitude')
  .configure({ ref: 'BaseLng' })

export type BaseLng = typeof BaseLngSchema.infer

export const BcchSchema = type('number.integer >= 0 & number.integer <= 1023')
  .describe(
    'Broadcast Control Channel (BCCH, synonymous to ARFCN = Absolute Radio Frequency Channel)',
  )
  .configure({ ref: 'Bcch' })

export type Bcch = typeof BcchSchema.infer

export const BsicSchema = type('number.integer >= 0 & number.integer <= 63')
  .describe('Base Station Identity Code (BSIC, for instance, color code)')
  .configure({ ref: 'Bsic' })

export type Bsic = typeof BsicSchema.infer

export const BsidSchema = type('number.integer >= 0 & number.integer <= 65535')
  .describe('Base Station ID (CDMA BSID, BID)')
  .configure({ ref: 'Bsid' })

export type Bsid = typeof BsidSchema.infer

export const ChannelSchema = type('number.integer >= 0 & number.integer <= 2047')
  .describe('CDMA channel frequency')
  .configure({ ref: 'Channel' })

export type Channel = typeof ChannelSchema.infer

export const PnOffsetSchema = type('number.integer >= 0 & number.integer <= 511')
  .describe(
    'Pseudonoise offset. This field and CDMA channel frequency together allow for the locally unique identification of the cell.\n',
  )
  .configure({ ref: 'PnOffset' })

export type PnOffset = typeof PnOffsetSchema.infer

export const CdmaLocalIdSchema = type({
  channel: ChannelSchema,
  pnOffset: PnOffsetSchema,
  '+': 'reject',
})
  .describe('Local identification parameters of CDMA serving cell')
  .configure({ ref: 'CdmaLocalId' })

export type CdmaLocalId = typeof CdmaLocalIdSchema.infer

export const NidSchema = type('number.integer >= 0 & number.integer <= 65535')
  .describe('Network ID (NID)')
  .configure({ ref: 'Nid' })

export type Nid = typeof NidSchema.infer

export const PilotPowerSchema = type('number.integer >= -142 & number.integer <= -49')
  .describe(
    'Pilot Power (dBm). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.\n',
  )
  .configure({ ref: 'PilotPower' })

export type PilotPower = typeof PilotPowerSchema.infer

export const CdmaNmrSchema = type({
  'bsid?': BsidSchema,
  channel: ChannelSchema,
  'pilotPower?': PilotPowerSchema,
  pnOffset: PnOffsetSchema,
  '+': 'reject',
})
  .describe('CDMA Network measurement')
  .configure({ ref: 'CdmaNmr' })

export type CdmaNmr = typeof CdmaNmrSchema.infer

export const CdmaNmrArraySchema = type(type(CdmaNmrSchema).array())
  .and(type('1 <= unknown[] <= 32'))
  .describe('CDMA Network measurements')
  .configure({ ref: 'CdmaNmrArray' })

export type CdmaNmrArray = typeof CdmaNmrArraySchema.infer

export const RegistrationZoneSchema = type('number.integer >= 0 & number.integer <= 4095')
  .describe('CDMA Registration Zone (RZ)')
  .configure({ ref: 'RegistrationZone' })

export type RegistrationZone = typeof RegistrationZoneSchema.infer

export const SidSchema = type('number.integer >= 1 & number.integer <= 32767')
  .describe('System ID (SID)')
  .configure({ ref: 'Sid' })

export type Sid = typeof SidSchema.infer

export const CdmaSchema = type({
  'baseLat?': BaseLatSchema,
  'baseLng?': BaseLngSchema,
  bsid: BsidSchema,
  'localId?': CdmaLocalIdSchema,
  nid: NidSchema,
  'nmr?': CdmaNmrArraySchema,
  'pilotPower?': PilotPowerSchema,
  'rz?': RegistrationZoneSchema,
  sid: SidSchema,
  '+': 'reject',
})
  .describe('CDMA measurement')
  .configure({ ref: 'Cdma' })

export type Cdma = typeof CdmaSchema.infer

export const CellParamsSchema = type('number.integer >= 0 & number.integer <= 127')
  .describe('Cell Parameters ID (CDMA Spreading Code ID)')
  .configure({ ref: 'CellParams' })

export type CellParams = typeof CellParamsSchema.infer

export const ClientInfoSchema = type({
  'firmware?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Device firmware version information'),
  manufacturer: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Manufacturer of the device (hardware)'),
  model: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Model of the device (hardware)'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the client software accessing the HERE API'),
  'platform?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'Software platform information of the device, for example operating system name and version.',
    ),
  version: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 13 || ctx.mustBe('at most 13 characters'))
    .describe(
      'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
    ),
  '+': 'reject',
})
  .describe('Information about the client')
  .configure({ ref: 'ClientInfo' })

export type ClientInfo = typeof ClientInfoSchema.infer

export const EarfcnSchema = type('number.integer >= 0 & number.integer <= 262143')
  .describe('Evolved Absolute Radio Frequency Channel (E-ARFCN)')
  .configure({ ref: 'Earfcn' })

export type Earfcn = typeof EarfcnSchema.infer

export const ErrorDetailSchema = type({
  'message?': type('string').describe('Localize message'),
  'messagePlaceholders?': 'unknown',
  'messageTemplate?': 'string',
  'source?': type('string').describe('Source of the error, using JSONPath'),
  'title?': type('string').describe('Title for the detail'),
})
  .describe('Detail about an error')
  .configure({ ref: 'ErrorDetail' })

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  action: type('string').describe('Actionable instructions for the user'),
  cause: type('string').describe('Reason for the error'),
  code: type('string').describe('Error code'),
  correlationId: type('string.uuid').describe('Copy from X-Correlation-ID header for logging'),
  'details?': type(ErrorDetailSchema).array(),
  status: type('number').describe('Equals HTTP status code'),
  title: type('string').describe('Localized error string'),
})
  .describe('Object wrapper for the error response to a request.')
  .configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const EutranCidSchema = type('number.integer >= 0 & number.integer <= 268435455')
  .describe(
    'E-UTRA Cell Identifier (UC-Id), 28 bits (20 bits eNodeB and 8 bits Cell ID). MCC + MNC + CID uniquely identifies the LTE cell, TAC is optional.\n',
  )
  .configure({ ref: 'EutranCid' })

export type EutranCid = typeof EutranCidSchema.infer

export const EutranCidNmrSchema = type('number.integer >= 0 & number.integer <= 268435455')
  .describe('E-UTRA Cell Identifier (UC-Id), 28 bits (20 bits eNodeB and 8 bits Cell ID).')
  .configure({ ref: 'EutranCidNmr' })

export type EutranCidNmr = typeof EutranCidNmrSchema.infer

export const GeranCidSchema = type('number.integer >= 0 & number.integer <= 65535')
  .describe('Cell identifier (GERAN CID)')
  .configure({ ref: 'GeranCid' })

export type GeranCid = typeof GeranCidSchema.infer

export const LacSchema = type('number.integer >= 1 & number.integer <= 65535')
  .describe('Location Area Code (LAC). Note, value 65534 is invalid.')
  .configure({ ref: 'Lac' })

export type Lac = typeof LacSchema.infer

export const GsmLocalIdSchema = type({ bcch: BcchSchema, bsic: BsicSchema, '+': 'reject' })
  .describe('Local identification parameters of GSM serving cell')
  .configure({ ref: 'GsmLocalId' })

export type GsmLocalId = typeof GsmLocalIdSchema.infer

export const MccSchema = type('number.integer >= 200 & number.integer <= 999')
  .describe('Mobile Country Code (MCC). Note: 0xx is for test networks, 1xx and 8xx are not used\n')
  .configure({ ref: 'Mcc' })

export type Mcc = typeof MccSchema.infer

export const MncSchema = type('number.integer >= 0 & number.integer <= 999')
  .describe('Mobile Network Code (MNC).')
  .configure({ ref: 'Mnc' })

export type Mnc = typeof MncSchema.infer

export const GsmNmrGlobalIdSchema = type({ cid: GeranCidSchema, lac: LacSchema, '+': 'reject' })
  .describe(
    'The `lac` and `cid` parameters of global ID for GSM neighbor measurement. They should be from the same PLMN (MCC+MNC) as the serving cell.\n',
  )
  .configure({ ref: 'GsmNmrGlobalId' })

export type GsmNmrGlobalId = typeof GsmNmrGlobalIdSchema.infer

export const RxLevelSchema = type('number.integer >= -110 & number.integer <= -25')
  .describe(
    'Received Signal power (dBm). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.\n',
  )
  .configure({ ref: 'RxLevel' })

export type RxLevel = typeof RxLevelSchema.infer

export const GsmNmrSchema = type({
  bcch: BcchSchema,
  bsic: BsicSchema,
  'globalIdentity?': GsmNmrGlobalIdSchema,
  'rxLevel?': RxLevelSchema,
  '+': 'reject',
})
  .describe('GSM Network measurements.\n')
  .configure({ ref: 'GsmNmr' })

export type GsmNmr = typeof GsmNmrSchema.infer

export const GsmNmrArraySchema = type(type(GsmNmrSchema).array())
  .and(type('1 <= unknown[] <= 32'))
  .describe('GSM Network measurements')
  .configure({ ref: 'GsmNmrArray' })

export type GsmNmrArray = typeof GsmNmrArraySchema.infer

export const GsmTimingAdvanceSchema = type('number.integer >= 0 & number.integer <= 63')
  .describe(
    'Timing advance (TA). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
  )
  .configure({ ref: 'GsmTimingAdvance' })

export type GsmTimingAdvance = typeof GsmTimingAdvanceSchema.infer

export const GsmSchema = type({
  cid: GeranCidSchema,
  lac: LacSchema,
  'localId?': GsmLocalIdSchema,
  mcc: MccSchema,
  mnc: MncSchema,
  'nmr?': GsmNmrArraySchema,
  'rxLevel?': RxLevelSchema,
  'ta?': GsmTimingAdvanceSchema,
  '+': 'reject',
})
  .describe('GSM measurement')
  .configure({ ref: 'Gsm' })

export type Gsm = typeof GsmSchema.infer

export const LatitudeSchema = type('number >= -90 & number <= 90')
  .describe('Latitude in WGS-84 format, decimal representation ranging from -90 to 90.')
  .configure({ ref: 'Latitude' })

export type Latitude = typeof LatitudeSchema.infer

export const PciSchema = type('number.integer >= 0 & number.integer <= 503')
  .describe('Physical Cell Identity (PCI)')
  .configure({ ref: 'Pci' })

export type Pci = typeof PciSchema.infer

export const LteLocalIdSchema = type({ earfcn: EarfcnSchema, pci: PciSchema, '+': 'reject' })
  .describe('Local identification parameters of LTE serving cell')
  .configure({ ref: 'LteLocalId' })

export type LteLocalId = typeof LteLocalIdSchema.infer

export const RsrpSchema = type('number.integer >= -140 & number.integer <= -44')
  .describe(
    'Reference Signal Received Power (RSRP) in dBm. Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.\n',
  )
  .configure({ ref: 'Rsrp' })

export type Rsrp = typeof RsrpSchema.infer

export const RsrqSchema = type('number >= -19.5 & number <= -3')
  .describe(
    'Reference Signal Received Quality (RSRQ) in dBm. Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.\n',
  )
  .configure({ ref: 'Rsrq' })

export type Rsrq = typeof RsrqSchema.infer

export const LteNmrSchema = type({
  'cid?': EutranCidSchema,
  earfcn: EarfcnSchema,
  pci: PciSchema,
  'rsrp?': RsrpSchema,
  'rsrq?': RsrqSchema,
  '+': 'reject',
})
  .describe('LTE Network measurement')
  .configure({ ref: 'LteNmr' })

export type LteNmr = typeof LteNmrSchema.infer

export const LteNmrArraySchema = type(type(LteNmrSchema).array())
  .and(type('1 <= unknown[] <= 32'))
  .describe('LTE Network measurements')
  .configure({ ref: 'LteNmrArray' })

export type LteNmrArray = typeof LteNmrArraySchema.infer

export const LteTimingAdvanceSchema = type('number.integer >= 0 & number.integer <= 1282')
  .describe(
    'Timing Advance. Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see 3GPP TS 36.213 and 36.211.\n',
  )
  .configure({ ref: 'LteTimingAdvance' })

export type LteTimingAdvance = typeof LteTimingAdvanceSchema.infer

export const TacSchema = type('number.integer >= 0 & number.integer <= 65535')
  .describe('Tracking Area Code (TAC)')
  .configure({ ref: 'Tac' })

export type Tac = typeof TacSchema.infer

export const LteSchema = type({
  cid: EutranCidSchema,
  'localId?': LteLocalIdSchema,
  mcc: MccSchema,
  mnc: MncSchema,
  'nmr?': LteNmrArraySchema,
  'rsrp?': RsrpSchema,
  'rsrq?': RsrqSchema,
  'ta?': LteTimingAdvanceSchema,
  'tac?': TacSchema,
  '+': 'reject',
})
  .describe('LTE measurement')
  .configure({ ref: 'Lte' })

export type Lte = typeof LteSchema.infer

export const UtranCidSchema = type('number.integer >= 0 & number.integer <= 268435455')
  .describe(
    'UTRAN Cell Identifier (UC-Id), 28 bits (12 bits RNC and 16 bits Cell ID). MCC + MNC + CID uniquely identifies the WCDMA cell, LAC is optional.\n',
  )
  .configure({ ref: 'UtranCid' })

export type UtranCid = typeof UtranCidSchema.infer

export const UarfcnSchema = type('number.integer >= 0 & number.integer <= 16383')
  .describe('UTRAN Absolute Radio Frequency (U-ARFCN)')
  .configure({ ref: 'Uarfcn' })

export type Uarfcn = typeof UarfcnSchema.infer

export const TdscdmaLocalIdSchema = type({
  cellParams: CellParamsSchema,
  uarfcn: UarfcnSchema,
  '+': 'reject',
})
  .describe('Local identification parameters of TD-SCDMA serving cell')
  .configure({ ref: 'TdscdmaLocalId' })

export type TdscdmaLocalId = typeof TdscdmaLocalIdSchema.infer

export const PathlossSchema = type('number.integer >= 46 & number.integer <= 158')
  .describe('UTRAN pathloss (dBm)')
  .configure({ ref: 'Pathloss' })

export type Pathloss = typeof PathlossSchema.infer

export const RscpSchema = type('number.integer >= -120 & number.integer <= -25')
  .describe(
    'Received Signal Code Power (RSCP) in dBm. Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.\n',
  )
  .configure({ ref: 'Rscp' })

export type Rscp = typeof RscpSchema.infer

export const TdscdmaNmrSchema = type({
  cellParams: CellParamsSchema,
  'cid?': UtranCidSchema,
  'pathloss?': PathlossSchema,
  'rscp?': RscpSchema,
  uarfcn: UarfcnSchema,
  '+': 'reject',
})
  .describe('TD-SCDMA Network measurement')
  .configure({ ref: 'TdscdmaNmr' })

export type TdscdmaNmr = typeof TdscdmaNmrSchema.infer

export const TdscdmaNmrArraySchema = type(type(TdscdmaNmrSchema).array())
  .and(type('1 <= unknown[] <= 32'))
  .describe('TD-SCDMA Network measurements. Maximum of 8 distinct uarfcn frequencies.')
  .configure({ ref: 'TdscdmaNmrArray' })

export type TdscdmaNmrArray = typeof TdscdmaNmrArraySchema.infer

export const TdscdmaTimingAdvanceSchema = type('number.integer >= 0 & number.integer <= 1530')
  .describe(
    'Timing advance (TA). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.\n',
  )
  .configure({ ref: 'TdscdmaTimingAdvance' })

export type TdscdmaTimingAdvance = typeof TdscdmaTimingAdvanceSchema.infer

export const TdscdmaSchema = type({
  cid: UtranCidSchema,
  'lac?': LacSchema,
  'localId?': TdscdmaLocalIdSchema,
  mcc: MccSchema,
  mnc: MncSchema,
  'nmr?': TdscdmaNmrArraySchema,
  'pathloss?': PathlossSchema,
  'rscp?': RscpSchema,
  'ta?': TdscdmaTimingAdvanceSchema,
  '+': 'reject',
})
  .describe('TD-SCDMA measurement.')
  .configure({ ref: 'Tdscdma' })

export type Tdscdma = typeof TdscdmaSchema.infer

export const PscSchema = type('number.integer >= 0 & number.integer <= 511')
  .describe('Primary Scrambling Code (PSC, Primary CPICH, Primary Control Pilot Channel).')
  .configure({ ref: 'Psc' })

export type Psc = typeof PscSchema.infer

export const UarfcndlSchema = type('number.integer >= 0 & number.integer <= 16383')
  .describe('UTRAN Absolute Radio Frequency Downlink (UARFCN-DL)')
  .configure({ ref: 'Uarfcndl' })

export type Uarfcndl = typeof UarfcndlSchema.infer

export const WcdmaLocalIdSchema = type({ psc: PscSchema, uarfcndl: UarfcndlSchema, '+': 'reject' })
  .describe('Local identification parameters of WCDMA serving cell')
  .configure({ ref: 'WcdmaLocalId' })

export type WcdmaLocalId = typeof WcdmaLocalIdSchema.infer

export const WcdmaNmrSchema = type({
  'cid?': UtranCidSchema,
  'pathloss?': PathlossSchema,
  psc: PscSchema,
  'rscp?': RscpSchema,
  uarfcndl: UarfcndlSchema,
  '+': 'reject',
})
  .describe('WCDMA Network measurement')
  .configure({ ref: 'WcdmaNmr' })

export type WcdmaNmr = typeof WcdmaNmrSchema.infer

export const WcdmaNmrArraySchema = type(type(WcdmaNmrSchema).array())
  .and(type('1 <= unknown[] <= 32'))
  .describe('WCDMA Network measurements. Maximum of 8 distinct uarfcndl frequencies.')
  .configure({ ref: 'WcdmaNmrArray' })

export type WcdmaNmrArray = typeof WcdmaNmrArraySchema.infer

export const WcdmaSchema = type({
  cid: UtranCidSchema,
  'lac?': LacSchema,
  'localId?': WcdmaLocalIdSchema,
  mcc: MccSchema,
  mnc: MncSchema,
  'nmr?': WcdmaNmrArraySchema,
  'pathloss?': PathlossSchema,
  'rscp?': RscpSchema,
  '+': 'reject',
})
  .describe('WCDMA measurement')
  .configure({ ref: 'Wcdma' })

export type Wcdma = typeof WcdmaSchema.infer

export const RssSchema = type('number.integer >= -128 & number.integer <= 0')
  .describe('Received signal level (dBm) at the terminal')
  .configure({ ref: 'Rss' })

export type Rss = typeof RssSchema.infer

export const WlanLocateSchema = type({
  mac: type('string')
    .and(/^((([0-9a-fA-F]{2}:){5})|(([0-9a-fA-F]{2}-){5}))[0-9a-fA-F]{2}$/)
    .describe(
      'The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix "_nomap", the AP should not be used for positioning.\n',
    ),
  'rss?': RssSchema,
  '+': 'reject',
})
  .describe('WLAN measurement')
  .configure({ ref: 'WlanLocate' })

export type WlanLocate = typeof WlanLocateSchema.infer

export const LocateSchema = type({
  'cdma?': type(type(CdmaSchema).array())
    .and(type('1 <= unknown[] <= 16'))
    .describe('CDMA cells (CDMA2000)'),
  'client?': ClientInfoSchema,
  'gsm?': type(type(GsmSchema).array())
    .and(type('1 <= unknown[] <= 16'))
    .describe('GSM cells (GERAN)'),
  'lte?': type(type(LteSchema).array())
    .and(type('1 <= unknown[] <= 16'))
    .describe('LTE cells (E-UTRA, 4G)'),
  'tdscdma?': type(type(TdscdmaSchema).array())
    .and(type('1 <= unknown[] <= 16'))
    .describe('TD-SCDMA cells (UTRA-TDD, 3G UMTS TDD)'),
  'wcdma?': type(type(WcdmaSchema).array())
    .and(type('1 <= unknown[] <= 16'))
    .describe('WCDMA cells (UTRA-FDD, 3G UMTS)'),
  'wlan?': type(type(WlanLocateSchema).array())
    .and(type('1 <= unknown[] <= 256'))
    .describe(
      'WLAN access positions. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell. Alternatively, you can allow fallbacks to less accurate single WLAN AP location estimates by using the setting `fallback=singleWifi`.\n',
    ),
  '+': 'reject',
})
  .describe(
    'Object wrapping the location data submitted in a request for a position. At least one of `gsm`, `wcdma`, `tdscdma`, `lte`, `cdma`, or `wlan` elements is required. Array elements should be unique within the request.\n',
  )
  .configure({ ref: 'Locate' })

export type Locate = typeof LocateSchema.infer

export const LongitudeSchema = type('number >= -180 & number <= 180')
  .describe('Longitude in WGS-84 format, decimal representation ranging from -180 to 180.')
  .configure({ ref: 'Longitude' })

export type Longitude = typeof LongitudeSchema.infer

export const PositionLocateSchema = type({
  accuracy: type('number >= 1').describe(
    'Uncertainty circle radius in meters (degree of confidence according to the `confidence` parameter).',
  ),
  'alt?': type('number').describe(
    'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
  ),
  'altAccuracy?': type('number >= 1').describe(
    'Uncertainty of the altitude estimate in meters (degree of confidence according to the `confidence` parameter). This field superceeds old `altaccuracy`.\n',
  ),
  lat: LatitudeSchema,
  lng: LongitudeSchema,
})
  .describe('Object containing information on a location where a measurement was taken.')
  .configure({ ref: 'PositionLocate' })

export type PositionLocate = typeof PositionLocateSchema.infer

export const UtranCidNmrSchema = type('number.integer >= 0 & number.integer <= 268435455')
  .describe('UTRAN Cell Identifier (UC-Id), 28 bits (12 bits RNC and 16 bits Cell ID).')
  .configure({ ref: 'UtranCidNmr' })

export type UtranCidNmr = typeof UtranCidNmrSchema.infer

export const ConfidenceParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 50 & number.integer <= 99'),
)
export const ContentEncodingParamsSchema = resolver(type("'gzip'"))
export const CorrelationIDParamsSchema = resolver(type('string.uuid'))
export const DesiredParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
      .to("'altitude'[]"),
  ),
)
export const FallbackParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type("'any' | 'area' | 'singleWifi'").array(),
    ),
  ),
)
export const RequestIDParamsSchema = resolver(type('string'))
export const RequiredParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
      .to("'altitude'[]"),
  ),
)

export const CorrelationIDHeaderSchema = resolver(type('string.uuid'))
export const RequestIDHeaderSchema = resolver(type('string'))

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
        type({ location: PositionLocateSchema }).describe(
          'Object wrapper for the response to a location request.',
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
