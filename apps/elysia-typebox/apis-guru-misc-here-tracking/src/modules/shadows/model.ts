import { t, type UnwrapSchema } from 'elysia'

export const ShadowsModel = {
  postShadowsV2BatchQuery: t.Object({
    after: t.Optional(t.Number({ minimum: 0 })),
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  postShadowsV2BatchHeaders: t.Object({ 'x-request-id': t.Optional(t.String({ format: 'uuid' })) }),
  postShadowsV2BatchBody: t.Array(
    t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
    {
      minItems: 1,
      maxItems: 100,
      example: [
        'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
        'HERE-b0146d7b-2e46-4cee-bc71-6da03ba2da85',
      ],
      description: 'An array of trackingIds of devices',
    },
  ),
  postShadowsV2BatchResponse200: t.Array(
    t.Object({
      appId: t.Optional(
        t.String({
          minLength: 8,
          description: 'Virtual device application ID, only present when the device is virtual',
        }),
      ),
      body: t.Optional(
        t.Object(
          {
            desired: t.Optional(
              t.Object(
                {
                  payload: t.Optional(
                    t.Object(
                      {},
                      { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
                    ),
                  ),
                  system: t.Optional(
                    t.Object(
                      {
                        detectOutliers: t.Optional(
                          t.Boolean({
                            description: 'A boolean value that sets outlier detection on or off',
                          }),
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
                                  description:
                                    'The rate at which to sample signals in milliseconds',
                                }),
                              ),
                              sendMs: t.Optional(
                                t.Number({
                                  minimum: 0,
                                  description:
                                    'The rate at which to send sample results in milliseconds',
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
                                  description:
                                    'An upper threshold value for acceleration in g-forces.',
                                }),
                              ),
                              alertAccelerationGMin: t.Optional(
                                t.Number({
                                  description:
                                    'A lower threshold value for acceleration in g-forces.',
                                }),
                              ),
                              alertBatteryLevelPMax: t.Optional(
                                t.Number({
                                  description:
                                    'An upper threshold value for battery level percentage.',
                                }),
                              ),
                              alertBatteryLevelPMin: t.Optional(
                                t.Number({
                                  description:
                                    'A lower threshold value for battery level percentage.',
                                }),
                              ),
                              alertPressureHpaMax: t.Optional(
                                t.Number({
                                  description:
                                    'An upper threshold value for pressure in hectopascals.',
                                }),
                              ),
                              alertPressureHpaMin: t.Optional(
                                t.Number({
                                  description:
                                    'A lower threshold value for pressure in hectopascals.',
                                }),
                              ),
                              alertRelativeHumidityMax: t.Optional(
                                t.Number({
                                  description:
                                    'An upper threshold value for relative humidity percentage.',
                                }),
                              ),
                              alertRelativeHumidityMin: t.Optional(
                                t.Number({
                                  description:
                                    'A lower threshold value for relative humidity percentage.',
                                }),
                              ),
                              alertTemperatureCMax: t.Optional(
                                t.Number({
                                  description:
                                    'An upper threshold value for temperature in degrees Celsius.',
                                }),
                              ),
                              alertTemperatureCMin: t.Optional(
                                t.Number({
                                  description:
                                    'A lower threshold value for temperature in degrees Celsius.',
                                }),
                              ),
                              alertTiltDegreeMax: t.Optional(
                                t.Number({
                                  description: 'An upper threshold value for tilt in degrees.',
                                }),
                              ),
                              alertTiltDegreeMin: t.Optional(
                                t.Number({
                                  description: 'A lower threshold value for tilt in degrees.',
                                }),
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
                              description:
                                'An array of objects that holds sensor logging configurations',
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
                          t.Boolean({
                            description: 'A boolean value that sets wlan connectivity on or off',
                          }),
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
            ),
            reported: t.Optional(
              t.Object(
                {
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
                                  description:
                                    'True if a device has a sensor to measure acceleration.',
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
                                  description:
                                    'True if a device has a sensor to measure temperature.',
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
                        computed: t.Optional(
                          t.Object(
                            {
                              lastMovedTimestamp: t.Optional(
                                t.Integer({
                                  maximum: 9007199254740991,
                                  description:
                                    'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                }),
                              ),
                              moving: t.Optional(
                                t.Boolean({
                                  description:
                                    'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                }),
                              ),
                              online: t.Optional(
                                t.Boolean({
                                  description:
                                    "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                                }),
                              ),
                              outlier: t.Optional(
                                t.Object(
                                  {
                                    correctedPosition: t.Optional(
                                      t.Object(
                                        {
                                          accuracy: t.Number({
                                            minimum: 0,
                                            description:
                                              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                          }),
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
                                          timestamp: t.Optional(
                                            t.Integer({
                                              minimum: 2,
                                              maximum: 4102448400000,
                                              description:
                                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'HERE Tracking estimate of more correct position.',
                                        },
                                      ),
                                    ),
                                    reason: t.String({
                                      description:
                                        'Reason why position was considered to be an outlier.',
                                    }),
                                  },
                                  {
                                    description:
                                      'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                  },
                                ),
                              ),
                            },
                            {
                              description:
                                'Values computed by HERE Tracking based on other data available.',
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
                                t.Boolean({
                                  description: 'True if device is attached to an object.',
                                }),
                              ),
                              deviceIsStationary: t.Optional(
                                t.Boolean({
                                  description: "True if device hasn't detected movement.",
                                }),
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
                              description:
                                'The last known device sensor data reported by the device.\n',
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
                  timestamp: t.Optional(
                    t.Integer({
                      minimum: 2,
                      maximum: 4102448400000,
                      description:
                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                    }),
                  ),
                },
                {
                  description:
                    'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                },
              ),
            ),
          },
          { description: 'The data that Shadows persists for each device.\n' },
        ),
      ),
      externalId: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 50,
          description: 'Virtual device external ID, only present when the device is virtual',
        }),
      ),
      statusCode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      trackingId: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
      ),
    }),
    {
      example: [
        {
          body: {
            desired: {},
            reported: {
              position: { accuracy: 30, lat: 40, lng: 30.2 },
              system: { phoneNumber: '+4917012345' },
            },
          },
          statusCode: 200,
          trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
        },
        { statusCode: 404, trackingId: 'HERE-b0146d7b-2e46-4cee-bc71-6da03ba2da85' },
      ],
    },
  ),
  postShadowsV2BatchResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postShadowsV2BatchResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postShadowsV2BatchResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShadowsV2HealthResponse200: t.Object(
    { message: t.Optional(t.String({ description: 'Health status' })) },
    { example: { message: 'healthy' } },
  ),
  getShadowsV2VersionResponse200: t.Unknown(),
  getShadowsV2ByTrackingIdParams: t.Object({
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    }),
  }),
  getShadowsV2ByTrackingIdQuery: t.Object({ appId: t.Optional(t.String({ minLength: 8 })) }),
  getShadowsV2ByTrackingIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getShadowsV2ByTrackingIdResponse200: t.Object(
    {
      desired: t.Optional(
        t.Object(
          {
            payload: t.Optional(
              t.Object(
                {},
                { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
              ),
            ),
            system: t.Optional(
              t.Object(
                {
                  detectOutliers: t.Optional(
                    t.Boolean({
                      description: 'A boolean value that sets outlier detection on or off',
                    }),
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
                            description:
                              'An upper threshold value for relative humidity percentage.',
                          }),
                        ),
                        alertRelativeHumidityMin: t.Optional(
                          t.Number({
                            description:
                              'A lower threshold value for relative humidity percentage.',
                          }),
                        ),
                        alertTemperatureCMax: t.Optional(
                          t.Number({
                            description:
                              'An upper threshold value for temperature in degrees Celsius.',
                          }),
                        ),
                        alertTemperatureCMin: t.Optional(
                          t.Number({
                            description:
                              'A lower threshold value for temperature in degrees Celsius.',
                          }),
                        ),
                        alertTiltDegreeMax: t.Optional(
                          t.Number({
                            description: 'An upper threshold value for tilt in degrees.',
                          }),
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
                    t.Boolean({
                      description: 'A boolean value that sets wlan connectivity on or off',
                    }),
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
      ),
      reported: t.Optional(
        t.Object(
          {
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
                  computed: t.Optional(
                    t.Object(
                      {
                        lastMovedTimestamp: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description:
                              'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                          }),
                        ),
                        moving: t.Optional(
                          t.Boolean({
                            description:
                              'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                          }),
                        ),
                        online: t.Optional(
                          t.Boolean({
                            description:
                              "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                          }),
                        ),
                        outlier: t.Optional(
                          t.Object(
                            {
                              correctedPosition: t.Optional(
                                t.Object(
                                  {
                                    accuracy: t.Number({
                                      minimum: 0,
                                      description:
                                        "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                    }),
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
                                    timestamp: t.Optional(
                                      t.Integer({
                                        minimum: 2,
                                        maximum: 4102448400000,
                                        description:
                                          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                      }),
                                    ),
                                  },
                                  {
                                    description: 'HERE Tracking estimate of more correct position.',
                                  },
                                ),
                              ),
                              reason: t.String({
                                description: 'Reason why position was considered to be an outlier.',
                              }),
                            },
                            {
                              description:
                                'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                            },
                          ),
                        ),
                      },
                      {
                        description:
                          'Values computed by HERE Tracking based on other data available.',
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
            timestamp: t.Optional(
              t.Integer({
                minimum: 2,
                maximum: 4102448400000,
                description:
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
              }),
            ),
          },
          {
            description:
              'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
          },
        ),
      ),
    },
    { description: 'The data that Shadows persists for each device.\n' },
  ),
  getShadowsV2ByTrackingIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShadowsV2ByTrackingIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShadowsV2ByTrackingIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShadowsV2ByTrackingIdResponse404: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
      details: t.Optional(t.Unknown()),
      error: t.String({ description: 'An HTTP error description' }),
      id: t.String({
        format: 'uuid',
        description: 'An error ID that allows you to trace the error details',
      }),
      message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
    },
    {
      example: [
        {
          code: 401,
          details: { hereErrorCode: 401306 },
          error: 'Unauthorized',
          id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
          message:
            'Invalid Authorization, the request lacks valid authentication credentials for the target resource.',
        },
      ],
    },
  ),
  putShadowsV2ByTrackingIdParams: t.Object({
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  putShadowsV2ByTrackingIdQuery: t.Object({ appId: t.Optional(t.String({ minLength: 8 })) }),
  putShadowsV2ByTrackingIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
    'content-length': t.Number({ minimum: 0, maximum: 1000 }),
  }),
  putShadowsV2ByTrackingIdBody: t.Object(
    {
      desired: t.Object(
        {
          payload: t.Optional(
            t.Object(
              {},
              { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
            ),
          ),
          system: t.Optional(
            t.Object(
              {
                detectOutliers: t.Optional(
                  t.Boolean({
                    description: 'A boolean value that sets outlier detection on or off',
                  }),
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
                  t.Boolean({
                    description: 'A boolean value that sets wlan connectivity on or off',
                  }),
                ),
              },
              {
                additionalProperties: false,
                description:
                  'Contains values for the device configuration. HERE Tracking uses these values\nfor various application flows.\n',
              },
            ),
          ),
        },
        { additionalProperties: false, description: 'The desired shadow of the device.\n' },
      ),
    },
    { additionalProperties: false },
  ),
  putShadowsV2ByTrackingIdResponse200: t.Object(
    {
      desired: t.Optional(
        t.Object(
          {
            payload: t.Optional(
              t.Object(
                {},
                { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
              ),
            ),
            system: t.Optional(
              t.Object(
                {
                  detectOutliers: t.Optional(
                    t.Boolean({
                      description: 'A boolean value that sets outlier detection on or off',
                    }),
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
                            description:
                              'An upper threshold value for relative humidity percentage.',
                          }),
                        ),
                        alertRelativeHumidityMin: t.Optional(
                          t.Number({
                            description:
                              'A lower threshold value for relative humidity percentage.',
                          }),
                        ),
                        alertTemperatureCMax: t.Optional(
                          t.Number({
                            description:
                              'An upper threshold value for temperature in degrees Celsius.',
                          }),
                        ),
                        alertTemperatureCMin: t.Optional(
                          t.Number({
                            description:
                              'A lower threshold value for temperature in degrees Celsius.',
                          }),
                        ),
                        alertTiltDegreeMax: t.Optional(
                          t.Number({
                            description: 'An upper threshold value for tilt in degrees.',
                          }),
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
                    t.Boolean({
                      description: 'A boolean value that sets wlan connectivity on or off',
                    }),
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
      ),
      reported: t.Optional(
        t.Object(
          {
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
                  computed: t.Optional(
                    t.Object(
                      {
                        lastMovedTimestamp: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description:
                              'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                          }),
                        ),
                        moving: t.Optional(
                          t.Boolean({
                            description:
                              'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                          }),
                        ),
                        online: t.Optional(
                          t.Boolean({
                            description:
                              "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                          }),
                        ),
                        outlier: t.Optional(
                          t.Object(
                            {
                              correctedPosition: t.Optional(
                                t.Object(
                                  {
                                    accuracy: t.Number({
                                      minimum: 0,
                                      description:
                                        "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                    }),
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
                                    timestamp: t.Optional(
                                      t.Integer({
                                        minimum: 2,
                                        maximum: 4102448400000,
                                        description:
                                          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                      }),
                                    ),
                                  },
                                  {
                                    description: 'HERE Tracking estimate of more correct position.',
                                  },
                                ),
                              ),
                              reason: t.String({
                                description: 'Reason why position was considered to be an outlier.',
                              }),
                            },
                            {
                              description:
                                'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                            },
                          ),
                        ),
                      },
                      {
                        description:
                          'Values computed by HERE Tracking based on other data available.',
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
            timestamp: t.Optional(
              t.Integer({
                minimum: 2,
                maximum: 4102448400000,
                description:
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
              }),
            ),
          },
          {
            description:
              'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
          },
        ),
      ),
    },
    { description: 'The data that Shadows persists for each device.\n' },
  ),
  putShadowsV2ByTrackingIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putShadowsV2ByTrackingIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putShadowsV2ByTrackingIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putShadowsV2ByTrackingIdResponse409: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putShadowsV2ByTrackingIdResponse413: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteShadowsV2ByTrackingIdParams: t.Object({
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  deleteShadowsV2ByTrackingIdQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
    desired: t.Optional(t.Boolean({ default: true })),
    reported: t.Optional(t.Boolean({ default: true })),
  }),
  deleteShadowsV2ByTrackingIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  deleteShadowsV2ByTrackingIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteShadowsV2ByTrackingIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteShadowsV2ByTrackingIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteShadowsV2ByTrackingIdResponse404: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
      details: t.Optional(t.Unknown()),
      error: t.String({ description: 'An HTTP error description' }),
      id: t.String({
        format: 'uuid',
        description: 'An error ID that allows you to trace the error details',
      }),
      message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
    },
    {
      example: [
        {
          code: 401,
          details: { hereErrorCode: 401306 },
          error: 'Unauthorized',
          id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
          message:
            'Invalid Authorization, the request lacks valid authentication credentials for the target resource.',
        },
      ],
    },
  ),
  getShadowsV2ByTrackingIdByStateParams: t.Object({
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    }),
    state: t.UnionEnum(['desired', 'reported'], { default: undefined }),
  }),
  getShadowsV2ByTrackingIdByStateQuery: t.Object({ appId: t.Optional(t.String({ minLength: 8 })) }),
  getShadowsV2ByTrackingIdByStateHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getShadowsV2ByTrackingIdByStateResponse200: t.Union([
    t.Object(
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
      { title: 'desired', description: 'The desired shadow of the device.\n' },
    ),
    t.Object(
      {
        payload: t.Optional(
          t.Object({}, { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' }),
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
              computed: t.Optional(
                t.Object(
                  {
                    lastMovedTimestamp: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description:
                          'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                      }),
                    ),
                    moving: t.Optional(
                      t.Boolean({
                        description:
                          'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                      }),
                    ),
                    online: t.Optional(
                      t.Boolean({
                        description:
                          "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                      }),
                    ),
                    outlier: t.Optional(
                      t.Object(
                        {
                          correctedPosition: t.Optional(
                            t.Object(
                              {
                                accuracy: t.Number({
                                  minimum: 0,
                                  description:
                                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                }),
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
                                timestamp: t.Optional(
                                  t.Integer({
                                    minimum: 2,
                                    maximum: 4102448400000,
                                    description:
                                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                  }),
                                ),
                              },
                              { description: 'HERE Tracking estimate of more correct position.' },
                            ),
                          ),
                          reason: t.String({
                            description: 'Reason why position was considered to be an outlier.',
                          }),
                        },
                        {
                          description:
                            'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                        },
                      ),
                    ),
                  },
                  {
                    description: 'Values computed by HERE Tracking based on other data available.',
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
        timestamp: t.Optional(
          t.Integer({
            minimum: 2,
            maximum: 4102448400000,
            description:
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
          }),
        ),
      },
      {
        title: 'reported',
        description:
          'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
      },
    ),
  ]),
  getShadowsV2ByTrackingIdByStateResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShadowsV2ByTrackingIdByStateResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShadowsV2ByTrackingIdByStateResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShadowsV2ByTrackingIdByStateResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShadowsV2ByTrackingIdByStateBySelectorParams: t.Object({
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    }),
    state: t.UnionEnum(['desired', 'reported'], { default: undefined }),
    selector: t.String(),
  }),
  getShadowsV2ByTrackingIdByStateBySelectorQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  getShadowsV2ByTrackingIdByStateBySelectorHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getShadowsV2ByTrackingIdByStateBySelectorResponse200: t.Union([
    t.Object({}),
    t.Array(t.Unknown()),
  ]),
  getShadowsV2ByTrackingIdByStateBySelectorResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShadowsV2ByTrackingIdByStateBySelectorResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShadowsV2ByTrackingIdByStateBySelectorResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShadowsV2ByTrackingIdByStateBySelectorResponse404: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
      details: t.Optional(t.Unknown()),
      error: t.String({ description: 'An HTTP error description' }),
      id: t.String({
        format: 'uuid',
        description: 'An error ID that allows you to trace the error details',
      }),
      message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
    },
    {
      example: [
        {
          code: 401,
          details: { hereErrorCode: 401306 },
          error: 'Unauthorized',
          id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
          message:
            'Invalid Authorization, the request lacks valid authentication credentials for the target resource.',
        },
      ],
    },
  ),
  getShadowsV2ByTrackingIdByStateBySelectorResponse422: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
      details: t.Optional(t.Unknown()),
      error: t.String({ description: 'An HTTP error description' }),
      id: t.String({
        format: 'uuid',
        description: 'An error ID that allows you to trace the error details',
      }),
      message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
    },
    {
      example: [
        {
          code: 401,
          details: { hereErrorCode: 401306 },
          error: 'Unauthorized',
          id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
          message:
            'Invalid Authorization, the request lacks valid authentication credentials for the target resource.',
        },
      ],
    },
  ),
  getShadowsV4Query: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
    pageToken: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    after: t.Optional(t.Date()),
    sort: t.Optional(
      t.String({ pattern: '^(trackingId|reported.timestamp|desired.timestamp):(asc|desc)$' }),
    ),
    bbox: t.Optional(
      t.Array(
        t.Number({
          minimum: -180,
          maximum: 180,
          description: 'Latitude and longitude of Northwest and Southeast corners.',
        }),
        { minItems: 4, maxItems: 4 },
      ),
    ),
  }),
  getShadowsV4Headers: t.Object({ 'x-request-id': t.Optional(t.String({ format: 'uuid' })) }),
  getShadowsV4Response200: t.Object(
    {
      count: t.Integer({
        minimum: 0,
        maximum: 1000,
        description: 'Number of items returned in the response',
      }),
      items: t.Array(
        t.Object({
          appId: t.Optional(
            t.String({
              minLength: 8,
              description: 'Virtual device application ID, only present when the device is virtual',
            }),
          ),
          externalId: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 50,
              description: 'Virtual device external ID, only present when the device is virtual',
            }),
          ),
          shadow: t.Object({
            desired: t.Object(
              {
                payload: t.Optional(
                  t.Object(
                    {},
                    { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
                  ),
                ),
                system: t.Optional(
                  t.Object(
                    {
                      detectOutliers: t.Optional(
                        t.Boolean({
                          description: 'A boolean value that sets outlier detection on or off',
                        }),
                      ),
                      disableTracking: t.Optional(
                        t.Object(
                          {
                            periods: t.Optional(
                              t.Array(
                                t.Object({
                                  begin: t.Optional(
                                    t.Date({
                                      description:
                                        'Begin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                    }),
                                  ),
                                  end: t.Optional(
                                    t.Date({
                                      description:
                                        'End time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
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
                      lastModifiedGeofenceTimestamp: t.Date({
                        description:
                          "The time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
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
                                description:
                                  'The rate at which to send sample results in milliseconds',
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
                                description:
                                  'An upper threshold value for acceleration in g-forces.',
                              }),
                            ),
                            alertAccelerationGMin: t.Optional(
                              t.Number({
                                description:
                                  'A lower threshold value for acceleration in g-forces.',
                              }),
                            ),
                            alertBatteryLevelPMax: t.Optional(
                              t.Number({
                                description:
                                  'An upper threshold value for battery level percentage.',
                              }),
                            ),
                            alertBatteryLevelPMin: t.Optional(
                              t.Number({
                                description:
                                  'A lower threshold value for battery level percentage.',
                              }),
                            ),
                            alertPressureHpaMax: t.Optional(
                              t.Number({
                                description:
                                  'An upper threshold value for pressure in hectopascals.',
                              }),
                            ),
                            alertPressureHpaMin: t.Optional(
                              t.Number({
                                description:
                                  'A lower threshold value for pressure in hectopascals.',
                              }),
                            ),
                            alertRelativeHumidityMax: t.Optional(
                              t.Number({
                                description:
                                  'An upper threshold value for relative humidity percentage.',
                              }),
                            ),
                            alertRelativeHumidityMin: t.Optional(
                              t.Number({
                                description:
                                  'A lower threshold value for relative humidity percentage.',
                              }),
                            ),
                            alertTemperatureCMax: t.Optional(
                              t.Number({
                                description:
                                  'An upper threshold value for temperature in degrees Celsius.',
                              }),
                            ),
                            alertTemperatureCMin: t.Optional(
                              t.Number({
                                description:
                                  'A lower threshold value for temperature in degrees Celsius.',
                              }),
                            ),
                            alertTiltDegreeMax: t.Optional(
                              t.Number({
                                description: 'An upper threshold value for tilt in degrees.',
                              }),
                            ),
                            alertTiltDegreeMin: t.Optional(
                              t.Number({
                                description: 'A lower threshold value for tilt in degrees.',
                              }),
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
                            description:
                              'An array of objects that holds sensor logging configurations',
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
                        t.Boolean({
                          description: 'A boolean value that sets wlan connectivity on or off',
                        }),
                      ),
                    },
                    { description: 'Contains device configuration settings.\n' },
                  ),
                ),
                timestamp: t.Optional(
                  t.Date({ description: 'The time of the last update to the desired shadow.\n' }),
                ),
              },
              { description: 'The desired shadow of the device.\n' },
            ),
            reported: t.Object(
              {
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
                      timestamp: t.Optional(t.Date({ description: 'Timestamp of the position' })),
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
                                description:
                                  'True if a device has a sensor to measure acceleration.',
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
                                description:
                                  'True if a device has a sensor to measure temperature.',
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
                      computed: t.Optional(
                        t.Object(
                          {
                            lastMovedTimestamp: t.Optional(
                              t.Date({
                                description:
                                  'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                              }),
                            ),
                            moving: t.Optional(
                              t.Boolean({
                                description:
                                  'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                              }),
                            ),
                            online: t.Optional(
                              t.Boolean({
                                description:
                                  "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                              }),
                            ),
                            outlier: t.Optional(
                              t.Object(
                                {
                                  correctedPosition: t.Optional(
                                    t.Object(
                                      {
                                        accuracy: t.Number({
                                          minimum: 0,
                                          description:
                                            "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                        }),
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
                                        timestamp: t.Optional(
                                          t.Date({
                                            description: 'Timestamp for the corrected position',
                                          }),
                                        ),
                                      },
                                      {
                                        description:
                                          'HERE Tracking estimate of more correct position.',
                                      },
                                    ),
                                  ),
                                  reason: t.String({
                                    description:
                                      'Reason why position was considered to be an outlier.',
                                  }),
                                },
                                {
                                  description:
                                    'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                },
                              ),
                            ),
                          },
                          {
                            description:
                              'Values computed by HERE Tracking based on other data available.',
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
                              t.Boolean({
                                description: 'True if device is attached to an object.',
                              }),
                            ),
                            deviceIsStationary: t.Optional(
                              t.Boolean({
                                description: "True if device hasn't detected movement.",
                              }),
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
                            description:
                              'The last known device sensor data reported by the device.\n',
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
                timestamp: t.Optional(
                  t.Date({
                    description: 'This describes when the reported measurements were taken.\n',
                  }),
                ),
              },
              {
                description:
                  'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
              },
            ),
          }),
          trackingId: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 50,
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            }),
          ),
        }),
      ),
      limit: t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Maximum number of items as specified in request',
      }),
      nextPageToken: t.Optional(
        t.String({ description: 'Token to fetch the next page (if exists)' }),
      ),
    },
    { additionalProperties: false },
  ),
  getShadowsV4Response400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShadowsV4Response401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShadowsV4Response403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShadowsV4Response404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
} as const

export type ShadowsModel = {
  [k in keyof typeof ShadowsModel]: UnwrapSchema<(typeof ShadowsModel)[k]>
}
