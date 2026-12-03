import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v3Handler = new Hono()
  .post(
    '/v3/',
    tbValidator(
      'query',
      Type.Object({
        async: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ format: 'uuid' })),
        authorization: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          appId: Type.Optional(
            Type.String({
              description:
                "The user's project appId. Used together with an external ID to identify the virtual device.",
            }),
          ),
          data: Type.Array(
            Type.Object({
              payload: Type.Optional(
                Type.Object(
                  {},
                  { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
                ),
              ),
              position: Type.Optional(
                Type.Object(
                  {
                    accuracy: Type.Number({
                      minimum: 0,
                      description:
                        "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                    }),
                    alt: Type.Optional(
                      Type.Number({
                        description:
                          'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                      }),
                    ),
                    altaccuracy: Type.Optional(
                      Type.Number({
                        minimum: 0,
                        description:
                          "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                      }),
                    ),
                    confidence: Type.Optional(
                      Type.Integer({
                        minimum: 50,
                        maximum: 95,
                        description:
                          'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                      }),
                    ),
                    floor: Type.Optional(
                      Type.Object(
                        {
                          id: Type.String({ description: 'The building id' }),
                          level: Type.Number({
                            minimum: -999,
                            maximum: 999,
                            description: 'The floor in the building in integer format',
                          }),
                          name: Type.String({ description: 'The building name' }),
                        },
                        { description: 'The building where the measurements were taken' },
                      ),
                    ),
                    heading: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        maximum: 359,
                        description:
                          'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                      }),
                    ),
                    lat: Type.Number({
                      minimum: -90,
                      maximum: 90,
                      description:
                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                    }),
                    lng: Type.Number({
                      minimum: -180,
                      maximum: 180,
                      description:
                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                    }),
                    satellitecount: Type.Optional(
                      Type.Integer({
                        minimum: 1,
                        maximum: 50,
                        description:
                          "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                      }),
                    ),
                    speed: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        description:
                          'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                      }),
                    ),
                    timestamp: Type.Optional(
                      Type.Integer({
                        minimum: 2,
                        maximum: 4102448400000,
                        description: 'Timestamp of the position',
                      }),
                    ),
                    type: Type.Optional(
                      Type.String({
                        description:
                          "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                      }),
                    ),
                    wlancount: Type.Optional(
                      Type.Integer({
                        minimum: 1,
                        maximum: 254,
                        description:
                          "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                      }),
                    ),
                  },
                  { description: 'The device location' },
                ),
              ),
              scan: Type.Optional(
                Type.Object(
                  {
                    bt: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            eddystoneId: Type.Optional(
                              Type.String({
                                minLength: 24,
                                maxLength: 24,
                                description:
                                  'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
                              }),
                            ),
                            iBeaconId: Type.Optional(
                              Type.String({
                                minLength: 28,
                                maxLength: 28,
                                description:
                                  'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
                              }),
                            ),
                            mac: Type.Optional(
                              Type.String({
                                pattern:
                                  '^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$',
                                description:
                                  'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
                              }),
                            ),
                            rss: Type.Integer({
                              minimum: -128,
                              maximum: 0,
                              description: 'Received signal strength (dBm) at the terminal',
                            }),
                            timestamp: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Time of the measurement (UTC)',
                              }),
                            ),
                          },
                          {
                            description:
                              'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
                          },
                        ),
                        { maxItems: 128, description: 'Bluetooth access points' },
                      ),
                    ),
                    cdma: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            baselat: Type.Optional(
                              Type.Number({
                                minimum: -90,
                                maximum: 90,
                                description: 'Base station latitude (Optional)',
                              }),
                            ),
                            baselng: Type.Optional(
                              Type.Number({
                                minimum: -180,
                                maximum: 180,
                                description: 'Base station longitude (Optional)',
                              }),
                            ),
                            bsid: Type.Integer({
                              minimum: 0,
                              maximum: 65535,
                              description: 'Base Station ID, BID',
                            }),
                            channel: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                maximum: 2047,
                                description:
                                  'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
                              }),
                            ),
                            nid: Type.Integer({
                              minimum: 0,
                              maximum: 65535,
                              description: 'Network Id, NID',
                            }),
                            nmr: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    bsid: Type.Optional(
                                      Type.Integer({
                                        minimum: 0,
                                        maximum: 65535,
                                        description: 'Base Station ID (Optional)',
                                      }),
                                    ),
                                    channel: Type.Integer({
                                      minimum: 0,
                                      maximum: 2047,
                                      description: 'CDMA channel frequency',
                                    }),
                                    frequency: Type.Optional(
                                      Type.Integer({
                                        minimum: 0,
                                        maximum: 2047,
                                        description: "Deprecated. Use 'channel' instead.",
                                      }),
                                    ),
                                    pilotpower: Type.Optional(
                                      Type.Integer({
                                        minimum: -142,
                                        maximum: -49,
                                        description:
                                          'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                                      }),
                                    ),
                                    pnoffset: Type.Integer({
                                      minimum: 0,
                                      maximum: 511,
                                      description: 'Pseudonoise offset',
                                    }),
                                  },
                                  { description: 'CDMA Network measurement' },
                                ),
                                {
                                  maxItems: 32,
                                  description: 'CDMA Network measurements (Optional)',
                                },
                              ),
                            ),
                            pilotpower: Type.Optional(
                              Type.Integer({
                                minimum: -142,
                                maximum: -49,
                                description:
                                  'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                              }),
                            ),
                            pnoffset: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                maximum: 511,
                                description:
                                  'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
                              }),
                            ),
                            rz: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                maximum: 4095,
                                description: 'Registration zone (Optional)',
                              }),
                            ),
                            sid: Type.Integer({
                              minimum: 1,
                              maximum: 32767,
                              description: 'System Id, SID',
                            }),
                            timestamp: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Time of the cell measurement (UTC) (Optional)',
                              }),
                            ),
                          },
                          { description: 'CDMA measurement' },
                        ),
                        { maxItems: 16, description: 'CDMA cells' },
                      ),
                    ),
                    country: Type.Optional(
                      Type.Object(
                        {
                          mcc: Type.Integer({
                            minimum: 200,
                            maximum: 999,
                            description: 'Mobile Country Code',
                          }),
                        },
                        {
                          description:
                            'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
                        },
                      ),
                    ),
                    gps: Type.Optional(
                      Type.Object(
                        {
                          accuracy: Type.Number({
                            minimum: 0,
                            description:
                              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                          }),
                          alt: Type.Optional(
                            Type.Number({
                              description:
                                'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                            }),
                          ),
                          altaccuracy: Type.Optional(
                            Type.Number({
                              minimum: 0,
                              description:
                                "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                            }),
                          ),
                          heading: Type.Optional(
                            Type.Integer({
                              minimum: 0,
                              maximum: 359,
                              description:
                                'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                            }),
                          ),
                          lat: Type.Number({
                            minimum: -90,
                            maximum: 90,
                            description:
                              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                          }),
                          lng: Type.Number({
                            minimum: -180,
                            maximum: 180,
                            description:
                              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                          }),
                          satellitecount: Type.Optional(
                            Type.Integer({
                              minimum: 1,
                              maximum: 50,
                              description:
                                "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                            }),
                          ),
                          speed: Type.Optional(
                            Type.Integer({
                              minimum: 0,
                              description:
                                'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                            }),
                          ),
                          timestamp: Type.Optional(
                            Type.Integer({
                              minimum: 2,
                              maximum: 4102448400000,
                              description:
                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                            }),
                          ),
                        },
                        {
                          description:
                            "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
                        },
                      ),
                    ),
                    gsm: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            bcch: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                maximum: 1023,
                                description:
                                  'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
                              }),
                            ),
                            bsic: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                maximum: 63,
                                description:
                                  'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
                              }),
                            ),
                            cid: Type.Integer({
                              minimum: 0,
                              maximum: 65535,
                              description:
                                'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
                            }),
                            lac: Type.Integer({
                              minimum: 1,
                              maximum: 65535,
                              description: 'Location Area Code',
                            }),
                            mcc: Type.Integer({
                              minimum: 200,
                              maximum: 999,
                              description: 'Mobile Country Code',
                            }),
                            mnc: Type.Integer({
                              minimum: 0,
                              maximum: 999,
                              description: 'Mobile Network Code',
                            }),
                            nmr: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    bcch: Type.Integer({
                                      minimum: 0,
                                      maximum: 1023,
                                      description:
                                        'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                                    }),
                                    bsic: Type.Integer({
                                      minimum: 0,
                                      maximum: 63,
                                      description:
                                        'Base Station Identity Code (for instance, color code)',
                                    }),
                                    cid: Type.Optional(
                                      Type.Integer({
                                        minimum: 0,
                                        maximum: 65535,
                                        description: 'Cell Identifier (Optional)',
                                      }),
                                    ),
                                    lac: Type.Optional(
                                      Type.Integer({
                                        minimum: 1,
                                        maximum: 65535,
                                        description: 'Location Area Code (Optional)',
                                      }),
                                    ),
                                    rxlevel: Type.Optional(
                                      Type.Integer({
                                        minimum: -110,
                                        maximum: -25,
                                        description:
                                          'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                                      }),
                                    ),
                                  },
                                  { description: 'GSM Network measurement' },
                                ),
                                { maxItems: 16, description: 'Network measurements (Optional)' },
                              ),
                            ),
                            rxlevel: Type.Optional(
                              Type.Integer({
                                minimum: -110,
                                maximum: -25,
                                description:
                                  'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                              }),
                            ),
                            ta: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                maximum: 63,
                                description:
                                  'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
                              }),
                            ),
                            timestamp: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Time of the cell measurement (UTC) (Optional)',
                              }),
                            ),
                          },
                          { description: 'GSM measurement' },
                        ),
                        { maxItems: 16, description: 'GSM cells (GERAN)' },
                      ),
                    ),
                    lte: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            cid: Type.Integer({
                              minimum: 0,
                              maximum: 268435455,
                              description:
                                'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
                            }),
                            earfcn: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                maximum: 65535,
                                description:
                                  'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
                              }),
                            ),
                            mcc: Type.Integer({
                              minimum: 200,
                              maximum: 999,
                              description: 'Mobile Country Code',
                            }),
                            mnc: Type.Integer({
                              minimum: 0,
                              maximum: 999,
                              description: 'Mobile Network Code',
                            }),
                            nmr: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    cid: Type.Optional(
                                      Type.Integer({
                                        minimum: 0,
                                        maximum: 268435455,
                                        description: 'E-UTRA Cell Identifier (Optional)',
                                      }),
                                    ),
                                    earfcn: Type.Integer({
                                      minimum: 0,
                                      maximum: 65535,
                                      description: 'Evolved Absolute Radio Frequency Channel',
                                    }),
                                    pci: Type.Integer({
                                      minimum: 0,
                                      maximum: 503,
                                      description: 'Physical Cell Identity',
                                    }),
                                    rsrp: Type.Optional(
                                      Type.Integer({
                                        minimum: -140,
                                        maximum: -44,
                                        description:
                                          'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                                      }),
                                    ),
                                    rsrq: Type.Optional(
                                      Type.Number({
                                        minimum: -19.5,
                                        maximum: -3,
                                        description:
                                          'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                                      }),
                                    ),
                                  },
                                  { description: 'LTE Network measurement' },
                                ),
                                { maxItems: 16, description: 'Network measurements (Optional)' },
                              ),
                            ),
                            pci: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                maximum: 503,
                                description:
                                  'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
                              }),
                            ),
                            rsrp: Type.Optional(
                              Type.Integer({
                                minimum: -140,
                                maximum: -44,
                                description:
                                  'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                              }),
                            ),
                            rsrq: Type.Optional(
                              Type.Number({
                                minimum: -19.5,
                                maximum: -3,
                                description:
                                  'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                              }),
                            ),
                            ta: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                maximum: 1282,
                                description:
                                  'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
                              }),
                            ),
                            tac: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                maximum: 65535,
                                description: 'Tracking Area Code (Optional)',
                              }),
                            ),
                            timestamp: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Time of the cell measurement (UTC) (Optional)',
                              }),
                            ),
                          },
                          { description: 'LTE measurement' },
                        ),
                        { maxItems: 16, description: 'LTE cells (E-UTRA, 4G)' },
                      ),
                    ),
                    tdscdma: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            cellparams: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                maximum: 127,
                                description:
                                  'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
                              }),
                            ),
                            cid: Type.Integer({
                              minimum: 0,
                              maximum: 268435455,
                              description:
                                'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
                            }),
                            lac: Type.Optional(
                              Type.Integer({
                                minimum: 1,
                                maximum: 65535,
                                description: 'Location Area Code (Optional)',
                              }),
                            ),
                            mcc: Type.Integer({
                              minimum: 200,
                              maximum: 999,
                              description: 'Mobile Country Code',
                            }),
                            mnc: Type.Integer({
                              minimum: 0,
                              maximum: 999,
                              description: 'Mobile Network Code',
                            }),
                            nmr: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    cellparams: Type.Integer({
                                      minimum: 0,
                                      maximum: 127,
                                      description: 'Cell Parameters ID (CDMA Spreading Code ID)',
                                    }),
                                    cid: Type.Optional(
                                      Type.Integer({
                                        minimum: 0,
                                        maximum: 268435455,
                                        description: 'Cell Identifier (uc-id) (Optional)',
                                      }),
                                    ),
                                    pathloss: Type.Optional(
                                      Type.Integer({
                                        minimum: 46,
                                        maximum: 158,
                                        description:
                                          'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                                      }),
                                    ),
                                    rscp: Type.Optional(
                                      Type.Integer({
                                        minimum: -120,
                                        maximum: -25,
                                        description:
                                          'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                      }),
                                    ),
                                    uarfcn: Type.Integer({
                                      minimum: 0,
                                      maximum: 16383,
                                      description: 'Carrier frequency of a UTRA-TDD Serving Cell',
                                    }),
                                  },
                                  { description: 'TD-SCDMA Network measurement' },
                                ),
                                {
                                  maxItems: 256,
                                  description:
                                    'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                                },
                              ),
                            ),
                            pathloss: Type.Optional(
                              Type.Integer({
                                minimum: 46,
                                maximum: 158,
                                description:
                                  'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                              }),
                            ),
                            rscp: Type.Optional(
                              Type.Integer({
                                minimum: -120,
                                maximum: -25,
                                description:
                                  'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                              }),
                            ),
                            ta: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                maximum: 1530,
                                description:
                                  'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
                              }),
                            ),
                            timestamp: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Time of the cell measurement (UTC) (Optional)',
                              }),
                            ),
                            uarfcn: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                maximum: 16383,
                                description:
                                  'Carrier frequency of a UTRA-TDD Serving Cell (Optional, you must specify a value for this item when you specify a value for cellparams).',
                              }),
                            ),
                          },
                          { description: 'TD-SCDMA measurement' },
                        ),
                        { maxItems: 16, description: 'TD-SCDMA cell (UTRA-TDD, 3G UMTS TDD)' },
                      ),
                    ),
                    wcdma: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            cid: Type.Integer({
                              minimum: 0,
                              maximum: 268435455,
                              description:
                                'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
                            }),
                            lac: Type.Optional(
                              Type.Integer({
                                minimum: 1,
                                maximum: 65535,
                                description: 'Location Area Code (Optional)',
                              }),
                            ),
                            mcc: Type.Integer({
                              minimum: 200,
                              maximum: 999,
                              description: 'Mobile Country Code',
                            }),
                            mnc: Type.Integer({
                              minimum: 0,
                              maximum: 999,
                              description: 'Mobile Network Code',
                            }),
                            nmr: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    cid: Type.Optional(
                                      Type.Integer({
                                        minimum: 0,
                                        maximum: 268435455,
                                        description: 'UTRAN Cell Identifier (uc-id) (Optional)',
                                      }),
                                    ),
                                    pathloss: Type.Optional(
                                      Type.Integer({
                                        minimum: 46,
                                        maximum: 158,
                                        description: 'UTRAN path loss (dB) (Optional).',
                                      }),
                                    ),
                                    psc: Type.Integer({
                                      minimum: 0,
                                      maximum: 511,
                                      description:
                                        'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                                    }),
                                    rscp: Type.Optional(
                                      Type.Integer({
                                        minimum: -120,
                                        maximum: -25,
                                        description:
                                          'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                      }),
                                    ),
                                    uarfcndl: Type.Integer({
                                      minimum: 0,
                                      maximum: 16383,
                                      description: 'Downlink frequency of a UTRA-FDD Serving Cell',
                                    }),
                                  },
                                  { description: 'WCDMA Network measurement' },
                                ),
                                {
                                  maxItems: 256,
                                  description:
                                    'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                                },
                              ),
                            ),
                            pathloss: Type.Optional(
                              Type.Integer({
                                minimum: 46,
                                maximum: 158,
                                description: 'UTRAN path loss (dB) (Optional).',
                              }),
                            ),
                            psc: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                maximum: 511,
                                description:
                                  'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
                              }),
                            ),
                            rscp: Type.Optional(
                              Type.Integer({
                                minimum: -120,
                                maximum: -25,
                                description:
                                  'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                              }),
                            ),
                            timestamp: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Time of the cell measurement (UTC) (Optional)',
                              }),
                            ),
                            uarfcndl: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                maximum: 16383,
                                description:
                                  'Downlink frequency of a UTRA-FDD Serving Cell (Optional, you must specify a value for this item when you specify a value for psc).',
                              }),
                            ),
                          },
                          { description: 'WCDMA measurement' },
                        ),
                        { maxItems: 16, description: 'WCDMA cells (UTRA-FDD, 3G UMTS)' },
                      ),
                    ),
                    wlan: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            band: Type.Optional(
                              Type.Union([Type.Literal(2.4), Type.Literal(3.65), Type.Literal(5)], {
                                description:
                                  'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                              }),
                            ),
                            mac: Type.String({
                              pattern:
                                '^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$',
                              description:
                                "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                            }),
                            powrx: Type.Optional(
                              Type.Integer({
                                minimum: -128,
                                maximum: 0,
                                description:
                                  'Received signal level (dBm) at the terminal (Optional)',
                              }),
                            ),
                            timestamp: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Time of the wlan measurement (UTC) (Optional)',
                              }),
                            ),
                          },
                          { description: 'WLAN measurement' },
                        ),
                        { maxItems: 128, description: 'WLAN access points' },
                      ),
                    ),
                  },
                  {
                    description:
                      'Radio measurements used for positioning or radio map contribution.\n',
                  },
                ),
              ),
              system: Type.Optional(
                Type.Object(
                  {
                    client: Type.Optional(
                      Type.Object(
                        {
                          accelerometerSensorRange: Type.Optional(
                            Type.Array(Type.Integer({ minimum: -1000, maximum: 1000 }), {
                              maxItems: 5,
                              description:
                                'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                            }),
                          ),
                          diagnosticscode: Type.Optional(
                            Type.Number({ description: 'Device diagnostics code.' }),
                          ),
                          diskquota: Type.Optional(
                            Type.Number({
                              minimum: 0,
                              description: 'Available disk quota in kilobytes.',
                            }),
                          ),
                          firmware: Type.Optional(
                            Type.String({
                              minLength: 1,
                              maxLength: 150,
                              description: 'Device firmware version information',
                            }),
                          ),
                          hasAccelerometerSensor: Type.Optional(
                            Type.Boolean({
                              description: 'True if a device has a sensor to measure acceleration.',
                            }),
                          ),
                          hasAttachSensor: Type.Optional(
                            Type.Boolean({
                              description:
                                'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                            }),
                          ),
                          hasHumiditySensor: Type.Optional(
                            Type.Boolean({
                              description: 'True if a device has a sensor to measure humidity.',
                            }),
                          ),
                          hasNoBattery: Type.Optional(
                            Type.Boolean({ description: 'False if a device has a battery.' }),
                          ),
                          hasPressureSensor: Type.Optional(
                            Type.Boolean({
                              description: 'True if a device has a sensor to measure pressure.',
                            }),
                          ),
                          hasTamperSensor: Type.Optional(
                            Type.Boolean({
                              description:
                                'True if a device has a sensor to detect if device is disassembled.',
                            }),
                          ),
                          hasTemperatureSensor: Type.Optional(
                            Type.Boolean({
                              description: 'True if a device has a sensor to measure temperature.',
                            }),
                          ),
                          homenetwork: Type.Optional(
                            Type.Array(
                              Type.Object(
                                {
                                  mcc: Type.Optional(
                                    Type.Integer({
                                      minimum: 200,
                                      maximum: 999,
                                      description: 'Mobile Country Code',
                                    }),
                                  ),
                                  mnc: Type.Optional(
                                    Type.Integer({
                                      minimum: 0,
                                      maximum: 999,
                                      description: 'Mobile Network Code',
                                    }),
                                  ),
                                  nid: Type.Optional(
                                    Type.Integer({
                                      minimum: 0,
                                      maximum: 65535,
                                      description: 'Network Id, NID',
                                    }),
                                  ),
                                  sid: Type.Optional(
                                    Type.Integer({
                                      minimum: 1,
                                      maximum: 32767,
                                      description: 'System Id, SID',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                },
                              ),
                              {
                                maxItems: 2,
                                description:
                                  'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                              },
                            ),
                          ),
                          manufacturer: Type.Optional(
                            Type.String({
                              minLength: 2,
                              maxLength: 50,
                              description: 'Manufacturer of the device (hardware)',
                            }),
                          ),
                          model: Type.Optional(
                            Type.String({
                              minLength: 1,
                              maxLength: 50,
                              description: 'Model of the device (hardware)',
                            }),
                          ),
                          modules: Type.Optional(
                            Type.Array(
                              Type.Object(
                                {
                                  firmwareVersion: Type.Optional(
                                    Type.String({
                                      minLength: 3,
                                      maxLength: 60,
                                      description: 'Installed firmware version',
                                    }),
                                  ),
                                  manufacturer: Type.Optional(
                                    Type.String({
                                      minLength: 2,
                                      maxLength: 50,
                                      description: 'Manufacturer name',
                                    }),
                                  ),
                                  model: Type.Optional(
                                    Type.String({
                                      minLength: 1,
                                      maxLength: 50,
                                      description: 'Model or chip name',
                                    }),
                                  ),
                                },
                                { description: 'Software information of an updateable chip.' },
                              ),
                              {
                                maxItems: 10,
                                description: 'Software information of all updateable chips.',
                              },
                            ),
                          ),
                          name: Type.Optional(
                            Type.String({
                              minLength: 3,
                              maxLength: 50,
                              description: 'Name of the client software accessing the HERE API',
                            }),
                          ),
                          platform: Type.Optional(
                            Type.String({
                              minLength: 3,
                              maxLength: 50,
                              description:
                                'Software platform information of the device, for example operating system name and version.',
                            }),
                          ),
                          version: Type.Optional(
                            Type.String({
                              minLength: 3,
                              maxLength: 60,
                              description:
                                'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                            }),
                          ),
                        },
                        {
                          description: 'Information about the client device.\n',
                          examples: [
                            {
                              accelerometerSensorRange: [2],
                              diagnosticscode: 0,
                              diskquota: 256,
                              firmware: 'heroltexx...',
                              hasAccelerometerSensor: true,
                              hasAttachSensor: true,
                              hasHumiditySensor: true,
                              hasNoBattery: false,
                              hasPressureSensor: true,
                              hasTamperSensor: true,
                              hasTemperatureSensor: true,
                              homenetwork: [],
                              manufacturer: 'Samsung',
                              model: 'SM-G930F',
                              name: 'HERE Tracker',
                              platform: 'Android',
                              version: '1.6.1',
                            },
                          ],
                        },
                      ),
                    ),
                    iccid: Type.Optional(
                      Type.String({
                        minLength: 18,
                        maxLength: 22,
                        description: 'SIM card integrated circuit card identifier (ICCID)',
                      }),
                    ),
                    imsi: Type.Optional(
                      Type.String({
                        pattern: '^[0-9]{1,15}$',
                        description: "The IMSI of the device's SIM card.\n",
                        examples: ['123456789012345'],
                      }),
                    ),
                    mode: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('unknown'),
                          Type.Literal('normal'),
                          Type.Literal('flight'),
                          Type.Literal('transport'),
                          Type.Literal('sleep'),
                        ],
                        {
                          description:
                            "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                        },
                      ),
                    ),
                    phoneNumber: Type.Optional(
                      Type.String({
                        pattern: '^\\+[1-9]\\d{1,14}$',
                        description:
                          'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                        examples: ['+491234567890'],
                      }),
                    ),
                    reportedSensorData: Type.Optional(
                      Type.Object(
                        {
                          accelerationG: Type.Optional(
                            Type.Number({
                              minimum: -100,
                              maximum: 100,
                              description: 'A g-force value of acceleration.',
                            }),
                          ),
                          batteryIsCharging: Type.Optional(
                            Type.Boolean({ description: 'True if device battery is charging.' }),
                          ),
                          batteryLevel: Type.Optional(
                            Type.Integer({
                              minimum: 0,
                              maximum: 100,
                              description: 'A value of percentage battery level.',
                            }),
                          ),
                          deviceIsAttached: Type.Optional(
                            Type.Boolean({
                              description: 'True if device is attached to an object.',
                            }),
                          ),
                          deviceIsStationary: Type.Optional(
                            Type.Boolean({
                              description: "True if device hasn't detected movement.",
                            }),
                          ),
                          deviceIsTampered: Type.Optional(
                            Type.Boolean({ description: 'True if device is tampered.' }),
                          ),
                          pressureHpa: Type.Optional(
                            Type.Number({
                              minimum: 300,
                              maximum: 1500,
                              description: 'A value of pressure in hectopascal.',
                            }),
                          ),
                          relativeHumidity: Type.Optional(
                            Type.Number({
                              minimum: 0,
                              maximum: 100,
                              description: 'A value of relative humidity in percent.',
                            }),
                          ),
                          temperatureC: Type.Optional(
                            Type.Number({
                              minimum: -70,
                              maximum: 100,
                              description: 'A value of temperature in celcius.',
                            }),
                          ),
                          tiltDegree: Type.Optional(
                            Type.Number({ description: 'A value of tilt in degrees.' }),
                          ),
                        },
                        {
                          description:
                            'The last known device sensor data reported by the device.\n',
                        },
                      ),
                    ),
                    stateVersion: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        description:
                          'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                      }),
                    ),
                  },
                  {
                    description:
                      'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                  },
                ),
              ),
              timestamp: Type.Integer({
                minimum: 2,
                maximum: 4102448400000,
                description:
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
              }),
            }),
          ),
          id: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description:
                'Tracking ID or application specific external ID, needed only if ingesting on behalf of another device.',
            }),
          ),
        },
        {
          examples: [
            {
              appId: 'MyAppId123',
              data: [
                {
                  scan: {
                    gsm: [
                      {
                        cid: 16504,
                        lac: 5126,
                        mcc: 262,
                        mnc: 1,
                        nmr: [
                          { bcch: '82', bsic: '6' },
                          { bcch: '85', bsic: '7' },
                          { bcch: '93', bsic: '12' },
                          { bcch: '88', bsic: '13' },
                          { bcch: '88', bsic: '19' },
                        ],
                      },
                    ],
                  },
                  timestamp: 1515169948976,
                },
              ],
              id: 'MyDevice1',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/batch',
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ format: 'uuid' })),
        authorization: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          appId: Type.Optional(
            Type.String({
              description:
                "The user's project appId. Used together with an external ID to identify the virtual devices.",
            }),
          ),
          data: Type.Array(
            Type.Intersect([
              Type.Object({
                payload: Type.Optional(
                  Type.Object(
                    {},
                    { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
                  ),
                ),
                position: Type.Optional(
                  Type.Object(
                    {
                      accuracy: Type.Number({
                        minimum: 0,
                        description:
                          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                      }),
                      alt: Type.Optional(
                        Type.Number({
                          description:
                            'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                        }),
                      ),
                      altaccuracy: Type.Optional(
                        Type.Number({
                          minimum: 0,
                          description:
                            "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                        }),
                      ),
                      confidence: Type.Optional(
                        Type.Integer({
                          minimum: 50,
                          maximum: 95,
                          description:
                            'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                        }),
                      ),
                      floor: Type.Optional(
                        Type.Object(
                          {
                            id: Type.String({ description: 'The building id' }),
                            level: Type.Number({
                              minimum: -999,
                              maximum: 999,
                              description: 'The floor in the building in integer format',
                            }),
                            name: Type.String({ description: 'The building name' }),
                          },
                          { description: 'The building where the measurements were taken' },
                        ),
                      ),
                      heading: Type.Optional(
                        Type.Integer({
                          minimum: 0,
                          maximum: 359,
                          description:
                            'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                        }),
                      ),
                      lat: Type.Number({
                        minimum: -90,
                        maximum: 90,
                        description:
                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                      }),
                      lng: Type.Number({
                        minimum: -180,
                        maximum: 180,
                        description:
                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                      }),
                      satellitecount: Type.Optional(
                        Type.Integer({
                          minimum: 1,
                          maximum: 50,
                          description:
                            "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                        }),
                      ),
                      speed: Type.Optional(
                        Type.Integer({
                          minimum: 0,
                          description:
                            'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                        }),
                      ),
                      timestamp: Type.Optional(
                        Type.Integer({
                          minimum: 2,
                          maximum: 4102448400000,
                          description: 'Timestamp of the position',
                        }),
                      ),
                      type: Type.Optional(
                        Type.String({
                          description:
                            "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                        }),
                      ),
                      wlancount: Type.Optional(
                        Type.Integer({
                          minimum: 1,
                          maximum: 254,
                          description:
                            "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                        }),
                      ),
                    },
                    { description: 'The device location' },
                  ),
                ),
                scan: Type.Optional(
                  Type.Object(
                    {
                      bt: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              eddystoneId: Type.Optional(
                                Type.String({
                                  minLength: 24,
                                  maxLength: 24,
                                  description:
                                    'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
                                }),
                              ),
                              iBeaconId: Type.Optional(
                                Type.String({
                                  minLength: 28,
                                  maxLength: 28,
                                  description:
                                    'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
                                }),
                              ),
                              mac: Type.Optional(
                                Type.String({
                                  pattern:
                                    '^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$',
                                  description:
                                    'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
                                }),
                              ),
                              rss: Type.Integer({
                                minimum: -128,
                                maximum: 0,
                                description: 'Received signal strength (dBm) at the terminal',
                              }),
                              timestamp: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'Time of the measurement (UTC)',
                                }),
                              ),
                            },
                            {
                              description:
                                'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
                            },
                          ),
                          { maxItems: 128, description: 'Bluetooth access points' },
                        ),
                      ),
                      cdma: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              baselat: Type.Optional(
                                Type.Number({
                                  minimum: -90,
                                  maximum: 90,
                                  description: 'Base station latitude (Optional)',
                                }),
                              ),
                              baselng: Type.Optional(
                                Type.Number({
                                  minimum: -180,
                                  maximum: 180,
                                  description: 'Base station longitude (Optional)',
                                }),
                              ),
                              bsid: Type.Integer({
                                minimum: 0,
                                maximum: 65535,
                                description: 'Base Station ID, BID',
                              }),
                              channel: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  maximum: 2047,
                                  description:
                                    'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
                                }),
                              ),
                              nid: Type.Integer({
                                minimum: 0,
                                maximum: 65535,
                                description: 'Network Id, NID',
                              }),
                              nmr: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      bsid: Type.Optional(
                                        Type.Integer({
                                          minimum: 0,
                                          maximum: 65535,
                                          description: 'Base Station ID (Optional)',
                                        }),
                                      ),
                                      channel: Type.Integer({
                                        minimum: 0,
                                        maximum: 2047,
                                        description: 'CDMA channel frequency',
                                      }),
                                      frequency: Type.Optional(
                                        Type.Integer({
                                          minimum: 0,
                                          maximum: 2047,
                                          description: "Deprecated. Use 'channel' instead.",
                                        }),
                                      ),
                                      pilotpower: Type.Optional(
                                        Type.Integer({
                                          minimum: -142,
                                          maximum: -49,
                                          description:
                                            'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                                        }),
                                      ),
                                      pnoffset: Type.Integer({
                                        minimum: 0,
                                        maximum: 511,
                                        description: 'Pseudonoise offset',
                                      }),
                                    },
                                    { description: 'CDMA Network measurement' },
                                  ),
                                  {
                                    maxItems: 32,
                                    description: 'CDMA Network measurements (Optional)',
                                  },
                                ),
                              ),
                              pilotpower: Type.Optional(
                                Type.Integer({
                                  minimum: -142,
                                  maximum: -49,
                                  description:
                                    'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                                }),
                              ),
                              pnoffset: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  maximum: 511,
                                  description:
                                    'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
                                }),
                              ),
                              rz: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  maximum: 4095,
                                  description: 'Registration zone (Optional)',
                                }),
                              ),
                              sid: Type.Integer({
                                minimum: 1,
                                maximum: 32767,
                                description: 'System Id, SID',
                              }),
                              timestamp: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'Time of the cell measurement (UTC) (Optional)',
                                }),
                              ),
                            },
                            { description: 'CDMA measurement' },
                          ),
                          { maxItems: 16, description: 'CDMA cells' },
                        ),
                      ),
                      country: Type.Optional(
                        Type.Object(
                          {
                            mcc: Type.Integer({
                              minimum: 200,
                              maximum: 999,
                              description: 'Mobile Country Code',
                            }),
                          },
                          {
                            description:
                              'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
                          },
                        ),
                      ),
                      gps: Type.Optional(
                        Type.Object(
                          {
                            accuracy: Type.Number({
                              minimum: 0,
                              description:
                                "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                            }),
                            alt: Type.Optional(
                              Type.Number({
                                description:
                                  'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                              }),
                            ),
                            altaccuracy: Type.Optional(
                              Type.Number({
                                minimum: 0,
                                description:
                                  "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                              }),
                            ),
                            heading: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                maximum: 359,
                                description:
                                  'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                              }),
                            ),
                            lat: Type.Number({
                              minimum: -90,
                              maximum: 90,
                              description:
                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                            }),
                            lng: Type.Number({
                              minimum: -180,
                              maximum: 180,
                              description:
                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                            }),
                            satellitecount: Type.Optional(
                              Type.Integer({
                                minimum: 1,
                                maximum: 50,
                                description:
                                  "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                              }),
                            ),
                            speed: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                description:
                                  'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                              }),
                            ),
                            timestamp: Type.Optional(
                              Type.Integer({
                                minimum: 2,
                                maximum: 4102448400000,
                                description:
                                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                              }),
                            ),
                          },
                          {
                            description:
                              "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
                          },
                        ),
                      ),
                      gsm: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              bcch: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  maximum: 1023,
                                  description:
                                    'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
                                }),
                              ),
                              bsic: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  maximum: 63,
                                  description:
                                    'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
                                }),
                              ),
                              cid: Type.Integer({
                                minimum: 0,
                                maximum: 65535,
                                description:
                                  'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
                              }),
                              lac: Type.Integer({
                                minimum: 1,
                                maximum: 65535,
                                description: 'Location Area Code',
                              }),
                              mcc: Type.Integer({
                                minimum: 200,
                                maximum: 999,
                                description: 'Mobile Country Code',
                              }),
                              mnc: Type.Integer({
                                minimum: 0,
                                maximum: 999,
                                description: 'Mobile Network Code',
                              }),
                              nmr: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      bcch: Type.Integer({
                                        minimum: 0,
                                        maximum: 1023,
                                        description:
                                          'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                                      }),
                                      bsic: Type.Integer({
                                        minimum: 0,
                                        maximum: 63,
                                        description:
                                          'Base Station Identity Code (for instance, color code)',
                                      }),
                                      cid: Type.Optional(
                                        Type.Integer({
                                          minimum: 0,
                                          maximum: 65535,
                                          description: 'Cell Identifier (Optional)',
                                        }),
                                      ),
                                      lac: Type.Optional(
                                        Type.Integer({
                                          minimum: 1,
                                          maximum: 65535,
                                          description: 'Location Area Code (Optional)',
                                        }),
                                      ),
                                      rxlevel: Type.Optional(
                                        Type.Integer({
                                          minimum: -110,
                                          maximum: -25,
                                          description:
                                            'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                                        }),
                                      ),
                                    },
                                    { description: 'GSM Network measurement' },
                                  ),
                                  { maxItems: 16, description: 'Network measurements (Optional)' },
                                ),
                              ),
                              rxlevel: Type.Optional(
                                Type.Integer({
                                  minimum: -110,
                                  maximum: -25,
                                  description:
                                    'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                                }),
                              ),
                              ta: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  maximum: 63,
                                  description:
                                    'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
                                }),
                              ),
                              timestamp: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'Time of the cell measurement (UTC) (Optional)',
                                }),
                              ),
                            },
                            { description: 'GSM measurement' },
                          ),
                          { maxItems: 16, description: 'GSM cells (GERAN)' },
                        ),
                      ),
                      lte: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              cid: Type.Integer({
                                minimum: 0,
                                maximum: 268435455,
                                description:
                                  'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
                              }),
                              earfcn: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  maximum: 65535,
                                  description:
                                    'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
                                }),
                              ),
                              mcc: Type.Integer({
                                minimum: 200,
                                maximum: 999,
                                description: 'Mobile Country Code',
                              }),
                              mnc: Type.Integer({
                                minimum: 0,
                                maximum: 999,
                                description: 'Mobile Network Code',
                              }),
                              nmr: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      cid: Type.Optional(
                                        Type.Integer({
                                          minimum: 0,
                                          maximum: 268435455,
                                          description: 'E-UTRA Cell Identifier (Optional)',
                                        }),
                                      ),
                                      earfcn: Type.Integer({
                                        minimum: 0,
                                        maximum: 65535,
                                        description: 'Evolved Absolute Radio Frequency Channel',
                                      }),
                                      pci: Type.Integer({
                                        minimum: 0,
                                        maximum: 503,
                                        description: 'Physical Cell Identity',
                                      }),
                                      rsrp: Type.Optional(
                                        Type.Integer({
                                          minimum: -140,
                                          maximum: -44,
                                          description:
                                            'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                                        }),
                                      ),
                                      rsrq: Type.Optional(
                                        Type.Number({
                                          minimum: -19.5,
                                          maximum: -3,
                                          description:
                                            'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                                        }),
                                      ),
                                    },
                                    { description: 'LTE Network measurement' },
                                  ),
                                  { maxItems: 16, description: 'Network measurements (Optional)' },
                                ),
                              ),
                              pci: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  maximum: 503,
                                  description:
                                    'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
                                }),
                              ),
                              rsrp: Type.Optional(
                                Type.Integer({
                                  minimum: -140,
                                  maximum: -44,
                                  description:
                                    'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                                }),
                              ),
                              rsrq: Type.Optional(
                                Type.Number({
                                  minimum: -19.5,
                                  maximum: -3,
                                  description:
                                    'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                                }),
                              ),
                              ta: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  maximum: 1282,
                                  description:
                                    'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
                                }),
                              ),
                              tac: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  maximum: 65535,
                                  description: 'Tracking Area Code (Optional)',
                                }),
                              ),
                              timestamp: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'Time of the cell measurement (UTC) (Optional)',
                                }),
                              ),
                            },
                            { description: 'LTE measurement' },
                          ),
                          { maxItems: 16, description: 'LTE cells (E-UTRA, 4G)' },
                        ),
                      ),
                      tdscdma: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              cellparams: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  maximum: 127,
                                  description:
                                    'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
                                }),
                              ),
                              cid: Type.Integer({
                                minimum: 0,
                                maximum: 268435455,
                                description:
                                  'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
                              }),
                              lac: Type.Optional(
                                Type.Integer({
                                  minimum: 1,
                                  maximum: 65535,
                                  description: 'Location Area Code (Optional)',
                                }),
                              ),
                              mcc: Type.Integer({
                                minimum: 200,
                                maximum: 999,
                                description: 'Mobile Country Code',
                              }),
                              mnc: Type.Integer({
                                minimum: 0,
                                maximum: 999,
                                description: 'Mobile Network Code',
                              }),
                              nmr: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      cellparams: Type.Integer({
                                        minimum: 0,
                                        maximum: 127,
                                        description: 'Cell Parameters ID (CDMA Spreading Code ID)',
                                      }),
                                      cid: Type.Optional(
                                        Type.Integer({
                                          minimum: 0,
                                          maximum: 268435455,
                                          description: 'Cell Identifier (uc-id) (Optional)',
                                        }),
                                      ),
                                      pathloss: Type.Optional(
                                        Type.Integer({
                                          minimum: 46,
                                          maximum: 158,
                                          description:
                                            'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                                        }),
                                      ),
                                      rscp: Type.Optional(
                                        Type.Integer({
                                          minimum: -120,
                                          maximum: -25,
                                          description:
                                            'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                        }),
                                      ),
                                      uarfcn: Type.Integer({
                                        minimum: 0,
                                        maximum: 16383,
                                        description: 'Carrier frequency of a UTRA-TDD Serving Cell',
                                      }),
                                    },
                                    { description: 'TD-SCDMA Network measurement' },
                                  ),
                                  {
                                    maxItems: 256,
                                    description:
                                      'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                                  },
                                ),
                              ),
                              pathloss: Type.Optional(
                                Type.Integer({
                                  minimum: 46,
                                  maximum: 158,
                                  description:
                                    'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                                }),
                              ),
                              rscp: Type.Optional(
                                Type.Integer({
                                  minimum: -120,
                                  maximum: -25,
                                  description:
                                    'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                }),
                              ),
                              ta: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  maximum: 1530,
                                  description:
                                    'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
                                }),
                              ),
                              timestamp: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'Time of the cell measurement (UTC) (Optional)',
                                }),
                              ),
                              uarfcn: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  maximum: 16383,
                                  description:
                                    'Carrier frequency of a UTRA-TDD Serving Cell (Optional, you must specify a value for this item when you specify a value for cellparams).',
                                }),
                              ),
                            },
                            { description: 'TD-SCDMA measurement' },
                          ),
                          { maxItems: 16, description: 'TD-SCDMA cell (UTRA-TDD, 3G UMTS TDD)' },
                        ),
                      ),
                      wcdma: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              cid: Type.Integer({
                                minimum: 0,
                                maximum: 268435455,
                                description:
                                  'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
                              }),
                              lac: Type.Optional(
                                Type.Integer({
                                  minimum: 1,
                                  maximum: 65535,
                                  description: 'Location Area Code (Optional)',
                                }),
                              ),
                              mcc: Type.Integer({
                                minimum: 200,
                                maximum: 999,
                                description: 'Mobile Country Code',
                              }),
                              mnc: Type.Integer({
                                minimum: 0,
                                maximum: 999,
                                description: 'Mobile Network Code',
                              }),
                              nmr: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      cid: Type.Optional(
                                        Type.Integer({
                                          minimum: 0,
                                          maximum: 268435455,
                                          description: 'UTRAN Cell Identifier (uc-id) (Optional)',
                                        }),
                                      ),
                                      pathloss: Type.Optional(
                                        Type.Integer({
                                          minimum: 46,
                                          maximum: 158,
                                          description: 'UTRAN path loss (dB) (Optional).',
                                        }),
                                      ),
                                      psc: Type.Integer({
                                        minimum: 0,
                                        maximum: 511,
                                        description:
                                          'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                                      }),
                                      rscp: Type.Optional(
                                        Type.Integer({
                                          minimum: -120,
                                          maximum: -25,
                                          description:
                                            'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                        }),
                                      ),
                                      uarfcndl: Type.Integer({
                                        minimum: 0,
                                        maximum: 16383,
                                        description:
                                          'Downlink frequency of a UTRA-FDD Serving Cell',
                                      }),
                                    },
                                    { description: 'WCDMA Network measurement' },
                                  ),
                                  {
                                    maxItems: 256,
                                    description:
                                      'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                                  },
                                ),
                              ),
                              pathloss: Type.Optional(
                                Type.Integer({
                                  minimum: 46,
                                  maximum: 158,
                                  description: 'UTRAN path loss (dB) (Optional).',
                                }),
                              ),
                              psc: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  maximum: 511,
                                  description:
                                    'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
                                }),
                              ),
                              rscp: Type.Optional(
                                Type.Integer({
                                  minimum: -120,
                                  maximum: -25,
                                  description:
                                    'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                }),
                              ),
                              timestamp: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'Time of the cell measurement (UTC) (Optional)',
                                }),
                              ),
                              uarfcndl: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  maximum: 16383,
                                  description:
                                    'Downlink frequency of a UTRA-FDD Serving Cell (Optional, you must specify a value for this item when you specify a value for psc).',
                                }),
                              ),
                            },
                            { description: 'WCDMA measurement' },
                          ),
                          { maxItems: 16, description: 'WCDMA cells (UTRA-FDD, 3G UMTS)' },
                        ),
                      ),
                      wlan: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              band: Type.Optional(
                                Type.Union(
                                  [Type.Literal(2.4), Type.Literal(3.65), Type.Literal(5)],
                                  {
                                    description:
                                      'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                                  },
                                ),
                              ),
                              mac: Type.String({
                                pattern:
                                  '^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$',
                                description:
                                  "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                              }),
                              powrx: Type.Optional(
                                Type.Integer({
                                  minimum: -128,
                                  maximum: 0,
                                  description:
                                    'Received signal level (dBm) at the terminal (Optional)',
                                }),
                              ),
                              timestamp: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'Time of the wlan measurement (UTC) (Optional)',
                                }),
                              ),
                            },
                            { description: 'WLAN measurement' },
                          ),
                          { maxItems: 128, description: 'WLAN access points' },
                        ),
                      ),
                    },
                    {
                      description:
                        'Radio measurements used for positioning or radio map contribution.\n',
                    },
                  ),
                ),
                system: Type.Optional(
                  Type.Object(
                    {
                      client: Type.Optional(
                        Type.Object(
                          {
                            accelerometerSensorRange: Type.Optional(
                              Type.Array(Type.Integer({ minimum: -1000, maximum: 1000 }), {
                                maxItems: 5,
                                description:
                                  'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                              }),
                            ),
                            diagnosticscode: Type.Optional(
                              Type.Number({ description: 'Device diagnostics code.' }),
                            ),
                            diskquota: Type.Optional(
                              Type.Number({
                                minimum: 0,
                                description: 'Available disk quota in kilobytes.',
                              }),
                            ),
                            firmware: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 150,
                                description: 'Device firmware version information',
                              }),
                            ),
                            hasAccelerometerSensor: Type.Optional(
                              Type.Boolean({
                                description:
                                  'True if a device has a sensor to measure acceleration.',
                              }),
                            ),
                            hasAttachSensor: Type.Optional(
                              Type.Boolean({
                                description:
                                  'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                              }),
                            ),
                            hasHumiditySensor: Type.Optional(
                              Type.Boolean({
                                description: 'True if a device has a sensor to measure humidity.',
                              }),
                            ),
                            hasNoBattery: Type.Optional(
                              Type.Boolean({ description: 'False if a device has a battery.' }),
                            ),
                            hasPressureSensor: Type.Optional(
                              Type.Boolean({
                                description: 'True if a device has a sensor to measure pressure.',
                              }),
                            ),
                            hasTamperSensor: Type.Optional(
                              Type.Boolean({
                                description:
                                  'True if a device has a sensor to detect if device is disassembled.',
                              }),
                            ),
                            hasTemperatureSensor: Type.Optional(
                              Type.Boolean({
                                description:
                                  'True if a device has a sensor to measure temperature.',
                              }),
                            ),
                            homenetwork: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    mcc: Type.Optional(
                                      Type.Integer({
                                        minimum: 200,
                                        maximum: 999,
                                        description: 'Mobile Country Code',
                                      }),
                                    ),
                                    mnc: Type.Optional(
                                      Type.Integer({
                                        minimum: 0,
                                        maximum: 999,
                                        description: 'Mobile Network Code',
                                      }),
                                    ),
                                    nid: Type.Optional(
                                      Type.Integer({
                                        minimum: 0,
                                        maximum: 65535,
                                        description: 'Network Id, NID',
                                      }),
                                    ),
                                    sid: Type.Optional(
                                      Type.Integer({
                                        minimum: 1,
                                        maximum: 32767,
                                        description: 'System Id, SID',
                                      }),
                                    ),
                                  },
                                  {
                                    description:
                                      'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                  },
                                ),
                                {
                                  maxItems: 2,
                                  description:
                                    'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                },
                              ),
                            ),
                            manufacturer: Type.Optional(
                              Type.String({
                                minLength: 2,
                                maxLength: 50,
                                description: 'Manufacturer of the device (hardware)',
                              }),
                            ),
                            model: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 50,
                                description: 'Model of the device (hardware)',
                              }),
                            ),
                            modules: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    firmwareVersion: Type.Optional(
                                      Type.String({
                                        minLength: 3,
                                        maxLength: 60,
                                        description: 'Installed firmware version',
                                      }),
                                    ),
                                    manufacturer: Type.Optional(
                                      Type.String({
                                        minLength: 2,
                                        maxLength: 50,
                                        description: 'Manufacturer name',
                                      }),
                                    ),
                                    model: Type.Optional(
                                      Type.String({
                                        minLength: 1,
                                        maxLength: 50,
                                        description: 'Model or chip name',
                                      }),
                                    ),
                                  },
                                  { description: 'Software information of an updateable chip.' },
                                ),
                                {
                                  maxItems: 10,
                                  description: 'Software information of all updateable chips.',
                                },
                              ),
                            ),
                            name: Type.Optional(
                              Type.String({
                                minLength: 3,
                                maxLength: 50,
                                description: 'Name of the client software accessing the HERE API',
                              }),
                            ),
                            platform: Type.Optional(
                              Type.String({
                                minLength: 3,
                                maxLength: 50,
                                description:
                                  'Software platform information of the device, for example operating system name and version.',
                              }),
                            ),
                            version: Type.Optional(
                              Type.String({
                                minLength: 3,
                                maxLength: 60,
                                description:
                                  'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                              }),
                            ),
                          },
                          {
                            description: 'Information about the client device.\n',
                            examples: [
                              {
                                accelerometerSensorRange: [2],
                                diagnosticscode: 0,
                                diskquota: 256,
                                firmware: 'heroltexx...',
                                hasAccelerometerSensor: true,
                                hasAttachSensor: true,
                                hasHumiditySensor: true,
                                hasNoBattery: false,
                                hasPressureSensor: true,
                                hasTamperSensor: true,
                                hasTemperatureSensor: true,
                                homenetwork: [],
                                manufacturer: 'Samsung',
                                model: 'SM-G930F',
                                name: 'HERE Tracker',
                                platform: 'Android',
                                version: '1.6.1',
                              },
                            ],
                          },
                        ),
                      ),
                      iccid: Type.Optional(
                        Type.String({
                          minLength: 18,
                          maxLength: 22,
                          description: 'SIM card integrated circuit card identifier (ICCID)',
                        }),
                      ),
                      imsi: Type.Optional(
                        Type.String({
                          pattern: '^[0-9]{1,15}$',
                          description: "The IMSI of the device's SIM card.\n",
                          examples: ['123456789012345'],
                        }),
                      ),
                      mode: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('unknown'),
                            Type.Literal('normal'),
                            Type.Literal('flight'),
                            Type.Literal('transport'),
                            Type.Literal('sleep'),
                          ],
                          {
                            description:
                              "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                          },
                        ),
                      ),
                      phoneNumber: Type.Optional(
                        Type.String({
                          pattern: '^\\+[1-9]\\d{1,14}$',
                          description:
                            'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                          examples: ['+491234567890'],
                        }),
                      ),
                      reportedSensorData: Type.Optional(
                        Type.Object(
                          {
                            accelerationG: Type.Optional(
                              Type.Number({
                                minimum: -100,
                                maximum: 100,
                                description: 'A g-force value of acceleration.',
                              }),
                            ),
                            batteryIsCharging: Type.Optional(
                              Type.Boolean({ description: 'True if device battery is charging.' }),
                            ),
                            batteryLevel: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                maximum: 100,
                                description: 'A value of percentage battery level.',
                              }),
                            ),
                            deviceIsAttached: Type.Optional(
                              Type.Boolean({
                                description: 'True if device is attached to an object.',
                              }),
                            ),
                            deviceIsStationary: Type.Optional(
                              Type.Boolean({
                                description: "True if device hasn't detected movement.",
                              }),
                            ),
                            deviceIsTampered: Type.Optional(
                              Type.Boolean({ description: 'True if device is tampered.' }),
                            ),
                            pressureHpa: Type.Optional(
                              Type.Number({
                                minimum: 300,
                                maximum: 1500,
                                description: 'A value of pressure in hectopascal.',
                              }),
                            ),
                            relativeHumidity: Type.Optional(
                              Type.Number({
                                minimum: 0,
                                maximum: 100,
                                description: 'A value of relative humidity in percent.',
                              }),
                            ),
                            temperatureC: Type.Optional(
                              Type.Number({
                                minimum: -70,
                                maximum: 100,
                                description: 'A value of temperature in celcius.',
                              }),
                            ),
                            tiltDegree: Type.Optional(
                              Type.Number({ description: 'A value of tilt in degrees.' }),
                            ),
                          },
                          {
                            description:
                              'The last known device sensor data reported by the device.\n',
                          },
                        ),
                      ),
                      stateVersion: Type.Optional(
                        Type.Integer({
                          minimum: 0,
                          description:
                            'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                        }),
                      ),
                    },
                    {
                      description:
                        'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                    },
                  ),
                ),
                timestamp: Type.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description:
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
                }),
              }),
              Type.Object({
                id: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description: 'Tracking ID or application specific external ID.',
                  }),
                ),
              }),
            ]),
          ),
        },
        {
          examples: [
            {
              appId: 'MyAppId123',
              data: [
                {
                  id: 'MyDevice1',
                  scan: {
                    gsm: [
                      {
                        cid: 16504,
                        lac: 5126,
                        mcc: 262,
                        mnc: 1,
                        nmr: [
                          { bcch: '82', bsic: '6' },
                          { bcch: '85', bsic: '7' },
                          { bcch: '93', bsic: '12' },
                          { bcch: '88', bsic: '13' },
                          { bcch: '88', bsic: '19' },
                        ],
                      },
                    ],
                  },
                  timestamp: 1515169948976,
                },
                {
                  id: 'MyDevice2',
                  payload: { sensor: 'data' },
                  scan: {
                    wlan: [
                      { mac: '1c:1d:86:07:01:0f', powrx: -45 },
                      { mac: 'e4:f4:c6:d9:85:59', powrx: -39 },
                      { mac: '1c:1d:86:07:01:0d', powrx: -43 },
                      { mac: '1c:1d:86:07:01:0b', powrx: -44 },
                      { mac: '1c:1d:86:07:01:04', powrx: -58 },
                      { mac: '1c:1d:86:07:01:03', powrx: -59 },
                    ],
                  },
                  timestamp: 1515169948976,
                },
              ],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/health', (c) => { throw new Error('Not implemented') })
  .get('/v3/version', (c) => { throw new Error('Not implemented') })
