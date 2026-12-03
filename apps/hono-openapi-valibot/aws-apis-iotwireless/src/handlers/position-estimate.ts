import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  GetPositionEstimateResponseSchema,
  WiFiAccessPointSchema,
  GsmListSchema,
  WcdmaListSchema,
  TdscdmaListSchema,
  LteListSchema,
  CdmaListSchema,
  IPAddressSchema,
  GnssNavSchema,
  GPSTSchema,
  CaptureTimeAccuracySchema,
  AssistPositionSchema,
  CoordinateSchema,
  Use2DSolverSchema,
} from '../components'

export const positionEstimateHandler = new Hono().post(
  '/position-estimate',
  describeRoute({
    operationId: 'GetPositionEstimate',
    description:
      'Get estimated position information as a payload in GeoJSON format. The payload measurement data is resolved using solvers that are provided by third-party vendors.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetPositionEstimateResponseSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.partial(
      v.object({
        WiFiAccessPoints: v.pipe(
          v.array(WiFiAccessPointSchema),
          v.description(
            "Retrieves an estimated device position by resolving WLAN measurement data. The position is resolved using HERE's Wi-Fi based solver.",
          ),
        ),
        CellTowers: v.pipe(
          v.partial(
            v.object({
              Gsm: v.intersect([
                GsmListSchema,
                v.pipe(v.any(), v.description('GSM object information.')),
              ]),
              Wcdma: v.intersect([
                WcdmaListSchema,
                v.pipe(v.any(), v.description('WCDMA object information.')),
              ]),
              Tdscdma: v.intersect([
                TdscdmaListSchema,
                v.pipe(v.any(), v.description('TD-SCDMA object information.')),
              ]),
              Lte: v.intersect([
                LteListSchema,
                v.pipe(v.any(), v.description('LTE object information.')),
              ]),
              Cdma: v.intersect([
                CdmaListSchema,
                v.pipe(v.any(), v.description('CDMA object information.')),
              ]),
            }),
          ),
          v.description('The cell towers that were used to perform the measurements.'),
        ),
        Ip: v.pipe(
          v.partial(
            v.object({
              IpAddress: v.intersect([
                IPAddressSchema,
                v.pipe(v.any(), v.description('IP address information.')),
              ]),
            }),
          ),
          v.description('IP address used for resolving device location.'),
        ),
        Gnss: v.pipe(
          v.partial(
            v.object({
              Payload: v.intersect([
                GnssNavSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Payload that contains the GNSS scan result, or NAV message, in hexadecimal notation.',
                  ),
                ),
              ]),
              CaptureTime: v.intersect([
                GPSTSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Optional parameter that gives an estimate of the time when the GNSS scan information is taken, in seconds GPS time (GPST). If capture time is not specified, the local server time is used.',
                  ),
                ),
              ]),
              CaptureTimeAccuracy: v.intersect([
                CaptureTimeAccuracySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Optional value that gives the capture time estimate accuracy, in seconds. If capture time accuracy is not specified, default value of 300 is used.',
                  ),
                ),
              ]),
              AssistPosition: v.intersect([
                AssistPositionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Optional assistance position information, specified using latitude and longitude values in degrees. The coordinates are inside the WGS84 reference frame.',
                  ),
                ),
              ]),
              AssistAltitude: v.intersect([
                CoordinateSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Optional assistance altitude, which is the altitude of the device at capture time, specified in meters above the WGS84 reference ellipsoid.',
                  ),
                ),
              ]),
              Use2DSolver: v.intersect([
                Use2DSolverSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Optional parameter that forces 2D solve, which modifies the positioning algorithm to a 2D solution problem. When this parameter is specified, the assistance altitude should have an accuracy of at least 10 meters.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Global navigation satellite system (GNSS) object used for positioning.'),
        ),
        Timestamp: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Optional information that specifies the time when the position information will be resolved. It uses the Unix timestamp format. If not specified, the time at which the request was received will be used.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
