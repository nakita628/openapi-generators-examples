import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const tracesHandler = new Hono()
  .get(
    '/traces/v2/health',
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
      tags: ['Traces'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/traces/v2/version',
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
      tags: ['Traces'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/traces/v2/:trackingId',
    describeRoute({
      description:
        'Gets all traces of the device `trackingId` that were recorded within the specified time range. \nThe range is defined with `before` and `after` parameters.\nThe returned traces are sorted in descending order based on their timestamps.\n\nNOTE:\nBy default, the `after` parameter value is 0, and the `before` parameter is set to the current\nsystem time.\nAlways make sure to specify `before` and `after` parameters explicitly, as otherwise it may take \na very long time for the API call to complete.\n\nIf the `trackingId` is substituted with a valid `shipmentId`, the response\ncontains a composition of traces of each shipment segment. \nTraces are only fetched for those segments that are either in `ongoing` or `completed` state.\n\nThe `outliers` parameter can be used to select only traces that have\nbeen marked as outliers (if the parameter value is `true`), or only traces\nthat have not been marked as outliers (if the parameter value is `false`).\nIf the `outliers` parameter is not present, all the traces will be returned.\n\nThe `count` and `pageToken` parameters are used for pagination.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.intersect([
                    v.object({
                      count: v.pipe(
                        v.optional(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
                          1000,
                        ),
                        v.description('The number of items in the response.'),
                      ),
                      pageToken: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'A token that can be used to retrieve the next page of the response.',
                          ),
                        ),
                      ),
                    }),
                    v.partial(v.object({})),
                    v.partial(
                      v.object({
                        data: v.array(
                          v.pipe(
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
                                serverTimestamp: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(2),
                                    v.maxValue(4102448400000),
                                  ),
                                  v.description(
                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThis describes when the measurements were processed by the backend.\n',
                                  ),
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
                                            moving: v.pipe(
                                              v.boolean(),
                                              v.description(
                                                'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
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
                                    v.number(),
                                    v.integer(),
                                    v.minValue(2),
                                    v.maxValue(4102448400000),
                                  ),
                                  v.description(
                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
                                  ),
                                ),
                                trackingDisabled: v.pipe(
                                  v.array(
                                    v.picklist([
                                      'position',
                                      'sensors',
                                      'bt',
                                      'country',
                                      'gsm',
                                      'wcdma',
                                      'tdscdma',
                                      'lte',
                                      'cdma',
                                      'wlan',
                                      'gps',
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
                                  ),
                                  v.description(
                                    'Array containing the properties that were removed from the original device data as per disableTracking property in the device shadow. `position` refers to all positioning data and `sensors` to all reported sensor data.\n',
                                  ),
                                ),
                              }),
                            ),
                            v.description('A trace sample reported by the device.'),
                          ),
                        ),
                      }),
                    ),
                  ]),
                  v.description(
                    'The response body contains an array of traces, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no traces are found, an object with an empty data array is returned.\n\nTraces are sorted in descending order based on their timestamps.\n',
                  ),
                  v.metadata({
                    examples: [
                      {
                        count: 2,
                        data: [
                          {
                            payload: {},
                            position: {
                              accuracy: '25',
                              alt: '86',
                              altaccuracy: '96',
                              lat: '52.4988217',
                              lng: '13.35170005',
                            },
                            serverTimestamp: 1451425709682,
                            system: {
                              client: {
                                firmware: '10.1.1',
                                hasAttachSensor: true,
                                hasHumiditySensor: true,
                                hasPressureSensor: true,
                                hasTamperSensor: true,
                                hasTemperatureSensor: true,
                                manufacturer: 'CONCOX',
                                model: 'AT4H',
                                name: 'MT2503',
                                platform: 'MT6261',
                                version: '10.0.16',
                              },
                              reportedSensorData: {
                                batteryLevel: 100,
                                deviceIsAttached: true,
                                deviceIsStationary: true,
                                deviceIsTampered: false,
                                pressureHpa: 994.342,
                                relativeHumidity: 31.39,
                                temperatureC: 24.48,
                              },
                            },
                            timestamp: 1451425708571,
                          },
                          {
                            payload: {
                              refAppData: {
                                batteryState: { charging: false, level: 61, temperature: 26.9 },
                                nwpos: true,
                              },
                            },
                            position: {
                              accuracy: '25',
                              alt: '86',
                              altaccuracy: '96',
                              lat: '52.4988217',
                              lng: '13.35170005',
                            },
                            serverTimestamp: 1451425710434,
                            system: {
                              reportedSensorData: {
                                batteryLevel: 100,
                                deviceIsAttached: true,
                                deviceIsStationary: true,
                                deviceIsTampered: false,
                                pressureHpa: 994.416,
                                relativeHumidity: 31.37,
                                temperatureC: 24.46,
                              },
                            },
                            timestamp: 1451425708216,
                          },
                        ],
                        pageToken: '1490376144514',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description:
            'Successful.\n\nThe response body contains an array of traces within the\ngiven time range (`after` <= timestamp <= `before`).\n\nTraces are sorted in descending order based on their timestamps.\n',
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
      summary: 'Gets traces within a specified time range',
      tags: ['Traces'],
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
    validator(
      'query',
      v.object({
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
          ),
        ),
        outliers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        mode: v.optional(
          v.pipe(
            v.picklist(['unknown', 'normal', 'flight', 'transport', 'sleep']),
            v.description(
              "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
            ),
          ),
        ),
        smooth: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pageToken: v.optional(v.string()),
        count: v.pipe(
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
            '1000',
          ),
          v.metadata({ default: 1000 }),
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
  .delete(
    '/traces/v2/:trackingId',
    describeRoute({
      description:
        'Deletes all the device `trackingId` traces.\n\nThis will also trigger deletion of the entire event history of the device.\n',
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
      summary: 'Deletes all the device traces and events',
      tags: ['Traces'],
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
