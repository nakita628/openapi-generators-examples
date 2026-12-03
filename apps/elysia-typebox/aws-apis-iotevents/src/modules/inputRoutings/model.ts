import { t, type UnwrapSchema } from 'elysia'
import {
  IotEventsInputIdentifierSchema,
  IotSiteWiseInputIdentifierSchema,
} from '../../components/schemas'

export const InputRoutingsModel = {
  ListInputRoutingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListInputRoutingsBody: t.Object({
    inputIdentifier: t.Object(
      {
        iotEventsInputIdentifier: t.Optional(
          t.Intersect([IotEventsInputIdentifierSchema, t.Unknown()]),
        ),
        iotSiteWiseInputIdentifier: t.Optional(
          t.Intersect([IotSiteWiseInputIdentifierSchema, t.Unknown()]),
        ),
      },
      { description: ' The identifer of the input. ' },
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 250,
        description: ' The maximum number of results to be returned per request. ',
      }),
    ),
    nextToken: t.Optional(
      t.String({ description: ' The token that you can use to return the next set of results. ' }),
    ),
  }),
} as const

export type InputRoutingsModel = {
  [k in keyof typeof InputRoutingsModel]: UnwrapSchema<(typeof InputRoutingsModel)[k]>
}
