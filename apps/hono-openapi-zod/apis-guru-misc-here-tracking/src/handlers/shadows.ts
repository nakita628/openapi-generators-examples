import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const shadowsHandler = new Hono()
  .post(
    '/shadows/v2/batch',
    describeRoute({
      description:
        'Gets device shadows for multiple devices. One can get shadows for a\nmaximum of 100 devices per request.\n\nIn case `after` parameter is provided, only the device\nshadows that were modified on or after the specified timestamp\nwill be retrieved.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .array(
                    z.object({
                      appId: z
                        .string()
                        .min(8)
                        .meta({
                          description:
                            'Virtual device application ID, only present when the device is virtual',
                        })
                        .exactOptional(),
                      body: z
                        .object({
                          desired: z
                            .object({
                              payload: z
                                .object({})
                                .meta({
                                  description:
                                    'A free format JSON object.\nThe maximum size is 1000B.\n',
                                })
                                .exactOptional(),
                              system: z
                                .object({
                                  detectOutliers: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'A boolean value that sets outlier detection on or off',
                                    })
                                    .exactOptional(),
                                  disableTracking: z
                                    .object({
                                      periods: z
                                        .array(
                                          z.object({
                                            begin: z
                                              .int()
                                              .min(2)
                                              .max(4102448400000)
                                              .meta({
                                                description:
                                                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                              })
                                              .exactOptional(),
                                            end: z
                                              .int()
                                              .min(2)
                                              .max(4102448400000)
                                              .meta({
                                                description:
                                                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                              })
                                              .exactOptional(),
                                          }),
                                        )
                                        .min(0)
                                        .max(1)
                                        .meta({
                                          description:
                                            'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                        })
                                        .exactOptional(),
                                      position: z
                                        .xor([
                                          z
                                            .literal('all')
                                            .meta({
                                              description:
                                                'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                            }),
                                          z
                                            .array(
                                              z
                                                .enum([
                                                  'bt',
                                                  'country',
                                                  'gsm',
                                                  'wcdma',
                                                  'tdscdma',
                                                  'lte',
                                                  'cdma',
                                                  'wlan',
                                                  'gps',
                                                ])
                                                .meta({
                                                  description:
                                                    'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                                }),
                                            )
                                            .min(1),
                                          z
                                            .literal('')
                                            .meta({
                                              description:
                                                'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                            }),
                                        ])
                                        .meta({
                                          description: 'Define position methods to be disabled',
                                        })
                                        .exactOptional(),
                                      sensors: z
                                        .xor([
                                          z
                                            .literal('all')
                                            .meta({
                                              description:
                                                'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                            }),
                                          z
                                            .array(
                                              z
                                                .enum([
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
                                                ])
                                                .meta({
                                                  description:
                                                    'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                                }),
                                            )
                                            .min(1),
                                          z
                                            .literal('')
                                            .meta({
                                              description:
                                                'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                            }),
                                        ])
                                        .meta({ description: 'Define sensors to be disabled' })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                                    })
                                    .exactOptional(),
                                  lastModifiedGeofenceTimestamp: z
                                    .int()
                                    .min(0)
                                    .max(4102448400000)
                                    .meta({
                                      description:
                                        "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                                    }),
                                  rate: z
                                    .object({
                                      distanceM: z
                                        .number()
                                        .min(0)
                                        .meta({
                                          description:
                                            'Send an update if the device has moved farther than the specified distance in meters',
                                        })
                                        .exactOptional(),
                                      sampleMs: z
                                        .number()
                                        .min(0)
                                        .meta({
                                          description:
                                            'The rate at which to sample signals in milliseconds',
                                        })
                                        .exactOptional(),
                                      sendMs: z
                                        .number()
                                        .min(0)
                                        .meta({
                                          description:
                                            'The rate at which to send sample results in milliseconds',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This can be used to specify the rates at which the device performs certain tasks.',
                                    })
                                    .exactOptional(),
                                  sensorAlarmConfig: z
                                    .object({
                                      alertAccelerationGMax: z
                                        .number()
                                        .meta({
                                          description:
                                            'An upper threshold value for acceleration in g-forces.',
                                        })
                                        .exactOptional(),
                                      alertAccelerationGMin: z
                                        .number()
                                        .meta({
                                          description:
                                            'A lower threshold value for acceleration in g-forces.',
                                        })
                                        .exactOptional(),
                                      alertBatteryLevelPMax: z
                                        .number()
                                        .meta({
                                          description:
                                            'An upper threshold value for battery level percentage.',
                                        })
                                        .exactOptional(),
                                      alertBatteryLevelPMin: z
                                        .number()
                                        .meta({
                                          description:
                                            'A lower threshold value for battery level percentage.',
                                        })
                                        .exactOptional(),
                                      alertPressureHpaMax: z
                                        .number()
                                        .meta({
                                          description:
                                            'An upper threshold value for pressure in hectopascals.',
                                        })
                                        .exactOptional(),
                                      alertPressureHpaMin: z
                                        .number()
                                        .meta({
                                          description:
                                            'A lower threshold value for pressure in hectopascals.',
                                        })
                                        .exactOptional(),
                                      alertRelativeHumidityMax: z
                                        .number()
                                        .meta({
                                          description:
                                            'An upper threshold value for relative humidity percentage.',
                                        })
                                        .exactOptional(),
                                      alertRelativeHumidityMin: z
                                        .number()
                                        .meta({
                                          description:
                                            'A lower threshold value for relative humidity percentage.',
                                        })
                                        .exactOptional(),
                                      alertTemperatureCMax: z
                                        .number()
                                        .meta({
                                          description:
                                            'An upper threshold value for temperature in degrees Celsius.',
                                        })
                                        .exactOptional(),
                                      alertTemperatureCMin: z
                                        .number()
                                        .meta({
                                          description:
                                            'A lower threshold value for temperature in degrees Celsius.',
                                        })
                                        .exactOptional(),
                                      alertTiltDegreeMax: z
                                        .number()
                                        .meta({
                                          description:
                                            'An upper threshold value for tilt in degrees.',
                                        })
                                        .exactOptional(),
                                      alertTiltDegreeMin: z
                                        .number()
                                        .meta({
                                          description:
                                            'A lower threshold value for tilt in degrees.',
                                        })
                                        .exactOptional(),
                                      isAttachAlertEnabled: z
                                        .boolean()
                                        .default(false)
                                        .meta({
                                          description:
                                            'True if attach sensor alert in device is enabled.',
                                        })
                                        .exactOptional(),
                                      isTamperAlertEnabled: z
                                        .boolean()
                                        .default(false)
                                        .meta({
                                          description:
                                            'True if tamper sensor alert in device is enabled.',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description: 'The device sensors alarm configuration.\n',
                                    })
                                    .exactOptional(),
                                  sensorLoggingConfigurations: z
                                    .array(
                                      z.strictObject({
                                        samplingFrequency: z
                                          .number()
                                          .min(1)
                                          .meta({
                                            description:
                                              'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                          })
                                          .exactOptional(),
                                        type: z
                                          .enum([
                                            'acceleration',
                                            'pressure',
                                            'temperature',
                                            'humidity',
                                            'gnss',
                                          ])
                                          .meta({
                                            description:
                                              'Type of single sensor logging configuration',
                                          }),
                                      }),
                                    )
                                    .min(0)
                                    .max(5)
                                    .meta({
                                      description:
                                        'An array of objects that holds sensor logging configurations',
                                    })
                                    .exactOptional(),
                                  sensorLoggingEnabled: z
                                    .boolean()
                                    .meta({
                                      description: 'Flag that sets sensor logging on or off',
                                    })
                                    .exactOptional(),
                                  stateVersion: z
                                    .int()
                                    .min(0)
                                    .meta({
                                      description:
                                        'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                    }),
                                  syncGeofences: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'A boolean value that sets efficient geofencing on or off',
                                    })
                                    .exactOptional(),
                                  wlanConfigurations: z
                                    .array(
                                      z.strictObject({
                                        password: z
                                          .string()
                                          .min(8)
                                          .max(63)
                                          .meta({
                                            description:
                                              "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                          })
                                          .exactOptional(),
                                        securityMode: z
                                          .enum(['none', 'wpa2psk'])
                                          .meta({ description: 'Selected security mode' }),
                                        ssid: z
                                          .string()
                                          .min(1)
                                          .max(32)
                                          .meta({
                                            description:
                                              'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                          }),
                                        ssidIsHidden: z
                                          .boolean()
                                          .meta({
                                            description: 'Flag that informs if SSID is hidden',
                                          })
                                          .exactOptional(),
                                      }),
                                    )
                                    .min(0)
                                    .max(10)
                                    .meta({
                                      description:
                                        'An array of objects that holds wlan configurations',
                                    })
                                    .exactOptional(),
                                  wlanConnectivityEnabled: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'A boolean value that sets wlan connectivity on or off',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Contains device configuration settings.\n' })
                                .exactOptional(),
                              timestamp: z
                                .int()
                                .min(2)
                                .max(4102448400000)
                                .meta({
                                  description:
                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'The desired shadow of the device.\n' })
                            .exactOptional(),
                          reported: z
                            .object({
                              payload: z
                                .object({})
                                .meta({
                                  description:
                                    'A free format JSON object.\nThe maximum size is 1000B.\n',
                                })
                                .exactOptional(),
                              position: z
                                .object({
                                  accuracy: z
                                    .number()
                                    .min(0)
                                    .meta({
                                      description:
                                        "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                    }),
                                  alt: z
                                    .number()
                                    .meta({
                                      description:
                                        'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                                    })
                                    .exactOptional(),
                                  altaccuracy: z
                                    .number()
                                    .min(0)
                                    .meta({
                                      description:
                                        "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                                    })
                                    .exactOptional(),
                                  confidence: z
                                    .int()
                                    .min(50)
                                    .max(95)
                                    .meta({
                                      description:
                                        'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                                    })
                                    .exactOptional(),
                                  floor: z
                                    .object({
                                      id: z.string().meta({ description: 'The building id' }),
                                      level: z
                                        .number()
                                        .min(-999)
                                        .max(999)
                                        .meta({
                                          description:
                                            'The floor in the building in integer format',
                                        }),
                                      name: z.string().meta({ description: 'The building name' }),
                                    })
                                    .meta({
                                      description: 'The building where the measurements were taken',
                                    })
                                    .exactOptional(),
                                  heading: z
                                    .int()
                                    .min(0)
                                    .max(359)
                                    .meta({
                                      description:
                                        'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                                    })
                                    .exactOptional(),
                                  lat: z
                                    .number()
                                    .min(-90)
                                    .max(90)
                                    .meta({
                                      description:
                                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                    }),
                                  lng: z
                                    .number()
                                    .min(-180)
                                    .max(180)
                                    .meta({
                                      description:
                                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                    }),
                                  satellitecount: z
                                    .int()
                                    .min(1)
                                    .max(50)
                                    .meta({
                                      description:
                                        "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                                    })
                                    .exactOptional(),
                                  speed: z
                                    .int()
                                    .min(0)
                                    .meta({
                                      description:
                                        'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                                    })
                                    .exactOptional(),
                                  timestamp: z
                                    .int()
                                    .min(2)
                                    .max(4102448400000)
                                    .meta({ description: 'Timestamp of the position' })
                                    .exactOptional(),
                                  type: z
                                    .string()
                                    .meta({
                                      description:
                                        "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                                    })
                                    .exactOptional(),
                                  wlancount: z
                                    .int()
                                    .min(1)
                                    .max(254)
                                    .meta({
                                      description:
                                        "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'The device location' })
                                .exactOptional(),
                              system: z
                                .object({
                                  client: z
                                    .object({
                                      accelerometerSensorRange: z
                                        .array(z.int().min(-1000).max(1000))
                                        .max(5)
                                        .meta({
                                          description:
                                            'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                        })
                                        .exactOptional(),
                                      diagnosticscode: z
                                        .number()
                                        .meta({ description: 'Device diagnostics code.' })
                                        .exactOptional(),
                                      diskquota: z
                                        .number()
                                        .min(0)
                                        .meta({ description: 'Available disk quota in kilobytes.' })
                                        .exactOptional(),
                                      firmware: z
                                        .string()
                                        .min(1)
                                        .max(150)
                                        .meta({
                                          description: 'Device firmware version information',
                                        })
                                        .exactOptional(),
                                      hasAccelerometerSensor: z
                                        .boolean()
                                        .meta({
                                          description:
                                            'True if a device has a sensor to measure acceleration.',
                                        })
                                        .exactOptional(),
                                      hasAttachSensor: z
                                        .boolean()
                                        .meta({
                                          description:
                                            'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                        })
                                        .exactOptional(),
                                      hasHumiditySensor: z
                                        .boolean()
                                        .meta({
                                          description:
                                            'True if a device has a sensor to measure humidity.',
                                        })
                                        .exactOptional(),
                                      hasNoBattery: z
                                        .boolean()
                                        .meta({ description: 'False if a device has a battery.' })
                                        .exactOptional(),
                                      hasPressureSensor: z
                                        .boolean()
                                        .meta({
                                          description:
                                            'True if a device has a sensor to measure pressure.',
                                        })
                                        .exactOptional(),
                                      hasTamperSensor: z
                                        .boolean()
                                        .meta({
                                          description:
                                            'True if a device has a sensor to detect if device is disassembled.',
                                        })
                                        .exactOptional(),
                                      hasTemperatureSensor: z
                                        .boolean()
                                        .meta({
                                          description:
                                            'True if a device has a sensor to measure temperature.',
                                        })
                                        .exactOptional(),
                                      homenetwork: z
                                        .array(
                                          z
                                            .object({
                                              mcc: z
                                                .int()
                                                .min(200)
                                                .max(999)
                                                .meta({ description: 'Mobile Country Code' })
                                                .exactOptional(),
                                              mnc: z
                                                .int()
                                                .min(0)
                                                .max(999)
                                                .meta({ description: 'Mobile Network Code' })
                                                .exactOptional(),
                                              nid: z
                                                .int()
                                                .min(0)
                                                .max(65535)
                                                .meta({ description: 'Network Id, NID' })
                                                .exactOptional(),
                                              sid: z
                                                .int()
                                                .min(1)
                                                .max(32767)
                                                .meta({ description: 'System Id, SID' })
                                                .exactOptional(),
                                            })
                                            .meta({
                                              description:
                                                'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                            }),
                                        )
                                        .max(2)
                                        .meta({
                                          description:
                                            'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                        })
                                        .exactOptional(),
                                      manufacturer: z
                                        .string()
                                        .min(2)
                                        .max(50)
                                        .meta({
                                          description: 'Manufacturer of the device (hardware)',
                                        })
                                        .exactOptional(),
                                      model: z
                                        .string()
                                        .min(1)
                                        .max(50)
                                        .meta({ description: 'Model of the device (hardware)' })
                                        .exactOptional(),
                                      modules: z
                                        .array(
                                          z
                                            .object({
                                              firmwareVersion: z
                                                .string()
                                                .min(3)
                                                .max(60)
                                                .meta({ description: 'Installed firmware version' })
                                                .exactOptional(),
                                              manufacturer: z
                                                .string()
                                                .min(2)
                                                .max(50)
                                                .meta({ description: 'Manufacturer name' })
                                                .exactOptional(),
                                              model: z
                                                .string()
                                                .min(1)
                                                .max(50)
                                                .meta({ description: 'Model or chip name' })
                                                .exactOptional(),
                                            })
                                            .meta({
                                              description:
                                                'Software information of an updateable chip.',
                                            }),
                                        )
                                        .max(10)
                                        .meta({
                                          description:
                                            'Software information of all updateable chips.',
                                        })
                                        .exactOptional(),
                                      name: z
                                        .string()
                                        .min(3)
                                        .max(50)
                                        .meta({
                                          description:
                                            'Name of the client software accessing the HERE API',
                                        })
                                        .exactOptional(),
                                      platform: z
                                        .string()
                                        .min(3)
                                        .max(50)
                                        .meta({
                                          description:
                                            'Software platform information of the device, for example operating system name and version.',
                                        })
                                        .exactOptional(),
                                      version: z
                                        .string()
                                        .min(3)
                                        .max(60)
                                        .meta({
                                          description:
                                            'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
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
                                    })
                                    .exactOptional(),
                                  computed: z
                                    .object({
                                      lastMovedTimestamp: z
                                        .int()
                                        .meta({
                                          description:
                                            'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                        })
                                        .exactOptional(),
                                      moving: z
                                        .boolean()
                                        .meta({
                                          description:
                                            'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                        })
                                        .exactOptional(),
                                      online: z
                                        .boolean()
                                        .meta({
                                          description:
                                            "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                                        })
                                        .exactOptional(),
                                      outlier: z
                                        .object({
                                          correctedPosition: z
                                            .object({
                                              accuracy: z
                                                .number()
                                                .min(0)
                                                .meta({
                                                  description:
                                                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                                }),
                                              lat: z
                                                .number()
                                                .min(-90)
                                                .max(90)
                                                .meta({
                                                  description:
                                                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                                }),
                                              lng: z
                                                .number()
                                                .min(-180)
                                                .max(180)
                                                .meta({
                                                  description:
                                                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                                }),
                                              timestamp: z
                                                .int()
                                                .min(2)
                                                .max(4102448400000)
                                                .meta({
                                                  description:
                                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                                })
                                                .exactOptional(),
                                            })
                                            .meta({
                                              description:
                                                'HERE Tracking estimate of more correct position.',
                                            })
                                            .exactOptional(),
                                          reason: z
                                            .string()
                                            .meta({
                                              description:
                                                'Reason why position was considered to be an outlier.',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'Values computed by HERE Tracking based on other data available.',
                                    })
                                    .exactOptional(),
                                  iccid: z
                                    .string()
                                    .min(18)
                                    .max(22)
                                    .meta({
                                      description:
                                        'SIM card integrated circuit card identifier (ICCID)',
                                    })
                                    .exactOptional(),
                                  imsi: z
                                    .string()
                                    .regex(/^[0-9]{1,15}$/)
                                    .meta({
                                      description: "The IMSI of the device's SIM card.\n",
                                      examples: ['123456789012345'],
                                    })
                                    .exactOptional(),
                                  mode: z
                                    .enum(['unknown', 'normal', 'flight', 'transport', 'sleep'])
                                    .meta({
                                      description:
                                        "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                                    })
                                    .exactOptional(),
                                  phoneNumber: z
                                    .string()
                                    .regex(/^\+[1-9]\d{1,14}$/)
                                    .meta({
                                      description:
                                        'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                                      examples: ['+491234567890'],
                                    })
                                    .exactOptional(),
                                  reportedSensorData: z
                                    .object({
                                      accelerationG: z
                                        .number()
                                        .min(-100)
                                        .max(100)
                                        .meta({ description: 'A g-force value of acceleration.' })
                                        .exactOptional(),
                                      batteryIsCharging: z
                                        .boolean()
                                        .meta({
                                          description: 'True if device battery is charging.',
                                        })
                                        .exactOptional(),
                                      batteryLevel: z
                                        .int()
                                        .min(0)
                                        .max(100)
                                        .meta({
                                          description: 'A value of percentage battery level.',
                                        })
                                        .exactOptional(),
                                      deviceIsAttached: z
                                        .boolean()
                                        .meta({
                                          description: 'True if device is attached to an object.',
                                        })
                                        .exactOptional(),
                                      deviceIsStationary: z
                                        .boolean()
                                        .meta({
                                          description: "True if device hasn't detected movement.",
                                        })
                                        .exactOptional(),
                                      deviceIsTampered: z
                                        .boolean()
                                        .meta({ description: 'True if device is tampered.' })
                                        .exactOptional(),
                                      pressureHpa: z
                                        .number()
                                        .min(300)
                                        .max(1500)
                                        .meta({
                                          description: 'A value of pressure in hectopascal.',
                                        })
                                        .exactOptional(),
                                      relativeHumidity: z
                                        .number()
                                        .min(0)
                                        .max(100)
                                        .meta({
                                          description: 'A value of relative humidity in percent.',
                                        })
                                        .exactOptional(),
                                      temperatureC: z
                                        .number()
                                        .min(-70)
                                        .max(100)
                                        .meta({ description: 'A value of temperature in celcius.' })
                                        .exactOptional(),
                                      tiltDegree: z
                                        .number()
                                        .meta({ description: 'A value of tilt in degrees.' })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'The last known device sensor data reported by the device.\n',
                                    })
                                    .exactOptional(),
                                  stateVersion: z
                                    .int()
                                    .min(0)
                                    .meta({
                                      description:
                                        'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description:
                                    'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                                })
                                .exactOptional(),
                              timestamp: z
                                .int()
                                .min(2)
                                .max(4102448400000)
                                .meta({
                                  description:
                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The data that Shadows persists for each device.\n' })
                        .exactOptional(),
                      externalId: z
                        .string()
                        .min(1)
                        .max(50)
                        .meta({
                          description:
                            'Virtual device external ID, only present when the device is virtual',
                        })
                        .exactOptional(),
                      statusCode: z.int().exactOptional(),
                      trackingId: z
                        .string()
                        .min(1)
                        .max(50)
                        .meta({
                          description:
                            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    examples: [
                      [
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
                        {
                          statusCode: 404,
                          trackingId: 'HERE-b0146d7b-2e46-4cee-bc71-6da03ba2da85',
                        },
                      ],
                    ],
                  }),
              ),
            },
          },
          description:
            'Successful\n\nThe response body contains a list of device shadows accompanied by statusCode and\ntrackingId of the associated device. The returned shadow objects are in same\norder as the trackingIds provided in the request.\n\nIn case of an error, each trackingId has a separate status code:\n\n* 403 - Forbidden\n* 404 - Device not found\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets a batch of device shadows',
      tags: ['Shadows'],
    }),
    validator(
      'query',
      z.object({
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0),
          )
          .exactOptional(),
        appId: z.string().min(8).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    validator(
      'json',
      z
        .array(
          z
            .string()
            .min(1)
            .max(50)
            .meta({
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            }),
        )
        .min(1)
        .max(100)
        .meta({
          description: 'An array of trackingIds of devices',
          examples: [
            [
              'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
              'HERE-b0146d7b-2e46-4cee-bc71-6da03ba2da85',
            ],
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shadows/v2/health',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    message: z.string().meta({ description: 'Health status' }).exactOptional(),
                  })
                  .meta({ examples: [{ message: 'healthy' }] }),
              ),
            },
          },
          description: 'OK\n\nThe service is performing as expected\n',
        },
        '500': {
          description: 'Service unavailable\n\nThe service is not performing as expected\n',
        },
      },
      security: [],
      summary: 'Gets service health',
      tags: ['Shadows'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shadows/v2/version',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description:
                  'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
              },
            },
          },
          description: 'Success\n',
        },
        '500': {
          description: 'Service unavailable\n\nThe service is not performing as expected\n',
        },
      },
      security: [],
      summary: 'Gets service version',
      tags: ['Shadows'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shadows/v2/:trackingId',
    describeRoute({
      description:
        'Gets the `trackingId` device shadow that contains both `reported` and `desired` shadows.\n\nIf a `shipmentId` is used instead of a `trackingId`, it will return a\nshadow of the device that was most recently active for the shipment. If the shipment\nis still pending or it has been cancelled or completed, an empty shadow will be returned.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                desired: { payload: { color: 'red', velocity: 100 } },
                reported: {
                  payload: { color: 'blue', velocity: 100 },
                  position: { alt: 97, lat: 52.5, lng: 13.4 },
                },
                timestamp: 1461065261010,
              },
              schema: resolver(
                z
                  .object({
                    desired: z
                      .object({
                        payload: z
                          .object({})
                          .meta({
                            description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
                          })
                          .exactOptional(),
                        system: z
                          .object({
                            detectOutliers: z
                              .boolean()
                              .meta({
                                description:
                                  'A boolean value that sets outlier detection on or off',
                              })
                              .exactOptional(),
                            disableTracking: z
                              .object({
                                periods: z
                                  .array(
                                    z.object({
                                      begin: z
                                        .int()
                                        .min(2)
                                        .max(4102448400000)
                                        .meta({
                                          description:
                                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                        })
                                        .exactOptional(),
                                      end: z
                                        .int()
                                        .min(2)
                                        .max(4102448400000)
                                        .meta({
                                          description:
                                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                        })
                                        .exactOptional(),
                                    }),
                                  )
                                  .min(0)
                                  .max(1)
                                  .meta({
                                    description:
                                      'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                  })
                                  .exactOptional(),
                                position: z
                                  .xor([
                                    z
                                      .literal('all')
                                      .meta({
                                        description:
                                          'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                      }),
                                    z
                                      .array(
                                        z
                                          .enum([
                                            'bt',
                                            'country',
                                            'gsm',
                                            'wcdma',
                                            'tdscdma',
                                            'lte',
                                            'cdma',
                                            'wlan',
                                            'gps',
                                          ])
                                          .meta({
                                            description:
                                              'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                          }),
                                      )
                                      .min(1),
                                    z
                                      .literal('')
                                      .meta({
                                        description:
                                          'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                      }),
                                  ])
                                  .meta({ description: 'Define position methods to be disabled' })
                                  .exactOptional(),
                                sensors: z
                                  .xor([
                                    z
                                      .literal('all')
                                      .meta({
                                        description:
                                          'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                      }),
                                    z
                                      .array(
                                        z
                                          .enum([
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
                                          ])
                                          .meta({
                                            description:
                                              'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                          }),
                                      )
                                      .min(1),
                                    z
                                      .literal('')
                                      .meta({
                                        description:
                                          'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                      }),
                                  ])
                                  .meta({ description: 'Define sensors to be disabled' })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                              })
                              .exactOptional(),
                            lastModifiedGeofenceTimestamp: z
                              .int()
                              .min(0)
                              .max(4102448400000)
                              .meta({
                                description:
                                  "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                              }),
                            rate: z
                              .object({
                                distanceM: z
                                  .number()
                                  .min(0)
                                  .meta({
                                    description:
                                      'Send an update if the device has moved farther than the specified distance in meters',
                                  })
                                  .exactOptional(),
                                sampleMs: z
                                  .number()
                                  .min(0)
                                  .meta({
                                    description:
                                      'The rate at which to sample signals in milliseconds',
                                  })
                                  .exactOptional(),
                                sendMs: z
                                  .number()
                                  .min(0)
                                  .meta({
                                    description:
                                      'The rate at which to send sample results in milliseconds',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'This can be used to specify the rates at which the device performs certain tasks.',
                              })
                              .exactOptional(),
                            sensorAlarmConfig: z
                              .object({
                                alertAccelerationGMax: z
                                  .number()
                                  .meta({
                                    description:
                                      'An upper threshold value for acceleration in g-forces.',
                                  })
                                  .exactOptional(),
                                alertAccelerationGMin: z
                                  .number()
                                  .meta({
                                    description:
                                      'A lower threshold value for acceleration in g-forces.',
                                  })
                                  .exactOptional(),
                                alertBatteryLevelPMax: z
                                  .number()
                                  .meta({
                                    description:
                                      'An upper threshold value for battery level percentage.',
                                  })
                                  .exactOptional(),
                                alertBatteryLevelPMin: z
                                  .number()
                                  .meta({
                                    description:
                                      'A lower threshold value for battery level percentage.',
                                  })
                                  .exactOptional(),
                                alertPressureHpaMax: z
                                  .number()
                                  .meta({
                                    description:
                                      'An upper threshold value for pressure in hectopascals.',
                                  })
                                  .exactOptional(),
                                alertPressureHpaMin: z
                                  .number()
                                  .meta({
                                    description:
                                      'A lower threshold value for pressure in hectopascals.',
                                  })
                                  .exactOptional(),
                                alertRelativeHumidityMax: z
                                  .number()
                                  .meta({
                                    description:
                                      'An upper threshold value for relative humidity percentage.',
                                  })
                                  .exactOptional(),
                                alertRelativeHumidityMin: z
                                  .number()
                                  .meta({
                                    description:
                                      'A lower threshold value for relative humidity percentage.',
                                  })
                                  .exactOptional(),
                                alertTemperatureCMax: z
                                  .number()
                                  .meta({
                                    description:
                                      'An upper threshold value for temperature in degrees Celsius.',
                                  })
                                  .exactOptional(),
                                alertTemperatureCMin: z
                                  .number()
                                  .meta({
                                    description:
                                      'A lower threshold value for temperature in degrees Celsius.',
                                  })
                                  .exactOptional(),
                                alertTiltDegreeMax: z
                                  .number()
                                  .meta({
                                    description: 'An upper threshold value for tilt in degrees.',
                                  })
                                  .exactOptional(),
                                alertTiltDegreeMin: z
                                  .number()
                                  .meta({
                                    description: 'A lower threshold value for tilt in degrees.',
                                  })
                                  .exactOptional(),
                                isAttachAlertEnabled: z
                                  .boolean()
                                  .default(false)
                                  .meta({
                                    description:
                                      'True if attach sensor alert in device is enabled.',
                                  })
                                  .exactOptional(),
                                isTamperAlertEnabled: z
                                  .boolean()
                                  .default(false)
                                  .meta({
                                    description:
                                      'True if tamper sensor alert in device is enabled.',
                                  })
                                  .exactOptional(),
                              })
                              .meta({ description: 'The device sensors alarm configuration.\n' })
                              .exactOptional(),
                            sensorLoggingConfigurations: z
                              .array(
                                z.strictObject({
                                  samplingFrequency: z
                                    .number()
                                    .min(1)
                                    .meta({
                                      description:
                                        'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                    })
                                    .exactOptional(),
                                  type: z
                                    .enum([
                                      'acceleration',
                                      'pressure',
                                      'temperature',
                                      'humidity',
                                      'gnss',
                                    ])
                                    .meta({
                                      description: 'Type of single sensor logging configuration',
                                    }),
                                }),
                              )
                              .min(0)
                              .max(5)
                              .meta({
                                description:
                                  'An array of objects that holds sensor logging configurations',
                              })
                              .exactOptional(),
                            sensorLoggingEnabled: z
                              .boolean()
                              .meta({ description: 'Flag that sets sensor logging on or off' })
                              .exactOptional(),
                            stateVersion: z
                              .int()
                              .min(0)
                              .meta({
                                description:
                                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                              }),
                            syncGeofences: z
                              .boolean()
                              .meta({
                                description:
                                  'A boolean value that sets efficient geofencing on or off',
                              })
                              .exactOptional(),
                            wlanConfigurations: z
                              .array(
                                z.strictObject({
                                  password: z
                                    .string()
                                    .min(8)
                                    .max(63)
                                    .meta({
                                      description:
                                        "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                    })
                                    .exactOptional(),
                                  securityMode: z
                                    .enum(['none', 'wpa2psk'])
                                    .meta({ description: 'Selected security mode' }),
                                  ssid: z
                                    .string()
                                    .min(1)
                                    .max(32)
                                    .meta({
                                      description:
                                        'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                    }),
                                  ssidIsHidden: z
                                    .boolean()
                                    .meta({ description: 'Flag that informs if SSID is hidden' })
                                    .exactOptional(),
                                }),
                              )
                              .min(0)
                              .max(10)
                              .meta({
                                description: 'An array of objects that holds wlan configurations',
                              })
                              .exactOptional(),
                            wlanConnectivityEnabled: z
                              .boolean()
                              .meta({
                                description:
                                  'A boolean value that sets wlan connectivity on or off',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Contains device configuration settings.\n' })
                          .exactOptional(),
                        timestamp: z
                          .int()
                          .min(2)
                          .max(4102448400000)
                          .meta({
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'The desired shadow of the device.\n' })
                      .exactOptional(),
                    reported: z
                      .object({
                        payload: z
                          .object({})
                          .meta({
                            description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
                          })
                          .exactOptional(),
                        position: z
                          .object({
                            accuracy: z
                              .number()
                              .min(0)
                              .meta({
                                description:
                                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                              }),
                            alt: z
                              .number()
                              .meta({
                                description:
                                  'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                              })
                              .exactOptional(),
                            altaccuracy: z
                              .number()
                              .min(0)
                              .meta({
                                description:
                                  "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                              })
                              .exactOptional(),
                            confidence: z
                              .int()
                              .min(50)
                              .max(95)
                              .meta({
                                description:
                                  'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                              })
                              .exactOptional(),
                            floor: z
                              .object({
                                id: z.string().meta({ description: 'The building id' }),
                                level: z
                                  .number()
                                  .min(-999)
                                  .max(999)
                                  .meta({
                                    description: 'The floor in the building in integer format',
                                  }),
                                name: z.string().meta({ description: 'The building name' }),
                              })
                              .meta({
                                description: 'The building where the measurements were taken',
                              })
                              .exactOptional(),
                            heading: z
                              .int()
                              .min(0)
                              .max(359)
                              .meta({
                                description:
                                  'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                              })
                              .exactOptional(),
                            lat: z
                              .number()
                              .min(-90)
                              .max(90)
                              .meta({
                                description:
                                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                              }),
                            lng: z
                              .number()
                              .min(-180)
                              .max(180)
                              .meta({
                                description:
                                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                              }),
                            satellitecount: z
                              .int()
                              .min(1)
                              .max(50)
                              .meta({
                                description:
                                  "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                              })
                              .exactOptional(),
                            speed: z
                              .int()
                              .min(0)
                              .meta({
                                description:
                                  'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                              })
                              .exactOptional(),
                            timestamp: z
                              .int()
                              .min(2)
                              .max(4102448400000)
                              .meta({ description: 'Timestamp of the position' })
                              .exactOptional(),
                            type: z
                              .string()
                              .meta({
                                description:
                                  "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                              })
                              .exactOptional(),
                            wlancount: z
                              .int()
                              .min(1)
                              .max(254)
                              .meta({
                                description:
                                  "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'The device location' })
                          .exactOptional(),
                        system: z
                          .object({
                            client: z
                              .object({
                                accelerometerSensorRange: z
                                  .array(z.int().min(-1000).max(1000))
                                  .max(5)
                                  .meta({
                                    description:
                                      'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                  })
                                  .exactOptional(),
                                diagnosticscode: z
                                  .number()
                                  .meta({ description: 'Device diagnostics code.' })
                                  .exactOptional(),
                                diskquota: z
                                  .number()
                                  .min(0)
                                  .meta({ description: 'Available disk quota in kilobytes.' })
                                  .exactOptional(),
                                firmware: z
                                  .string()
                                  .min(1)
                                  .max(150)
                                  .meta({ description: 'Device firmware version information' })
                                  .exactOptional(),
                                hasAccelerometerSensor: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'True if a device has a sensor to measure acceleration.',
                                  })
                                  .exactOptional(),
                                hasAttachSensor: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                  })
                                  .exactOptional(),
                                hasHumiditySensor: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'True if a device has a sensor to measure humidity.',
                                  })
                                  .exactOptional(),
                                hasNoBattery: z
                                  .boolean()
                                  .meta({ description: 'False if a device has a battery.' })
                                  .exactOptional(),
                                hasPressureSensor: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'True if a device has a sensor to measure pressure.',
                                  })
                                  .exactOptional(),
                                hasTamperSensor: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'True if a device has a sensor to detect if device is disassembled.',
                                  })
                                  .exactOptional(),
                                hasTemperatureSensor: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'True if a device has a sensor to measure temperature.',
                                  })
                                  .exactOptional(),
                                homenetwork: z
                                  .array(
                                    z
                                      .object({
                                        mcc: z
                                          .int()
                                          .min(200)
                                          .max(999)
                                          .meta({ description: 'Mobile Country Code' })
                                          .exactOptional(),
                                        mnc: z
                                          .int()
                                          .min(0)
                                          .max(999)
                                          .meta({ description: 'Mobile Network Code' })
                                          .exactOptional(),
                                        nid: z
                                          .int()
                                          .min(0)
                                          .max(65535)
                                          .meta({ description: 'Network Id, NID' })
                                          .exactOptional(),
                                        sid: z
                                          .int()
                                          .min(1)
                                          .max(32767)
                                          .meta({ description: 'System Id, SID' })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                      }),
                                  )
                                  .max(2)
                                  .meta({
                                    description:
                                      'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                  })
                                  .exactOptional(),
                                manufacturer: z
                                  .string()
                                  .min(2)
                                  .max(50)
                                  .meta({ description: 'Manufacturer of the device (hardware)' })
                                  .exactOptional(),
                                model: z
                                  .string()
                                  .min(1)
                                  .max(50)
                                  .meta({ description: 'Model of the device (hardware)' })
                                  .exactOptional(),
                                modules: z
                                  .array(
                                    z
                                      .object({
                                        firmwareVersion: z
                                          .string()
                                          .min(3)
                                          .max(60)
                                          .meta({ description: 'Installed firmware version' })
                                          .exactOptional(),
                                        manufacturer: z
                                          .string()
                                          .min(2)
                                          .max(50)
                                          .meta({ description: 'Manufacturer name' })
                                          .exactOptional(),
                                        model: z
                                          .string()
                                          .min(1)
                                          .max(50)
                                          .meta({ description: 'Model or chip name' })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description: 'Software information of an updateable chip.',
                                      }),
                                  )
                                  .max(10)
                                  .meta({
                                    description: 'Software information of all updateable chips.',
                                  })
                                  .exactOptional(),
                                name: z
                                  .string()
                                  .min(3)
                                  .max(50)
                                  .meta({
                                    description:
                                      'Name of the client software accessing the HERE API',
                                  })
                                  .exactOptional(),
                                platform: z
                                  .string()
                                  .min(3)
                                  .max(50)
                                  .meta({
                                    description:
                                      'Software platform information of the device, for example operating system name and version.',
                                  })
                                  .exactOptional(),
                                version: z
                                  .string()
                                  .min(3)
                                  .max(60)
                                  .meta({
                                    description:
                                      'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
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
                              })
                              .exactOptional(),
                            computed: z
                              .object({
                                lastMovedTimestamp: z
                                  .int()
                                  .meta({
                                    description:
                                      'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                  })
                                  .exactOptional(),
                                moving: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                  })
                                  .exactOptional(),
                                online: z
                                  .boolean()
                                  .meta({
                                    description:
                                      "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                                  })
                                  .exactOptional(),
                                outlier: z
                                  .object({
                                    correctedPosition: z
                                      .object({
                                        accuracy: z
                                          .number()
                                          .min(0)
                                          .meta({
                                            description:
                                              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                          }),
                                        lat: z
                                          .number()
                                          .min(-90)
                                          .max(90)
                                          .meta({
                                            description:
                                              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                          }),
                                        lng: z
                                          .number()
                                          .min(-180)
                                          .max(180)
                                          .meta({
                                            description:
                                              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                          }),
                                        timestamp: z
                                          .int()
                                          .min(2)
                                          .max(4102448400000)
                                          .meta({
                                            description:
                                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'HERE Tracking estimate of more correct position.',
                                      })
                                      .exactOptional(),
                                    reason: z
                                      .string()
                                      .meta({
                                        description:
                                          'Reason why position was considered to be an outlier.',
                                      }),
                                  })
                                  .meta({
                                    description:
                                      'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Values computed by HERE Tracking based on other data available.',
                              })
                              .exactOptional(),
                            iccid: z
                              .string()
                              .min(18)
                              .max(22)
                              .meta({
                                description: 'SIM card integrated circuit card identifier (ICCID)',
                              })
                              .exactOptional(),
                            imsi: z
                              .string()
                              .regex(/^[0-9]{1,15}$/)
                              .meta({
                                description: "The IMSI of the device's SIM card.\n",
                                examples: ['123456789012345'],
                              })
                              .exactOptional(),
                            mode: z
                              .enum(['unknown', 'normal', 'flight', 'transport', 'sleep'])
                              .meta({
                                description:
                                  "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                              })
                              .exactOptional(),
                            phoneNumber: z
                              .string()
                              .regex(/^\+[1-9]\d{1,14}$/)
                              .meta({
                                description:
                                  'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                                examples: ['+491234567890'],
                              })
                              .exactOptional(),
                            reportedSensorData: z
                              .object({
                                accelerationG: z
                                  .number()
                                  .min(-100)
                                  .max(100)
                                  .meta({ description: 'A g-force value of acceleration.' })
                                  .exactOptional(),
                                batteryIsCharging: z
                                  .boolean()
                                  .meta({ description: 'True if device battery is charging.' })
                                  .exactOptional(),
                                batteryLevel: z
                                  .int()
                                  .min(0)
                                  .max(100)
                                  .meta({ description: 'A value of percentage battery level.' })
                                  .exactOptional(),
                                deviceIsAttached: z
                                  .boolean()
                                  .meta({ description: 'True if device is attached to an object.' })
                                  .exactOptional(),
                                deviceIsStationary: z
                                  .boolean()
                                  .meta({ description: "True if device hasn't detected movement." })
                                  .exactOptional(),
                                deviceIsTampered: z
                                  .boolean()
                                  .meta({ description: 'True if device is tampered.' })
                                  .exactOptional(),
                                pressureHpa: z
                                  .number()
                                  .min(300)
                                  .max(1500)
                                  .meta({ description: 'A value of pressure in hectopascal.' })
                                  .exactOptional(),
                                relativeHumidity: z
                                  .number()
                                  .min(0)
                                  .max(100)
                                  .meta({ description: 'A value of relative humidity in percent.' })
                                  .exactOptional(),
                                temperatureC: z
                                  .number()
                                  .min(-70)
                                  .max(100)
                                  .meta({ description: 'A value of temperature in celcius.' })
                                  .exactOptional(),
                                tiltDegree: z
                                  .number()
                                  .meta({ description: 'A value of tilt in degrees.' })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'The last known device sensor data reported by the device.\n',
                              })
                              .exactOptional(),
                            stateVersion: z
                              .int()
                              .min(0)
                              .meta({
                                description:
                                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                          })
                          .exactOptional(),
                        timestamp: z
                          .int()
                          .min(2)
                          .max(4102448400000)
                          .meta({
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'The data that Shadows persists for each device.\n' }),
              ),
            },
          },
          description: 'Successful\n\nThe device shadow was successfully retrieved.\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    code: z.int().meta({ description: 'An HTTP status code' }),
                    details: z
                      .any()
                      .meta({
                        description:
                          'An optional object containing more information about the error',
                      })
                      .exactOptional(),
                    error: z.string().meta({ description: 'An HTTP error description' }),
                    id: z
                      .uuid()
                      .meta({
                        description: 'An error ID that allows you to trace the error details',
                      }),
                    message: z
                      .string()
                      .meta({ description: 'Descriptive text that explains the error' })
                      .exactOptional(),
                  })
                  .meta({
                    examples: [
                      [
                        {
                          code: 401,
                          details: { hereErrorCode: 401306 },
                          error: 'Unauthorized',
                          id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                          message:
                            'Invalid Authorization, the request lacks valid authentication credentials for the target resource.',
                        },
                      ],
                    ],
                  }),
              ),
            },
          },
          description: 'Not found. No shadow exists for the requested trackingId.',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets a device shadow',
      tags: ['Shadows'],
    }),
    validator(
      'param',
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
      }),
    ),
    validator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shadows/v2/:trackingId',
    describeRoute({
      description:
        'Updates the `trackingId` device desired shadow.\n\nThe device shadow consists of `reported` and `desired` shadows. \nOnly the `desired` shadow can be updated via this endpoint.\nThe `reported` shadow is updated automatically when the device sends telemetry to the ingestion endpoint.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                desired: {
                  payload: { color: 'red' },
                  system: {
                    lastModifiedGeofenceTimestamp: 0,
                    rate: { distanceM: 0, sampleMs: 300000, sendMs: 300000 },
                    stateVersion: 2,
                  },
                  timestamp: 1461065261010,
                },
              },
              schema: resolver(
                z
                  .object({
                    desired: z
                      .object({
                        payload: z
                          .object({})
                          .meta({
                            description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
                          })
                          .exactOptional(),
                        system: z
                          .object({
                            detectOutliers: z
                              .boolean()
                              .meta({
                                description:
                                  'A boolean value that sets outlier detection on or off',
                              })
                              .exactOptional(),
                            disableTracking: z
                              .object({
                                periods: z
                                  .array(
                                    z.object({
                                      begin: z
                                        .int()
                                        .min(2)
                                        .max(4102448400000)
                                        .meta({
                                          description:
                                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                        })
                                        .exactOptional(),
                                      end: z
                                        .int()
                                        .min(2)
                                        .max(4102448400000)
                                        .meta({
                                          description:
                                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                        })
                                        .exactOptional(),
                                    }),
                                  )
                                  .min(0)
                                  .max(1)
                                  .meta({
                                    description:
                                      'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                  })
                                  .exactOptional(),
                                position: z
                                  .xor([
                                    z
                                      .literal('all')
                                      .meta({
                                        description:
                                          'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                      }),
                                    z
                                      .array(
                                        z
                                          .enum([
                                            'bt',
                                            'country',
                                            'gsm',
                                            'wcdma',
                                            'tdscdma',
                                            'lte',
                                            'cdma',
                                            'wlan',
                                            'gps',
                                          ])
                                          .meta({
                                            description:
                                              'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                          }),
                                      )
                                      .min(1),
                                    z
                                      .literal('')
                                      .meta({
                                        description:
                                          'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                      }),
                                  ])
                                  .meta({ description: 'Define position methods to be disabled' })
                                  .exactOptional(),
                                sensors: z
                                  .xor([
                                    z
                                      .literal('all')
                                      .meta({
                                        description:
                                          'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                      }),
                                    z
                                      .array(
                                        z
                                          .enum([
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
                                          ])
                                          .meta({
                                            description:
                                              'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                          }),
                                      )
                                      .min(1),
                                    z
                                      .literal('')
                                      .meta({
                                        description:
                                          'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                      }),
                                  ])
                                  .meta({ description: 'Define sensors to be disabled' })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                              })
                              .exactOptional(),
                            lastModifiedGeofenceTimestamp: z
                              .int()
                              .min(0)
                              .max(4102448400000)
                              .meta({
                                description:
                                  "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                              }),
                            rate: z
                              .object({
                                distanceM: z
                                  .number()
                                  .min(0)
                                  .meta({
                                    description:
                                      'Send an update if the device has moved farther than the specified distance in meters',
                                  })
                                  .exactOptional(),
                                sampleMs: z
                                  .number()
                                  .min(0)
                                  .meta({
                                    description:
                                      'The rate at which to sample signals in milliseconds',
                                  })
                                  .exactOptional(),
                                sendMs: z
                                  .number()
                                  .min(0)
                                  .meta({
                                    description:
                                      'The rate at which to send sample results in milliseconds',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'This can be used to specify the rates at which the device performs certain tasks.',
                              })
                              .exactOptional(),
                            sensorAlarmConfig: z
                              .object({
                                alertAccelerationGMax: z
                                  .number()
                                  .meta({
                                    description:
                                      'An upper threshold value for acceleration in g-forces.',
                                  })
                                  .exactOptional(),
                                alertAccelerationGMin: z
                                  .number()
                                  .meta({
                                    description:
                                      'A lower threshold value for acceleration in g-forces.',
                                  })
                                  .exactOptional(),
                                alertBatteryLevelPMax: z
                                  .number()
                                  .meta({
                                    description:
                                      'An upper threshold value for battery level percentage.',
                                  })
                                  .exactOptional(),
                                alertBatteryLevelPMin: z
                                  .number()
                                  .meta({
                                    description:
                                      'A lower threshold value for battery level percentage.',
                                  })
                                  .exactOptional(),
                                alertPressureHpaMax: z
                                  .number()
                                  .meta({
                                    description:
                                      'An upper threshold value for pressure in hectopascals.',
                                  })
                                  .exactOptional(),
                                alertPressureHpaMin: z
                                  .number()
                                  .meta({
                                    description:
                                      'A lower threshold value for pressure in hectopascals.',
                                  })
                                  .exactOptional(),
                                alertRelativeHumidityMax: z
                                  .number()
                                  .meta({
                                    description:
                                      'An upper threshold value for relative humidity percentage.',
                                  })
                                  .exactOptional(),
                                alertRelativeHumidityMin: z
                                  .number()
                                  .meta({
                                    description:
                                      'A lower threshold value for relative humidity percentage.',
                                  })
                                  .exactOptional(),
                                alertTemperatureCMax: z
                                  .number()
                                  .meta({
                                    description:
                                      'An upper threshold value for temperature in degrees Celsius.',
                                  })
                                  .exactOptional(),
                                alertTemperatureCMin: z
                                  .number()
                                  .meta({
                                    description:
                                      'A lower threshold value for temperature in degrees Celsius.',
                                  })
                                  .exactOptional(),
                                alertTiltDegreeMax: z
                                  .number()
                                  .meta({
                                    description: 'An upper threshold value for tilt in degrees.',
                                  })
                                  .exactOptional(),
                                alertTiltDegreeMin: z
                                  .number()
                                  .meta({
                                    description: 'A lower threshold value for tilt in degrees.',
                                  })
                                  .exactOptional(),
                                isAttachAlertEnabled: z
                                  .boolean()
                                  .default(false)
                                  .meta({
                                    description:
                                      'True if attach sensor alert in device is enabled.',
                                  })
                                  .exactOptional(),
                                isTamperAlertEnabled: z
                                  .boolean()
                                  .default(false)
                                  .meta({
                                    description:
                                      'True if tamper sensor alert in device is enabled.',
                                  })
                                  .exactOptional(),
                              })
                              .meta({ description: 'The device sensors alarm configuration.\n' })
                              .exactOptional(),
                            sensorLoggingConfigurations: z
                              .array(
                                z.strictObject({
                                  samplingFrequency: z
                                    .number()
                                    .min(1)
                                    .meta({
                                      description:
                                        'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                    })
                                    .exactOptional(),
                                  type: z
                                    .enum([
                                      'acceleration',
                                      'pressure',
                                      'temperature',
                                      'humidity',
                                      'gnss',
                                    ])
                                    .meta({
                                      description: 'Type of single sensor logging configuration',
                                    }),
                                }),
                              )
                              .min(0)
                              .max(5)
                              .meta({
                                description:
                                  'An array of objects that holds sensor logging configurations',
                              })
                              .exactOptional(),
                            sensorLoggingEnabled: z
                              .boolean()
                              .meta({ description: 'Flag that sets sensor logging on or off' })
                              .exactOptional(),
                            stateVersion: z
                              .int()
                              .min(0)
                              .meta({
                                description:
                                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                              }),
                            syncGeofences: z
                              .boolean()
                              .meta({
                                description:
                                  'A boolean value that sets efficient geofencing on or off',
                              })
                              .exactOptional(),
                            wlanConfigurations: z
                              .array(
                                z.strictObject({
                                  password: z
                                    .string()
                                    .min(8)
                                    .max(63)
                                    .meta({
                                      description:
                                        "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                    })
                                    .exactOptional(),
                                  securityMode: z
                                    .enum(['none', 'wpa2psk'])
                                    .meta({ description: 'Selected security mode' }),
                                  ssid: z
                                    .string()
                                    .min(1)
                                    .max(32)
                                    .meta({
                                      description:
                                        'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                    }),
                                  ssidIsHidden: z
                                    .boolean()
                                    .meta({ description: 'Flag that informs if SSID is hidden' })
                                    .exactOptional(),
                                }),
                              )
                              .min(0)
                              .max(10)
                              .meta({
                                description: 'An array of objects that holds wlan configurations',
                              })
                              .exactOptional(),
                            wlanConnectivityEnabled: z
                              .boolean()
                              .meta({
                                description:
                                  'A boolean value that sets wlan connectivity on or off',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Contains device configuration settings.\n' })
                          .exactOptional(),
                        timestamp: z
                          .int()
                          .min(2)
                          .max(4102448400000)
                          .meta({
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'The desired shadow of the device.\n' })
                      .exactOptional(),
                    reported: z
                      .object({
                        payload: z
                          .object({})
                          .meta({
                            description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
                          })
                          .exactOptional(),
                        position: z
                          .object({
                            accuracy: z
                              .number()
                              .min(0)
                              .meta({
                                description:
                                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                              }),
                            alt: z
                              .number()
                              .meta({
                                description:
                                  'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                              })
                              .exactOptional(),
                            altaccuracy: z
                              .number()
                              .min(0)
                              .meta({
                                description:
                                  "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                              })
                              .exactOptional(),
                            confidence: z
                              .int()
                              .min(50)
                              .max(95)
                              .meta({
                                description:
                                  'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                              })
                              .exactOptional(),
                            floor: z
                              .object({
                                id: z.string().meta({ description: 'The building id' }),
                                level: z
                                  .number()
                                  .min(-999)
                                  .max(999)
                                  .meta({
                                    description: 'The floor in the building in integer format',
                                  }),
                                name: z.string().meta({ description: 'The building name' }),
                              })
                              .meta({
                                description: 'The building where the measurements were taken',
                              })
                              .exactOptional(),
                            heading: z
                              .int()
                              .min(0)
                              .max(359)
                              .meta({
                                description:
                                  'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                              })
                              .exactOptional(),
                            lat: z
                              .number()
                              .min(-90)
                              .max(90)
                              .meta({
                                description:
                                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                              }),
                            lng: z
                              .number()
                              .min(-180)
                              .max(180)
                              .meta({
                                description:
                                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                              }),
                            satellitecount: z
                              .int()
                              .min(1)
                              .max(50)
                              .meta({
                                description:
                                  "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                              })
                              .exactOptional(),
                            speed: z
                              .int()
                              .min(0)
                              .meta({
                                description:
                                  'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                              })
                              .exactOptional(),
                            timestamp: z
                              .int()
                              .min(2)
                              .max(4102448400000)
                              .meta({ description: 'Timestamp of the position' })
                              .exactOptional(),
                            type: z
                              .string()
                              .meta({
                                description:
                                  "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                              })
                              .exactOptional(),
                            wlancount: z
                              .int()
                              .min(1)
                              .max(254)
                              .meta({
                                description:
                                  "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'The device location' })
                          .exactOptional(),
                        system: z
                          .object({
                            client: z
                              .object({
                                accelerometerSensorRange: z
                                  .array(z.int().min(-1000).max(1000))
                                  .max(5)
                                  .meta({
                                    description:
                                      'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                  })
                                  .exactOptional(),
                                diagnosticscode: z
                                  .number()
                                  .meta({ description: 'Device diagnostics code.' })
                                  .exactOptional(),
                                diskquota: z
                                  .number()
                                  .min(0)
                                  .meta({ description: 'Available disk quota in kilobytes.' })
                                  .exactOptional(),
                                firmware: z
                                  .string()
                                  .min(1)
                                  .max(150)
                                  .meta({ description: 'Device firmware version information' })
                                  .exactOptional(),
                                hasAccelerometerSensor: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'True if a device has a sensor to measure acceleration.',
                                  })
                                  .exactOptional(),
                                hasAttachSensor: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                  })
                                  .exactOptional(),
                                hasHumiditySensor: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'True if a device has a sensor to measure humidity.',
                                  })
                                  .exactOptional(),
                                hasNoBattery: z
                                  .boolean()
                                  .meta({ description: 'False if a device has a battery.' })
                                  .exactOptional(),
                                hasPressureSensor: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'True if a device has a sensor to measure pressure.',
                                  })
                                  .exactOptional(),
                                hasTamperSensor: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'True if a device has a sensor to detect if device is disassembled.',
                                  })
                                  .exactOptional(),
                                hasTemperatureSensor: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'True if a device has a sensor to measure temperature.',
                                  })
                                  .exactOptional(),
                                homenetwork: z
                                  .array(
                                    z
                                      .object({
                                        mcc: z
                                          .int()
                                          .min(200)
                                          .max(999)
                                          .meta({ description: 'Mobile Country Code' })
                                          .exactOptional(),
                                        mnc: z
                                          .int()
                                          .min(0)
                                          .max(999)
                                          .meta({ description: 'Mobile Network Code' })
                                          .exactOptional(),
                                        nid: z
                                          .int()
                                          .min(0)
                                          .max(65535)
                                          .meta({ description: 'Network Id, NID' })
                                          .exactOptional(),
                                        sid: z
                                          .int()
                                          .min(1)
                                          .max(32767)
                                          .meta({ description: 'System Id, SID' })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                      }),
                                  )
                                  .max(2)
                                  .meta({
                                    description:
                                      'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                  })
                                  .exactOptional(),
                                manufacturer: z
                                  .string()
                                  .min(2)
                                  .max(50)
                                  .meta({ description: 'Manufacturer of the device (hardware)' })
                                  .exactOptional(),
                                model: z
                                  .string()
                                  .min(1)
                                  .max(50)
                                  .meta({ description: 'Model of the device (hardware)' })
                                  .exactOptional(),
                                modules: z
                                  .array(
                                    z
                                      .object({
                                        firmwareVersion: z
                                          .string()
                                          .min(3)
                                          .max(60)
                                          .meta({ description: 'Installed firmware version' })
                                          .exactOptional(),
                                        manufacturer: z
                                          .string()
                                          .min(2)
                                          .max(50)
                                          .meta({ description: 'Manufacturer name' })
                                          .exactOptional(),
                                        model: z
                                          .string()
                                          .min(1)
                                          .max(50)
                                          .meta({ description: 'Model or chip name' })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description: 'Software information of an updateable chip.',
                                      }),
                                  )
                                  .max(10)
                                  .meta({
                                    description: 'Software information of all updateable chips.',
                                  })
                                  .exactOptional(),
                                name: z
                                  .string()
                                  .min(3)
                                  .max(50)
                                  .meta({
                                    description:
                                      'Name of the client software accessing the HERE API',
                                  })
                                  .exactOptional(),
                                platform: z
                                  .string()
                                  .min(3)
                                  .max(50)
                                  .meta({
                                    description:
                                      'Software platform information of the device, for example operating system name and version.',
                                  })
                                  .exactOptional(),
                                version: z
                                  .string()
                                  .min(3)
                                  .max(60)
                                  .meta({
                                    description:
                                      'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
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
                              })
                              .exactOptional(),
                            computed: z
                              .object({
                                lastMovedTimestamp: z
                                  .int()
                                  .meta({
                                    description:
                                      'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                  })
                                  .exactOptional(),
                                moving: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                  })
                                  .exactOptional(),
                                online: z
                                  .boolean()
                                  .meta({
                                    description:
                                      "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                                  })
                                  .exactOptional(),
                                outlier: z
                                  .object({
                                    correctedPosition: z
                                      .object({
                                        accuracy: z
                                          .number()
                                          .min(0)
                                          .meta({
                                            description:
                                              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                          }),
                                        lat: z
                                          .number()
                                          .min(-90)
                                          .max(90)
                                          .meta({
                                            description:
                                              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                          }),
                                        lng: z
                                          .number()
                                          .min(-180)
                                          .max(180)
                                          .meta({
                                            description:
                                              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                          }),
                                        timestamp: z
                                          .int()
                                          .min(2)
                                          .max(4102448400000)
                                          .meta({
                                            description:
                                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'HERE Tracking estimate of more correct position.',
                                      })
                                      .exactOptional(),
                                    reason: z
                                      .string()
                                      .meta({
                                        description:
                                          'Reason why position was considered to be an outlier.',
                                      }),
                                  })
                                  .meta({
                                    description:
                                      'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Values computed by HERE Tracking based on other data available.',
                              })
                              .exactOptional(),
                            iccid: z
                              .string()
                              .min(18)
                              .max(22)
                              .meta({
                                description: 'SIM card integrated circuit card identifier (ICCID)',
                              })
                              .exactOptional(),
                            imsi: z
                              .string()
                              .regex(/^[0-9]{1,15}$/)
                              .meta({
                                description: "The IMSI of the device's SIM card.\n",
                                examples: ['123456789012345'],
                              })
                              .exactOptional(),
                            mode: z
                              .enum(['unknown', 'normal', 'flight', 'transport', 'sleep'])
                              .meta({
                                description:
                                  "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                              })
                              .exactOptional(),
                            phoneNumber: z
                              .string()
                              .regex(/^\+[1-9]\d{1,14}$/)
                              .meta({
                                description:
                                  'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                                examples: ['+491234567890'],
                              })
                              .exactOptional(),
                            reportedSensorData: z
                              .object({
                                accelerationG: z
                                  .number()
                                  .min(-100)
                                  .max(100)
                                  .meta({ description: 'A g-force value of acceleration.' })
                                  .exactOptional(),
                                batteryIsCharging: z
                                  .boolean()
                                  .meta({ description: 'True if device battery is charging.' })
                                  .exactOptional(),
                                batteryLevel: z
                                  .int()
                                  .min(0)
                                  .max(100)
                                  .meta({ description: 'A value of percentage battery level.' })
                                  .exactOptional(),
                                deviceIsAttached: z
                                  .boolean()
                                  .meta({ description: 'True if device is attached to an object.' })
                                  .exactOptional(),
                                deviceIsStationary: z
                                  .boolean()
                                  .meta({ description: "True if device hasn't detected movement." })
                                  .exactOptional(),
                                deviceIsTampered: z
                                  .boolean()
                                  .meta({ description: 'True if device is tampered.' })
                                  .exactOptional(),
                                pressureHpa: z
                                  .number()
                                  .min(300)
                                  .max(1500)
                                  .meta({ description: 'A value of pressure in hectopascal.' })
                                  .exactOptional(),
                                relativeHumidity: z
                                  .number()
                                  .min(0)
                                  .max(100)
                                  .meta({ description: 'A value of relative humidity in percent.' })
                                  .exactOptional(),
                                temperatureC: z
                                  .number()
                                  .min(-70)
                                  .max(100)
                                  .meta({ description: 'A value of temperature in celcius.' })
                                  .exactOptional(),
                                tiltDegree: z
                                  .number()
                                  .meta({ description: 'A value of tilt in degrees.' })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'The last known device sensor data reported by the device.\n',
                              })
                              .exactOptional(),
                            stateVersion: z
                              .int()
                              .min(0)
                              .meta({
                                description:
                                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                          })
                          .exactOptional(),
                        timestamp: z
                          .int()
                          .min(2)
                          .max(4102448400000)
                          .meta({
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'The data that Shadows persists for each device.\n' }),
              ),
            },
          },
          description: 'Success\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': { description: "Not found. Shadow doesn't exist." },
        '409': {
          content: {
            'application/json': {
              example: {
                code: 409,
                details: { hereErrorCode: 404306 },
                error: 'Conflict',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource already exists.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Conflict\n\nThe specified resource already exists\n',
        },
        '413': {
          content: {
            'application/json': {
              example: {
                code: 413,
                details: { hereErrorCode: 413306 },
                error: 'Payload Too Large',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The request size exceeds the maximum size limit for payloads.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Payload Too Large\n\nThe request size exceeds the maximum size limit for payloads.\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Updates a device shadow',
      tags: ['Shadows'],
    }),
    validator(
      'param',
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
      }),
    ),
    validator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-request-id': z.uuid().exactOptional(),
        'content-length': z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1000),
        ),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        desired: z
          .strictObject({
            payload: z
              .object({})
              .meta({ description: 'A free format JSON object.\nThe maximum size is 1000B.\n' })
              .exactOptional(),
            system: z
              .strictObject({
                detectOutliers: z
                  .boolean()
                  .meta({ description: 'A boolean value that sets outlier detection on or off' })
                  .exactOptional(),
                disableTracking: z
                  .object({
                    periods: z
                      .array(
                        z.object({
                          begin: z
                            .int()
                            .min(2)
                            .max(4102448400000)
                            .meta({
                              description:
                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                            })
                            .exactOptional(),
                          end: z
                            .int()
                            .min(2)
                            .max(4102448400000)
                            .meta({
                              description:
                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                            })
                            .exactOptional(),
                        }),
                      )
                      .min(0)
                      .max(1)
                      .meta({
                        description:
                          'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                      })
                      .exactOptional(),
                    position: z
                      .xor([
                        z
                          .literal('all')
                          .meta({
                            description:
                              'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                          }),
                        z
                          .array(
                            z
                              .enum([
                                'bt',
                                'country',
                                'gsm',
                                'wcdma',
                                'tdscdma',
                                'lte',
                                'cdma',
                                'wlan',
                                'gps',
                              ])
                              .meta({
                                description:
                                  'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                              }),
                          )
                          .min(1),
                        z
                          .literal('')
                          .meta({
                            description:
                              'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                          }),
                      ])
                      .meta({ description: 'Define position methods to be disabled' })
                      .exactOptional(),
                    sensors: z
                      .xor([
                        z
                          .literal('all')
                          .meta({
                            description:
                              'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                          }),
                        z
                          .array(
                            z
                              .enum([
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
                              ])
                              .meta({
                                description:
                                  'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                              }),
                          )
                          .min(1),
                        z
                          .literal('')
                          .meta({
                            description:
                              'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                          }),
                      ])
                      .meta({ description: 'Define sensors to be disabled' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                  })
                  .exactOptional(),
                rate: z
                  .object({
                    distanceM: z
                      .number()
                      .min(0)
                      .meta({
                        description:
                          'Send an update if the device has moved farther than the specified distance in meters',
                      })
                      .exactOptional(),
                    sampleMs: z
                      .number()
                      .min(0)
                      .meta({ description: 'The rate at which to sample signals in milliseconds' })
                      .exactOptional(),
                    sendMs: z
                      .number()
                      .min(0)
                      .meta({
                        description: 'The rate at which to send sample results in milliseconds',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'This can be used to specify the rates at which the device performs certain tasks.',
                  })
                  .exactOptional(),
                sensorLoggingConfigurations: z
                  .array(
                    z.strictObject({
                      samplingFrequency: z
                        .number()
                        .min(1)
                        .meta({
                          description:
                            'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                        })
                        .exactOptional(),
                      type: z
                        .enum(['acceleration', 'pressure', 'temperature', 'humidity', 'gnss'])
                        .meta({ description: 'Type of single sensor logging configuration' }),
                    }),
                  )
                  .min(0)
                  .max(5)
                  .meta({
                    description: 'An array of objects that holds sensor logging configurations',
                  })
                  .exactOptional(),
                sensorLoggingEnabled: z
                  .boolean()
                  .meta({ description: 'Flag that sets sensor logging on or off' })
                  .exactOptional(),
                syncGeofences: z
                  .boolean()
                  .meta({ description: 'A boolean value that sets efficient geofencing on or off' })
                  .exactOptional(),
                wlanConfigurations: z
                  .array(
                    z.strictObject({
                      password: z
                        .string()
                        .min(8)
                        .max(63)
                        .meta({
                          description:
                            "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                        })
                        .exactOptional(),
                      securityMode: z
                        .enum(['none', 'wpa2psk'])
                        .meta({ description: 'Selected security mode' }),
                      ssid: z
                        .string()
                        .min(1)
                        .max(32)
                        .meta({
                          description:
                            'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                        }),
                      ssidIsHidden: z
                        .boolean()
                        .meta({ description: 'Flag that informs if SSID is hidden' })
                        .exactOptional(),
                    }),
                  )
                  .min(0)
                  .max(10)
                  .meta({ description: 'An array of objects that holds wlan configurations' })
                  .exactOptional(),
                wlanConnectivityEnabled: z
                  .boolean()
                  .meta({ description: 'A boolean value that sets wlan connectivity on or off' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Contains values for the device configuration. HERE Tracking uses these values\nfor various application flows.\n',
              })
              .exactOptional(),
          })
          .meta({ description: 'The desired shadow of the device.\n' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shadows/v2/:trackingId',
    describeRoute({
      description:
        'Deletes the device shadow of the `trackingId` device.\n\nBy default, all the values of the `desired` and `reported` shadow objects will be cleared, leaving them empty.\n\nIf either `desired` or `reported` query parameter is set to `false`, that part of the shadow remains as it is.\n',
      responses: {
        '204': { description: 'Successful (no content)' },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    code: z.int().meta({ description: 'An HTTP status code' }),
                    details: z
                      .any()
                      .meta({
                        description:
                          'An optional object containing more information about the error',
                      })
                      .exactOptional(),
                    error: z.string().meta({ description: 'An HTTP error description' }),
                    id: z
                      .uuid()
                      .meta({
                        description: 'An error ID that allows you to trace the error details',
                      }),
                    message: z
                      .string()
                      .meta({ description: 'Descriptive text that explains the error' })
                      .exactOptional(),
                  })
                  .meta({
                    examples: [
                      [
                        {
                          code: 401,
                          details: { hereErrorCode: 401306 },
                          error: 'Unauthorized',
                          id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                          message:
                            'Invalid Authorization, the request lacks valid authentication credentials for the target resource.',
                        },
                      ],
                    ],
                  }),
              ),
            },
          },
          description: 'Not found. No shadow exists for the requested trackingId.',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Clears a device shadow',
      tags: ['Shadows'],
    }),
    validator(
      'param',
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        appId: z.string().min(8).exactOptional(),
        desired: z.stringbool().default(true).exactOptional(),
        reported: z.stringbool().default(true).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shadows/v2/:trackingId/:state',
    describeRoute({
      description:
        'Gets the `reported` or `desired` state object of the device `trackingId`, that is the `reported` or `desired` device shadow.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                position: {
                  accuracy: '18',
                  alt: '105',
                  altaccuracy: '15',
                  lat: '52.5308544',
                  lng: '13.38480101',
                },
              },
              schema: resolver(
                z.union([
                  z
                    .object({
                      payload: z
                        .object({})
                        .meta({
                          description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
                        })
                        .exactOptional(),
                      system: z
                        .object({
                          detectOutliers: z
                            .boolean()
                            .meta({
                              description: 'A boolean value that sets outlier detection on or off',
                            })
                            .exactOptional(),
                          disableTracking: z
                            .object({
                              periods: z
                                .array(
                                  z.object({
                                    begin: z
                                      .int()
                                      .min(2)
                                      .max(4102448400000)
                                      .meta({
                                        description:
                                          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                      })
                                      .exactOptional(),
                                    end: z
                                      .int()
                                      .min(2)
                                      .max(4102448400000)
                                      .meta({
                                        description:
                                          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                      })
                                      .exactOptional(),
                                  }),
                                )
                                .min(0)
                                .max(1)
                                .meta({
                                  description:
                                    'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                })
                                .exactOptional(),
                              position: z
                                .xor([
                                  z
                                    .literal('all')
                                    .meta({
                                      description:
                                        'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                    }),
                                  z
                                    .array(
                                      z
                                        .enum([
                                          'bt',
                                          'country',
                                          'gsm',
                                          'wcdma',
                                          'tdscdma',
                                          'lte',
                                          'cdma',
                                          'wlan',
                                          'gps',
                                        ])
                                        .meta({
                                          description:
                                            'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                        }),
                                    )
                                    .min(1),
                                  z
                                    .literal('')
                                    .meta({
                                      description:
                                        'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                    }),
                                ])
                                .meta({ description: 'Define position methods to be disabled' })
                                .exactOptional(),
                              sensors: z
                                .xor([
                                  z
                                    .literal('all')
                                    .meta({
                                      description:
                                        'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                    }),
                                  z
                                    .array(
                                      z
                                        .enum([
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
                                        ])
                                        .meta({
                                          description:
                                            'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                        }),
                                    )
                                    .min(1),
                                  z
                                    .literal('')
                                    .meta({
                                      description:
                                        'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                    }),
                                ])
                                .meta({ description: 'Define sensors to be disabled' })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                            })
                            .exactOptional(),
                          lastModifiedGeofenceTimestamp: z
                            .int()
                            .min(0)
                            .max(4102448400000)
                            .meta({
                              description:
                                "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                            }),
                          rate: z
                            .object({
                              distanceM: z
                                .number()
                                .min(0)
                                .meta({
                                  description:
                                    'Send an update if the device has moved farther than the specified distance in meters',
                                })
                                .exactOptional(),
                              sampleMs: z
                                .number()
                                .min(0)
                                .meta({
                                  description:
                                    'The rate at which to sample signals in milliseconds',
                                })
                                .exactOptional(),
                              sendMs: z
                                .number()
                                .min(0)
                                .meta({
                                  description:
                                    'The rate at which to send sample results in milliseconds',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'This can be used to specify the rates at which the device performs certain tasks.',
                            })
                            .exactOptional(),
                          sensorAlarmConfig: z
                            .object({
                              alertAccelerationGMax: z
                                .number()
                                .meta({
                                  description:
                                    'An upper threshold value for acceleration in g-forces.',
                                })
                                .exactOptional(),
                              alertAccelerationGMin: z
                                .number()
                                .meta({
                                  description:
                                    'A lower threshold value for acceleration in g-forces.',
                                })
                                .exactOptional(),
                              alertBatteryLevelPMax: z
                                .number()
                                .meta({
                                  description:
                                    'An upper threshold value for battery level percentage.',
                                })
                                .exactOptional(),
                              alertBatteryLevelPMin: z
                                .number()
                                .meta({
                                  description:
                                    'A lower threshold value for battery level percentage.',
                                })
                                .exactOptional(),
                              alertPressureHpaMax: z
                                .number()
                                .meta({
                                  description:
                                    'An upper threshold value for pressure in hectopascals.',
                                })
                                .exactOptional(),
                              alertPressureHpaMin: z
                                .number()
                                .meta({
                                  description:
                                    'A lower threshold value for pressure in hectopascals.',
                                })
                                .exactOptional(),
                              alertRelativeHumidityMax: z
                                .number()
                                .meta({
                                  description:
                                    'An upper threshold value for relative humidity percentage.',
                                })
                                .exactOptional(),
                              alertRelativeHumidityMin: z
                                .number()
                                .meta({
                                  description:
                                    'A lower threshold value for relative humidity percentage.',
                                })
                                .exactOptional(),
                              alertTemperatureCMax: z
                                .number()
                                .meta({
                                  description:
                                    'An upper threshold value for temperature in degrees Celsius.',
                                })
                                .exactOptional(),
                              alertTemperatureCMin: z
                                .number()
                                .meta({
                                  description:
                                    'A lower threshold value for temperature in degrees Celsius.',
                                })
                                .exactOptional(),
                              alertTiltDegreeMax: z
                                .number()
                                .meta({
                                  description: 'An upper threshold value for tilt in degrees.',
                                })
                                .exactOptional(),
                              alertTiltDegreeMin: z
                                .number()
                                .meta({
                                  description: 'A lower threshold value for tilt in degrees.',
                                })
                                .exactOptional(),
                              isAttachAlertEnabled: z
                                .boolean()
                                .default(false)
                                .meta({
                                  description: 'True if attach sensor alert in device is enabled.',
                                })
                                .exactOptional(),
                              isTamperAlertEnabled: z
                                .boolean()
                                .default(false)
                                .meta({
                                  description: 'True if tamper sensor alert in device is enabled.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'The device sensors alarm configuration.\n' })
                            .exactOptional(),
                          sensorLoggingConfigurations: z
                            .array(
                              z.strictObject({
                                samplingFrequency: z
                                  .number()
                                  .min(1)
                                  .meta({
                                    description:
                                      'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                  })
                                  .exactOptional(),
                                type: z
                                  .enum([
                                    'acceleration',
                                    'pressure',
                                    'temperature',
                                    'humidity',
                                    'gnss',
                                  ])
                                  .meta({
                                    description: 'Type of single sensor logging configuration',
                                  }),
                              }),
                            )
                            .min(0)
                            .max(5)
                            .meta({
                              description:
                                'An array of objects that holds sensor logging configurations',
                            })
                            .exactOptional(),
                          sensorLoggingEnabled: z
                            .boolean()
                            .meta({ description: 'Flag that sets sensor logging on or off' })
                            .exactOptional(),
                          stateVersion: z
                            .int()
                            .min(0)
                            .meta({
                              description:
                                'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                            }),
                          syncGeofences: z
                            .boolean()
                            .meta({
                              description:
                                'A boolean value that sets efficient geofencing on or off',
                            })
                            .exactOptional(),
                          wlanConfigurations: z
                            .array(
                              z.strictObject({
                                password: z
                                  .string()
                                  .min(8)
                                  .max(63)
                                  .meta({
                                    description:
                                      "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                  })
                                  .exactOptional(),
                                securityMode: z
                                  .enum(['none', 'wpa2psk'])
                                  .meta({ description: 'Selected security mode' }),
                                ssid: z
                                  .string()
                                  .min(1)
                                  .max(32)
                                  .meta({
                                    description:
                                      'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                  }),
                                ssidIsHidden: z
                                  .boolean()
                                  .meta({ description: 'Flag that informs if SSID is hidden' })
                                  .exactOptional(),
                              }),
                            )
                            .min(0)
                            .max(10)
                            .meta({
                              description: 'An array of objects that holds wlan configurations',
                            })
                            .exactOptional(),
                          wlanConnectivityEnabled: z
                            .boolean()
                            .meta({
                              description: 'A boolean value that sets wlan connectivity on or off',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Contains device configuration settings.\n' })
                        .exactOptional(),
                      timestamp: z
                        .int()
                        .min(2)
                        .max(4102448400000)
                        .meta({
                          description:
                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'The desired shadow of the device.\n' }),
                  z
                    .object({
                      payload: z
                        .object({})
                        .meta({
                          description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
                        })
                        .exactOptional(),
                      position: z
                        .object({
                          accuracy: z
                            .number()
                            .min(0)
                            .meta({
                              description:
                                "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                            }),
                          alt: z
                            .number()
                            .meta({
                              description:
                                'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                            })
                            .exactOptional(),
                          altaccuracy: z
                            .number()
                            .min(0)
                            .meta({
                              description:
                                "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                            })
                            .exactOptional(),
                          confidence: z
                            .int()
                            .min(50)
                            .max(95)
                            .meta({
                              description:
                                'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                            })
                            .exactOptional(),
                          floor: z
                            .object({
                              id: z.string().meta({ description: 'The building id' }),
                              level: z
                                .number()
                                .min(-999)
                                .max(999)
                                .meta({
                                  description: 'The floor in the building in integer format',
                                }),
                              name: z.string().meta({ description: 'The building name' }),
                            })
                            .meta({ description: 'The building where the measurements were taken' })
                            .exactOptional(),
                          heading: z
                            .int()
                            .min(0)
                            .max(359)
                            .meta({
                              description:
                                'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                            })
                            .exactOptional(),
                          lat: z
                            .number()
                            .min(-90)
                            .max(90)
                            .meta({
                              description:
                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                            }),
                          lng: z
                            .number()
                            .min(-180)
                            .max(180)
                            .meta({
                              description:
                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                            }),
                          satellitecount: z
                            .int()
                            .min(1)
                            .max(50)
                            .meta({
                              description:
                                "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                            })
                            .exactOptional(),
                          speed: z
                            .int()
                            .min(0)
                            .meta({
                              description:
                                'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                            })
                            .exactOptional(),
                          timestamp: z
                            .int()
                            .min(2)
                            .max(4102448400000)
                            .meta({ description: 'Timestamp of the position' })
                            .exactOptional(),
                          type: z
                            .string()
                            .meta({
                              description:
                                "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                            })
                            .exactOptional(),
                          wlancount: z
                            .int()
                            .min(1)
                            .max(254)
                            .meta({
                              description:
                                "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The device location' })
                        .exactOptional(),
                      system: z
                        .object({
                          client: z
                            .object({
                              accelerometerSensorRange: z
                                .array(z.int().min(-1000).max(1000))
                                .max(5)
                                .meta({
                                  description:
                                    'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                })
                                .exactOptional(),
                              diagnosticscode: z
                                .number()
                                .meta({ description: 'Device diagnostics code.' })
                                .exactOptional(),
                              diskquota: z
                                .number()
                                .min(0)
                                .meta({ description: 'Available disk quota in kilobytes.' })
                                .exactOptional(),
                              firmware: z
                                .string()
                                .min(1)
                                .max(150)
                                .meta({ description: 'Device firmware version information' })
                                .exactOptional(),
                              hasAccelerometerSensor: z
                                .boolean()
                                .meta({
                                  description:
                                    'True if a device has a sensor to measure acceleration.',
                                })
                                .exactOptional(),
                              hasAttachSensor: z
                                .boolean()
                                .meta({
                                  description:
                                    'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                })
                                .exactOptional(),
                              hasHumiditySensor: z
                                .boolean()
                                .meta({
                                  description: 'True if a device has a sensor to measure humidity.',
                                })
                                .exactOptional(),
                              hasNoBattery: z
                                .boolean()
                                .meta({ description: 'False if a device has a battery.' })
                                .exactOptional(),
                              hasPressureSensor: z
                                .boolean()
                                .meta({
                                  description: 'True if a device has a sensor to measure pressure.',
                                })
                                .exactOptional(),
                              hasTamperSensor: z
                                .boolean()
                                .meta({
                                  description:
                                    'True if a device has a sensor to detect if device is disassembled.',
                                })
                                .exactOptional(),
                              hasTemperatureSensor: z
                                .boolean()
                                .meta({
                                  description:
                                    'True if a device has a sensor to measure temperature.',
                                })
                                .exactOptional(),
                              homenetwork: z
                                .array(
                                  z
                                    .object({
                                      mcc: z
                                        .int()
                                        .min(200)
                                        .max(999)
                                        .meta({ description: 'Mobile Country Code' })
                                        .exactOptional(),
                                      mnc: z
                                        .int()
                                        .min(0)
                                        .max(999)
                                        .meta({ description: 'Mobile Network Code' })
                                        .exactOptional(),
                                      nid: z
                                        .int()
                                        .min(0)
                                        .max(65535)
                                        .meta({ description: 'Network Id, NID' })
                                        .exactOptional(),
                                      sid: z
                                        .int()
                                        .min(1)
                                        .max(32767)
                                        .meta({ description: 'System Id, SID' })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                    }),
                                )
                                .max(2)
                                .meta({
                                  description:
                                    'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                })
                                .exactOptional(),
                              manufacturer: z
                                .string()
                                .min(2)
                                .max(50)
                                .meta({ description: 'Manufacturer of the device (hardware)' })
                                .exactOptional(),
                              model: z
                                .string()
                                .min(1)
                                .max(50)
                                .meta({ description: 'Model of the device (hardware)' })
                                .exactOptional(),
                              modules: z
                                .array(
                                  z
                                    .object({
                                      firmwareVersion: z
                                        .string()
                                        .min(3)
                                        .max(60)
                                        .meta({ description: 'Installed firmware version' })
                                        .exactOptional(),
                                      manufacturer: z
                                        .string()
                                        .min(2)
                                        .max(50)
                                        .meta({ description: 'Manufacturer name' })
                                        .exactOptional(),
                                      model: z
                                        .string()
                                        .min(1)
                                        .max(50)
                                        .meta({ description: 'Model or chip name' })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description: 'Software information of an updateable chip.',
                                    }),
                                )
                                .max(10)
                                .meta({
                                  description: 'Software information of all updateable chips.',
                                })
                                .exactOptional(),
                              name: z
                                .string()
                                .min(3)
                                .max(50)
                                .meta({
                                  description: 'Name of the client software accessing the HERE API',
                                })
                                .exactOptional(),
                              platform: z
                                .string()
                                .min(3)
                                .max(50)
                                .meta({
                                  description:
                                    'Software platform information of the device, for example operating system name and version.',
                                })
                                .exactOptional(),
                              version: z
                                .string()
                                .min(3)
                                .max(60)
                                .meta({
                                  description:
                                    'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                })
                                .exactOptional(),
                            })
                            .meta({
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
                            })
                            .exactOptional(),
                          computed: z
                            .object({
                              lastMovedTimestamp: z
                                .int()
                                .meta({
                                  description:
                                    'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                })
                                .exactOptional(),
                              moving: z
                                .boolean()
                                .meta({
                                  description:
                                    'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                })
                                .exactOptional(),
                              online: z
                                .boolean()
                                .meta({
                                  description:
                                    "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                                })
                                .exactOptional(),
                              outlier: z
                                .object({
                                  correctedPosition: z
                                    .object({
                                      accuracy: z
                                        .number()
                                        .min(0)
                                        .meta({
                                          description:
                                            "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                        }),
                                      lat: z
                                        .number()
                                        .min(-90)
                                        .max(90)
                                        .meta({
                                          description:
                                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                        }),
                                      lng: z
                                        .number()
                                        .min(-180)
                                        .max(180)
                                        .meta({
                                          description:
                                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                        }),
                                      timestamp: z
                                        .int()
                                        .min(2)
                                        .max(4102448400000)
                                        .meta({
                                          description:
                                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'HERE Tracking estimate of more correct position.',
                                    })
                                    .exactOptional(),
                                  reason: z
                                    .string()
                                    .meta({
                                      description:
                                        'Reason why position was considered to be an outlier.',
                                    }),
                                })
                                .meta({
                                  description:
                                    'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Values computed by HERE Tracking based on other data available.',
                            })
                            .exactOptional(),
                          iccid: z
                            .string()
                            .min(18)
                            .max(22)
                            .meta({
                              description: 'SIM card integrated circuit card identifier (ICCID)',
                            })
                            .exactOptional(),
                          imsi: z
                            .string()
                            .regex(/^[0-9]{1,15}$/)
                            .meta({
                              description: "The IMSI of the device's SIM card.\n",
                              examples: ['123456789012345'],
                            })
                            .exactOptional(),
                          mode: z
                            .enum(['unknown', 'normal', 'flight', 'transport', 'sleep'])
                            .meta({
                              description:
                                "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                            })
                            .exactOptional(),
                          phoneNumber: z
                            .string()
                            .regex(/^\+[1-9]\d{1,14}$/)
                            .meta({
                              description:
                                'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                              examples: ['+491234567890'],
                            })
                            .exactOptional(),
                          reportedSensorData: z
                            .object({
                              accelerationG: z
                                .number()
                                .min(-100)
                                .max(100)
                                .meta({ description: 'A g-force value of acceleration.' })
                                .exactOptional(),
                              batteryIsCharging: z
                                .boolean()
                                .meta({ description: 'True if device battery is charging.' })
                                .exactOptional(),
                              batteryLevel: z
                                .int()
                                .min(0)
                                .max(100)
                                .meta({ description: 'A value of percentage battery level.' })
                                .exactOptional(),
                              deviceIsAttached: z
                                .boolean()
                                .meta({ description: 'True if device is attached to an object.' })
                                .exactOptional(),
                              deviceIsStationary: z
                                .boolean()
                                .meta({ description: "True if device hasn't detected movement." })
                                .exactOptional(),
                              deviceIsTampered: z
                                .boolean()
                                .meta({ description: 'True if device is tampered.' })
                                .exactOptional(),
                              pressureHpa: z
                                .number()
                                .min(300)
                                .max(1500)
                                .meta({ description: 'A value of pressure in hectopascal.' })
                                .exactOptional(),
                              relativeHumidity: z
                                .number()
                                .min(0)
                                .max(100)
                                .meta({ description: 'A value of relative humidity in percent.' })
                                .exactOptional(),
                              temperatureC: z
                                .number()
                                .min(-70)
                                .max(100)
                                .meta({ description: 'A value of temperature in celcius.' })
                                .exactOptional(),
                              tiltDegree: z
                                .number()
                                .meta({ description: 'A value of tilt in degrees.' })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'The last known device sensor data reported by the device.\n',
                            })
                            .exactOptional(),
                          stateVersion: z
                            .int()
                            .min(0)
                            .meta({
                              description:
                                'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                        })
                        .exactOptional(),
                      timestamp: z
                        .int()
                        .min(2)
                        .max(4102448400000)
                        .meta({
                          description:
                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                    }),
                ]),
              ),
            },
          },
          description: 'Successful\n\nThe requested device desired or reported state object\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: "Not found. Shadow doesn't exist",
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets reported or desired state object of a device',
      tags: ['Shadows'],
    }),
    validator(
      'param',
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
        state: z.enum(['desired', 'reported']),
      }),
    ),
    validator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shadows/v2/:trackingId/:state/:selector',
    describeRoute({
      description:
        'Gets a value of a single property of either `desired` or `reported` state objects of a device.\nOne can use JSON selectors to specify the target property or reference it by name.\nIn case the property contains an object, the entire object will be returned in the response.\n\nThe JSON selector can be nested like this: `payload/time/minutes`\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                accuracy: '18',
                alt: '105',
                altaccuracy: '15',
                lat: '52.5308544',
                lng: '13.38480101',
              },
              schema: resolver(z.xor([z.object({}), z.array(z.any())])),
            },
            'text/plain': { example: 'red', schema: resolver(z.string()) },
          },
          description:
            'Successful\n\nThe content type is defined as "text/plain" or "application/json"\ndepending on the type of the property.\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    code: z.int().meta({ description: 'An HTTP status code' }),
                    details: z
                      .any()
                      .meta({
                        description:
                          'An optional object containing more information about the error',
                      })
                      .exactOptional(),
                    error: z.string().meta({ description: 'An HTTP error description' }),
                    id: z
                      .uuid()
                      .meta({
                        description: 'An error ID that allows you to trace the error details',
                      }),
                    message: z
                      .string()
                      .meta({ description: 'Descriptive text that explains the error' })
                      .exactOptional(),
                  })
                  .meta({
                    examples: [
                      [
                        {
                          code: 401,
                          details: { hereErrorCode: 401306 },
                          error: 'Unauthorized',
                          id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                          message:
                            'Invalid Authorization, the request lacks valid authentication credentials for the target resource.',
                        },
                      ],
                    ],
                  }),
              ),
            },
          },
          description: "Not found. Shadow doesn't exist",
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    code: z.int().meta({ description: 'An HTTP status code' }),
                    details: z
                      .any()
                      .meta({
                        description:
                          'An optional object containing more information about the error',
                      })
                      .exactOptional(),
                    error: z.string().meta({ description: 'An HTTP error description' }),
                    id: z
                      .uuid()
                      .meta({
                        description: 'An error ID that allows you to trace the error details',
                      }),
                    message: z
                      .string()
                      .meta({ description: 'Descriptive text that explains the error' })
                      .exactOptional(),
                  })
                  .meta({
                    examples: [
                      [
                        {
                          code: 401,
                          details: { hereErrorCode: 401306 },
                          error: 'Unauthorized',
                          id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                          message:
                            'Invalid Authorization, the request lacks valid authentication credentials for the target resource.',
                        },
                      ],
                    ],
                  }),
              ),
            },
          },
          description: "The specified property doesn't exist in the shadow for the device.",
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets a value of a shadow property',
      tags: ['Shadows'],
    }),
    validator(
      'param',
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
        state: z.enum(['desired', 'reported']),
        selector: z.string(),
      }),
    ),
    validator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shadows/v4',
    describeRoute({
      description: 'Gets all device shadows of a project.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  count: z
                    .int()
                    .min(0)
                    .max(1000)
                    .meta({ description: 'Number of items returned in the response' }),
                  items: z.array(
                    z.object({
                      appId: z
                        .string()
                        .min(8)
                        .meta({
                          description:
                            'Virtual device application ID, only present when the device is virtual',
                        })
                        .exactOptional(),
                      externalId: z
                        .string()
                        .min(1)
                        .max(50)
                        .meta({
                          description:
                            'Virtual device external ID, only present when the device is virtual',
                        })
                        .exactOptional(),
                      shadow: z.object({
                        desired: z
                          .object({
                            payload: z
                              .object({})
                              .meta({
                                description:
                                  'A free format JSON object.\nThe maximum size is 1000B.\n',
                              })
                              .exactOptional(),
                            system: z
                              .object({
                                detectOutliers: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'A boolean value that sets outlier detection on or off',
                                  })
                                  .exactOptional(),
                                disableTracking: z
                                  .object({
                                    periods: z
                                      .array(
                                        z.object({
                                          begin: z.iso
                                            .datetime({ offset: true })
                                            .meta({
                                              description:
                                                'Begin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                            })
                                            .exactOptional(),
                                          end: z.iso
                                            .datetime({ offset: true })
                                            .meta({
                                              description:
                                                'End time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                            })
                                            .exactOptional(),
                                        }),
                                      )
                                      .min(0)
                                      .max(1)
                                      .meta({
                                        description:
                                          'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                      })
                                      .exactOptional(),
                                    position: z
                                      .xor([
                                        z
                                          .literal('all')
                                          .meta({
                                            description:
                                              'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                          }),
                                        z
                                          .array(
                                            z
                                              .enum([
                                                'bt',
                                                'country',
                                                'gsm',
                                                'wcdma',
                                                'tdscdma',
                                                'lte',
                                                'cdma',
                                                'wlan',
                                                'gps',
                                              ])
                                              .meta({
                                                description:
                                                  'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                              }),
                                          )
                                          .min(1),
                                        z
                                          .literal('')
                                          .meta({
                                            description:
                                              'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                          }),
                                      ])
                                      .meta({
                                        description: 'Define position methods to be disabled',
                                      })
                                      .exactOptional(),
                                    sensors: z
                                      .xor([
                                        z
                                          .literal('all')
                                          .meta({
                                            description:
                                              'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                          }),
                                        z
                                          .array(
                                            z
                                              .enum([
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
                                              ])
                                              .meta({
                                                description:
                                                  'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                              }),
                                          )
                                          .min(1),
                                        z
                                          .literal('')
                                          .meta({
                                            description:
                                              'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                          }),
                                      ])
                                      .meta({ description: 'Define sensors to be disabled' })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                                  })
                                  .exactOptional(),
                                lastModifiedGeofenceTimestamp: z.iso
                                  .datetime({ offset: true })
                                  .meta({
                                    description:
                                      "The time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                                  }),
                                rate: z
                                  .object({
                                    distanceM: z
                                      .number()
                                      .min(0)
                                      .meta({
                                        description:
                                          'Send an update if the device has moved farther than the specified distance in meters',
                                      })
                                      .exactOptional(),
                                    sampleMs: z
                                      .number()
                                      .min(0)
                                      .meta({
                                        description:
                                          'The rate at which to sample signals in milliseconds',
                                      })
                                      .exactOptional(),
                                    sendMs: z
                                      .number()
                                      .min(0)
                                      .meta({
                                        description:
                                          'The rate at which to send sample results in milliseconds',
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'This can be used to specify the rates at which the device performs certain tasks.',
                                  })
                                  .exactOptional(),
                                sensorAlarmConfig: z
                                  .object({
                                    alertAccelerationGMax: z
                                      .number()
                                      .meta({
                                        description:
                                          'An upper threshold value for acceleration in g-forces.',
                                      })
                                      .exactOptional(),
                                    alertAccelerationGMin: z
                                      .number()
                                      .meta({
                                        description:
                                          'A lower threshold value for acceleration in g-forces.',
                                      })
                                      .exactOptional(),
                                    alertBatteryLevelPMax: z
                                      .number()
                                      .meta({
                                        description:
                                          'An upper threshold value for battery level percentage.',
                                      })
                                      .exactOptional(),
                                    alertBatteryLevelPMin: z
                                      .number()
                                      .meta({
                                        description:
                                          'A lower threshold value for battery level percentage.',
                                      })
                                      .exactOptional(),
                                    alertPressureHpaMax: z
                                      .number()
                                      .meta({
                                        description:
                                          'An upper threshold value for pressure in hectopascals.',
                                      })
                                      .exactOptional(),
                                    alertPressureHpaMin: z
                                      .number()
                                      .meta({
                                        description:
                                          'A lower threshold value for pressure in hectopascals.',
                                      })
                                      .exactOptional(),
                                    alertRelativeHumidityMax: z
                                      .number()
                                      .meta({
                                        description:
                                          'An upper threshold value for relative humidity percentage.',
                                      })
                                      .exactOptional(),
                                    alertRelativeHumidityMin: z
                                      .number()
                                      .meta({
                                        description:
                                          'A lower threshold value for relative humidity percentage.',
                                      })
                                      .exactOptional(),
                                    alertTemperatureCMax: z
                                      .number()
                                      .meta({
                                        description:
                                          'An upper threshold value for temperature in degrees Celsius.',
                                      })
                                      .exactOptional(),
                                    alertTemperatureCMin: z
                                      .number()
                                      .meta({
                                        description:
                                          'A lower threshold value for temperature in degrees Celsius.',
                                      })
                                      .exactOptional(),
                                    alertTiltDegreeMax: z
                                      .number()
                                      .meta({
                                        description:
                                          'An upper threshold value for tilt in degrees.',
                                      })
                                      .exactOptional(),
                                    alertTiltDegreeMin: z
                                      .number()
                                      .meta({
                                        description: 'A lower threshold value for tilt in degrees.',
                                      })
                                      .exactOptional(),
                                    isAttachAlertEnabled: z
                                      .boolean()
                                      .default(false)
                                      .meta({
                                        description:
                                          'True if attach sensor alert in device is enabled.',
                                      })
                                      .exactOptional(),
                                    isTamperAlertEnabled: z
                                      .boolean()
                                      .default(false)
                                      .meta({
                                        description:
                                          'True if tamper sensor alert in device is enabled.',
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description: 'The device sensors alarm configuration.\n',
                                  })
                                  .exactOptional(),
                                sensorLoggingConfigurations: z
                                  .array(
                                    z.strictObject({
                                      samplingFrequency: z
                                        .number()
                                        .min(1)
                                        .meta({
                                          description:
                                            'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                        })
                                        .exactOptional(),
                                      type: z
                                        .enum([
                                          'acceleration',
                                          'pressure',
                                          'temperature',
                                          'humidity',
                                          'gnss',
                                        ])
                                        .meta({
                                          description:
                                            'Type of single sensor logging configuration',
                                        }),
                                    }),
                                  )
                                  .min(0)
                                  .max(5)
                                  .meta({
                                    description:
                                      'An array of objects that holds sensor logging configurations',
                                  })
                                  .exactOptional(),
                                sensorLoggingEnabled: z
                                  .boolean()
                                  .meta({ description: 'Flag that sets sensor logging on or off' })
                                  .exactOptional(),
                                stateVersion: z
                                  .int()
                                  .min(0)
                                  .meta({
                                    description:
                                      'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                  }),
                                syncGeofences: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'A boolean value that sets efficient geofencing on or off',
                                  })
                                  .exactOptional(),
                                wlanConfigurations: z
                                  .array(
                                    z.strictObject({
                                      password: z
                                        .string()
                                        .min(8)
                                        .max(63)
                                        .meta({
                                          description:
                                            "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                        })
                                        .exactOptional(),
                                      securityMode: z
                                        .enum(['none', 'wpa2psk'])
                                        .meta({ description: 'Selected security mode' }),
                                      ssid: z
                                        .string()
                                        .min(1)
                                        .max(32)
                                        .meta({
                                          description:
                                            'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                        }),
                                      ssidIsHidden: z
                                        .boolean()
                                        .meta({
                                          description: 'Flag that informs if SSID is hidden',
                                        })
                                        .exactOptional(),
                                    }),
                                  )
                                  .min(0)
                                  .max(10)
                                  .meta({
                                    description:
                                      'An array of objects that holds wlan configurations',
                                  })
                                  .exactOptional(),
                                wlanConnectivityEnabled: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'A boolean value that sets wlan connectivity on or off',
                                  })
                                  .exactOptional(),
                              })
                              .meta({ description: 'Contains device configuration settings.\n' })
                              .exactOptional(),
                            timestamp: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description: 'The time of the last update to the desired shadow.\n',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'The desired shadow of the device.\n' }),
                        reported: z
                          .object({
                            payload: z
                              .object({})
                              .meta({
                                description:
                                  'A free format JSON object.\nThe maximum size is 1000B.\n',
                              })
                              .exactOptional(),
                            position: z
                              .object({
                                accuracy: z
                                  .number()
                                  .min(0)
                                  .meta({
                                    description:
                                      "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                  }),
                                alt: z
                                  .number()
                                  .meta({
                                    description:
                                      'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                                  })
                                  .exactOptional(),
                                altaccuracy: z
                                  .number()
                                  .min(0)
                                  .meta({
                                    description:
                                      "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                                  })
                                  .exactOptional(),
                                confidence: z
                                  .int()
                                  .min(50)
                                  .max(95)
                                  .meta({
                                    description:
                                      'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                                  })
                                  .exactOptional(),
                                floor: z
                                  .object({
                                    id: z.string().meta({ description: 'The building id' }),
                                    level: z
                                      .number()
                                      .min(-999)
                                      .max(999)
                                      .meta({
                                        description: 'The floor in the building in integer format',
                                      }),
                                    name: z.string().meta({ description: 'The building name' }),
                                  })
                                  .meta({
                                    description: 'The building where the measurements were taken',
                                  })
                                  .exactOptional(),
                                heading: z
                                  .int()
                                  .min(0)
                                  .max(359)
                                  .meta({
                                    description:
                                      'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                                  })
                                  .exactOptional(),
                                lat: z
                                  .number()
                                  .min(-90)
                                  .max(90)
                                  .meta({
                                    description:
                                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                  }),
                                lng: z
                                  .number()
                                  .min(-180)
                                  .max(180)
                                  .meta({
                                    description:
                                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                  }),
                                satellitecount: z
                                  .int()
                                  .min(1)
                                  .max(50)
                                  .meta({
                                    description:
                                      "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                                  })
                                  .exactOptional(),
                                speed: z
                                  .int()
                                  .min(0)
                                  .meta({
                                    description:
                                      'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                                  })
                                  .exactOptional(),
                                timestamp: z.iso
                                  .datetime({ offset: true })
                                  .meta({ description: 'Timestamp of the position' })
                                  .exactOptional(),
                                type: z
                                  .string()
                                  .meta({
                                    description:
                                      "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                                  })
                                  .exactOptional(),
                                wlancount: z
                                  .int()
                                  .min(1)
                                  .max(254)
                                  .meta({
                                    description:
                                      "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                                  })
                                  .exactOptional(),
                              })
                              .meta({ description: 'The device location' })
                              .exactOptional(),
                            system: z
                              .object({
                                client: z
                                  .object({
                                    accelerometerSensorRange: z
                                      .array(z.int().min(-1000).max(1000))
                                      .max(5)
                                      .meta({
                                        description:
                                          'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                      })
                                      .exactOptional(),
                                    diagnosticscode: z
                                      .number()
                                      .meta({ description: 'Device diagnostics code.' })
                                      .exactOptional(),
                                    diskquota: z
                                      .number()
                                      .min(0)
                                      .meta({ description: 'Available disk quota in kilobytes.' })
                                      .exactOptional(),
                                    firmware: z
                                      .string()
                                      .min(1)
                                      .max(150)
                                      .meta({ description: 'Device firmware version information' })
                                      .exactOptional(),
                                    hasAccelerometerSensor: z
                                      .boolean()
                                      .meta({
                                        description:
                                          'True if a device has a sensor to measure acceleration.',
                                      })
                                      .exactOptional(),
                                    hasAttachSensor: z
                                      .boolean()
                                      .meta({
                                        description:
                                          'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                      })
                                      .exactOptional(),
                                    hasHumiditySensor: z
                                      .boolean()
                                      .meta({
                                        description:
                                          'True if a device has a sensor to measure humidity.',
                                      })
                                      .exactOptional(),
                                    hasNoBattery: z
                                      .boolean()
                                      .meta({ description: 'False if a device has a battery.' })
                                      .exactOptional(),
                                    hasPressureSensor: z
                                      .boolean()
                                      .meta({
                                        description:
                                          'True if a device has a sensor to measure pressure.',
                                      })
                                      .exactOptional(),
                                    hasTamperSensor: z
                                      .boolean()
                                      .meta({
                                        description:
                                          'True if a device has a sensor to detect if device is disassembled.',
                                      })
                                      .exactOptional(),
                                    hasTemperatureSensor: z
                                      .boolean()
                                      .meta({
                                        description:
                                          'True if a device has a sensor to measure temperature.',
                                      })
                                      .exactOptional(),
                                    homenetwork: z
                                      .array(
                                        z
                                          .object({
                                            mcc: z
                                              .int()
                                              .min(200)
                                              .max(999)
                                              .meta({ description: 'Mobile Country Code' })
                                              .exactOptional(),
                                            mnc: z
                                              .int()
                                              .min(0)
                                              .max(999)
                                              .meta({ description: 'Mobile Network Code' })
                                              .exactOptional(),
                                            nid: z
                                              .int()
                                              .min(0)
                                              .max(65535)
                                              .meta({ description: 'Network Id, NID' })
                                              .exactOptional(),
                                            sid: z
                                              .int()
                                              .min(1)
                                              .max(32767)
                                              .meta({ description: 'System Id, SID' })
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                          }),
                                      )
                                      .max(2)
                                      .meta({
                                        description:
                                          'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                      })
                                      .exactOptional(),
                                    manufacturer: z
                                      .string()
                                      .min(2)
                                      .max(50)
                                      .meta({
                                        description: 'Manufacturer of the device (hardware)',
                                      })
                                      .exactOptional(),
                                    model: z
                                      .string()
                                      .min(1)
                                      .max(50)
                                      .meta({ description: 'Model of the device (hardware)' })
                                      .exactOptional(),
                                    modules: z
                                      .array(
                                        z
                                          .object({
                                            firmwareVersion: z
                                              .string()
                                              .min(3)
                                              .max(60)
                                              .meta({ description: 'Installed firmware version' })
                                              .exactOptional(),
                                            manufacturer: z
                                              .string()
                                              .min(2)
                                              .max(50)
                                              .meta({ description: 'Manufacturer name' })
                                              .exactOptional(),
                                            model: z
                                              .string()
                                              .min(1)
                                              .max(50)
                                              .meta({ description: 'Model or chip name' })
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              'Software information of an updateable chip.',
                                          }),
                                      )
                                      .max(10)
                                      .meta({
                                        description:
                                          'Software information of all updateable chips.',
                                      })
                                      .exactOptional(),
                                    name: z
                                      .string()
                                      .min(3)
                                      .max(50)
                                      .meta({
                                        description:
                                          'Name of the client software accessing the HERE API',
                                      })
                                      .exactOptional(),
                                    platform: z
                                      .string()
                                      .min(3)
                                      .max(50)
                                      .meta({
                                        description:
                                          'Software platform information of the device, for example operating system name and version.',
                                      })
                                      .exactOptional(),
                                    version: z
                                      .string()
                                      .min(3)
                                      .max(60)
                                      .meta({
                                        description:
                                          'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({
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
                                  })
                                  .exactOptional(),
                                computed: z
                                  .object({
                                    lastMovedTimestamp: z.iso
                                      .datetime({ offset: true })
                                      .meta({
                                        description:
                                          'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                      })
                                      .exactOptional(),
                                    moving: z
                                      .boolean()
                                      .meta({
                                        description:
                                          'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                      })
                                      .exactOptional(),
                                    online: z
                                      .boolean()
                                      .meta({
                                        description:
                                          "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                                      })
                                      .exactOptional(),
                                    outlier: z
                                      .object({
                                        correctedPosition: z
                                          .object({
                                            accuracy: z
                                              .number()
                                              .min(0)
                                              .meta({
                                                description:
                                                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                              }),
                                            lat: z
                                              .number()
                                              .min(-90)
                                              .max(90)
                                              .meta({
                                                description:
                                                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                              }),
                                            lng: z
                                              .number()
                                              .min(-180)
                                              .max(180)
                                              .meta({
                                                description:
                                                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                              }),
                                            timestamp: z.iso
                                              .datetime({ offset: true })
                                              .meta({
                                                description: 'Timestamp for the corrected position',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              'HERE Tracking estimate of more correct position.',
                                          })
                                          .exactOptional(),
                                        reason: z
                                          .string()
                                          .meta({
                                            description:
                                              'Reason why position was considered to be an outlier.',
                                          }),
                                      })
                                      .meta({
                                        description:
                                          'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'Values computed by HERE Tracking based on other data available.',
                                  })
                                  .exactOptional(),
                                iccid: z
                                  .string()
                                  .min(18)
                                  .max(22)
                                  .meta({
                                    description:
                                      'SIM card integrated circuit card identifier (ICCID)',
                                  })
                                  .exactOptional(),
                                imsi: z
                                  .string()
                                  .regex(/^[0-9]{1,15}$/)
                                  .meta({
                                    description: "The IMSI of the device's SIM card.\n",
                                    examples: ['123456789012345'],
                                  })
                                  .exactOptional(),
                                mode: z
                                  .enum(['unknown', 'normal', 'flight', 'transport', 'sleep'])
                                  .meta({
                                    description:
                                      "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                                  })
                                  .exactOptional(),
                                phoneNumber: z
                                  .string()
                                  .regex(/^\+[1-9]\d{1,14}$/)
                                  .meta({
                                    description:
                                      'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                                    examples: ['+491234567890'],
                                  })
                                  .exactOptional(),
                                reportedSensorData: z
                                  .object({
                                    accelerationG: z
                                      .number()
                                      .min(-100)
                                      .max(100)
                                      .meta({ description: 'A g-force value of acceleration.' })
                                      .exactOptional(),
                                    batteryIsCharging: z
                                      .boolean()
                                      .meta({ description: 'True if device battery is charging.' })
                                      .exactOptional(),
                                    batteryLevel: z
                                      .int()
                                      .min(0)
                                      .max(100)
                                      .meta({ description: 'A value of percentage battery level.' })
                                      .exactOptional(),
                                    deviceIsAttached: z
                                      .boolean()
                                      .meta({
                                        description: 'True if device is attached to an object.',
                                      })
                                      .exactOptional(),
                                    deviceIsStationary: z
                                      .boolean()
                                      .meta({
                                        description: "True if device hasn't detected movement.",
                                      })
                                      .exactOptional(),
                                    deviceIsTampered: z
                                      .boolean()
                                      .meta({ description: 'True if device is tampered.' })
                                      .exactOptional(),
                                    pressureHpa: z
                                      .number()
                                      .min(300)
                                      .max(1500)
                                      .meta({ description: 'A value of pressure in hectopascal.' })
                                      .exactOptional(),
                                    relativeHumidity: z
                                      .number()
                                      .min(0)
                                      .max(100)
                                      .meta({
                                        description: 'A value of relative humidity in percent.',
                                      })
                                      .exactOptional(),
                                    temperatureC: z
                                      .number()
                                      .min(-70)
                                      .max(100)
                                      .meta({ description: 'A value of temperature in celcius.' })
                                      .exactOptional(),
                                    tiltDegree: z
                                      .number()
                                      .meta({ description: 'A value of tilt in degrees.' })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'The last known device sensor data reported by the device.\n',
                                  })
                                  .exactOptional(),
                                stateVersion: z
                                  .int()
                                  .min(0)
                                  .meta({
                                    description:
                                      'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                              })
                              .exactOptional(),
                            timestamp: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description:
                                  'This describes when the reported measurements were taken.\n',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                          }),
                      }),
                      trackingId: z
                        .string()
                        .min(1)
                        .max(50)
                        .meta({
                          description:
                            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                        })
                        .exactOptional(),
                    }),
                  ),
                  limit: z
                    .int()
                    .min(1)
                    .max(1000)
                    .meta({ description: 'Maximum number of items as specified in request' }),
                  nextPageToken: z
                    .string()
                    .meta({ description: 'Token to fetch the next page (if exists)' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Response body contains an array of shadows along with tracking ID, count indicating the number of returned items,\nand next page token if available. For virtual devices, a combination of app ID and external ID is provided instead of tracking ID.\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets all shadows',
      tags: ['Shadows'],
    }),
    validator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        sort: z
          .string()
          .regex(/^(trackingId|reported.timestamp|desired.timestamp):(asc|desc)$/)
          .exactOptional(),
        bbox: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(-180).max(180),
                  )
                  .meta({
                    description: 'Latitude and longitude of Northwest and Southeast corners.',
                  }),
              )
              .length(4),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
