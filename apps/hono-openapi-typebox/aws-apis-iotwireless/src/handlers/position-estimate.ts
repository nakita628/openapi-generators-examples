import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const positionEstimateHandler = new Hono().post(
  '/position-estimate',
  describeRoute({
    operationId: 'GetPositionEstimate',
    description:
      'Get estimated position information as a payload in GeoJSON format. The payload measurement data is resolved using solvers that are provided by third-party vendors.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetPositionEstimateResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '481': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ThrottlingException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
        },
      },
      '484': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        WiFiAccessPoints: Type.Optional(
          Type.Array(WiFiAccessPointSchema, {
            description:
              "Retrieves an estimated device position by resolving WLAN measurement data. The position is resolved using HERE's Wi-Fi based solver.",
          }),
        ),
        CellTowers: Type.Optional(
          Type.Object(
            {
              Gsm: Type.Optional(
                Type.Intersect([
                  GsmListSchema,
                  Type.Any({ description: 'GSM object information.' }),
                ]),
              ),
              Wcdma: Type.Optional(
                Type.Intersect([
                  WcdmaListSchema,
                  Type.Any({ description: 'WCDMA object information.' }),
                ]),
              ),
              Tdscdma: Type.Optional(
                Type.Intersect([
                  TdscdmaListSchema,
                  Type.Any({ description: 'TD-SCDMA object information.' }),
                ]),
              ),
              Lte: Type.Optional(
                Type.Intersect([
                  LteListSchema,
                  Type.Any({ description: 'LTE object information.' }),
                ]),
              ),
              Cdma: Type.Optional(
                Type.Intersect([
                  CdmaListSchema,
                  Type.Any({ description: 'CDMA object information.' }),
                ]),
              ),
            },
            { description: 'The cell towers that were used to perform the measurements.' },
          ),
        ),
        Ip: Type.Optional(
          Type.Object(
            {
              IpAddress: Type.Optional(
                Type.Intersect([
                  IPAddressSchema,
                  Type.Any({ description: 'IP address information.' }),
                ]),
              ),
            },
            { description: 'IP address used for resolving device location.' },
          ),
        ),
        Gnss: Type.Optional(
          Type.Object(
            {
              Payload: Type.Optional(
                Type.Intersect([
                  GnssNavSchema,
                  Type.Any({
                    description:
                      'Payload that contains the GNSS scan result, or NAV message, in hexadecimal notation.',
                  }),
                ]),
              ),
              CaptureTime: Type.Optional(
                Type.Intersect([
                  GPSTSchema,
                  Type.Any({
                    description:
                      'Optional parameter that gives an estimate of the time when the GNSS scan information is taken, in seconds GPS time (GPST). If capture time is not specified, the local server time is used.',
                  }),
                ]),
              ),
              CaptureTimeAccuracy: Type.Optional(
                Type.Intersect([
                  CaptureTimeAccuracySchema,
                  Type.Any({
                    description:
                      'Optional value that gives the capture time estimate accuracy, in seconds. If capture time accuracy is not specified, default value of 300 is used.',
                  }),
                ]),
              ),
              AssistPosition: Type.Optional(
                Type.Intersect([
                  AssistPositionSchema,
                  Type.Any({
                    description:
                      'Optional assistance position information, specified using latitude and longitude values in degrees. The coordinates are inside the WGS84 reference frame.',
                  }),
                ]),
              ),
              AssistAltitude: Type.Optional(
                Type.Intersect([
                  CoordinateSchema,
                  Type.Any({
                    description:
                      'Optional assistance altitude, which is the altitude of the device at capture time, specified in meters above the WGS84 reference ellipsoid.',
                  }),
                ]),
              ),
              Use2DSolver: Type.Optional(
                Type.Intersect([
                  Use2DSolverSchema,
                  Type.Any({
                    description:
                      'Optional parameter that forces 2D solve, which modifies the positioning algorithm to a 2D solution problem. When this parameter is specified, the assistance altitude should have an accuracy of at least 10 meters.',
                  }),
                ]),
              ),
            },
            {
              description: 'Global navigation satellite system (GNSS) object used for positioning.',
            },
          ),
        ),
        Timestamp: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Optional information that specifies the time when the position information will be resolved. It uses the Unix timestamp format. If not specified, the time at which the request was received will be used.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
