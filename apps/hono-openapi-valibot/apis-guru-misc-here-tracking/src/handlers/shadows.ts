import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        appId: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(8)),
                          v.description(
                            'Virtual device application ID, only present when the device is virtual',
                          ),
                        ),
                        body: v.pipe(
                          v.partial(
                            v.object({
                              desired: v.pipe(
                                v.partial(
                                  v.object({
                                    payload: v.pipe(
                                      v.object({}),
                                      v.description(
                                        'A free format JSON object.\nThe maximum size is 1000B.\n',
                                      ),
                                    ),
                                    system: v.pipe(
                                      v.object({
                                        detectOutliers: v.optional(
                                          v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'A boolean value that sets outlier detection on or off',
                                            ),
                                          ),
                                        ),
                                        disableTracking: v.optional(
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                periods: v.pipe(
                                                  v.pipe(
                                                    v.array(
                                                      v.partial(
                                                        v.object({
                                                          begin: v.pipe(
                                                            v.pipe(
                                                              v.number(),
                                                              v.integer(),
                                                              v.minValue(2),
                                                              v.maxValue(4102448400000),
                                                            ),
                                                            v.description(
                                                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                                            ),
                                                          ),
                                                          end: v.pipe(
                                                            v.pipe(
                                                              v.number(),
                                                              v.integer(),
                                                              v.minValue(2),
                                                              v.maxValue(4102448400000),
                                                            ),
                                                            v.description(
                                                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                                            ),
                                                          ),
                                                        }),
                                                      ),
                                                    ),
                                                    v.minLength(0),
                                                    v.maxLength(1),
                                                  ),
                                                  v.description(
                                                    'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                                  ),
                                                ),
                                                position: v.pipe(
                                                  v.union([
                                                    v.pipe(
                                                      v.literal('all'),
                                                      v.description(
                                                        'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                                      ),
                                                    ),
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.picklist([
                                                            'bt',
                                                            'country',
                                                            'gsm',
                                                            'wcdma',
                                                            'tdscdma',
                                                            'lte',
                                                            'cdma',
                                                            'wlan',
                                                            'gps',
                                                          ]),
                                                          v.description(
                                                            'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                                          ),
                                                        ),
                                                      ),
                                                      v.minLength(1),
                                                    ),
                                                    v.pipe(
                                                      v.literal(''),
                                                      v.description(
                                                        'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                                      ),
                                                    ),
                                                  ]),
                                                  v.description(
                                                    'Define position methods to be disabled',
                                                  ),
                                                ),
                                                sensors: v.pipe(
                                                  v.union([
                                                    v.pipe(
                                                      v.literal('all'),
                                                      v.description(
                                                        'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                                      ),
                                                    ),
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.picklist([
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
                                                          ]),
                                                          v.description(
                                                            'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                                          ),
                                                        ),
                                                      ),
                                                      v.minLength(1),
                                                    ),
                                                    v.pipe(
                                                      v.literal(''),
                                                      v.description(
                                                        'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                                      ),
                                                    ),
                                                  ]),
                                                  v.description('Define sensors to be disabled'),
                                                ),
                                              }),
                                            ),
                                            v.description(
                                              'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                                            ),
                                          ),
                                        ),
                                        lastModifiedGeofenceTimestamp: v.pipe(
                                          v.pipe(
                                            v.number(),
                                            v.integer(),
                                            v.minValue(0),
                                            v.maxValue(4102448400000),
                                          ),
                                          v.description(
                                            "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                                          ),
                                        ),
                                        rate: v.optional(
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                distanceM: v.pipe(
                                                  v.pipe(v.number(), v.minValue(0)),
                                                  v.description(
                                                    'Send an update if the device has moved farther than the specified distance in meters',
                                                  ),
                                                ),
                                                sampleMs: v.pipe(
                                                  v.pipe(v.number(), v.minValue(0)),
                                                  v.description(
                                                    'The rate at which to sample signals in milliseconds',
                                                  ),
                                                ),
                                                sendMs: v.pipe(
                                                  v.pipe(v.number(), v.minValue(0)),
                                                  v.description(
                                                    'The rate at which to send sample results in milliseconds',
                                                  ),
                                                ),
                                              }),
                                            ),
                                            v.description(
                                              'This can be used to specify the rates at which the device performs certain tasks.',
                                            ),
                                          ),
                                        ),
                                        sensorAlarmConfig: v.optional(
                                          v.pipe(
                                            v.object({
                                              alertAccelerationGMax: v.optional(
                                                v.pipe(
                                                  v.number(),
                                                  v.description(
                                                    'An upper threshold value for acceleration in g-forces.',
                                                  ),
                                                ),
                                              ),
                                              alertAccelerationGMin: v.optional(
                                                v.pipe(
                                                  v.number(),
                                                  v.description(
                                                    'A lower threshold value for acceleration in g-forces.',
                                                  ),
                                                ),
                                              ),
                                              alertBatteryLevelPMax: v.optional(
                                                v.pipe(
                                                  v.number(),
                                                  v.description(
                                                    'An upper threshold value for battery level percentage.',
                                                  ),
                                                ),
                                              ),
                                              alertBatteryLevelPMin: v.optional(
                                                v.pipe(
                                                  v.number(),
                                                  v.description(
                                                    'A lower threshold value for battery level percentage.',
                                                  ),
                                                ),
                                              ),
                                              alertPressureHpaMax: v.optional(
                                                v.pipe(
                                                  v.number(),
                                                  v.description(
                                                    'An upper threshold value for pressure in hectopascals.',
                                                  ),
                                                ),
                                              ),
                                              alertPressureHpaMin: v.optional(
                                                v.pipe(
                                                  v.number(),
                                                  v.description(
                                                    'A lower threshold value for pressure in hectopascals.',
                                                  ),
                                                ),
                                              ),
                                              alertRelativeHumidityMax: v.optional(
                                                v.pipe(
                                                  v.number(),
                                                  v.description(
                                                    'An upper threshold value for relative humidity percentage.',
                                                  ),
                                                ),
                                              ),
                                              alertRelativeHumidityMin: v.optional(
                                                v.pipe(
                                                  v.number(),
                                                  v.description(
                                                    'A lower threshold value for relative humidity percentage.',
                                                  ),
                                                ),
                                              ),
                                              alertTemperatureCMax: v.optional(
                                                v.pipe(
                                                  v.number(),
                                                  v.description(
                                                    'An upper threshold value for temperature in degrees Celsius.',
                                                  ),
                                                ),
                                              ),
                                              alertTemperatureCMin: v.optional(
                                                v.pipe(
                                                  v.number(),
                                                  v.description(
                                                    'A lower threshold value for temperature in degrees Celsius.',
                                                  ),
                                                ),
                                              ),
                                              alertTiltDegreeMax: v.optional(
                                                v.pipe(
                                                  v.number(),
                                                  v.description(
                                                    'An upper threshold value for tilt in degrees.',
                                                  ),
                                                ),
                                              ),
                                              alertTiltDegreeMin: v.optional(
                                                v.pipe(
                                                  v.number(),
                                                  v.description(
                                                    'A lower threshold value for tilt in degrees.',
                                                  ),
                                                ),
                                              ),
                                              isAttachAlertEnabled: v.pipe(
                                                v.optional(v.boolean(), false),
                                                v.description(
                                                  'True if attach sensor alert in device is enabled.',
                                                ),
                                              ),
                                              isTamperAlertEnabled: v.pipe(
                                                v.optional(v.boolean(), false),
                                                v.description(
                                                  'True if tamper sensor alert in device is enabled.',
                                                ),
                                              ),
                                            }),
                                            v.description(
                                              'The device sensors alarm configuration.\n',
                                            ),
                                          ),
                                        ),
                                        sensorLoggingConfigurations: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.array(
                                                v.strictObject({
                                                  samplingFrequency: v.optional(
                                                    v.pipe(
                                                      v.pipe(v.number(), v.minValue(1)),
                                                      v.description(
                                                        'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                                      ),
                                                    ),
                                                  ),
                                                  type: v.pipe(
                                                    v.picklist([
                                                      'acceleration',
                                                      'pressure',
                                                      'temperature',
                                                      'humidity',
                                                      'gnss',
                                                    ]),
                                                    v.description(
                                                      'Type of single sensor logging configuration',
                                                    ),
                                                  ),
                                                }),
                                              ),
                                              v.minLength(0),
                                              v.maxLength(5),
                                            ),
                                            v.description(
                                              'An array of objects that holds sensor logging configurations',
                                            ),
                                          ),
                                        ),
                                        sensorLoggingEnabled: v.optional(
                                          v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'Flag that sets sensor logging on or off',
                                            ),
                                          ),
                                        ),
                                        stateVersion: v.pipe(
                                          v.pipe(v.number(), v.integer(), v.minValue(0)),
                                          v.description(
                                            'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                          ),
                                        ),
                                        syncGeofences: v.optional(
                                          v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'A boolean value that sets efficient geofencing on or off',
                                            ),
                                          ),
                                        ),
                                        wlanConfigurations: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.array(
                                                v.strictObject({
                                                  password: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.minCodePoints(8),
                                                        v.maxCodePoints(63),
                                                      ),
                                                      v.description(
                                                        "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                                      ),
                                                    ),
                                                  ),
                                                  securityMode: v.pipe(
                                                    v.picklist(['none', 'wpa2psk']),
                                                    v.description('Selected security mode'),
                                                  ),
                                                  ssid: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(32),
                                                    ),
                                                    v.description(
                                                      'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                                    ),
                                                  ),
                                                  ssidIsHidden: v.optional(
                                                    v.pipe(
                                                      v.boolean(),
                                                      v.description(
                                                        'Flag that informs if SSID is hidden',
                                                      ),
                                                    ),
                                                  ),
                                                }),
                                              ),
                                              v.minLength(0),
                                              v.maxLength(10),
                                            ),
                                            v.description(
                                              'An array of objects that holds wlan configurations',
                                            ),
                                          ),
                                        ),
                                        wlanConnectivityEnabled: v.optional(
                                          v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'A boolean value that sets wlan connectivity on or off',
                                            ),
                                          ),
                                        ),
                                      }),
                                      v.description('Contains device configuration settings.\n'),
                                    ),
                                    timestamp: v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(2),
                                        v.maxValue(4102448400000),
                                      ),
                                      v.description(
                                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('The desired shadow of the device.\n'),
                              ),
                              reported: v.pipe(
                                v.partial(
                                  v.object({
                                    payload: v.pipe(
                                      v.object({}),
                                      v.description(
                                        'A free format JSON object.\nThe maximum size is 1000B.\n',
                                      ),
                                    ),
                                    position: v.pipe(
                                      v.object({
                                        accuracy: v.pipe(
                                          v.pipe(v.number(), v.minValue(0)),
                                          v.description(
                                            "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                          ),
                                        ),
                                        alt: v.optional(
                                          v.pipe(
                                            v.number(),
                                            v.description(
                                              'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                                            ),
                                          ),
                                        ),
                                        altaccuracy: v.optional(
                                          v.pipe(
                                            v.pipe(v.number(), v.minValue(0)),
                                            v.description(
                                              "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                                            ),
                                          ),
                                        ),
                                        confidence: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(50),
                                              v.maxValue(95),
                                            ),
                                            v.description(
                                              'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                                            ),
                                          ),
                                        ),
                                        floor: v.optional(
                                          v.pipe(
                                            v.object({
                                              id: v.pipe(
                                                v.string(),
                                                v.description('The building id'),
                                              ),
                                              level: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.minValue(-999),
                                                  v.maxValue(999),
                                                ),
                                                v.description(
                                                  'The floor in the building in integer format',
                                                ),
                                              ),
                                              name: v.pipe(
                                                v.string(),
                                                v.description('The building name'),
                                              ),
                                            }),
                                            v.description(
                                              'The building where the measurements were taken',
                                            ),
                                          ),
                                        ),
                                        heading: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(0),
                                              v.maxValue(359),
                                            ),
                                            v.description(
                                              'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                                            ),
                                          ),
                                        ),
                                        lat: v.pipe(
                                          v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                                          v.description(
                                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                          ),
                                        ),
                                        lng: v.pipe(
                                          v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                                          v.description(
                                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                          ),
                                        ),
                                        satellitecount: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(1),
                                              v.maxValue(50),
                                            ),
                                            v.description(
                                              "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                                            ),
                                          ),
                                        ),
                                        speed: v.optional(
                                          v.pipe(
                                            v.pipe(v.number(), v.integer(), v.minValue(0)),
                                            v.description(
                                              'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                                            ),
                                          ),
                                        ),
                                        timestamp: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(2),
                                              v.maxValue(4102448400000),
                                            ),
                                            v.description('Timestamp of the position'),
                                          ),
                                        ),
                                        type: v.optional(
                                          v.pipe(
                                            v.string(),
                                            v.description(
                                              "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                                            ),
                                          ),
                                        ),
                                        wlancount: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(1),
                                              v.maxValue(254),
                                            ),
                                            v.description(
                                              "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                                            ),
                                          ),
                                        ),
                                      }),
                                      v.description('The device location'),
                                    ),
                                    system: v.pipe(
                                      v.partial(
                                        v.object({
                                          client: v.pipe(
                                            v.partial(
                                              v.object({
                                                accelerometerSensorRange: v.pipe(
                                                  v.pipe(
                                                    v.array(
                                                      v.pipe(
                                                        v.number(),
                                                        v.integer(),
                                                        v.minValue(-1000),
                                                        v.maxValue(1000),
                                                      ),
                                                    ),
                                                    v.maxLength(5),
                                                  ),
                                                  v.description(
                                                    'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                                  ),
                                                ),
                                                diagnosticscode: v.pipe(
                                                  v.number(),
                                                  v.description('Device diagnostics code.'),
                                                ),
                                                diskquota: v.pipe(
                                                  v.pipe(v.number(), v.minValue(0)),
                                                  v.description(
                                                    'Available disk quota in kilobytes.',
                                                  ),
                                                ),
                                                firmware: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(1),
                                                    v.maxCodePoints(150),
                                                  ),
                                                  v.description(
                                                    'Device firmware version information',
                                                  ),
                                                ),
                                                hasAccelerometerSensor: v.pipe(
                                                  v.boolean(),
                                                  v.description(
                                                    'True if a device has a sensor to measure acceleration.',
                                                  ),
                                                ),
                                                hasAttachSensor: v.pipe(
                                                  v.boolean(),
                                                  v.description(
                                                    'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                                  ),
                                                ),
                                                hasHumiditySensor: v.pipe(
                                                  v.boolean(),
                                                  v.description(
                                                    'True if a device has a sensor to measure humidity.',
                                                  ),
                                                ),
                                                hasNoBattery: v.pipe(
                                                  v.boolean(),
                                                  v.description('False if a device has a battery.'),
                                                ),
                                                hasPressureSensor: v.pipe(
                                                  v.boolean(),
                                                  v.description(
                                                    'True if a device has a sensor to measure pressure.',
                                                  ),
                                                ),
                                                hasTamperSensor: v.pipe(
                                                  v.boolean(),
                                                  v.description(
                                                    'True if a device has a sensor to detect if device is disassembled.',
                                                  ),
                                                ),
                                                hasTemperatureSensor: v.pipe(
                                                  v.boolean(),
                                                  v.description(
                                                    'True if a device has a sensor to measure temperature.',
                                                  ),
                                                ),
                                                homenetwork: v.pipe(
                                                  v.pipe(
                                                    v.array(
                                                      v.pipe(
                                                        v.partial(
                                                          v.object({
                                                            mcc: v.pipe(
                                                              v.pipe(
                                                                v.number(),
                                                                v.integer(),
                                                                v.minValue(200),
                                                                v.maxValue(999),
                                                              ),
                                                              v.description('Mobile Country Code'),
                                                            ),
                                                            mnc: v.pipe(
                                                              v.pipe(
                                                                v.number(),
                                                                v.integer(),
                                                                v.minValue(0),
                                                                v.maxValue(999),
                                                              ),
                                                              v.description('Mobile Network Code'),
                                                            ),
                                                            nid: v.pipe(
                                                              v.pipe(
                                                                v.number(),
                                                                v.integer(),
                                                                v.minValue(0),
                                                                v.maxValue(65535),
                                                              ),
                                                              v.description('Network Id, NID'),
                                                            ),
                                                            sid: v.pipe(
                                                              v.pipe(
                                                                v.number(),
                                                                v.integer(),
                                                                v.minValue(1),
                                                                v.maxValue(32767),
                                                              ),
                                                              v.description('System Id, SID'),
                                                            ),
                                                          }),
                                                        ),
                                                        v.description(
                                                          'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                                        ),
                                                      ),
                                                    ),
                                                    v.maxLength(2),
                                                  ),
                                                  v.description(
                                                    'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                                  ),
                                                ),
                                                manufacturer: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(2),
                                                    v.maxCodePoints(50),
                                                  ),
                                                  v.description(
                                                    'Manufacturer of the device (hardware)',
                                                  ),
                                                ),
                                                model: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(1),
                                                    v.maxCodePoints(50),
                                                  ),
                                                  v.description('Model of the device (hardware)'),
                                                ),
                                                modules: v.pipe(
                                                  v.pipe(
                                                    v.array(
                                                      v.pipe(
                                                        v.partial(
                                                          v.object({
                                                            firmwareVersion: v.pipe(
                                                              v.pipe(
                                                                v.string(),
                                                                v.minCodePoints(3),
                                                                v.maxCodePoints(60),
                                                              ),
                                                              v.description(
                                                                'Installed firmware version',
                                                              ),
                                                            ),
                                                            manufacturer: v.pipe(
                                                              v.pipe(
                                                                v.string(),
                                                                v.minCodePoints(2),
                                                                v.maxCodePoints(50),
                                                              ),
                                                              v.description('Manufacturer name'),
                                                            ),
                                                            model: v.pipe(
                                                              v.pipe(
                                                                v.string(),
                                                                v.minCodePoints(1),
                                                                v.maxCodePoints(50),
                                                              ),
                                                              v.description('Model or chip name'),
                                                            ),
                                                          }),
                                                        ),
                                                        v.description(
                                                          'Software information of an updateable chip.',
                                                        ),
                                                      ),
                                                    ),
                                                    v.maxLength(10),
                                                  ),
                                                  v.description(
                                                    'Software information of all updateable chips.',
                                                  ),
                                                ),
                                                name: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(3),
                                                    v.maxCodePoints(50),
                                                  ),
                                                  v.description(
                                                    'Name of the client software accessing the HERE API',
                                                  ),
                                                ),
                                                platform: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(3),
                                                    v.maxCodePoints(50),
                                                  ),
                                                  v.description(
                                                    'Software platform information of the device, for example operating system name and version.',
                                                  ),
                                                ),
                                                version: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(3),
                                                    v.maxCodePoints(60),
                                                  ),
                                                  v.description(
                                                    'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                                  ),
                                                ),
                                              }),
                                            ),
                                            v.description('Information about the client device.\n'),
                                            v.metadata({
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
                                            }),
                                          ),
                                          computed: v.pipe(
                                            v.partial(
                                              v.object({
                                                lastMovedTimestamp: v.pipe(
                                                  v.pipe(v.number(), v.integer()),
                                                  v.description(
                                                    'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                                  ),
                                                ),
                                                moving: v.pipe(
                                                  v.boolean(),
                                                  v.description(
                                                    'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                                  ),
                                                ),
                                                online: v.pipe(
                                                  v.boolean(),
                                                  v.description(
                                                    "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                                                  ),
                                                ),
                                                outlier: v.pipe(
                                                  v.object({
                                                    correctedPosition: v.optional(
                                                      v.pipe(
                                                        v.object({
                                                          accuracy: v.pipe(
                                                            v.pipe(v.number(), v.minValue(0)),
                                                            v.description(
                                                              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                                            ),
                                                          ),
                                                          lat: v.pipe(
                                                            v.pipe(
                                                              v.number(),
                                                              v.minValue(-90),
                                                              v.maxValue(90),
                                                            ),
                                                            v.description(
                                                              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                                            ),
                                                          ),
                                                          lng: v.pipe(
                                                            v.pipe(
                                                              v.number(),
                                                              v.minValue(-180),
                                                              v.maxValue(180),
                                                            ),
                                                            v.description(
                                                              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                                            ),
                                                          ),
                                                          timestamp: v.optional(
                                                            v.pipe(
                                                              v.pipe(
                                                                v.number(),
                                                                v.integer(),
                                                                v.minValue(2),
                                                                v.maxValue(4102448400000),
                                                              ),
                                                              v.description(
                                                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                                              ),
                                                            ),
                                                          ),
                                                        }),
                                                        v.description(
                                                          'HERE Tracking estimate of more correct position.',
                                                        ),
                                                      ),
                                                    ),
                                                    reason: v.pipe(
                                                      v.string(),
                                                      v.description(
                                                        'Reason why position was considered to be an outlier.',
                                                      ),
                                                    ),
                                                  }),
                                                  v.description(
                                                    'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                                  ),
                                                ),
                                              }),
                                            ),
                                            v.description(
                                              'Values computed by HERE Tracking based on other data available.',
                                            ),
                                          ),
                                          iccid: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(18),
                                              v.maxCodePoints(22),
                                            ),
                                            v.description(
                                              'SIM card integrated circuit card identifier (ICCID)',
                                            ),
                                          ),
                                          imsi: v.pipe(
                                            v.pipe(v.string(), v.regex(/^[0-9]{1,15}$/)),
                                            v.description("The IMSI of the device's SIM card.\n"),
                                            v.metadata({ examples: ['123456789012345'] }),
                                          ),
                                          mode: v.pipe(
                                            v.picklist([
                                              'unknown',
                                              'normal',
                                              'flight',
                                              'transport',
                                              'sleep',
                                            ]),
                                            v.description(
                                              "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                                            ),
                                          ),
                                          phoneNumber: v.pipe(
                                            v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
                                            v.description(
                                              'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                                            ),
                                            v.metadata({ examples: ['+491234567890'] }),
                                          ),
                                          reportedSensorData: v.pipe(
                                            v.partial(
                                              v.object({
                                                accelerationG: v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.minValue(-100),
                                                    v.maxValue(100),
                                                  ),
                                                  v.description('A g-force value of acceleration.'),
                                                ),
                                                batteryIsCharging: v.pipe(
                                                  v.boolean(),
                                                  v.description(
                                                    'True if device battery is charging.',
                                                  ),
                                                ),
                                                batteryLevel: v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(0),
                                                    v.maxValue(100),
                                                  ),
                                                  v.description(
                                                    'A value of percentage battery level.',
                                                  ),
                                                ),
                                                deviceIsAttached: v.pipe(
                                                  v.boolean(),
                                                  v.description(
                                                    'True if device is attached to an object.',
                                                  ),
                                                ),
                                                deviceIsStationary: v.pipe(
                                                  v.boolean(),
                                                  v.description(
                                                    "True if device hasn't detected movement.",
                                                  ),
                                                ),
                                                deviceIsTampered: v.pipe(
                                                  v.boolean(),
                                                  v.description('True if device is tampered.'),
                                                ),
                                                pressureHpa: v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.minValue(300),
                                                    v.maxValue(1500),
                                                  ),
                                                  v.description(
                                                    'A value of pressure in hectopascal.',
                                                  ),
                                                ),
                                                relativeHumidity: v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.minValue(0),
                                                    v.maxValue(100),
                                                  ),
                                                  v.description(
                                                    'A value of relative humidity in percent.',
                                                  ),
                                                ),
                                                temperatureC: v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.minValue(-70),
                                                    v.maxValue(100),
                                                  ),
                                                  v.description(
                                                    'A value of temperature in celcius.',
                                                  ),
                                                ),
                                                tiltDegree: v.pipe(
                                                  v.number(),
                                                  v.description('A value of tilt in degrees.'),
                                                ),
                                              }),
                                            ),
                                            v.description(
                                              'The last known device sensor data reported by the device.\n',
                                            ),
                                          ),
                                          stateVersion: v.pipe(
                                            v.pipe(v.number(), v.integer(), v.minValue(0)),
                                            v.description(
                                              'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                                      ),
                                    ),
                                    timestamp: v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(2),
                                        v.maxValue(4102448400000),
                                      ),
                                      v.description(
                                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                                ),
                              ),
                            }),
                          ),
                          v.description('The data that Shadows persists for each device.\n'),
                        ),
                        externalId: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                          v.description(
                            'Virtual device external ID, only present when the device is virtual',
                          ),
                        ),
                        statusCode: v.pipe(v.number(), v.integer()),
                        trackingId: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                          v.description(
                            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                          ),
                        ),
                      }),
                    ),
                  ),
                  v.metadata({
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
      v.partial(
        v.object({
          after: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
          ),
          appId: v.pipe(v.string(), v.minCodePoints(8)),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description(
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              ),
            ),
          ),
          v.minLength(1),
          v.maxLength(100),
        ),
        v.description('An array of trackingIds of devices'),
        v.metadata({
          examples: [
            [
              'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
              'HERE-b0146d7b-2e46-4cee-bc71-6da03ba2da85',
            ],
          ],
        }),
      ),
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
                v.pipe(
                  v.partial(
                    v.object({ message: v.pipe(v.string(), v.description('Health status')) }),
                  ),
                  v.metadata({ examples: [{ message: 'healthy' }] }),
                ),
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
                v.pipe(
                  v.partial(
                    v.object({
                      desired: v.pipe(
                        v.partial(
                          v.object({
                            payload: v.pipe(
                              v.object({}),
                              v.description(
                                'A free format JSON object.\nThe maximum size is 1000B.\n',
                              ),
                            ),
                            system: v.pipe(
                              v.object({
                                detectOutliers: v.optional(
                                  v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'A boolean value that sets outlier detection on or off',
                                    ),
                                  ),
                                ),
                                disableTracking: v.optional(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        periods: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.partial(
                                                v.object({
                                                  begin: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(2),
                                                      v.maxValue(4102448400000),
                                                    ),
                                                    v.description(
                                                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                                    ),
                                                  ),
                                                  end: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(2),
                                                      v.maxValue(4102448400000),
                                                    ),
                                                    v.description(
                                                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                                    ),
                                                  ),
                                                }),
                                              ),
                                            ),
                                            v.minLength(0),
                                            v.maxLength(1),
                                          ),
                                          v.description(
                                            'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                          ),
                                        ),
                                        position: v.pipe(
                                          v.union([
                                            v.pipe(
                                              v.literal('all'),
                                              v.description(
                                                'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                              ),
                                            ),
                                            v.pipe(
                                              v.array(
                                                v.pipe(
                                                  v.picklist([
                                                    'bt',
                                                    'country',
                                                    'gsm',
                                                    'wcdma',
                                                    'tdscdma',
                                                    'lte',
                                                    'cdma',
                                                    'wlan',
                                                    'gps',
                                                  ]),
                                                  v.description(
                                                    'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                                  ),
                                                ),
                                              ),
                                              v.minLength(1),
                                            ),
                                            v.pipe(
                                              v.literal(''),
                                              v.description(
                                                'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                              ),
                                            ),
                                          ]),
                                          v.description('Define position methods to be disabled'),
                                        ),
                                        sensors: v.pipe(
                                          v.union([
                                            v.pipe(
                                              v.literal('all'),
                                              v.description(
                                                'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                              ),
                                            ),
                                            v.pipe(
                                              v.array(
                                                v.pipe(
                                                  v.picklist([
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
                                                  ]),
                                                  v.description(
                                                    'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                                  ),
                                                ),
                                              ),
                                              v.minLength(1),
                                            ),
                                            v.pipe(
                                              v.literal(''),
                                              v.description(
                                                'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                              ),
                                            ),
                                          ]),
                                          v.description('Define sensors to be disabled'),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                                    ),
                                  ),
                                ),
                                lastModifiedGeofenceTimestamp: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(0),
                                    v.maxValue(4102448400000),
                                  ),
                                  v.description(
                                    "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                                  ),
                                ),
                                rate: v.optional(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        distanceM: v.pipe(
                                          v.pipe(v.number(), v.minValue(0)),
                                          v.description(
                                            'Send an update if the device has moved farther than the specified distance in meters',
                                          ),
                                        ),
                                        sampleMs: v.pipe(
                                          v.pipe(v.number(), v.minValue(0)),
                                          v.description(
                                            'The rate at which to sample signals in milliseconds',
                                          ),
                                        ),
                                        sendMs: v.pipe(
                                          v.pipe(v.number(), v.minValue(0)),
                                          v.description(
                                            'The rate at which to send sample results in milliseconds',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'This can be used to specify the rates at which the device performs certain tasks.',
                                    ),
                                  ),
                                ),
                                sensorAlarmConfig: v.optional(
                                  v.pipe(
                                    v.object({
                                      alertAccelerationGMax: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'An upper threshold value for acceleration in g-forces.',
                                          ),
                                        ),
                                      ),
                                      alertAccelerationGMin: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'A lower threshold value for acceleration in g-forces.',
                                          ),
                                        ),
                                      ),
                                      alertBatteryLevelPMax: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'An upper threshold value for battery level percentage.',
                                          ),
                                        ),
                                      ),
                                      alertBatteryLevelPMin: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'A lower threshold value for battery level percentage.',
                                          ),
                                        ),
                                      ),
                                      alertPressureHpaMax: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'An upper threshold value for pressure in hectopascals.',
                                          ),
                                        ),
                                      ),
                                      alertPressureHpaMin: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'A lower threshold value for pressure in hectopascals.',
                                          ),
                                        ),
                                      ),
                                      alertRelativeHumidityMax: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'An upper threshold value for relative humidity percentage.',
                                          ),
                                        ),
                                      ),
                                      alertRelativeHumidityMin: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'A lower threshold value for relative humidity percentage.',
                                          ),
                                        ),
                                      ),
                                      alertTemperatureCMax: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'An upper threshold value for temperature in degrees Celsius.',
                                          ),
                                        ),
                                      ),
                                      alertTemperatureCMin: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'A lower threshold value for temperature in degrees Celsius.',
                                          ),
                                        ),
                                      ),
                                      alertTiltDegreeMax: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'An upper threshold value for tilt in degrees.',
                                          ),
                                        ),
                                      ),
                                      alertTiltDegreeMin: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'A lower threshold value for tilt in degrees.',
                                          ),
                                        ),
                                      ),
                                      isAttachAlertEnabled: v.pipe(
                                        v.optional(v.boolean(), false),
                                        v.description(
                                          'True if attach sensor alert in device is enabled.',
                                        ),
                                      ),
                                      isTamperAlertEnabled: v.pipe(
                                        v.optional(v.boolean(), false),
                                        v.description(
                                          'True if tamper sensor alert in device is enabled.',
                                        ),
                                      ),
                                    }),
                                    v.description('The device sensors alarm configuration.\n'),
                                  ),
                                ),
                                sensorLoggingConfigurations: v.optional(
                                  v.pipe(
                                    v.pipe(
                                      v.array(
                                        v.strictObject({
                                          samplingFrequency: v.optional(
                                            v.pipe(
                                              v.pipe(v.number(), v.minValue(1)),
                                              v.description(
                                                'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                              ),
                                            ),
                                          ),
                                          type: v.pipe(
                                            v.picklist([
                                              'acceleration',
                                              'pressure',
                                              'temperature',
                                              'humidity',
                                              'gnss',
                                            ]),
                                            v.description(
                                              'Type of single sensor logging configuration',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.minLength(0),
                                      v.maxLength(5),
                                    ),
                                    v.description(
                                      'An array of objects that holds sensor logging configurations',
                                    ),
                                  ),
                                ),
                                sensorLoggingEnabled: v.optional(
                                  v.pipe(
                                    v.boolean(),
                                    v.description('Flag that sets sensor logging on or off'),
                                  ),
                                ),
                                stateVersion: v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                                  v.description(
                                    'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                  ),
                                ),
                                syncGeofences: v.optional(
                                  v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'A boolean value that sets efficient geofencing on or off',
                                    ),
                                  ),
                                ),
                                wlanConfigurations: v.optional(
                                  v.pipe(
                                    v.pipe(
                                      v.array(
                                        v.strictObject({
                                          password: v.optional(
                                            v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.minCodePoints(8),
                                                v.maxCodePoints(63),
                                              ),
                                              v.description(
                                                "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                              ),
                                            ),
                                          ),
                                          securityMode: v.pipe(
                                            v.picklist(['none', 'wpa2psk']),
                                            v.description('Selected security mode'),
                                          ),
                                          ssid: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(1),
                                              v.maxCodePoints(32),
                                            ),
                                            v.description(
                                              'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                            ),
                                          ),
                                          ssidIsHidden: v.optional(
                                            v.pipe(
                                              v.boolean(),
                                              v.description('Flag that informs if SSID is hidden'),
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.minLength(0),
                                      v.maxLength(10),
                                    ),
                                    v.description(
                                      'An array of objects that holds wlan configurations',
                                    ),
                                  ),
                                ),
                                wlanConnectivityEnabled: v.optional(
                                  v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'A boolean value that sets wlan connectivity on or off',
                                    ),
                                  ),
                                ),
                              }),
                              v.description('Contains device configuration settings.\n'),
                            ),
                            timestamp: v.pipe(
                              v.pipe(
                                v.number(),
                                v.integer(),
                                v.minValue(2),
                                v.maxValue(4102448400000),
                              ),
                              v.description(
                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                              ),
                            ),
                          }),
                        ),
                        v.description('The desired shadow of the device.\n'),
                      ),
                      reported: v.pipe(
                        v.partial(
                          v.object({
                            payload: v.pipe(
                              v.object({}),
                              v.description(
                                'A free format JSON object.\nThe maximum size is 1000B.\n',
                              ),
                            ),
                            position: v.pipe(
                              v.object({
                                accuracy: v.pipe(
                                  v.pipe(v.number(), v.minValue(0)),
                                  v.description(
                                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                  ),
                                ),
                                alt: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description(
                                      'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                                    ),
                                  ),
                                ),
                                altaccuracy: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.minValue(0)),
                                    v.description(
                                      "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                                    ),
                                  ),
                                ),
                                confidence: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(95)),
                                    v.description(
                                      'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                                    ),
                                  ),
                                ),
                                floor: v.optional(
                                  v.pipe(
                                    v.object({
                                      id: v.pipe(v.string(), v.description('The building id')),
                                      level: v.pipe(
                                        v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                                        v.description(
                                          'The floor in the building in integer format',
                                        ),
                                      ),
                                      name: v.pipe(v.string(), v.description('The building name')),
                                    }),
                                    v.description('The building where the measurements were taken'),
                                  ),
                                ),
                                heading: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(359)),
                                    v.description(
                                      'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                                    ),
                                  ),
                                ),
                                lat: v.pipe(
                                  v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                                  v.description(
                                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                  ),
                                ),
                                lng: v.pipe(
                                  v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                                  v.description(
                                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                  ),
                                ),
                                satellitecount: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
                                    v.description(
                                      "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                                    ),
                                  ),
                                ),
                                speed: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.integer(), v.minValue(0)),
                                    v.description(
                                      'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                                    ),
                                  ),
                                ),
                                timestamp: v.optional(
                                  v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(2),
                                      v.maxValue(4102448400000),
                                    ),
                                    v.description('Timestamp of the position'),
                                  ),
                                ),
                                type: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description(
                                      "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                                    ),
                                  ),
                                ),
                                wlancount: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(254)),
                                    v.description(
                                      "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                                    ),
                                  ),
                                ),
                              }),
                              v.description('The device location'),
                            ),
                            system: v.pipe(
                              v.partial(
                                v.object({
                                  client: v.pipe(
                                    v.partial(
                                      v.object({
                                        accelerometerSensorRange: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(-1000),
                                                v.maxValue(1000),
                                              ),
                                            ),
                                            v.maxLength(5),
                                          ),
                                          v.description(
                                            'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                          ),
                                        ),
                                        diagnosticscode: v.pipe(
                                          v.number(),
                                          v.description('Device diagnostics code.'),
                                        ),
                                        diskquota: v.pipe(
                                          v.pipe(v.number(), v.minValue(0)),
                                          v.description('Available disk quota in kilobytes.'),
                                        ),
                                        firmware: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(1),
                                            v.maxCodePoints(150),
                                          ),
                                          v.description('Device firmware version information'),
                                        ),
                                        hasAccelerometerSensor: v.pipe(
                                          v.boolean(),
                                          v.description(
                                            'True if a device has a sensor to measure acceleration.',
                                          ),
                                        ),
                                        hasAttachSensor: v.pipe(
                                          v.boolean(),
                                          v.description(
                                            'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                          ),
                                        ),
                                        hasHumiditySensor: v.pipe(
                                          v.boolean(),
                                          v.description(
                                            'True if a device has a sensor to measure humidity.',
                                          ),
                                        ),
                                        hasNoBattery: v.pipe(
                                          v.boolean(),
                                          v.description('False if a device has a battery.'),
                                        ),
                                        hasPressureSensor: v.pipe(
                                          v.boolean(),
                                          v.description(
                                            'True if a device has a sensor to measure pressure.',
                                          ),
                                        ),
                                        hasTamperSensor: v.pipe(
                                          v.boolean(),
                                          v.description(
                                            'True if a device has a sensor to detect if device is disassembled.',
                                          ),
                                        ),
                                        hasTemperatureSensor: v.pipe(
                                          v.boolean(),
                                          v.description(
                                            'True if a device has a sensor to measure temperature.',
                                          ),
                                        ),
                                        homenetwork: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.partial(
                                                  v.object({
                                                    mcc: v.pipe(
                                                      v.pipe(
                                                        v.number(),
                                                        v.integer(),
                                                        v.minValue(200),
                                                        v.maxValue(999),
                                                      ),
                                                      v.description('Mobile Country Code'),
                                                    ),
                                                    mnc: v.pipe(
                                                      v.pipe(
                                                        v.number(),
                                                        v.integer(),
                                                        v.minValue(0),
                                                        v.maxValue(999),
                                                      ),
                                                      v.description('Mobile Network Code'),
                                                    ),
                                                    nid: v.pipe(
                                                      v.pipe(
                                                        v.number(),
                                                        v.integer(),
                                                        v.minValue(0),
                                                        v.maxValue(65535),
                                                      ),
                                                      v.description('Network Id, NID'),
                                                    ),
                                                    sid: v.pipe(
                                                      v.pipe(
                                                        v.number(),
                                                        v.integer(),
                                                        v.minValue(1),
                                                        v.maxValue(32767),
                                                      ),
                                                      v.description('System Id, SID'),
                                                    ),
                                                  }),
                                                ),
                                                v.description(
                                                  'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                                ),
                                              ),
                                            ),
                                            v.maxLength(2),
                                          ),
                                          v.description(
                                            'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                          ),
                                        ),
                                        manufacturer: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(2),
                                            v.maxCodePoints(50),
                                          ),
                                          v.description('Manufacturer of the device (hardware)'),
                                        ),
                                        model: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(1),
                                            v.maxCodePoints(50),
                                          ),
                                          v.description('Model of the device (hardware)'),
                                        ),
                                        modules: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.partial(
                                                  v.object({
                                                    firmwareVersion: v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.minCodePoints(3),
                                                        v.maxCodePoints(60),
                                                      ),
                                                      v.description('Installed firmware version'),
                                                    ),
                                                    manufacturer: v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.minCodePoints(2),
                                                        v.maxCodePoints(50),
                                                      ),
                                                      v.description('Manufacturer name'),
                                                    ),
                                                    model: v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.minCodePoints(1),
                                                        v.maxCodePoints(50),
                                                      ),
                                                      v.description('Model or chip name'),
                                                    ),
                                                  }),
                                                ),
                                                v.description(
                                                  'Software information of an updateable chip.',
                                                ),
                                              ),
                                            ),
                                            v.maxLength(10),
                                          ),
                                          v.description(
                                            'Software information of all updateable chips.',
                                          ),
                                        ),
                                        name: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(3),
                                            v.maxCodePoints(50),
                                          ),
                                          v.description(
                                            'Name of the client software accessing the HERE API',
                                          ),
                                        ),
                                        platform: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(3),
                                            v.maxCodePoints(50),
                                          ),
                                          v.description(
                                            'Software platform information of the device, for example operating system name and version.',
                                          ),
                                        ),
                                        version: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(3),
                                            v.maxCodePoints(60),
                                          ),
                                          v.description(
                                            'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('Information about the client device.\n'),
                                    v.metadata({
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
                                    }),
                                  ),
                                  computed: v.pipe(
                                    v.partial(
                                      v.object({
                                        lastMovedTimestamp: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description(
                                            'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                          ),
                                        ),
                                        moving: v.pipe(
                                          v.boolean(),
                                          v.description(
                                            'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                          ),
                                        ),
                                        online: v.pipe(
                                          v.boolean(),
                                          v.description(
                                            "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                                          ),
                                        ),
                                        outlier: v.pipe(
                                          v.object({
                                            correctedPosition: v.optional(
                                              v.pipe(
                                                v.object({
                                                  accuracy: v.pipe(
                                                    v.pipe(v.number(), v.minValue(0)),
                                                    v.description(
                                                      "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                                    ),
                                                  ),
                                                  lat: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.minValue(-90),
                                                      v.maxValue(90),
                                                    ),
                                                    v.description(
                                                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                                    ),
                                                  ),
                                                  lng: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.minValue(-180),
                                                      v.maxValue(180),
                                                    ),
                                                    v.description(
                                                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                                    ),
                                                  ),
                                                  timestamp: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.number(),
                                                        v.integer(),
                                                        v.minValue(2),
                                                        v.maxValue(4102448400000),
                                                      ),
                                                      v.description(
                                                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                                      ),
                                                    ),
                                                  ),
                                                }),
                                                v.description(
                                                  'HERE Tracking estimate of more correct position.',
                                                ),
                                              ),
                                            ),
                                            reason: v.pipe(
                                              v.string(),
                                              v.description(
                                                'Reason why position was considered to be an outlier.',
                                              ),
                                            ),
                                          }),
                                          v.description(
                                            'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'Values computed by HERE Tracking based on other data available.',
                                    ),
                                  ),
                                  iccid: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(18), v.maxCodePoints(22)),
                                    v.description(
                                      'SIM card integrated circuit card identifier (ICCID)',
                                    ),
                                  ),
                                  imsi: v.pipe(
                                    v.pipe(v.string(), v.regex(/^[0-9]{1,15}$/)),
                                    v.description("The IMSI of the device's SIM card.\n"),
                                    v.metadata({ examples: ['123456789012345'] }),
                                  ),
                                  mode: v.pipe(
                                    v.picklist([
                                      'unknown',
                                      'normal',
                                      'flight',
                                      'transport',
                                      'sleep',
                                    ]),
                                    v.description(
                                      "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                                    ),
                                  ),
                                  phoneNumber: v.pipe(
                                    v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
                                    v.description(
                                      'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                                    ),
                                    v.metadata({ examples: ['+491234567890'] }),
                                  ),
                                  reportedSensorData: v.pipe(
                                    v.partial(
                                      v.object({
                                        accelerationG: v.pipe(
                                          v.pipe(v.number(), v.minValue(-100), v.maxValue(100)),
                                          v.description('A g-force value of acceleration.'),
                                        ),
                                        batteryIsCharging: v.pipe(
                                          v.boolean(),
                                          v.description('True if device battery is charging.'),
                                        ),
                                        batteryLevel: v.pipe(
                                          v.pipe(
                                            v.number(),
                                            v.integer(),
                                            v.minValue(0),
                                            v.maxValue(100),
                                          ),
                                          v.description('A value of percentage battery level.'),
                                        ),
                                        deviceIsAttached: v.pipe(
                                          v.boolean(),
                                          v.description('True if device is attached to an object.'),
                                        ),
                                        deviceIsStationary: v.pipe(
                                          v.boolean(),
                                          v.description("True if device hasn't detected movement."),
                                        ),
                                        deviceIsTampered: v.pipe(
                                          v.boolean(),
                                          v.description('True if device is tampered.'),
                                        ),
                                        pressureHpa: v.pipe(
                                          v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
                                          v.description('A value of pressure in hectopascal.'),
                                        ),
                                        relativeHumidity: v.pipe(
                                          v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                                          v.description('A value of relative humidity in percent.'),
                                        ),
                                        temperatureC: v.pipe(
                                          v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
                                          v.description('A value of temperature in celcius.'),
                                        ),
                                        tiltDegree: v.pipe(
                                          v.number(),
                                          v.description('A value of tilt in degrees.'),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'The last known device sensor data reported by the device.\n',
                                    ),
                                  ),
                                  stateVersion: v.pipe(
                                    v.pipe(v.number(), v.integer(), v.minValue(0)),
                                    v.description(
                                      'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                              ),
                            ),
                            timestamp: v.pipe(
                              v.pipe(
                                v.number(),
                                v.integer(),
                                v.minValue(2),
                                v.maxValue(4102448400000),
                              ),
                              v.description(
                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                        ),
                      ),
                    }),
                  ),
                  v.description('The data that Shadows persists for each device.\n'),
                ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.pipe(
                  v.object({
                    code: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('An HTTP status code'),
                    ),
                    details: v.optional(
                      v.pipe(
                        v.any(),
                        v.description(
                          'An optional object containing more information about the error',
                        ),
                      ),
                    ),
                    error: v.pipe(v.string(), v.description('An HTTP error description')),
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('An error ID that allows you to trace the error details'),
                    ),
                    message: v.optional(
                      v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                    ),
                  }),
                  v.metadata({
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
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ appId: v.pipe(v.string(), v.minCodePoints(8)) }))),
    validator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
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
                v.pipe(
                  v.partial(
                    v.object({
                      desired: v.pipe(
                        v.partial(
                          v.object({
                            payload: v.pipe(
                              v.object({}),
                              v.description(
                                'A free format JSON object.\nThe maximum size is 1000B.\n',
                              ),
                            ),
                            system: v.pipe(
                              v.object({
                                detectOutliers: v.optional(
                                  v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'A boolean value that sets outlier detection on or off',
                                    ),
                                  ),
                                ),
                                disableTracking: v.optional(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        periods: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.partial(
                                                v.object({
                                                  begin: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(2),
                                                      v.maxValue(4102448400000),
                                                    ),
                                                    v.description(
                                                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                                    ),
                                                  ),
                                                  end: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(2),
                                                      v.maxValue(4102448400000),
                                                    ),
                                                    v.description(
                                                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                                    ),
                                                  ),
                                                }),
                                              ),
                                            ),
                                            v.minLength(0),
                                            v.maxLength(1),
                                          ),
                                          v.description(
                                            'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                          ),
                                        ),
                                        position: v.pipe(
                                          v.union([
                                            v.pipe(
                                              v.literal('all'),
                                              v.description(
                                                'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                              ),
                                            ),
                                            v.pipe(
                                              v.array(
                                                v.pipe(
                                                  v.picklist([
                                                    'bt',
                                                    'country',
                                                    'gsm',
                                                    'wcdma',
                                                    'tdscdma',
                                                    'lte',
                                                    'cdma',
                                                    'wlan',
                                                    'gps',
                                                  ]),
                                                  v.description(
                                                    'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                                  ),
                                                ),
                                              ),
                                              v.minLength(1),
                                            ),
                                            v.pipe(
                                              v.literal(''),
                                              v.description(
                                                'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                              ),
                                            ),
                                          ]),
                                          v.description('Define position methods to be disabled'),
                                        ),
                                        sensors: v.pipe(
                                          v.union([
                                            v.pipe(
                                              v.literal('all'),
                                              v.description(
                                                'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                              ),
                                            ),
                                            v.pipe(
                                              v.array(
                                                v.pipe(
                                                  v.picklist([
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
                                                  ]),
                                                  v.description(
                                                    'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                                  ),
                                                ),
                                              ),
                                              v.minLength(1),
                                            ),
                                            v.pipe(
                                              v.literal(''),
                                              v.description(
                                                'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                              ),
                                            ),
                                          ]),
                                          v.description('Define sensors to be disabled'),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                                    ),
                                  ),
                                ),
                                lastModifiedGeofenceTimestamp: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(0),
                                    v.maxValue(4102448400000),
                                  ),
                                  v.description(
                                    "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                                  ),
                                ),
                                rate: v.optional(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        distanceM: v.pipe(
                                          v.pipe(v.number(), v.minValue(0)),
                                          v.description(
                                            'Send an update if the device has moved farther than the specified distance in meters',
                                          ),
                                        ),
                                        sampleMs: v.pipe(
                                          v.pipe(v.number(), v.minValue(0)),
                                          v.description(
                                            'The rate at which to sample signals in milliseconds',
                                          ),
                                        ),
                                        sendMs: v.pipe(
                                          v.pipe(v.number(), v.minValue(0)),
                                          v.description(
                                            'The rate at which to send sample results in milliseconds',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'This can be used to specify the rates at which the device performs certain tasks.',
                                    ),
                                  ),
                                ),
                                sensorAlarmConfig: v.optional(
                                  v.pipe(
                                    v.object({
                                      alertAccelerationGMax: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'An upper threshold value for acceleration in g-forces.',
                                          ),
                                        ),
                                      ),
                                      alertAccelerationGMin: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'A lower threshold value for acceleration in g-forces.',
                                          ),
                                        ),
                                      ),
                                      alertBatteryLevelPMax: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'An upper threshold value for battery level percentage.',
                                          ),
                                        ),
                                      ),
                                      alertBatteryLevelPMin: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'A lower threshold value for battery level percentage.',
                                          ),
                                        ),
                                      ),
                                      alertPressureHpaMax: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'An upper threshold value for pressure in hectopascals.',
                                          ),
                                        ),
                                      ),
                                      alertPressureHpaMin: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'A lower threshold value for pressure in hectopascals.',
                                          ),
                                        ),
                                      ),
                                      alertRelativeHumidityMax: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'An upper threshold value for relative humidity percentage.',
                                          ),
                                        ),
                                      ),
                                      alertRelativeHumidityMin: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'A lower threshold value for relative humidity percentage.',
                                          ),
                                        ),
                                      ),
                                      alertTemperatureCMax: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'An upper threshold value for temperature in degrees Celsius.',
                                          ),
                                        ),
                                      ),
                                      alertTemperatureCMin: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'A lower threshold value for temperature in degrees Celsius.',
                                          ),
                                        ),
                                      ),
                                      alertTiltDegreeMax: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'An upper threshold value for tilt in degrees.',
                                          ),
                                        ),
                                      ),
                                      alertTiltDegreeMin: v.optional(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'A lower threshold value for tilt in degrees.',
                                          ),
                                        ),
                                      ),
                                      isAttachAlertEnabled: v.pipe(
                                        v.optional(v.boolean(), false),
                                        v.description(
                                          'True if attach sensor alert in device is enabled.',
                                        ),
                                      ),
                                      isTamperAlertEnabled: v.pipe(
                                        v.optional(v.boolean(), false),
                                        v.description(
                                          'True if tamper sensor alert in device is enabled.',
                                        ),
                                      ),
                                    }),
                                    v.description('The device sensors alarm configuration.\n'),
                                  ),
                                ),
                                sensorLoggingConfigurations: v.optional(
                                  v.pipe(
                                    v.pipe(
                                      v.array(
                                        v.strictObject({
                                          samplingFrequency: v.optional(
                                            v.pipe(
                                              v.pipe(v.number(), v.minValue(1)),
                                              v.description(
                                                'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                              ),
                                            ),
                                          ),
                                          type: v.pipe(
                                            v.picklist([
                                              'acceleration',
                                              'pressure',
                                              'temperature',
                                              'humidity',
                                              'gnss',
                                            ]),
                                            v.description(
                                              'Type of single sensor logging configuration',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.minLength(0),
                                      v.maxLength(5),
                                    ),
                                    v.description(
                                      'An array of objects that holds sensor logging configurations',
                                    ),
                                  ),
                                ),
                                sensorLoggingEnabled: v.optional(
                                  v.pipe(
                                    v.boolean(),
                                    v.description('Flag that sets sensor logging on or off'),
                                  ),
                                ),
                                stateVersion: v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                                  v.description(
                                    'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                  ),
                                ),
                                syncGeofences: v.optional(
                                  v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'A boolean value that sets efficient geofencing on or off',
                                    ),
                                  ),
                                ),
                                wlanConfigurations: v.optional(
                                  v.pipe(
                                    v.pipe(
                                      v.array(
                                        v.strictObject({
                                          password: v.optional(
                                            v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.minCodePoints(8),
                                                v.maxCodePoints(63),
                                              ),
                                              v.description(
                                                "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                              ),
                                            ),
                                          ),
                                          securityMode: v.pipe(
                                            v.picklist(['none', 'wpa2psk']),
                                            v.description('Selected security mode'),
                                          ),
                                          ssid: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(1),
                                              v.maxCodePoints(32),
                                            ),
                                            v.description(
                                              'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                            ),
                                          ),
                                          ssidIsHidden: v.optional(
                                            v.pipe(
                                              v.boolean(),
                                              v.description('Flag that informs if SSID is hidden'),
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.minLength(0),
                                      v.maxLength(10),
                                    ),
                                    v.description(
                                      'An array of objects that holds wlan configurations',
                                    ),
                                  ),
                                ),
                                wlanConnectivityEnabled: v.optional(
                                  v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'A boolean value that sets wlan connectivity on or off',
                                    ),
                                  ),
                                ),
                              }),
                              v.description('Contains device configuration settings.\n'),
                            ),
                            timestamp: v.pipe(
                              v.pipe(
                                v.number(),
                                v.integer(),
                                v.minValue(2),
                                v.maxValue(4102448400000),
                              ),
                              v.description(
                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                              ),
                            ),
                          }),
                        ),
                        v.description('The desired shadow of the device.\n'),
                      ),
                      reported: v.pipe(
                        v.partial(
                          v.object({
                            payload: v.pipe(
                              v.object({}),
                              v.description(
                                'A free format JSON object.\nThe maximum size is 1000B.\n',
                              ),
                            ),
                            position: v.pipe(
                              v.object({
                                accuracy: v.pipe(
                                  v.pipe(v.number(), v.minValue(0)),
                                  v.description(
                                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                  ),
                                ),
                                alt: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description(
                                      'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                                    ),
                                  ),
                                ),
                                altaccuracy: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.minValue(0)),
                                    v.description(
                                      "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                                    ),
                                  ),
                                ),
                                confidence: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(95)),
                                    v.description(
                                      'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                                    ),
                                  ),
                                ),
                                floor: v.optional(
                                  v.pipe(
                                    v.object({
                                      id: v.pipe(v.string(), v.description('The building id')),
                                      level: v.pipe(
                                        v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                                        v.description(
                                          'The floor in the building in integer format',
                                        ),
                                      ),
                                      name: v.pipe(v.string(), v.description('The building name')),
                                    }),
                                    v.description('The building where the measurements were taken'),
                                  ),
                                ),
                                heading: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(359)),
                                    v.description(
                                      'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                                    ),
                                  ),
                                ),
                                lat: v.pipe(
                                  v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                                  v.description(
                                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                  ),
                                ),
                                lng: v.pipe(
                                  v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                                  v.description(
                                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                  ),
                                ),
                                satellitecount: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
                                    v.description(
                                      "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                                    ),
                                  ),
                                ),
                                speed: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.integer(), v.minValue(0)),
                                    v.description(
                                      'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                                    ),
                                  ),
                                ),
                                timestamp: v.optional(
                                  v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(2),
                                      v.maxValue(4102448400000),
                                    ),
                                    v.description('Timestamp of the position'),
                                  ),
                                ),
                                type: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description(
                                      "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                                    ),
                                  ),
                                ),
                                wlancount: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(254)),
                                    v.description(
                                      "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                                    ),
                                  ),
                                ),
                              }),
                              v.description('The device location'),
                            ),
                            system: v.pipe(
                              v.partial(
                                v.object({
                                  client: v.pipe(
                                    v.partial(
                                      v.object({
                                        accelerometerSensorRange: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(-1000),
                                                v.maxValue(1000),
                                              ),
                                            ),
                                            v.maxLength(5),
                                          ),
                                          v.description(
                                            'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                          ),
                                        ),
                                        diagnosticscode: v.pipe(
                                          v.number(),
                                          v.description('Device diagnostics code.'),
                                        ),
                                        diskquota: v.pipe(
                                          v.pipe(v.number(), v.minValue(0)),
                                          v.description('Available disk quota in kilobytes.'),
                                        ),
                                        firmware: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(1),
                                            v.maxCodePoints(150),
                                          ),
                                          v.description('Device firmware version information'),
                                        ),
                                        hasAccelerometerSensor: v.pipe(
                                          v.boolean(),
                                          v.description(
                                            'True if a device has a sensor to measure acceleration.',
                                          ),
                                        ),
                                        hasAttachSensor: v.pipe(
                                          v.boolean(),
                                          v.description(
                                            'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                          ),
                                        ),
                                        hasHumiditySensor: v.pipe(
                                          v.boolean(),
                                          v.description(
                                            'True if a device has a sensor to measure humidity.',
                                          ),
                                        ),
                                        hasNoBattery: v.pipe(
                                          v.boolean(),
                                          v.description('False if a device has a battery.'),
                                        ),
                                        hasPressureSensor: v.pipe(
                                          v.boolean(),
                                          v.description(
                                            'True if a device has a sensor to measure pressure.',
                                          ),
                                        ),
                                        hasTamperSensor: v.pipe(
                                          v.boolean(),
                                          v.description(
                                            'True if a device has a sensor to detect if device is disassembled.',
                                          ),
                                        ),
                                        hasTemperatureSensor: v.pipe(
                                          v.boolean(),
                                          v.description(
                                            'True if a device has a sensor to measure temperature.',
                                          ),
                                        ),
                                        homenetwork: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.partial(
                                                  v.object({
                                                    mcc: v.pipe(
                                                      v.pipe(
                                                        v.number(),
                                                        v.integer(),
                                                        v.minValue(200),
                                                        v.maxValue(999),
                                                      ),
                                                      v.description('Mobile Country Code'),
                                                    ),
                                                    mnc: v.pipe(
                                                      v.pipe(
                                                        v.number(),
                                                        v.integer(),
                                                        v.minValue(0),
                                                        v.maxValue(999),
                                                      ),
                                                      v.description('Mobile Network Code'),
                                                    ),
                                                    nid: v.pipe(
                                                      v.pipe(
                                                        v.number(),
                                                        v.integer(),
                                                        v.minValue(0),
                                                        v.maxValue(65535),
                                                      ),
                                                      v.description('Network Id, NID'),
                                                    ),
                                                    sid: v.pipe(
                                                      v.pipe(
                                                        v.number(),
                                                        v.integer(),
                                                        v.minValue(1),
                                                        v.maxValue(32767),
                                                      ),
                                                      v.description('System Id, SID'),
                                                    ),
                                                  }),
                                                ),
                                                v.description(
                                                  'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                                ),
                                              ),
                                            ),
                                            v.maxLength(2),
                                          ),
                                          v.description(
                                            'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                          ),
                                        ),
                                        manufacturer: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(2),
                                            v.maxCodePoints(50),
                                          ),
                                          v.description('Manufacturer of the device (hardware)'),
                                        ),
                                        model: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(1),
                                            v.maxCodePoints(50),
                                          ),
                                          v.description('Model of the device (hardware)'),
                                        ),
                                        modules: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.partial(
                                                  v.object({
                                                    firmwareVersion: v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.minCodePoints(3),
                                                        v.maxCodePoints(60),
                                                      ),
                                                      v.description('Installed firmware version'),
                                                    ),
                                                    manufacturer: v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.minCodePoints(2),
                                                        v.maxCodePoints(50),
                                                      ),
                                                      v.description('Manufacturer name'),
                                                    ),
                                                    model: v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.minCodePoints(1),
                                                        v.maxCodePoints(50),
                                                      ),
                                                      v.description('Model or chip name'),
                                                    ),
                                                  }),
                                                ),
                                                v.description(
                                                  'Software information of an updateable chip.',
                                                ),
                                              ),
                                            ),
                                            v.maxLength(10),
                                          ),
                                          v.description(
                                            'Software information of all updateable chips.',
                                          ),
                                        ),
                                        name: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(3),
                                            v.maxCodePoints(50),
                                          ),
                                          v.description(
                                            'Name of the client software accessing the HERE API',
                                          ),
                                        ),
                                        platform: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(3),
                                            v.maxCodePoints(50),
                                          ),
                                          v.description(
                                            'Software platform information of the device, for example operating system name and version.',
                                          ),
                                        ),
                                        version: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(3),
                                            v.maxCodePoints(60),
                                          ),
                                          v.description(
                                            'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('Information about the client device.\n'),
                                    v.metadata({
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
                                    }),
                                  ),
                                  computed: v.pipe(
                                    v.partial(
                                      v.object({
                                        lastMovedTimestamp: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description(
                                            'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                          ),
                                        ),
                                        moving: v.pipe(
                                          v.boolean(),
                                          v.description(
                                            'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                          ),
                                        ),
                                        online: v.pipe(
                                          v.boolean(),
                                          v.description(
                                            "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                                          ),
                                        ),
                                        outlier: v.pipe(
                                          v.object({
                                            correctedPosition: v.optional(
                                              v.pipe(
                                                v.object({
                                                  accuracy: v.pipe(
                                                    v.pipe(v.number(), v.minValue(0)),
                                                    v.description(
                                                      "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                                    ),
                                                  ),
                                                  lat: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.minValue(-90),
                                                      v.maxValue(90),
                                                    ),
                                                    v.description(
                                                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                                    ),
                                                  ),
                                                  lng: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.minValue(-180),
                                                      v.maxValue(180),
                                                    ),
                                                    v.description(
                                                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                                    ),
                                                  ),
                                                  timestamp: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.number(),
                                                        v.integer(),
                                                        v.minValue(2),
                                                        v.maxValue(4102448400000),
                                                      ),
                                                      v.description(
                                                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                                      ),
                                                    ),
                                                  ),
                                                }),
                                                v.description(
                                                  'HERE Tracking estimate of more correct position.',
                                                ),
                                              ),
                                            ),
                                            reason: v.pipe(
                                              v.string(),
                                              v.description(
                                                'Reason why position was considered to be an outlier.',
                                              ),
                                            ),
                                          }),
                                          v.description(
                                            'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'Values computed by HERE Tracking based on other data available.',
                                    ),
                                  ),
                                  iccid: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(18), v.maxCodePoints(22)),
                                    v.description(
                                      'SIM card integrated circuit card identifier (ICCID)',
                                    ),
                                  ),
                                  imsi: v.pipe(
                                    v.pipe(v.string(), v.regex(/^[0-9]{1,15}$/)),
                                    v.description("The IMSI of the device's SIM card.\n"),
                                    v.metadata({ examples: ['123456789012345'] }),
                                  ),
                                  mode: v.pipe(
                                    v.picklist([
                                      'unknown',
                                      'normal',
                                      'flight',
                                      'transport',
                                      'sleep',
                                    ]),
                                    v.description(
                                      "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                                    ),
                                  ),
                                  phoneNumber: v.pipe(
                                    v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
                                    v.description(
                                      'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                                    ),
                                    v.metadata({ examples: ['+491234567890'] }),
                                  ),
                                  reportedSensorData: v.pipe(
                                    v.partial(
                                      v.object({
                                        accelerationG: v.pipe(
                                          v.pipe(v.number(), v.minValue(-100), v.maxValue(100)),
                                          v.description('A g-force value of acceleration.'),
                                        ),
                                        batteryIsCharging: v.pipe(
                                          v.boolean(),
                                          v.description('True if device battery is charging.'),
                                        ),
                                        batteryLevel: v.pipe(
                                          v.pipe(
                                            v.number(),
                                            v.integer(),
                                            v.minValue(0),
                                            v.maxValue(100),
                                          ),
                                          v.description('A value of percentage battery level.'),
                                        ),
                                        deviceIsAttached: v.pipe(
                                          v.boolean(),
                                          v.description('True if device is attached to an object.'),
                                        ),
                                        deviceIsStationary: v.pipe(
                                          v.boolean(),
                                          v.description("True if device hasn't detected movement."),
                                        ),
                                        deviceIsTampered: v.pipe(
                                          v.boolean(),
                                          v.description('True if device is tampered.'),
                                        ),
                                        pressureHpa: v.pipe(
                                          v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
                                          v.description('A value of pressure in hectopascal.'),
                                        ),
                                        relativeHumidity: v.pipe(
                                          v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                                          v.description('A value of relative humidity in percent.'),
                                        ),
                                        temperatureC: v.pipe(
                                          v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
                                          v.description('A value of temperature in celcius.'),
                                        ),
                                        tiltDegree: v.pipe(
                                          v.number(),
                                          v.description('A value of tilt in degrees.'),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'The last known device sensor data reported by the device.\n',
                                    ),
                                  ),
                                  stateVersion: v.pipe(
                                    v.pipe(v.number(), v.integer(), v.minValue(0)),
                                    v.description(
                                      'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                              ),
                            ),
                            timestamp: v.pipe(
                              v.pipe(
                                v.number(),
                                v.integer(),
                                v.minValue(2),
                                v.maxValue(4102448400000),
                              ),
                              v.description(
                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                        ),
                      ),
                    }),
                  ),
                  v.description('The data that Shadows persists for each device.\n'),
                ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ appId: v.pipe(v.string(), v.minCodePoints(8)) }))),
    validator(
      'header',
      v.object({
        'x-request-id': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        'content-length': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      }),
    ),
    validator(
      'json',
      v.strictObject({
        desired: v.pipe(
          v.partial(
            v.strictObject({
              payload: v.pipe(
                v.object({}),
                v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
              ),
              system: v.pipe(
                v.partial(
                  v.strictObject({
                    detectOutliers: v.pipe(
                      v.boolean(),
                      v.description('A boolean value that sets outlier detection on or off'),
                    ),
                    disableTracking: v.pipe(
                      v.partial(
                        v.object({
                          periods: v.pipe(
                            v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    begin: v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(2),
                                        v.maxValue(4102448400000),
                                      ),
                                      v.description(
                                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                      ),
                                    ),
                                    end: v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(2),
                                        v.maxValue(4102448400000),
                                      ),
                                      v.description(
                                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              v.minLength(0),
                              v.maxLength(1),
                            ),
                            v.description(
                              'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                            ),
                          ),
                          position: v.pipe(
                            v.union([
                              v.pipe(
                                v.literal('all'),
                                v.description(
                                  'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                ),
                              ),
                              v.pipe(
                                v.array(
                                  v.pipe(
                                    v.picklist([
                                      'bt',
                                      'country',
                                      'gsm',
                                      'wcdma',
                                      'tdscdma',
                                      'lte',
                                      'cdma',
                                      'wlan',
                                      'gps',
                                    ]),
                                    v.description(
                                      'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                    ),
                                  ),
                                ),
                                v.minLength(1),
                              ),
                              v.pipe(
                                v.literal(''),
                                v.description(
                                  'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                ),
                              ),
                            ]),
                            v.description('Define position methods to be disabled'),
                          ),
                          sensors: v.pipe(
                            v.union([
                              v.pipe(
                                v.literal('all'),
                                v.description(
                                  'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                ),
                              ),
                              v.pipe(
                                v.array(
                                  v.pipe(
                                    v.picklist([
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
                                    ]),
                                    v.description(
                                      'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                    ),
                                  ),
                                ),
                                v.minLength(1),
                              ),
                              v.pipe(
                                v.literal(''),
                                v.description(
                                  'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                ),
                              ),
                            ]),
                            v.description('Define sensors to be disabled'),
                          ),
                        }),
                      ),
                      v.description(
                        'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                      ),
                    ),
                    rate: v.pipe(
                      v.partial(
                        v.object({
                          distanceM: v.pipe(
                            v.pipe(v.number(), v.minValue(0)),
                            v.description(
                              'Send an update if the device has moved farther than the specified distance in meters',
                            ),
                          ),
                          sampleMs: v.pipe(
                            v.pipe(v.number(), v.minValue(0)),
                            v.description('The rate at which to sample signals in milliseconds'),
                          ),
                          sendMs: v.pipe(
                            v.pipe(v.number(), v.minValue(0)),
                            v.description(
                              'The rate at which to send sample results in milliseconds',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'This can be used to specify the rates at which the device performs certain tasks.',
                      ),
                    ),
                    sensorLoggingConfigurations: v.pipe(
                      v.pipe(
                        v.array(
                          v.strictObject({
                            samplingFrequency: v.optional(
                              v.pipe(
                                v.pipe(v.number(), v.minValue(1)),
                                v.description(
                                  'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                ),
                              ),
                            ),
                            type: v.pipe(
                              v.picklist([
                                'acceleration',
                                'pressure',
                                'temperature',
                                'humidity',
                                'gnss',
                              ]),
                              v.description('Type of single sensor logging configuration'),
                            ),
                          }),
                        ),
                        v.minLength(0),
                        v.maxLength(5),
                      ),
                      v.description('An array of objects that holds sensor logging configurations'),
                    ),
                    sensorLoggingEnabled: v.pipe(
                      v.boolean(),
                      v.description('Flag that sets sensor logging on or off'),
                    ),
                    syncGeofences: v.pipe(
                      v.boolean(),
                      v.description('A boolean value that sets efficient geofencing on or off'),
                    ),
                    wlanConfigurations: v.pipe(
                      v.pipe(
                        v.array(
                          v.strictObject({
                            password: v.optional(
                              v.pipe(
                                v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(63)),
                                v.description(
                                  "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                ),
                              ),
                            ),
                            securityMode: v.pipe(
                              v.picklist(['none', 'wpa2psk']),
                              v.description('Selected security mode'),
                            ),
                            ssid: v.pipe(
                              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
                              v.description(
                                'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                              ),
                            ),
                            ssidIsHidden: v.optional(
                              v.pipe(
                                v.boolean(),
                                v.description('Flag that informs if SSID is hidden'),
                              ),
                            ),
                          }),
                        ),
                        v.minLength(0),
                        v.maxLength(10),
                      ),
                      v.description('An array of objects that holds wlan configurations'),
                    ),
                    wlanConnectivityEnabled: v.pipe(
                      v.boolean(),
                      v.description('A boolean value that sets wlan connectivity on or off'),
                    ),
                  }),
                ),
                v.description(
                  'Contains values for the device configuration. HERE Tracking uses these values\nfor various application flows.\n',
                ),
              ),
            }),
          ),
          v.description('The desired shadow of the device.\n'),
        ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.pipe(
                  v.object({
                    code: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('An HTTP status code'),
                    ),
                    details: v.optional(
                      v.pipe(
                        v.any(),
                        v.description(
                          'An optional object containing more information about the error',
                        ),
                      ),
                    ),
                    error: v.pipe(v.string(), v.description('An HTTP error description')),
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('An error ID that allows you to trace the error details'),
                    ),
                    message: v.optional(
                      v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                    ),
                  }),
                  v.metadata({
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
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
        desired: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        reported: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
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
                v.union([
                  v.pipe(
                    v.partial(
                      v.object({
                        payload: v.pipe(
                          v.object({}),
                          v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
                        ),
                        system: v.pipe(
                          v.object({
                            detectOutliers: v.optional(
                              v.pipe(
                                v.boolean(),
                                v.description(
                                  'A boolean value that sets outlier detection on or off',
                                ),
                              ),
                            ),
                            disableTracking: v.optional(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    periods: v.pipe(
                                      v.pipe(
                                        v.array(
                                          v.partial(
                                            v.object({
                                              begin: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(2),
                                                  v.maxValue(4102448400000),
                                                ),
                                                v.description(
                                                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                                ),
                                              ),
                                              end: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(2),
                                                  v.maxValue(4102448400000),
                                                ),
                                                v.description(
                                                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                                ),
                                              ),
                                            }),
                                          ),
                                        ),
                                        v.minLength(0),
                                        v.maxLength(1),
                                      ),
                                      v.description(
                                        'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                      ),
                                    ),
                                    position: v.pipe(
                                      v.union([
                                        v.pipe(
                                          v.literal('all'),
                                          v.description(
                                            'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                          ),
                                        ),
                                        v.pipe(
                                          v.array(
                                            v.pipe(
                                              v.picklist([
                                                'bt',
                                                'country',
                                                'gsm',
                                                'wcdma',
                                                'tdscdma',
                                                'lte',
                                                'cdma',
                                                'wlan',
                                                'gps',
                                              ]),
                                              v.description(
                                                'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                              ),
                                            ),
                                          ),
                                          v.minLength(1),
                                        ),
                                        v.pipe(
                                          v.literal(''),
                                          v.description(
                                            'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                          ),
                                        ),
                                      ]),
                                      v.description('Define position methods to be disabled'),
                                    ),
                                    sensors: v.pipe(
                                      v.union([
                                        v.pipe(
                                          v.literal('all'),
                                          v.description(
                                            'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                          ),
                                        ),
                                        v.pipe(
                                          v.array(
                                            v.pipe(
                                              v.picklist([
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
                                              ]),
                                              v.description(
                                                'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                              ),
                                            ),
                                          ),
                                          v.minLength(1),
                                        ),
                                        v.pipe(
                                          v.literal(''),
                                          v.description(
                                            'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                          ),
                                        ),
                                      ]),
                                      v.description('Define sensors to be disabled'),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                                ),
                              ),
                            ),
                            lastModifiedGeofenceTimestamp: v.pipe(
                              v.pipe(
                                v.number(),
                                v.integer(),
                                v.minValue(0),
                                v.maxValue(4102448400000),
                              ),
                              v.description(
                                "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                              ),
                            ),
                            rate: v.optional(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    distanceM: v.pipe(
                                      v.pipe(v.number(), v.minValue(0)),
                                      v.description(
                                        'Send an update if the device has moved farther than the specified distance in meters',
                                      ),
                                    ),
                                    sampleMs: v.pipe(
                                      v.pipe(v.number(), v.minValue(0)),
                                      v.description(
                                        'The rate at which to sample signals in milliseconds',
                                      ),
                                    ),
                                    sendMs: v.pipe(
                                      v.pipe(v.number(), v.minValue(0)),
                                      v.description(
                                        'The rate at which to send sample results in milliseconds',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'This can be used to specify the rates at which the device performs certain tasks.',
                                ),
                              ),
                            ),
                            sensorAlarmConfig: v.optional(
                              v.pipe(
                                v.object({
                                  alertAccelerationGMax: v.optional(
                                    v.pipe(
                                      v.number(),
                                      v.description(
                                        'An upper threshold value for acceleration in g-forces.',
                                      ),
                                    ),
                                  ),
                                  alertAccelerationGMin: v.optional(
                                    v.pipe(
                                      v.number(),
                                      v.description(
                                        'A lower threshold value for acceleration in g-forces.',
                                      ),
                                    ),
                                  ),
                                  alertBatteryLevelPMax: v.optional(
                                    v.pipe(
                                      v.number(),
                                      v.description(
                                        'An upper threshold value for battery level percentage.',
                                      ),
                                    ),
                                  ),
                                  alertBatteryLevelPMin: v.optional(
                                    v.pipe(
                                      v.number(),
                                      v.description(
                                        'A lower threshold value for battery level percentage.',
                                      ),
                                    ),
                                  ),
                                  alertPressureHpaMax: v.optional(
                                    v.pipe(
                                      v.number(),
                                      v.description(
                                        'An upper threshold value for pressure in hectopascals.',
                                      ),
                                    ),
                                  ),
                                  alertPressureHpaMin: v.optional(
                                    v.pipe(
                                      v.number(),
                                      v.description(
                                        'A lower threshold value for pressure in hectopascals.',
                                      ),
                                    ),
                                  ),
                                  alertRelativeHumidityMax: v.optional(
                                    v.pipe(
                                      v.number(),
                                      v.description(
                                        'An upper threshold value for relative humidity percentage.',
                                      ),
                                    ),
                                  ),
                                  alertRelativeHumidityMin: v.optional(
                                    v.pipe(
                                      v.number(),
                                      v.description(
                                        'A lower threshold value for relative humidity percentage.',
                                      ),
                                    ),
                                  ),
                                  alertTemperatureCMax: v.optional(
                                    v.pipe(
                                      v.number(),
                                      v.description(
                                        'An upper threshold value for temperature in degrees Celsius.',
                                      ),
                                    ),
                                  ),
                                  alertTemperatureCMin: v.optional(
                                    v.pipe(
                                      v.number(),
                                      v.description(
                                        'A lower threshold value for temperature in degrees Celsius.',
                                      ),
                                    ),
                                  ),
                                  alertTiltDegreeMax: v.optional(
                                    v.pipe(
                                      v.number(),
                                      v.description(
                                        'An upper threshold value for tilt in degrees.',
                                      ),
                                    ),
                                  ),
                                  alertTiltDegreeMin: v.optional(
                                    v.pipe(
                                      v.number(),
                                      v.description('A lower threshold value for tilt in degrees.'),
                                    ),
                                  ),
                                  isAttachAlertEnabled: v.pipe(
                                    v.optional(v.boolean(), false),
                                    v.description(
                                      'True if attach sensor alert in device is enabled.',
                                    ),
                                  ),
                                  isTamperAlertEnabled: v.pipe(
                                    v.optional(v.boolean(), false),
                                    v.description(
                                      'True if tamper sensor alert in device is enabled.',
                                    ),
                                  ),
                                }),
                                v.description('The device sensors alarm configuration.\n'),
                              ),
                            ),
                            sensorLoggingConfigurations: v.optional(
                              v.pipe(
                                v.pipe(
                                  v.array(
                                    v.strictObject({
                                      samplingFrequency: v.optional(
                                        v.pipe(
                                          v.pipe(v.number(), v.minValue(1)),
                                          v.description(
                                            'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                          ),
                                        ),
                                      ),
                                      type: v.pipe(
                                        v.picklist([
                                          'acceleration',
                                          'pressure',
                                          'temperature',
                                          'humidity',
                                          'gnss',
                                        ]),
                                        v.description(
                                          'Type of single sensor logging configuration',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.minLength(0),
                                  v.maxLength(5),
                                ),
                                v.description(
                                  'An array of objects that holds sensor logging configurations',
                                ),
                              ),
                            ),
                            sensorLoggingEnabled: v.optional(
                              v.pipe(
                                v.boolean(),
                                v.description('Flag that sets sensor logging on or off'),
                              ),
                            ),
                            stateVersion: v.pipe(
                              v.pipe(v.number(), v.integer(), v.minValue(0)),
                              v.description(
                                'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                              ),
                            ),
                            syncGeofences: v.optional(
                              v.pipe(
                                v.boolean(),
                                v.description(
                                  'A boolean value that sets efficient geofencing on or off',
                                ),
                              ),
                            ),
                            wlanConfigurations: v.optional(
                              v.pipe(
                                v.pipe(
                                  v.array(
                                    v.strictObject({
                                      password: v.optional(
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(8),
                                            v.maxCodePoints(63),
                                          ),
                                          v.description(
                                            "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                          ),
                                        ),
                                      ),
                                      securityMode: v.pipe(
                                        v.picklist(['none', 'wpa2psk']),
                                        v.description('Selected security mode'),
                                      ),
                                      ssid: v.pipe(
                                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
                                        v.description(
                                          'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                        ),
                                      ),
                                      ssidIsHidden: v.optional(
                                        v.pipe(
                                          v.boolean(),
                                          v.description('Flag that informs if SSID is hidden'),
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.minLength(0),
                                  v.maxLength(10),
                                ),
                                v.description('An array of objects that holds wlan configurations'),
                              ),
                            ),
                            wlanConnectivityEnabled: v.optional(
                              v.pipe(
                                v.boolean(),
                                v.description(
                                  'A boolean value that sets wlan connectivity on or off',
                                ),
                              ),
                            ),
                          }),
                          v.description('Contains device configuration settings.\n'),
                        ),
                        timestamp: v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                          v.description(
                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                          ),
                        ),
                      }),
                    ),
                    v.description('The desired shadow of the device.\n'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        payload: v.pipe(
                          v.object({}),
                          v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
                        ),
                        position: v.pipe(
                          v.object({
                            accuracy: v.pipe(
                              v.pipe(v.number(), v.minValue(0)),
                              v.description(
                                "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                              ),
                            ),
                            alt: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                                ),
                              ),
                            ),
                            altaccuracy: v.optional(
                              v.pipe(
                                v.pipe(v.number(), v.minValue(0)),
                                v.description(
                                  "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                                ),
                              ),
                            ),
                            confidence: v.optional(
                              v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(95)),
                                v.description(
                                  'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                                ),
                              ),
                            ),
                            floor: v.optional(
                              v.pipe(
                                v.object({
                                  id: v.pipe(v.string(), v.description('The building id')),
                                  level: v.pipe(
                                    v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                                    v.description('The floor in the building in integer format'),
                                  ),
                                  name: v.pipe(v.string(), v.description('The building name')),
                                }),
                                v.description('The building where the measurements were taken'),
                              ),
                            ),
                            heading: v.optional(
                              v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(359)),
                                v.description(
                                  'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                                ),
                              ),
                            ),
                            lat: v.pipe(
                              v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                              v.description(
                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                              ),
                            ),
                            lng: v.pipe(
                              v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                              v.description(
                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                              ),
                            ),
                            satellitecount: v.optional(
                              v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
                                v.description(
                                  "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                                ),
                              ),
                            ),
                            speed: v.optional(
                              v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0)),
                                v.description(
                                  'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                                ),
                              ),
                            ),
                            timestamp: v.optional(
                              v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(2),
                                  v.maxValue(4102448400000),
                                ),
                                v.description('Timestamp of the position'),
                              ),
                            ),
                            type: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                                ),
                              ),
                            ),
                            wlancount: v.optional(
                              v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(254)),
                                v.description(
                                  "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                                ),
                              ),
                            ),
                          }),
                          v.description('The device location'),
                        ),
                        system: v.pipe(
                          v.partial(
                            v.object({
                              client: v.pipe(
                                v.partial(
                                  v.object({
                                    accelerometerSensorRange: v.pipe(
                                      v.pipe(
                                        v.array(
                                          v.pipe(
                                            v.number(),
                                            v.integer(),
                                            v.minValue(-1000),
                                            v.maxValue(1000),
                                          ),
                                        ),
                                        v.maxLength(5),
                                      ),
                                      v.description(
                                        'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                      ),
                                    ),
                                    diagnosticscode: v.pipe(
                                      v.number(),
                                      v.description('Device diagnostics code.'),
                                    ),
                                    diskquota: v.pipe(
                                      v.pipe(v.number(), v.minValue(0)),
                                      v.description('Available disk quota in kilobytes.'),
                                    ),
                                    firmware: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
                                      v.description('Device firmware version information'),
                                    ),
                                    hasAccelerometerSensor: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'True if a device has a sensor to measure acceleration.',
                                      ),
                                    ),
                                    hasAttachSensor: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                      ),
                                    ),
                                    hasHumiditySensor: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'True if a device has a sensor to measure humidity.',
                                      ),
                                    ),
                                    hasNoBattery: v.pipe(
                                      v.boolean(),
                                      v.description('False if a device has a battery.'),
                                    ),
                                    hasPressureSensor: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'True if a device has a sensor to measure pressure.',
                                      ),
                                    ),
                                    hasTamperSensor: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'True if a device has a sensor to detect if device is disassembled.',
                                      ),
                                    ),
                                    hasTemperatureSensor: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'True if a device has a sensor to measure temperature.',
                                      ),
                                    ),
                                    homenetwork: v.pipe(
                                      v.pipe(
                                        v.array(
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                mcc: v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(200),
                                                    v.maxValue(999),
                                                  ),
                                                  v.description('Mobile Country Code'),
                                                ),
                                                mnc: v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(0),
                                                    v.maxValue(999),
                                                  ),
                                                  v.description('Mobile Network Code'),
                                                ),
                                                nid: v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(0),
                                                    v.maxValue(65535),
                                                  ),
                                                  v.description('Network Id, NID'),
                                                ),
                                                sid: v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(1),
                                                    v.maxValue(32767),
                                                  ),
                                                  v.description('System Id, SID'),
                                                ),
                                              }),
                                            ),
                                            v.description(
                                              'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                            ),
                                          ),
                                        ),
                                        v.maxLength(2),
                                      ),
                                      v.description(
                                        'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                      ),
                                    ),
                                    manufacturer: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
                                      v.description('Manufacturer of the device (hardware)'),
                                    ),
                                    model: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                      v.description('Model of the device (hardware)'),
                                    ),
                                    modules: v.pipe(
                                      v.pipe(
                                        v.array(
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                firmwareVersion: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(3),
                                                    v.maxCodePoints(60),
                                                  ),
                                                  v.description('Installed firmware version'),
                                                ),
                                                manufacturer: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(2),
                                                    v.maxCodePoints(50),
                                                  ),
                                                  v.description('Manufacturer name'),
                                                ),
                                                model: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(1),
                                                    v.maxCodePoints(50),
                                                  ),
                                                  v.description('Model or chip name'),
                                                ),
                                              }),
                                            ),
                                            v.description(
                                              'Software information of an updateable chip.',
                                            ),
                                          ),
                                        ),
                                        v.maxLength(10),
                                      ),
                                      v.description(
                                        'Software information of all updateable chips.',
                                      ),
                                    ),
                                    name: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                                      v.description(
                                        'Name of the client software accessing the HERE API',
                                      ),
                                    ),
                                    platform: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                                      v.description(
                                        'Software platform information of the device, for example operating system name and version.',
                                      ),
                                    ),
                                    version: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(60)),
                                      v.description(
                                        'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('Information about the client device.\n'),
                                v.metadata({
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
                                }),
                              ),
                              computed: v.pipe(
                                v.partial(
                                  v.object({
                                    lastMovedTimestamp: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                      ),
                                    ),
                                    moving: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                      ),
                                    ),
                                    online: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                                      ),
                                    ),
                                    outlier: v.pipe(
                                      v.object({
                                        correctedPosition: v.optional(
                                          v.pipe(
                                            v.object({
                                              accuracy: v.pipe(
                                                v.pipe(v.number(), v.minValue(0)),
                                                v.description(
                                                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                                ),
                                              ),
                                              lat: v.pipe(
                                                v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                                                v.description(
                                                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                                ),
                                              ),
                                              lng: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.minValue(-180),
                                                  v.maxValue(180),
                                                ),
                                                v.description(
                                                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                                ),
                                              ),
                                              timestamp: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(2),
                                                    v.maxValue(4102448400000),
                                                  ),
                                                  v.description(
                                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                                  ),
                                                ),
                                              ),
                                            }),
                                            v.description(
                                              'HERE Tracking estimate of more correct position.',
                                            ),
                                          ),
                                        ),
                                        reason: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Reason why position was considered to be an outlier.',
                                          ),
                                        ),
                                      }),
                                      v.description(
                                        'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Values computed by HERE Tracking based on other data available.',
                                ),
                              ),
                              iccid: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(18), v.maxCodePoints(22)),
                                v.description(
                                  'SIM card integrated circuit card identifier (ICCID)',
                                ),
                              ),
                              imsi: v.pipe(
                                v.pipe(v.string(), v.regex(/^[0-9]{1,15}$/)),
                                v.description("The IMSI of the device's SIM card.\n"),
                                v.metadata({ examples: ['123456789012345'] }),
                              ),
                              mode: v.pipe(
                                v.picklist(['unknown', 'normal', 'flight', 'transport', 'sleep']),
                                v.description(
                                  "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                                ),
                              ),
                              phoneNumber: v.pipe(
                                v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
                                v.description(
                                  'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                                ),
                                v.metadata({ examples: ['+491234567890'] }),
                              ),
                              reportedSensorData: v.pipe(
                                v.partial(
                                  v.object({
                                    accelerationG: v.pipe(
                                      v.pipe(v.number(), v.minValue(-100), v.maxValue(100)),
                                      v.description('A g-force value of acceleration.'),
                                    ),
                                    batteryIsCharging: v.pipe(
                                      v.boolean(),
                                      v.description('True if device battery is charging.'),
                                    ),
                                    batteryLevel: v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(100),
                                      ),
                                      v.description('A value of percentage battery level.'),
                                    ),
                                    deviceIsAttached: v.pipe(
                                      v.boolean(),
                                      v.description('True if device is attached to an object.'),
                                    ),
                                    deviceIsStationary: v.pipe(
                                      v.boolean(),
                                      v.description("True if device hasn't detected movement."),
                                    ),
                                    deviceIsTampered: v.pipe(
                                      v.boolean(),
                                      v.description('True if device is tampered.'),
                                    ),
                                    pressureHpa: v.pipe(
                                      v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
                                      v.description('A value of pressure in hectopascal.'),
                                    ),
                                    relativeHumidity: v.pipe(
                                      v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                                      v.description('A value of relative humidity in percent.'),
                                    ),
                                    temperatureC: v.pipe(
                                      v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
                                      v.description('A value of temperature in celcius.'),
                                    ),
                                    tiltDegree: v.pipe(
                                      v.number(),
                                      v.description('A value of tilt in degrees.'),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'The last known device sensor data reported by the device.\n',
                                ),
                              ),
                              stateVersion: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0)),
                                v.description(
                                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                          ),
                        ),
                        timestamp: v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                          v.description(
                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                    ),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
        state: v.picklist(['desired', 'reported']),
      }),
    ),
    validator('query', v.partial(v.object({ appId: v.pipe(v.string(), v.minCodePoints(8)) }))),
    validator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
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
              schema: resolver(v.union([v.object({}), v.array(v.any())])),
            },
            'text/plain': { example: 'red', schema: resolver(v.string()) },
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.pipe(
                  v.object({
                    code: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('An HTTP status code'),
                    ),
                    details: v.optional(
                      v.pipe(
                        v.any(),
                        v.description(
                          'An optional object containing more information about the error',
                        ),
                      ),
                    ),
                    error: v.pipe(v.string(), v.description('An HTTP error description')),
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('An error ID that allows you to trace the error details'),
                    ),
                    message: v.optional(
                      v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                    ),
                  }),
                  v.metadata({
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
              ),
            },
          },
          description: "Not found. Shadow doesn't exist",
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    code: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('An HTTP status code'),
                    ),
                    details: v.optional(
                      v.pipe(
                        v.any(),
                        v.description(
                          'An optional object containing more information about the error',
                        ),
                      ),
                    ),
                    error: v.pipe(v.string(), v.description('An HTTP error description')),
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('An error ID that allows you to trace the error details'),
                    ),
                    message: v.optional(
                      v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                    ),
                  }),
                  v.metadata({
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
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
        state: v.picklist(['desired', 'reported']),
        selector: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ appId: v.pipe(v.string(), v.minCodePoints(8)) }))),
    validator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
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
                v.strictObject({
                  count: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
                    v.description('Number of items returned in the response'),
                  ),
                  items: v.array(
                    v.object({
                      appId: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.minCodePoints(8)),
                          v.description(
                            'Virtual device application ID, only present when the device is virtual',
                          ),
                        ),
                      ),
                      externalId: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                          v.description(
                            'Virtual device external ID, only present when the device is virtual',
                          ),
                        ),
                      ),
                      shadow: v.object({
                        desired: v.pipe(
                          v.partial(
                            v.object({
                              payload: v.pipe(
                                v.object({}),
                                v.description(
                                  'A free format JSON object.\nThe maximum size is 1000B.\n',
                                ),
                              ),
                              system: v.pipe(
                                v.object({
                                  detectOutliers: v.optional(
                                    v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'A boolean value that sets outlier detection on or off',
                                      ),
                                    ),
                                  ),
                                  disableTracking: v.optional(
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          periods: v.pipe(
                                            v.pipe(
                                              v.array(
                                                v.partial(
                                                  v.object({
                                                    begin: v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(
                                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Begin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                                      ),
                                                    ),
                                                    end: v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(
                                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                                        ),
                                                      ),
                                                      v.description(
                                                        'End time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                                      ),
                                                    ),
                                                  }),
                                                ),
                                              ),
                                              v.minLength(0),
                                              v.maxLength(1),
                                            ),
                                            v.description(
                                              'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                            ),
                                          ),
                                          position: v.pipe(
                                            v.union([
                                              v.pipe(
                                                v.literal('all'),
                                                v.description(
                                                  'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                                ),
                                              ),
                                              v.pipe(
                                                v.array(
                                                  v.pipe(
                                                    v.picklist([
                                                      'bt',
                                                      'country',
                                                      'gsm',
                                                      'wcdma',
                                                      'tdscdma',
                                                      'lte',
                                                      'cdma',
                                                      'wlan',
                                                      'gps',
                                                    ]),
                                                    v.description(
                                                      'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                                    ),
                                                  ),
                                                ),
                                                v.minLength(1),
                                              ),
                                              v.pipe(
                                                v.literal(''),
                                                v.description(
                                                  'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                                ),
                                              ),
                                            ]),
                                            v.description('Define position methods to be disabled'),
                                          ),
                                          sensors: v.pipe(
                                            v.union([
                                              v.pipe(
                                                v.literal('all'),
                                                v.description(
                                                  'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                                ),
                                              ),
                                              v.pipe(
                                                v.array(
                                                  v.pipe(
                                                    v.picklist([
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
                                                    ]),
                                                    v.description(
                                                      'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                                    ),
                                                  ),
                                                ),
                                                v.minLength(1),
                                              ),
                                              v.pipe(
                                                v.literal(''),
                                                v.description(
                                                  'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                                ),
                                              ),
                                            ]),
                                            v.description('Define sensors to be disabled'),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                                      ),
                                    ),
                                  ),
                                  lastModifiedGeofenceTimestamp: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                    ),
                                    v.description(
                                      "The time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                                    ),
                                  ),
                                  rate: v.optional(
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          distanceM: v.pipe(
                                            v.pipe(v.number(), v.minValue(0)),
                                            v.description(
                                              'Send an update if the device has moved farther than the specified distance in meters',
                                            ),
                                          ),
                                          sampleMs: v.pipe(
                                            v.pipe(v.number(), v.minValue(0)),
                                            v.description(
                                              'The rate at which to sample signals in milliseconds',
                                            ),
                                          ),
                                          sendMs: v.pipe(
                                            v.pipe(v.number(), v.minValue(0)),
                                            v.description(
                                              'The rate at which to send sample results in milliseconds',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'This can be used to specify the rates at which the device performs certain tasks.',
                                      ),
                                    ),
                                  ),
                                  sensorAlarmConfig: v.optional(
                                    v.pipe(
                                      v.object({
                                        alertAccelerationGMax: v.optional(
                                          v.pipe(
                                            v.number(),
                                            v.description(
                                              'An upper threshold value for acceleration in g-forces.',
                                            ),
                                          ),
                                        ),
                                        alertAccelerationGMin: v.optional(
                                          v.pipe(
                                            v.number(),
                                            v.description(
                                              'A lower threshold value for acceleration in g-forces.',
                                            ),
                                          ),
                                        ),
                                        alertBatteryLevelPMax: v.optional(
                                          v.pipe(
                                            v.number(),
                                            v.description(
                                              'An upper threshold value for battery level percentage.',
                                            ),
                                          ),
                                        ),
                                        alertBatteryLevelPMin: v.optional(
                                          v.pipe(
                                            v.number(),
                                            v.description(
                                              'A lower threshold value for battery level percentage.',
                                            ),
                                          ),
                                        ),
                                        alertPressureHpaMax: v.optional(
                                          v.pipe(
                                            v.number(),
                                            v.description(
                                              'An upper threshold value for pressure in hectopascals.',
                                            ),
                                          ),
                                        ),
                                        alertPressureHpaMin: v.optional(
                                          v.pipe(
                                            v.number(),
                                            v.description(
                                              'A lower threshold value for pressure in hectopascals.',
                                            ),
                                          ),
                                        ),
                                        alertRelativeHumidityMax: v.optional(
                                          v.pipe(
                                            v.number(),
                                            v.description(
                                              'An upper threshold value for relative humidity percentage.',
                                            ),
                                          ),
                                        ),
                                        alertRelativeHumidityMin: v.optional(
                                          v.pipe(
                                            v.number(),
                                            v.description(
                                              'A lower threshold value for relative humidity percentage.',
                                            ),
                                          ),
                                        ),
                                        alertTemperatureCMax: v.optional(
                                          v.pipe(
                                            v.number(),
                                            v.description(
                                              'An upper threshold value for temperature in degrees Celsius.',
                                            ),
                                          ),
                                        ),
                                        alertTemperatureCMin: v.optional(
                                          v.pipe(
                                            v.number(),
                                            v.description(
                                              'A lower threshold value for temperature in degrees Celsius.',
                                            ),
                                          ),
                                        ),
                                        alertTiltDegreeMax: v.optional(
                                          v.pipe(
                                            v.number(),
                                            v.description(
                                              'An upper threshold value for tilt in degrees.',
                                            ),
                                          ),
                                        ),
                                        alertTiltDegreeMin: v.optional(
                                          v.pipe(
                                            v.number(),
                                            v.description(
                                              'A lower threshold value for tilt in degrees.',
                                            ),
                                          ),
                                        ),
                                        isAttachAlertEnabled: v.pipe(
                                          v.optional(v.boolean(), false),
                                          v.description(
                                            'True if attach sensor alert in device is enabled.',
                                          ),
                                        ),
                                        isTamperAlertEnabled: v.pipe(
                                          v.optional(v.boolean(), false),
                                          v.description(
                                            'True if tamper sensor alert in device is enabled.',
                                          ),
                                        ),
                                      }),
                                      v.description('The device sensors alarm configuration.\n'),
                                    ),
                                  ),
                                  sensorLoggingConfigurations: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.array(
                                          v.strictObject({
                                            samplingFrequency: v.optional(
                                              v.pipe(
                                                v.pipe(v.number(), v.minValue(1)),
                                                v.description(
                                                  'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                                ),
                                              ),
                                            ),
                                            type: v.pipe(
                                              v.picklist([
                                                'acceleration',
                                                'pressure',
                                                'temperature',
                                                'humidity',
                                                'gnss',
                                              ]),
                                              v.description(
                                                'Type of single sensor logging configuration',
                                              ),
                                            ),
                                          }),
                                        ),
                                        v.minLength(0),
                                        v.maxLength(5),
                                      ),
                                      v.description(
                                        'An array of objects that holds sensor logging configurations',
                                      ),
                                    ),
                                  ),
                                  sensorLoggingEnabled: v.optional(
                                    v.pipe(
                                      v.boolean(),
                                      v.description('Flag that sets sensor logging on or off'),
                                    ),
                                  ),
                                  stateVersion: v.pipe(
                                    v.pipe(v.number(), v.integer(), v.minValue(0)),
                                    v.description(
                                      'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                    ),
                                  ),
                                  syncGeofences: v.optional(
                                    v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'A boolean value that sets efficient geofencing on or off',
                                      ),
                                    ),
                                  ),
                                  wlanConfigurations: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.array(
                                          v.strictObject({
                                            password: v.optional(
                                              v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(8),
                                                  v.maxCodePoints(63),
                                                ),
                                                v.description(
                                                  "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                                ),
                                              ),
                                            ),
                                            securityMode: v.pipe(
                                              v.picklist(['none', 'wpa2psk']),
                                              v.description('Selected security mode'),
                                            ),
                                            ssid: v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.minCodePoints(1),
                                                v.maxCodePoints(32),
                                              ),
                                              v.description(
                                                'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                              ),
                                            ),
                                            ssidIsHidden: v.optional(
                                              v.pipe(
                                                v.boolean(),
                                                v.description(
                                                  'Flag that informs if SSID is hidden',
                                                ),
                                              ),
                                            ),
                                          }),
                                        ),
                                        v.minLength(0),
                                        v.maxLength(10),
                                      ),
                                      v.description(
                                        'An array of objects that holds wlan configurations',
                                      ),
                                    ),
                                  ),
                                  wlanConnectivityEnabled: v.optional(
                                    v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'A boolean value that sets wlan connectivity on or off',
                                      ),
                                    ),
                                  ),
                                }),
                                v.description('Contains device configuration settings.\n'),
                              ),
                              timestamp: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description(
                                  'The time of the last update to the desired shadow.\n',
                                ),
                              ),
                            }),
                          ),
                          v.description('The desired shadow of the device.\n'),
                        ),
                        reported: v.pipe(
                          v.partial(
                            v.object({
                              payload: v.pipe(
                                v.object({}),
                                v.description(
                                  'A free format JSON object.\nThe maximum size is 1000B.\n',
                                ),
                              ),
                              position: v.pipe(
                                v.object({
                                  accuracy: v.pipe(
                                    v.pipe(v.number(), v.minValue(0)),
                                    v.description(
                                      "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                    ),
                                  ),
                                  alt: v.optional(
                                    v.pipe(
                                      v.number(),
                                      v.description(
                                        'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                                      ),
                                    ),
                                  ),
                                  altaccuracy: v.optional(
                                    v.pipe(
                                      v.pipe(v.number(), v.minValue(0)),
                                      v.description(
                                        "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                                      ),
                                    ),
                                  ),
                                  confidence: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(50),
                                        v.maxValue(95),
                                      ),
                                      v.description(
                                        'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                                      ),
                                    ),
                                  ),
                                  floor: v.optional(
                                    v.pipe(
                                      v.object({
                                        id: v.pipe(v.string(), v.description('The building id')),
                                        level: v.pipe(
                                          v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                                          v.description(
                                            'The floor in the building in integer format',
                                          ),
                                        ),
                                        name: v.pipe(
                                          v.string(),
                                          v.description('The building name'),
                                        ),
                                      }),
                                      v.description(
                                        'The building where the measurements were taken',
                                      ),
                                    ),
                                  ),
                                  heading: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(359),
                                      ),
                                      v.description(
                                        'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                                      ),
                                    ),
                                  ),
                                  lat: v.pipe(
                                    v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                                    v.description(
                                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                    ),
                                  ),
                                  lng: v.pipe(
                                    v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                                    v.description(
                                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                    ),
                                  ),
                                  satellitecount: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(1),
                                        v.maxValue(50),
                                      ),
                                      v.description(
                                        "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                                      ),
                                    ),
                                  ),
                                  speed: v.optional(
                                    v.pipe(
                                      v.pipe(v.number(), v.integer(), v.minValue(0)),
                                      v.description(
                                        'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                                      ),
                                    ),
                                  ),
                                  timestamp: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                        ),
                                      ),
                                      v.description('Timestamp of the position'),
                                    ),
                                  ),
                                  type: v.optional(
                                    v.pipe(
                                      v.string(),
                                      v.description(
                                        "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                                      ),
                                    ),
                                  ),
                                  wlancount: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(1),
                                        v.maxValue(254),
                                      ),
                                      v.description(
                                        "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                                      ),
                                    ),
                                  ),
                                }),
                                v.description('The device location'),
                              ),
                              system: v.pipe(
                                v.partial(
                                  v.object({
                                    client: v.pipe(
                                      v.partial(
                                        v.object({
                                          accelerometerSensorRange: v.pipe(
                                            v.pipe(
                                              v.array(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(-1000),
                                                  v.maxValue(1000),
                                                ),
                                              ),
                                              v.maxLength(5),
                                            ),
                                            v.description(
                                              'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                            ),
                                          ),
                                          diagnosticscode: v.pipe(
                                            v.number(),
                                            v.description('Device diagnostics code.'),
                                          ),
                                          diskquota: v.pipe(
                                            v.pipe(v.number(), v.minValue(0)),
                                            v.description('Available disk quota in kilobytes.'),
                                          ),
                                          firmware: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(1),
                                              v.maxCodePoints(150),
                                            ),
                                            v.description('Device firmware version information'),
                                          ),
                                          hasAccelerometerSensor: v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'True if a device has a sensor to measure acceleration.',
                                            ),
                                          ),
                                          hasAttachSensor: v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                            ),
                                          ),
                                          hasHumiditySensor: v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'True if a device has a sensor to measure humidity.',
                                            ),
                                          ),
                                          hasNoBattery: v.pipe(
                                            v.boolean(),
                                            v.description('False if a device has a battery.'),
                                          ),
                                          hasPressureSensor: v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'True if a device has a sensor to measure pressure.',
                                            ),
                                          ),
                                          hasTamperSensor: v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'True if a device has a sensor to detect if device is disassembled.',
                                            ),
                                          ),
                                          hasTemperatureSensor: v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'True if a device has a sensor to measure temperature.',
                                            ),
                                          ),
                                          homenetwork: v.pipe(
                                            v.pipe(
                                              v.array(
                                                v.pipe(
                                                  v.partial(
                                                    v.object({
                                                      mcc: v.pipe(
                                                        v.pipe(
                                                          v.number(),
                                                          v.integer(),
                                                          v.minValue(200),
                                                          v.maxValue(999),
                                                        ),
                                                        v.description('Mobile Country Code'),
                                                      ),
                                                      mnc: v.pipe(
                                                        v.pipe(
                                                          v.number(),
                                                          v.integer(),
                                                          v.minValue(0),
                                                          v.maxValue(999),
                                                        ),
                                                        v.description('Mobile Network Code'),
                                                      ),
                                                      nid: v.pipe(
                                                        v.pipe(
                                                          v.number(),
                                                          v.integer(),
                                                          v.minValue(0),
                                                          v.maxValue(65535),
                                                        ),
                                                        v.description('Network Id, NID'),
                                                      ),
                                                      sid: v.pipe(
                                                        v.pipe(
                                                          v.number(),
                                                          v.integer(),
                                                          v.minValue(1),
                                                          v.maxValue(32767),
                                                        ),
                                                        v.description('System Id, SID'),
                                                      ),
                                                    }),
                                                  ),
                                                  v.description(
                                                    'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                                  ),
                                                ),
                                              ),
                                              v.maxLength(2),
                                            ),
                                            v.description(
                                              'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                            ),
                                          ),
                                          manufacturer: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(2),
                                              v.maxCodePoints(50),
                                            ),
                                            v.description('Manufacturer of the device (hardware)'),
                                          ),
                                          model: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(1),
                                              v.maxCodePoints(50),
                                            ),
                                            v.description('Model of the device (hardware)'),
                                          ),
                                          modules: v.pipe(
                                            v.pipe(
                                              v.array(
                                                v.pipe(
                                                  v.partial(
                                                    v.object({
                                                      firmwareVersion: v.pipe(
                                                        v.pipe(
                                                          v.string(),
                                                          v.minCodePoints(3),
                                                          v.maxCodePoints(60),
                                                        ),
                                                        v.description('Installed firmware version'),
                                                      ),
                                                      manufacturer: v.pipe(
                                                        v.pipe(
                                                          v.string(),
                                                          v.minCodePoints(2),
                                                          v.maxCodePoints(50),
                                                        ),
                                                        v.description('Manufacturer name'),
                                                      ),
                                                      model: v.pipe(
                                                        v.pipe(
                                                          v.string(),
                                                          v.minCodePoints(1),
                                                          v.maxCodePoints(50),
                                                        ),
                                                        v.description('Model or chip name'),
                                                      ),
                                                    }),
                                                  ),
                                                  v.description(
                                                    'Software information of an updateable chip.',
                                                  ),
                                                ),
                                              ),
                                              v.maxLength(10),
                                            ),
                                            v.description(
                                              'Software information of all updateable chips.',
                                            ),
                                          ),
                                          name: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(3),
                                              v.maxCodePoints(50),
                                            ),
                                            v.description(
                                              'Name of the client software accessing the HERE API',
                                            ),
                                          ),
                                          platform: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(3),
                                              v.maxCodePoints(50),
                                            ),
                                            v.description(
                                              'Software platform information of the device, for example operating system name and version.',
                                            ),
                                          ),
                                          version: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(3),
                                              v.maxCodePoints(60),
                                            ),
                                            v.description(
                                              'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description('Information about the client device.\n'),
                                      v.metadata({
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
                                      }),
                                    ),
                                    computed: v.pipe(
                                      v.partial(
                                        v.object({
                                          lastMovedTimestamp: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                              ),
                                            ),
                                            v.description(
                                              'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                            ),
                                          ),
                                          moving: v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                            ),
                                          ),
                                          online: v.pipe(
                                            v.boolean(),
                                            v.description(
                                              "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                                            ),
                                          ),
                                          outlier: v.pipe(
                                            v.object({
                                              correctedPosition: v.optional(
                                                v.pipe(
                                                  v.object({
                                                    accuracy: v.pipe(
                                                      v.pipe(v.number(), v.minValue(0)),
                                                      v.description(
                                                        "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                                      ),
                                                    ),
                                                    lat: v.pipe(
                                                      v.pipe(
                                                        v.number(),
                                                        v.minValue(-90),
                                                        v.maxValue(90),
                                                      ),
                                                      v.description(
                                                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                                      ),
                                                    ),
                                                    lng: v.pipe(
                                                      v.pipe(
                                                        v.number(),
                                                        v.minValue(-180),
                                                        v.maxValue(180),
                                                      ),
                                                      v.description(
                                                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                                      ),
                                                    ),
                                                    timestamp: v.optional(
                                                      v.pipe(
                                                        v.pipe(
                                                          v.string(),
                                                          v.regex(
                                                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                                          ),
                                                        ),
                                                        v.description(
                                                          'Timestamp for the corrected position',
                                                        ),
                                                      ),
                                                    ),
                                                  }),
                                                  v.description(
                                                    'HERE Tracking estimate of more correct position.',
                                                  ),
                                                ),
                                              ),
                                              reason: v.pipe(
                                                v.string(),
                                                v.description(
                                                  'Reason why position was considered to be an outlier.',
                                                ),
                                              ),
                                            }),
                                            v.description(
                                              'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Values computed by HERE Tracking based on other data available.',
                                      ),
                                    ),
                                    iccid: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(18), v.maxCodePoints(22)),
                                      v.description(
                                        'SIM card integrated circuit card identifier (ICCID)',
                                      ),
                                    ),
                                    imsi: v.pipe(
                                      v.pipe(v.string(), v.regex(/^[0-9]{1,15}$/)),
                                      v.description("The IMSI of the device's SIM card.\n"),
                                      v.metadata({ examples: ['123456789012345'] }),
                                    ),
                                    mode: v.pipe(
                                      v.picklist([
                                        'unknown',
                                        'normal',
                                        'flight',
                                        'transport',
                                        'sleep',
                                      ]),
                                      v.description(
                                        "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                                      ),
                                    ),
                                    phoneNumber: v.pipe(
                                      v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
                                      v.description(
                                        'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                                      ),
                                      v.metadata({ examples: ['+491234567890'] }),
                                    ),
                                    reportedSensorData: v.pipe(
                                      v.partial(
                                        v.object({
                                          accelerationG: v.pipe(
                                            v.pipe(v.number(), v.minValue(-100), v.maxValue(100)),
                                            v.description('A g-force value of acceleration.'),
                                          ),
                                          batteryIsCharging: v.pipe(
                                            v.boolean(),
                                            v.description('True if device battery is charging.'),
                                          ),
                                          batteryLevel: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(0),
                                              v.maxValue(100),
                                            ),
                                            v.description('A value of percentage battery level.'),
                                          ),
                                          deviceIsAttached: v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'True if device is attached to an object.',
                                            ),
                                          ),
                                          deviceIsStationary: v.pipe(
                                            v.boolean(),
                                            v.description(
                                              "True if device hasn't detected movement.",
                                            ),
                                          ),
                                          deviceIsTampered: v.pipe(
                                            v.boolean(),
                                            v.description('True if device is tampered.'),
                                          ),
                                          pressureHpa: v.pipe(
                                            v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
                                            v.description('A value of pressure in hectopascal.'),
                                          ),
                                          relativeHumidity: v.pipe(
                                            v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                                            v.description(
                                              'A value of relative humidity in percent.',
                                            ),
                                          ),
                                          temperatureC: v.pipe(
                                            v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
                                            v.description('A value of temperature in celcius.'),
                                          ),
                                          tiltDegree: v.pipe(
                                            v.number(),
                                            v.description('A value of tilt in degrees.'),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'The last known device sensor data reported by the device.\n',
                                      ),
                                    ),
                                    stateVersion: v.pipe(
                                      v.pipe(v.number(), v.integer(), v.minValue(0)),
                                      v.description(
                                        'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                                ),
                              ),
                              timestamp: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description(
                                  'This describes when the reported measurements were taken.\n',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                          ),
                        ),
                      }),
                      trackingId: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                          v.description(
                            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                          ),
                        ),
                      ),
                    }),
                  ),
                  limit: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
                    v.description('Maximum number of items as specified in request'),
                  ),
                  nextPageToken: v.optional(
                    v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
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
      v.object({
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        pageToken: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(trackingId|reported.timestamp|desired.timestamp):(asc|desc)$/),
          ),
        ),
        bbox: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: -180, maximum: 180 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(-180),
                  v.maxValue(180),
                ),
                v.description('Latitude and longitude of Northwest and Southeast corners.'),
              ),
            ),
            v.length(4),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
