import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      WiFiAccessPoints: z
        .array(WiFiAccessPointSchema)
        .meta({
          description:
            "Retrieves an estimated device position by resolving WLAN measurement data. The position is resolved using HERE's Wi-Fi based solver.",
        })
        .exactOptional(),
      CellTowers: z
        .object({
          Gsm: z
            .intersection(GsmListSchema, z.any().meta({ description: 'GSM object information.' }))
            .exactOptional(),
          Wcdma: z
            .intersection(
              WcdmaListSchema,
              z.any().meta({ description: 'WCDMA object information.' }),
            )
            .exactOptional(),
          Tdscdma: z
            .intersection(
              TdscdmaListSchema,
              z.any().meta({ description: 'TD-SCDMA object information.' }),
            )
            .exactOptional(),
          Lte: z
            .intersection(LteListSchema, z.any().meta({ description: 'LTE object information.' }))
            .exactOptional(),
          Cdma: z
            .intersection(CdmaListSchema, z.any().meta({ description: 'CDMA object information.' }))
            .exactOptional(),
        })
        .meta({ description: 'The cell towers that were used to perform the measurements.' })
        .exactOptional(),
      Ip: z
        .object({
          IpAddress: z
            .intersection(IPAddressSchema, z.any().meta({ description: 'IP address information.' }))
            .exactOptional(),
        })
        .meta({ description: 'IP address used for resolving device location.' })
        .exactOptional(),
      Gnss: z
        .object({
          Payload: z
            .intersection(
              GnssNavSchema,
              z
                .any()
                .meta({
                  description:
                    'Payload that contains the GNSS scan result, or NAV message, in hexadecimal notation.',
                }),
            )
            .exactOptional(),
          CaptureTime: z
            .intersection(
              GPSTSchema,
              z
                .any()
                .meta({
                  description:
                    'Optional parameter that gives an estimate of the time when the GNSS scan information is taken, in seconds GPS time (GPST). If capture time is not specified, the local server time is used.',
                }),
            )
            .exactOptional(),
          CaptureTimeAccuracy: z
            .intersection(
              CaptureTimeAccuracySchema,
              z
                .any()
                .meta({
                  description:
                    'Optional value that gives the capture time estimate accuracy, in seconds. If capture time accuracy is not specified, default value of 300 is used.',
                }),
            )
            .exactOptional(),
          AssistPosition: z
            .intersection(
              AssistPositionSchema,
              z
                .any()
                .meta({
                  description:
                    'Optional assistance position information, specified using latitude and longitude values in degrees. The coordinates are inside the WGS84 reference frame.',
                }),
            )
            .exactOptional(),
          AssistAltitude: z
            .intersection(
              CoordinateSchema,
              z
                .any()
                .meta({
                  description:
                    'Optional assistance altitude, which is the altitude of the device at capture time, specified in meters above the WGS84 reference ellipsoid.',
                }),
            )
            .exactOptional(),
          Use2DSolver: z
            .intersection(
              Use2DSolverSchema,
              z
                .any()
                .meta({
                  description:
                    'Optional parameter that forces 2D solve, which modifies the positioning algorithm to a 2D solution problem. When this parameter is specified, the assistance altitude should have an accuracy of at least 10 meters.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Global navigation satellite system (GNSS) object used for positioning.',
        })
        .exactOptional(),
      Timestamp: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Optional information that specifies the time when the position information will be resolved. It uses the Unix timestamp format. If not specified, the time at which the request was received will be used.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
