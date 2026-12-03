import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v3Router = t.router({
  postV3: t.procedure
    .input(
      type({
        'async?': 'boolean',
        'appId?': type('string').describe(
          "The user's project appId. Used together with an external ID to identify the virtual device.",
        ),
        data: type(
          type({
            'payload?': type({}).describe(
              'A free format JSON object.\nThe maximum size is 1000B.\n',
            ),
            'position?': type({
              accuracy: type('number >= 0').describe(
                "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
              ),
              'alt?': type('number').describe(
                'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
              ),
              'altaccuracy?': type('number >= 0').describe(
                "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
              ),
              'confidence?': type('number.integer >= 50 & number.integer <= 95').describe(
                'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
              ),
              'floor?': type({
                id: type('string').describe('The building id'),
                level: type('number >= -999 & number <= 999').describe(
                  'The floor in the building in integer format',
                ),
                name: type('string').describe('The building name'),
              }).describe('The building where the measurements were taken'),
              'heading?': type('number.integer >= 0 & number.integer <= 359').describe(
                'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
              ),
              lat: type('number >= -90 & number <= 90').describe(
                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
              ),
              lng: type('number >= -180 & number <= 180').describe(
                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
              ),
              'satellitecount?': type('number.integer >= 1 & number.integer <= 50').describe(
                "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
              ),
              'speed?': type('number.integer >= 0').describe(
                'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
              ),
              'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
                'Timestamp of the position',
              ),
              'type?': type('string').describe(
                "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
              ),
              'wlancount?': type('number.integer >= 1 & number.integer <= 254').describe(
                "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
              ),
            }).describe('The device location'),
            'scan?': type({
              'bt?': type(
                type(
                  type({
                    'eddystoneId?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
                      )
                      .describe(
                        'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
                      ),
                    'iBeaconId?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length === 28 || ctx.mustBe('exactly 28 characters'),
                      )
                      .describe(
                        'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
                      ),
                    'mac?': type('string')
                      .and(
                        /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                      )
                      .describe(
                        'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
                      ),
                    rss: type('number.integer >= -128 & number.integer <= 0').describe(
                      'Received signal strength (dBm) at the terminal',
                    ),
                    'timestamp?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('Time of the measurement (UTC)'),
                  }).describe(
                    'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 128'))
                .describe('Bluetooth access points'),
              'cdma?': type(
                type(
                  type({
                    'baselat?': type('number >= -90 & number <= 90').describe(
                      'Base station latitude (Optional)',
                    ),
                    'baselng?': type('number >= -180 & number <= 180').describe(
                      'Base station longitude (Optional)',
                    ),
                    bsid: type('number.integer >= 0 & number.integer <= 65535').describe(
                      'Base Station ID, BID',
                    ),
                    'channel?': type('number.integer >= 0 & number.integer <= 2047').describe(
                      'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
                    ),
                    nid: type('number.integer >= 0 & number.integer <= 65535').describe(
                      'Network Id, NID',
                    ),
                    'nmr?': type(
                      type(
                        type({
                          'bsid?': type('number.integer >= 0 & number.integer <= 65535').describe(
                            'Base Station ID (Optional)',
                          ),
                          channel: type('number.integer >= 0 & number.integer <= 2047').describe(
                            'CDMA channel frequency',
                          ),
                          'frequency?': type(
                            'number.integer >= 0 & number.integer <= 2047',
                          ).describe("Deprecated. Use 'channel' instead."),
                          'pilotpower?': type(
                            'number.integer >= -142 & number.integer <= -49',
                          ).describe(
                            'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                          ),
                          pnoffset: type('number.integer >= 0 & number.integer <= 511').describe(
                            'Pseudonoise offset',
                          ),
                        }).describe('CDMA Network measurement'),
                      ).array(),
                    )
                      .and(type('unknown[] <= 32'))
                      .describe('CDMA Network measurements (Optional)'),
                    'pilotpower?': type('number.integer >= -142 & number.integer <= -49').describe(
                      'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                    ),
                    'pnoffset?': type('number.integer >= 0 & number.integer <= 511').describe(
                      'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
                    ),
                    'rz?': type('number.integer >= 0 & number.integer <= 4095').describe(
                      'Registration zone (Optional)',
                    ),
                    sid: type('number.integer >= 1 & number.integer <= 32767').describe(
                      'System Id, SID',
                    ),
                    'timestamp?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('Time of the cell measurement (UTC) (Optional)'),
                  }).describe('CDMA measurement'),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('CDMA cells'),
              'country?': type({
                mcc: type('number.integer >= 200 & number.integer <= 999').describe(
                  'Mobile Country Code',
                ),
              }).describe(
                'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
              ),
              'gps?': type({
                accuracy: type('number >= 0').describe(
                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                ),
                'alt?': type('number').describe(
                  'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                ),
                'altaccuracy?': type('number >= 0').describe(
                  "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                ),
                'heading?': type('number.integer >= 0 & number.integer <= 359').describe(
                  'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                ),
                lat: type('number >= -90 & number <= 90').describe(
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                ),
                lng: type('number >= -180 & number <= 180').describe(
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                ),
                'satellitecount?': type('number.integer >= 1 & number.integer <= 50').describe(
                  "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                ),
                'speed?': type('number.integer >= 0').describe(
                  'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                ),
                'timestamp?': type(
                  'number.integer >= 2 & number.integer <= 4102448400000',
                ).describe('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
              }).describe(
                "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
              ),
              'gsm?': type(
                type(
                  type({
                    'bcch?': type('number.integer >= 0 & number.integer <= 1023').describe(
                      'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
                    ),
                    'bsic?': type('number.integer >= 0 & number.integer <= 63').describe(
                      'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
                    ),
                    cid: type('number.integer >= 0 & number.integer <= 65535').describe(
                      'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
                    ),
                    lac: type('number.integer >= 1 & number.integer <= 65535').describe(
                      'Location Area Code',
                    ),
                    mcc: type('number.integer >= 200 & number.integer <= 999').describe(
                      'Mobile Country Code',
                    ),
                    mnc: type('number.integer >= 0 & number.integer <= 999').describe(
                      'Mobile Network Code',
                    ),
                    'nmr?': type(
                      type(
                        type({
                          bcch: type('number.integer >= 0 & number.integer <= 1023').describe(
                            'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                          ),
                          bsic: type('number.integer >= 0 & number.integer <= 63').describe(
                            'Base Station Identity Code (for instance, color code)',
                          ),
                          'cid?': type('number.integer >= 0 & number.integer <= 65535').describe(
                            'Cell Identifier (Optional)',
                          ),
                          'lac?': type('number.integer >= 1 & number.integer <= 65535').describe(
                            'Location Area Code (Optional)',
                          ),
                          'rxlevel?': type(
                            'number.integer >= -110 & number.integer <= -25',
                          ).describe(
                            'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                          ),
                        }).describe('GSM Network measurement'),
                      ).array(),
                    )
                      .and(type('unknown[] <= 16'))
                      .describe('Network measurements (Optional)'),
                    'rxlevel?': type('number.integer >= -110 & number.integer <= -25').describe(
                      'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                    ),
                    'ta?': type('number.integer >= 0 & number.integer <= 63').describe(
                      'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
                    ),
                    'timestamp?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('Time of the cell measurement (UTC) (Optional)'),
                  }).describe('GSM measurement'),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('GSM cells (GERAN)'),
              'lte?': type(
                type(
                  type({
                    cid: type('number.integer >= 0 & number.integer <= 268435455').describe(
                      'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
                    ),
                    'earfcn?': type('number.integer >= 0 & number.integer <= 65535').describe(
                      'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
                    ),
                    mcc: type('number.integer >= 200 & number.integer <= 999').describe(
                      'Mobile Country Code',
                    ),
                    mnc: type('number.integer >= 0 & number.integer <= 999').describe(
                      'Mobile Network Code',
                    ),
                    'nmr?': type(
                      type(
                        type({
                          'cid?': type(
                            'number.integer >= 0 & number.integer <= 268435455',
                          ).describe('E-UTRA Cell Identifier (Optional)'),
                          earfcn: type('number.integer >= 0 & number.integer <= 65535').describe(
                            'Evolved Absolute Radio Frequency Channel',
                          ),
                          pci: type('number.integer >= 0 & number.integer <= 503').describe(
                            'Physical Cell Identity',
                          ),
                          'rsrp?': type('number.integer >= -140 & number.integer <= -44').describe(
                            'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                          ),
                          'rsrq?': type('number >= -19.5 & number <= -3').describe(
                            'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                          ),
                        }).describe('LTE Network measurement'),
                      ).array(),
                    )
                      .and(type('unknown[] <= 16'))
                      .describe('Network measurements (Optional)'),
                    'pci?': type('number.integer >= 0 & number.integer <= 503').describe(
                      'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
                    ),
                    'rsrp?': type('number.integer >= -140 & number.integer <= -44').describe(
                      'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                    ),
                    'rsrq?': type('number >= -19.5 & number <= -3').describe(
                      'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                    ),
                    'ta?': type('number.integer >= 0 & number.integer <= 1282').describe(
                      'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
                    ),
                    'tac?': type('number.integer >= 0 & number.integer <= 65535').describe(
                      'Tracking Area Code (Optional)',
                    ),
                    'timestamp?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('Time of the cell measurement (UTC) (Optional)'),
                  }).describe('LTE measurement'),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('LTE cells (E-UTRA, 4G)'),
              'tdscdma?': type(
                type(
                  type({
                    'cellparams?': type('number.integer >= 0 & number.integer <= 127').describe(
                      'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
                    ),
                    cid: type('number.integer >= 0 & number.integer <= 268435455').describe(
                      'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
                    ),
                    'lac?': type('number.integer >= 1 & number.integer <= 65535').describe(
                      'Location Area Code (Optional)',
                    ),
                    mcc: type('number.integer >= 200 & number.integer <= 999').describe(
                      'Mobile Country Code',
                    ),
                    mnc: type('number.integer >= 0 & number.integer <= 999').describe(
                      'Mobile Network Code',
                    ),
                    'nmr?': type(
                      type(
                        type({
                          cellparams: type('number.integer >= 0 & number.integer <= 127').describe(
                            'Cell Parameters ID (CDMA Spreading Code ID)',
                          ),
                          'cid?': type(
                            'number.integer >= 0 & number.integer <= 268435455',
                          ).describe('Cell Identifier (uc-id) (Optional)'),
                          'pathloss?': type(
                            'number.integer >= 46 & number.integer <= 158',
                          ).describe(
                            'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                          ),
                          'rscp?': type('number.integer >= -120 & number.integer <= -25').describe(
                            'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                          ),
                          uarfcn: type('number.integer >= 0 & number.integer <= 16383').describe(
                            'Carrier frequency of a UTRA-TDD Serving Cell',
                          ),
                        }).describe('TD-SCDMA Network measurement'),
                      ).array(),
                    )
                      .and(type('unknown[] <= 256'))
                      .describe(
                        'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                      ),
                    'pathloss?': type('number.integer >= 46 & number.integer <= 158').describe(
                      'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                    ),
                    'rscp?': type('number.integer >= -120 & number.integer <= -25').describe(
                      'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                    ),
                    'ta?': type('number.integer >= 0 & number.integer <= 1530').describe(
                      'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
                    ),
                    'timestamp?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('Time of the cell measurement (UTC) (Optional)'),
                    'uarfcn?': type('number.integer >= 0 & number.integer <= 16383').describe(
                      'Carrier frequency of a UTRA-TDD Serving Cell (Optional, you must specify a value for this item when you specify a value for cellparams).',
                    ),
                  }).describe('TD-SCDMA measurement'),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('TD-SCDMA cell (UTRA-TDD, 3G UMTS TDD)'),
              'wcdma?': type(
                type(
                  type({
                    cid: type('number.integer >= 0 & number.integer <= 268435455').describe(
                      'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
                    ),
                    'lac?': type('number.integer >= 1 & number.integer <= 65535').describe(
                      'Location Area Code (Optional)',
                    ),
                    mcc: type('number.integer >= 200 & number.integer <= 999').describe(
                      'Mobile Country Code',
                    ),
                    mnc: type('number.integer >= 0 & number.integer <= 999').describe(
                      'Mobile Network Code',
                    ),
                    'nmr?': type(
                      type(
                        type({
                          'cid?': type(
                            'number.integer >= 0 & number.integer <= 268435455',
                          ).describe('UTRAN Cell Identifier (uc-id) (Optional)'),
                          'pathloss?': type(
                            'number.integer >= 46 & number.integer <= 158',
                          ).describe('UTRAN path loss (dB) (Optional).'),
                          psc: type('number.integer >= 0 & number.integer <= 511').describe(
                            'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                          ),
                          'rscp?': type('number.integer >= -120 & number.integer <= -25').describe(
                            'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                          ),
                          uarfcndl: type('number.integer >= 0 & number.integer <= 16383').describe(
                            'Downlink frequency of a UTRA-FDD Serving Cell',
                          ),
                        }).describe('WCDMA Network measurement'),
                      ).array(),
                    )
                      .and(type('unknown[] <= 256'))
                      .describe(
                        'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                      ),
                    'pathloss?': type('number.integer >= 46 & number.integer <= 158').describe(
                      'UTRAN path loss (dB) (Optional).',
                    ),
                    'psc?': type('number.integer >= 0 & number.integer <= 511').describe(
                      'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
                    ),
                    'rscp?': type('number.integer >= -120 & number.integer <= -25').describe(
                      'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                    ),
                    'timestamp?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('Time of the cell measurement (UTC) (Optional)'),
                    'uarfcndl?': type('number.integer >= 0 & number.integer <= 16383').describe(
                      'Downlink frequency of a UTRA-FDD Serving Cell (Optional, you must specify a value for this item when you specify a value for psc).',
                    ),
                  }).describe('WCDMA measurement'),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('WCDMA cells (UTRA-FDD, 3G UMTS)'),
              'wlan?': type(
                type(
                  type({
                    'band?': type('2.4 | 3.65 | 5').describe(
                      'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                    ),
                    mac: type('string')
                      .and(
                        /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                      )
                      .describe(
                        "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                      ),
                    'powrx?': type('number.integer >= -128 & number.integer <= 0').describe(
                      'Received signal level (dBm) at the terminal (Optional)',
                    ),
                    'timestamp?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('Time of the wlan measurement (UTC) (Optional)'),
                  }).describe('WLAN measurement'),
                ).array(),
              )
                .and(type('unknown[] <= 128'))
                .describe('WLAN access points'),
            }).describe('Radio measurements used for positioning or radio map contribution.\n'),
            'system?': type({
              'client?': type({
                'accelerometerSensorRange?': type(
                  type('number.integer >= -1000 & number.integer <= 1000').array(),
                )
                  .and(type('unknown[] <= 5'))
                  .describe(
                    'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                  ),
                'diagnosticscode?': type('number').describe('Device diagnostics code.'),
                'diskquota?': type('number >= 0').describe('Available disk quota in kilobytes.'),
                'firmware?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
                  )
                  .describe('Device firmware version information'),
                'hasAccelerometerSensor?': type('boolean').describe(
                  'True if a device has a sensor to measure acceleration.',
                ),
                'hasAttachSensor?': type('boolean').describe(
                  'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                ),
                'hasHumiditySensor?': type('boolean').describe(
                  'True if a device has a sensor to measure humidity.',
                ),
                'hasNoBattery?': type('boolean').describe('False if a device has a battery.'),
                'hasPressureSensor?': type('boolean').describe(
                  'True if a device has a sensor to measure pressure.',
                ),
                'hasTamperSensor?': type('boolean').describe(
                  'True if a device has a sensor to detect if device is disassembled.',
                ),
                'hasTemperatureSensor?': type('boolean').describe(
                  'True if a device has a sensor to measure temperature.',
                ),
                'homenetwork?': type(
                  type(
                    type({
                      'mcc?': type('number.integer >= 200 & number.integer <= 999').describe(
                        'Mobile Country Code',
                      ),
                      'mnc?': type('number.integer >= 0 & number.integer <= 999').describe(
                        'Mobile Network Code',
                      ),
                      'nid?': type('number.integer >= 0 & number.integer <= 65535').describe(
                        'Network Id, NID',
                      ),
                      'sid?': type('number.integer >= 1 & number.integer <= 32767').describe(
                        'System Id, SID',
                      ),
                    }).describe(
                      'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                    ),
                  ).array(),
                )
                  .and(type('unknown[] <= 2'))
                  .describe(
                    'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                  ),
                'manufacturer?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Manufacturer of the device (hardware)'),
                'model?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Model of the device (hardware)'),
                'modules?': type(
                  type(
                    type({
                      'firmwareVersion?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
                        )
                        .describe('Installed firmware version'),
                      'manufacturer?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        )
                        .describe('Manufacturer name'),
                      'model?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        )
                        .describe('Model or chip name'),
                    }).describe('Software information of an updateable chip.'),
                  ).array(),
                )
                  .and(type('unknown[] <= 10'))
                  .describe('Software information of all updateable chips.'),
                'name?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Name of the client software accessing the HERE API'),
                'platform?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe(
                    'Software platform information of the device, for example operating system name and version.',
                  ),
                'version?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
                  )
                  .describe(
                    'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                  ),
              }).describe('Information about the client device.\n'),
              'iccid?': type('string')
                .narrow(
                  (data, ctx) => [...data].length >= 18 || ctx.mustBe('at least 18 characters'),
                )
                .narrow(
                  (data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'),
                )
                .describe('SIM card integrated circuit card identifier (ICCID)'),
              'imsi?': type('string')
                .and(/^[0-9]{1,15}$/)
                .describe("The IMSI of the device's SIM card.\n"),
              'mode?': type("'unknown' | 'normal' | 'flight' | 'transport' | 'sleep'").describe(
                "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
              ),
              'phoneNumber?': type('string')
                .and(/^\+[1-9]\d{1,14}$/)
                .describe(
                  'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                ),
              'reportedSensorData?': type({
                'accelerationG?': type('number >= -100 & number <= 100').describe(
                  'A g-force value of acceleration.',
                ),
                'batteryIsCharging?': type('boolean').describe(
                  'True if device battery is charging.',
                ),
                'batteryLevel?': type('number.integer >= 0 & number.integer <= 100').describe(
                  'A value of percentage battery level.',
                ),
                'deviceIsAttached?': type('boolean').describe(
                  'True if device is attached to an object.',
                ),
                'deviceIsStationary?': type('boolean').describe(
                  "True if device hasn't detected movement.",
                ),
                'deviceIsTampered?': type('boolean').describe('True if device is tampered.'),
                'pressureHpa?': type('number >= 300 & number <= 1500').describe(
                  'A value of pressure in hectopascal.',
                ),
                'relativeHumidity?': type('number >= 0 & number <= 100').describe(
                  'A value of relative humidity in percent.',
                ),
                'temperatureC?': type('number >= -70 & number <= 100').describe(
                  'A value of temperature in celcius.',
                ),
                'tiltDegree?': type('number').describe('A value of tilt in degrees.'),
              }).describe('The last known device sensor data reported by the device.\n'),
              'stateVersion?': type('number.integer >= 0').describe(
                'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
              ),
            }).describe(
              'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
            ),
            timestamp: type('number.integer >= 2 & number.integer <= 4102448400000').describe(
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
            ),
          }),
        ).array(),
        'id?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Tracking ID or application specific external ID, needed only if ingesting on behalf of another device.',
          ),
      }),
    )
    .output(
      type({
        'payload?': type({}).describe('A free format JSON object.\nThe maximum size is 1000B.\n'),
        'system?': type({
          'detectOutliers?': type('boolean').describe(
            'A boolean value that sets outlier detection on or off',
          ),
          'disableTracking?': type({
            'periods?': type(
              type(
                type({
                  'begin?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                  ),
                  'end?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                  ),
                }),
              ).array(),
            )
              .and(type('0 <= unknown[] <= 1'))
              .describe(
                'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
              ),
            'position?': type(
              type(
                type("'all'").describe(
                  'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                ),
              ).or(
                type(
                  type(
                    type(
                      "'bt' | 'country' | 'gsm' | 'wcdma' | 'tdscdma' | 'lte' | 'cdma' | 'wlan' | 'gps'",
                    ).describe(
                      'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                    ),
                  ).array(),
                ).and(type('unknown[] >= 1')),
              ),
            )
              .or(
                type("''").describe(
                  'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                ),
              )
              .describe('Define position methods to be disabled'),
            'sensors?': type(
              type(
                type("'all'").describe(
                  'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                ),
              ).or(
                type(
                  type(
                    type(
                      "'accelerationG' | 'deviceIsAttached' | 'deviceIsStationary' | 'batteryIsCharging' | 'batteryLevel' | 'pressureHpa' | 'relativeHumidity' | 'deviceIsTampered' | 'temperatureC' | 'tiltDegree'",
                    ).describe(
                      'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                    ),
                  ).array(),
                ).and(type('unknown[] >= 1')),
              ),
            )
              .or(
                type("''").describe(
                  'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                ),
              )
              .describe('Define sensors to be disabled'),
          }).describe(
            'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
          ),
          lastModifiedGeofenceTimestamp: type(
            'number.integer >= 0 & number.integer <= 4102448400000',
          ).describe(
            "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
          ),
          'rate?': type({
            'distanceM?': type('number >= 0').describe(
              'Send an update if the device has moved farther than the specified distance in meters',
            ),
            'sampleMs?': type('number >= 0').describe(
              'The rate at which to sample signals in milliseconds',
            ),
            'sendMs?': type('number >= 0').describe(
              'The rate at which to send sample results in milliseconds',
            ),
          }).describe(
            'This can be used to specify the rates at which the device performs certain tasks.',
          ),
          'sensorAlarmConfig?': type({
            'alertAccelerationGMax?': type('number').describe(
              'An upper threshold value for acceleration in g-forces.',
            ),
            'alertAccelerationGMin?': type('number').describe(
              'A lower threshold value for acceleration in g-forces.',
            ),
            'alertBatteryLevelPMax?': type('number').describe(
              'An upper threshold value for battery level percentage.',
            ),
            'alertBatteryLevelPMin?': type('number').describe(
              'A lower threshold value for battery level percentage.',
            ),
            'alertPressureHpaMax?': type('number').describe(
              'An upper threshold value for pressure in hectopascals.',
            ),
            'alertPressureHpaMin?': type('number').describe(
              'A lower threshold value for pressure in hectopascals.',
            ),
            'alertRelativeHumidityMax?': type('number').describe(
              'An upper threshold value for relative humidity percentage.',
            ),
            'alertRelativeHumidityMin?': type('number').describe(
              'A lower threshold value for relative humidity percentage.',
            ),
            'alertTemperatureCMax?': type('number').describe(
              'An upper threshold value for temperature in degrees Celsius.',
            ),
            'alertTemperatureCMin?': type('number').describe(
              'A lower threshold value for temperature in degrees Celsius.',
            ),
            'alertTiltDegreeMax?': type('number').describe(
              'An upper threshold value for tilt in degrees.',
            ),
            'alertTiltDegreeMin?': type('number').describe(
              'A lower threshold value for tilt in degrees.',
            ),
            'isAttachAlertEnabled?': type('boolean').describe(
              'True if attach sensor alert in device is enabled.',
            ),
            'isTamperAlertEnabled?': type('boolean').describe(
              'True if tamper sensor alert in device is enabled.',
            ),
          }).describe('The device sensors alarm configuration.\n'),
          'sensorLoggingConfigurations?': type(
            type(
              type({
                'samplingFrequency?': type('number >= 1').describe(
                  'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                ),
                type: type(
                  "'acceleration' | 'pressure' | 'temperature' | 'humidity' | 'gnss'",
                ).describe('Type of single sensor logging configuration'),
                '+': 'reject',
              }),
            ).array(),
          )
            .and(type('0 <= unknown[] <= 5'))
            .describe('An array of objects that holds sensor logging configurations'),
          'sensorLoggingEnabled?': type('boolean').describe(
            'Flag that sets sensor logging on or off',
          ),
          stateVersion: type('number.integer >= 0').describe(
            'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
          ),
          'syncGeofences?': type('boolean').describe(
            'A boolean value that sets efficient geofencing on or off',
          ),
          'wlanConfigurations?': type(
            type(
              type({
                'password?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
                  )
                  .describe(
                    "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                  ),
                securityMode: type("'none' | 'wpa2psk'").describe('Selected security mode'),
                ssid: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
                  )
                  .describe(
                    'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                  ),
                'ssidIsHidden?': type('boolean').describe('Flag that informs if SSID is hidden'),
                '+': 'reject',
              }),
            ).array(),
          )
            .and(type('0 <= unknown[] <= 10'))
            .describe('An array of objects that holds wlan configurations'),
          'wlanConnectivityEnabled?': type('boolean').describe(
            'A boolean value that sets wlan connectivity on or off',
          ),
        }).describe('Contains device configuration settings.\n'),
        'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
        ),
      }).describe('The desired shadow of the device.\n'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3Batch: t.procedure
    .input(
      type({
        'appId?': type('string').describe(
          "The user's project appId. Used together with an external ID to identify the virtual devices.",
        ),
        data: type(
          type(
            type({
              'payload?': type({}).describe(
                'A free format JSON object.\nThe maximum size is 1000B.\n',
              ),
              'position?': type({
                accuracy: type('number >= 0').describe(
                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                ),
                'alt?': type('number').describe(
                  'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                ),
                'altaccuracy?': type('number >= 0').describe(
                  "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                ),
                'confidence?': type('number.integer >= 50 & number.integer <= 95').describe(
                  'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                ),
                'floor?': type({
                  id: type('string').describe('The building id'),
                  level: type('number >= -999 & number <= 999').describe(
                    'The floor in the building in integer format',
                  ),
                  name: type('string').describe('The building name'),
                }).describe('The building where the measurements were taken'),
                'heading?': type('number.integer >= 0 & number.integer <= 359').describe(
                  'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                ),
                lat: type('number >= -90 & number <= 90').describe(
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                ),
                lng: type('number >= -180 & number <= 180').describe(
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                ),
                'satellitecount?': type('number.integer >= 1 & number.integer <= 50').describe(
                  "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                ),
                'speed?': type('number.integer >= 0').describe(
                  'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                ),
                'timestamp?': type(
                  'number.integer >= 2 & number.integer <= 4102448400000',
                ).describe('Timestamp of the position'),
                'type?': type('string').describe(
                  "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                ),
                'wlancount?': type('number.integer >= 1 & number.integer <= 254').describe(
                  "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                ),
              }).describe('The device location'),
              'scan?': type({
                'bt?': type(
                  type(
                    type({
                      'eddystoneId?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
                        )
                        .describe(
                          'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
                        ),
                      'iBeaconId?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length === 28 || ctx.mustBe('exactly 28 characters'),
                        )
                        .describe(
                          'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
                        ),
                      'mac?': type('string')
                        .and(
                          /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                        )
                        .describe(
                          'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
                        ),
                      rss: type('number.integer >= -128 & number.integer <= 0').describe(
                        'Received signal strength (dBm) at the terminal',
                      ),
                      'timestamp?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Time of the measurement (UTC)'),
                    }).describe(
                      'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
                    ),
                  ).array(),
                )
                  .and(type('unknown[] <= 128'))
                  .describe('Bluetooth access points'),
                'cdma?': type(
                  type(
                    type({
                      'baselat?': type('number >= -90 & number <= 90').describe(
                        'Base station latitude (Optional)',
                      ),
                      'baselng?': type('number >= -180 & number <= 180').describe(
                        'Base station longitude (Optional)',
                      ),
                      bsid: type('number.integer >= 0 & number.integer <= 65535').describe(
                        'Base Station ID, BID',
                      ),
                      'channel?': type('number.integer >= 0 & number.integer <= 2047').describe(
                        'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
                      ),
                      nid: type('number.integer >= 0 & number.integer <= 65535').describe(
                        'Network Id, NID',
                      ),
                      'nmr?': type(
                        type(
                          type({
                            'bsid?': type('number.integer >= 0 & number.integer <= 65535').describe(
                              'Base Station ID (Optional)',
                            ),
                            channel: type('number.integer >= 0 & number.integer <= 2047').describe(
                              'CDMA channel frequency',
                            ),
                            'frequency?': type(
                              'number.integer >= 0 & number.integer <= 2047',
                            ).describe("Deprecated. Use 'channel' instead."),
                            'pilotpower?': type(
                              'number.integer >= -142 & number.integer <= -49',
                            ).describe(
                              'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                            ),
                            pnoffset: type('number.integer >= 0 & number.integer <= 511').describe(
                              'Pseudonoise offset',
                            ),
                          }).describe('CDMA Network measurement'),
                        ).array(),
                      )
                        .and(type('unknown[] <= 32'))
                        .describe('CDMA Network measurements (Optional)'),
                      'pilotpower?': type(
                        'number.integer >= -142 & number.integer <= -49',
                      ).describe(
                        'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                      ),
                      'pnoffset?': type('number.integer >= 0 & number.integer <= 511').describe(
                        'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
                      ),
                      'rz?': type('number.integer >= 0 & number.integer <= 4095').describe(
                        'Registration zone (Optional)',
                      ),
                      sid: type('number.integer >= 1 & number.integer <= 32767').describe(
                        'System Id, SID',
                      ),
                      'timestamp?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Time of the cell measurement (UTC) (Optional)'),
                    }).describe('CDMA measurement'),
                  ).array(),
                )
                  .and(type('unknown[] <= 16'))
                  .describe('CDMA cells'),
                'country?': type({
                  mcc: type('number.integer >= 200 & number.integer <= 999').describe(
                    'Mobile Country Code',
                  ),
                }).describe(
                  'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
                ),
                'gps?': type({
                  accuracy: type('number >= 0').describe(
                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                  ),
                  'alt?': type('number').describe(
                    'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                  ),
                  'altaccuracy?': type('number >= 0').describe(
                    "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                  ),
                  'heading?': type('number.integer >= 0 & number.integer <= 359').describe(
                    'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                  ),
                  lat: type('number >= -90 & number <= 90').describe(
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  ),
                  lng: type('number >= -180 & number <= 180').describe(
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  ),
                  'satellitecount?': type('number.integer >= 1 & number.integer <= 50').describe(
                    "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                  ),
                  'speed?': type('number.integer >= 0').describe(
                    'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                  ),
                  'timestamp?': type(
                    'number.integer >= 2 & number.integer <= 4102448400000',
                  ).describe('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                }).describe(
                  "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
                ),
                'gsm?': type(
                  type(
                    type({
                      'bcch?': type('number.integer >= 0 & number.integer <= 1023').describe(
                        'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
                      ),
                      'bsic?': type('number.integer >= 0 & number.integer <= 63').describe(
                        'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
                      ),
                      cid: type('number.integer >= 0 & number.integer <= 65535').describe(
                        'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
                      ),
                      lac: type('number.integer >= 1 & number.integer <= 65535').describe(
                        'Location Area Code',
                      ),
                      mcc: type('number.integer >= 200 & number.integer <= 999').describe(
                        'Mobile Country Code',
                      ),
                      mnc: type('number.integer >= 0 & number.integer <= 999').describe(
                        'Mobile Network Code',
                      ),
                      'nmr?': type(
                        type(
                          type({
                            bcch: type('number.integer >= 0 & number.integer <= 1023').describe(
                              'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                            ),
                            bsic: type('number.integer >= 0 & number.integer <= 63').describe(
                              'Base Station Identity Code (for instance, color code)',
                            ),
                            'cid?': type('number.integer >= 0 & number.integer <= 65535').describe(
                              'Cell Identifier (Optional)',
                            ),
                            'lac?': type('number.integer >= 1 & number.integer <= 65535').describe(
                              'Location Area Code (Optional)',
                            ),
                            'rxlevel?': type(
                              'number.integer >= -110 & number.integer <= -25',
                            ).describe(
                              'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                            ),
                          }).describe('GSM Network measurement'),
                        ).array(),
                      )
                        .and(type('unknown[] <= 16'))
                        .describe('Network measurements (Optional)'),
                      'rxlevel?': type('number.integer >= -110 & number.integer <= -25').describe(
                        'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                      ),
                      'ta?': type('number.integer >= 0 & number.integer <= 63').describe(
                        'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
                      ),
                      'timestamp?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Time of the cell measurement (UTC) (Optional)'),
                    }).describe('GSM measurement'),
                  ).array(),
                )
                  .and(type('unknown[] <= 16'))
                  .describe('GSM cells (GERAN)'),
                'lte?': type(
                  type(
                    type({
                      cid: type('number.integer >= 0 & number.integer <= 268435455').describe(
                        'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
                      ),
                      'earfcn?': type('number.integer >= 0 & number.integer <= 65535').describe(
                        'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
                      ),
                      mcc: type('number.integer >= 200 & number.integer <= 999').describe(
                        'Mobile Country Code',
                      ),
                      mnc: type('number.integer >= 0 & number.integer <= 999').describe(
                        'Mobile Network Code',
                      ),
                      'nmr?': type(
                        type(
                          type({
                            'cid?': type(
                              'number.integer >= 0 & number.integer <= 268435455',
                            ).describe('E-UTRA Cell Identifier (Optional)'),
                            earfcn: type('number.integer >= 0 & number.integer <= 65535').describe(
                              'Evolved Absolute Radio Frequency Channel',
                            ),
                            pci: type('number.integer >= 0 & number.integer <= 503').describe(
                              'Physical Cell Identity',
                            ),
                            'rsrp?': type(
                              'number.integer >= -140 & number.integer <= -44',
                            ).describe(
                              'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                            ),
                            'rsrq?': type('number >= -19.5 & number <= -3').describe(
                              'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                            ),
                          }).describe('LTE Network measurement'),
                        ).array(),
                      )
                        .and(type('unknown[] <= 16'))
                        .describe('Network measurements (Optional)'),
                      'pci?': type('number.integer >= 0 & number.integer <= 503').describe(
                        'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
                      ),
                      'rsrp?': type('number.integer >= -140 & number.integer <= -44').describe(
                        'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                      ),
                      'rsrq?': type('number >= -19.5 & number <= -3').describe(
                        'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                      ),
                      'ta?': type('number.integer >= 0 & number.integer <= 1282').describe(
                        'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
                      ),
                      'tac?': type('number.integer >= 0 & number.integer <= 65535').describe(
                        'Tracking Area Code (Optional)',
                      ),
                      'timestamp?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Time of the cell measurement (UTC) (Optional)'),
                    }).describe('LTE measurement'),
                  ).array(),
                )
                  .and(type('unknown[] <= 16'))
                  .describe('LTE cells (E-UTRA, 4G)'),
                'tdscdma?': type(
                  type(
                    type({
                      'cellparams?': type('number.integer >= 0 & number.integer <= 127').describe(
                        'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
                      ),
                      cid: type('number.integer >= 0 & number.integer <= 268435455').describe(
                        'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
                      ),
                      'lac?': type('number.integer >= 1 & number.integer <= 65535').describe(
                        'Location Area Code (Optional)',
                      ),
                      mcc: type('number.integer >= 200 & number.integer <= 999').describe(
                        'Mobile Country Code',
                      ),
                      mnc: type('number.integer >= 0 & number.integer <= 999').describe(
                        'Mobile Network Code',
                      ),
                      'nmr?': type(
                        type(
                          type({
                            cellparams: type(
                              'number.integer >= 0 & number.integer <= 127',
                            ).describe('Cell Parameters ID (CDMA Spreading Code ID)'),
                            'cid?': type(
                              'number.integer >= 0 & number.integer <= 268435455',
                            ).describe('Cell Identifier (uc-id) (Optional)'),
                            'pathloss?': type(
                              'number.integer >= 46 & number.integer <= 158',
                            ).describe(
                              'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                            ),
                            'rscp?': type(
                              'number.integer >= -120 & number.integer <= -25',
                            ).describe(
                              'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                            ),
                            uarfcn: type('number.integer >= 0 & number.integer <= 16383').describe(
                              'Carrier frequency of a UTRA-TDD Serving Cell',
                            ),
                          }).describe('TD-SCDMA Network measurement'),
                        ).array(),
                      )
                        .and(type('unknown[] <= 256'))
                        .describe(
                          'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                        ),
                      'pathloss?': type('number.integer >= 46 & number.integer <= 158').describe(
                        'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                      ),
                      'rscp?': type('number.integer >= -120 & number.integer <= -25').describe(
                        'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                      ),
                      'ta?': type('number.integer >= 0 & number.integer <= 1530').describe(
                        'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
                      ),
                      'timestamp?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Time of the cell measurement (UTC) (Optional)'),
                      'uarfcn?': type('number.integer >= 0 & number.integer <= 16383').describe(
                        'Carrier frequency of a UTRA-TDD Serving Cell (Optional, you must specify a value for this item when you specify a value for cellparams).',
                      ),
                    }).describe('TD-SCDMA measurement'),
                  ).array(),
                )
                  .and(type('unknown[] <= 16'))
                  .describe('TD-SCDMA cell (UTRA-TDD, 3G UMTS TDD)'),
                'wcdma?': type(
                  type(
                    type({
                      cid: type('number.integer >= 0 & number.integer <= 268435455').describe(
                        'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
                      ),
                      'lac?': type('number.integer >= 1 & number.integer <= 65535').describe(
                        'Location Area Code (Optional)',
                      ),
                      mcc: type('number.integer >= 200 & number.integer <= 999').describe(
                        'Mobile Country Code',
                      ),
                      mnc: type('number.integer >= 0 & number.integer <= 999').describe(
                        'Mobile Network Code',
                      ),
                      'nmr?': type(
                        type(
                          type({
                            'cid?': type(
                              'number.integer >= 0 & number.integer <= 268435455',
                            ).describe('UTRAN Cell Identifier (uc-id) (Optional)'),
                            'pathloss?': type(
                              'number.integer >= 46 & number.integer <= 158',
                            ).describe('UTRAN path loss (dB) (Optional).'),
                            psc: type('number.integer >= 0 & number.integer <= 511').describe(
                              'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                            ),
                            'rscp?': type(
                              'number.integer >= -120 & number.integer <= -25',
                            ).describe(
                              'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                            ),
                            uarfcndl: type(
                              'number.integer >= 0 & number.integer <= 16383',
                            ).describe('Downlink frequency of a UTRA-FDD Serving Cell'),
                          }).describe('WCDMA Network measurement'),
                        ).array(),
                      )
                        .and(type('unknown[] <= 256'))
                        .describe(
                          'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                        ),
                      'pathloss?': type('number.integer >= 46 & number.integer <= 158').describe(
                        'UTRAN path loss (dB) (Optional).',
                      ),
                      'psc?': type('number.integer >= 0 & number.integer <= 511').describe(
                        'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
                      ),
                      'rscp?': type('number.integer >= -120 & number.integer <= -25').describe(
                        'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                      ),
                      'timestamp?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Time of the cell measurement (UTC) (Optional)'),
                      'uarfcndl?': type('number.integer >= 0 & number.integer <= 16383').describe(
                        'Downlink frequency of a UTRA-FDD Serving Cell (Optional, you must specify a value for this item when you specify a value for psc).',
                      ),
                    }).describe('WCDMA measurement'),
                  ).array(),
                )
                  .and(type('unknown[] <= 16'))
                  .describe('WCDMA cells (UTRA-FDD, 3G UMTS)'),
                'wlan?': type(
                  type(
                    type({
                      'band?': type('2.4 | 3.65 | 5').describe(
                        'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                      ),
                      mac: type('string')
                        .and(
                          /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                        )
                        .describe(
                          "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                        ),
                      'powrx?': type('number.integer >= -128 & number.integer <= 0').describe(
                        'Received signal level (dBm) at the terminal (Optional)',
                      ),
                      'timestamp?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Time of the wlan measurement (UTC) (Optional)'),
                    }).describe('WLAN measurement'),
                  ).array(),
                )
                  .and(type('unknown[] <= 128'))
                  .describe('WLAN access points'),
              }).describe('Radio measurements used for positioning or radio map contribution.\n'),
              'system?': type({
                'client?': type({
                  'accelerometerSensorRange?': type(
                    type('number.integer >= -1000 & number.integer <= 1000').array(),
                  )
                    .and(type('unknown[] <= 5'))
                    .describe(
                      'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                    ),
                  'diagnosticscode?': type('number').describe('Device diagnostics code.'),
                  'diskquota?': type('number >= 0').describe('Available disk quota in kilobytes.'),
                  'firmware?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
                    )
                    .describe('Device firmware version information'),
                  'hasAccelerometerSensor?': type('boolean').describe(
                    'True if a device has a sensor to measure acceleration.',
                  ),
                  'hasAttachSensor?': type('boolean').describe(
                    'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                  ),
                  'hasHumiditySensor?': type('boolean').describe(
                    'True if a device has a sensor to measure humidity.',
                  ),
                  'hasNoBattery?': type('boolean').describe('False if a device has a battery.'),
                  'hasPressureSensor?': type('boolean').describe(
                    'True if a device has a sensor to measure pressure.',
                  ),
                  'hasTamperSensor?': type('boolean').describe(
                    'True if a device has a sensor to detect if device is disassembled.',
                  ),
                  'hasTemperatureSensor?': type('boolean').describe(
                    'True if a device has a sensor to measure temperature.',
                  ),
                  'homenetwork?': type(
                    type(
                      type({
                        'mcc?': type('number.integer >= 200 & number.integer <= 999').describe(
                          'Mobile Country Code',
                        ),
                        'mnc?': type('number.integer >= 0 & number.integer <= 999').describe(
                          'Mobile Network Code',
                        ),
                        'nid?': type('number.integer >= 0 & number.integer <= 65535').describe(
                          'Network Id, NID',
                        ),
                        'sid?': type('number.integer >= 1 & number.integer <= 32767').describe(
                          'System Id, SID',
                        ),
                      }).describe(
                        'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                      ),
                    ).array(),
                  )
                    .and(type('unknown[] <= 2'))
                    .describe(
                      'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                    ),
                  'manufacturer?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Manufacturer of the device (hardware)'),
                  'model?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Model of the device (hardware)'),
                  'modules?': type(
                    type(
                      type({
                        'firmwareVersion?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
                          )
                          .describe('Installed firmware version'),
                        'manufacturer?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe('Manufacturer name'),
                        'model?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe('Model or chip name'),
                      }).describe('Software information of an updateable chip.'),
                    ).array(),
                  )
                    .and(type('unknown[] <= 10'))
                    .describe('Software information of all updateable chips.'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Name of the client software accessing the HERE API'),
                  'platform?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe(
                      'Software platform information of the device, for example operating system name and version.',
                    ),
                  'version?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
                    )
                    .describe(
                      'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                    ),
                }).describe('Information about the client device.\n'),
                'iccid?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 18 || ctx.mustBe('at least 18 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'),
                  )
                  .describe('SIM card integrated circuit card identifier (ICCID)'),
                'imsi?': type('string')
                  .and(/^[0-9]{1,15}$/)
                  .describe("The IMSI of the device's SIM card.\n"),
                'mode?': type("'unknown' | 'normal' | 'flight' | 'transport' | 'sleep'").describe(
                  "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                ),
                'phoneNumber?': type('string')
                  .and(/^\+[1-9]\d{1,14}$/)
                  .describe(
                    'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                  ),
                'reportedSensorData?': type({
                  'accelerationG?': type('number >= -100 & number <= 100').describe(
                    'A g-force value of acceleration.',
                  ),
                  'batteryIsCharging?': type('boolean').describe(
                    'True if device battery is charging.',
                  ),
                  'batteryLevel?': type('number.integer >= 0 & number.integer <= 100').describe(
                    'A value of percentage battery level.',
                  ),
                  'deviceIsAttached?': type('boolean').describe(
                    'True if device is attached to an object.',
                  ),
                  'deviceIsStationary?': type('boolean').describe(
                    "True if device hasn't detected movement.",
                  ),
                  'deviceIsTampered?': type('boolean').describe('True if device is tampered.'),
                  'pressureHpa?': type('number >= 300 & number <= 1500').describe(
                    'A value of pressure in hectopascal.',
                  ),
                  'relativeHumidity?': type('number >= 0 & number <= 100').describe(
                    'A value of relative humidity in percent.',
                  ),
                  'temperatureC?': type('number >= -70 & number <= 100').describe(
                    'A value of temperature in celcius.',
                  ),
                  'tiltDegree?': type('number').describe('A value of tilt in degrees.'),
                }).describe('The last known device sensor data reported by the device.\n'),
                'stateVersion?': type('number.integer >= 0').describe(
                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                ),
              }).describe(
                'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
              ),
              timestamp: type('number.integer >= 2 & number.integer <= 4102448400000').describe(
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
              ),
            }),
          ).and(
            type({
              'id?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Tracking ID or application specific external ID.'),
            }),
          ),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Health: t.procedure
    .output(type({ 'message?': type('string').describe('Health status') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Version: t.procedure
    .output(
      type('unknown').describe(
        'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
