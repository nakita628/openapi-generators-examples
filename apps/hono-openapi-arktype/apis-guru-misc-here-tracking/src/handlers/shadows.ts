import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type(
                  type({
                    'appId?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
                      )
                      .describe(
                        'Virtual device application ID, only present when the device is virtual',
                      ),
                    'body?': type({
                      'desired?': type({
                        'payload?': type({}).describe(
                          'A free format JSON object.\nThe maximum size is 1000B.\n',
                        ),
                        'system?': type({
                          'detectOutliers?': type('boolean').describe(
                            'A boolean value that sets outlier detection on or off',
                          ),
                          'disableTracking?': type({
                            'periods?': type(
                              type(
                                type({
                                  'begin?': type(
                                    'number.integer >= 2 & number.integer <= 4102448400000',
                                  ).describe(
                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                  ),
                                  'end?': type(
                                    'number.integer >= 2 & number.integer <= 4102448400000',
                                  ).describe(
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
                            .describe(
                              'An array of objects that holds sensor logging configurations',
                            ),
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
                                    (data, ctx) =>
                                      [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
                                  )
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
                                  )
                                  .describe(
                                    "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                  ),
                                securityMode:
                                  type("'none' | 'wpa2psk'").describe('Selected security mode'),
                                ssid: type('string')
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                  )
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
                                  )
                                  .describe(
                                    'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                  ),
                                'ssidIsHidden?': type('boolean').describe(
                                  'Flag that informs if SSID is hidden',
                                ),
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
                        'timestamp?': type(
                          'number.integer >= 2 & number.integer <= 4102448400000',
                        ).describe(
                          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                        ),
                      }).describe('The desired shadow of the device.\n'),
                      'reported?': type({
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
                          'confidence?': type(
                            'number.integer >= 50 & number.integer <= 95',
                          ).describe(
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
                          'satellitecount?': type(
                            'number.integer >= 1 & number.integer <= 50',
                          ).describe(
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
                          'wlancount?': type(
                            'number.integer >= 1 & number.integer <= 254',
                          ).describe(
                            "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                          ),
                        }).describe('The device location'),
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
                            'diskquota?': type('number >= 0').describe(
                              'Available disk quota in kilobytes.',
                            ),
                            'firmware?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
                            'hasNoBattery?': type('boolean').describe(
                              'False if a device has a battery.',
                            ),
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
                                  'mcc?': type(
                                    'number.integer >= 200 & number.integer <= 999',
                                  ).describe('Mobile Country Code'),
                                  'mnc?': type(
                                    'number.integer >= 0 & number.integer <= 999',
                                  ).describe('Mobile Network Code'),
                                  'nid?': type(
                                    'number.integer >= 0 & number.integer <= 65535',
                                  ).describe('Network Id, NID'),
                                  'sid?': type(
                                    'number.integer >= 1 & number.integer <= 32767',
                                  ).describe('System Id, SID'),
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
                                (data, ctx) =>
                                  [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                              )
                              .describe('Manufacturer of the device (hardware)'),
                            'model?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                              )
                              .describe('Model of the device (hardware)'),
                            'modules?': type(
                              type(
                                type({
                                  'firmwareVersion?': type('string')
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 3 ||
                                        ctx.mustBe('at least 3 characters'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 60 ||
                                        ctx.mustBe('at most 60 characters'),
                                    )
                                    .describe('Installed firmware version'),
                                  'manufacturer?': type('string')
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 2 ||
                                        ctx.mustBe('at least 2 characters'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 50 ||
                                        ctx.mustBe('at most 50 characters'),
                                    )
                                    .describe('Manufacturer name'),
                                  'model?': type('string')
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 50 ||
                                        ctx.mustBe('at most 50 characters'),
                                    )
                                    .describe('Model or chip name'),
                                }).describe('Software information of an updateable chip.'),
                              ).array(),
                            )
                              .and(type('unknown[] <= 10'))
                              .describe('Software information of all updateable chips.'),
                            'name?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                              )
                              .describe('Name of the client software accessing the HERE API'),
                            'platform?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                              )
                              .describe(
                                'Software platform information of the device, for example operating system name and version.',
                              ),
                            'version?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
                              )
                              .describe(
                                'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                              ),
                          }).describe('Information about the client device.\n'),
                          'computed?': type({
                            'lastMovedTimestamp?': type('number.integer').describe(
                              'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                            ),
                            'moving?': type('boolean').describe(
                              'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                            ),
                            'online?': type('boolean').describe(
                              "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                            ),
                            'outlier?': type({
                              'correctedPosition?': type({
                                accuracy: type('number >= 0').describe(
                                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                ),
                                lat: type('number >= -90 & number <= 90').describe(
                                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                ),
                                lng: type('number >= -180 & number <= 180').describe(
                                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                ),
                                'timestamp?': type(
                                  'number.integer >= 2 & number.integer <= 4102448400000',
                                ).describe(
                                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                ),
                              }).describe('HERE Tracking estimate of more correct position.'),
                              reason: type('string').describe(
                                'Reason why position was considered to be an outlier.',
                              ),
                            }).describe(
                              'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                            ),
                          }).describe(
                            'Values computed by HERE Tracking based on other data available.',
                          ),
                          'iccid?': type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 18 || ctx.mustBe('at least 18 characters'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 22 || ctx.mustBe('at most 22 characters'),
                            )
                            .describe('SIM card integrated circuit card identifier (ICCID)'),
                          'imsi?': type('string')
                            .and(/^[0-9]{1,15}$/)
                            .describe("The IMSI of the device's SIM card.\n"),
                          'mode?': type(
                            "'unknown' | 'normal' | 'flight' | 'transport' | 'sleep'",
                          ).describe(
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
                            'batteryLevel?': type(
                              'number.integer >= 0 & number.integer <= 100',
                            ).describe('A value of percentage battery level.'),
                            'deviceIsAttached?': type('boolean').describe(
                              'True if device is attached to an object.',
                            ),
                            'deviceIsStationary?': type('boolean').describe(
                              "True if device hasn't detected movement.",
                            ),
                            'deviceIsTampered?': type('boolean').describe(
                              'True if device is tampered.',
                            ),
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
                          }).describe(
                            'The last known device sensor data reported by the device.\n',
                          ),
                          'stateVersion?': type('number.integer >= 0').describe(
                            'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                          ),
                        }).describe(
                          'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                        ),
                        'timestamp?': type(
                          'number.integer >= 2 & number.integer <= 4102448400000',
                        ).describe(
                          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                        ),
                      }).describe(
                        'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                      ),
                    }).describe('The data that Shadows persists for each device.\n'),
                    'externalId?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe(
                        'Virtual device external ID, only present when the device is virtual',
                      ),
                    'statusCode?': 'number.integer',
                    'trackingId?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe(
                        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                      ),
                  }),
                ).array(),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        'after?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0'),
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
    validator(
      'json',
      type(
        type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 100'))
        .describe('An array of trackingIds of devices'),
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
              schema: resolver(type({ 'message?': type('string').describe('Health status') })),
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
                type({
                  'desired?': type({
                    'payload?': type({}).describe(
                      'A free format JSON object.\nThe maximum size is 1000B.\n',
                    ),
                    'system?': type({
                      'detectOutliers?': type('boolean').describe(
                        'A boolean value that sets outlier detection on or off',
                      ),
                      'disableTracking?': type({
                        'periods?': type(
                          type(
                            type({
                              'begin?': type(
                                'number.integer >= 2 & number.integer <= 4102448400000',
                              ).describe(
                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                              ),
                              'end?': type(
                                'number.integer >= 2 & number.integer <= 4102448400000',
                              ).describe(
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
                                (data, ctx) =>
                                  [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
                              )
                              .describe(
                                "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                              ),
                            securityMode:
                              type("'none' | 'wpa2psk'").describe('Selected security mode'),
                            ssid: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
                              )
                              .describe(
                                'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                              ),
                            'ssidIsHidden?': type('boolean').describe(
                              'Flag that informs if SSID is hidden',
                            ),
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
                    'timestamp?': type(
                      'number.integer >= 2 & number.integer <= 4102448400000',
                    ).describe(
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                    ),
                  }).describe('The desired shadow of the device.\n'),
                  'reported?': type({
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
                      'satellitecount?': type(
                        'number.integer >= 1 & number.integer <= 50',
                      ).describe(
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
                        'diskquota?': type('number >= 0').describe(
                          'Available disk quota in kilobytes.',
                        ),
                        'firmware?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
                        'hasNoBattery?': type('boolean').describe(
                          'False if a device has a battery.',
                        ),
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
                              'mcc?': type(
                                'number.integer >= 200 & number.integer <= 999',
                              ).describe('Mobile Country Code'),
                              'mnc?': type('number.integer >= 0 & number.integer <= 999').describe(
                                'Mobile Network Code',
                              ),
                              'nid?': type(
                                'number.integer >= 0 & number.integer <= 65535',
                              ).describe('Network Id, NID'),
                              'sid?': type(
                                'number.integer >= 1 & number.integer <= 32767',
                              ).describe('System Id, SID'),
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
                            (data, ctx) =>
                              [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe('Manufacturer of the device (hardware)'),
                        'model?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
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
                            (data, ctx) =>
                              [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe('Name of the client software accessing the HERE API'),
                        'platform?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe(
                            'Software platform information of the device, for example operating system name and version.',
                          ),
                        'version?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
                          )
                          .describe(
                            'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                          ),
                      }).describe('Information about the client device.\n'),
                      'computed?': type({
                        'lastMovedTimestamp?': type('number.integer').describe(
                          'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        ),
                        'moving?': type('boolean').describe(
                          'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        ),
                        'online?': type('boolean').describe(
                          "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                        ),
                        'outlier?': type({
                          'correctedPosition?': type({
                            accuracy: type('number >= 0').describe(
                              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                            ),
                            lat: type('number >= -90 & number <= 90').describe(
                              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                            ),
                            lng: type('number >= -180 & number <= 180').describe(
                              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                            ),
                            'timestamp?': type(
                              'number.integer >= 2 & number.integer <= 4102448400000',
                            ).describe('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                          }).describe('HERE Tracking estimate of more correct position.'),
                          reason: type('string').describe(
                            'Reason why position was considered to be an outlier.',
                          ),
                        }).describe(
                          'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                        ),
                      }).describe(
                        'Values computed by HERE Tracking based on other data available.',
                      ),
                      'iccid?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 18 || ctx.mustBe('at least 18 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 22 || ctx.mustBe('at most 22 characters'),
                        )
                        .describe('SIM card integrated circuit card identifier (ICCID)'),
                      'imsi?': type('string')
                        .and(/^[0-9]{1,15}$/)
                        .describe("The IMSI of the device's SIM card.\n"),
                      'mode?': type(
                        "'unknown' | 'normal' | 'flight' | 'transport' | 'sleep'",
                      ).describe(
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
                        'batteryLevel?': type(
                          'number.integer >= 0 & number.integer <= 100',
                        ).describe('A value of percentage battery level.'),
                        'deviceIsAttached?': type('boolean').describe(
                          'True if device is attached to an object.',
                        ),
                        'deviceIsStationary?': type('boolean').describe(
                          "True if device hasn't detected movement.",
                        ),
                        'deviceIsTampered?': type('boolean').describe(
                          'True if device is tampered.',
                        ),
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
                    'timestamp?': type(
                      'number.integer >= 2 & number.integer <= 4102448400000',
                    ).describe(
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                    ),
                  }).describe(
                    'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                  ),
                }).describe('The data that Shadows persists for each device.\n'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
      }),
    ),
    validator(
      'query',
      type({
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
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
                type({
                  'desired?': type({
                    'payload?': type({}).describe(
                      'A free format JSON object.\nThe maximum size is 1000B.\n',
                    ),
                    'system?': type({
                      'detectOutliers?': type('boolean').describe(
                        'A boolean value that sets outlier detection on or off',
                      ),
                      'disableTracking?': type({
                        'periods?': type(
                          type(
                            type({
                              'begin?': type(
                                'number.integer >= 2 & number.integer <= 4102448400000',
                              ).describe(
                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                              ),
                              'end?': type(
                                'number.integer >= 2 & number.integer <= 4102448400000',
                              ).describe(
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
                                (data, ctx) =>
                                  [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
                              )
                              .describe(
                                "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                              ),
                            securityMode:
                              type("'none' | 'wpa2psk'").describe('Selected security mode'),
                            ssid: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
                              )
                              .describe(
                                'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                              ),
                            'ssidIsHidden?': type('boolean').describe(
                              'Flag that informs if SSID is hidden',
                            ),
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
                    'timestamp?': type(
                      'number.integer >= 2 & number.integer <= 4102448400000',
                    ).describe(
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                    ),
                  }).describe('The desired shadow of the device.\n'),
                  'reported?': type({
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
                      'satellitecount?': type(
                        'number.integer >= 1 & number.integer <= 50',
                      ).describe(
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
                        'diskquota?': type('number >= 0').describe(
                          'Available disk quota in kilobytes.',
                        ),
                        'firmware?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
                        'hasNoBattery?': type('boolean').describe(
                          'False if a device has a battery.',
                        ),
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
                              'mcc?': type(
                                'number.integer >= 200 & number.integer <= 999',
                              ).describe('Mobile Country Code'),
                              'mnc?': type('number.integer >= 0 & number.integer <= 999').describe(
                                'Mobile Network Code',
                              ),
                              'nid?': type(
                                'number.integer >= 0 & number.integer <= 65535',
                              ).describe('Network Id, NID'),
                              'sid?': type(
                                'number.integer >= 1 & number.integer <= 32767',
                              ).describe('System Id, SID'),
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
                            (data, ctx) =>
                              [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe('Manufacturer of the device (hardware)'),
                        'model?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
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
                            (data, ctx) =>
                              [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe('Name of the client software accessing the HERE API'),
                        'platform?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe(
                            'Software platform information of the device, for example operating system name and version.',
                          ),
                        'version?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
                          )
                          .describe(
                            'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                          ),
                      }).describe('Information about the client device.\n'),
                      'computed?': type({
                        'lastMovedTimestamp?': type('number.integer').describe(
                          'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        ),
                        'moving?': type('boolean').describe(
                          'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        ),
                        'online?': type('boolean').describe(
                          "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                        ),
                        'outlier?': type({
                          'correctedPosition?': type({
                            accuracy: type('number >= 0').describe(
                              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                            ),
                            lat: type('number >= -90 & number <= 90').describe(
                              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                            ),
                            lng: type('number >= -180 & number <= 180').describe(
                              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                            ),
                            'timestamp?': type(
                              'number.integer >= 2 & number.integer <= 4102448400000',
                            ).describe('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                          }).describe('HERE Tracking estimate of more correct position.'),
                          reason: type('string').describe(
                            'Reason why position was considered to be an outlier.',
                          ),
                        }).describe(
                          'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                        ),
                      }).describe(
                        'Values computed by HERE Tracking based on other data available.',
                      ),
                      'iccid?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 18 || ctx.mustBe('at least 18 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 22 || ctx.mustBe('at most 22 characters'),
                        )
                        .describe('SIM card integrated circuit card identifier (ICCID)'),
                      'imsi?': type('string')
                        .and(/^[0-9]{1,15}$/)
                        .describe("The IMSI of the device's SIM card.\n"),
                      'mode?': type(
                        "'unknown' | 'normal' | 'flight' | 'transport' | 'sleep'",
                      ).describe(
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
                        'batteryLevel?': type(
                          'number.integer >= 0 & number.integer <= 100',
                        ).describe('A value of percentage battery level.'),
                        'deviceIsAttached?': type('boolean').describe(
                          'True if device is attached to an object.',
                        ),
                        'deviceIsStationary?': type('boolean').describe(
                          "True if device hasn't detected movement.",
                        ),
                        'deviceIsTampered?': type('boolean').describe(
                          'True if device is tampered.',
                        ),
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
                    'timestamp?': type(
                      'number.integer >= 2 & number.integer <= 4102448400000',
                    ).describe(
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                    ),
                  }).describe(
                    'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                  ),
                }).describe('The data that Shadows persists for each device.\n'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
      }),
    ),
    validator(
      'query',
      type({
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    ),
    validator(
      'header',
      type({
        'x-request-id?': 'string.uuid',
        'content-length': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
      }),
    ),
    validator(
      'json',
      type({
        desired: type({
          'payload?': type({}).describe('A free format JSON object.\nThe maximum size is 1000B.\n'),
          'system?': type({
            'detectOutliers?': type('boolean').describe(
              'A boolean value that sets outlier detection on or off',
            ),
            'disableTracking?': type({
              'periods?': type(
                type(
                  type({
                    'begin?': type(
                      'number.integer >= 2 & number.integer <= 4102448400000',
                    ).describe(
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
            '+': 'reject',
          }).describe(
            'Contains values for the device configuration. HERE Tracking uses these values\nfor various application flows.\n',
          ),
          '+': 'reject',
        }).describe('The desired shadow of the device.\n'),
        '+': 'reject',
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
      }),
    ),
    validator(
      'query',
      type({
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
        'desired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'reported?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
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
                type(
                  type({
                    'payload?': type({}).describe(
                      'A free format JSON object.\nThe maximum size is 1000B.\n',
                    ),
                    'system?': type({
                      'detectOutliers?': type('boolean').describe(
                        'A boolean value that sets outlier detection on or off',
                      ),
                      'disableTracking?': type({
                        'periods?': type(
                          type(
                            type({
                              'begin?': type(
                                'number.integer >= 2 & number.integer <= 4102448400000',
                              ).describe(
                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                              ),
                              'end?': type(
                                'number.integer >= 2 & number.integer <= 4102448400000',
                              ).describe(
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
                                (data, ctx) =>
                                  [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
                              )
                              .describe(
                                "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                              ),
                            securityMode:
                              type("'none' | 'wpa2psk'").describe('Selected security mode'),
                            ssid: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
                              )
                              .describe(
                                'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                              ),
                            'ssidIsHidden?': type('boolean').describe(
                              'Flag that informs if SSID is hidden',
                            ),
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
                    'timestamp?': type(
                      'number.integer >= 2 & number.integer <= 4102448400000',
                    ).describe(
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                    ),
                  }).describe('The desired shadow of the device.\n'),
                ).or(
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
                      'satellitecount?': type(
                        'number.integer >= 1 & number.integer <= 50',
                      ).describe(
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
                        'diskquota?': type('number >= 0').describe(
                          'Available disk quota in kilobytes.',
                        ),
                        'firmware?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
                        'hasNoBattery?': type('boolean').describe(
                          'False if a device has a battery.',
                        ),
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
                              'mcc?': type(
                                'number.integer >= 200 & number.integer <= 999',
                              ).describe('Mobile Country Code'),
                              'mnc?': type('number.integer >= 0 & number.integer <= 999').describe(
                                'Mobile Network Code',
                              ),
                              'nid?': type(
                                'number.integer >= 0 & number.integer <= 65535',
                              ).describe('Network Id, NID'),
                              'sid?': type(
                                'number.integer >= 1 & number.integer <= 32767',
                              ).describe('System Id, SID'),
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
                            (data, ctx) =>
                              [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe('Manufacturer of the device (hardware)'),
                        'model?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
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
                            (data, ctx) =>
                              [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe('Name of the client software accessing the HERE API'),
                        'platform?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe(
                            'Software platform information of the device, for example operating system name and version.',
                          ),
                        'version?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
                          )
                          .describe(
                            'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                          ),
                      }).describe('Information about the client device.\n'),
                      'computed?': type({
                        'lastMovedTimestamp?': type('number.integer').describe(
                          'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        ),
                        'moving?': type('boolean').describe(
                          'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        ),
                        'online?': type('boolean').describe(
                          "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                        ),
                        'outlier?': type({
                          'correctedPosition?': type({
                            accuracy: type('number >= 0').describe(
                              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                            ),
                            lat: type('number >= -90 & number <= 90').describe(
                              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                            ),
                            lng: type('number >= -180 & number <= 180').describe(
                              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                            ),
                            'timestamp?': type(
                              'number.integer >= 2 & number.integer <= 4102448400000',
                            ).describe('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                          }).describe('HERE Tracking estimate of more correct position.'),
                          reason: type('string').describe(
                            'Reason why position was considered to be an outlier.',
                          ),
                        }).describe(
                          'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                        ),
                      }).describe(
                        'Values computed by HERE Tracking based on other data available.',
                      ),
                      'iccid?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 18 || ctx.mustBe('at least 18 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 22 || ctx.mustBe('at most 22 characters'),
                        )
                        .describe('SIM card integrated circuit card identifier (ICCID)'),
                      'imsi?': type('string')
                        .and(/^[0-9]{1,15}$/)
                        .describe("The IMSI of the device's SIM card.\n"),
                      'mode?': type(
                        "'unknown' | 'normal' | 'flight' | 'transport' | 'sleep'",
                      ).describe(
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
                        'batteryLevel?': type(
                          'number.integer >= 0 & number.integer <= 100',
                        ).describe('A value of percentage battery level.'),
                        'deviceIsAttached?': type('boolean').describe(
                          'True if device is attached to an object.',
                        ),
                        'deviceIsStationary?': type('boolean').describe(
                          "True if device hasn't detected movement.",
                        ),
                        'deviceIsTampered?': type('boolean').describe(
                          'True if device is tampered.',
                        ),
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
                    'timestamp?': type(
                      'number.integer >= 2 & number.integer <= 4102448400000',
                    ).describe(
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                    ),
                  }).describe(
                    'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                  ),
                ),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        state: "'desired' | 'reported'",
      }),
    ),
    validator(
      'query',
      type({
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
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
              schema: resolver(type(type({})).or('unknown[]')),
            },
            'text/plain': { example: 'red', schema: resolver(type('string')) },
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        state: "'desired' | 'reported'",
        selector: 'string',
      }),
    ),
    validator(
      'query',
      type({
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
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
                type({
                  count: type('number.integer >= 0 & number.integer <= 1000').describe(
                    'Number of items returned in the response',
                  ),
                  items: type(
                    type({
                      'appId?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
                        )
                        .describe(
                          'Virtual device application ID, only present when the device is virtual',
                        ),
                      'externalId?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        )
                        .describe(
                          'Virtual device external ID, only present when the device is virtual',
                        ),
                      shadow: type({
                        desired: type({
                          'payload?': type({}).describe(
                            'A free format JSON object.\nThe maximum size is 1000B.\n',
                          ),
                          'system?': type({
                            'detectOutliers?': type('boolean').describe(
                              'A boolean value that sets outlier detection on or off',
                            ),
                            'disableTracking?': type({
                              'periods?': type(
                                type(
                                  type({
                                    'begin?': type(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ).describe(
                                      'Begin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                    ),
                                    'end?': type(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ).describe(
                                      'End time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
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
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ).describe(
                              "The time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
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
                              .describe(
                                'An array of objects that holds sensor logging configurations',
                              ),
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
                                      (data, ctx) =>
                                        [...data].length >= 8 ||
                                        ctx.mustBe('at least 8 characters'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 63 ||
                                        ctx.mustBe('at most 63 characters'),
                                    )
                                    .describe(
                                      "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                    ),
                                  securityMode:
                                    type("'none' | 'wpa2psk'").describe('Selected security mode'),
                                  ssid: type('string')
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 32 ||
                                        ctx.mustBe('at most 32 characters'),
                                    )
                                    .describe(
                                      'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                    ),
                                  'ssidIsHidden?': type('boolean').describe(
                                    'Flag that informs if SSID is hidden',
                                  ),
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
                          'timestamp?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('The time of the last update to the desired shadow.\n'),
                        }).describe('The desired shadow of the device.\n'),
                        reported: type({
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
                            'confidence?': type(
                              'number.integer >= 50 & number.integer <= 95',
                            ).describe(
                              'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                            ),
                            'floor?': type({
                              id: type('string').describe('The building id'),
                              level: type('number >= -999 & number <= 999').describe(
                                'The floor in the building in integer format',
                              ),
                              name: type('string').describe('The building name'),
                            }).describe('The building where the measurements were taken'),
                            'heading?': type(
                              'number.integer >= 0 & number.integer <= 359',
                            ).describe(
                              'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                            ),
                            lat: type('number >= -90 & number <= 90').describe(
                              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                            ),
                            lng: type('number >= -180 & number <= 180').describe(
                              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                            ),
                            'satellitecount?': type(
                              'number.integer >= 1 & number.integer <= 50',
                            ).describe(
                              "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                            ),
                            'speed?': type('number.integer >= 0').describe(
                              'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                            ),
                            'timestamp?': type(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ).describe('Timestamp of the position'),
                            'type?': type('string').describe(
                              "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                            ),
                            'wlancount?': type(
                              'number.integer >= 1 & number.integer <= 254',
                            ).describe(
                              "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                            ),
                          }).describe('The device location'),
                          'system?': type({
                            'client?': type({
                              'accelerometerSensorRange?': type(
                                type('number.integer >= -1000 & number.integer <= 1000').array(),
                              )
                                .and(type('unknown[] <= 5'))
                                .describe(
                                  'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                ),
                              'diagnosticscode?': type('number').describe(
                                'Device diagnostics code.',
                              ),
                              'diskquota?': type('number >= 0').describe(
                                'Available disk quota in kilobytes.',
                              ),
                              'firmware?': type('string')
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
                              'hasNoBattery?': type('boolean').describe(
                                'False if a device has a battery.',
                              ),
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
                                    'mcc?': type(
                                      'number.integer >= 200 & number.integer <= 999',
                                    ).describe('Mobile Country Code'),
                                    'mnc?': type(
                                      'number.integer >= 0 & number.integer <= 999',
                                    ).describe('Mobile Network Code'),
                                    'nid?': type(
                                      'number.integer >= 0 & number.integer <= 65535',
                                    ).describe('Network Id, NID'),
                                    'sid?': type(
                                      'number.integer >= 1 & number.integer <= 32767',
                                    ).describe('System Id, SID'),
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
                                  (data, ctx) =>
                                    [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                                )
                                .describe('Manufacturer of the device (hardware)'),
                              'model?': type('string')
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                                )
                                .describe('Model of the device (hardware)'),
                              'modules?': type(
                                type(
                                  type({
                                    'firmwareVersion?': type('string')
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length >= 3 ||
                                          ctx.mustBe('at least 3 characters'),
                                      )
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length <= 60 ||
                                          ctx.mustBe('at most 60 characters'),
                                      )
                                      .describe('Installed firmware version'),
                                    'manufacturer?': type('string')
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length >= 2 ||
                                          ctx.mustBe('at least 2 characters'),
                                      )
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length <= 50 ||
                                          ctx.mustBe('at most 50 characters'),
                                      )
                                      .describe('Manufacturer name'),
                                    'model?': type('string')
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length >= 1 ||
                                          ctx.mustBe('at least 1 character'),
                                      )
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length <= 50 ||
                                          ctx.mustBe('at most 50 characters'),
                                      )
                                      .describe('Model or chip name'),
                                  }).describe('Software information of an updateable chip.'),
                                ).array(),
                              )
                                .and(type('unknown[] <= 10'))
                                .describe('Software information of all updateable chips.'),
                              'name?': type('string')
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                                )
                                .describe('Name of the client software accessing the HERE API'),
                              'platform?': type('string')
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                                )
                                .describe(
                                  'Software platform information of the device, for example operating system name and version.',
                                ),
                              'version?': type('string')
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
                                )
                                .describe(
                                  'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                ),
                            }).describe('Information about the client device.\n'),
                            'computed?': type({
                              'lastMovedTimestamp?': type(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ).describe(
                                'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                              ),
                              'moving?': type('boolean').describe(
                                'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                              ),
                              'online?': type('boolean').describe(
                                "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                              ),
                              'outlier?': type({
                                'correctedPosition?': type({
                                  accuracy: type('number >= 0').describe(
                                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                  ),
                                  lat: type('number >= -90 & number <= 90').describe(
                                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                  ),
                                  lng: type('number >= -180 & number <= 180').describe(
                                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                  ),
                                  'timestamp?': type(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ).describe('Timestamp for the corrected position'),
                                }).describe('HERE Tracking estimate of more correct position.'),
                                reason: type('string').describe(
                                  'Reason why position was considered to be an outlier.',
                                ),
                              }).describe(
                                'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                              ),
                            }).describe(
                              'Values computed by HERE Tracking based on other data available.',
                            ),
                            'iccid?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 18 || ctx.mustBe('at least 18 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 22 || ctx.mustBe('at most 22 characters'),
                              )
                              .describe('SIM card integrated circuit card identifier (ICCID)'),
                            'imsi?': type('string')
                              .and(/^[0-9]{1,15}$/)
                              .describe("The IMSI of the device's SIM card.\n"),
                            'mode?': type(
                              "'unknown' | 'normal' | 'flight' | 'transport' | 'sleep'",
                            ).describe(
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
                              'batteryLevel?': type(
                                'number.integer >= 0 & number.integer <= 100',
                              ).describe('A value of percentage battery level.'),
                              'deviceIsAttached?': type('boolean').describe(
                                'True if device is attached to an object.',
                              ),
                              'deviceIsStationary?': type('boolean').describe(
                                "True if device hasn't detected movement.",
                              ),
                              'deviceIsTampered?': type('boolean').describe(
                                'True if device is tampered.',
                              ),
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
                            }).describe(
                              'The last known device sensor data reported by the device.\n',
                            ),
                            'stateVersion?': type('number.integer >= 0').describe(
                              'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                            ),
                          }).describe(
                            'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                          ),
                          'timestamp?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('This describes when the reported measurements were taken.\n'),
                        }).describe(
                          'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                        ),
                      }),
                      'trackingId?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        )
                        .describe(
                          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                        ),
                    }),
                  ).array(),
                  limit: type('number.integer >= 1 & number.integer <= 1000').describe(
                    'Maximum number of items as specified in request',
                  ),
                  'nextPageToken?': type('string').describe(
                    'Token to fetch the next page (if exists)',
                  ),
                  '+': 'reject',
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'pageToken?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'sort?': type('string').and(
          /^(trackingId|reported.timestamp|desired.timestamp):(asc|desc)$/,
        ),
        'bbox?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= -180 & number <= 180')
                .describe('Latitude and longitude of Northwest and Southeast corners.'),
            ).array(),
          ).and(type('unknown[] == 4')),
        ),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
