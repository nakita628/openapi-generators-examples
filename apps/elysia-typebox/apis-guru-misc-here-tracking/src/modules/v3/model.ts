import { t, type UnwrapSchema } from 'elysia'

export const V3Model = {
  postV3Query: t.Object({ async: t.Optional(t.Boolean({ default: false })) }),
  postV3Headers: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
    authorization: t.String(),
  }),
  postV3Body: t.Object(
    {
      appId: t.Optional(
        t.String({
          description:
            "The user's project appId. Used together with an external ID to identify the virtual device.",
        }),
      ),
      data: t.Array(
        t.Object({
          payload: t.Optional(
            t.Object(
              {},
              { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
            ),
          ),
          position: t.Optional(
            t.Object(
              {
                accuracy: t.Number({
                  minimum: 0,
                  description:
                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                }),
                alt: t.Optional(
                  t.Number({
                    description:
                      'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                  }),
                ),
                altaccuracy: t.Optional(
                  t.Number({
                    minimum: 0,
                    description:
                      "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                  }),
                ),
                confidence: t.Optional(
                  t.Integer({
                    minimum: 50,
                    maximum: 95,
                    description:
                      'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                  }),
                ),
                floor: t.Optional(
                  t.Object(
                    {
                      id: t.String({ description: 'The building id' }),
                      level: t.Number({
                        minimum: -999,
                        maximum: 999,
                        description: 'The floor in the building in integer format',
                      }),
                      name: t.String({ description: 'The building name' }),
                    },
                    { description: 'The building where the measurements were taken' },
                  ),
                ),
                heading: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 359,
                    description:
                      'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                  }),
                ),
                lat: t.Number({
                  minimum: -90,
                  maximum: 90,
                  description:
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                }),
                lng: t.Number({
                  minimum: -180,
                  maximum: 180,
                  description:
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                }),
                satellitecount: t.Optional(
                  t.Integer({
                    minimum: 1,
                    maximum: 50,
                    description:
                      "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                  }),
                ),
                speed: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 9007199254740991,
                    description:
                      'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                  }),
                ),
                timestamp: t.Optional(
                  t.Integer({
                    minimum: 2,
                    maximum: 4102448400000,
                    description: 'Timestamp of the position',
                  }),
                ),
                type: t.Optional(
                  t.String({
                    description:
                      "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                  }),
                ),
                wlancount: t.Optional(
                  t.Integer({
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
          scan: t.Optional(
            t.Object(
              {
                bt: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        eddystoneId: t.Optional(
                          t.String({
                            minLength: 24,
                            maxLength: 24,
                            description:
                              'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
                          }),
                        ),
                        iBeaconId: t.Optional(
                          t.String({
                            minLength: 28,
                            maxLength: 28,
                            description:
                              'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
                          }),
                        ),
                        mac: t.Optional(
                          t.String({
                            pattern:
                              '^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$',
                            description:
                              'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
                          }),
                        ),
                        rss: t.Integer({
                          minimum: -128,
                          maximum: 0,
                          description: 'Received signal strength (dBm) at the terminal',
                        }),
                        timestamp: t.Optional(
                          t.Date({ description: 'Time of the measurement (UTC)' }),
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
                cdma: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        baselat: t.Optional(
                          t.Number({
                            minimum: -90,
                            maximum: 90,
                            description: 'Base station latitude (Optional)',
                          }),
                        ),
                        baselng: t.Optional(
                          t.Number({
                            minimum: -180,
                            maximum: 180,
                            description: 'Base station longitude (Optional)',
                          }),
                        ),
                        bsid: t.Integer({
                          minimum: 0,
                          maximum: 65535,
                          description: 'Base Station ID, BID',
                        }),
                        channel: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 2047,
                            description:
                              'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
                          }),
                        ),
                        nid: t.Integer({
                          minimum: 0,
                          maximum: 65535,
                          description: 'Network Id, NID',
                        }),
                        nmr: t.Optional(
                          t.Array(
                            t.Object(
                              {
                                bsid: t.Optional(
                                  t.Integer({
                                    minimum: 0,
                                    maximum: 65535,
                                    description: 'Base Station ID (Optional)',
                                  }),
                                ),
                                channel: t.Integer({
                                  minimum: 0,
                                  maximum: 2047,
                                  description: 'CDMA channel frequency',
                                }),
                                frequency: t.Optional(
                                  t.Integer({
                                    minimum: 0,
                                    maximum: 2047,
                                    description: "Deprecated. Use 'channel' instead.",
                                  }),
                                ),
                                pilotpower: t.Optional(
                                  t.Integer({
                                    minimum: -142,
                                    maximum: -49,
                                    description:
                                      'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                                  }),
                                ),
                                pnoffset: t.Integer({
                                  minimum: 0,
                                  maximum: 511,
                                  description: 'Pseudonoise offset',
                                }),
                              },
                              { description: 'CDMA Network measurement' },
                            ),
                            { maxItems: 32, description: 'CDMA Network measurements (Optional)' },
                          ),
                        ),
                        pilotpower: t.Optional(
                          t.Integer({
                            minimum: -142,
                            maximum: -49,
                            description:
                              'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                          }),
                        ),
                        pnoffset: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 511,
                            description:
                              'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
                          }),
                        ),
                        rz: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 4095,
                            description: 'Registration zone (Optional)',
                          }),
                        ),
                        sid: t.Integer({
                          minimum: 1,
                          maximum: 32767,
                          description: 'System Id, SID',
                        }),
                        timestamp: t.Optional(
                          t.Date({ description: 'Time of the cell measurement (UTC) (Optional)' }),
                        ),
                      },
                      { description: 'CDMA measurement' },
                    ),
                    { maxItems: 16, description: 'CDMA cells' },
                  ),
                ),
                country: t.Optional(
                  t.Object(
                    {
                      mcc: t.Integer({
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
                gps: t.Optional(
                  t.Object(
                    {
                      accuracy: t.Number({
                        minimum: 0,
                        description:
                          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                      }),
                      alt: t.Optional(
                        t.Number({
                          description:
                            'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                        }),
                      ),
                      altaccuracy: t.Optional(
                        t.Number({
                          minimum: 0,
                          description:
                            "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                        }),
                      ),
                      heading: t.Optional(
                        t.Integer({
                          minimum: 0,
                          maximum: 359,
                          description:
                            'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                        }),
                      ),
                      lat: t.Number({
                        minimum: -90,
                        maximum: 90,
                        description:
                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                      }),
                      lng: t.Number({
                        minimum: -180,
                        maximum: 180,
                        description:
                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                      }),
                      satellitecount: t.Optional(
                        t.Integer({
                          minimum: 1,
                          maximum: 50,
                          description:
                            "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                        }),
                      ),
                      speed: t.Optional(
                        t.Integer({
                          minimum: 0,
                          maximum: 9007199254740991,
                          description:
                            'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                        }),
                      ),
                      timestamp: t.Optional(
                        t.Integer({
                          minimum: 2,
                          maximum: 4102448400000,
                          description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                        }),
                      ),
                    },
                    {
                      description:
                        "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
                    },
                  ),
                ),
                gsm: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        bcch: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 1023,
                            description:
                              'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
                          }),
                        ),
                        bsic: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 63,
                            description:
                              'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
                          }),
                        ),
                        cid: t.Integer({
                          minimum: 0,
                          maximum: 65535,
                          description:
                            'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
                        }),
                        lac: t.Integer({
                          minimum: 1,
                          maximum: 65535,
                          description: 'Location Area Code',
                        }),
                        mcc: t.Integer({
                          minimum: 200,
                          maximum: 999,
                          description: 'Mobile Country Code',
                        }),
                        mnc: t.Integer({
                          minimum: 0,
                          maximum: 999,
                          description: 'Mobile Network Code',
                        }),
                        nmr: t.Optional(
                          t.Array(
                            t.Object(
                              {
                                bcch: t.Integer({
                                  minimum: 0,
                                  maximum: 1023,
                                  description:
                                    'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                                }),
                                bsic: t.Integer({
                                  minimum: 0,
                                  maximum: 63,
                                  description:
                                    'Base Station Identity Code (for instance, color code)',
                                }),
                                cid: t.Optional(
                                  t.Integer({
                                    minimum: 0,
                                    maximum: 65535,
                                    description: 'Cell Identifier (Optional)',
                                  }),
                                ),
                                lac: t.Optional(
                                  t.Integer({
                                    minimum: 1,
                                    maximum: 65535,
                                    description: 'Location Area Code (Optional)',
                                  }),
                                ),
                                rxlevel: t.Optional(
                                  t.Integer({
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
                        rxlevel: t.Optional(
                          t.Integer({
                            minimum: -110,
                            maximum: -25,
                            description:
                              'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                          }),
                        ),
                        ta: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 63,
                            description:
                              'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
                          }),
                        ),
                        timestamp: t.Optional(
                          t.Date({ description: 'Time of the cell measurement (UTC) (Optional)' }),
                        ),
                      },
                      { description: 'GSM measurement' },
                    ),
                    { maxItems: 16, description: 'GSM cells (GERAN)' },
                  ),
                ),
                lte: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        cid: t.Integer({
                          minimum: 0,
                          maximum: 268435455,
                          description:
                            'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
                        }),
                        earfcn: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 65535,
                            description:
                              'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
                          }),
                        ),
                        mcc: t.Integer({
                          minimum: 200,
                          maximum: 999,
                          description: 'Mobile Country Code',
                        }),
                        mnc: t.Integer({
                          minimum: 0,
                          maximum: 999,
                          description: 'Mobile Network Code',
                        }),
                        nmr: t.Optional(
                          t.Array(
                            t.Object(
                              {
                                cid: t.Optional(
                                  t.Integer({
                                    minimum: 0,
                                    maximum: 268435455,
                                    description: 'E-UTRA Cell Identifier (Optional)',
                                  }),
                                ),
                                earfcn: t.Integer({
                                  minimum: 0,
                                  maximum: 65535,
                                  description: 'Evolved Absolute Radio Frequency Channel',
                                }),
                                pci: t.Integer({
                                  minimum: 0,
                                  maximum: 503,
                                  description: 'Physical Cell Identity',
                                }),
                                rsrp: t.Optional(
                                  t.Integer({
                                    minimum: -140,
                                    maximum: -44,
                                    description:
                                      'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                                  }),
                                ),
                                rsrq: t.Optional(
                                  t.Number({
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
                        pci: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 503,
                            description:
                              'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
                          }),
                        ),
                        rsrp: t.Optional(
                          t.Integer({
                            minimum: -140,
                            maximum: -44,
                            description:
                              'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                          }),
                        ),
                        rsrq: t.Optional(
                          t.Number({
                            minimum: -19.5,
                            maximum: -3,
                            description:
                              'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                          }),
                        ),
                        ta: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 1282,
                            description:
                              'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
                          }),
                        ),
                        tac: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 65535,
                            description: 'Tracking Area Code (Optional)',
                          }),
                        ),
                        timestamp: t.Optional(
                          t.Date({ description: 'Time of the cell measurement (UTC) (Optional)' }),
                        ),
                      },
                      { description: 'LTE measurement' },
                    ),
                    { maxItems: 16, description: 'LTE cells (E-UTRA, 4G)' },
                  ),
                ),
                tdscdma: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        cellparams: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 127,
                            description:
                              'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
                          }),
                        ),
                        cid: t.Integer({
                          minimum: 0,
                          maximum: 268435455,
                          description:
                            'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
                        }),
                        lac: t.Optional(
                          t.Integer({
                            minimum: 1,
                            maximum: 65535,
                            description: 'Location Area Code (Optional)',
                          }),
                        ),
                        mcc: t.Integer({
                          minimum: 200,
                          maximum: 999,
                          description: 'Mobile Country Code',
                        }),
                        mnc: t.Integer({
                          minimum: 0,
                          maximum: 999,
                          description: 'Mobile Network Code',
                        }),
                        nmr: t.Optional(
                          t.Array(
                            t.Object(
                              {
                                cellparams: t.Integer({
                                  minimum: 0,
                                  maximum: 127,
                                  description: 'Cell Parameters ID (CDMA Spreading Code ID)',
                                }),
                                cid: t.Optional(
                                  t.Integer({
                                    minimum: 0,
                                    maximum: 268435455,
                                    description: 'Cell Identifier (uc-id) (Optional)',
                                  }),
                                ),
                                pathloss: t.Optional(
                                  t.Integer({
                                    minimum: 46,
                                    maximum: 158,
                                    description:
                                      'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                                  }),
                                ),
                                rscp: t.Optional(
                                  t.Integer({
                                    minimum: -120,
                                    maximum: -25,
                                    description:
                                      'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                  }),
                                ),
                                uarfcn: t.Integer({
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
                        pathloss: t.Optional(
                          t.Integer({
                            minimum: 46,
                            maximum: 158,
                            description:
                              'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                          }),
                        ),
                        rscp: t.Optional(
                          t.Integer({
                            minimum: -120,
                            maximum: -25,
                            description:
                              'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                          }),
                        ),
                        ta: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 1530,
                            description:
                              'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
                          }),
                        ),
                        timestamp: t.Optional(
                          t.Date({ description: 'Time of the cell measurement (UTC) (Optional)' }),
                        ),
                        uarfcn: t.Optional(
                          t.Integer({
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
                wcdma: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        cid: t.Integer({
                          minimum: 0,
                          maximum: 268435455,
                          description:
                            'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
                        }),
                        lac: t.Optional(
                          t.Integer({
                            minimum: 1,
                            maximum: 65535,
                            description: 'Location Area Code (Optional)',
                          }),
                        ),
                        mcc: t.Integer({
                          minimum: 200,
                          maximum: 999,
                          description: 'Mobile Country Code',
                        }),
                        mnc: t.Integer({
                          minimum: 0,
                          maximum: 999,
                          description: 'Mobile Network Code',
                        }),
                        nmr: t.Optional(
                          t.Array(
                            t.Object(
                              {
                                cid: t.Optional(
                                  t.Integer({
                                    minimum: 0,
                                    maximum: 268435455,
                                    description: 'UTRAN Cell Identifier (uc-id) (Optional)',
                                  }),
                                ),
                                pathloss: t.Optional(
                                  t.Integer({
                                    minimum: 46,
                                    maximum: 158,
                                    description: 'UTRAN path loss (dB) (Optional).',
                                  }),
                                ),
                                psc: t.Integer({
                                  minimum: 0,
                                  maximum: 511,
                                  description:
                                    'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                                }),
                                rscp: t.Optional(
                                  t.Integer({
                                    minimum: -120,
                                    maximum: -25,
                                    description:
                                      'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                  }),
                                ),
                                uarfcndl: t.Integer({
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
                        pathloss: t.Optional(
                          t.Integer({
                            minimum: 46,
                            maximum: 158,
                            description: 'UTRAN path loss (dB) (Optional).',
                          }),
                        ),
                        psc: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 511,
                            description:
                              'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
                          }),
                        ),
                        rscp: t.Optional(
                          t.Integer({
                            minimum: -120,
                            maximum: -25,
                            description:
                              'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                          }),
                        ),
                        timestamp: t.Optional(
                          t.Date({ description: 'Time of the cell measurement (UTC) (Optional)' }),
                        ),
                        uarfcndl: t.Optional(
                          t.Integer({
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
                wlan: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        band: t.Optional(
                          t.UnionEnum([2.4, 3.65, 5], {
                            description:
                              'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                            default: undefined,
                          }),
                        ),
                        mac: t.String({
                          pattern:
                            '^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$',
                          description:
                            "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                        }),
                        powrx: t.Optional(
                          t.Integer({
                            minimum: -128,
                            maximum: 0,
                            description: 'Received signal level (dBm) at the terminal (Optional)',
                          }),
                        ),
                        timestamp: t.Optional(
                          t.Date({ description: 'Time of the wlan measurement (UTC) (Optional)' }),
                        ),
                      },
                      { description: 'WLAN measurement' },
                    ),
                    { maxItems: 128, description: 'WLAN access points' },
                  ),
                ),
              },
              {
                description: 'Radio measurements used for positioning or radio map contribution.\n',
              },
            ),
          ),
          system: t.Optional(
            t.Object(
              {
                client: t.Optional(
                  t.Object(
                    {
                      accelerometerSensorRange: t.Optional(
                        t.Array(t.Integer({ minimum: -1000, maximum: 1000 }), {
                          maxItems: 5,
                          description:
                            'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                        }),
                      ),
                      diagnosticscode: t.Optional(
                        t.Number({ description: 'Device diagnostics code.' }),
                      ),
                      diskquota: t.Optional(
                        t.Number({ minimum: 0, description: 'Available disk quota in kilobytes.' }),
                      ),
                      firmware: t.Optional(
                        t.String({
                          minLength: 1,
                          maxLength: 150,
                          description: 'Device firmware version information',
                        }),
                      ),
                      hasAccelerometerSensor: t.Optional(
                        t.Boolean({
                          description: 'True if a device has a sensor to measure acceleration.',
                        }),
                      ),
                      hasAttachSensor: t.Optional(
                        t.Boolean({
                          description:
                            'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                        }),
                      ),
                      hasHumiditySensor: t.Optional(
                        t.Boolean({
                          description: 'True if a device has a sensor to measure humidity.',
                        }),
                      ),
                      hasNoBattery: t.Optional(
                        t.Boolean({ description: 'False if a device has a battery.' }),
                      ),
                      hasPressureSensor: t.Optional(
                        t.Boolean({
                          description: 'True if a device has a sensor to measure pressure.',
                        }),
                      ),
                      hasTamperSensor: t.Optional(
                        t.Boolean({
                          description:
                            'True if a device has a sensor to detect if device is disassembled.',
                        }),
                      ),
                      hasTemperatureSensor: t.Optional(
                        t.Boolean({
                          description: 'True if a device has a sensor to measure temperature.',
                        }),
                      ),
                      homenetwork: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              mcc: t.Optional(
                                t.Integer({
                                  minimum: 200,
                                  maximum: 999,
                                  description: 'Mobile Country Code',
                                }),
                              ),
                              mnc: t.Optional(
                                t.Integer({
                                  minimum: 0,
                                  maximum: 999,
                                  description: 'Mobile Network Code',
                                }),
                              ),
                              nid: t.Optional(
                                t.Integer({
                                  minimum: 0,
                                  maximum: 65535,
                                  description: 'Network Id, NID',
                                }),
                              ),
                              sid: t.Optional(
                                t.Integer({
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
                      manufacturer: t.Optional(
                        t.String({
                          minLength: 2,
                          maxLength: 50,
                          description: 'Manufacturer of the device (hardware)',
                        }),
                      ),
                      model: t.Optional(
                        t.String({
                          minLength: 1,
                          maxLength: 50,
                          description: 'Model of the device (hardware)',
                        }),
                      ),
                      modules: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              firmwareVersion: t.Optional(
                                t.String({
                                  minLength: 3,
                                  maxLength: 60,
                                  description: 'Installed firmware version',
                                }),
                              ),
                              manufacturer: t.Optional(
                                t.String({
                                  minLength: 2,
                                  maxLength: 50,
                                  description: 'Manufacturer name',
                                }),
                              ),
                              model: t.Optional(
                                t.String({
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
                      name: t.Optional(
                        t.String({
                          minLength: 3,
                          maxLength: 50,
                          description: 'Name of the client software accessing the HERE API',
                        }),
                      ),
                      platform: t.Optional(
                        t.String({
                          minLength: 3,
                          maxLength: 50,
                          description:
                            'Software platform information of the device, for example operating system name and version.',
                        }),
                      ),
                      version: t.Optional(
                        t.String({
                          minLength: 3,
                          maxLength: 60,
                          description:
                            'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                        }),
                      ),
                    },
                    {
                      example: {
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
                      description: 'Information about the client device.\n',
                    },
                  ),
                ),
                iccid: t.Optional(
                  t.String({
                    minLength: 18,
                    maxLength: 22,
                    description: 'SIM card integrated circuit card identifier (ICCID)',
                  }),
                ),
                imsi: t.Optional(
                  t.String({
                    pattern: '^[0-9]{1,15}$',
                    example: '123456789012345',
                    description: "The IMSI of the device's SIM card.\n",
                  }),
                ),
                mode: t.Optional(
                  t.UnionEnum(['unknown', 'normal', 'flight', 'transport', 'sleep'], {
                    description:
                      "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                    default: undefined,
                  }),
                ),
                phoneNumber: t.Optional(
                  t.String({
                    pattern: '^\\+[1-9]\\d{1,14}$',
                    example: '+491234567890',
                    description:
                      'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                  }),
                ),
                reportedSensorData: t.Optional(
                  t.Object(
                    {
                      accelerationG: t.Optional(
                        t.Number({
                          minimum: -100,
                          maximum: 100,
                          description: 'A g-force value of acceleration.',
                        }),
                      ),
                      batteryIsCharging: t.Optional(
                        t.Boolean({ description: 'True if device battery is charging.' }),
                      ),
                      batteryLevel: t.Optional(
                        t.Integer({
                          minimum: 0,
                          maximum: 100,
                          description: 'A value of percentage battery level.',
                        }),
                      ),
                      deviceIsAttached: t.Optional(
                        t.Boolean({ description: 'True if device is attached to an object.' }),
                      ),
                      deviceIsStationary: t.Optional(
                        t.Boolean({ description: "True if device hasn't detected movement." }),
                      ),
                      deviceIsTampered: t.Optional(
                        t.Boolean({ description: 'True if device is tampered.' }),
                      ),
                      pressureHpa: t.Optional(
                        t.Number({
                          minimum: 300,
                          maximum: 1500,
                          description: 'A value of pressure in hectopascal.',
                        }),
                      ),
                      relativeHumidity: t.Optional(
                        t.Number({
                          minimum: 0,
                          maximum: 100,
                          description: 'A value of relative humidity in percent.',
                        }),
                      ),
                      temperatureC: t.Optional(
                        t.Number({
                          minimum: -70,
                          maximum: 100,
                          description: 'A value of temperature in celcius.',
                        }),
                      ),
                      tiltDegree: t.Optional(
                        t.Number({ description: 'A value of tilt in degrees.' }),
                      ),
                    },
                    { description: 'The last known device sensor data reported by the device.\n' },
                  ),
                ),
                stateVersion: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 9007199254740991,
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
          timestamp: t.Integer({
            minimum: 2,
            maximum: 4102448400000,
            description:
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
          }),
        }),
      ),
      id: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 50,
          description:
            'Tracking ID or application specific external ID, needed only if ingesting on behalf of another device.',
        }),
      ),
    },
    {
      example: {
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
    },
  ),
  postV3Response200: t.Object(
    {
      payload: t.Optional(
        t.Object({}, { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' }),
      ),
      system: t.Optional(
        t.Object(
          {
            detectOutliers: t.Optional(
              t.Boolean({ description: 'A boolean value that sets outlier detection on or off' }),
            ),
            disableTracking: t.Optional(
              t.Object(
                {
                  periods: t.Optional(
                    t.Array(
                      t.Object({
                        begin: t.Optional(
                          t.Integer({
                            minimum: 2,
                            maximum: 4102448400000,
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                          }),
                        ),
                        end: t.Optional(
                          t.Integer({
                            minimum: 2,
                            maximum: 4102448400000,
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                          }),
                        ),
                      }),
                      {
                        minItems: 0,
                        maxItems: 1,
                        title: 'Array of periods',
                        description:
                          'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                      },
                    ),
                  ),
                  position: t.Optional(
                    t.Union(
                      [
                        t.Literal('all', {
                          title: 'all positioning',
                          description:
                            'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                        }),
                        t.Array(
                          t.UnionEnum(
                            [
                              'bt',
                              'country',
                              'gsm',
                              'wcdma',
                              'tdscdma',
                              'lte',
                              'cdma',
                              'wlan',
                              'gps',
                            ],
                            {
                              description:
                                'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                              default: undefined,
                            },
                          ),
                          { minItems: 1, title: 'specified positioning methods' },
                        ),
                        t.Literal('', {
                          title: 're-enable',
                          description:
                            'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                        }),
                      ],
                      { description: 'Define position methods to be disabled' },
                    ),
                  ),
                  sensors: t.Optional(
                    t.Union(
                      [
                        t.Literal('all', {
                          title: 'all sensors',
                          description:
                            'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                        }),
                        t.Array(
                          t.UnionEnum(
                            [
                              'accelerationG',
                              'deviceIsAttached',
                              'deviceIsStationary',
                              'batteryIsCharging',
                              'batteryLevel',
                              'pressureHpa',
                              'relativeHumidity',
                              'deviceIsTampered',
                              'temperatureC',
                              'tiltDegree',
                            ],
                            {
                              description:
                                'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                              default: undefined,
                            },
                          ),
                          { minItems: 1, title: 'specified sensors' },
                        ),
                        t.Literal('', {
                          title: 're-enable',
                          description:
                            'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                        }),
                      ],
                      { description: 'Define sensors to be disabled' },
                    ),
                  ),
                },
                {
                  description:
                    'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                },
              ),
            ),
            lastModifiedGeofenceTimestamp: t.Integer({
              minimum: 0,
              maximum: 4102448400000,
              description:
                "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
            }),
            rate: t.Optional(
              t.Object(
                {
                  distanceM: t.Optional(
                    t.Number({
                      minimum: 0,
                      description:
                        'Send an update if the device has moved farther than the specified distance in meters',
                    }),
                  ),
                  sampleMs: t.Optional(
                    t.Number({
                      minimum: 0,
                      description: 'The rate at which to sample signals in milliseconds',
                    }),
                  ),
                  sendMs: t.Optional(
                    t.Number({
                      minimum: 0,
                      description: 'The rate at which to send sample results in milliseconds',
                    }),
                  ),
                },
                {
                  description:
                    'This can be used to specify the rates at which the device performs certain tasks.',
                },
              ),
            ),
            sensorAlarmConfig: t.Optional(
              t.Object(
                {
                  alertAccelerationGMax: t.Optional(
                    t.Number({
                      description: 'An upper threshold value for acceleration in g-forces.',
                    }),
                  ),
                  alertAccelerationGMin: t.Optional(
                    t.Number({
                      description: 'A lower threshold value for acceleration in g-forces.',
                    }),
                  ),
                  alertBatteryLevelPMax: t.Optional(
                    t.Number({
                      description: 'An upper threshold value for battery level percentage.',
                    }),
                  ),
                  alertBatteryLevelPMin: t.Optional(
                    t.Number({
                      description: 'A lower threshold value for battery level percentage.',
                    }),
                  ),
                  alertPressureHpaMax: t.Optional(
                    t.Number({
                      description: 'An upper threshold value for pressure in hectopascals.',
                    }),
                  ),
                  alertPressureHpaMin: t.Optional(
                    t.Number({
                      description: 'A lower threshold value for pressure in hectopascals.',
                    }),
                  ),
                  alertRelativeHumidityMax: t.Optional(
                    t.Number({
                      description: 'An upper threshold value for relative humidity percentage.',
                    }),
                  ),
                  alertRelativeHumidityMin: t.Optional(
                    t.Number({
                      description: 'A lower threshold value for relative humidity percentage.',
                    }),
                  ),
                  alertTemperatureCMax: t.Optional(
                    t.Number({
                      description: 'An upper threshold value for temperature in degrees Celsius.',
                    }),
                  ),
                  alertTemperatureCMin: t.Optional(
                    t.Number({
                      description: 'A lower threshold value for temperature in degrees Celsius.',
                    }),
                  ),
                  alertTiltDegreeMax: t.Optional(
                    t.Number({ description: 'An upper threshold value for tilt in degrees.' }),
                  ),
                  alertTiltDegreeMin: t.Optional(
                    t.Number({ description: 'A lower threshold value for tilt in degrees.' }),
                  ),
                  isAttachAlertEnabled: t.Optional(
                    t.Boolean({
                      description: 'True if attach sensor alert in device is enabled.',
                      default: false,
                    }),
                  ),
                  isTamperAlertEnabled: t.Optional(
                    t.Boolean({
                      description: 'True if tamper sensor alert in device is enabled.',
                      default: false,
                    }),
                  ),
                },
                { description: 'The device sensors alarm configuration.\n' },
              ),
            ),
            sensorLoggingConfigurations: t.Optional(
              t.Array(
                t.Object(
                  {
                    samplingFrequency: t.Optional(
                      t.Number({
                        minimum: 1,
                        description:
                          'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                      }),
                    ),
                    type: t.UnionEnum(
                      ['acceleration', 'pressure', 'temperature', 'humidity', 'gnss'],
                      {
                        description: 'Type of single sensor logging configuration',
                        default: undefined,
                      },
                    ),
                  },
                  { additionalProperties: false },
                ),
                {
                  minItems: 0,
                  maxItems: 5,
                  description: 'An array of objects that holds sensor logging configurations',
                },
              ),
            ),
            sensorLoggingEnabled: t.Optional(
              t.Boolean({ description: 'Flag that sets sensor logging on or off' }),
            ),
            stateVersion: t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              description:
                'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
            }),
            syncGeofences: t.Optional(
              t.Boolean({
                description: 'A boolean value that sets efficient geofencing on or off',
              }),
            ),
            wlanConfigurations: t.Optional(
              t.Array(
                t.Object(
                  {
                    password: t.Optional(
                      t.String({
                        minLength: 8,
                        maxLength: 63,
                        description:
                          "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                      }),
                    ),
                    securityMode: t.UnionEnum(['none', 'wpa2psk'], {
                      description: 'Selected security mode',
                      default: undefined,
                    }),
                    ssid: t.String({
                      minLength: 1,
                      maxLength: 32,
                      description:
                        'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                    }),
                    ssidIsHidden: t.Optional(
                      t.Boolean({ description: 'Flag that informs if SSID is hidden' }),
                    ),
                  },
                  { additionalProperties: false },
                ),
                {
                  minItems: 0,
                  maxItems: 10,
                  description: 'An array of objects that holds wlan configurations',
                },
              ),
            ),
            wlanConnectivityEnabled: t.Optional(
              t.Boolean({ description: 'A boolean value that sets wlan connectivity on or off' }),
            ),
          },
          { description: 'Contains device configuration settings.\n' },
        ),
      ),
      timestamp: t.Optional(
        t.Integer({
          minimum: 2,
          maximum: 4102448400000,
          description:
            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
        }),
      ),
    },
    { description: 'The desired shadow of the device.\n' },
  ),
  postV3Response400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postV3Response401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postV3Response403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postV3Response404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postV3Response413: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postV3Response429: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postV3BatchHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
    authorization: t.String(),
  }),
  postV3BatchBody: t.Object(
    {
      appId: t.Optional(
        t.String({
          description:
            "The user's project appId. Used together with an external ID to identify the virtual devices.",
        }),
      ),
      data: t.Array(
        t.Intersect([
          t.Object({
            payload: t.Optional(
              t.Object(
                {},
                { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
              ),
            ),
            position: t.Optional(
              t.Object(
                {
                  accuracy: t.Number({
                    minimum: 0,
                    description:
                      "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                  }),
                  alt: t.Optional(
                    t.Number({
                      description:
                        'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                    }),
                  ),
                  altaccuracy: t.Optional(
                    t.Number({
                      minimum: 0,
                      description:
                        "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                    }),
                  ),
                  confidence: t.Optional(
                    t.Integer({
                      minimum: 50,
                      maximum: 95,
                      description:
                        'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                    }),
                  ),
                  floor: t.Optional(
                    t.Object(
                      {
                        id: t.String({ description: 'The building id' }),
                        level: t.Number({
                          minimum: -999,
                          maximum: 999,
                          description: 'The floor in the building in integer format',
                        }),
                        name: t.String({ description: 'The building name' }),
                      },
                      { description: 'The building where the measurements were taken' },
                    ),
                  ),
                  heading: t.Optional(
                    t.Integer({
                      minimum: 0,
                      maximum: 359,
                      description:
                        'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                    }),
                  ),
                  lat: t.Number({
                    minimum: -90,
                    maximum: 90,
                    description:
                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  }),
                  lng: t.Number({
                    minimum: -180,
                    maximum: 180,
                    description:
                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  }),
                  satellitecount: t.Optional(
                    t.Integer({
                      minimum: 1,
                      maximum: 50,
                      description:
                        "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                    }),
                  ),
                  speed: t.Optional(
                    t.Integer({
                      minimum: 0,
                      maximum: 9007199254740991,
                      description:
                        'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                    }),
                  ),
                  timestamp: t.Optional(
                    t.Integer({
                      minimum: 2,
                      maximum: 4102448400000,
                      description: 'Timestamp of the position',
                    }),
                  ),
                  type: t.Optional(
                    t.String({
                      description:
                        "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                    }),
                  ),
                  wlancount: t.Optional(
                    t.Integer({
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
            scan: t.Optional(
              t.Object(
                {
                  bt: t.Optional(
                    t.Array(
                      t.Object(
                        {
                          eddystoneId: t.Optional(
                            t.String({
                              minLength: 24,
                              maxLength: 24,
                              description:
                                'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
                            }),
                          ),
                          iBeaconId: t.Optional(
                            t.String({
                              minLength: 28,
                              maxLength: 28,
                              description:
                                'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
                            }),
                          ),
                          mac: t.Optional(
                            t.String({
                              pattern:
                                '^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$',
                              description:
                                'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
                            }),
                          ),
                          rss: t.Integer({
                            minimum: -128,
                            maximum: 0,
                            description: 'Received signal strength (dBm) at the terminal',
                          }),
                          timestamp: t.Optional(
                            t.Date({ description: 'Time of the measurement (UTC)' }),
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
                  cdma: t.Optional(
                    t.Array(
                      t.Object(
                        {
                          baselat: t.Optional(
                            t.Number({
                              minimum: -90,
                              maximum: 90,
                              description: 'Base station latitude (Optional)',
                            }),
                          ),
                          baselng: t.Optional(
                            t.Number({
                              minimum: -180,
                              maximum: 180,
                              description: 'Base station longitude (Optional)',
                            }),
                          ),
                          bsid: t.Integer({
                            minimum: 0,
                            maximum: 65535,
                            description: 'Base Station ID, BID',
                          }),
                          channel: t.Optional(
                            t.Integer({
                              minimum: 0,
                              maximum: 2047,
                              description:
                                'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
                            }),
                          ),
                          nid: t.Integer({
                            minimum: 0,
                            maximum: 65535,
                            description: 'Network Id, NID',
                          }),
                          nmr: t.Optional(
                            t.Array(
                              t.Object(
                                {
                                  bsid: t.Optional(
                                    t.Integer({
                                      minimum: 0,
                                      maximum: 65535,
                                      description: 'Base Station ID (Optional)',
                                    }),
                                  ),
                                  channel: t.Integer({
                                    minimum: 0,
                                    maximum: 2047,
                                    description: 'CDMA channel frequency',
                                  }),
                                  frequency: t.Optional(
                                    t.Integer({
                                      minimum: 0,
                                      maximum: 2047,
                                      description: "Deprecated. Use 'channel' instead.",
                                    }),
                                  ),
                                  pilotpower: t.Optional(
                                    t.Integer({
                                      minimum: -142,
                                      maximum: -49,
                                      description:
                                        'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                                    }),
                                  ),
                                  pnoffset: t.Integer({
                                    minimum: 0,
                                    maximum: 511,
                                    description: 'Pseudonoise offset',
                                  }),
                                },
                                { description: 'CDMA Network measurement' },
                              ),
                              { maxItems: 32, description: 'CDMA Network measurements (Optional)' },
                            ),
                          ),
                          pilotpower: t.Optional(
                            t.Integer({
                              minimum: -142,
                              maximum: -49,
                              description:
                                'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                            }),
                          ),
                          pnoffset: t.Optional(
                            t.Integer({
                              minimum: 0,
                              maximum: 511,
                              description:
                                'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
                            }),
                          ),
                          rz: t.Optional(
                            t.Integer({
                              minimum: 0,
                              maximum: 4095,
                              description: 'Registration zone (Optional)',
                            }),
                          ),
                          sid: t.Integer({
                            minimum: 1,
                            maximum: 32767,
                            description: 'System Id, SID',
                          }),
                          timestamp: t.Optional(
                            t.Date({
                              description: 'Time of the cell measurement (UTC) (Optional)',
                            }),
                          ),
                        },
                        { description: 'CDMA measurement' },
                      ),
                      { maxItems: 16, description: 'CDMA cells' },
                    ),
                  ),
                  country: t.Optional(
                    t.Object(
                      {
                        mcc: t.Integer({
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
                  gps: t.Optional(
                    t.Object(
                      {
                        accuracy: t.Number({
                          minimum: 0,
                          description:
                            "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                        }),
                        alt: t.Optional(
                          t.Number({
                            description:
                              'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                          }),
                        ),
                        altaccuracy: t.Optional(
                          t.Number({
                            minimum: 0,
                            description:
                              "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                          }),
                        ),
                        heading: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 359,
                            description:
                              'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                          }),
                        ),
                        lat: t.Number({
                          minimum: -90,
                          maximum: 90,
                          description:
                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                        }),
                        lng: t.Number({
                          minimum: -180,
                          maximum: 180,
                          description:
                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                        }),
                        satellitecount: t.Optional(
                          t.Integer({
                            minimum: 1,
                            maximum: 50,
                            description:
                              "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                          }),
                        ),
                        speed: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 9007199254740991,
                            description:
                              'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                          }),
                        ),
                        timestamp: t.Optional(
                          t.Integer({
                            minimum: 2,
                            maximum: 4102448400000,
                            description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                          }),
                        ),
                      },
                      {
                        description:
                          "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
                      },
                    ),
                  ),
                  gsm: t.Optional(
                    t.Array(
                      t.Object(
                        {
                          bcch: t.Optional(
                            t.Integer({
                              minimum: 0,
                              maximum: 1023,
                              description:
                                'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
                            }),
                          ),
                          bsic: t.Optional(
                            t.Integer({
                              minimum: 0,
                              maximum: 63,
                              description:
                                'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
                            }),
                          ),
                          cid: t.Integer({
                            minimum: 0,
                            maximum: 65535,
                            description:
                              'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
                          }),
                          lac: t.Integer({
                            minimum: 1,
                            maximum: 65535,
                            description: 'Location Area Code',
                          }),
                          mcc: t.Integer({
                            minimum: 200,
                            maximum: 999,
                            description: 'Mobile Country Code',
                          }),
                          mnc: t.Integer({
                            minimum: 0,
                            maximum: 999,
                            description: 'Mobile Network Code',
                          }),
                          nmr: t.Optional(
                            t.Array(
                              t.Object(
                                {
                                  bcch: t.Integer({
                                    minimum: 0,
                                    maximum: 1023,
                                    description:
                                      'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                                  }),
                                  bsic: t.Integer({
                                    minimum: 0,
                                    maximum: 63,
                                    description:
                                      'Base Station Identity Code (for instance, color code)',
                                  }),
                                  cid: t.Optional(
                                    t.Integer({
                                      minimum: 0,
                                      maximum: 65535,
                                      description: 'Cell Identifier (Optional)',
                                    }),
                                  ),
                                  lac: t.Optional(
                                    t.Integer({
                                      minimum: 1,
                                      maximum: 65535,
                                      description: 'Location Area Code (Optional)',
                                    }),
                                  ),
                                  rxlevel: t.Optional(
                                    t.Integer({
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
                          rxlevel: t.Optional(
                            t.Integer({
                              minimum: -110,
                              maximum: -25,
                              description:
                                'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                            }),
                          ),
                          ta: t.Optional(
                            t.Integer({
                              minimum: 0,
                              maximum: 63,
                              description:
                                'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
                            }),
                          ),
                          timestamp: t.Optional(
                            t.Date({
                              description: 'Time of the cell measurement (UTC) (Optional)',
                            }),
                          ),
                        },
                        { description: 'GSM measurement' },
                      ),
                      { maxItems: 16, description: 'GSM cells (GERAN)' },
                    ),
                  ),
                  lte: t.Optional(
                    t.Array(
                      t.Object(
                        {
                          cid: t.Integer({
                            minimum: 0,
                            maximum: 268435455,
                            description:
                              'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
                          }),
                          earfcn: t.Optional(
                            t.Integer({
                              minimum: 0,
                              maximum: 65535,
                              description:
                                'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
                            }),
                          ),
                          mcc: t.Integer({
                            minimum: 200,
                            maximum: 999,
                            description: 'Mobile Country Code',
                          }),
                          mnc: t.Integer({
                            minimum: 0,
                            maximum: 999,
                            description: 'Mobile Network Code',
                          }),
                          nmr: t.Optional(
                            t.Array(
                              t.Object(
                                {
                                  cid: t.Optional(
                                    t.Integer({
                                      minimum: 0,
                                      maximum: 268435455,
                                      description: 'E-UTRA Cell Identifier (Optional)',
                                    }),
                                  ),
                                  earfcn: t.Integer({
                                    minimum: 0,
                                    maximum: 65535,
                                    description: 'Evolved Absolute Radio Frequency Channel',
                                  }),
                                  pci: t.Integer({
                                    minimum: 0,
                                    maximum: 503,
                                    description: 'Physical Cell Identity',
                                  }),
                                  rsrp: t.Optional(
                                    t.Integer({
                                      minimum: -140,
                                      maximum: -44,
                                      description:
                                        'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                                    }),
                                  ),
                                  rsrq: t.Optional(
                                    t.Number({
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
                          pci: t.Optional(
                            t.Integer({
                              minimum: 0,
                              maximum: 503,
                              description:
                                'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
                            }),
                          ),
                          rsrp: t.Optional(
                            t.Integer({
                              minimum: -140,
                              maximum: -44,
                              description:
                                'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                            }),
                          ),
                          rsrq: t.Optional(
                            t.Number({
                              minimum: -19.5,
                              maximum: -3,
                              description:
                                'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                            }),
                          ),
                          ta: t.Optional(
                            t.Integer({
                              minimum: 0,
                              maximum: 1282,
                              description:
                                'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
                            }),
                          ),
                          tac: t.Optional(
                            t.Integer({
                              minimum: 0,
                              maximum: 65535,
                              description: 'Tracking Area Code (Optional)',
                            }),
                          ),
                          timestamp: t.Optional(
                            t.Date({
                              description: 'Time of the cell measurement (UTC) (Optional)',
                            }),
                          ),
                        },
                        { description: 'LTE measurement' },
                      ),
                      { maxItems: 16, description: 'LTE cells (E-UTRA, 4G)' },
                    ),
                  ),
                  tdscdma: t.Optional(
                    t.Array(
                      t.Object(
                        {
                          cellparams: t.Optional(
                            t.Integer({
                              minimum: 0,
                              maximum: 127,
                              description:
                                'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
                            }),
                          ),
                          cid: t.Integer({
                            minimum: 0,
                            maximum: 268435455,
                            description:
                              'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
                          }),
                          lac: t.Optional(
                            t.Integer({
                              minimum: 1,
                              maximum: 65535,
                              description: 'Location Area Code (Optional)',
                            }),
                          ),
                          mcc: t.Integer({
                            minimum: 200,
                            maximum: 999,
                            description: 'Mobile Country Code',
                          }),
                          mnc: t.Integer({
                            minimum: 0,
                            maximum: 999,
                            description: 'Mobile Network Code',
                          }),
                          nmr: t.Optional(
                            t.Array(
                              t.Object(
                                {
                                  cellparams: t.Integer({
                                    minimum: 0,
                                    maximum: 127,
                                    description: 'Cell Parameters ID (CDMA Spreading Code ID)',
                                  }),
                                  cid: t.Optional(
                                    t.Integer({
                                      minimum: 0,
                                      maximum: 268435455,
                                      description: 'Cell Identifier (uc-id) (Optional)',
                                    }),
                                  ),
                                  pathloss: t.Optional(
                                    t.Integer({
                                      minimum: 46,
                                      maximum: 158,
                                      description:
                                        'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                                    }),
                                  ),
                                  rscp: t.Optional(
                                    t.Integer({
                                      minimum: -120,
                                      maximum: -25,
                                      description:
                                        'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                    }),
                                  ),
                                  uarfcn: t.Integer({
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
                          pathloss: t.Optional(
                            t.Integer({
                              minimum: 46,
                              maximum: 158,
                              description:
                                'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                            }),
                          ),
                          rscp: t.Optional(
                            t.Integer({
                              minimum: -120,
                              maximum: -25,
                              description:
                                'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                            }),
                          ),
                          ta: t.Optional(
                            t.Integer({
                              minimum: 0,
                              maximum: 1530,
                              description:
                                'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
                            }),
                          ),
                          timestamp: t.Optional(
                            t.Date({
                              description: 'Time of the cell measurement (UTC) (Optional)',
                            }),
                          ),
                          uarfcn: t.Optional(
                            t.Integer({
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
                  wcdma: t.Optional(
                    t.Array(
                      t.Object(
                        {
                          cid: t.Integer({
                            minimum: 0,
                            maximum: 268435455,
                            description:
                              'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
                          }),
                          lac: t.Optional(
                            t.Integer({
                              minimum: 1,
                              maximum: 65535,
                              description: 'Location Area Code (Optional)',
                            }),
                          ),
                          mcc: t.Integer({
                            minimum: 200,
                            maximum: 999,
                            description: 'Mobile Country Code',
                          }),
                          mnc: t.Integer({
                            minimum: 0,
                            maximum: 999,
                            description: 'Mobile Network Code',
                          }),
                          nmr: t.Optional(
                            t.Array(
                              t.Object(
                                {
                                  cid: t.Optional(
                                    t.Integer({
                                      minimum: 0,
                                      maximum: 268435455,
                                      description: 'UTRAN Cell Identifier (uc-id) (Optional)',
                                    }),
                                  ),
                                  pathloss: t.Optional(
                                    t.Integer({
                                      minimum: 46,
                                      maximum: 158,
                                      description: 'UTRAN path loss (dB) (Optional).',
                                    }),
                                  ),
                                  psc: t.Integer({
                                    minimum: 0,
                                    maximum: 511,
                                    description:
                                      'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                                  }),
                                  rscp: t.Optional(
                                    t.Integer({
                                      minimum: -120,
                                      maximum: -25,
                                      description:
                                        'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                    }),
                                  ),
                                  uarfcndl: t.Integer({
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
                          pathloss: t.Optional(
                            t.Integer({
                              minimum: 46,
                              maximum: 158,
                              description: 'UTRAN path loss (dB) (Optional).',
                            }),
                          ),
                          psc: t.Optional(
                            t.Integer({
                              minimum: 0,
                              maximum: 511,
                              description:
                                'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
                            }),
                          ),
                          rscp: t.Optional(
                            t.Integer({
                              minimum: -120,
                              maximum: -25,
                              description:
                                'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                            }),
                          ),
                          timestamp: t.Optional(
                            t.Date({
                              description: 'Time of the cell measurement (UTC) (Optional)',
                            }),
                          ),
                          uarfcndl: t.Optional(
                            t.Integer({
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
                  wlan: t.Optional(
                    t.Array(
                      t.Object(
                        {
                          band: t.Optional(
                            t.UnionEnum([2.4, 3.65, 5], {
                              description:
                                'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                              default: undefined,
                            }),
                          ),
                          mac: t.String({
                            pattern:
                              '^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$',
                            description:
                              "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                          }),
                          powrx: t.Optional(
                            t.Integer({
                              minimum: -128,
                              maximum: 0,
                              description: 'Received signal level (dBm) at the terminal (Optional)',
                            }),
                          ),
                          timestamp: t.Optional(
                            t.Date({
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
            system: t.Optional(
              t.Object(
                {
                  client: t.Optional(
                    t.Object(
                      {
                        accelerometerSensorRange: t.Optional(
                          t.Array(t.Integer({ minimum: -1000, maximum: 1000 }), {
                            maxItems: 5,
                            description:
                              'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                          }),
                        ),
                        diagnosticscode: t.Optional(
                          t.Number({ description: 'Device diagnostics code.' }),
                        ),
                        diskquota: t.Optional(
                          t.Number({
                            minimum: 0,
                            description: 'Available disk quota in kilobytes.',
                          }),
                        ),
                        firmware: t.Optional(
                          t.String({
                            minLength: 1,
                            maxLength: 150,
                            description: 'Device firmware version information',
                          }),
                        ),
                        hasAccelerometerSensor: t.Optional(
                          t.Boolean({
                            description: 'True if a device has a sensor to measure acceleration.',
                          }),
                        ),
                        hasAttachSensor: t.Optional(
                          t.Boolean({
                            description:
                              'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                          }),
                        ),
                        hasHumiditySensor: t.Optional(
                          t.Boolean({
                            description: 'True if a device has a sensor to measure humidity.',
                          }),
                        ),
                        hasNoBattery: t.Optional(
                          t.Boolean({ description: 'False if a device has a battery.' }),
                        ),
                        hasPressureSensor: t.Optional(
                          t.Boolean({
                            description: 'True if a device has a sensor to measure pressure.',
                          }),
                        ),
                        hasTamperSensor: t.Optional(
                          t.Boolean({
                            description:
                              'True if a device has a sensor to detect if device is disassembled.',
                          }),
                        ),
                        hasTemperatureSensor: t.Optional(
                          t.Boolean({
                            description: 'True if a device has a sensor to measure temperature.',
                          }),
                        ),
                        homenetwork: t.Optional(
                          t.Array(
                            t.Object(
                              {
                                mcc: t.Optional(
                                  t.Integer({
                                    minimum: 200,
                                    maximum: 999,
                                    description: 'Mobile Country Code',
                                  }),
                                ),
                                mnc: t.Optional(
                                  t.Integer({
                                    minimum: 0,
                                    maximum: 999,
                                    description: 'Mobile Network Code',
                                  }),
                                ),
                                nid: t.Optional(
                                  t.Integer({
                                    minimum: 0,
                                    maximum: 65535,
                                    description: 'Network Id, NID',
                                  }),
                                ),
                                sid: t.Optional(
                                  t.Integer({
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
                        manufacturer: t.Optional(
                          t.String({
                            minLength: 2,
                            maxLength: 50,
                            description: 'Manufacturer of the device (hardware)',
                          }),
                        ),
                        model: t.Optional(
                          t.String({
                            minLength: 1,
                            maxLength: 50,
                            description: 'Model of the device (hardware)',
                          }),
                        ),
                        modules: t.Optional(
                          t.Array(
                            t.Object(
                              {
                                firmwareVersion: t.Optional(
                                  t.String({
                                    minLength: 3,
                                    maxLength: 60,
                                    description: 'Installed firmware version',
                                  }),
                                ),
                                manufacturer: t.Optional(
                                  t.String({
                                    minLength: 2,
                                    maxLength: 50,
                                    description: 'Manufacturer name',
                                  }),
                                ),
                                model: t.Optional(
                                  t.String({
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
                        name: t.Optional(
                          t.String({
                            minLength: 3,
                            maxLength: 50,
                            description: 'Name of the client software accessing the HERE API',
                          }),
                        ),
                        platform: t.Optional(
                          t.String({
                            minLength: 3,
                            maxLength: 50,
                            description:
                              'Software platform information of the device, for example operating system name and version.',
                          }),
                        ),
                        version: t.Optional(
                          t.String({
                            minLength: 3,
                            maxLength: 60,
                            description:
                              'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                          }),
                        ),
                      },
                      {
                        example: {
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
                        description: 'Information about the client device.\n',
                      },
                    ),
                  ),
                  iccid: t.Optional(
                    t.String({
                      minLength: 18,
                      maxLength: 22,
                      description: 'SIM card integrated circuit card identifier (ICCID)',
                    }),
                  ),
                  imsi: t.Optional(
                    t.String({
                      pattern: '^[0-9]{1,15}$',
                      example: '123456789012345',
                      description: "The IMSI of the device's SIM card.\n",
                    }),
                  ),
                  mode: t.Optional(
                    t.UnionEnum(['unknown', 'normal', 'flight', 'transport', 'sleep'], {
                      description:
                        "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                      default: undefined,
                    }),
                  ),
                  phoneNumber: t.Optional(
                    t.String({
                      pattern: '^\\+[1-9]\\d{1,14}$',
                      example: '+491234567890',
                      description:
                        'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                    }),
                  ),
                  reportedSensorData: t.Optional(
                    t.Object(
                      {
                        accelerationG: t.Optional(
                          t.Number({
                            minimum: -100,
                            maximum: 100,
                            description: 'A g-force value of acceleration.',
                          }),
                        ),
                        batteryIsCharging: t.Optional(
                          t.Boolean({ description: 'True if device battery is charging.' }),
                        ),
                        batteryLevel: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 100,
                            description: 'A value of percentage battery level.',
                          }),
                        ),
                        deviceIsAttached: t.Optional(
                          t.Boolean({ description: 'True if device is attached to an object.' }),
                        ),
                        deviceIsStationary: t.Optional(
                          t.Boolean({ description: "True if device hasn't detected movement." }),
                        ),
                        deviceIsTampered: t.Optional(
                          t.Boolean({ description: 'True if device is tampered.' }),
                        ),
                        pressureHpa: t.Optional(
                          t.Number({
                            minimum: 300,
                            maximum: 1500,
                            description: 'A value of pressure in hectopascal.',
                          }),
                        ),
                        relativeHumidity: t.Optional(
                          t.Number({
                            minimum: 0,
                            maximum: 100,
                            description: 'A value of relative humidity in percent.',
                          }),
                        ),
                        temperatureC: t.Optional(
                          t.Number({
                            minimum: -70,
                            maximum: 100,
                            description: 'A value of temperature in celcius.',
                          }),
                        ),
                        tiltDegree: t.Optional(
                          t.Number({ description: 'A value of tilt in degrees.' }),
                        ),
                      },
                      {
                        description: 'The last known device sensor data reported by the device.\n',
                      },
                    ),
                  ),
                  stateVersion: t.Optional(
                    t.Integer({
                      minimum: 0,
                      maximum: 9007199254740991,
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
            timestamp: t.Integer({
              minimum: 2,
              maximum: 4102448400000,
              description:
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
            }),
          }),
          t.Object({
            id: t.Optional(
              t.String({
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
      example: {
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
    },
  ),
  postV3BatchResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postV3BatchResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postV3BatchResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postV3BatchResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postV3BatchResponse413: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postV3BatchResponse429: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getV3HealthResponse200: t.Object(
    { message: t.Optional(t.String({ description: 'Health status' })) },
    { example: { message: 'healthy' } },
  ),
  getV3VersionResponse200: t.Unknown(),
} as const

export type V3Model = { [k in keyof typeof V3Model]: UnwrapSchema<(typeof V3Model)[k]> }
