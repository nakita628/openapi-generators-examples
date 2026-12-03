import { t, type UnwrapSchema } from 'elysia'
import {
  AssistPositionSchema,
  CaptureTimeAccuracySchema,
  CdmaListSchema,
  CoordinateSchema,
  GPSTSchema,
  GnssNavSchema,
  GsmListSchema,
  IPAddressSchema,
  LteListSchema,
  TdscdmaListSchema,
  Use2DSolverSchema,
  WcdmaListSchema,
  WiFiAccessPointSchema,
} from '../../components/schemas'

export const PositionEstimateModel = {
  GetPositionEstimateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetPositionEstimateBody: t.Object({
    WiFiAccessPoints: t.Optional(
      t.Array(WiFiAccessPointSchema, {
        description:
          "Retrieves an estimated device position by resolving WLAN measurement data. The position is resolved using HERE's Wi-Fi based solver.",
      }),
    ),
    CellTowers: t.Optional(
      t.Object(
        {
          Gsm: t.Optional(t.Intersect([GsmListSchema, t.Unknown()])),
          Wcdma: t.Optional(t.Intersect([WcdmaListSchema, t.Unknown()])),
          Tdscdma: t.Optional(t.Intersect([TdscdmaListSchema, t.Unknown()])),
          Lte: t.Optional(t.Intersect([LteListSchema, t.Unknown()])),
          Cdma: t.Optional(t.Intersect([CdmaListSchema, t.Unknown()])),
        },
        { description: 'The cell towers that were used to perform the measurements.' },
      ),
    ),
    Ip: t.Optional(
      t.Object(
        { IpAddress: t.Optional(t.Intersect([IPAddressSchema, t.Unknown()])) },
        { description: 'IP address used for resolving device location.' },
      ),
    ),
    Gnss: t.Optional(
      t.Object(
        {
          Payload: t.Optional(t.Intersect([GnssNavSchema, t.Unknown()])),
          CaptureTime: t.Optional(t.Intersect([GPSTSchema, t.Unknown()])),
          CaptureTimeAccuracy: t.Optional(t.Intersect([CaptureTimeAccuracySchema, t.Unknown()])),
          AssistPosition: t.Optional(t.Intersect([AssistPositionSchema, t.Unknown()])),
          AssistAltitude: t.Optional(t.Intersect([CoordinateSchema, t.Unknown()])),
          Use2DSolver: t.Optional(t.Intersect([Use2DSolverSchema, t.Unknown()])),
        },
        { description: 'Global navigation satellite system (GNSS) object used for positioning.' },
      ),
    ),
    Timestamp: t.Optional(
      t.Date({
        description:
          'Optional information that specifies the time when the position information will be resolved. It uses the Unix timestamp format. If not specified, the time at which the request was received will be used.',
      }),
    ),
  }),
} as const

export type PositionEstimateModel = {
  [k in keyof typeof PositionEstimateModel]: UnwrapSchema<(typeof PositionEstimateModel)[k]>
}
